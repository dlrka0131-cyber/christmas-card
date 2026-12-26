// 카드 재료 만들기: 학생이 고른 디자인·사진·편지로 배경·표지·나·편지·눈송이 그림을 만든다
// (만들기 화면과 부모님 보기 화면이 같이 쓴다. art.js 다음에 불러온다)
(function () {
  const THEME = {
    night: { name: '눈 오는 밤', page: '#16214a', page2: '#2c4383', accent: '#fff4c8', suit: '#d9443f', hat: '#d9443f', gift: ['#ffd34d', '#d9443f'],
      paper: '#fffdf4', line: '#c9d6f0', ink: '#2c4a8a', bg: () => nightBg(), cover: () => n_cover,
      t: { y: 128, c: '#fff4c8', sc: '#b8862a', glow: true, hc: '#16214a', hb: '#fff4c8' } },
    room: { name: '따뜻한 거실', page: '#7a1f1d', page2: '#b8322f', accent: '#fff8ea', suit: '#3f9b5a', hat: '#d9443f', gift: ['#4fb3ff', '#ffd34d'],
      paper: '#fff8ea', line: '#f0cfa8', ink: '#b8322f', bg: () => roomBg() + fireplace(20), cover: () => r_cover,
      t: { y: 124, c: '#b8322f', sc: '#f0c9a0', glow: false, hc: '#fff8ea', hb: '#7a1f1d' } },
    sky: { name: '썰매 하늘', page: '#2a1b52', page2: '#5a3d8f', accent: '#fff3cf', suit: '#d9443f', hat: '#d9443f', gift: ['#b48cff', '#ffd34d'],
      paper: '#fdf6ff', line: '#e0d0f2', ink: '#5a3a96', bg: () => skyBg(), cover: () => s_cover,
      t: { y: 180, c: '#fff3cf', sc: '#4a2f7a', glow: true, hc: '#2a1b52', hb: '#fff3cf' } },
    candy: { name: '진저브레드', page: '#e76a8c', page2: '#ff9fb8', accent: '#fff', suit: '#ff5c86', hat: '#ff5c86', gift: ['#8fd3ff', '#ff5c86'],
      paper: '#fff8ef', line: '#ffd0dc', ink: '#c25a33', bg: () => candyBg(), cover: () => g_cover,
      t: { y: 124, c: '#c25a33', sc: '#ffc4d4', glow: false, hc: '#fff', hb: '#ff5c86' } },
  };

  const O = 'stroke="#5b3b2e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const O2 = 'stroke="#5b3b2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const eye = (x, y, r = 3.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2a211c"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .32}" fill="#fff"/>`;
  const cheek = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="2.8" fill="#ff9fb3" opacity=".75"/>`;
  const wrap = (vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${inner}</svg>`;
  const url = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  const flake = (c = '#fff', st = '#9fc3ea') => {
    let arms = '';
    for (let i = 0; i < 6; i++) arms += `<g transform="rotate(${i * 60} 50 50)"><path d="M50 50V12M50 26l-9-9M50 26l9-9M50 38l-7-6M50 38l7-6" fill="none" stroke="${st}" stroke-width="11" stroke-linecap="round"/><path d="M50 50V12M50 26l-9-9M50 26l9-9M50 38l-7-6M50 38l7-6" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/></g>`;
    return arms + `<circle cx="50" cy="50" r="8" fill="${c}" stroke="${st}" stroke-width="2.5"/>`;
  };

  // 전구 줄: 모양 2개 — 켜진 전구가 번갈아 바뀐다 (어두운 화면에서 또렷하게)
  const lights = ph => {
    const f = x => 12 + 14 * Math.abs(Math.sin(Math.PI * x / 96));
    let wire = 'M0 ' + f(0).toFixed(1);
    for (let x = 4; x <= 480; x += 4) wire += ' L' + x + ' ' + f(x).toFixed(1);
    const C = ['#ff4d4d', '#ffd23f', '#3fd46a', '#4fb3ff', '#ff7ad9', '#ff9a3c'];
    const D = ['#6e2a2a', '#6b5a22', '#21593a', '#284f6e', '#6b2f5c', '#6b4222'];
    let defs = '', b = '';
    C.forEach((c, k) => { defs += `<radialGradient id="lg${ph}${k}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".45" stop-color="${c}" stop-opacity=".45"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`; });
    for (let i = 0; i < 12; i++) {
      const x = 20 + i * 40, y = f(x), k = i % C.length, on = (i + ph) % 2 === 0, r = (i % 2 ? 12 : -12);
      const glow = on ? `<circle cx="0" cy="22" r="26" fill="url(#lg${ph}${k})"/>` : '';
      const body = on ? C[k] : D[k];
      b += `<g transform="translate(${x} ${y}) rotate(${r})">${glow}<rect x="-5" y="0" width="10" height="9" rx="2" fill="#3c5a44" stroke="#24382a" stroke-width="1.5"/><path d="M-9 14 C-9 6 9 6 9 14 C9 26 3 34 0 36 C-3 34 -9 26 -9 14z" fill="${body}" stroke="#3b2a22" stroke-width="2"/>${on ? '<ellipse cx="-3.5" cy="15" rx="2.5" ry="5" fill="#fff" opacity=".85"/><circle cx="0" cy="20" r="3.5" fill="#fff" opacity=".6"/>' : ''}</g>`;
    }
    return `<defs>${defs}</defs><path d="${wire}" fill="none" stroke="#24382a" stroke-width="3" stroke-linecap="round"/>${b}`;
  };
  // 반짝이 별: 1번 = 작고 흐린 별, 2번 = 크게 빛나는 별 (번갈아 바꾸면 반짝반짝)
  const STAR = 'M50 4c5 28 18 41 46 46-28 5-41 18-46 46-5-28-18-41-46-46 28-5 41-18 46-46z';
  const twinkle = `<g transform="translate(50 50) scale(.55) translate(-50 -50)"><path d="${STAR}" fill="#e8d48a" stroke="#a8803a" stroke-width="4" stroke-linejoin="round" opacity=".75"/></g>`;
  const twinkle2 = `<defs><radialGradient id="sg"><stop offset="0" stop-color="#fff6c0" stop-opacity=".95"/><stop offset=".5" stop-color="#ffe066" stop-opacity=".35"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="url(#sg)"/><g transform="translate(50 50) scale(.8) translate(-50 -50)"><path d="${STAR}" fill="#ffe066" stroke="#c9902a" stroke-width="3" stroke-linejoin="round"/><path d="M50 26c2 13 10 21 22 24-12 2-20 10-22 22-2-12-10-20-22-22 12-3 20-11 22-24z" fill="#fffbe0"/></g><path d="M50 2v9M50 89v9M2 50h9M89 50h9" stroke="#fff3a6" stroke-width="3" stroke-linecap="round"/>`;

  // 꾸미기 스티커 (직접 그린 그림, 100×100)
  const STICK = {
    x_snowman: ['눈사람', `<circle cx="50" cy="70" r="24" fill="#fff" ${O}/><circle cx="50" cy="36" r="17" fill="#fff" ${O}/><path d="M34 22h32l-3-6H37z" fill="#3a2a20" ${O2}/><rect x="40" y="4" width="20" height="14" rx="2" fill="#3a2a20" ${O2}/><rect x="40" y="13" width="20" height="4" fill="#e0443e"/>${eye(44, 34, 2.8)}${eye(56, 34, 2.8)}<path d="M50 39l11 3-11 2z" fill="#ff9a3c" ${O2}/>${cheek(40, 42)}${cheek(60, 42)}<path d="M32 50q18 8 36 0l2 7q-6 3-10 3l2 12-7 1-2-12q-12 0-23-4z" fill="#e0443e" ${O2}/><circle cx="50" cy="66" r="2.6" fill="#3a2a20"/><circle cx="50" cy="76" r="2.6" fill="#3a2a20"/>`],
    x_rudolph: ['루돌프', `<path d="M30 30c-10-6-14-18-8-24M26 18l-10-4M24 10l-8 2M70 30c10-6 14-18 8-24M74 18l10-4M76 10l8 2" fill="none" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/><ellipse cx="26" cy="40" rx="9" ry="6" fill="#b47a48" ${O2} transform="rotate(-25 26 40)"/><ellipse cx="74" cy="40" rx="9" ry="6" fill="#b47a48" ${O2} transform="rotate(25 74 40)"/><path d="M50 22c18 0 26 14 26 30 0 20-12 34-26 34S24 72 24 52c0-16 8-30 26-30z" fill="#b47a48" ${O}/><ellipse cx="50" cy="70" rx="16" ry="12" fill="#e3b98c"/>${eye(41, 48)}${eye(59, 48)}<circle cx="50" cy="64" r="8" fill="#ff3d3d" ${O2}/><circle cx="47" cy="61" r="2.4" fill="#fff" opacity=".8"/>${cheek(35, 58)}${cheek(65, 58)}<path d="M45 76q5 4 10 0" fill="none" stroke="#5b3b2e" stroke-width="2.4" stroke-linecap="round"/>`],
    x_bell: ['종', `<path d="M50 18c-17 0-24 14-24 30 0 12-4 18-10 24h68c-6-6-10-12-10-24 0-16-7-30-24-30z" fill="#ffcf3a" ${O}/><path d="M38 34c-3 6-4 14-4 22" fill="none" stroke="#fff6c0" stroke-width="5" stroke-linecap="round" opacity=".8"/><circle cx="50" cy="78" r="7" fill="#e8a21a" ${O2}/><path d="M50 18c-8-10-22-10-20-2s14 6 20 2c6 4 18 6 20-2s-12-8-20 2z" fill="#e0443e" ${O2}/><circle cx="50" cy="17" r="4" fill="#c8312c" ${O2}/>`],
    x_tree: ['트리', `<rect x="43" y="80" width="14" height="14" fill="#9a6a44" ${O2}/><path d="M50 30L82 84H18z" fill="#3f9b5a" ${O}/><path d="M50 18L74 58H26z" fill="#4fb36a" ${O}/><path d="M28 70q22 8 44-6M32 52q18 6 34-6" fill="none" stroke="#ffd34d" stroke-width="3"/>${[[36, 72, '#ff5c5c'], [62, 64, '#4fb3ff'], [46, 56, '#ffd34d'], [58, 44, '#ff8fd0'], [40, 44, '#7be07b'], [66, 78, '#ffd34d']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="${c}" ${O2}/>`).join('')}<polygon points="50,4 53.5,12 62,12 55,17 58,25 50,20 42,25 45,17 38,12 46.5,12" fill="#ffd34d" ${O2}/>`],
    x_ball: ['장식볼', `<path d="M50 8v8" stroke="#c9a23e" stroke-width="3"/><rect x="42" y="14" width="16" height="10" rx="2" fill="#e8c45a" ${O2}/><circle cx="50" cy="58" r="34" fill="#e0443e" ${O}/><path d="M18 52q32 12 64 0M20 68q30 10 60 0" fill="none" stroke="#fff" stroke-width="4" opacity=".85"/><ellipse cx="38" cy="42" rx="9" ry="6" fill="#fff" opacity=".55" transform="rotate(-30 38 42)"/>`],
    x_candle: ['촛불', `<path d="M50 6c8 10 10 18 0 26-10-8-8-16 0-26z" fill="#ffb02e" ${O2}/><path d="M50 16c4 6 4 10 0 14-4-4-4-8 0-14z" fill="#fff1a0"/><rect x="38" y="34" width="24" height="56" rx="5" fill="#e0443e" ${O}/><path d="M44 40v40" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/><path d="M38 44q6 6 10 0t14 0" fill="#fff" ${O2}/><ellipse cx="50" cy="92" rx="22" ry="5" fill="#3f9b5a" ${O2}/>`],
    x_heart: ['하트', `<path d="M50 86C20 64 10 48 10 34c0-14 10-24 22-24 8 0 14 4 18 12 4-8 10-12 18-12 12 0 22 10 22 24 0 14-10 30-40 52z" fill="#ff6b93" ${O}/><ellipse cx="30" cy="30" rx="8" ry="5" fill="#fff" opacity=".6" transform="rotate(-35 30 30)"/>`],
    x_sparkle: ['반짝이', `<path d="M50 6c4 26 18 40 44 44-26 4-40 18-44 44-4-26-18-40-44-44 26-4 40-18 44-44z" fill="#ffe066" ${O}/><path d="M50 26c2 12 10 20 22 24-12 2-20 10-22 22-2-12-10-20-22-22 12-4 20-12 22-24z" fill="#fff8c4"/>`],
    x_ginger: ['쿠키맨', `<circle cx="50" cy="24" r="16" fill="#c98a4f" ${O}/><path d="M36 38h28l20 8q8 6 0 14l-16-3v12l14 20q-2 10-12 6l-14-16-14 16q-10 4-12-6l14-20V57l-16 3q-8-8 0-14z" fill="#c98a4f" ${O}/>${eye(44, 22, 3)}${eye(56, 22, 3)}<path d="M44 30q6 5 12 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="48" r="3.4" fill="#ff5c86"/><circle cx="50" cy="60" r="3.4" fill="#7be07b"/><path d="M22 50l4 4M78 50l-4 4M38 86l4-3M62 86l-4-3" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`],
    x_flake: ['눈 결정', flake('#fff', '#7fb2e6')],
  };

  const loadImg = src => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
  const svgImg = (vb, inner) => loadImg(url(wrap(vb, inner)));
  const FONTS = ['50px CookieRunBlack', '20px CookieRunBlack', '16px Eohang', '700 13px Pretendard'];
  const fontsReady = () => Promise.all(FONTS.map(f => document.fonts.load(f).catch(() => null)));
  function canvas(w, h, k = 2) { const c = document.createElement('canvas'); c.width = w * k; c.height = h * k; const x = c.getContext('2d'); x.scale(k, k); return [c, x]; }

  // 표지: 그림은 SVG, 글씨는 웹폰트로 캔버스에
  async function makeCover(T) {
    const src = T.cover().replace(/<text[\s\S]*?<\/text>/g, '').replace(/<rect x="170" y="232"[^>]*\/>/, '');
    const im = await loadImg(url(src.replace('<svg ', '<svg width="480" height="270" ')));
    const [c, x] = canvas(480, 270);
    x.drawImage(im, 0, 0, 480, 270);
    const t = T.t; x.textAlign = 'center';
    x.font = '50px CookieRunBlack';
    x.fillStyle = t.sc; x.fillText('메리 크리스마스', 240, t.y + 3);
    if (t.glow) { x.shadowColor = t.c; x.shadowBlur = 10; }
    x.fillStyle = t.c; x.fillText('메리 크리스마스', 240, t.y);
    x.shadowBlur = 0;
    x.font = '20px CookieRunBlack'; x.fillText('엄마 아빠에게', 240, t.y + 38);
    x.fillStyle = t.hb; x.beginPath(); x.roundRect(170, 232, 140, 26, 13); x.fill();
    x.fillStyle = t.hc; x.font = '700 13px Pretendard'; x.fillText('눌러서 열어 보세요', 240, 250);
    return c.toDataURL('image/png');
  }
  // 그림 얼굴 (사진이 없을 때)
  const drawnFace = () => face(105, 112, 38);
  // 나: 몸 → 얼굴 사진 → 모자 순서로 겹친다
  async function makeMe(T, photo) {
    const W = 210, H = 262, cx = 105, cy = 112, r = 38;
    const [c, x] = canvas(W, H);
    const body = await svgImg(`0 0 ${W} ${H}`, me(cx, cy, T.suit, '#fff', T.hat, { gift: T.gift, part: 'body' }));
    x.drawImage(body, 0, 0, W, H);
    if (photo) {
      const p = await loadImg(photo);
      x.save(); x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.clip();
      x.drawImage(p, cx - r, cy - r, r * 2, r * 2); x.restore();
      x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.lineWidth = 3; x.strokeStyle = '#5b3b2e'; x.stroke();
    } else {
      x.drawImage(await svgImg(`0 0 ${W} ${H}`, drawnFace()), 0, 0, W, H);
    }
    x.drawImage(await svgImg(`0 0 ${W} ${H}`, me(cx, cy, T.suit, '#fff', T.hat, { gift: T.gift, part: 'hat' })), 0, 0, W, H);
    return c.toDataURL('image/png');
  }
  // 글자를 칸 너비에 맞춰 줄 나누기
  function lines(x, text, maxW) {
    const out = [];
    for (const para of String(text || '').split('\n')) {
      let cur = '';
      for (const ch of para) { if (x.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch.trim() ? ch : ''; } else cur += ch; }
      out.push(cur);
    }
    return out;
  }
  async function makeLetter(T, name, msg) {
    const W = 260, H = 200;
    const [c, x] = canvas(W, H);
    x.fillStyle = 'rgba(60,30,10,.18)'; x.beginPath(); x.roundRect(5, 6, W - 8, H - 8, 12); x.fill();
    x.fillStyle = T.paper; x.strokeStyle = '#5b3b2e'; x.lineWidth = 2.4;
    x.beginPath(); x.roundRect(2, 2, W - 8, H - 8, 12); x.fill(); x.stroke();
    let fs = 14.5, L;
    for (; fs >= 10; fs -= .5) { x.font = `${fs}px Eohang`; L = lines(x, msg, W - 44); if (L.length * fs * 1.55 <= H - 82) break; }
    const lh = fs * 1.55;
    x.strokeStyle = T.line; x.lineWidth = 1.3;
    for (let y = 50 + lh; y < H - 36; y += lh) { x.beginPath(); x.moveTo(16, y + 4); x.lineTo(W - 22, y + 4); x.stroke(); }
    x.fillStyle = T.ink; x.font = '16px Eohang'; x.fillText('사랑하는 엄마 아빠에게', 18, 32);
    x.fillStyle = '#4a3a30'; x.font = `${fs}px Eohang`;
    L.forEach((t, i) => x.fillText(t, 18, 50 + lh * (i + 1)));
    x.fillStyle = T.ink; x.font = '15px Eohang'; x.textAlign = 'right';
    x.fillText(`- ${name || '나'} 올림`, W - 22, H - 20);
    // 귀퉁이 별
    x.drawImage(await svgImg('0 0 40 40', star(20, 20, 13)), W - 38, -6, 34, 34);
    return c.toDataURL('image/png');
  }

  function put(id, a) { window.ASSETS[id] = Object.assign({ id, kind: 'sprite', theme: 'card', hidden: true }, a); }
  // 디자인·사진·편지로 카드 재료를 ASSETS에 넣는다
  async function build(setup) {
    await fontsReady();
    const T = THEME[setup.design] || THEME.night;
    put('card_bg', { kind: 'bg', name: '카드 배경', url: url(wrap('0 0 480 270', T.bg())), w: 480, h: 270 });
    put('card_cover', { name: '표지', url: await makeCover(T), w: 480, h: 270, size0: 480 });
    put('card_me', { name: '나', url: await makeMe(T, setup.face), w: 210, h: 262, size0: 150 });
    put('card_letter', { name: '편지', url: await makeLetter(T, setup.name, setup.msg), w: 260, h: 200, size0: 230 });
    put('card_lights', { name: '전구', cname: '전구 1', url: url(wrap('0 0 480 70', lights(0))), w: 480, h: 70, size0: 480, costumes: ['card_lights', 'card_lights_2'] });
    put('card_lights_2', { name: '전구 2', cname: '전구 2', url: url(wrap('0 0 480 70', lights(1))), w: 480, h: 70 });
    put('card_dark', { name: '어둠', url: url(wrap('0 0 480 270', '<rect width="480" height="270" fill="#050814" opacity=".94"/>')), w: 480, h: 270, size0: 480 });
    put('card_star', { theme: 'xmas', hidden: false, name: '반짝이 별', url: url(wrap('0 0 100 100', twinkle)), w: 100, h: 100, size0: 70, costumes: ['card_star', 'card_star_2'] });
    put('card_star_2', { name: '반짝이 별 2', cname: '반짝이 2', url: url(wrap('0 0 100 100', twinkle2)), w: 100, h: 100 });
    ASSETS.card_star.cname = '반짝이 1';
    put('card_snow', { name: '눈송이', url: url(wrap('0 0 100 100', flake())), w: 100, h: 100, size0: 14 });
    for (const [id, [nm, svg]] of Object.entries(STICK)) put(id, { name: nm, theme: 'xmas', hidden: false, url: url(wrap('0 0 100 100', svg)), w: 100, h: 100, size0: 60 });
    return T;
  }
  // 이미 불러온 그림을 새로 바꿀 때 (사진·편지 고친 뒤)
  async function refresh(ids) {
    await Promise.all(ids.map(id => new Promise(res => {
      const a = ASSETS[id], im = new Image();
      im.onload = () => { const c = document.createElement('canvas'); c.width = a.w; c.height = a.h; const x = c.getContext('2d'); x.drawImage(im, 0, 0, a.w, a.h); IMG[id] = { img: im, alpha: x.getImageData(0, 0, a.w, a.h).data }; res(); };
      im.onerror = res; im.src = a.url;
    })));
  }
  // 미리 넣어 두는 코드 (선생님 블록): ['블록', {필드}, {DO: [...]}] 목록을 Blockly 저장 모양으로
  let bid = 0;
  const chain = list => {
    if (!list.length) return undefined;
    const [type, fields, inner] = list[0], b = { type, id: 'pre' + (bid++) };
    if (fields) b.fields = fields;
    if (inner) b.inputs = Object.fromEntries(Object.entries(inner).map(([k, v]) => [k, { block: chain(v) }]));
    const nx = chain(list.slice(1)); if (nx) b.next = { block: nx };
    return b;
  };
  const code = (...stacks) => ({ blocks: { languageVersion: 0, blocks: stacks.map((st, i) => ({ ...chain(st), x: 30 + 420 * i, y: 30 })) } });
  // 처음 카드 오브젝트들 (위에 있는 것부터)
  // blank: 고학년 자유 코딩 — 그림만 놓고 코드는 비워 둔다
  function initialObjects(opt = {}) {
    let n = 0; bid = 0;
    const ob = (asset, name, x, y, size, extra = {}) => ({ id: 'k_' + asset.replace('card_', ''), asset, kind: ASSETS[asset].kind, scene: 's1', costume: 0, name, x, y, size, rotation: 0,
      visible: true, locked: false, effects: { color: 0, brightness: 0, transparency: 0 }, script: null, created: Date.now() + (n++), ...extra });
    const list = [
      ob('card_cover', '표지', 0, 0, 480, { visible: false, script: code([['when_run'], ['show']]) }),
      ob('card_lights', '전구', 0, 101, 480),
      ob('card_dark', '어둠', 0, 0, 480, { visible: false, script: code(
        [['when_run'], ['erase_effects'], ['show']],
        [['when_signal', { SIG: 'open' }], ['wait_secs', { SEC: 2.5 }], ['repeat_basic', { COUNT: 10 }, { DO: [['add_effect', { EFFECT: 'transparency', N: 10 }], ['wait_secs', { SEC: 0.05 }]] }], ['hide'], ['send_signal', { SIG: 'surprise' }]]) }),
      ob('card_me', '나', -130, -31, 150, { script: code([['when_run'], ['hide']]) }),
      ob('card_letter', '편지', 100, -6, 230, { script: code([['when_run'], ['hide']], [['when_signal', { SIG: 'surprise' }], ['wait_secs', { SEC: 1 }], ['show']]) }),
      ob('card_bg', '카드 배경', 0, 0, 480, { locked: true }),
    ];
    if (opt.blank) for (const o of list) o.script = null;
    return list;
  }
  window.CARD = { THEME, build, refresh, initialObjects, STICKERS: Object.keys(STICK) };
})();
