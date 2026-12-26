// 카드 준비 창(카드 고르기 → 사진 → 편지)과 선생님께 보내기
(function () {
  const $ = s => document.querySelector(s);
  const HI = window.CARD_LEVEL === 'hi', PRE = HI ? 'xmascard-hi2.' : 'xmascard.';
  const SETUP = PRE + 'setup', PROJECT = PRE + 'project', CARDID = PRE + 'id';
  window.SAVE_KEY = PROJECT;
  window.RESET_KEYS = [SETUP, CARDID];
  // 학교: 첫 화면(index.html)에서 고른 것. 안 골랐으면 첫 화면으로.
  const asked = new URLSearchParams(location.search).get('s');
  const school = SCHOOLS.includes(asked) ? asked : localStorage.getItem('xmascard.school');
  if (!SCHOOLS.includes(school)) { location.replace('index.html'); return; }
  localStorage.setItem('xmascard.school', school);
  $('.lesson-no').textContent += ' · ' + school;
  $('#sendSchool').textContent = school;
  const IDEAS = [
    '엄마 아빠랑 ______ 할 때 제일 행복해요.',
    '올해 엄마 아빠한테 제일 고마웠던 날은 ______',
    '산타 할아버지보다 엄마 아빠가 더 좋은 이유는 ______',
    '내년엔 내가 엄마 아빠한테 ______ 해 줄게요!',
    '엄마 아빠, 비밀 하나 알려 줄게요. 사실 나는 ______',
    '엄마 아빠는 나의 최애예요. 1등 이유는 ______',
    '잔소리도 사랑이란 거, 이제 조금 알 것 같아요.',
    '크리스마스 선물로 ______ 받고 싶지만, 엄마 아빠가 제일 좋아요.',
    '엄마 아빠한테 미안했던 일은 ______. 앞으로는 ______ 할게요.',
  ];

  let setup = JSON.parse(localStorage.getItem(SETUP) || 'null');
  let draft = setup ? { ...setup } : { design: null, face: null, name: '', msg: '' };
  let stream = null, page = 0, onDone = null;

  // ---------- 창 ----------
  function show(p) {
    page = p;
    document.querySelectorAll('.wiz-page').forEach(el => el.hidden = +el.dataset.p !== p);
    document.querySelectorAll('.wiz-steps span').forEach(el => { el.classList.toggle('on', +el.dataset.s === p); el.classList.toggle('done', +el.dataset.s < p); });
    if (p === 1) startCam(); else stopCam();
    if (p === 2) { $('#inName').value = draft.name || ''; $('#inMsg').value = draft.msg || ''; checkLetter(); }
  }
  function openWiz(start = 0) { $('#wiz').hidden = false; renderDesigns(); show(start); }

  // 1. 카드 고르기
  function renderDesigns() {
    const T = CARD.THEME;
    $('#designs').innerHTML = Object.keys(T).map(k => `<button class="design ${draft.design === k ? 'on' : ''}" data-d="${k}">${T[k].cover()}<b>${T[k].name}</b></button>`).join('');
    $('#go0').disabled = !draft.design;
  }
  $('#designs').onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; draft.design = b.dataset.d; renderDesigns(); };
  $('#go0').onclick = () => show(1);

  // 2. 사진 찍기
  async function startCam() {
    showShot(draft.face);
    if (draft.face || stream) return;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false });
      $('#video').srcObject = stream; $('#camMsg').textContent = '';
    } catch (e) { $('#camMsg').textContent = '카메라를 켤 수 없어요. 선생님께 말해 주세요.'; }
  }
  function stopCam() { if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } }
  function showShot(src) {
    $('#shot').hidden = !src; $('#video').hidden = !!src;
    if (src) $('#shot').src = src;
    $('#btnSnap').hidden = !!src; $('#btnRetake').hidden = !src;
    $('#go1').disabled = !src && draft.face !== false;
  }
  $('#btnSnap').onclick = async () => {
    if (!stream) return startCam();
    $('#btnSnap').disabled = true;
    for (const n of [3, 2, 1]) { $('#count').hidden = false; $('#count').textContent = n; await new Promise(r => setTimeout(r, 800)); }
    $('#count').hidden = true;
    const v = $('#video'), s = Math.min(v.videoWidth, v.videoHeight), c = document.createElement('canvas');
    c.width = c.height = 240;
    const x = c.getContext('2d');
    x.translate(240, 0); x.scale(-1, 1); // 거울처럼
    x.drawImage(v, (v.videoWidth - s) / 2, (v.videoHeight - s) / 2, s, s, 0, 0, 240, 240);
    draft.face = c.toDataURL('image/jpeg', 0.85);
    $('#btnSnap').disabled = false;
    $('.cam-circle').classList.remove('flash'); void $('.cam-circle').offsetWidth; $('.cam-circle').classList.add('flash');
    stopCam(); showShot(draft.face);
  };
  $('#btnRetake').onclick = () => { draft.face = null; showShot(null); startCam(); };
  $('#btnNoCam').onclick = () => { draft.face = false; stopCam(); show(2); };
  $('#go1').onclick = () => show(2);

  // 3. 편지
  function checkLetter() {
    draft.name = $('#inName').value.trim(); draft.msg = $('#inMsg').value.trim();
    $('#msgCount').textContent = $('#inMsg').value.length;
    $('#go2').disabled = !draft.name || draft.msg.length < 5;
  }
  $('#inName').oninput = checkLetter; $('#inMsg').oninput = checkLetter;
  let ideaI = Math.floor(Math.random() * IDEAS.length);
  $('#btnIdea').onclick = () => {
    const b = $('#ideaBubble'); ideaI = (ideaI + 1) % IDEAS.length;
    b.innerHTML = `<small>이렇게 시작해 볼까요? 빈칸은 <b>우리 집 이야기</b>로 채워요.</small>${IDEAS[ideaI].replace(/______/g, '<u>　　　　</u>')}<button id="ideaMore">다른 힌트</button>`;
    b.hidden = false; $('#ideaMore').onclick = $('#btnIdea').onclick;
  };
  $('#go2').onclick = async () => {
    checkLetter(); if ($('#go2').disabled) return;
    show(3);
    setup = { design: draft.design, face: draft.face || null, name: draft.name, msg: draft.msg };
    localStorage.setItem(SETUP, JSON.stringify(setup));
    await CARD.build(setup);
    $('#wiz').hidden = true;
    if (onDone) { const f = onDone; onDone = null; f(); }
  };
  document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => show(+b.dataset.back));

  // ---------- 엔진 시작 전 준비 ----------
  window.READY = new Promise(resolve => {
    const go = () => {
      if (!localStorage.getItem(PROJECT)) localStorage.setItem(PROJECT, JSON.stringify({ objects: CARD.initialObjects(), selectedId: 'k_cover', step: 0, scenes: [{ id: 's1', name: '장면 1' }], scene: 's1' }));
      resolve();
    };
    if (setup) CARD.build(setup).then(go);
    else { onDone = go; openWiz(0); }
  });

  // 카드·사진·편지 고치기 (만든 코드는 그대로)
  $('#btnEditCard').onclick = () => {
    if (window.app && app.running) app.setRunning(false);
    draft = { ...setup };
    onDone = async () => { await CARD.refresh(['card_bg', 'card_cover', 'card_me', 'card_letter']); app.changed(); app.toast('카드를 고쳤어요'); };
    openWiz(0);
  };

  // ---------- 선생님께 보내기 ----------
  const sendBox = $('#sendBox');
  $('#btnSend').onclick = () => {
    if (window.app && app.running) app.setRunning(false);
    $('#inWho').value = localStorage.getItem('xmascard.whoName') || '';
    $('#sendMsg').innerHTML = ''; $('#sendOk').disabled = false; sendBox.hidden = false;
  };
  $('#sendCancel').onclick = () => sendBox.hidden = true;
  $('#sendOk').onclick = async () => {
    const who = $('#inWho').value.trim().slice(0, 10);
    if (!who) { $('#sendMsg').textContent = '이름을 써요.'; return; }
    localStorage.setItem('xmascard.whoName', who);
    $('#sendOk').disabled = true; $('#sendMsg').textContent = '보내는 중이에요…';
    const id = localStorage.getItem(CARDID) || STORE.newId();
    const proj = JSON.parse(localStorage.getItem(PROJECT) || '{}');
    const project = JSON.stringify({ objects: (proj.objects || []).filter(o => !o.clone), scenes: proj.scenes || [{ id: 's1', name: '장면 1' }], ...(HI ? { level: 'hi' } : {}), school, who });
    try {
      await STORE.save(id, { design: setup.design, name: setup.name, msg: setup.msg, face: setup.face || '', project });
      localStorage.setItem(CARDID, id);
      $('#sendMsg').innerHTML = `<b class="ok">선생님께 보냈어요!</b> <a href="view.html?c=${id}" target="_blank">내 카드 미리 보기</a>`;
    } catch (e) {
      console.warn(e);
      $('#sendMsg').innerHTML = '<b class="bad">보내지 못했어요.</b> 선생님께 말해 주세요.';
      $('#sendOk').disabled = false;
    }
  };
})();
