// 전체 연결: 장면, 오브젝트 목록, 고르기 창, 블록 작업판, 안내 줄, 저장
(function () {
  const $ = s => document.querySelector(s);
  const KEY = window.SAVE_KEY || ('blockclass.' + LESSON.id);
  const ICON = {
    eye: '<svg viewBox="0 0 20 20"><path d="M1 10s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="10" r="3" fill="currentColor"/></svg>',
    eyeOff: '<svg viewBox="0 0 20 20"><path d="M1 10s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 17L17 3" stroke="currentColor" stroke-width="2"/></svg>',
    lock: '<svg viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M7 9V6a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    unlock: '<svg viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M7 9V6a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
  };
  const thumb = o => ASSETS[artOf(o)].url;

  const app = window.app = {
    objects: [], selectedId: null, running: false, step: 0,
    scenes: [{ id: 's1', name: '장면 1' }], scene: 's1', vars: { score: 0 },
    find: id => app.objects.find(o => o.id === id),
    sprites: () => app.objects.filter(o => o.kind === 'sprite' && !o.clone).sort((a, b) => a.created - b.created),
    // 무대에 보이는 오브젝트 (실행 중이면 실행 중인 장면)
    view: () => { const s = app.running && app.runtime.scene ? app.runtime.scene : app.scene; return app.objects.filter(o => o.scene === s); },
    changed(src) { if (src !== 'stage') renderList(); app.stage.dirty = true; persist(); },
    select(id) {
      if (id === app.selectedId) return;
      saveWs(); app.selectedId = id; loadWs(); renderList(); app.stage.dirty = true; persist();
    }
  };

  // ---------- 저장 ----------
  let persistT;
  function persist() {
    clearTimeout(persistT);
    persistT = setTimeout(() => {
      if (app.running) return; // 실행 중 바뀐 모습은 저장하지 않는다
      localStorage.setItem(KEY, JSON.stringify({ objects: app.objects.filter(o => !o.clone), selectedId: app.selectedId, step: app.step, scenes: app.scenes, scene: app.scene }));
    }, 300);
  }
  function restore() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!d) return;
      if (d.scenes && d.scenes.length) app.scenes = d.scenes;
      app.scene = app.scenes.some(s => s.id === d.scene) ? d.scene : app.scenes[0].id;
      app.objects = (d.objects || []).filter(o => ASSETS[o.asset] && !o.clone);
      for (const o of app.objects) { if (!o.scene || !app.scenes.some(s => s.id === o.scene)) o.scene = app.scenes[0].id; o.costume = o.costume || 0; }
      app.selectedId = app.find(d.selectedId) ? d.selectedId : null;
      app.step = d.step || 0;
    } catch (e) { console.warn(e); }
  }

  // ---------- 블록 작업판 ----------
  let ws, loading = false;
  function initBlockly() {
    ws = Blockly.inject('blockly', {
      toolbox: makeToolbox(LESSON.toolbox), theme: BC_THEME, renderer: 'roomy',
      trashcan: true, sounds: false, zoom: { controls: true, startScale: 0.9, wheel: false },
      media: "https://unpkg.com/blockly@11/media/", move: { scrollbars: true, drag: true, wheel: true }, grid: { spacing: 24, length: 2, colour: '#e3e9f1', snap: false }
    });
    app.ws = ws;
    const tb = ws.getToolbox(), fly = tb.getFlyout();
    fly.autoClose = false; // 엔트리처럼 블록 목록이 계속 보이게
    tb.selectItemByPosition(0);
    ws.addChangeListener(e => {
      if (loading || e.isUiEvent) return;
      saveWs(); persist();
    });
  }
  function saveWs() {
    const o = app.find(app.selectedId);
    if (o && ws && !loading) o.script = Blockly.serialization.workspaces.save(ws);
  }
  function loadWs() {
    const o = app.find(app.selectedId);
    loading = true;
    ws.clear();
    if (o && o.script) { try { Blockly.serialization.workspaces.load(o.script, ws); } catch (e) { console.warn(e); } }
    loading = false;
    // 드롭다운 목록(닿았는가 대상, 모양 이름)이 고른 오브젝트에 맞게 다시 만들어지도록 꾸러미를 새로 그린다
    if (curToolbox) { const was = app.openCat(); ws.updateToolbox(makeToolbox(curToolbox)); keepFlyout(was); }
    $('#codeCover').hidden = !!o;
    $('#codeHead').innerHTML = o ? `<img src="${thumb(o)}" alt=""><b>${o.name}</b>의 코드` : '오브젝트를 고르면 여기에서 코드를 만들어요';
  }
  function keepFlyout(was) {
    const tb = ws.getToolbox(); tb.getFlyout().autoClose = false;
    const it = was && tb.getToolboxItemById('cat_' + was);
    tb.clearSelection(); it ? tb.setSelectedItem(it) : tb.selectItemByPosition(0);
  }

  // ---------- 장면 ----------
  const sceneBar = document.createElement('div');
  sceneBar.className = 'scenes'; sceneBar.hidden = !LESSON.scenes;
  $('.stage-wrap').before(sceneBar);
  function renderScenes() {
    if (!LESSON.scenes) return;
    const show = app.running && app.runtime.scene ? app.runtime.scene : app.scene;
    sceneBar.innerHTML = app.scenes.map((s, i) => `<button class="scene ${s.id === show ? 'on' : ''}" data-scene="${s.id}" data-guide="scene:${s.id}">${s.name}${i ? `<i data-del="${s.id}" title="장면 지우기">×</i>` : ''}</button>`).join('')
      + `<button class="scene add" data-guide="scene:add" title="장면 추가하기">+</button>`;
  }
  app.renderScenes = renderScenes;
  app.goScene = id => goScene(id);
  function goScene(id) {
    if (app.running || id === app.scene) return;
    saveWs(); app.scene = id;
    const first = app.objects.find(o => o.scene === id && o.kind === 'sprite') || app.objects.find(o => o.scene === id);
    app.selectedId = first ? first.id : null;
    loadWs(); renderList(); renderScenes(); app.stage.dirty = true; persist();
  }
  sceneBar.addEventListener('click', e => {
    if (app.running) return;
    const del = e.target.closest('[data-del]');
    if (del) {
      const s = app.scenes.find(x => x.id === del.dataset.del);
      if (s && confirm(`'${s.name}'을(를) 지울까요? 그 장면의 오브젝트도 함께 지워져요.`)) {
        app.objects = app.objects.filter(o => o.scene !== s.id);
        app.scenes = app.scenes.filter(x => x !== s);
        if (app.scene === s.id) { app.scene = app.scenes[0].id; app.selectedId = null; loadWs(); }
        renderList(); renderScenes(); app.stage.dirty = true; persist();
      }
      return;
    }
    const b = e.target.closest('[data-scene]');
    if (b) return goScene(b.dataset.scene);
    if (e.target.closest('.add')) {
      let n = 1; while (app.scenes.some(s => s.id === 's' + n)) n++;
      app.scenes.push({ id: 's' + n, name: '장면 ' + (app.scenes.length + 1) });
      goScene('s' + n); renderScenes();
    }
  });

  // ---------- 오브젝트 목록 ----------
  function renderList() {
    const ul = $('#objList');
    ul.innerHTML = '';
    const list = app.objects.filter(o => o.scene === app.scene && !o.clone);
    $('#stageEmpty').hidden = list.length > 0;
    for (const o of list) {
      const li = document.createElement('li');
      li.dataset.guide = 'item:' + o.id;
      if (o.id === app.selectedId) li.className = 'sel';
      li.innerHTML = `<div class="ic">
          <button class="${o.visible ? 'on' : ''}" data-act="eye" data-guide="eye:${o.id}" title="보이기/숨기기">${o.visible ? ICON.eye : ICON.eyeOff}</button>
          <button class="${o.locked ? 'on' : ''}" data-act="lock" data-guide="lock:${o.id}" title="잠그기">${o.locked ? ICON.lock : ICON.unlock}</button>
        </div>
        <div class="thumb"><img src="${thumb(o)}" alt=""></div>
        <div class="nm">${o.name}<small>${o.kind === 'bg' ? '배경' : '그림'}${o.locked ? ' · 잠김' : ''}</small></div>
        <button class="del" data-act="del" title="지우기">×</button>`;
      li.addEventListener('click', e => {
        const act = e.target.closest('[data-act]');
        if (!act) return app.select(o.id);
        e.stopPropagation();
        if (act.dataset.act === 'eye') { o.visible = !o.visible; app.changed(); }
        if (act.dataset.act === 'lock') { o.locked = !o.locked; toast(o.locked ? `${o.name}을(를) 잠갔어요` : `${o.name} 잠금을 풀었어요`); app.changed(); }
        if (act.dataset.act === 'del' && confirm(`'${o.name}'을(를) 지울까요?`)) {
          app.objects.splice(app.objects.indexOf(o), 1);
          if (app.selectedId === o.id) { app.selectedId = null; loadWs(); }
          app.changed();
        }
      });
      ul.appendChild(li);
    }
  }

  // ---------- 오브젝트 고르기 창 ----------
  const KIT = LESSON.kit || [];
  let tab = 'bg', theme = 'all', picks = [];
  function openModal(t) {
    const here = app.objects.filter(o => o.scene === app.scene);
    tab = t || (here.some(o => o.kind === 'bg') ? 'sprite' : 'bg');
    const bg = here.find(o => o.kind === 'bg');
    theme = KIT.length ? 'kit' : bg ? ASSETS[bg.asset].theme : 'all';
    picks = []; $('#modal').hidden = false; renderModal();
  }
  function renderModal() {
    document.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    const chips = $('#chips');
    const keys = [...(KIT.length ? ['kit'] : []), 'all', ...Object.keys(THEMES)];
    chips.innerHTML = tab === 'sprite' ? keys.map(k => `<button data-th="${k}" class="${k === theme ? 'on' : ''}">${k === 'kit' ? '이번 수업' : k === 'all' ? '전체' : THEMES[k]}</button>`).join('') : '';
    chips.hidden = tab !== 'sprite';
    let list = Object.values(ASSETS).filter(a => a.kind === tab && !a.hidden);
    if (tab === 'bg') list = [...list.filter(a => KIT.includes(a.id)), ...list.filter(a => !KIT.includes(a.id))];
    else if (theme === 'kit') list = list.filter(a => KIT.includes(a.id));
    else if (theme !== 'all') list = list.filter(a => a.theme === theme);
    const grid = $('#assetGrid');
    grid.className = 'grid' + (tab === 'bg' ? ' bgs' : '');
    grid.innerHTML = list.map(a => `<button class="card ${picks.includes(a.id) ? 'on' : ''}" data-id="${a.id}" data-guide="card:${a.id}"><img src="${a.url}" alt="">${a.name}</button>`).join('');
    $('#pickInfo').textContent = picks.length ? `${picks.length}개 골랐어요` : (tab === 'bg' ? '배경을 하나 골라요' : '여러 개를 골라도 돼요');
    $('#btnPick').disabled = !picks.length;
  }
  function addObjects() {
    let last;
    for (const id of picks) {
      const a = ASSETS[id];
      const same = app.objects.filter(o => o.asset === id).length;
      const o = {
        id: 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), asset: id, kind: a.kind, scene: app.scene, costume: 0,
        name: a.name + (same ? same + 1 : ''), x: 0, y: 0, size: a.kind === 'bg' ? STAGE_W : (a.size0 || 100), rotation: 0,
        visible: true, locked: false, effects: { color: 0, brightness: 0, transparency: 0 }, script: null, created: Date.now() + app.objects.length
      };
      if (a.kind === 'bg') app.objects.push(o);
      else {
        if (a.pos0) { o.x = a.pos0[0]; o.y = a.pos0[1]; }
        else { const i = app.objects.filter(x => x.scene === app.scene && x.kind === 'sprite').length; o.x = [-120, 0, 120, -60, 60][i % 5]; o.y = [30, -20, 30, -50, -50][i % 5]; }
        // 배경처럼 큰 그림(미로)은 맨 뒤 배경 바로 앞에 둔다
        if (a.under) { const bi = app.objects.findIndex(x => x.scene === app.scene && x.kind === 'bg'); bi >= 0 ? app.objects.splice(bi, 0, o) : app.objects.push(o); }
        else app.objects.unshift(o);
      }
      last = o;
    }
    $('#modal').hidden = true;
    if (last) { saveWs(); app.selectedId = last.id; loadWs(); }
    app.changed();
  }
  app.addAsset = id => { tab = ASSETS[id].kind; picks = [id]; addObjects(); };
  function initModal() {
    $('#btnAdd').onclick = () => openModal();
    $('#modalClose').onclick = () => { $('#modal').hidden = true; };
    $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') $('#modal').hidden = true; });
    document.querySelectorAll('.tab').forEach(b => b.onclick = () => { tab = b.dataset.tab; picks = []; renderModal(); });
    $('#chips').onclick = e => { const b = e.target.closest('[data-th]'); if (b) { theme = b.dataset.th; renderModal(); } };
    $('#assetGrid').onclick = e => {
      const c = e.target.closest('.card'); if (!c) return;
      const id = c.dataset.id;
      if (tab === 'bg') picks = picks[0] === id ? [] : [id];
      else picks = picks.includes(id) ? picks.filter(x => x !== id) : [...picks, id];
      renderModal();
    };
    $('#assetGrid').ondblclick = e => { const c = e.target.closest('.card'); if (c && tab === 'bg') { picks = [c.dataset.id]; addObjects(); } };
    $('#btnPick').onclick = addObjects;
  }

  // ---------- 실행 ----------
  function setRunning(on) {
    if (on === app.running) return;
    if (on) { saveWs(); persist(); app.running = true; app.runtime.start(); document.activeElement && document.activeElement.blur && document.activeElement.blur(); }
    else { app.runtime.stop(); app.running = false; }
    document.body.classList.toggle('running', on);
    app.stage.c.style.cursor = 'default'; app.stage.dirty = true;
    renderScenes();
  }
  app.setRunning = setRunning;
  function toggleFull(on) {
    const box = $('.stage-wrap');
    if (on && !document.fullscreenElement) box.requestFullscreen().catch(() => toast('이 컴퓨터에서는 크게 보기를 쓸 수 없어요'));
    if (!on && document.fullscreenElement) document.exitFullscreen();
  }
  document.addEventListener('fullscreenchange', () => {
    const layer = document.fullscreenElement || document.body;
    layer.appendChild($('#toast'));
    app.stage.fit();
  });

  // 안내 문장이 지금 화면 상태를 알 수 있게
  app.modal = () => ({ open: !$('#modal').hidden, tab, theme, picks: picks.slice() });
  app.openCat = () => {
    if (!ws) return null;
    const tb = ws.getToolbox(), it = tb.getSelectedItem();
    return it && tb.getFlyout().isVisible() ? it.getId().replace('cat_', '') : null;
  };
  app.menuOpen = () => !!(Blockly.DropDownDiv && Blockly.DropDownDiv.isVisible());

  // ---------- 안내 줄 ----------
  let steps, lastMsg = '', curToolbox = null, ideasKey = '', lastShown = '';
  app.idea = -1;
  const svgOf = id => { const b = ws.getBlockById(id); return b ? b.getSvgRoot() : null; };
  function glowEls(targets) {
    const els = [], fs = !!document.fullscreenElement;
    for (const t of targets) {
      const i = t.indexOf(':'), kind = i < 0 ? t : t.slice(0, i), arg = i < 0 ? '' : t.slice(i + 1);
      if (kind === 'add') els.push($('#btnAdd'));
      else if (kind === 'run') els.push(fs ? $('#fsRun') : $('#btnRun'));
      else if (kind === 'stop') els.push(fs ? $('#fsStop') : $('#btnStop'));
      else if (kind === 'full') els.push($('#btnFull'));
      else if (kind === 'pick') els.push($('#btnPick'));
      else if (kind === 'tab') els.push(document.querySelector(`.tab[data-tab="${arg}"]`));
      else if (kind === 'chip') els.push(document.querySelector(`#chips [data-th="${arg}"]`));
      else if (kind === 'done') els.push($('#btnDone'));
      else if (kind === 'stage') els.push($('#stage'));
      else if (kind === 'zoomout') {
        // 축소 단추 그림은 큰 그림을 잘라 쓰므로, 단추 크기만 한 투명 상자를 대신 반짝이게 한다
        const g = document.querySelector('.blocklyZoomOut');
        if (g) { let r = g.querySelector('rect.zoom-hit'); if (!r) { r = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); r.setAttribute('class', 'zoom-hit'); r.setAttribute('width', 32); r.setAttribute('height', 32); r.setAttribute('fill', 'transparent'); r.style.pointerEvents = 'none'; g.appendChild(r); } r.dataset.side = 'right'; els.push(r); }
      }
      else if (['lock', 'item', 'card', 'scene', 'eye'].includes(kind)) els.push(document.querySelector(`[data-guide="${t}"]`));
      else if (kind === 'cat') els.push(document.getElementById('cat_' + arg));
      else if (kind === 'block') {
        const fly = ws.getToolbox().getFlyout();
        if (fly.isVisible()) { const b = fly.getWorkspace().getTopBlocks(false).find(b => b.type === arg); if (b) els.push(b.getSvgRoot()); }
      } else if (kind === 'ws') ws.getAllBlocks(false).filter(b => b.type === arg).forEach(b => els.push(b.getSvgRoot()));
      else if (kind === 'bid') els.push(svgOf(arg));
      else if (kind === 'bfield') {
        // 블록 id.필드 이름 → 그 칸만 빛나게
        const d = arg.lastIndexOf('.'), id = arg.slice(0, d), name = arg.slice(d + 1), b = ws.getBlockById(id), f = b && b.getField(name);
        if (f) { const r = f.getSvgRoot(); if (r) { r.dataset.side = 'up'; els.push(r); } }
      } else if (kind === 'binput') {
        const d = arg.lastIndexOf('.'), id = arg.slice(0, d), name = arg.slice(d + 1), b = ws.getBlockById(id), inp = b && b.getInput(name);
        const tb = inp && inp.connection && inp.connection.targetBlock();
        if (tb) { const r = tb.getSvgRoot(); r.dataset.side = 'up'; els.push(r); }
      } else if (kind === 'field') {
        const [type, name] = arg.split('.');
        ws.getAllBlocks(false).filter(b => b.type === type).forEach(b => { const f = b.getField(name); if (f) { const r = f.getSvgRoot(); r.dataset.side = 'up'; els.push(r); } });
      } else if (kind === 'menu') {
        document.querySelectorAll('.blocklyDropDownDiv .blocklyMenuItem').forEach(m => { if (m.textContent.trim() === arg) { m.dataset.side = 'left'; els.push(m); } });
      }
    }
    return els.filter(Boolean);
  }

  // 눌러야 할 곳: 빛이 테두리를 따라 돌고, 화살표가 통통 튄다 (화살표는 마지막 대상)
  let spotTargets = [];
  let autoScrolled = '';
  const spots = [], arrow = document.createElement('div');
  arrow.className = 'spot-arrow';
  arrow.innerHTML = '<svg viewBox="0 0 40 46"><path d="M12 2h16v20h10L20 44 2 22h10z" fill="#ff6a00" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';
  function placeSpots() {
    const layer = document.fullscreenElement || document.body;
    const items = spotTargets.map(el => ({ el, r: el.getBoundingClientRect() }))
      .filter(x => x.el.isConnected && x.r.width > 0 && x.r.height > 0 && (layer === document.body || layer.contains(x.el)));
    while (spots.length < items.length) { const d = document.createElement('div'); d.className = 'spot'; d.innerHTML = '<i class="halo"></i><i class="ring"></i>'; spots.push(d); }
    spots.forEach((d, i) => {
      if (i >= items.length) { d.style.display = 'none'; return; }
      if (d.parentNode !== layer) layer.appendChild(d);
      const r = items[i].r, p = 6;
      Object.assign(d.style, { display: 'block', left: r.left - p + 'px', top: r.top - p + 'px', width: r.width + p * 2 + 'px', height: r.height + p * 2 + 'px' });
      d.classList.toggle('soft', !!spotTargets.soft && i < items.length - 1);
    });
    const last = items[items.length - 1];
    placeWhy(last);
    if (window.FOCUS) FOCUS.draw(spotTargets, app);
    if (!last) { arrow.style.display = 'none'; return; }
    if (arrow.parentNode !== layer) layer.appendChild(arrow);
    const r = last.r, ds = last.el.dataset && last.el.dataset.side;
    // 오브젝트 목록에서 그림을 고를 때는 아주 큰 화살표가 오른쪽에서 가리킨다
    const big = !!(last.el.matches && last.el.matches('[data-guide^="item:"]'));
    if (big) {
      // 고를 그림이 목록 밖에 숨어 있으면 목록을 저절로 내려서 보이게 (단계마다 한 번)
      const key = app.step + '|' + last.el.dataset.guide, box = last.el.closest('ul,ol,.list,[class*="list"]') || last.el.parentElement;
      if (box && autoScrolled !== key) {
        const br = box.getBoundingClientRect();
        if (r.top < br.top || r.bottom > br.bottom) last.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        autoScrolled = key;
      }
    }
    const side = big ? 'left' : ds || (r.top < 110 ? 'up' : 'down');
    arrow.className = 'spot-arrow dir-' + side + (big ? ' big' : '');
    const k = big ? 2.8 : 1, aw = 40 * k, ah = 46 * k, hx = (side === 'left' || side === 'right') ? ah : aw, hy = (side === 'left' || side === 'right') ? aw : ah;
    const pos = side === 'left' ? { left: r.right + 10, top: r.top + r.height / 2 - ah / 2 }
      : side === 'right' ? { left: r.left - hx - 8, top: r.top + r.height / 2 - ah / 2 }
      : side === 'up' ? { left: r.left + r.width / 2 - aw / 2, top: r.bottom + 12 }
      : { left: r.left + r.width / 2 - aw / 2, top: r.top - hy - 16 };
    Object.assign(arrow.style, { display: 'block', left: pos.left + 'px', top: pos.top + 'px' });
  }
  // 왜 이 블록을 쓰는지: 빛나는 곳 바로 옆 말풍선 (학생 눈이 가는 곳)
  let curWhy = '';
  const whyEl = document.createElement('div'); whyEl.className = 'why-bubble';
  function placeWhy(last) {
    if (!curWhy || !last) { whyEl.style.display = 'none'; return; }
    const layer = document.fullscreenElement || document.body;
    if (whyEl.parentNode !== layer) layer.appendChild(whyEl);
    if (whyEl.dataset.t !== curWhy) { whyEl.innerHTML = `<span class="wb-tag">왜 쓸까요?</span>${curWhy}`; whyEl.dataset.t = curWhy; }
    whyEl.style.display = 'block';
    const r = last.r;
    // 코드를 가리지 않게: 블록 꾸러미(플라이아웃) 칸 안에 놓는다
    const fe = [...document.querySelectorAll('.blocklyFlyout')].map(e => e.getBoundingClientRect()).find(b => b.width > 120 && b.height > 100);
    let left, top, side, w, h;
    if (fe) {
      whyEl.style.maxWidth = Math.min(340, fe.width - 16) + 'px';
      w = whyEl.offsetWidth; h = whyEl.offsetHeight; left = fe.left + 8;
      const cx = r.left + r.width / 2;
      if (cx >= fe.left && cx <= fe.right) {
        // 꾸러미 안의 블록 → 그 블록 바로 아래(자리가 없으면 위)
        top = r.bottom + 16; side = 'u';
        if (top + h > Math.min(fe.bottom, innerHeight) - 6) { top = r.top - h - 16; side = 'd'; }
        whyEl.style.setProperty('--ax', Math.max(18, Math.min(w - 30, cx - left - 8)) + 'px');
      } else if (r.left >= fe.right - 4) {
        // 코드 칸의 자리 → 꾸러미 칸에, 그 높이에 맞춰
        top = r.top + r.height / 2 - 30; side = 'r';
      }
    }
    if (side === undefined) {
      whyEl.style.maxWidth = ''; w = whyEl.offsetWidth; h = whyEl.offsetHeight;
      left = r.right + 26; top = r.top + r.height / 2 - 30; side = 'l';
      if (left + w > innerWidth - 10) { left = Math.max(10, r.left - w - 26); side = 'r'; }
    }
    top = Math.max(10, Math.min(innerHeight - h - 10, top));
    whyEl.dataset.side = side;
    Object.assign(whyEl.style, { left: left + 'px', top: top + 'px' });
  }
  setInterval(placeSpots, 40);

  // ---------- 힌트: 손가락이 직접 보여 준다 (대신 해 주지는 않음) ----------
  const hand = document.createElement('div');
  hand.className = 'hint-hand';
  hand.innerHTML = '<svg viewBox="0 0 48 56"><path d="M17 4c2.6 0 4.6 2 4.6 4.6v17.2l1.6-.4V20c0-2.5 2-4.4 4.4-4.4s4.4 2 4.4 4.4v5.4l1.2-.2v-2.4c0-2.4 2-4.3 4.3-4.3s4.3 2 4.3 4.3v14.6C41.8 48 35 54 26.6 54h-2.4c-6 0-10.4-2.6-13.6-7.6L4.4 36.8c-1.4-2.2-.8-5 1.4-6.4 2-1.2 4.6-.8 6 1l2.6 3.2V8.6C14.4 6 16.4 4 17 4z" fill="#fff" stroke="#3a2a20" stroke-width="3" stroke-linejoin="round"/><path d="M21.6 26v8M30.4 25v9M39 25v9" stroke="#3a2a20" stroke-width="2.4" stroke-linecap="round"/></svg>';
  document.body.appendChild(hand);
  let hintBusy = false;
  const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + Math.min(r.width / 2, 60), y: r.top + r.height / 2 }; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function moveHand(p, ms) { hand.style.transition = `left ${ms}ms ease-in-out, top ${ms}ms ease-in-out, transform .15s`; hand.style.left = p.x + 'px'; hand.style.top = p.y + 'px'; await wait(ms + 30); }
  async function tap() { hand.classList.add('press'); await wait(220); hand.classList.remove('press'); await wait(180); }
  app.hint = async function () {
    if (hintBusy) return;
    const t = spotTargets.filter(el => el.isConnected && el.getBoundingClientRect().width > 0);
    if (!t.length) { toast('안내 글을 읽고 버튼을 눌러 보세요'); return; }
    hintBusy = true;
    (document.fullscreenElement || document.body).appendChild(hand);
    const to = t[t.length - 1], from = t.length > 1 ? t[0] : null; // 블록 → 붙일 자리
    const a = center(to);
    hand.style.transition = 'none'; hand.style.left = (a.x + 80) + 'px'; hand.style.top = (a.y + 90) + 'px'; hand.style.display = 'block'; hand.style.opacity = '1';
    await wait(30);
    for (let k = 0; k < 2; k++) {
      await moveHand(a, 650);
      const inFly = to.closest && to.closest('.blocklyFlyout');
      if (from || inFly) {
        hand.classList.add('press'); await wait(250);
        const r = from ? from.getBoundingClientRect() : null, w = $('#blockly').getBoundingClientRect();
        await moveHand(r ? { x: r.left + 24, y: r.bottom + 8 } : { x: w.left + w.width * .55, y: w.top + 110 }, 1100);
        hand.classList.remove('press'); await wait(400);
      } else { await tap(); await tap(); }
    }
    hand.style.opacity = '0'; await wait(300); hand.style.display = 'none';
    hintBusy = false;
  };

  function guideTick() {
    // 블록을 끌고 가는 동안에는 넘어가지 않는다 (꾸러미에 도로 놓으면 단계만 지나가 버린다)
    if (ws.isDragging()) return;
    let s = steps[app.step];
    // 이미 해 둔 단계는 차례로 넘어간다
    for (let n = 0; n < 3 && s && s.check && !s.manual && !s.final; n++) {
      let ok = false; try { ok = s.check(); } catch (e) { console.warn(e); }
      if (!ok) break;
      go(app.step + 1); s = steps[app.step];
    }
    // 단계마다 보이는 블록이 다르면 꾸러미를 바꾼다
    const tbSpec = s.toolbox || LESSON.toolbox;
    if (tbSpec !== curToolbox) { const was = app.openCat(); curToolbox = tbSpec; ws.updateToolbox(makeToolbox(tbSpec)); keepFlyout(was); }
    // 생각 단추
    const ideas = s.ideas ? s.ideas() : [];
    const key = ideas.join('|') + '#' + app.idea;
    if (key !== ideasKey) {
      ideasKey = key;
      $('#guideIdeas').innerHTML = ideas.map((t, i) => `<button data-idea="${i}" class="${i === app.idea ? 'on' : ''}">${t}</button>`).join('');
      $('#guideIdeas').hidden = !ideas.length;
    }
    let html = '';
    try { html = s.msg(); } catch (e) { console.warn(e); }
    try { curWhy = s.card || app.running ? '' : (typeof s.why === 'function' ? s.why() : s.why) || ''; } catch (e) { curWhy = ''; }
    if (s.goal && !s.card) html = `<span class="goal">${s.goal}</span>` + html;
    if (html !== lastMsg) { $('#guideMsg').innerHTML = html; lastMsg = html; $('#fsMsg').innerHTML = html; }
    $('#btnDone').hidden = !s.manual || !!s.card;
    // 자유 꾸미기에서는 힌트·건너뛰기 대신 '코드 한눈에 보기' (처음 들어오면 한 번 저절로 열린다)
    if ($('#btnSheet')) {
      $('#btnSheet').hidden = !s.final; $('#btnHint').hidden = $('#btnNext').hidden = !!s.final;
      if (s.final && !sheetShown) { sheetShown = true; SHEET.open(); }
      if (!s.final) sheetShown = false;
    }
    // 단계 사이 안내 팝업
    showCard(s.card && !app.running ? s : null);
    // 실행 중 장면이 바뀌면 장면 표시도 바꾼다
    const shown = app.running && app.runtime.scene ? app.runtime.scene : app.scene;
    if (shown !== lastShown) { lastShown = shown; renderScenes(); }
    // 고르기 창이 열려 있으면 창 뒤는 표시하지 않고, 고른 뒤에는 '추가하기'를 가리킨다
    let g = [];
    try { g = s.glow ? s.glow() : []; } catch (e) { console.warn(e); }
    if (s.card && !app.running) spotTargets = [];
    else if (!$('#modal').hidden && !s.modal) spotTargets = picks.length && !s.final ? [$('#btnPick')] : [];
    else {
      spotTargets = glowEls(g); spotTargets.soft = !!g.soft;
      // 붙일 자리는 밝게만 하고 눌리지는 않게 (붙여 둔 블록이 떨어지지 않게)
      spotTargets.dest = g.some(t => t.startsWith('block:')) ? glowEls(g.filter(t => /^(bid|binput):/.test(t))) : [];
    }
    // 자유 꾸미기에서는 모두 푼다
    spotTargets.off = !!(s.final || s.card);
    document.body.classList.toggle('fo-guided', !!LESSON.focus && !s.final);
  }
  let cardFor = null, sheetShown = false;
  function showCard(s) {
    let el = $('#stepCard');
    if (!el) {
      el = document.createElement('div'); el.id = 'stepCard'; el.className = 'step-card'; el.hidden = true;
      el.innerHTML = '<div class="sc-box"><div class="sc-art"></div><div class="sc-body"><span class="sc-badge"></span><h2></h2><p class="sc-text"></p><ol class="sc-todo"></ol><button class="sc-ok">알겠어요!</button></div></div>';
      document.body.appendChild(el);
      el.querySelector('.sc-ok').onclick = () => go(app.step + 1);
    }
    if (!s) { el.hidden = true; cardFor = null; return; }
    if (cardFor === app.step && !el.hidden) return;
    cardFor = app.step;
    const c = s.card;
    el.querySelector('.sc-art').innerHTML = (c.bg && ASSETS[c.bg] ? `<img class="bg" src="${ASSETS[c.bg].url}" alt=""${c.bgc ? ` style="background:${c.bgc}"` : ''}>` : '') +
      (c.sprites || []).map(([id, x, y, w, r = 0]) => ASSETS[id] ? `<img class="sp" src="${ASSETS[id].url}" style="left:${x}%;top:${y}%;width:${w}%;--r:${r}deg" alt="">` : '').join('');
    el.querySelector('.sc-art').hidden = !c.bg && !(c.sprites || []).length;
    el.querySelector('.sc-badge').textContent = c.badge || '다음에 할 일';
    el.querySelector('h2').innerHTML = c.title;
    el.querySelector('.sc-text').innerHTML = c.text || '';
    el.querySelector('.sc-todo').innerHTML = (c.todo || []).map(t => `<li>${t}</li>`).join('');
    el.querySelector('.sc-todo').hidden = !(c.todo || []).length;
    el.querySelector('.sc-ok').textContent = c.ok || '알겠어요!';
    el.hidden = false; el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
    spotTargets = [];
  }
  function go(i) {
    i = Math.max(0, Math.min(steps.length - 1, i));
    if (i === app.step) return;
    app.step = i; app.idea = -1; persist();
    $('#guideNo').textContent = i + 1;
    $('#guideFill').style.width = (i / (steps.length - 1) * 100) + '%';
    const g = $('#guide'); g.classList.remove('pop'); void g.offsetWidth; g.classList.add('pop');
    if (steps[i].final) toast(LESSON.title + ' 완성!');
  }

  let toastT;
  function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 1800); }
  app.toast = toast;

  // ---------- 시작 ----------
  async function boot() {
    if (window.READY) await window.READY;
    await loadAssets();
    restore();
    app.stage = new Stage($('#stage'), app);
    app.runtime = new Runtime(app);
    initBlockly(); initModal();
    renderList(); renderScenes(); loadWs();
    steps = app.steps = LESSON.steps(app);
    app.step = Math.min(app.step, steps.length - 1);
    $('#guideTotal').textContent = steps.length;
    $('#guideNo').textContent = app.step + 1;
    $('#guideFill').style.width = (app.step / (steps.length - 1) * 100) + '%';
    document.querySelectorAll('.js-run').forEach(b => b.onclick = () => setRunning(true));
    document.querySelectorAll('.js-stop').forEach(b => b.onclick = () => setRunning(false));
    $('#btnFull').onclick = () => toggleFull(true);
    $('#fsExit').onclick = () => toggleFull(false);
    $('#btnDone').onclick = () => go(app.step + 1);
    $('#guideIdeas').onclick = e => { const b = e.target.closest('[data-idea]'); if (b) app.idea = +b.dataset.idea; guideTick(); };
    $('#btnPrev').onclick = () => go(app.step - 1);
    if ($('#btnHint')) $('#btnHint').onclick = () => app.hint();
    if ($('#btnSheet')) $('#btnSheet').onclick = () => SHEET.open();
    $('#btnNext').onclick = () => go(app.step + 1);
    $('#btnReset').onclick = () => { if (confirm('지금까지 만든 것을 모두 지우고 처음부터 할까요?')) { localStorage.removeItem(KEY); (window.RESET_KEYS || []).forEach(k => localStorage.removeItem(k)); location.reload(); } };
    setInterval(guideTick, 300); guideTick();
  }
  boot();
})();
