// 실행 화면: 그리기, 고르기, 끌어 옮기기, 크기·방향 바꾸기, 닿았는지 판단
(function () {
  const W = 480, H = 270, HANDLE = 7, ROT_GAP = 26;
  // 지금 보이는 모양(코스튬)의 그림 id
  const art = o => { const a = ASSETS[o.asset]; return a.costumes ? a.costumes[(o.costume || 0) % a.costumes.length] : o.asset; };
  window.artOf = art;

  class Stage {
    constructor(canvas, app) {
      this.c = canvas; this.ctx = canvas.getContext('2d'); this.app = app;
      this.drag = null; this.dirty = true; this.mouse = null;
      new ResizeObserver(() => this.fit()).observe(canvas);
      canvas.addEventListener('pointerdown', e => this.down(e));
      window.addEventListener('pointermove', e => this.move(e));
      window.addEventListener('pointerup', () => this.up());
      canvas.addEventListener('pointerleave', () => { this.mouse = null; });
      const loop = () => { if (this.dirty) { this.dirty = false; this.render(); } };
      setInterval(loop, 16);
    }
    fit() {
      const r = this.c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      this.c.width = Math.round(r.width * d); this.c.height = Math.round(r.height * d);
      this.k = r.width / W; this.dpr = d; this.dirty = true;
    }
    view() { return this.app.view(); }
    dims(o) { const a = ASSETS[art(o)]; return { w: o.size, h: o.size * a.h / a.w }; }
    // 무대 좌표(가운데 0,0 / 위가 +y) → 캔버스 좌표
    toCanvas(o) { return { x: W / 2 + o.x, y: H / 2 - o.y }; }
    fromEvent(e) { const r = this.c.getBoundingClientRect(); return { x: (e.clientX - r.left) / this.k, y: (e.clientY - r.top) / this.k }; }
    toLocal(o, p) {
      const c = this.toCanvas(o), a = -o.rotation * Math.PI / 180;
      const dx = p.x - c.x, dy = p.y - c.y;
      return { x: dx * Math.cos(a) - dy * Math.sin(a), y: dx * Math.sin(a) + dy * Math.cos(a) };
    }
    // 점 p(캔버스 좌표)에 오브젝트의 색칠된 부분이 있는가
    solidAt(o, p, pad = 0) {
      const { w, h } = this.dims(o), l = this.toLocal(o, p);
      if (o.flip) l.x = -l.x;
      if (Math.abs(l.x) > w / 2 || Math.abs(l.y) > h / 2) return false;
      const id = art(o), a = ASSETS[id], im = IMG[id];
      if (a.kind === 'bg' || !im) return true;
      const ix = Math.floor((l.x / w + .5) * a.w), iy = Math.floor((l.y / h + .5) * a.h);
      for (let dy = -pad; dy <= pad; dy += pad || 1) for (let dx = -pad; dx <= pad; dx += pad || 1) {
        const x = ix + dx, y = iy + dy;
        if (x >= 0 && y >= 0 && x < a.w && y < a.h && im.alpha[(y * a.w + x) * 4 + 3] > 30) return true;
      }
      return false;
    }
    hit(p, opts = {}) {
      for (const o of this.view()) {
        if (!o.visible) continue;
        if (opts.skipLocked && o.locked) continue;
        if (opts.run && o.effects.transparency >= 100) continue;
        if (this.solidAt(o, p, 3)) return o;
      }
      return null;
    }
    // 화면에서 차지하는 네모 (회전 포함)
    box(o) {
      const { w, h } = this.dims(o), c = this.toCanvas(o), a = o.rotation * Math.PI / 180;
      const cs = Math.abs(Math.cos(a)), sn = Math.abs(Math.sin(a));
      const hw = (w * cs + h * sn) / 2, hh = (w * sn + h * cs) / 2;
      return { l: c.x - hw, r: c.x + hw, t: c.y - hh, b: c.y + hh };
    }
    // 실행 중 '~에 닿았는가?'
    touching(o, what) {
      if (!o.visible) return false;
      const bx = this.box(o);
      if (what && what.startsWith('wall')) {
        const up = bx.t <= 0, down = bx.b >= H, left = bx.l <= 0, right = bx.r >= W;
        return what === 'wall' ? up || down || left || right : what === 'wall_up' ? up : what === 'wall_down' ? down : what === 'wall_left' ? left : right;
      }
      if (what === 'mouse') return !!this.mouse && this.solidAt(o, this.mouse);
      for (const t of this.view()) {
        if (t === o || !t.visible || (t.id !== what && t.parent !== what)) continue;
        const tb = this.box(t);
        const l = Math.max(bx.l, tb.l), r = Math.min(bx.r, tb.r), tp = Math.max(bx.t, tb.t), bt = Math.min(bx.b, tb.b);
        if (l >= r || tp >= bt) continue;
        const step = Math.max(1.5, Math.sqrt((r - l) * (bt - tp) / 1600));
        for (let y = tp + step / 2; y < bt; y += step) for (let x = l + step / 2; x < r; x += step) {
          const p = { x, y };
          if (this.solidAt(o, p) && this.solidAt(t, p)) return true;
        }
      }
      return false;
    }
    handles(o) {
      const { w, h } = this.dims(o), pts = [];
      for (const sx of [-1, 0, 1]) for (const sy of [-1, 0, 1]) if (sx || sy) pts.push({ t: 'size', lx: sx * w / 2, ly: sy * h / 2 });
      pts.push({ t: 'rot', lx: 0, ly: -h / 2 - ROT_GAP });
      const c = this.toCanvas(o), a = o.rotation * Math.PI / 180;
      return pts.map(p => ({ ...p, x: c.x + p.lx * Math.cos(a) - p.ly * Math.sin(a), y: c.y + p.lx * Math.sin(a) + p.ly * Math.cos(a) }));
    }
    selected() { const o = this.app.find(this.app.selectedId); return o && o.visible && o.scene === this.app.scene && !this.app.running && !document.fullscreenElement ? o : null; }

    down(e) {
      const p = this.fromEvent(e);
      if (this.app.running) { this.mouseDown = true; const o = this.hit(p, { run: true }); if (o) this.app.runtime.clicked(o); if (this.app.runtime.stageClicked) this.app.runtime.stageClicked(); return; }
      const s = this.selected();
      if (s && !s.locked) {
        const tol = 10 / this.k;
        for (const h of this.handles(s)) if (Math.hypot(h.x - p.x, h.y - p.y) < tol) {
          const c = this.toCanvas(s);
          this.drag = h.t === 'rot' ? { o: s, mode: 'rot' } : { o: s, mode: 'size', d0: Math.hypot(p.x - c.x, p.y - c.y), s0: s.size };
          e.preventDefault(); return;
        }
      }
      const o = this.hit(p, { skipLocked: true });
      if (!o) { if (s && !this.hit(p)) this.app.select(null); return; }
      this.app.select(o.id);
      this.drag = { o, mode: 'move', ox: o.x - (p.x - W / 2), oy: o.y + (p.y - H / 2) };
      e.preventDefault();
    }
    move(e) {
      const p = this.fromEvent(e);
      const inside = p.x >= 0 && p.y >= 0 && p.x <= W && p.y <= H;
      this.mouse = inside ? p : null;
      if (!this.drag) {
        if (!inside) return;
        if (this.app.running) this.c.style.cursor = this.hit(p, { run: true }) ? 'pointer' : 'default';
        else {
          const s = this.selected(), tol = 10 / this.k;
          const onH = s && !s.locked && this.handles(s).find(h => Math.hypot(h.x - p.x, h.y - p.y) < tol);
          this.c.style.cursor = onH ? (onH.t === 'rot' ? 'grab' : 'nwse-resize') : (this.hit(p, { skipLocked: true }) ? 'move' : 'default');
        }
        return;
      }
      const d = this.drag, o = d.o, c = this.toCanvas(o);
      if (d.mode === 'move') {
        o.x = Math.round(Math.max(-W / 2 - 40, Math.min(W / 2 + 40, p.x - W / 2 + d.ox)));
        o.y = Math.round(Math.max(-H / 2 - 40, Math.min(H / 2 + 40, d.oy - (p.y - H / 2))));
      } else if (d.mode === 'size') {
        o.size = Math.max(8, Math.round(d.s0 * Math.hypot(p.x - c.x, p.y - c.y) / Math.max(1, d.d0)));
      } else {
        o.rotation = Math.round(Math.atan2(p.x - c.x, -(p.y - c.y)) * 180 / Math.PI);
      }
      d.moved = true; this.dirty = true;
    }
    up() { this.mouseDown = false; if (this.drag) { const m = this.drag.moved; this.drag = null; if (m) this.app.changed('stage'); } }

    // 엔트리처럼 무대 위에 점수·초시계 상자를 그린다
    badge(x, label, value, color, right) {
      const g = this.ctx;
      g.font = '700 11px Pretendard, sans-serif';
      const lw = g.measureText(label).width, vw = Math.max(18, g.measureText(value).width + 12), w = lw + vw + 16, h = 20;
      const left = right ? W - 6 - w : x;
      g.fillStyle = 'rgba(255,255,255,.92)'; g.strokeStyle = '#c9d3e0'; g.lineWidth = 1;
      g.beginPath(); g.roundRect(left, 6, w, h, 5); g.fill(); g.stroke();
      g.fillStyle = '#2b3440'; g.textBaseline = 'middle'; g.fillText(label, left + 6, 16.5);
      g.fillStyle = color; g.beginPath(); g.roundRect(left + lw + 10, 9, vw, 14, 7); g.fill();
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(value, left + lw + 10 + vw / 2, 16.5); g.textAlign = 'left';
    }
    bubble(o) {
      const g = this.ctx, b = this.box(o), pad = 7, maxW = 150, lh = 15;
      g.font = '700 12px Pretendard, sans-serif';
      const lines = [], words = String(o.say.t).split('');
      let cur = '';
      for (const ch of words) { if (ch === '\n' || g.measureText(cur + ch).width > maxW) { lines.push(cur); cur = ch === '\n' ? '' : ch; } else cur += ch; }
      lines.push(cur);
      const tw = Math.max(...lines.map(l => g.measureText(l).width), 16), w = tw + pad * 2, h = lines.length * lh + pad * 2 - 2;
      let x = Math.min(W - w - 4, Math.max(4, b.r - 18)), y = Math.max(4, b.t - h - 12);
      const ax = Math.min(Math.max(x + 14, b.l + 10), x + w - 14), think = o.say.k === 'think';
      g.save(); g.fillStyle = '#fff'; g.strokeStyle = '#5b6573'; g.lineWidth = 1.5;
      g.beginPath(); g.roundRect(x, y, w, h, think ? h / 2.2 : 8); g.fill(); g.stroke();
      if (think) { [[ax - 2, y + h + 5, 3.5], [ax - 7, y + h + 12, 2.3]].forEach(([cx, cy, r]) => { g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill(); g.stroke(); }); }
      else { g.beginPath(); g.moveTo(ax - 6, y + h - .8); g.lineTo(ax - 9, y + h + 9); g.lineTo(ax + 4, y + h - .8); g.fill(); g.stroke(); g.fillRect(ax - 5.5, y + h - 2.4, 9, 2.6); }
      g.fillStyle = '#26303b'; g.textBaseline = 'top';
      lines.forEach((l, i) => g.fillText(l, x + pad, y + pad + i * lh));
      g.restore();
    }
    render() {
      const x = this.ctx, k = this.k * this.dpr;
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, this.c.width, this.c.height);
      x.fillStyle = '#fff'; x.fillRect(0, 0, this.c.width, this.c.height);
      x.setTransform(k, 0, 0, k, 0, 0);
      const objs = this.view();
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i], id = art(o); if (!o.visible || !IMG[id]) continue;
        const { w, h } = this.dims(o), c = this.toCanvas(o), ef = o.effects;
        x.save(); x.translate(c.x, c.y); x.rotate(o.rotation * Math.PI / 180);
        x.globalAlpha = Math.max(0, Math.min(1, 1 - ef.transparency / 100));
        const f = [];
        if (ef.color) f.push(`hue-rotate(${ef.color * 3.6}deg)`);
        if (ef.brightness) f.push(`brightness(${Math.max(0, 100 + ef.brightness)}%)`);
        x.filter = f.length ? f.join(' ') : 'none';
        if (o.flip) x.scale(-1, 1);
        x.drawImage(IMG[id].img, -w / 2, -h / 2, w, h);
        x.restore();
      }
      // 말풍선 (말하기·생각하기)
      for (let i = objs.length - 1; i >= 0; i--) { const o = objs[i]; if (o.visible && o.say && o.say.t !== '') this.bubble(o); }
      const vars = (window.LESSON && LESSON.vars) || [];
      if (vars.includes('score')) this.badge(6, '점수', String(this.app.vars.score), '#e05ad8');
      if (vars.includes('timer')) this.badge(0, '초시계', this.app.running ? this.app.runtime.timerVal().toFixed(1) : '0.0', '#ffaa1e', true);
      const s = this.selected();
      if (s) {
        const { w, h } = this.dims(s), c = this.toCanvas(s), lw = 1.5 / this.k;
        x.save(); x.translate(c.x, c.y); x.rotate(s.rotation * Math.PI / 180);
        x.strokeStyle = s.locked ? '#b0b8c4' : '#4f7cff'; x.lineWidth = lw; x.setLineDash(s.locked ? [4 / this.k, 3 / this.k] : []);
        x.strokeRect(-w / 2, -h / 2, w, h); x.setLineDash([]);
        if (!s.locked) {
          x.beginPath(); x.moveTo(0, -h / 2); x.lineTo(0, -h / 2 - ROT_GAP); x.stroke();
          const hs = HANDLE / this.k;
          x.fillStyle = '#4f7cff';
          for (const sx of [-1, 0, 1]) for (const sy of [-1, 0, 1]) if (sx || sy) x.fillRect(sx * w / 2 - hs / 2, sy * h / 2 - hs / 2, hs, hs);
          x.beginPath(); x.arc(0, -h / 2 - ROT_GAP, 6 / this.k, 0, Math.PI * 2); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 3 / this.k; x.strokeStyle = '#ffa500'; x.stroke();
        }
        // 중심점
        x.beginPath(); x.arc(0, 0, 5 / this.k, 0, Math.PI * 2); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 2.5 / this.k; x.strokeStyle = '#4f7cff'; x.stroke();
        x.restore();
      }
    }
  }
  window.Stage = Stage; window.STAGE_W = W; window.STAGE_H = H;
})();
