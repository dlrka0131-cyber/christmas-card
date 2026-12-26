// 2~7차시 수업 재료 (직접 그린 그림). 모양이 여러 개인 그림은 costumes로 묶는다
(function () {
  const O = 'stroke="#5b3b2e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const O2 = 'stroke="#5b3b2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const eye = (x, y, r = 3.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2a211c"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .32}" fill="#fff"/>`;
  const xeye = (x, y) => `<path d="M${x - 3.5} ${y - 3.5}l7 7M${x + 3.5} ${y - 3.5}l-7 7" stroke="#2a211c" stroke-width="2.6" stroke-linecap="round"/>`;
  const wrap = (vb, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${inner}</svg>`;
  const url = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const stars = (n, box, col = '#fff') => { let s = ''; for (let i = 0; i < n; i++) { const x = box[0] + rnd() * (box[2] - box[0]), y = box[1] + rnd() * (box[3] - box[1]), r = .6 + rnd() * 1.4; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${col}" opacity="${(.5 + rnd() * .5).toFixed(2)}"/>`; } return s; };
  const cloud = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff"><ellipse cx="0" cy="10" rx="34" ry="14"/><circle cx="-14" cy="2" r="14"/><circle cx="8" cy="-4" r="18"/><circle cx="26" cy="6" r="12"/></g>`;
  const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="480" height="270" fill="url(#${id})"/>`;

  // ---------- 배경 ----------
  const BG = {
    sky: ['하늘', () => `${sky('s1', '#7cc8ff', '#dff3ff')}${cloud(80, 50, 1)}${cloud(330, 34, .8)}${cloud(420, 110, .6)}${cloud(190, 120, .5)}
      <path d="M0 220c90-18 170-14 250-4s150-8 230-6v60H0z" fill="#8fd46a"/><path d="M0 238c100-10 200-6 300 0s120-4 180-2v34H0z" fill="#6cc04a"/>
      <rect x="200" y="226" width="80" height="10" rx="3" fill="#9aa3b5" stroke="#5b3b2e" stroke-width="2"/><path d="M212 236v14M268 236v14" stroke="#5b3b2e" stroke-width="4"/>`],
    meadow: ['풀밭', () => `${sky('s2', '#8fd3ff', '#e9f7ff')}${cloud(240, 40, .8)}${cloud(400, 60, .6)}
      <path d="M0 140c120-24 240-20 360-6s90-4 120-4v140H0z" fill="#a6dd72"/><path d="M0 200c140-14 300-10 480 2v68H0z" fill="#8ccd5a"/>
      <g><path d="M10 170c10-70 40-110 60-110s50 40 62 110z" fill="#e6c25a" stroke="#a8832a" stroke-width="3"/><path d="M30 100l10 66M58 70l4 96M86 88l-6 78M110 130l-8 36" stroke="#c9a23e" stroke-width="3"/></g>
      <g><path d="M400 176c6-44 26-70 40-70s30 26 38 70z" fill="#e6c25a" stroke="#a8832a" stroke-width="3"/><path d="M420 126l6 48M444 112l-2 62M462 140l-6 34" stroke="#c9a23e" stroke-width="3"/></g>
      <ellipse cx="300" cy="226" rx="34" ry="14" fill="#9aa1b8" stroke="#6b7389" stroke-width="2"/><ellipse cx="350" cy="232" rx="22" ry="10" fill="#aab1c6" stroke="#6b7389" stroke-width="2"/>
      ${[[150, 190], [200, 230], [260, 180], [420, 230], [60, 230]].map(([x, y]) => `<path d="M${x} ${y}l4-10 4 10 4-12 4 12" fill="none" stroke="#5fae3c" stroke-width="2.4" stroke-linecap="round"/>`).join('')}`],
    grave: ['무덤', () => `${sky('s3', '#2a1d4a', '#5b4a8a')}${stars(40, [0, 0, 480, 150])}<circle cx="380" cy="64" r="34" fill="#fff3b0"/><circle cx="368" cy="56" r="6" fill="#efe08f"/><circle cx="392" cy="76" r="4" fill="#efe08f"/>
      <path d="M0 200c80-30 180-26 260-10s160-6 220-14v94H0z" fill="#3c4a3a"/><path d="M0 232c120-16 260-10 480-6v44H0z" fill="#2c3829"/>
      ${[[90, 180, 1.2], [210, 196, .9], [330, 186, 1.1], [440, 204, .8]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-8" y="-40" width="16" height="50" fill="#b9bfcc" stroke="#5f6577" stroke-width="2"/><rect x="-24" y="-28" width="48" height="14" fill="#b9bfcc" stroke="#5f6577" stroke-width="2"/></g>`).join('')}
      ${[[120, 60], [170, 90], [250, 50]].map(([x, y]) => `<path d="M${x} ${y}q8-10 16-2q4-6 8 0q4-6 8 0q8-8 16 2q-10-2-16 6q-8-4-16 0q-8-8-16-6z" fill="#1b1430"/>`).join('')}`],
    hill: ['바위산', () => `${sky('s4', '#8fd3ff', '#e6f7ff')}${cloud(380, 40, .8)}${cloud(120, 60, .6)}
      <path d="M-10 190l70-130 40 50 40-90 60 170z" fill="#9fb0b8" stroke="#6d7d86" stroke-width="3" stroke-linejoin="round"/><path d="M60 60l20 40-20 30M120 20l16 50" stroke="#6d7d86" stroke-width="3" fill="none"/>
      <path d="M40 120l14-16 12 18M110 70l12-12 14 20" fill="#4e9a5a"/>
      <path d="M0 196c120-30 260-30 480-10v84H0z" fill="#a7d971"/><path d="M0 222c120-14 300-14 480-4v52H0z" fill="#f3d9a4"/>`],
    ice: ['빙하 바다', () => `${sky('s5', '#3ec3ff', '#c9f0ff')}${cloud(90, 44, .8)}${cloud(300, 30, .7)}${cloud(430, 70, .5)}
      <path d="M-10 200l40-90 30 30 40-80 50 70 30-20 40 90z" fill="#e9f8ff" stroke="#8fcbe6" stroke-width="3" stroke-linejoin="round"/><path d="M60 140l10-50 20 60M120 120l10 40" fill="#bfe6f7"/>
      <path d="M250 200l40-110 40 50 30-40 50 60 40-20 40 60z" fill="#e9f8ff" stroke="#8fcbe6" stroke-width="3" stroke-linejoin="round"/><path d="M290 90l10 70M360 100l-6 60" stroke="#bfe6f7" stroke-width="10"/>
      <rect y="196" width="480" height="74" fill="#2e8fd6"/>${[...Array(12)].map((_, i) => `<path d="M${i * 40} ${210 + (i % 2) * 18}q10-8 20 0t20 0" fill="none" stroke="#8fd3ff" stroke-width="3" stroke-linecap="round"/>`).join('')}
      <path d="M0 250h480v20H0z" fill="#1f78bd"/>`],
    deep: ['밤하늘 우주', () => `${sky('s6', '#141a3f', '#26306b')}${stars(90, [0, 0, 480, 240])}<circle cx="80" cy="60" r="3" fill="#ffe27a"/><circle cx="420" cy="40" r="2.6" fill="#9fe3ff"/>
      <defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fd6b5" stop-opacity="0"/><stop offset="1" stop-color="#2fd6b5" stop-opacity=".7"/></linearGradient></defs><rect y="200" width="480" height="70" fill="url(#gl)"/>`],
    wonder: ['이상한 나라', () => `${sky('s8', '#b9a6ff', '#ffe1f0')}<circle cx="400" cy="56" r="26" fill="#fff6c9"/><path d="M400 56m-14 0a14 14 0 1 1 14 14a8 8 0 1 1-8-8" fill="none" stroke="#f3c96b" stroke-width="3" stroke-linecap="round"/>${cloud(110, 44, .7)}${cloud(260, 70, .5)}${stars(18, [0, 0, 480, 120], '#fff')}
      <path d="M0 170c80-20 160-22 240-10s160 8 240-6v116H0z" fill="#9fe0b8"/><path d="M0 200c120-14 260-10 480 0v70H0z" fill="#7fd0a0"/>
      <path d="M170 270l40-92h60l40 92z" fill="#fff"/>${[0, 1, 2, 3, 4, 5].map(i => { const y0 = 178 + i * 15.3, y1 = y0 + 15.3, l0 = 210 - (y0 - 178) * 40 / 92, l1 = 210 - (y1 - 178) * 40 / 92, w0 = 60 + (y0 - 178) * 80 / 92, w1 = 60 + (y1 - 178) * 80 / 92; let d = ''; for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) d += `M${(l0 + w0 * j / 4).toFixed(1)} ${y0.toFixed(1)}L${(l0 + w0 * (j + 1) / 4).toFixed(1)} ${y0.toFixed(1)}L${(l1 + w1 * (j + 1) / 4).toFixed(1)} ${y1.toFixed(1)}L${(l1 + w1 * j / 4).toFixed(1)} ${y1.toFixed(1)}z`; return `<path d="${d}" fill="#ff8fb3"/>`; }).join('')}
      ${[[60, 200, 1.2, '#ff5d6c'], [420, 196, 1, '#a46cf0'], [130, 224, .7, '#ffb02e']].map(([x, y, k, c]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-8 0q-2 18 0 28h16q2-10 0-28z" fill="#fff4e0" stroke="#5b3b2e" stroke-width="2.4"/><path d="M-34 2c0-24 18-36 34-36s34 12 34 36z" fill="${c}" stroke="#5b3b2e" stroke-width="2.4" stroke-linejoin="round"/><circle cx="-16" cy="-12" r="5" fill="#fff"/><circle cx="8" cy="-22" r="4" fill="#fff"/><circle cx="20" cy="-6" r="5" fill="#fff"/></g>`).join('')}
      ${[[340, 214, '#ffd23f'], [30, 236, '#ff8fb3'], [460, 240, '#8fd3ff'], [300, 248, '#c77dff']].map(([x, y, c]) => `<g transform="translate(${x} ${y})"><path d="M0 0v14" stroke="#4fae4a" stroke-width="3"/>${[0, 72, 144, 216, 288].map(r => `<ellipse cx="0" cy="-7" rx="4.5" ry="7" fill="${c}" transform="rotate(${r})"/>`).join('')}<circle r="4" fill="#fff6c9"/></g>`).join('')}`],
    night: ['할로윈 밤', () => `${sky('s9', '#2a1f5c', '#7a58b0')}${stars(40, [0, 0, 480, 150])}
      ${[[120, 60, 1], [200, 96, .7], [430, 150, .8]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0q8-10 16-2q4-6 8 0q4-6 8 0q8-8 16 2q-10-2-16 6q-8-4-16 0q-8-8-16-6z" fill="#1b1430"/>`).join('')}
      <path d="M0 196c90-34 200-36 300-16s140-6 180-12v102H0z" fill="#3a2d6e"/><path d="M0 226c120-18 260-12 480-6v50H0z" fill="#2a2152"/>
      <path d="M40 228c0-40-6-70 4-100M44 160q-20-14-28-34M44 140q18-10 22-30M42 184q-16-4-24-18" fill="none" stroke="#1b1430" stroke-width="8" stroke-linecap="round"/>
      <g fill="#1b1430">${[...Array(9)].map((_, i) => `<path d="M${300 + i * 20} 236v-26l5-7 5 7v26z"/>`).join('')}<rect x="296" y="214" width="184" height="5"/></g>
      ${[[150, 232, .5], [214, 240, .38], [104, 246, .32]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="#5b3b2e" stroke-width="4"><ellipse cx="-16" cy="0" rx="18" ry="22" fill="#ff922b"/><ellipse cx="16" cy="0" rx="18" ry="22" fill="#ff922b"/><ellipse cx="0" cy="0" rx="20" ry="24" fill="#ffa53d"/><path d="M0-22q-2-8 4-12" fill="none" stroke="#5b7f2e" stroke-width="6"/></g>`).join('')}`],
    garden: ['잔디 마당', () => `<rect width="480" height="270" fill="#9bd36f"/>${(() => { let d = ''; for (let y = 0; y < 270; y += 30) for (let x = 0; x < 480; x += 30) if ((x + y) / 30 % 2 === 0) d += `M${x} ${y}h30v30h-30z`; return `<path d="${d}" fill="#a8dc7e"/>`; })()}
      <rect x="4" y="4" width="472" height="262" rx="14" fill="none" stroke="#6aa84f" stroke-width="8"/>
      ${[[30, 30, '#fff'], [450, 36, '#ffd23f'], [36, 240, '#ff8fb3'], [446, 236, '#fff']].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(r => `<ellipse cx="0" cy="-5" rx="3.4" ry="5" fill="${c}" transform="rotate(${r})"/>`).join('')}<circle r="2.6" fill="#ffb02e"/></g>`).join('')}
      ${[[120, 60], [360, 210], [240, 160], [80, 180], [400, 100]].map(([x, y]) => `<path d="M${x} ${y}l3-7 3 7 3-8 3 8" fill="none" stroke="#7cc255" stroke-width="2" stroke-linecap="round"/>`).join('')}`],
    win: ['축하 무대', () => `${sky('s7', '#ffd56b', '#ff9fb5')}<g opacity=".35" fill="#fff">${[...Array(10)].map((_, i) => `<path d="M240 300L${i * 54 - 10} -10h24z"/>`).join('')}</g>
      ${(() => { let s = ''; for (let i = 0; i < 60; i++) { const x = rnd() * 480, y = rnd() * 240, c = ['#ff5d5d', '#4bb3ff', '#7be08c', '#c77dff', '#fff'][i % 5]; s += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="6" height="10" rx="1" fill="${c}" transform="rotate(${(rnd() * 90).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; } return s; })()}
      <rect y="220" width="480" height="50" fill="#c9693a"/><path d="M0 220h480" stroke="#8a4425" stroke-width="4"/>`]
  };

  // ---------- 그림 ----------
  const ghost = (wave) => `<path d="M14 86V40a26 26 0 0 1 52 0v46${wave ? 'l-9-8-8 8-9-8-8 8-9-8z' : 'l-9-6-8 6-9-6-8 6-9-6z'}" fill="#fff" ${O}/><ellipse cx="40" cy="62" rx="16" ry="12" fill="#eef4ff"/>${eye(31, 40)}${eye(49, 40)}<ellipse cx="40" cy="52" rx="5" ry="${wave ? 4 : 3}" fill="#ff7a90"/><circle cx="24" cy="48" r="4" fill="#ffc2d1" opacity=".8"/><circle cx="56" cy="48" r="4" fill="#ffc2d1" opacity=".8"/>
    <path d="M${wave ? '12 52c-8 2-10 10-6 14' : '12 56c-8 0-10-8-6-12'}" fill="none" ${O}/><path d="M${wave ? '68 56c8 0 10-8 6-12' : '68 52c8 2 10 10 6 14'}" fill="none" ${O}/>`;
  // 곰: 큰 머리 + 작은 몸, 동그란 눈·분홍 볼 (두더지와 같은 그림체). step=걷는 두 번째 모양
  const bear = (step) => `<g ${O}>
    <ellipse cx="${step ? 29 : 31}" cy="${step ? 90 : 93}" rx="9" ry="6" fill="#9a6643" transform="rotate(${step ? -14 : 0} 30 93)"/><ellipse cx="${step ? 51 : 49}" cy="${step ? 93 : 90}" rx="9" ry="6" fill="#9a6643" transform="rotate(${step ? 0 : 14} 50 93)"/>
    <path d="M${step ? '20 66q-10 6-10 14' : '20 66q-8 10-4 16'}" fill="none" stroke-width="9"/><path d="M${step ? '60 66q8 10 4 16' : '60 66q10 6 10 14'}" fill="none" stroke-width="9"/></g>
    <path d="M${step ? '20 66q-10 6-10 14' : '20 66q-8 10-4 16'}" fill="none" stroke="#b07a52" stroke-width="5" stroke-linecap="round"/><path d="M${step ? '60 66q8 10 4 16' : '60 66q10 6 10 14'}" fill="none" stroke="#b07a52" stroke-width="5" stroke-linecap="round"/>
    <g ${O}><ellipse cx="40" cy="74" rx="21" ry="19" fill="#b07a52"/><circle cx="19" cy="15" r="10" fill="#b07a52"/><circle cx="61" cy="15" r="10" fill="#b07a52"/><circle cx="40" cy="38" r="27" fill="#b07a52"/></g>
    <ellipse cx="40" cy="77" rx="12" ry="11" fill="#f2d6b3"/><circle cx="19" cy="15" r="5" fill="#f0b9a0"/><circle cx="61" cy="15" r="5" fill="#f0b9a0"/>
    <ellipse cx="40" cy="50" rx="12" ry="9" fill="#f5dcbf"/>
    ${eye(29, 36, 4.8)}${eye(51, 36, 4.8)}<circle cx="27.6" cy="38.4" r="1.1" fill="#fff"/><circle cx="49.6" cy="38.4" r="1.1" fill="#fff"/>
    <circle cx="20" cy="47" r="4.6" fill="#ff9fb3" opacity=".75"/><circle cx="60" cy="47" r="4.6" fill="#ff9fb3" opacity=".75"/>
    <ellipse cx="40" cy="46" rx="5" ry="3.6" fill="#3a2a22"/><ellipse cx="38.6" cy="45" rx="1.6" ry="1" fill="#fff" opacity=".7"/>
    <path d="M35 52q2.5 3 5 0q2.5 3 5 0" fill="none" stroke="#5b3b2e" stroke-width="2" stroke-linecap="round"/>`;
  // 펭귄: 동그란 몸, 하트 모양 얼굴. happy=냠냠(눈 감고 부리 벌리고 날개 번쩍)
  const penguin = (happy) => `<g ${O}>
    <ellipse cx="28" cy="94" rx="10" ry="5" fill="#ffae35"/><ellipse cx="52" cy="94" rx="10" ry="5" fill="#ffae35"/>
    <path d="M${happy ? '12 54q-16-6-12-26q10 6 16 18' : '12 46q-16 14-10 34q8-4 12-16'}" fill="#33405f"/><path d="M${happy ? '68 54q16-6 12-26q-10 6-16 18' : '68 46q16 14 10 34q-8-4-12-16'}" fill="#33405f"/>
    <path d="M40 8c22 0 32 22 32 46s-10 38-32 38S8 78 8 54 18 8 40 8z" fill="#33405f"/></g>
    <path d="M40 30c-6-8-22-6-22 8 0 6 2 10 4 14-2 8-2 16 2 24 4 8 10 11 16 11s12-3 16-11c4-8 4-16 2-24 2-4 4-8 4-14 0-14-16-16-22-8z" fill="#fff"/>
    ${happy ? '<path d="M24 38q5-6 10 0M46 38q5-6 10 0" fill="none" stroke="#2a211c" stroke-width="3" stroke-linecap="round"/>'
      : eye(29, 38, 4.8) + eye(51, 38, 4.8) + '<circle cx="27.6" cy="40.4" r="1.1" fill="#fff"/><circle cx="49.6" cy="40.4" r="1.1" fill="#fff"/>'}
    <circle cx="22" cy="48" r="4.6" fill="#ff9fb3" opacity=".75"/><circle cx="58" cy="48" r="4.6" fill="#ff9fb3" opacity=".75"/>
    ${happy ? `<ellipse cx="40" cy="50" rx="6" ry="4" fill="#8a3a3a"/><path d="M33 44h14l-7 5z" fill="#ffae35" ${O2}/><path d="M35 52h10l-5 5z" fill="#ffae35" ${O2}/>
      <g fill="#ffd23f" stroke="#c98a00" stroke-width="1.2" stroke-linejoin="round"><path d="M68 10l1.6 3.4 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z"/><path d="M10 14l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.4-2.5 1.4.5-2.8-2-2 2.8-.4z"/></g>`
      : `<path d="M33 46h14l-7 7z" fill="#ffae35" ${O2}/>`}`;
  // 우주선: 굵은 테두리와 큰 날개 — 미사일(크기 16)로 작아져도 알아볼 수 있게
  const jet = `<path d="M33 82q-6 10 0 16q6-6 4-16zM57 82q6 10 0 16q-6-6-4-16z" fill="#ffb02e" stroke="#e07a10" stroke-width="2" stroke-linejoin="round"/><path d="M34 84q-2 6 0 9q3-4 2-9zM56 84q2 6 0 9q-3-4-2-9z" fill="#fff2a8"/>
    <g stroke="#5b3b2e" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"><path d="M30 44L4 72q-3 6 3 9l25-5z" fill="#ff5d6c"/><path d="M60 44l26 28q3 6-3 9l-25-5z" fill="#ff5d6c"/>
    <path d="M45 3c14 12 20 36 18 80H27c-2-44 4-68 18-80z" fill="#f4f7fb"/><path d="M45 3c7 6 12 14 15 24H30c3-10 8-18 15-24z" fill="#ff5d6c"/>
    <circle cx="45" cy="48" r="11" fill="#5fc8ff"/><rect x="29" y="76" width="32" height="9" rx="3" fill="#6b7a99"/></g>
    <path d="M39 44q3-6 9-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M45 61v13" stroke="#c9d3e0" stroke-width="3" stroke-linecap="round"/>`;
  // 로봇 (3차시 주인공, 직접 그림). step=걷는 두 번째 모양
  const robot = (step) => `<path d="M40 14V5" ${O}/><circle cx="40" cy="5" r="4.6" fill="#ffd23f" ${O2}/>
    <g ${O}><rect x="${step ? 26 : 27}" y="80" width="11" height="${step ? 12 : 15}" rx="5" fill="#4a9fe0"/><rect x="${step ? 43 : 42}" y="80" width="11" height="${step ? 15 : 12}" rx="5" fill="#4a9fe0"/>
    <ellipse cx="${step ? 31 : 32}" cy="${step ? 92 : 95}" rx="8" ry="4.6" fill="#3b4a6b"/><ellipse cx="${step ? 49 : 48}" cy="${step ? 95 : 92}" rx="8" ry="4.6" fill="#3b4a6b"/>
    <path d="M${step ? '22 66l-10 8' : '22 66l-8 12'}" fill="none" stroke-width="8"/><path d="M${step ? '58 66l8 12' : '58 66l10 8'}" fill="none" stroke-width="8"/></g>
    <path d="M${step ? '22 66l-10 8' : '22 66l-8 12'}" fill="none" stroke="#8ad4ff" stroke-width="4" stroke-linecap="round"/><path d="M${step ? '58 66l8 12' : '58 66l10 8'}" fill="none" stroke="#8ad4ff" stroke-width="4" stroke-linecap="round"/>
    <g ${O}><rect x="22" y="56" width="36" height="28" rx="10" fill="#5ab8f0"/><circle cx="10" cy="36" r="5" fill="#ffd23f"/><circle cx="70" cy="36" r="5" fill="#ffd23f"/><rect x="12" y="14" width="56" height="44" rx="18" fill="#8ad4ff"/></g>
    <rect x="19" y="21" width="42" height="30" rx="12" fill="#f2fbff"/>
    ${eye(31, 35, 4.8)}${eye(49, 35, 4.8)}<circle cx="29.6" cy="37.4" r="1.1" fill="#fff"/><circle cx="47.6" cy="37.4" r="1.1" fill="#fff"/>
    <circle cx="24" cy="44" r="3.6" fill="#ff9fb3" opacity=".8"/><circle cx="56" cy="44" r="3.6" fill="#ff9fb3" opacity=".8"/>
    <path d="M36 43q4 4 8 0" fill="none" stroke="#5b3b2e" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M40 75c-5-4-7-6-7-9a3.4 3.4 0 0 1 7-1a3.4 3.4 0 0 1 7 1c0 3-2 5-7 9z" fill="#ff7a90" ${O2}/><path d="M18 22q4-5 10-6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`;
  const shine = (x, y) => `<path d="M${x} ${y}q2-6 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
  const gapple = `<defs><radialGradient id="ga" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#fff3a0"/><stop offset=".55" stop-color="#ffd23f"/><stop offset="1" stop-color="#f0a800"/></radialGradient></defs>
    <path d="M32 16q0-8 4-12" fill="none" ${O}/><path d="M34 12q10-10 20-4q-8 10-20 4z" fill="#6cc04a" ${O2}/>
    <path d="M32 18c-6-6-26-6-26 16 0 16 12 28 20 28 3 0 4-2 6-2s3 2 6 2c8 0 20-12 20-28 0-22-20-22-26-16z" fill="url(#ga)" ${O}/>${shine(15, 30)}
    <g fill="#fff"><path d="M48 24l1.4 3 3 .4-2.2 2 .6 3-2.8-1.6-2.8 1.6.6-3-2.2-2 3-.4z"/></g>`;
  const carrot = `<g ${O2}><path d="M25 16q-6-12-14-12q2 10 12 14zM25 16q0-12 4-14q4 8-2 16zM25 16q8-10 16-8q-4 8-14 10z" fill="#5fbf4a"/></g>
    <path d="M12 20q13-8 26 0q-2 30-13 56q-11-26-13-56z" fill="#ff9a3c" ${O}/><path d="M16 32h6M30 44h-6M18 54h5M28 30h4" stroke="#d9711c" stroke-width="2.2" stroke-linecap="round"/><path d="M17 24q4-3 8-3" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`;
  const strawberry = `<path d="M28 18c-14-4-24 4-22 16 2 14 14 26 22 28 8-2 20-14 22-28 2-12-8-20-22-16z" fill="#ff4f6a" ${O}/>
    <g fill="#ffe28a">${[[18, 30], [28, 28], [38, 30], [16, 40], [26, 40], [36, 40], [44, 38], [22, 50], [32, 50]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry="2"/>`).join('')}</g>
    <path d="M28 20l-8-8 6 2 2-8 2 8 6-2z M28 20l-12 0 6-4M28 20l12 0-6-4" fill="#5fbf4a" ${O2}/>${shine(12, 32)}`;
  const broccoli = `<path d="M28 44q-2 14-6 22h26q-4-8-6-22z" fill="#c9e7a0" ${O}/><path d="M31 50v12M39 50v12" stroke="#9cc46a" stroke-width="2.2" stroke-linecap="round"/>
    <g ${O} fill="#4fae4a"><circle cx="20" cy="32" r="12"/><circle cx="50" cy="32" r="12"/><circle cx="35" cy="22" r="15"/><circle cx="28" cy="40" r="10"/><circle cx="43" cy="40" r="10"/></g>
    <g fill="#3a9440">${[[18, 30], [30, 18], [40, 24], [52, 30], [26, 40], [44, 42], [35, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>`;
  const mole = (hit) => `<ellipse cx="50" cy="88" rx="44" ry="10" fill="#7a4e30"/><ellipse cx="50" cy="87" rx="36" ry="6" fill="#4d2f1c"/>
    <path d="M22 88V54a28 28 0 0 1 56 0v34z" fill="#b5825a" ${O}/>
    <path d="M45 27q1-9 6-3q3-8 6 1" fill="none" ${O2}/>
    <ellipse cx="50" cy="64" rx="19" ry="16" fill="#f5dcbf"/>
    ${hit ? '<path d="M34 46l7 5-7 5M66 46l-7 5 7 5" fill="none" stroke="#2a211c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
      : eye(39, 51, 5.2) + eye(61, 51, 5.2) + '<circle cx="37" cy="54" r="1.2" fill="#fff"/><circle cx="59" cy="54" r="1.2" fill="#fff"/>'}
    <circle cx="31" cy="62" r="5" fill="#ff9fb3" opacity=".75"/><circle cx="69" cy="62" r="5" fill="#ff9fb3" opacity=".75"/>
    <ellipse cx="50" cy="59" rx="6.5" ry="5" fill="#ff8fa3" ${O2}/><ellipse cx="48" cy="57.5" rx="2" ry="1.2" fill="#fff" opacity=".8"/>
    ${hit ? '<ellipse cx="50" cy="69" rx="3.4" ry="4" fill="#8a3a3a" stroke="#5b3b2e" stroke-width="1.6"/>' : '<path d="M44 65q3 4 6 0q3 4 6 0" fill="none" stroke="#5b3b2e" stroke-width="2" stroke-linecap="round"/>'}
    <g ${O2}><ellipse cx="33" cy="84" rx="9" ry="6.5" fill="#f3c2a2"/><ellipse cx="67" cy="84" rx="9" ry="6.5" fill="#f3c2a2"/></g>
    <path d="M30 80v4M34 79v4M64 79v4M68 80v4" stroke="#c98f70" stroke-width="1.6" stroke-linecap="round"/>
    ${hit ? `<circle cx="61" cy="27" r="7" fill="#ff9fb3" ${O2}/><path d="M78 40q4-6 0-10q-4 4 0 10z" fill="#8fd3ff" stroke="#4aa3d8" stroke-width="1.4"/>
      <g fill="#ffd23f" stroke="#c98a00" stroke-width="1.4" stroke-linejoin="round"><path d="M22 14l2.6 5.2 5.6.8-4 4 1 5.6-5.2-2.8-5 2.8 1-5.6-4-4 5.6-.8z"/><path d="M80 8l2 4 4.4.6-3.2 3 .8 4.4-4-2-4 2 .8-4.4-3.2-3 4.4-.6z"/><path d="M44 8l1.6 3.2 3.4.4-2.4 2.4.6 3.4-3.2-1.6-3 1.6.6-3.4-2.4-2.4 3.4-.4z"/></g>` : ''}`;

  // ---------- 9차시 할로윈 호박전쟁 ----------
  // 비행기: 오른쪽을 보는 복엽기, 조종석에 3차시 로봇
  const plane = `<g ${O2}><circle cx="40" cy="74" r="6" fill="#3b4a6b"/><circle cx="84" cy="74" r="6" fill="#3b4a6b"/></g><path d="M44 62l-4 12M80 62l4 12" stroke="#5b3b2e" stroke-width="3" stroke-linecap="round"/>
    <rect x="30" y="58" width="60" height="9" rx="4.5" fill="#ffc93c" ${O}/>
    <g ${O}><path d="M10 48c-6-18 4-24 12-16l6 10z" fill="#ff5d6c"/><path d="M14 34h84c12 0 18 8 18 14s-6 16-18 16H24C12 64 6 52 14 34z" fill="#ff5d6c"/>
    <rect x="28" y="28" width="64" height="9" rx="4.5" fill="#ffc93c"/>
    <circle cx="114" cy="49" r="7" fill="#ffd23f"/><ellipse cx="121" cy="49" rx="3.4" ry="22" fill="#e6edf5"/></g>
    <path d="M22 50h80" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><circle cx="100" cy="42" r="2.6" fill="#fff" opacity=".8"/>
    <path d="M62 8V2" ${O}/><circle cx="62" cy="2.6" r="2.6" fill="#ffd23f" ${O2}/>
    <rect x="46" y="6" width="32" height="26" rx="10" fill="#8ad4ff" ${O}/><rect x="51" y="11" width="22" height="15" rx="6" fill="#f2fbff"/>${eye(57, 18, 3)}${eye(67, 18, 3)}<circle cx="54" cy="23" r="2" fill="#ff9fb3"/><circle cx="70" cy="23" r="2" fill="#ff9fb3"/>`;
  // 호박: 무섭지 않은 호박등 (둥근 눈, 웃는 입, 분홍 볼)
  const pumpkin = `<path d="M40 16q-2-10 6-14" fill="none" stroke="#5b7f2e" stroke-width="5" stroke-linecap="round"/><path d="M44 10q12-8 20 0q-10 8-20 0z" fill="#6cc04a" ${O2}/>
    <g ${O}><ellipse cx="22" cy="44" rx="18" ry="26" fill="#ff922b"/><ellipse cx="58" cy="44" rx="18" ry="26" fill="#ff922b"/><ellipse cx="40" cy="44" rx="20" ry="28" fill="#ffa53d"/></g>
    <path d="M28 22q-6 22 0 44M52 22q6 22 0 44" fill="none" stroke="#e8761a" stroke-width="2.4" stroke-linecap="round"/>
    ${eye(30, 38, 5.6)}${eye(50, 38, 5.6)}<circle cx="28.4" cy="40.6" r="1.3" fill="#fff"/><circle cx="48.4" cy="40.6" r="1.3" fill="#fff"/>
    <path d="M32 50q8 9 16 0z" fill="#5b2a0a" stroke="#5b2a0a" stroke-width="2" stroke-linejoin="round"/><path d="M38 51h4v3h-4z" fill="#fff"/>
    <circle cx="20" cy="48" r="4.6" fill="#ff7b8a" opacity=".7"/><circle cx="60" cy="48" r="4.6" fill="#ff7b8a" opacity=".7"/><path d="M14 26q2-6 8-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>`;
  // 사탕 (총알 대신)
  const candy = `<g ${O2}><path d="M14 17L2 6v22z" fill="#ffb3d4"/><path d="M46 17L58 6v22z" fill="#ffb3d4"/></g>
    <defs><clipPath id="cdy"><ellipse cx="30" cy="17" rx="17" ry="13"/></clipPath></defs>
    <ellipse cx="30" cy="17" rx="17" ry="13" fill="#ff6fae"/><g clip-path="url(#cdy)" fill="#fff">${[0, 1, 2, 3].map(i => `<path d="M${6 + i * 12} 34l10-34h5l-10 34z"/>`).join('')}</g>
    <ellipse cx="30" cy="17" rx="17" ry="13" fill="none" ${O2}/><path d="M20 11q4-4 9-4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`;
  // 박쥐 (확장 아이디어용)
  const bat = `<g ${O2}><path d="M34 28C24 12 10 10 2 16c6 2 8 8 6 12 6-4 12 0 14 6 4-4 10-4 12-6zM56 28c10-16 24-18 32-12-6 2-8 8-6 12-6-4-12 0-14 6-4-4-10-4-12-6z" fill="#7a68b0"/>
    <path d="M36 14l2-10 6 8M54 14l-2-10-6 8" fill="#7a68b0"/><ellipse cx="45" cy="28" rx="14" ry="15" fill="#8b79c2"/></g>
    ${eye(40, 25, 3.4)}${eye(50, 25, 3.4)}<circle cx="35" cy="32" r="2.6" fill="#ff9fb3" opacity=".8"/><circle cx="55" cy="32" r="2.6" fill="#ff9fb3" opacity=".8"/>
    <path d="M41 33q4 3 8 0" fill="none" stroke="#5b3b2e" stroke-width="1.8" stroke-linecap="round"/><path d="M42 34l1 3 1-2.6M48 34l-1 3-1-2.6" fill="#fff"/>`;

  // ---------- 10차시 뱀게임 ----------
  // 뱀 머리(위에서 본 모습, 오른쪽을 봄)와 몸통
  const snakeHead = `<path d="M50 30h7l3-4M57 30l3 4" fill="none" stroke="#ff5d7a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M30 8c14 0 22 10 22 22S44 52 30 52 6 44 6 30 16 8 30 8z" fill="#5fbf4a" ${O}/>
    <circle cx="20" cy="30" r="5" fill="#86d66e"/><circle cx="14" cy="20" r="2.6" fill="#86d66e"/><circle cx="14" cy="40" r="2.6" fill="#86d66e"/>
    ${eye(38, 20, 5.2)}${eye(38, 40, 5.2)}`;
  // 몸통은 테두리 없이 가운데가 밝은 공 모양: 수백 개가 겹쳐도 매끈한 관처럼 보인다
  const snakeBody = `<defs><radialGradient id="sb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#a6e88a"/><stop offset=".55" stop-color="#5fbf4a"/><stop offset=".85" stop-color="#3f9a35"/><stop offset="1" stop-color="#2f7a2a"/></radialGradient></defs><circle cx="30" cy="30" r="20" fill="url(#sb)"/>`;
  const apple2 = `<defs><radialGradient id="ra" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#ff8f8f"/><stop offset=".6" stop-color="#ff4a5a"/><stop offset="1" stop-color="#d92b3e"/></radialGradient></defs>
    <path d="M32 16q0-8 4-12" fill="none" ${O}/><path d="M34 12q10-10 20-4q-8 10-20 4z" fill="#6cc04a" ${O2}/>
    <path d="M32 18c-6-6-26-6-26 16 0 16 12 28 20 28 3 0 4-2 6-2s3 2 6 2c8 0 20-12 20-28 0-22-20-22-26-16z" fill="url(#ra)" ${O}/><path d="M15 30q2-6 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
  const flowerW = `<g ${O2}>${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<ellipse cx="35" cy="14" rx="9" ry="13" fill="#fff" transform="rotate(${r} 35 35)"/>`).join('')}</g>
    <circle cx="35" cy="35" r="14" fill="#ffd23f" ${O2}/>${eye(30, 33, 2.8)}${eye(40, 33, 2.8)}<circle cx="26" cy="39" r="2.4" fill="#ff9fb3"/><circle cx="44" cy="39" r="2.4" fill="#ff9fb3"/>
    <path d="M31 39q4 4 8 0" fill="none" stroke="#5b3b2e" stroke-width="1.8" stroke-linecap="round"/>`;
  const W = 10; // 미로 벽 두께
  const mazeLines = [[16, 16, 464, 16], [16, 254, 464, 254], [16, 16, 16, 254], [464, 16, 464, 254], [110, 254, 110, 140], [16, 80, 330, 80], [110, 140, 250, 140], [250, 140, 250, 205], [330, 140, 330, 254], [400, 80, 400, 254], [175, 200, 250, 200]];
  const SP = {
    rocket_up: ['로켓', '0 0 60 100', `<path d="M22 78l-6 16 14-6 14 6-6-16z" fill="#ffb02e"/><path d="M26 80l-2 10 6-4 6 4-2-10z" fill="#ffe27a"/>
      <path d="M14 60L2 80h16zM46 60l12 20H42z" fill="#ff5d5d" ${O}/><path d="M30 4c14 12 18 34 16 76H14c-2-42 2-64 16-76z" fill="#f4f7fb" ${O}/><path d="M30 4c8 7 12 16 14 26H16c2-10 6-19 14-26z" fill="#ff5d5d" ${O}/>
      <circle cx="30" cy="48" r="8" fill="#7cc8ff" ${O}/><circle cx="27" cy="45" r="2.5" fill="#fff"/><path d="M30 80v12" ${O}/>`, { size0: 46, pos0: [0, -85] }],
    mole: ['두더지', '0 0 100 100', mole(false), { size0: 70, pos0: [0, -30], costumes: [['두더지', mole(false)], ['두더지 아야', mole(true)]] }],
    maze: ['미로', '0 0 480 270', `<g stroke="#2aa3e8" stroke-width="${W}" stroke-linecap="round" fill="none">${mazeLines.map(([a, b, c, d]) => `<path d="M${a} ${b}L${c} ${d}"/>`).join('')}</g>`, { size0: 480, pos0: [0, 0], under: true }],
    ghost: ['유령', '0 0 80 92', ghost(false), { size0: 28, pos0: [-178, -82], costumes: [['유령 1', ghost(false)], ['유령 2', ghost(true)]] }],
    flag: ['깃발', '0 0 60 80', `<path d="M14 6v70" stroke="#5b3b2e" stroke-width="4" stroke-linecap="round"/><path d="M16 8c14-6 24 6 40 0v28c-16 6-26-6-40 0z" fill="#ff4d4d" ${O}/><circle cx="14" cy="6" r="4" fill="#ffd23f" ${O2}/><ellipse cx="14" cy="76" rx="10" ry="3" fill="#5b3b2e" opacity=".3"/>`, { size0: 34, pos0: [192, -78] }],
    bear: ['곰', '0 0 80 100', bear(false), { size0: 58, pos0: [-160, -78], costumes: [['곰 1', bear(false)], ['곰 2', bear(true)]] }],
    rock: ['바위', '0 0 100 90', `<path d="M6 86L30 30l12 10 14-30 16 22 10-6 16 60z" fill="#9aa3ad" ${O}/><path d="M42 40l-6 20 14-8M56 10l2 30 12-8" fill="none" stroke="#6d7680" stroke-width="2.4"/>
      <path d="M8 86c10-16 20-20 30-14s16-14 28-6 16 4 22 4 6 10 6 16z" fill="#4fb85a" ${O}/><path d="M20 80c4-6 10-8 14-4M58 76c4-6 10-6 14-2" fill="none" stroke="#2f8a3c" stroke-width="2.4"/>`, { size0: 46, pos0: [200, -82] }],
    penguin: ['펭귄', '0 0 80 100', penguin(false), { size0: 54, pos0: [0, -92], costumes: [['펭귄', penguin(false)], ['펭귄 냠냠', penguin(true)]] }],
    fish2: ['물고기', '0 0 100 60', `<path d="M74 30L96 10v40z" fill="#3a78d8" ${O}/><path d="M6 30c10-20 40-26 70-12 4 4 4 20 0 24-30 14-60 8-70-12z" fill="#4f9cf0" ${O}/><path d="M10 34c20 12 46 12 66 2 0 4 0 4 0 6-30 12-56 6-66-8z" fill="#e8f3ff"/>
      <path d="M36 12c6-6 14-8 20-6l-6 8z" fill="#3a78d8" ${O2}/>${eye(20, 26, 3.4)}<path d="M40 18c-4 8-4 16 0 24" fill="none" stroke="#3a78d8" stroke-width="2"/>`, { size0: 44, pos0: [0, 112] }],
    can: ['빈 캔', '0 0 50 80', `<rect x="8" y="10" width="34" height="62" rx="6" fill="#e84a4a" ${O}/><rect x="10" y="6" width="30" height="8" rx="3" fill="#c9ced8" ${O2}/><rect x="10" y="66" width="30" height="8" rx="3" fill="#c9ced8" ${O2}/><path d="M14 30c8 6 14-6 22 0" fill="none" stroke="#fff" stroke-width="3"/><path d="M14 44h22" stroke="#ffd23f" stroke-width="3"/><path d="M38 18v40" stroke="#fff" stroke-width="2" opacity=".5"/>`, { size0: 28, pos0: [100, 112] }],
    jet: ['우주선', '0 0 90 100', jet, { size0: 54, pos0: [0, -100] }],
    alien2: ['외계인', '0 0 100 100', `<g ${O}><path d="M30 64c-14 4-22 16-20 26 6 0 10-8 18-12M70 64c14 4 22 16 20 26-6 0-10-8-18-12M38 70c-4 10-6 20-2 26 6-2 8-12 8-20M62 70c4 10 6 20 2 26-6-2-8-12-8-20" fill="#6fd6a8"/>
      <path d="M36 14c-4-8 0-12 4-8l4 10M64 14c4-8 0-12-4-8l-4 10" fill="none"/><ellipse cx="50" cy="46" rx="32" ry="28" fill="#6fd6a8"/></g><circle cx="40" cy="6" r="4" fill="#ffd23f" ${O2}/><circle cx="60" cy="6" r="4" fill="#ffd23f" ${O2}/>
      <ellipse cx="38" cy="42" rx="9" ry="11" fill="#fff" ${O2}/><ellipse cx="62" cy="42" rx="9" ry="11" fill="#fff" ${O2}/><circle cx="39" cy="44" r="5.5" fill="#1f2b3a"/><circle cx="61" cy="44" r="5.5" fill="#1f2b3a"/><circle cx="41" cy="42" r="1.8" fill="#fff"/><circle cx="63" cy="42" r="1.8" fill="#fff"/>
      <path d="M44 60q6 5 12 0" fill="none" ${O2}/><g fill="#4fb88a"><circle cx="28" cy="30" r="3"/><circle cx="72" cy="58" r="3"/><circle cx="66" cy="26" r="2"/></g>`, { size0: 48, pos0: [0, 90] }],
    robot: ['로봇', '0 0 80 100', robot(false), { size0: 56, pos0: [-70, -80], costumes: [['로봇 1', robot(false)], ['로봇 2', robot(true)]] }],
    gapple: ['황금사과', '0 0 64 64', gapple, { size0: 40, pos0: [190, -90] }],
    carrot: ['당근', '0 0 50 80', carrot, { size0: 30, pos0: [-190, -10] }],
    strawberry: ['딸기', '0 0 56 64', strawberry, { size0: 38, pos0: [120, 80] }],
    broccoli: ['브로콜리', '0 0 70 70', broccoli, { size0: 44, pos0: [20, 60] }],
    plane: ['비행기', '0 0 128 82', plane, { size0: 72, pos0: [-170, 0] }],
    pumpkin: ['호박', '0 0 80 76', pumpkin, { size0: 50, pos0: [190, 60] }],
    candy: ['사탕', '0 0 60 34', candy, { size0: 26, pos0: [-100, -100] }],
    bat: ['박쥐', '0 0 90 50', bat, { size0: 50, pos0: [120, 90] }],
    snake: ['뱀', '0 0 60 60', snakeHead, { size0: 30, pos0: [-120, 0], costumes: [['뱀 머리', snakeHead], ['뱀 몸통', snakeBody]] }],
    apple2: ['사과', '0 0 64 64', apple2, { size0: 30, pos0: [100, 40] }],
    flower_w: ['하얀 꽃', '0 0 70 70', flowerW, { size0: 38, pos0: [60, -70] }]
  };
  const word = (t, fill) => `<text x="150" y="58" text-anchor="middle" font-family="'Malgun Gothic','Apple SD Gothic Neo',sans-serif" font-weight="900" font-size="52" fill="${fill}" stroke="#fff" stroke-width="10" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const WORDS = { word_over: ['게임 오버', word('게임 오버', '#ff3b3b')], word_win: ['탈출 성공', word('탈출 성공!', '#ff7a00')], word_end: ['게임 끝', word('게임 끝', '#ff3b3b')] };

  const add = (id, o) => { ASSETS[id] = { id, theme: 'kit', ...o }; };
  for (const k in BG) add('bg_' + k, { kind: 'bg', name: BG[k][0], url: url(wrap('0 0 480 270', BG[k][1]())), w: 480, h: 270 });
  for (const k in SP) {
    const [name, vb, body, opt] = SP[k], [, , w, h] = vb.split(' ').map(Number);
    add(k, { kind: 'sprite', name, url: url(wrap(vb, opt.costumes ? opt.costumes[0][1] : body)), w, h, size0: opt.size0, pos0: opt.pos0, under: opt.under });
    if (opt.costumes) {
      ASSETS[k].costumes = opt.costumes.map(([cname, svg], i) => {
        const id = i ? k + '_' + (i + 1) : k;
        if (i) add(id, { kind: 'sprite', hidden: true, name: cname, url: url(wrap(vb, svg)), w, h });
        ASSETS[id].cname = cname; return id;
      });
    }
  }
  for (const k in WORDS) add(k, { kind: 'sprite', name: WORDS[k][0], url: url(wrap('0 0 300 80', WORDS[k][1])), w: 300, h: 80, size0: 260, pos0: [0, 20] });
})();
