// 직접 그린 그림 (배경 8개 + 그림 32개)
(function () {
  const O = 'stroke="#5b3b2e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const O2 = 'stroke="#5b3b2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const eyes = (x1, x2, y) => `<circle cx="${x1}" cy="${y}" r="3.2" fill="#3a2a22"/><circle cx="${x2}" cy="${y}" r="3.2" fill="#3a2a22"/><circle cx="${x1 + 1}" cy="${y - 1}" r="1" fill="#fff"/><circle cx="${x2 + 1}" cy="${y - 1}" r="1" fill="#fff"/>`;
  const star5 = (cx, cy, R, r) => { let p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); } return p.join(' '); };

  // ---------- 그림 (viewBox 0 0 100 100) ----------
  const S = {
    cookie: ['쿠키', 'candy', `<circle cx="50" cy="52" r="38" fill="#e9b66b" ${O}/><circle cx="40" cy="42" r="23" fill="#f3cb86" opacity=".5"/><g fill="#6b4126"><ellipse cx="36" cy="40" rx="5" ry="4"/><ellipse cx="62" cy="36" rx="4.5" ry="4"/><ellipse cx="54" cy="58" rx="5" ry="4"/><ellipse cx="34" cy="64" rx="4" ry="3.5"/><ellipse cx="70" cy="62" rx="4" ry="3.5"/></g><circle cx="48" cy="48" r="3" fill="#e2554b"/><circle cx="70" cy="48" r="3" fill="#4bb35e"/>`],
    donut: ['도넛', 'candy', `<path d="M50 13a37 37 0 1 0 .1 0zM50 39a11 11 0 1 0 .1 0z" fill="#c98a4b" fill-rule="evenodd" ${O}/><path d="M50 19c8 0 9 3 15 4s9 6 10 12 4 9 1 15-1 12-7 15-8 6-17 6-12-2-17-6-9-7-10-13-3-9 0-15 3-11 9-14 8-4 16-4zM50 40a10 10 0 1 0 .1 0z" fill="#ff8fb5" fill-rule="evenodd"/><g stroke-width="3" stroke-linecap="round"><path d="M34 32l4 3" stroke="#ffe066"/><path d="M64 30l-3 4" stroke="#6fd3ff"/><path d="M70 56l-4 2" stroke="#fff"/><path d="M33 60l4-2" stroke="#7be08c"/><path d="M52 70l1-4" stroke="#ffe066"/></g>`],
    lollipop: ['막대사탕', 'candy', `<rect x="46" y="55" width="8" height="40" rx="4" fill="#fff" ${O}/><circle cx="50" cy="38" r="30" fill="#ffd36b" ${O}/><path d="M50 38c0-6 8-6 8 0 0 10-16 10-16 0 0-14 24-14 24 0 0 18-32 18-32 0 0-22 40-22 40 0" fill="none" stroke="#ff5f8f" stroke-width="5" stroke-linecap="round"/>`],
    cupcake: ['컵케이크', 'candy', `<path d="M24 55h52l-8 36H32z" fill="#7cc6ff" ${O}/><path d="M36 57l2 32M50 57v32M64 57l-2 32" stroke="#4f9fe0" stroke-width="3"/><path d="M20 56c-4-10 6-16 12-14 0-12 16-16 22-8 8-6 22 0 18 12 8 2 10 10 6 10z" fill="#ffb3cf" ${O}/><circle cx="52" cy="22" r="8" fill="#ff4d5e" ${O}/><path d="M52 14c2-6 6-8 10-8" fill="none" ${O2}/>`],

    sock: ['양말', 'xmas', `<path d="M34 10h34v44l8 10c8 10 2 26-12 26H40c-12 0-18-14-10-22l4-4z" fill="#ef3b3b" ${O}/><rect x="30" y="8" width="42" height="18" rx="6" fill="#fff" ${O}/><path d="M38 44h26M36 60h20" stroke="#ff8a8a" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="80" r="5" fill="#fff" opacity=".6"/>`],
    gift: ['선물상자', 'xmas', `<rect x="16" y="40" width="68" height="50" rx="4" fill="#4bb3ff" ${O}/><rect x="12" y="30" width="76" height="16" rx="4" fill="#6cc4ff" ${O}/><rect x="44" y="30" width="12" height="60" fill="#ffd23f" ${O2}/><path d="M50 30c-6-14-26-18-22-6 3 8 22 6 22 6zM50 30c6-14 26-18 22-6-3 8-22 6-22 6z" fill="#ffd23f" ${O}/>`],
    cane: ['지팡이사탕', 'xmas', `<path d="M38 92V34a16 16 0 0 1 32 0v6" fill="none" stroke="#5b3b2e" stroke-width="17" stroke-linecap="round"/><path d="M38 92V34a16 16 0 0 1 32 0v6" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M38 92V34a16 16 0 0 1 32 0v6" fill="none" stroke="#e8343f" stroke-width="11" stroke-dasharray="8 8"/>`],
    star: ['별', 'xmas', `<polygon points="${star5(50, 53, 42, 18)}" fill="#ffd23f" ${O}/><polygon points="${star5(46, 49, 20, 8)}" fill="#fff3a6" opacity=".7"/>${eyes(42, 58, 54)}`],

    mushroom: ['버섯', 'forest', `<path d="M38 56h24l4 34H34z" fill="#fff1dc" ${O}/><path d="M10 58C10 22 90 22 90 58z" fill="#ec4b4b" ${O}/><g fill="#fff"><circle cx="32" cy="44" r="6"/><circle cx="56" cy="34" r="7"/><circle cx="74" cy="48" r="5"/><circle cx="46" cy="52" r="3.5"/></g>${eyes(43, 57, 72)}`],
    acorn: ['도토리', 'forest', `<path d="M24 46h52c0 30-12 46-26 46S24 76 24 46z" fill="#d79a54" ${O}/><path d="M18 46c0-20 64-20 64 0z" fill="#8a5a33" ${O}/><path d="M50 26v-14" ${O} fill="none"/><path d="M30 40l8-6M44 38l8-6M58 38l8-6" stroke="#6d4425" stroke-width="2.5"/><ellipse cx="38" cy="62" rx="5" ry="10" fill="#f0c27e" opacity=".7"/>`],
    leaf: ['나뭇잎', 'forest', `<path d="M50 8c26 16 34 44 0 84C16 52 24 24 50 8z" fill="#ffa53a" ${O}/><path d="M50 18v76M50 44l-14-10M50 44l14-10M50 62l-16-10M50 62l16-10" stroke="#d1721d" stroke-width="3" stroke-linecap="round" fill="none"/>`],
    ladybug: ['무당벌레', 'forest', `<circle cx="50" cy="28" r="14" fill="#333" ${O}/><circle cx="50" cy="58" r="32" fill="#f03e3e" ${O}/><path d="M50 26v64" stroke="#5b3b2e" stroke-width="3"/><g fill="#333"><circle cx="34" cy="50" r="6"/><circle cx="66" cy="50" r="6"/><circle cx="38" cy="72" r="5"/><circle cx="62" cy="72" r="5"/></g><circle cx="44" cy="26" r="3" fill="#fff"/><circle cx="56" cy="26" r="3" fill="#fff"/>`],

    fish: ['물고기', 'sea', `<path d="M70 50l24-18v36z" fill="#ff9d3c" ${O}/><ellipse cx="44" cy="50" rx="34" ry="24" fill="#ffb347" ${O}/><path d="M40 30c6 8 6 32 0 40" fill="none" stroke="#e8862a" stroke-width="3"/><path d="M50 28c6 8 6 36 0 44" fill="none" stroke="#e8862a" stroke-width="3"/><circle cx="24" cy="44" r="6" fill="#fff" ${O2}/><circle cx="23" cy="44" r="3" fill="#333"/><path d="M14 56q5 3 9 0" fill="none" ${O2}/>`],
    starfish: ['불가사리', 'sea', `<polygon points="${star5(50, 54, 44, 20)}" fill="#ff7b6b" ${O}/><g fill="#ffd0c6"><circle cx="50" cy="24" r="3"/><circle cx="76" cy="46" r="3"/><circle cx="66" cy="78" r="3"/><circle cx="34" cy="78" r="3"/><circle cx="24" cy="46" r="3"/></g>${eyes(43, 57, 52)}`],
    shell: ['조개', 'sea', `<path d="M50 88L14 50C14 20 86 20 86 50z" fill="#ffc2d6" ${O}/><path d="M50 88L26 34M50 88L40 26M50 88V24M50 88l10-62M50 88l24-54" stroke="#e98aac" stroke-width="3"/><path d="M38 90h24l-4-8H42z" fill="#ffc2d6" ${O2}/>`],
    octopus: ['문어', 'sea', `<path d="M20 60c-6 16-14 20-8 26 8 4 14-14 18-18M36 66c-4 16-8 22 0 26 8 0 8-18 10-22M56 66c2 16 2 24 10 22 6-4 0-18-2-24M72 60c6 14 14 18 18 12 2-6-10-12-14-18" fill="#c77dff" ${O}/><path d="M18 52C18 14 82 14 82 52c0 14-14 18-32 18S18 66 18 52z" fill="#c77dff" ${O}/>${eyes(40, 60, 46)}<ellipse cx="32" cy="56" rx="5" ry="3" fill="#ff9fd6"/><ellipse cx="68" cy="56" rx="5" ry="3" fill="#ff9fd6"/>`],

    rocket: ['로켓', 'space', `<path d="M42 78c-2 8 0 14 8 20 8-6 10-12 8-20z" fill="#ffb020" ${O2}/><path d="M32 60L18 82l18-6zM68 60l14 22-18-6z" fill="#ff5d5d" ${O}/><path d="M50 6c18 14 22 40 16 72H34C28 46 32 20 50 6z" fill="#f2f5fa" ${O}/><circle cx="50" cy="40" r="10" fill="#6cc4ff" ${O}/><path d="M38 20h24" stroke="#ff5d5d" stroke-width="6"/>`],
    planet: ['토성', 'space', `<circle cx="50" cy="50" r="28" fill="#ffc35a" ${O}/><path d="M26 40h48M24 54h52" stroke="#f0a23a" stroke-width="5"/><ellipse cx="50" cy="54" rx="46" ry="12" fill="none" stroke="#5b3b2e" stroke-width="9" transform="rotate(-15 50 54)"/><ellipse cx="50" cy="54" rx="46" ry="12" fill="none" stroke="#a98cff" stroke-width="5" transform="rotate(-15 50 54)"/><path d="M22 52a28 28 0 0 0 56 0" fill="#ffc35a" ${O} transform="rotate(-15 50 54)" opacity="0"/>`],
    alien: ['외계인', 'space', `<path d="M36 22L28 6M64 22l8-16" ${O} fill="none"/><circle cx="28" cy="6" r="5" fill="#ffe066" ${O2}/><circle cx="72" cy="6" r="5" fill="#ffe066" ${O2}/><ellipse cx="50" cy="48" rx="32" ry="30" fill="#7be08c" ${O}/><ellipse cx="50" cy="44" rx="14" ry="12" fill="#fff" ${O2}/><circle cx="52" cy="45" r="6" fill="#333"/><circle cx="54" cy="42" r="2" fill="#fff"/><path d="M40 64q10 6 20 0" fill="none" ${O2}/><path d="M30 76c-2 10 40 10 40 0" fill="#7be08c" ${O}/>`],
    ufo: ['비행접시', 'space', `<path d="M28 52c0-26 44-26 44 0z" fill="#b8ecff" ${O}/><ellipse cx="50" cy="58" rx="44" ry="14" fill="#9aa7bd" ${O}/><ellipse cx="50" cy="54" rx="30" ry="6" fill="#c7d0de"/><g fill="#ffe066" ${O2}><circle cx="22" cy="60" r="4"/><circle cx="40" cy="65" r="4"/><circle cx="60" cy="65" r="4"/><circle cx="78" cy="60" r="4"/></g><path d="M36 74l-8 18h44l-8-18z" fill="#fff59a" opacity=".6"/>`],

    balloon: ['풍선', 'park', `<path d="M50 74c-4 8 6 12 0 24" fill="none" stroke="#5b3b2e" stroke-width="2.5"/><path d="M44 76h12l-6-6z" fill="#ff4d5e" ${O2}/><ellipse cx="50" cy="40" rx="28" ry="34" fill="#ff4d5e" ${O}/><ellipse cx="38" cy="28" rx="6" ry="10" fill="#fff" opacity=".6" transform="rotate(20 38 28)"/>`],
    icecream: ['아이스크림', 'park', `<path d="M30 52h40L50 96z" fill="#e8b56a" ${O}/><path d="M36 60l22 18M48 54l14 12M34 70l12 10M64 60L42 78" stroke="#c98a4b" stroke-width="2.5"/><circle cx="50" cy="48" r="20" fill="#ffb3cf" ${O}/><circle cx="50" cy="24" r="17" fill="#a7e3ff" ${O}/><circle cx="50" cy="8" r="6" fill="#ff4d5e" ${O2}/>`],
    cotton: ['솜사탕', 'park', `<rect x="46" y="58" width="8" height="38" rx="3" fill="#f6e2c0" ${O2}/><path d="M26 56c-12-2-12-20 0-22-4-14 14-24 24-14 8-10 26-4 24 10 12 2 12 22-2 24-4 10-18 12-22 4-8 8-24 4-24-2z" fill="#ffc6e1" ${O}/><path d="M36 34c4-4 10-4 12 0M58 30c4-2 8 0 8 4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`],
    pinwheel: ['바람개비', 'park', `<rect x="47" y="50" width="6" height="46" rx="3" fill="#9a6b3f" ${O2}/><path d="M50 50L50 8 74 32z" fill="#ff5d5d" ${O}/><path d="M50 50L92 50 68 74z" fill="#4bb3ff" ${O}/><path d="M50 50L50 92 26 68z" fill="#ffd23f" ${O}/><path d="M50 50L8 50 32 26z" fill="#7be08c" ${O}/><circle cx="50" cy="50" r="5" fill="#fff" ${O2}/>`],

    pencil: ['연필', 'class', `<g transform="rotate(-35 50 50)"><rect x="40" y="18" width="20" height="56" fill="#ffd23f" ${O}/><path d="M40 74h20L50 96z" fill="#f6d7a6" ${O}/><path d="M46 88h8l-4 8z" fill="#333"/><rect x="40" y="10" width="20" height="10" fill="#ff8fb5" ${O}/><rect x="40" y="18" width="20" height="5" fill="#c9ced6" ${O2}/><path d="M50 24v48" stroke="#e6b820" stroke-width="3"/></g>`],
    eraser: ['지우개', 'class', `<g transform="rotate(-12 50 50)"><rect x="14" y="34" width="72" height="34" rx="6" fill="#fff" ${O}/><rect x="44" y="34" width="42" height="34" fill="#5fa8ff" ${O}/><path d="M50 46h28M50 56h20" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`],
    book: ['책', 'class', `<path d="M16 22h30c4 0 4 4 4 4v64s0-4-4-4H16z" fill="#fff" ${O}/><path d="M84 22H54c-4 0-4 4-4 4v64s0-4 4-4h30z" fill="#fff" ${O}/><path d="M12 26v66h38l38 0V26" fill="none" stroke="#4bb35e" stroke-width="6" stroke-linejoin="round"/><path d="M22 36h20M22 46h20M22 56h14M58 36h20M58 46h20M58 56h16" stroke="#b8c1cc" stroke-width="3" stroke-linecap="round"/>`],
    apple: ['사과', 'class', `<path d="M50 30c-14-10-38-6-36 22 2 28 22 44 36 36 14 8 34-8 36-36 2-28-22-32-36-22z" fill="#f03e3e" ${O}/><path d="M50 30c0-8 2-16 6-22" fill="none" ${O}/><path d="M56 18c8-10 22-8 24-4-6 8-18 10-24 4z" fill="#4bb35e" ${O2}/><ellipse cx="32" cy="48" rx="6" ry="11" fill="#fff" opacity=".45" transform="rotate(20 32 48)"/>`],

    carrot: ['당근', 'farm', `<path d="M46 26c-8-14-22-16-24-10 6 4 14 8 24 10zM52 26c2-16 12-22 18-18-4 6-8 12-18 18zM50 26c-2-12 0-20 4-22 2 8 0 16-4 22z" fill="#4bb35e" ${O2}/><path d="M32 30c0-6 36-6 36 0 0 20-10 46-18 64-8-18-18-44-18-64z" fill="#ff8c2a" ${O}/><path d="M38 44h10M54 56h8M42 68h8" stroke="#d46a10" stroke-width="3" stroke-linecap="round"/>`],
    egg: ['달걀', 'farm', `<path d="M50 10c18 0 32 30 32 50S68 92 50 92 18 80 18 60 32 10 50 10z" fill="#fff6e3" ${O}/><ellipse cx="38" cy="40" rx="6" ry="12" fill="#fff" transform="rotate(20 38 40)"/>`],
    chick: ['병아리', 'farm', `<path d="M42 86l-4 8M58 86l4 8" ${O} fill="none"/><ellipse cx="50" cy="60" rx="30" ry="28" fill="#ffd93f" ${O}/><path d="M24 56c-10-2-12 10-4 14" fill="#ffd93f" ${O}/><path d="M46 20c-4-6 2-12 6-6 2-6 10-2 6 4" fill="#ffd93f" ${O2}/>${eyes(42, 58, 50)}<path d="M46 58l4 6 4-6z" fill="#ff9d3c" ${O2}/><ellipse cx="34" cy="62" rx="5" ry="3" fill="#ffaa7a"/><ellipse cx="66" cy="62" rx="5" ry="3" fill="#ffaa7a"/>`],
    corn: ['옥수수', 'farm', `<ellipse cx="50" cy="46" rx="20" ry="38" fill="#ffd23f" ${O}/><g stroke="#e6a817" stroke-width="2.5"><path d="M32 30h36M30 44h40M30 58h40M34 72h32M42 12v68M50 10v74M58 12v68"/></g><path d="M50 92C30 84 22 66 28 54c8 10 14 22 22 38zM50 92c20-8 28-26 22-38-8 10-14 22-22 38z" fill="#6cc04a" ${O}/>`]
  };

  // ---------- 배경 (viewBox 0 0 480 270) ----------
  const rnd = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const put = (key, x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-50 -50)">${S[key][2]}</g>`;
  const scatter = (seed, n, keys, box, s0, s1) => { const R = rnd(seed); let o = ''; for (let i = 0; i < n; i++) o += put(keys[Math.floor(R() * keys.length)], box[0] + R() * (box[2] - box[0]), box[1] + R() * (box[3] - box[1]), s0 + R() * (s1 - s0), (R() - .5) * 50); return o; };
  const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="480" height="270" fill="url(#${id})"/>`;
  const bush = (x, y, s, c = '#4bb35e', d = '#3a9a4b') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-18" cy="0" r="20" fill="${d}"/><circle cx="18" cy="0" r="20" fill="${d}"/><circle cx="0" cy="-12" r="24" fill="${c}"/><circle cx="-8" cy="-20" r="7" fill="#fff" opacity=".2"/></g>`;
  const tree = (x, y, s, c = '#4bb35e', d = '#3a9a4b') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-10" width="14" height="50" fill="#8a5a33"/><circle cx="0" cy="-30" r="30" fill="${d}"/><circle cx="-18" cy="-14" r="20" fill="${d}"/><circle cx="18" cy="-14" r="20" fill="${d}"/><circle cx="-4" cy="-36" r="22" fill="${c}"/></g>`;
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><circle cx="0" cy="0" r="14"/><circle cx="16" cy="-6" r="18"/><circle cx="34" cy="0" r="13"/><rect x="0" y="0" width="34" height="13"/></g>`;

  const B = {
    candy: ['과자집', () => `${sky('gc', '#c4bdf0', '#ece7ff')}${cloud(40, 40, 1)}${cloud(360, 30, .8)}
      <path d="M0 200C80 180 160 190 240 196s180-14 240-8V270H0z" fill="#a46b44"/><path d="M0 214c90-14 200-4 280 0s150-10 200-6V270H0z" fill="#8a5a33"/>
      ${tree(40, 170, 1.1)}${tree(440, 176, 1.2)}${bush(90, 205, .9)}${bush(400, 212, 1)}
      <g><rect x="170" y="110" width="140" height="96" fill="#f6dcae" stroke="#8a5a33" stroke-width="4"/>
      <path d="M150 116L240 48l90 68z" fill="#b8763e" stroke="#6d4425" stroke-width="4" stroke-linejoin="round"/>
      <path d="M156 114c10 10 20 0 28 8s18-2 28 6 20-4 28 2 20-6 28 2 18-6 28 2 14-4 20-6" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
      <rect x="222" y="150" width="36" height="56" rx="4" fill="#6b4126" stroke="#4a2c18" stroke-width="3"/><path d="M228 160h24M228 172h24M228 184h24M240 152v52" stroke="#4a2c18" stroke-width="2"/>
      <rect x="184" y="132" width="26" height="22" fill="#5ecf8c" stroke="#8a5a33" stroke-width="3"/><rect x="270" y="132" width="26" height="22" fill="#5ecf8c" stroke="#8a5a33" stroke-width="3"/></g>
      ${put('donut', 240, 92, .34)}${put('cane', 132, 172, .7)}${put('cane', 350, 168, .7, 10)}${put('lollipop', 452, 120, .7)}${put('lollipop', 120, 120, .55, -10)}
      ${scatter(11, 14, ['cookie', 'donut', 'cupcake', 'lollipop'], [10, 210, 470, 262], .14, .24)}${scatter(12, 6, ['cookie', 'lollipop'], [180, 120, 300, 200], .1, .14)}`],
    xmas: ['크리스마스 거실', () => `<rect width="480" height="270" fill="#f3c68a"/><path d="M0 0h480v14H0z" fill="#e0a865"/>${[...Array(12)].map((_, i) => `<rect x="${i * 40 + 6}" y="14" width="2" height="190" fill="#e8b878"/>`).join('')}
      <rect y="204" width="480" height="66" fill="#c98b4f"/>${[...Array(6)].map((_, i) => `<path d="M0 ${214 + i * 11}h480" stroke="#b07840" stroke-width="2"/>`).join('')}
      <rect x="70" y="100" width="170" height="108" fill="#a94a3a" stroke="#6d2f25" stroke-width="4"/>${[...Array(8)].map((_, r) => [...Array(6)].map((_, c) => `<rect x="${72 + c * 28 + (r % 2) * 14}" y="${102 + r * 13}" width="26" height="11" fill="#c25b47" opacity=".8"/>`).join('')).join('')}
      <rect x="110" y="140" width="90" height="68" rx="8" fill="#3a2a22"/><path d="M125 206c0-30 20-30 20-54 14 18 30 22 22 54z" fill="#ff8a2a"/><path d="M138 206c0-18 10-18 12-32 8 12 14 16 8 32z" fill="#ffd23f"/>
      <rect x="60" y="92" width="190" height="14" rx="3" fill="#8a5a33" stroke="#5b3b2e" stroke-width="3"/>
      ${put('sock', 90, 120, .32)}${put('sock', 135, 120, .32)}${put('sock', 180, 120, .32)}${put('sock', 224, 120, .32)}
      <path d="M0 40q60 30 120 0t120 0 120 0 120 0" fill="none" stroke="#5b3b2e" stroke-width="2"/>${[...Array(12)].map((_, i) => `<path d="M${10 + i * 40} ${46 + (i % 2) * 4}l12 22 12-22z" fill="${['#ff5d5d', '#ffd23f', '#4bb3ff', '#7be08c'][i % 4]}"/>`).join('')}
      <g><rect x="352" y="170" width="22" height="36" fill="#8a5a33"/><path d="M363 50l-60 70h24l-40 46h152l-40-46h24z" fill="#2f9e4f" stroke="#1f6e36" stroke-width="4" stroke-linejoin="round"/>
      ${scatter(21, 12, ['star', 'cane'], [320, 90, 410, 160], .1, .15)}${put('star', 363, 52, .4)}</g>
      ${put('gift', 320, 220, .5)}${put('gift', 410, 224, .44, 6)}${put('gift', 280, 236, .3)}${scatter(22, 8, ['gift', 'cane', 'sock', 'star'], [20, 214, 470, 262], .14, .22)}`],
    forest: ['숲속', () => `${sky('gf', '#aee2ff', '#e3f6ff')}${cloud(300, 36, 1)}
      <path d="M0 140c60-30 120-30 180-6s120-30 180-14 90 14 120 6V270H0z" fill="#9bd68b"/>${tree(30, 150, .8, '#6cc04a', '#4f9e3a')}${tree(130, 140, .9, '#6cc04a', '#4f9e3a')}${tree(250, 146, .8, '#6cc04a', '#4f9e3a')}${tree(380, 140, .9, '#6cc04a', '#4f9e3a')}${tree(460, 150, .8, '#6cc04a', '#4f9e3a')}
      <path d="M0 196c80-14 160-6 240 0s160-10 240-4V270H0z" fill="#6cc04a"/><path d="M180 270c10-30 40-60 60-74 20 14 50 44 60 74z" fill="#e6c88e"/>
      ${tree(70, 200, 1.2)}${tree(420, 206, 1.25)}${bush(170, 214, .9)}${bush(330, 220, 1)}
      ${scatter(31, 18, ['mushroom', 'leaf', 'acorn', 'ladybug'], [10, 200, 470, 264], .12, .22)}${scatter(32, 8, ['leaf'], [20, 60, 460, 160], .1, .16)}`],
    sea: ['바닷속', () => `${sky('gs', '#38b6e8', '#0d5fa6')}${[...Array(5)].map((_, i) => `<path d="M${40 + i * 100} 0l40 0-80 220-20 0z" fill="#fff" opacity=".06"/>`).join('')}
      <path d="M0 220c80-20 160-10 240 0s160-16 240-6V270H0z" fill="#f2d79b"/><path d="M0 236c100-10 200 0 300 4s130-8 180-6V270H0z" fill="#e6c27e"/>
      ${[30, 110, 200, 300, 400, 455].map((x, i) => `<path d="M${x} 236c-14-30 14-40 0-70s14-40 0-70" fill="none" stroke="${i % 2 ? '#2fa36b' : '#47c27c'}" stroke-width="10" stroke-linecap="round"/>`).join('')}
      <path d="M140 240c0-30 50-40 70-10 10-20 40-14 40 10z" fill="#8a8fa6" stroke="#5f6478" stroke-width="3"/><path d="M340 242c0-24 40-30 56-8 10-12 30-6 30 8z" fill="#8a8fa6" stroke="#5f6478" stroke-width="3"/>
      <g fill="#ff7b9c"><path d="M250 236v-26M250 220l-10-10M250 214l10-12M262 236v-18M262 222l8-8" stroke="#ff7b9c" stroke-width="7" stroke-linecap="round"/></g>
      ${[...Array(18)].map((_, i) => { const R = rnd(40 + i); return `<circle cx="${R() * 480}" cy="${R() * 200}" r="${2 + R() * 5}" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/>`; }).join('')}
      ${scatter(41, 10, ['fish'], [20, 40, 460, 190], .14, .26)}${scatter(42, 12, ['shell', 'starfish', 'octopus'], [10, 220, 470, 262], .12, .22)}`],
    space: ['우주', () => `${sky('gp', '#0f0c33', '#2c2a6b')}${[...Array(70)].map((_, i) => { const R = rnd(50 + i); return `<circle cx="${R() * 480}" cy="${R() * 230}" r="${.6 + R() * 1.8}" fill="#fff" opacity="${.4 + R() * .6}"/>`; }).join('')}
      <circle cx="400" cy="70" r="48" fill="#ff9f6b"/><path d="M356 60c30 8 60 4 88-6M354 82c30 6 60 6 92-4" stroke="#e57b48" stroke-width="7" fill="none"/><circle cx="80" cy="60" r="20" fill="#6cc4ff"/><circle cx="74" cy="54" r="6" fill="#fff" opacity=".3"/>
      <path d="M0 214c80-30 180-26 260-10s160-6 220-14V270H0z" fill="#9aa1b8"/>${[[60, 240, 16], [170, 228, 10], [300, 244, 18], [420, 232, 12], [240, 258, 8]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .45}" fill="#7b8299"/>`).join('')}
      ${scatter(51, 14, ['star', 'planet', 'ufo', 'rocket', 'alien'], [10, 30, 470, 200], .1, .2)}${scatter(52, 6, ['alien', 'rocket'], [20, 210, 460, 262], .14, .22)}`],
    park: ['놀이공원', () => `${sky('gk', '#8fd3ff', '#e6f7ff')}${cloud(200, 30, .9)}
      <g transform="translate(120 120)"><circle r="86" fill="none" stroke="#ff5d5d" stroke-width="6"/><circle r="70" fill="none" stroke="#ffd23f" stroke-width="3"/>${[...Array(10)].map((_, i) => { const a = i * Math.PI / 5; return `<path d="M0 0L${(86 * Math.cos(a)).toFixed(1)} ${(86 * Math.sin(a)).toFixed(1)}" stroke="#fff" stroke-width="3"/><rect x="${(86 * Math.cos(a) - 9).toFixed(1)}" y="${(86 * Math.sin(a) - 4).toFixed(1)}" width="18" height="16" rx="4" fill="${['#4bb3ff', '#ff8fb5', '#7be08c', '#ffb020'][i % 4]}" stroke="#5b3b2e" stroke-width="2"/>`; }).join('')}<circle r="10" fill="#fff" stroke="#5b3b2e" stroke-width="3"/><path d="M-6 0l-40 110M6 0l40 110" stroke="#8a96a6" stroke-width="8"/></g>
      <path d="M260 196l50-80 50 80z" fill="#ff5d5d" stroke="#5b3b2e" stroke-width="3"/><path d="M285 196l25-80 25 80z" fill="#fff"/><path d="M360 196l44-70 44 70z" fill="#4bb3ff" stroke="#5b3b2e" stroke-width="3"/><path d="M382 196l22-70 22 70z" fill="#fff"/>
      <path d="M0 200h480v70H0z" fill="#7cc95a"/><path d="M150 270c20-30 60-56 90-70h60c20 14 40 40 50 70z" fill="#f0d9a8"/>
      <path d="M240 20q60 26 120 0t120 0" fill="none" stroke="#5b3b2e" stroke-width="2"/>${[...Array(6)].map((_, i) => `<path d="M${250 + i * 38} ${26 + (i % 2) * 3}l10 18 10-18z" fill="${['#ff5d5d', '#ffd23f', '#4bb3ff'][i % 3]}"/>`).join('')}
      ${scatter(61, 9, ['balloon'], [230, 40, 470, 150], .14, .24)}${scatter(62, 12, ['icecream', 'cotton', 'pinwheel', 'balloon'], [10, 206, 470, 262], .14, .22)}`],
    class: ['교실', () => `<rect width="480" height="270" fill="#cdeee0"/><rect y="186" width="480" height="84" fill="#d9a86a"/>${[...Array(12)].map((_, i) => `<path d="M${i * 44} 186v84" stroke="#c4935a" stroke-width="2"/>`).join('')}
      <rect x="120" y="26" width="240" height="120" rx="6" fill="#2e6b4e" stroke="#8a5a33" stroke-width="8"/><path d="M150 60h80M150 80h120M150 100h60" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/><path d="M290 60c10 0 20 30 30 0" fill="none" stroke="#ffd23f" stroke-width="3"/><rect x="130" y="146" width="220" height="8" fill="#8a5a33"/>
      <rect x="20" y="30" width="80" height="100" fill="#bfe8ff" stroke="#fff" stroke-width="6"/><path d="M60 30v100M20 80h80" stroke="#fff" stroke-width="5"/>
      <g><rect x="390" y="40" width="80" height="140" fill="#b07840" stroke="#6d4425" stroke-width="3"/><path d="M390 86h80M390 132h80" stroke="#6d4425" stroke-width="4"/>${[...Array(12)].map((_, i) => `<rect x="${396 + (i % 6) * 12}" y="${i < 6 ? 52 : 98}" width="10" height="32" fill="${['#ff5d5d', '#4bb3ff', '#ffd23f', '#7be08c', '#c77dff', '#ff9d3c'][i % 6]}"/>`).join('')}</g>
      ${[[30, 200], [180, 206], [320, 200]].map(([x, y]) => `<rect x="${x}" y="${y}" width="120" height="14" rx="3" fill="#e9c38f" stroke="#8a5a33" stroke-width="3"/><path d="M${x + 12} ${y + 14}v48M${x + 108} ${y + 14}v48" stroke="#8a5a33" stroke-width="6"/>`).join('')}
      ${scatter(71, 12, ['pencil', 'eraser', 'book', 'apple'], [20, 176, 460, 206], .12, .2)}${scatter(72, 6, ['apple', 'book'], [400, 136, 460, 176], .1, .14)}${scatter(73, 8, ['pencil', 'eraser'], [10, 230, 470, 264], .12, .2)}`],
    farm: ['농장', () => `${sky('gm', '#9ad8ff', '#fff2c6')}<circle cx="420" cy="50" r="28" fill="#ffd23f"/>${cloud(60, 40, .8)}
      <path d="M0 150c80-20 160-16 240-4s160-10 240-4V270H0z" fill="#a8dc7a"/>
      <g><rect x="290" y="80" width="120" height="96" fill="#d9483b" stroke="#8a2a20" stroke-width="4"/><path d="M280 86l70-46 70 46z" fill="#7a3328" stroke="#5a2018" stroke-width="4" stroke-linejoin="round"/><rect x="330" y="118" width="40" height="58" fill="#fff" stroke="#8a2a20" stroke-width="3"/><path d="M330 118l40 58M370 118l-40 58" stroke="#d9483b" stroke-width="4"/><rect x="336" y="90" width="28" height="18" fill="#fff6e3" stroke="#8a2a20" stroke-width="3"/></g>
      <path d="M0 186c100-10 200-6 300 0s130-6 180-4V270H0z" fill="#8a5a33"/>${[...Array(7)].map((_, i) => `<path d="M0 ${198 + i * 11}c100-6 300-2 480-4" stroke="#6d4425" stroke-width="3" fill="none"/>`).join('')}
      ${[...Array(13)].map((_, i) => `<rect x="${i * 38}" y="150" width="8" height="40" fill="#f2e2c0" stroke="#8a5a33" stroke-width="2"/>`).join('')}<path d="M0 160h480M0 176h480" stroke="#f2e2c0" stroke-width="6"/><path d="M0 160h480M0 176h480" stroke="#8a5a33" stroke-width="1" opacity=".5"/>
      <g><ellipse cx="80" cy="140" rx="34" ry="22" fill="#f2c94c" stroke="#b8902a" stroke-width="3"/><path d="M52 132h56M50 146h60" stroke="#d9ad38" stroke-width="3"/></g>
      ${scatter(81, 16, ['carrot', 'corn', 'egg', 'chick'], [10, 196, 470, 264], .12, .22)}${scatter(82, 5, ['chick', 'egg'], [140, 120, 280, 160], .1, .15)}`]
  };

  const wrap = (vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${inner}</svg>`;
  const url = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);

  const THEMES = { candy: '과자집', xmas: '크리스마스', forest: '숲속', sea: '바닷속', space: '우주', park: '놀이공원', class: '교실', farm: '농장' };
  const ASSETS = {};
  for (const k in S) ASSETS[k] = { id: k, kind: 'sprite', name: S[k][0], theme: S[k][1], url: url(wrap('0 0 100 100', S[k][2])), w: 100, h: 100 };
  for (const k in B) ASSETS['bg_' + k] = { id: 'bg_' + k, kind: 'bg', name: B[k][0], theme: k, url: url(wrap('0 0 480 270', B[k][1]())), w: 480, h: 270 };

  // 이미지 미리 불러오기 + 클릭 판정용 알파 맵
  const IMG = {};
  window.loadAssets = () => Promise.all(Object.values(ASSETS).map(a => new Promise(res => {
    const im = new Image(); im.onload = () => {
      const c = document.createElement('canvas'); c.width = a.w; c.height = a.h;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0, a.w, a.h);
      IMG[a.id] = { img: im, alpha: x.getImageData(0, 0, a.w, a.h).data };
      res();
    }; im.onerror = () => { console.warn('그림 오류', a.id); res(); }; im.src = a.url;
  })));
  window.ASSETS = ASSETS; window.IMG = IMG; window.THEMES = THEMES;
})();
