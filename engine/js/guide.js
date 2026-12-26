// 2차시부터 같이 쓰는 안내 도우미: 버튼 모양 글자, 블록 찾기, 단계 만들기
(function () {
  const ICON = {
    plus: '<svg viewBox="0 0 20 20"><path d="M10 3v14M3 10h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>',
    stop: '<svg viewBox="0 0 20 20"><rect x="4" y="4" width="12" height="12" rx="2" fill="currentColor"/></svg>',
    full: '<svg viewBox="0 0 20 20"><path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lock: '<svg viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M7 9V6a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
  };
  const chip = (cls, text, icon) => `<span class="chip ${cls}">${icon ? ICON[icon] : ''}${text || ''}</span>`;
  const C = {
    ADD: chip('c-add', '오브젝트 추가하기', 'plus'), PICK: chip('c-add', '추가하기'), LOCK: chip('c-lock', '', 'lock'),
    DONE: chip('c-done', '다 했어요'), RUN: chip('c-run', '시작하기', 'play'), STOP: chip('c-stop', '정지하기', 'stop'),
    FULL: chip('c-full', '크게 보기', 'full'), PLUS: chip('c-scene', '+'),
    TAB: t => chip('c-tab', t), CAT: k => chip('c-cat ' + k, CAT_NAMES[k]), DROP: t => chip('c-drop', t + ' ▾'),
    SCENE: t => chip('c-scene', t), KEY: k => chip('c-key', KEY_NAMES[k] || k)
  };
  // 받침에 따라 을/를, 이/가, 으로/로
  const DIGIT = { 0: 1, 1: 2, 2: 0, 3: 1, 4: 0, 5: 0, 6: 1, 7: 2, 8: 2, 9: 0 }; // 0 받침없음 1 받침 2 ㄹ받침
  function jong(w) {
    w = String(w).replace(/<[^>]+>/g, '').trim();
    const ch = w[w.length - 1];
    if (/[0-9]/.test(ch)) { const t = w.replace(/^-/, ''); return /[1-9]0+$/.test(t) ? 1 : DIGIT[ch]; }
    const c = w.charCodeAt(w.length - 1) - 0xAC00;
    if (c < 0 || c >= 11172) return 0;
    const j = c % 28; return j === 0 ? 0 : j === 8 ? 2 : 1;
  }
  const josa = (w, a, b) => jong(w) ? a : b;               // 을/를, 이/가, 은/는
  const ro = w => jong(w) === 1 ? '으로' : '로';            // 으로/로
  const dots = (n, total) => `<span class="dots">${[...Array(total)].map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;

  // 안내 문장 속 블록 모양
  const LABEL = {
    when_mouse_click: '마우스를 클릭했을 때', if_else: '만일 ~ 아니면', wait_until: '될 때까지 기다리기', set_rotation: '방향 정하기',
    say_secs: '몇 초 동안 말하기', say: '말하기', say_clear: '말하기 지우기', set_effect: '효과 정하기', layer: '맨 앞으로 옮기기', flip: '좌우 모양 뒤집기',
    play_sound: '소리 재생하기', play_sound_wait: '소리 재생하고 기다리기', and_op: '그리고', or_op: '또는', not_op: '아니다', mouse_down: '마우스를 클릭했는가?',
    calc_op: '계산하기', self_prop: '자신의 좌표', mouse_xy: '마우스 좌표',
    when_signal: '카드 열기 신호를 받았을 때', send_signal: '카드 열기 신호 보내기',
    when_run: '시작하기 버튼을 클릭했을 때', when_object_click: '오브젝트를 클릭했을 때', when_key: '키를 눌렀을 때', when_scene_start: '장면이 시작되었을 때',
    start_scene: '장면 시작하기', wait_secs: '몇 초 기다리기', wait_val: '초 기다리기', move_to_obj: '위치로 이동하기', look_at: '쪽 바라보기', move_dir: '이동 방향으로 움직이기', add_op: '+', score_value: '점수', repeat_basic: '번 반복하기', repeat_forever: '계속 반복하기', repeat_until: '이 될 때까지 반복하기',
    if_then: '만일 (이)라면', stop_code: '코드 멈추기', create_clone: '자신의 복제본 만들기', delete_clone: '이 복제본 삭제하기', when_clone_start: '복제본이 처음 생성되었을 때',
    move_xy_secs: '2 초 동안 위치로 이동하기', move_to_xy: 'x: y: 위치로 이동하기', change_x: 'x 좌표를 바꾸기', change_y: 'y 좌표를 바꾸기', rotate_by: '방향을 회전하기',
    show: '모양 보이기', hide: '모양 숨기기', set_costume: '다음 모양으로 바꾸기', change_size: '크기를 바꾸기', set_size: '크기를 정하기', add_effect: '효과 주기', erase_effects: '효과 모두 지우기',
    touching: '에 닿았는가?', key_pressed: '키가 눌러져 있는가?', compare: '10 > 10', random: '무작위 수', timer_value: '초시계 값', timer_ctl: '초시계 시작하기', change_score: '점수에 더하기'
  };
  const pill = type => `<span class="blk ${BLOCK_CAT[type]}">${LABEL[type]}</span>`;

  // ---------- 코드 살펴보기 ----------
  const tops = o => (o && o.script && o.script.blocks && o.script.blocks.blocks) || [];
  const chainFrom = b => { const a = []; while (b) { a.push(b); b = b.next && b.next.block; } return a; };
  function match(b, spec) {
    const [t, cond] = spec.split('?');
    if (!b || b.type !== t) return false;
    return !cond || cond.split('&').every(c => { const [k, v] = c.split('='); return String((b.fields || {})[k]) === v; });
  }
  function walk(chain, path, i, last) {
    if (i >= path.length) return last;
    const it = path[i];
    if (it[0] === '/') { const inp = last && last.inputs && last.inputs[it.slice(1)]; return walk(chainFrom(inp && inp.block), path, i + 1, last); }
    if (it[0] === '=') {
      const inp = last && last.inputs && last.inputs[it.slice(1)], vb = inp && inp.block;
      return vb && match(vb, path[i + 1]) ? walk([], path, i + 2, vb) : null;
    }
    for (let k = 0; k < chain.length; k++) if (match(chain[k], it)) { const r = walk(chain.slice(k + 1), path, i + 1, chain[k]); if (r) return r; }
    return null;
  }
  // P(오브젝트, '모자블록[#몇번째]', '블록', '/DO'(안으로), '=COND'(빈칸), ...) → 찾은 마지막 블록
  function P(o, ...path) {
    if (!o) return null;
    const [hat, nth] = path[0].split('#');
    let hs = tops(o).filter(b => match(b, hat));
    if (nth) hs = hs[nth - 1] ? [hs[nth - 1]] : [];
    for (const h of hs) { const r = walk(chainFrom(h.next && h.next.block), path, 1, h); if (r) return r; }
    return null;
  }
  const hatCount = (o, type) => tops(o).filter(b => b.type === type).length;
  // 숫자 칸 값 (필드 또는 빈칸 속 숫자)
  function getNum(b, name) {
    if (!b) return undefined;
    if (b.fields && name in b.fields) return Number(b.fields[name]);
    const i = b.inputs && b.inputs[name], v = i && (i.block || i.shadow);
    return v && v.type === 'num' ? Number(v.fields.N) : undefined;
  }
  // 그 숫자를 바꿀 수 있는 칸의 블록 id.필드
  function numSlot(b, name) {
    if (b.fields && name in b.fields) return b.id + '.' + name;
    const i = b.inputs && b.inputs[name], v = i && (i.block || i.shadow);
    return v && v.type === 'num' ? v.id + '.N' : null;
  }

  window.GUIDE = function (app) {
    // ---- 시험용: 단계를 자동으로 해 보는 함수 (화면에는 쓰이지 않음) ----
    const wsb = j => j && app.ws.getBlockById(j.id);
    const prep = o => { if (app.running) app.setRunning(false); if (app.scene !== o.scene) app.goScene(o.scene); if (app.selectedId !== o.id) app.select(o.id); };
    function solveBlk(o, path) {
      prep(o);
      const spec = path[path.length - 1], type = spec.split('?')[0].split('#')[0], prev = path[path.length - 2] || '';
      const nb = Blockly.serialization.blocks.append({ type, ...(SHADOWS[type] ? { inputs: JSON.parse(JSON.stringify(SHADOWS[type])) } : {}) }, app.ws);
      const cond = spec.split('#')[0].split('?')[1];
      if (cond) cond.split('&').forEach(c => { const [k, v] = c.split('='); nb.setFieldValue(v, k); });
      if (path.length === 1) { nb.moveBy(30 + 420 * (app.ws.getTopBlocks(false).length - 1), 30); return; }
      if (prev[0] === '=') { wsb(P(o, ...path.slice(0, -2))).getInput(prev.slice(1)).connection.connect(nb.outputConnection); return; }
      if (prev[0] === '/') {
        const c = wsb(P(o, ...path.slice(0, -2))).getInput(prev.slice(1)).connection; let t = c.targetBlock();
        if (!t) c.connect(nb.previousConnection); else { while (t.getNextBlock()) t = t.getNextBlock(); t.nextConnection.connect(nb.previousConnection); }
        return;
      }
      wsb(P(o, ...path.slice(0, -1))).nextConnection.connect(nb.previousConnection);
    }
    const setF = (o, j, name, v) => { prep(o); const b = wsb(j); if (b.getField(name)) b.setFieldValue(v, name); else { const t = b.getInput(name).connection.targetBlock(); t.setFieldValue(v, 'N'); } };

    const sid = i => app.scenes[i] && app.scenes[i].id;
    const obj = (asset, si = 0) => app.objects.find(o => o.asset === asset && !o.clone && o.scene === sid(si));
    const thumb = o => `<img class="msg-thumb" src="${ASSETS[artOf(o)].url}" alt="">`;
    const who = (o, a, b) => o ? `${thumb(o)}<b>${o.name}</b>${josa(o.name, a, b)}` : '';
    const sceneName = si => (app.scenes[si] && app.scenes[si].name) || `장면 ${si + 1}`;

    // 고르기 창: 열기 → 탭 → 그림 고르기 → 추가하기
    function add(asset, si = 0, why = '') {
      const a = ASSETS[asset], tab = a.kind, tabName = tab === 'bg' ? '배경' : '그림';
      return {
        modal: true, solve: () => { if (app.scene !== sid(si)) app.goScene(sid(si)); app.addAsset(asset); },
        msg: () => {
          if (app.scene !== sid(si)) return `${C.SCENE(sceneName(si))}을 눌러요.`;
          const m = app.modal();
          if (!m.open) return `${why ? why + ' ' : ''}${C.ADD}를 눌러요.`;
          if (m.tab !== tab) return `${C.TAB(tabName)}을 눌러요.`;
          if (tab === 'sprite' && m.theme !== 'kit' && m.theme !== 'all' && m.theme !== a.theme) return `${C.TAB('이번 수업')}을 눌러요.`;
          return m.picks.includes(asset) ? `${C.PICK}를 눌러요.` : `<img class="msg-thumb" src="${a.url}" alt=""><b>${a.name}</b>${josa(a.name, '을', '를')} 골라요.`;
        },
        check: () => !!obj(asset, si),
        glow: () => {
          if (app.scene !== sid(si)) return ['scene:' + sid(si)];
          const m = app.modal();
          if (!m.open) return ['add'];
          if (m.tab !== tab) return ['tab:' + tab];
          if (tab === 'sprite' && m.theme !== 'kit' && m.theme !== 'all' && m.theme !== a.theme) return ['chip:kit'];
          return m.picks.includes(asset) ? ['pick'] : ['card:' + asset];
        }
      };
    }
    function lock(asset, si = 0) {
      return {
        msg: () => app.scene !== sid(si) ? `${C.SCENE(sceneName(si))}을 눌러요.` : `${C.LOCK}를 눌러서 ${who(obj(asset, si), '을', '를')} <b>잠가요</b>.`,
        check: () => { const o = obj(asset, si); return o && o.locked; }, solve: () => { obj(asset, si).locked = true; app.changed(); },
        glow: () => app.scene !== sid(si) ? ['scene:' + sid(si)] : obj(asset, si) ? ['lock:' + obj(asset, si).id] : []
      };
    }
    function sceneAdd(n, why = '') {
      return {
        msg: () => `${why ? why + ' ' : ''}${C.PLUS}를 눌러서 <b>새 장면</b>을 만들어요.`,
        check: () => app.scenes.length >= n, glow: () => ['scene:add'], solve: () => document.querySelector('[data-guide="scene:add"]').click()
      };
    }
    // 코드를 만들 오브젝트가 골라져 있는지 먼저 본다
    function ensure(getO, step) {
      const pre = () => {
        const o = getO(); if (!o) return null;
        if (app.running) return { msg: `${C.STOP}를 눌러요.`, glow: ['stop'] };
        if (app.scene !== o.scene) { const i = app.scenes.findIndex(s => s.id === o.scene); return { msg: `${C.SCENE(sceneName(i))}을 눌러요.`, glow: ['scene:' + o.scene] }; }
        if (app.selectedId !== o.id) return { msg: `${who(o, '을', '를')} 눌러요.`, glow: ['item:' + o.id] };
        return null;
      };
      return { ...step, msg: () => { const p = pre(); return p ? p.msg : step.msg(); }, glow: () => { const p = pre(); return p ? p.glow : step.glow(); },
        why: () => pre() ? '' : (typeof step.why === 'function' ? step.why() : step.why || '') };
    }
    const WHY = t => t ? `<span class="why"><b>왜?</b> ${t}</span>` : '';
    // 블록 끌어 오기: 꾸러미 → 블록. 붙일 곳도 같이 빛난다
    function blk(getO, path, opt = {}) {
      const type = path[path.length - 1].split('?')[0].split('#')[0], cat = BLOCK_CAT[type];
      const prev = path[path.length - 2] || '';
      const where = opt.where || (path.length === 1 ? '끌어 와요.' : prev[0] === '/' ? '<b>안에</b> 넣어요.' : prev[0] === '=' ? '<b>빈칸</b>에 넣어요.' : '<b>아래에</b> 딱 붙여요.');
      // 붙일 자리
      const dest = () => {
        if (path.length === 1) return [];
        const o = getO();
        if (prev[0] === '=') { const pb = P(o, ...path.slice(0, -2)); return pb ? ['binput:' + pb.id + '.' + prev.slice(1)] : []; }
        const pp = prev[0] === '/' ? path.slice(0, -2) : path.slice(0, -1);
        const pb = P(o, ...pp); return pb ? ['bid:' + pb.id] : [];
      };
      const check = opt.check || (path.length === 1 && opt.n ? () => hatCount(getO(), type) >= opt.n : () => !!P(getO(), ...path));
      return ensure(getO, {
        solve: () => solveBlk(getO(), path),
        msg: () => (app.openCat() === cat ? `${pill(type)} 블록을 ${where}` : `${C.CAT(cat)}${josa(CAT_NAMES[cat], '을', '를')} 눌러요.`),
        why: () => app.openCat() === cat ? opt.why : '',
        check,
        glow: () => { if (opt.noGlow) return []; if (app.openCat() !== cat) return ['cat:' + cat]; const g = [...dest(), 'block:' + type]; g.soft = true; return g; }
      });
    }
    // 숫자 바꾸기
    function num(getO, path, name, value, opt = {}) {
      return ensure(getO, {
        solve: () => setF(getO(), P(getO(), ...path), name, value),
        msg: () => `${opt.what ? opt.what + ' ' : ''}숫자를 <b>${value}</b>${ro(value)} 바꿔요.`,
        why: opt.why,
        check: () => getNum(P(getO(), ...path), name) === value,
        glow: () => { if (opt.noGlow) return []; const b = P(getO(), ...path); const s = b && numSlot(b, name); return s ? ['bfield:' + s] : []; }
      });
    }
    // 드롭다운 고르기
    function drop(getO, path, name, value, label, opt = {}) {
      const V = () => typeof value === 'function' ? value() : value, L = () => typeof label === 'function' ? label() : label;
      const tgt = () => opt.block ? opt.block() : P(getO(), ...path);
      return ensure(getO, {
        solve: () => { prep(getO()); wsb(tgt()).setFieldValue(V(), name); },
        msg: () => {
          if (app.menuOpen()) return `<b>${L()}</b>${josa(L(), '을', '를')} 골라요.`;
          const b = tgt(), wb = b && app.ws.getBlockById(b.id), f = wb && wb.getField(name);
          return `${opt.why ? opt.why + ' ' : ''}${C.DROP(f ? f.getText() : '')}${josa(f ? f.getText() : '', '을', '를')} 눌러요.`;
        },
        check: opt.check || (() => { const b = P(getO(), ...path); return !!b && String((b.fields || {})[name]) === String(V()); }),
        glow: () => { if (opt.noGlow) return []; const b = tgt(); return b ? ['bfield:' + b.id + '.' + name, 'menu:' + L()] : []; }
      });
    }
    // 무작위 수 범위 두 칸
    function range(getO, path, a, b, why) {
      return ensure(getO, {
        solve: () => { const r = P(getO(), ...path); setF(getO(), r, 'A', a); setF(getO(), r, 'B', b); },
        msg: () => `숫자를 <b>${a}</b>부터 <b>${b}</b>${ro(b)} 바꿔요.`,
        why,
        check: () => { const r = P(getO(), ...path); return !!r && getNum(r, 'A') === a && getNum(r, 'B') === b; },
        glow: () => { const r = P(getO(), ...path); if (!r) return []; const g = []; if (getNum(r, 'A') !== a) g.push('bfield:' + r.id + '.A'); if (getNum(r, 'B') !== b) g.push('bfield:' + r.id + '.B'); return g; }
      });
    }
    function run(msgRunning, check, glowRunning) {
      return {
        msg: () => app.running ? msgRunning() : `${C.RUN}를 눌러요.`,
        isRun: true, check: () => app.running && check(), glow: () => app.running ? (glowRunning ? glowRunning() : []) : ['run']
      };
    }
    const stop = () => ({ msg: () => `${C.STOP}를 눌러요.`, check: () => !app.running, glow: () => ['stop'], solve: () => app.setRunning(false) });
    // 코드 작게 보기 (- 단추)
    const ZOOM = '<span class="chip c-zoom"><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 10h8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></span>';
    // to: 목표 크기(− 한 번 0.75, 두 번 0.625)
    const zoomOut = (getO, why, to = 0.75) => ensure(getO, {
      msg: () => `${why ? why + ' ' : ''}${ZOOM}를 눌러서 코드를 <b>작게</b> 보여요.`,
      check: () => app.ws.scale <= to + 0.01, glow: () => ['zoomout'], solve: () => app.ws.setScale(to)
    });
    // 단계 사이 안내 팝업: { bg, sprites, badge, title, text, todo, ok }
    const card = (c) => ({ card: c, manual: true, msg: () => `안내를 읽고 <b>${c.ok || '알겠어요!'}</b>를 눌러요.`, glow: () => [], solve: () => document.querySelector('#stepCard .sc-ok').click() });
    const manual = (msg, glow) => ({ msg, manual: true, glow: () => glow ? glow() : ['done'] });
    // 마지막: 내 생각 더하기
    function final(title, ideas, toolbox, opt = {}) {
      return {
        final: true, toolbox,
        msg: () => { const i = ideas[app.idea]; return i ? i.msg() : opt.msg ? opt.msg() : `<b>${title} 완성!</b> 이제 <b>내 생각</b>을 더해서 바꿔 봐요.`; },
        ideas: () => ideas.map(i => i.name),
        glow: () => { const i = ideas[app.idea]; return i && i.glow ? i.glow() : opt.glow ? opt.glow() : []; }
      };
    }
    const catThen = (type) => () => app.openCat() === BLOCK_CAT[type] ? ['block:' + type] : ['cat:' + BLOCK_CAT[type]];
    const idea = (name, text, type) => ({
      name,
      msg: () => type && app.openCat() !== BLOCK_CAT[type] ? `${C.CAT(BLOCK_CAT[type])}${josa(CAT_NAMES[BLOCK_CAT[type]], '을', '를')} 눌러요.` : text(),
      glow: type ? catThen(type) : null
    });

    return { C, josa, ro, dots, pill, P, getNum, hatCount, sid, obj, who, thumb, sceneName, add, lock, sceneAdd, ensure, blk, num, drop, range, zoomOut, card, run, tops, match, stop, manual, final, idea };
  };
})();
