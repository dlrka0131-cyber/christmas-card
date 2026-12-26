// 누를 곳만 밝게: 안내 단계에서는 빛나는 곳만 눌리고 나머지는 어둡게 막는다.
// app.js가 40ms마다 FOCUS.draw(빛나는 대상들, app)을 부른다. 마지막 자유 꾸미기·팝업에서는 꺼진다.
(function () {
  const el = cls => { const d = document.createElement('div'); d.className = cls; d.style.display = 'none'; document.body.appendChild(d); return d; };
  const shade = el('fo-shade');     // 보이는 어둠 (클릭은 통과)
  const wall = el('fo-wall');       // 안 보이는 벽 (어두운 곳 클릭 막기)
  const tags = [el('fo-tag'), el('fo-tag')];
  let down = null, dragging = false, lastKey = '', idleAt = Date.now(), shownClip = '', wallClip = '', ac = null;

  const rectOf = (e, p) => { const r = e.getBoundingClientRect(); return { l: r.left - p, t: r.top - p, r: r.right + p, b: r.bottom + p }; };
  // 겹치는 구멍은 하나로 합친다 (겹친 곳이 다시 막히지 않게)
  function merge(list) {
    const out = list.slice();
    for (let i = 0; i < out.length; i++) for (let j = i + 1; j < out.length; j++) {
      const a = out[i], b = out[j];
      if (a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b) {
        out[i] = { l: Math.min(a.l, b.l), t: Math.min(a.t, b.t), r: Math.max(a.r, b.r), b: Math.max(a.b, b.b) };
        out.splice(j, 1); j = i;
      }
    }
    return out;
  }
  const box = h => `M${h.l} ${h.t}V${h.b}H${h.r}V${h.t}Z`; // 바깥과 반대 방향
  function clip(area, holes) {
    return `path("M${area.l} ${area.t}H${area.r}V${area.b}H${area.l}Z${merge(holes).map(box).join('')}")`;
  }

  // 작업판에 혼자 떨어져 있는 같은 블록은 다시 끌 수 있게 밝혀 둔다
  function strays(app, targets) {
    const fly = targets.filter(e => e.closest && e.closest('.blocklyFlyout'));
    if (!fly.length || !app.ws) return [];
    const fws = app.ws.getToolbox().getFlyout().getWorkspace();
    const types = fly.map(e => fws.getTopBlocks(false).find(b => b.getSvgRoot() === e)).filter(Boolean).map(b => b.type);
    return app.ws.getTopBlocks(false)
      .filter(b => types.includes(b.type) && b.previousConnection)
      .map(b => b.getSvgRoot());
  }

  function hide() {
    shade.style.display = wall.style.display = 'none';
    tags.forEach(t => t.style.display = 'none');
    lastKey = '';
  }
  function tag(i, r, text) {
    const t = tags[i];
    t.textContent = text; t.style.display = 'block';
    const top = r.t - t.offsetHeight - 4;
    t.style.left = Math.max(6, Math.min(innerWidth - t.offsetWidth - 6, r.l)) + 'px';
    t.style.top = (top < 4 ? r.b + 4 : top) + 'px';
  }

  // 눌러야 할 곳이 화면 밖이면 데려온다 (어두운 곳은 막혀 있어 아이가 직접 밀 수 없다)
  function bring(app, targets) {
    for (const e of targets) {
      if (e.matches('[data-guide^="item:"]')) {
        const r = e.getBoundingClientRect(), l = e.parentElement.getBoundingClientRect();
        if (r.top < l.top - 4 || r.bottom > l.bottom + 4) e.scrollIntoView({ block: 'nearest' });
      }
    }
    const code = targets.find(e => e.closest('.blocklyBlockCanvas') && !e.closest('.blocklyFlyout'));
    if (!code || !app.ws) return;
    const area = document.querySelector('#blockly').getBoundingClientRect();
    const fly = [...document.querySelectorAll('.blocklyFlyout')].map(f => f.getBoundingClientRect()).find(f => f.width > 120 && f.height > 100);
    const L = (fly ? fly.right : area.left) + 16, R = area.right - 16, T = area.top + 8, B = area.bottom - 16;
    const r = code.getBoundingClientRect();
    // 큰 덩어리는 왼쪽 위(시작 부분)가 보이면 된다
    const w = Math.min(r.width, 220), h = Math.min(r.height, 120);
    const dx = r.left < L ? r.left - L : r.left + w > R ? r.left + w - R : 0;
    const dy = r.top < T ? r.top - T : r.top + h > B ? r.top + h - B : 0;
    if (dx || dy) app.ws.scroll(app.ws.scrollX - dx, app.ws.scrollY - dy);
  }

  function draw(targets, app) {
    const on = !!(window.LESSON && LESSON.focus) && !targets.off && !document.fullscreenElement;
    const main = document.querySelector('.main');
    const live = on ? targets.filter(e => e.isConnected && e.getBoundingClientRect().width > 0) : [];
    const dest = live.filter(e => (targets.dest || []).includes(e));
    const press = live.filter(e => !dest.includes(e));
    if (!main || !press.length) return hide();
    if (dragging) { // 끌고 가는 블록과 붙일 자리가 잘 보이게 어둠을 걷는다
      shade.style.display = wall.style.display = 'none';
      tags.forEach(t => t.style.display = 'none');
      return;
    }
    bring(app, live);
    const area = rectOf(main, 0);
    const open = [...press, ...strays(app, press)].map(e => rectOf(e, 9));
    const s = clip(area, [...open, ...dest.map(e => rectOf(e, 9))]), w = clip(area, open);
    shade.style.display = wall.style.display = 'block';
    if (s !== shownClip) shade.style.clipPath = shownClip = s;
    if (w !== wallClip) wall.style.clipPath = wallClip = w;

    const first = press[press.length - 1];
    const drag = first.closest && first.closest('.blocklyFlyout');
    // 메뉴가 열려 있으면 이름표가 고를 칸을 가리지 않게 뺀다
    const menu = app.menuOpen && app.menuOpen();
    if (menu) tags.forEach(t => t.style.display = 'none');
    else {
      tag(0, rectOf(first, 9), drag ? '끌어요!' : '여기 눌러요!');
      if (drag && dest.length) tag(1, rectOf(dest[0], 9), '여기에 붙여요'); else tags[1].style.display = 'none';
    }

    // 한참 가만히 있으면 손가락이 먼저 보여 준다
    const key = app.step + '|' + live.length + '|' + drag;
    if (key !== lastKey) { lastKey = key; idleAt = Date.now(); }
    else if (Date.now() - idleAt > 9000 && app.hint) { idleAt = Date.now(); app.hint(); }
  }

  function pop() {
    try {
      ac = ac || new AudioContext();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.frequency.setValueAtTime(420, t); o.frequency.exponentialRampToValueAtTime(880, t + .09);
      g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .14);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .15);
    } catch (e) { /* 소리가 안 나도 괜찮다 */ }
  }
  // 어두운 곳을 누르면: 뿅 + 눌러야 할 곳이 통통
  wall.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation();
    pop();
    document.body.classList.remove('fo-nudge'); void document.body.offsetWidth; document.body.classList.add('fo-nudge');
  });
  ['click', 'contextmenu', 'wheel'].forEach(n => wall.addEventListener(n, e => { e.preventDefault(); e.stopPropagation(); }, { passive: false }));

  document.addEventListener('pointerdown', e => {
    idleAt = Date.now();
    down = e.target.closest && e.target.closest('.blocklyDraggable') ? { x: e.clientX, y: e.clientY } : null;
  }, true);
  document.addEventListener('pointermove', e => {
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) dragging = true;
  }, true);
  ['pointerup', 'pointercancel'].forEach(n => window.addEventListener(n, () => { down = null; dragging = false; idleAt = Date.now(); }, true));

  window.FOCUS = { draw };
})();
