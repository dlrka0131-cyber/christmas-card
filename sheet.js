// 코드 한 장 보기: 완성 카드의 코드 전부 + 꾸미기 예시를 진짜 블록 모양으로 한 화면에 펼쳐 보여 준다
(function () {
  const HI = window.CARD_LEVEL === 'hi';
  // ['블록', {필드}, {DO: [...안쪽]}, {빈칸: 값 블록}] 목록 → Blockly 저장 모양
  const val = v => typeof v === 'number' ? { type: 'num', fields: { N: v } } : typeof v === 'string' ? { type: 'txt', fields: { T: v } }
    : { type: v[0], fields: v[1] || {} };
  const chain = l => {
    if (!l.length) return undefined;
    const [type, fields, inner, vals] = l[0], b = { type, fields: fields || {}, inputs: {} };
    for (const [k, v] of Object.entries(inner || {})) b.inputs[k] = { block: chain(v) };
    for (const [k, v] of Object.entries(vals || {})) b.inputs[k] = { block: val(v) };
    const n = chain(l.slice(1)); if (n) b.next = { block: n };
    return b;
  };
  const S = (type, SIG) => [type, { SIG }];
  const wait = SEC => ['wait_secs', { SEC }], next = ['set_costume', { COSTUME: 'next' }];
  const loop = (...DO) => ['repeat_forever', null, { DO }];
  const HIDE = [['when_run'], ['hide']], onSurprise = (...l) => [S('when_signal', 'surprise'), ['show'], ...l];

  // 위 칸: 카드가 움직이는 데 필요한 코드 전부
  const BASE = [
    ['card_cover', '표지', [[['when_run'], ['show']], [['when_object_click'], ['hide'], S('send_signal', 'open')]]],
    ['card_lights', '전구', [[['when_run'], loop(next, wait(0.3))]]],
    ['card_me', '나', [HIDE, onSurprise()]],
    ['card_letter', '편지', [HIDE, [S('when_signal', 'surprise'), wait(1), ['show']]]],
    ['card_dark', '어둠', [[['when_run'], ['erase_effects'], ['show']],
      [S('when_signal', 'open'), wait(2.5), ['repeat_basic', { COUNT: 10 }, { DO: [['add_effect', { EFFECT: 'transparency', N: 10 }], wait(0.05)] }], ['hide'], S('send_signal', 'surprise')]]]
  ];
  // 아래 칸: 꾸미기 예시 (그림을 새로 넣고 이대로 짜면 그대로 움직인다)
  const SNOW = ['x_flake', '눈 내리기', [[...HIDE], [S('when_signal', 'surprise'), loop(['create_clone', { WHO: 'self' }], wait(0.3))],
    [['when_clone_start'], ['set_size', { N: 25 }], ['move_to_xy', null, null, { X: ['random', { A: -230, B: 230 }], Y: 130 }], ['show'],
      ['repeat_basic', { COUNT: 140 }, { DO: [['change_y', { N: -2 }]] }], ['delete_clone']]]];
  const MORE_LOW = [
    ['card_star', '반짝반짝 별', [HIDE, onSurprise(loop(next, wait(0.3)))]],
    ['x_tree', '색이 바뀌는 트리', [HIDE, onSurprise(loop(['add_effect', { EFFECT: 'color', N: 10 }], wait(0.2)))]],
    ['x_rudolph', '달리는 루돌프', [HIDE, onSurprise(loop(
      ['move_to_xy', null, null, { X: -280, Y: -90 }], ['move_xy_secs', { SEC: 4 }, null, { X: 280, Y: -90 }]))]],
    ['gift', '빙글 도는 선물', [HIDE, onSurprise(), [['when_object_click'], ['repeat_basic', { COUNT: 36 }, { DO: [['rotate_by', { DEG: 10 }]] }]]]],
    SNOW
  ];
  const MORE_HI = [
    ['card_me', '한마디 하기', [[S('when_signal', 'surprise'), ['show'], ['say_secs', { SEC: 3, KIND: 'say' }, null, { TEXT: '사랑해요!' }]]]],
    ['x_bell', '종 누르면 소리', [HIDE, onSurprise(), [['when_object_click'], ['play_sound', { SND: 'bell' }]]]],
    ['card_star', '마우스 따라오는 별', [HIDE, onSurprise(loop(['move_to_obj', { WHO: 'mouse' }]))]],
    ['x_heart', '마우스가 닿으면 커지기', [HIDE, onSurprise(loop(['if_else', null, { DO: [['set_size', { N: 90 }]], ELSE: [['set_size', { N: 60 }]] }, { COND: ['touching', { WHAT: 'mouse' }] }]))]],
    SNOW
  ];
  const MORE = HI ? MORE_HI : MORE_LOW;

  const el = document.createElement('div');
  el.className = 'sheet'; el.hidden = true;
  el.innerHTML = `<div class="sheet-box"><div class="sheet-top"><h2>코드 한눈에 보기 <small>누르면 크게 보여요</small></h2><button class="sheet-close">닫고 코딩하기</button></div>
    <div class="sheet-body"><div class="sheet-in"><div class="sheet-row"></div></div></div></div>`;
  document.body.appendChild(el);
  let drawn = false;

  // 읽기 전용 작업판에 블록을 그린 다음 그림(svg)만 남긴다
  function draw(box, stacks, scale) {
    const tmp = document.createElement('div');
    tmp.style.cssText = 'position:fixed;left:-4000px;top:0;width:1600px;height:1600px';
    document.body.appendChild(tmp);
    const main = Blockly.common.getMainWorkspace();
    const w = Blockly.inject(tmp, { readOnly: true, theme: BC_THEME, renderer: 'roomy', sounds: false, move: { scrollbars: false, drag: false, wheel: false }, media: 'https://unpkg.com/blockly@11/media/' });
    Blockly.serialization.workspaces.load({ blocks: { languageVersion: 0, blocks: stacks.map(s => chain(s)) } }, w);
    w.getAllBlocks(false).forEach(b => b.render && b.render());
    // 긴 코드는 옆 칸에 나란히 놓아 카드 높이를 낮춘다
    let x = 0, y = 0, colW = 0;
    for (const b of w.getTopBlocks(false)) {
      const r = b.getBoundingRectangle(), h = r.bottom - r.top;
      if (y && y + h > 530) { x += colW + 24; y = 0; colW = 0; }
      b.moveBy(x - r.left, y - r.top); y += h + 18; colW = Math.max(colW, r.right - r.left);
    }
    const canvas = w.getCanvas(), bb = canvas.getBBox(), svg = w.getParentSvg();
    canvas.setAttribute('transform', '');
    svg.setAttribute('viewBox', `${bb.x - 2} ${bb.y - 2} ${bb.width + 4} ${bb.height + 4}`);
    svg.removeAttribute('height'); svg.removeAttribute('width');
    svg.style.cssText = `width:${(bb.width + 4) * scale}px;height:${(bb.height + 4) * scale}px;position:static;display:block;background:none`;
    svg.querySelectorAll('.blocklyMainBackground').forEach(n => n.remove());
    const holder = document.createElement('div');
    holder.className = tmp.firstElementChild.className + ' sheet-code';
    holder.appendChild(svg.cloneNode(true));
    box.appendChild(holder);
    w.dispose(); tmp.remove();
    if (main) Blockly.common.setMainWorkspace(main);
  }
  function fill(key, list) {
    const row = el.querySelector('.sheet-row');
    for (const [asset, name, stacks] of list) {
      const c = document.createElement('div');
      c.className = 'sheet-card ' + key;
      c.innerHTML = `<div class="sheet-name"><img src="${ASSETS[asset].url}" alt=""><b>${name}</b><i>${key === 'more' ? '꾸미기' : '카드'}</i></div>`;
      row.appendChild(c);
      draw(c, stacks, 0.62);
    }
  }
  // 스크롤 없이 한 장에 다 들어오는 가장 큰 크기로 맞춘다
  function fit() {
    if (el.hidden) return;
    const body = el.querySelector('.sheet-body'), inner = el.querySelector('.sheet-in');
    for (let z = 1.4; z >= 0.6; z -= 0.02) { inner.style.zoom = z; if (body.scrollHeight <= body.clientHeight && body.scrollWidth <= body.clientWidth) break; }
  }
  async function open() {
    el.hidden = false;
    if (!drawn) {
      drawn = true;
      if (document.fonts) await document.fonts.ready;
      fill('base', BASE); fill('more', MORE);
    }
    fit();
  }
  window.addEventListener('resize', fit);
  const close = () => { el.hidden = true; big.hidden = true; };
  el.querySelector('.sheet-close').onclick = close;
  // 카드를 누르면 그 코드만 크게, 다시 누르면 돌아온다
  const big = document.createElement('div');
  big.className = 'sheet-big'; big.hidden = true; el.appendChild(big);
  big.onclick = () => { big.hidden = true; };
  el.querySelector('.sheet-body').addEventListener('click', e => {
    const c = e.target.closest('.sheet-card'); if (!c) return;
    const k = c.cloneNode(true); big.replaceChildren(k); big.hidden = false; k.style.zoom = 1;
    k.style.zoom = Math.min(2, innerWidth * .92 / k.offsetWidth, innerHeight * .92 / k.offsetHeight);
  });
  el.addEventListener('click', e => { if (e.target === el) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !el.hidden) close(); });
  window.SHEET = { open, close, MORE, chain };
})();
