// 블록 실행: 블록 하나하나를 차례로 실행하고, 반복은 한 바퀴마다 화면을 한 번 그린다 (1초에 60번)
(function () {
  const tops = o => (o.script && o.script.blocks && o.script.blocks.blocks) || [];
  const num = v => { const n = Number(v); return isFinite(n) ? n : 0; };
  const KEYMAP = { ' ': 'space', Spacebar: 'space', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
  const MAX_CLONES = 500;

  class Runtime {
    constructor(app) {
      this.app = app; this.threads = []; this.log = []; this.keys = new Set(); this.scene = null; this.cid = 0;
      this.timer = { on: false, t0: 0, acc: 0 };
      setInterval(() => this.tick(), 1000 / 60);
      const typing = e => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      window.addEventListener('keydown', e => {
        const k = KEYMAP[e.key]; if (!k || !app.running || typing(e)) return;
        e.preventDefault();
        this.keys.add(k); this.keyDown(k);
      });
      window.addEventListener('keyup', e => { const k = KEYMAP[e.key]; if (k) this.keys.delete(k); });
      window.addEventListener('blur', () => this.keys.clear());
    }

    // ---------- 시작·정지 ----------
    start() {
      const app = this.app;
      this.snapshot = app.objects.filter(o => !o.clone).map(o => ({ id: o.id, x: o.x, y: o.y, size: o.size, rotation: o.rotation, visible: o.visible, costume: o.costume || 0, flip: !!o.flip, say: null, effects: { ...o.effects } }));
      this.order = app.objects.filter(o => !o.clone).map(o => o.id);
      this.threads = []; this.log = []; this.keys.clear();
      app.vars.score = 0; this.timer = { on: false, t0: 0, acc: 0 };
      this.t0 = performance.now();
      this.enterScene(app.scenes[0].id, true);
    }
    stop() {
      const app = this.app;
      this.threads = []; this.pendingScene = null;
      app.objects = app.objects.filter(o => !o.clone);
      for (const s of this.snapshot || []) { const o = app.find(s.id); if (o) Object.assign(o, { ...s, effects: { ...s.effects } }); }
      if (this.order) { const pos = new Map(this.order.map((id, i) => [id, i])); app.objects.sort((a, b) => (pos.has(a.id) ? pos.get(a.id) : 1e9) - (pos.has(b.id) ? pos.get(b.id) : 1e9)); this.order = null; }
      if (window.SFX) SFX.stopAll();
      this.snapshot = null; this.scene = null; this.keys.clear();
      this.timer.on = false;
    }
    enterScene(id, first) {
      const app = this.app;
      this.threads = []; this.pendingScene = null;
      app.objects = app.objects.filter(o => !o.clone);
      this.scene = id;
      this.log.push({ type: 'scene', id });
      for (const o of app.objects) {
        if (o.scene !== id) continue;
        for (const b of tops(o)) if (b.type === 'when_scene_start' || (first && b.type === 'when_run')) this.spawn(o, b);
      }
      app.stage.dirty = true;
    }
    here() { return this.app.objects.filter(o => o.scene === this.scene); }
    elapsed() { return (performance.now() - (this.t0 || 0)) / 1000; }

    // ---------- 이벤트 ----------
    fire(o, type, test) {
      for (const b of tops(o)) {
        if (b.type !== type || (test && !test(b))) continue;
        if (this.threads.some(t => t.hat === b && t.o === o)) continue; // 이미 실행 중이면 다시 시작하지 않음
        this.spawn(o, b);
      }
    }
    clicked(o) {
      this.log.push({ type: 'click', id: o.id, hasCode: tops(o).some(b => b.type === 'when_object_click') });
      this.fire(o, 'when_object_click');
    }
    stageClicked() {
      this.log.push({ type: 'mouse' });
      for (const o of this.here()) this.fire(o, 'when_mouse_click');
    }
    keyDown(k) {
      this.log.push({ type: 'key', key: k });
      for (const o of this.here()) this.fire(o, 'when_key', b => (b.fields || {}).KEY === k);
    }
    spawn(o, hat) { const t = { o, hat }; t.it = this.stack(hat.next && hat.next.block, o, t); this.threads.push(t); }

    // ---------- 값 계산 ----------
    inVal(b, name, o) {
      const i = b.inputs && b.inputs[name]; if (!i) return 0;
      const v = i.block || i.shadow;
      return v ? this.ev(v, o) : 0;
    }
    ev(b, o) {
      const f = b.fields || {};
      switch (b.type) {
        case 'num': return num(f.N);
        case 'bool_true': return true;
        case 'random': {
          const a = num(f.A), c = num(f.B), lo = Math.min(a, c), hi = Math.max(a, c);
          return Number.isInteger(lo) && Number.isInteger(hi) ? lo + Math.floor(Math.random() * (hi - lo + 1)) : lo + Math.random() * (hi - lo);
        }
        case 'score_value': return this.app.vars.score;
        case 'add_op': return num(this.inVal(b, 'A', o)) + num(this.inVal(b, 'B', o));
        case 'timer_value': return Math.round(this.timerVal() * 10) / 10;
        case 'touching': return this.app.stage.touching(o, f.WHAT);
        case 'key_pressed': return this.keys.has(f.KEY);
        case 'txt': return String(f.T == null ? '' : f.T);
        case 'and_op': return !!this.inVal(b, 'A', o) && !!this.inVal(b, 'B', o);
        case 'or_op': return !!this.inVal(b, 'A', o) || !!this.inVal(b, 'B', o);
        case 'not_op': return !this.inVal(b, 'A', o);
        case 'mouse_down': return !!this.app.stage.mouseDown;
        case 'calc_op': {
          const a = num(this.inVal(b, 'A', o)), c = num(this.inVal(b, 'B', o));
          return f.OP === 'sub' ? a - c : f.OP === 'mul' ? a * c : f.OP === 'div' ? (c === 0 ? 0 : a / c) : a + c;
        }
        case 'self_prop': return f.PROP === 'y' ? o.y : f.PROP === 'size' ? o.size : f.PROP === 'rot' ? o.rotation : o.x;
        case 'mouse_xy': { const st = this.app.stage; if (!st.mouse) return 0; return f.AX === 'y' ? Math.round(STAGE_H / 2 - st.mouse.y) : Math.round(st.mouse.x - STAGE_W / 2); }
        case 'compare': {
          const a = num(this.inVal(b, 'A', o)), c = num(this.inVal(b, 'B', o));
          return f.OP === 'lt' ? a < c : f.OP === 'eq' ? a === c : a > c;
        }
      }
      return 0;
    }
    cond(b, o) { return !!this.inVal(b, 'COND', o); }
    text(v) { return typeof v === 'number' ? String(Math.round(v * 100) / 100) : typeof v === 'boolean' ? (v ? '참' : '거짓') : String(v); }
    timerVal() { const t = this.timer; return (t.acc + (t.on ? performance.now() - t.t0 : 0)) / 1000; }

    // ---------- 블록 실행 ----------
    *stack(b, o, th) { while (b) { yield* this.exec(b, o, th); b = b.next && b.next.block; } }
    *exec(b, o, th) {
      const f = b.fields || {}, app = this.app;
      const inner = () => this.stack(b.inputs && b.inputs.DO && b.inputs.DO.block, o, th);
      switch (b.type) {
        case 'repeat_basic': {
          const n = Math.max(0, Math.floor(num(f.COUNT)));
          for (let i = 0; i < n; i++) { yield* inner(); yield; }
          break;
        }
        case 'repeat_forever': for (;;) { yield* inner(); yield; }
        case 'repeat_until': while (!this.cond(b, o)) { yield* inner(); yield; } break;
        case 'if_then': if (this.cond(b, o)) yield* inner(); break;
        case 'if_else': {
          if (this.cond(b, o)) yield* inner();
          else yield* this.stack(b.inputs && b.inputs.ELSE && b.inputs.ELSE.block, o, th);
          break;
        }
        case 'wait_until': while (!this.cond(b, o)) yield; break;
        case 'set_rotation': o.rotation = num(f.DEG) % 360; break;
        case 'say_secs': {
          const s = { t: this.text(this.inVal(b, 'TEXT', o)), k: f.KIND || 'say' };
          o.say = s; app.stage.dirty = true;
          const end = performance.now() + Math.max(0, num(f.SEC)) * 1000;
          while (performance.now() < end) yield;
          if (o.say === s) o.say = null;
          break;
        }
        case 'say': o.say = { t: this.text(this.inVal(b, 'TEXT', o)), k: f.KIND || 'say' }; break;
        case 'say_clear': o.say = null; break;
        case 'set_effect': {
          const e = f.EFFECT || 'color';
          o.effects[e] = num(f.N);
          if (e === 'transparency') o.effects[e] = Math.max(0, Math.min(100, o.effects[e]));
          break;
        }
        case 'layer': {
          const list = app.objects, i = list.indexOf(o); if (i < 0) break;
          list.splice(i, 1);
          if (f.WHERE === 'back') { const bg = list.findIndex(x => x.kind === 'bg'); list.splice(bg < 0 ? list.length : bg, 0, o); }
          else list.unshift(o);
          break;
        }
        case 'flip': o.flip = !o.flip; break;
        case 'play_sound': if (window.SFX) SFX.play(f.SND); break;
        case 'play_sound_wait': {
          const d = window.SFX ? SFX.play(f.SND) : 0, end = performance.now() + d * 1000;
          while (performance.now() < end) yield;
          break;
        }
        case 'wait_secs': {
          const end = performance.now() + Math.max(0, num(f.SEC)) * 1000;
          while (performance.now() < end) yield;
          break;
        }
        case 'stop_code': {
          const w = f.WHAT || 'all';
          this.threads = w === 'all' ? [] : this.threads.filter(t => t.o !== o || (w === 'other' && t === th));
          if (w !== 'other') yield; // 이 줄 다음은 실행하지 않는다
          break;
        }
        case 'send_signal': {
          this.log.push({ type: 'signal', sig: f.SIG });
          for (const t of this.here()) this.fire(t, 'when_signal', h => (h.fields || {}).SIG === f.SIG);
          break;
        }
        case 'create_clone': this.clone(o); break;
        case 'delete_clone': if (o.clone) { this.remove(o); yield; } break;
        case 'start_scene': {
          const list = app.scenes, i = list.findIndex(s => s.id === this.scene);
          const to = f.SCENE === 'next' ? list[i + 1] : list.find(s => s.id === f.SCENE);
          if (to) { this.pendingScene = to.id; yield; }
          break;
        }
        case 'move_xy_secs': {
          const sec = Math.max(0, num(f.SEC)), tx = num(this.inVal(b, 'X', o)), ty = num(this.inVal(b, 'Y', o));
          const n = Math.max(1, Math.round(sec * 60)), sx = o.x, sy = o.y;
          for (let i = 1; i <= n; i++) { o.x = sx + (tx - sx) * i / n; o.y = sy + (ty - sy) * i / n; app.stage.dirty = true; if (i < n) yield; }
          break;
        }
        case 'wait_val': {
          // 차시가 cloneWaitScale을 정하면 복제본 안의 기다리기만 그만큼 짧게(뱀게임: 1초 → 0.1초)
          const k = (o.clone && window.LESSON && window.LESSON.cloneWaitScale) || 1;
          const end = performance.now() + Math.max(0, num(this.inVal(b, 'SEC', o))) * k * 1000;
          while (performance.now() < end) yield;
          break;
        }
        case 'move_to_obj': { const p = this.posOf(f.WHO); if (p) { o.x = p.x; o.y = p.y; } break; }
        case 'look_at': {
          const p = this.posOf(f.WHO);
          if (p && (p.x !== o.x || p.y !== o.y)) o.rotation = Math.atan2(-(p.y - o.y), p.x - o.x) * 180 / Math.PI;
          break;
        }
        case 'move_dir': { const r = o.rotation * Math.PI / 180; o.x += num(f.N) * Math.cos(r); o.y -= num(f.N) * Math.sin(r); break; }
        case 'move_to_xy': o.x = num(this.inVal(b, 'X', o)); o.y = num(this.inVal(b, 'Y', o)); break;
        case 'change_x': o.x += num(f.N); break;
        case 'change_y': o.y += num(f.N); break;
        case 'rotate_by': o.rotation = (o.rotation + num(f.DEG)) % 360; break;
        case 'show': o.visible = true; break;
        case 'hide': o.visible = false; break;
        case 'set_costume': {
          const n = (ASSETS[o.asset].costumes || [o.asset]).length, c = o.costume || 0, v = f.COSTUME || 'next';
          o.costume = v === 'next' ? (c + 1) % n : v === 'prev' ? (c - 1 + n) % n : Math.min(n - 1, num(String(v).slice(1)));
          break;
        }
        case 'change_size': o.size = Math.max(1, o.size + num(f.N)); break;
        case 'set_size': o.size = Math.max(1, num(f.N)); break;
        case 'add_effect': {
          const e = f.EFFECT || 'color';
          o.effects[e] = num(o.effects[e]) + num(f.N);
          if (e === 'transparency') o.effects[e] = Math.max(0, Math.min(100, o.effects[e]));
          break;
        }
        case 'erase_effects': o.effects = { color: 0, brightness: 0, transparency: 0 }; break;
        case 'timer_ctl': {
          const t = this.timer, now = performance.now();
          if (f.ACT === 'start' && !t.on) { t.on = true; t.t0 = now; }
          if (f.ACT === 'stop' && t.on) { t.acc += now - t.t0; t.on = false; }
          if (f.ACT === 'reset') { t.acc = 0; t.t0 = now; }
          break;
        }
        case 'change_score': app.vars.score += num(f.N); this.log.push({ type: 'score', id: o.parent || o.id }); break;
      }
      app.stage.dirty = true;
    }

    // 마우스포인터나 다른 오브젝트(복제본 아닌 진짜)의 위치
    posOf(who) {
      const st = this.app.stage;
      if (who === 'mouse') return st.mouse ? { x: st.mouse.x - STAGE_W / 2, y: STAGE_H / 2 - st.mouse.y } : null;
      const t = this.app.objects.find(x => x.id === who && !x.clone);
      return t ? { x: t.x, y: t.y } : null;
    }

    // ---------- 복제본 ----------
    clone(o) {
      const app = this.app;
      if (app.objects.filter(x => x.clone).length >= MAX_CLONES) return;
      const c = { ...o, id: 'c' + (++this.cid), clone: true, parent: o.parent || o.id, effects: { ...o.effects } };
      delete c.dead;
      app.objects.splice(app.objects.indexOf(o) + 1, 0, c);
      this.log.push({ type: 'clone', id: c.parent });
      for (const b of tops(c)) if (b.type === 'when_clone_start') this.spawn(c, b);
    }
    remove(o) {
      const i = this.app.objects.indexOf(o);
      if (i >= 0) this.app.objects.splice(i, 1);
      o.dead = true;
      this.threads = this.threads.filter(t => t.o !== o);
    }

    tick() {
      if (!this.app.running) return;
      for (const t of [...this.threads]) {
        if (!this.threads.includes(t)) continue;
        if (t.o.dead) { this.threads.splice(this.threads.indexOf(t), 1); continue; }
        const r = t.it.next();
        if (r.done) { const i = this.threads.indexOf(t); if (i >= 0) this.threads.splice(i, 1); this.log.push({ type: 'done', id: t.o.id }); }
      }
      // 화면 밖으로 멀리 나간 복제본은 정리한다
      for (const o of this.app.objects.filter(x => x.clone && (Math.abs(x.x) > 700 || Math.abs(x.y) > 500))) this.remove(o);
      if (this.pendingScene) this.enterScene(this.pendingScene, false);
      this.app.stage.dirty = true;
    }
  }
  window.Runtime = Runtime;
})();
