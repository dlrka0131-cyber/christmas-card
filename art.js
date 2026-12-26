const O = 'stroke="#5b3b2e" stroke-width="3" stroke-linejoin="round"';
const O2 = 'stroke="#5b3b2e" stroke-width="2.2" stroke-linejoin="round"';
let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

function snow(n, col = '#fff', yMax = 270) {
  let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(rnd()*480).toFixed(1)}" cy="${(rnd()*yMax).toFixed(1)}" r="${(1.2+rnd()*2.4).toFixed(1)}" fill="${col}" opacity="${(.55+rnd()*.45).toFixed(2)}"/>`;
  return s;
}
function star(x, y, r, fill = '#ffd34d') {
  let p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI/2 + i*Math.PI/5, rr = i%2 ? r*.45 : r; p.push((x+Math.cos(a)*rr).toFixed(1)+','+(y+Math.sin(a)*rr).toFixed(1)); }
  return `<polygon points="${p.join(' ')}" fill="${fill}" ${O2}/>`;
}
function tree(x, y, s = 1, snowy = false) {
  const g = (dy, w) => `<path d="M${x} ${y+dy*s-38*s} L${x+w*s} ${y+dy*s} Q${x} ${y+dy*s+8*s} ${x-w*s} ${y+dy*s} Z" fill="#3f9b5a" ${O2}/>` + (snowy ? `<path d="M${x-w*s*.55} ${y+dy*s-14*s} Q${x} ${y+dy*s-6*s} ${x+w*s*.55} ${y+dy*s-14*s} L${x+w*s*.3} ${y+dy*s-24*s} Q${x} ${y+dy*s-20*s} ${x-w*s*.3} ${y+dy*s-24*s}Z" fill="#fff" opacity=".9"/>` : '');
  return `<rect x="${x-6*s}" y="${y+40*s}" width="${12*s}" height="${14*s}" fill="#9a6a44" ${O2}/>` + g(44, 34) + g(22, 28) + g(0, 21);
}
function gift(x, y, w, c1, c2) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${w*.8}" rx="4" fill="${c1}" ${O2}/><rect x="${x+w*.42}" y="${y}" width="${w*.16}" height="${w*.8}" fill="${c2}"/><rect x="${x}" y="${y+w*.3}" width="${w}" height="${w*.14}" fill="${c2}"/><path d="M${x+w*.5} ${y} q-${w*.3} -${w*.3} -${w*.3} 0 q${w*.1} ${w*.1} ${w*.3} 0 q${w*.3} -${w*.3} ${w*.3} 0 q-${w*.1} ${w*.1} -${w*.3} 0" fill="${c2}" ${O2}/>`;
}
// 웹캠 얼굴 자리 (시안용 그림)
function face(cx, cy, r = 36) {
  return `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe2cc" ${O}/>
  <path d="M${cx-r} ${cy-2} Q${cx-r} ${cy-r-6} ${cx} ${cy-r-4} Q${cx+r} ${cy-r-6} ${cx+r} ${cy-2} Q${cx+r*.5} ${cy-r*.55} ${cx+r*.1} ${cy-r*.62} Q${cx-r*.4} ${cy-r*.35} ${cx-r} ${cy-2}Z" fill="#4a3226"/>
  <circle cx="${cx-r*.36}" cy="${cy+r*.08}" r="${r*.17}" fill="#3a2a20"/><circle cx="${cx+r*.36}" cy="${cy+r*.08}" r="${r*.17}" fill="#3a2a20"/>
  <circle cx="${cx-r*.31}" cy="${cy+r*.02}" r="${r*.06}" fill="#fff"/><circle cx="${cx+r*.41}" cy="${cy+r*.02}" r="${r*.06}" fill="#fff"/><circle cx="${cx-r*.4}" cy="${cy+r*.15}" r="${r*.03}" fill="#fff"/><circle cx="${cx+r*.32}" cy="${cy+r*.15}" r="${r*.03}" fill="#fff"/>
  <ellipse cx="${cx-r*.6}" cy="${cy+r*.38}" rx="${r*.16}" ry="${r*.1}" fill="#ff9fb3" opacity=".75"/><ellipse cx="${cx+r*.6}" cy="${cy+r*.38}" rx="${r*.16}" ry="${r*.1}" fill="#ff9fb3" opacity=".75"/>
  <path d="M${cx-r*.2} ${cy+r*.42} Q${cx} ${cy+r*.62} ${cx+r*.2} ${cy+r*.42}" fill="none" stroke="#5b3b2e" stroke-width="2.5" stroke-linecap="round"/></g>`;
}
// 산타 옷 입은 '나' — 자세한 그림 v3
let gid = 0;
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = c => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k);
  return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
}
// 털: 크기가 조금씩 다른 동그라미를 촘촘히 겹쳐 구름처럼
function fluff(pts, r, col = '#fff') {
  const R = pts.map((p, i) => r * (0.82 + 0.36 * (((i * 7 + 3) % 5) / 4)));
  const a = pts.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(R[i] + 1.7).toFixed(1)}" fill="#5b3b2e"/>`).join('');
  const b = pts.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R[i].toFixed(1)}" fill="#cfd9e8"/>`).join('');
  const c = pts.map(([x, y], i) => `<circle cx="${(x - R[i] * .12).toFixed(1)}" cy="${(y - R[i] * .2).toFixed(1)}" r="${(R[i] * .8).toFixed(1)}" fill="${col}"/>`).join('');
  const d = pts.filter((_, i) => i % 3 === 1).map(([x, y], j) => `<ellipse cx="${(x - r * .3).toFixed(1)}" cy="${(y - r * .42).toFixed(1)}" rx="${(r * .28).toFixed(1)}" ry="${(r * .17).toFixed(1)}" fill="#fff" opacity=".95" transform="rotate(-25 ${(x - r * .3).toFixed(1)} ${(y - r * .42).toFixed(1)})"/>`).join('');
  return a + b + c + d;
}
const qpts = (x0, y0, xc, yc, x1, y1, n) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1); return [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * xc + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * yc + t * t * y1]; });
const lpts = (x0, y0, x1, y1, n) => qpts(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2, x1, y1, n);
function mitten(x, y, rot, col) {
  return `<g transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x + 9}" cy="${y + 1}" rx="5" ry="7.5" fill="${col}" ${O2} transform="rotate(40 ${x + 9} ${y + 1})"/><path d="M${x - 11} ${y + 2} C${x - 12} ${y - 12} ${x + 9} ${y - 15} ${x + 10} ${y} C${x + 11} ${y + 13} ${x - 10} ${y + 15} ${x - 11} ${y + 2}Z" fill="${col}" ${O2}/><path d="M${x - 6} ${y - 6} q3 -3 7 -2.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></g>`;
}
function me(cx, cy, suit, trim = '#fff', hat = suit, opt = {}) {
  const r = 38, k = ++gid, mit = opt.mitten || (suit === '#3f9b5a' ? '#d9443f' : '#3f9b5a');
  const giftC = opt.gift || ['#ffd34d', '#d9443f'];
  const flip = opt.flip ? `transform="translate(${2 * cx} 0) scale(-1 1)"` : '';
  const dark = shade(suit, -.3), hatDark = shade(hat, -.32);
  const bodyD = `M${cx - 24} ${cy + 30} C${cx - 48} ${cy + 36} ${cx - 60} ${cy + 78} ${cx - 60} ${cy + 108} Q${cx} ${cy + 126} ${cx + 60} ${cy + 108} C${cx + 60} ${cy + 78} ${cx + 48} ${cy + 36} ${cx + 24} ${cy + 30} Z`;
  const hatD = `M${cx + 44} ${cy - 24} C${cx + 46} ${cy - 76} ${cx + 10} ${cy - 106} ${cx - 34} ${cy - 98} C${cx - 62} ${cy - 92} ${cx - 78} ${cy - 72} ${cx - 80} ${cy - 50} C${cx - 68} ${cy - 60} ${cx - 54} ${cy - 64} ${cx - 42} ${cy - 58} C${cx - 44} ${cy - 46} ${cx - 46} ${cy - 36} ${cx - 46} ${cy - 24} Z`;
  const armR = `M${cx + 34} ${cy + 46} Q${cx + 62} ${cy + 42} ${cx + 68} ${cy + 14}`;
  const armL = `M${cx - 34} ${cy + 46} Q${cx - 54} ${cy + 60} ${cx - 60} ${cy + 86}`;
  const arm = d => `<path d="${d}" stroke="#5b3b2e" stroke-width="25" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${suit}" stroke-width="19.5" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${dark}" stroke-width="7" stroke-linecap="round" fill="none" opacity=".45" transform="translate(4 3)"/><path d="${d}" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".3" transform="translate(-5 -3)"/>`;
  const gx = cx - 78, gy = cy + 104;
  const defsS = `
  <defs>
   <radialGradient id="sb${k}" cx=".32" cy=".25" r=".9"><stop offset="0" stop-color="${shade(suit, .22)}"/><stop offset=".55" stop-color="${suit}"/><stop offset="1" stop-color="${dark}"/></radialGradient>
   <radialGradient id="sh${k}" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="${shade(hat, .24)}"/><stop offset=".6" stop-color="${hat}"/><stop offset="1" stop-color="${hatDark}"/></radialGradient>
   <clipPath id="cb${k}"><path d="${bodyD}"/></clipPath><clipPath id="ch${k}"><path d="${hatD}"/></clipPath>
  </defs>`;
  const body = `
  <ellipse cx="${cx}" cy="${cy + 140}" rx="58" ry="7" fill="#000" opacity=".15"/>
  <!-- 장화 -->
  <path d="M${cx - 8} ${cy + 112} v14 q0 10 -10 10 h-20 q-10 0 -9 -8 q1 -7 11 -7 h4 v-9 Z" fill="#3a2a20" ${O2}/>
  <path d="M${cx + 8} ${cy + 112} v14 q0 10 10 10 h20 q10 0 9 -8 q-1 -7 -11 -7 h-4 v-9 Z" fill="#3a2a20" ${O2}/>
  <path d="M${cx - 34} ${cy + 125} q4 -3 9 -2.5 M${cx + 25} ${cy + 123} q5 -.5 9 2.5" stroke="#fff" stroke-width="2.2" fill="none" opacity=".5" stroke-linecap="round"/>
  <!-- 몸 -->
  <path d="${bodyD}" fill="url(#sb${k})" ${O}/>
  <g clip-path="url(#cb${k})">
   <ellipse cx="${cx + 46}" cy="${cy + 86}" rx="26" ry="50" fill="${dark}" opacity=".45"/>
   <ellipse cx="${cx - 38}" cy="${cy + 58}" rx="7" ry="18" fill="#fff" opacity=".22" transform="rotate(18 ${cx - 38} ${cy + 58})"/>
   <path d="M${cx - 62} ${cy + 74} Q${cx} ${cy + 90} ${cx + 62} ${cy + 74} L${cx + 62} ${cy + 88} Q${cx} ${cy + 104} ${cx - 62} ${cy + 88} Z" fill="#33241b"/>
   <path d="M${cx - 62} ${cy + 76} Q${cx} ${cy + 92} ${cx + 62} ${cy + 76}" stroke="#6a5040" stroke-width="2" fill="none"/>
  </g>
  <path d="M${cx - 62} ${cy + 74} Q${cx} ${cy + 90} ${cx + 62} ${cy + 74} M${cx - 62} ${cy + 88} Q${cx} ${cy + 104} ${cx + 62} ${cy + 88}" stroke="#5b3b2e" stroke-width="2" fill="none" clip-path="url(#cb${k})"/>
  ${fluff(lpts(cx, cy + 38, cx, cy + 112, 12), 6.5, trim)}
  <rect x="${cx - 12}" y="${cy + 79}" width="24" height="20" rx="4" fill="#ffcc3a" ${O2}/><rect x="${cx - 6}" y="${cy + 84.5}" width="12" height="9" rx="2" fill="#33241b"/><path d="M${cx - 9} ${cy + 82} h8" stroke="#fff5c4" stroke-width="2" stroke-linecap="round"/>
  ${fluff(qpts(cx - 62, cy + 106, cx, cy + 128, cx + 62, cy + 106, 17), 7.5, trim)}
  <!-- 팔·선물 -->
  ${arm(armL)}
  ${fluff(lpts(cx - 71, cy + 86, cx - 49, cy + 89, 5), 6.5, trim)}
  <g transform="rotate(-6 ${gx + 15} ${gy + 13})">
   <rect x="${gx}" y="${gy}" width="30" height="26" rx="3" fill="${giftC[0]}" ${O2}/><rect x="${gx + 12}" y="${gy}" width="6" height="26" fill="${giftC[1]}"/><rect x="${gx - 2}" y="${gy - 6}" width="34" height="9" rx="2.5" fill="${shade(giftC[0], .15)}" ${O2}/><rect x="${gx + 12}" y="${gy - 6}" width="6" height="9" fill="${giftC[1]}"/>
   <path d="M${gx + 3} ${gy + 6} v8" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>
  </g>
  ${mitten(cx - 61, cy + 99, 10, mit)}
  ${arm(armR)}
  ${fluff(lpts(cx + 57, cy + 15, cx + 79, cy + 12, 5), 6.5, trim)}
  ${mitten(cx + 69, cy + 1, -12, mit)}
  <path d="M${cx + 84} ${cy - 16} l6 -5 M${cx + 89} ${cy - 2} l8 -1 M${cx + 55} ${cy - 16} l-2 -7" stroke="${shade(suit, -.1)}" stroke-width="2.6" stroke-linecap="round"/>
  <!-- 목 털 -->
  ${fluff(qpts(cx - 32, cy + 26, cx, cy + 52, cx + 32, cy + 26, 11), 8.5, trim)}`;
  const hatSvg = `
  <path d="${hatD}" fill="url(#sh${k})" ${O}/>
  <g clip-path="url(#ch${k})">
   <path d="M${cx - 42} ${cy - 58} C${cx - 20} ${cy - 66} ${cx + 4} ${cy - 56} ${cx + 12} ${cy - 40} L${cx + 40} ${cy - 20} L${cx - 50} ${cy - 20} Z" fill="${hatDark}" opacity=".35"/>
   <ellipse cx="${cx + 30}" cy="${cy - 62}" rx="16" ry="40" fill="${hatDark}" opacity=".35" transform="rotate(-10 ${cx + 30} ${cy - 62})"/>
  </g>
  <path d="M${cx - 22} ${cy - 92} C${cx - 4} ${cy - 96} ${cx + 18} ${cy - 86} ${cx + 26} ${cy - 66}" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".4"/>
  <path d="M${cx - 40} ${cy - 58} C${cx - 26} ${cy - 64} ${cx - 8} ${cy - 60} ${cx + 4} ${cy - 50}" stroke="${shade(hat, -.45)}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  ${fluff(lpts(cx - 48, cy - 25, cx + 48, cy - 25, 14), 9.5, trim)}
  ${fluff([[cx - 80, cy - 58], [cx - 90, cy - 50], [cx - 72, cy - 48], [cx - 84, cy - 40], [cx - 74, cy - 38], [cx - 81, cy - 49]], 7.5, trim)}`;
  if (opt.part === 'body') return `<g>${defsS}<g ${flip}>${body}</g></g>`;
  if (opt.part === 'hat') return `<g>${defsS}<g ${flip}>${hatSvg}</g></g>`;
  return `<g>${defsS}<g ${flip}>${body}</g>${face(cx, cy, r)}<g ${flip}>${hatSvg}</g></g>`;
}
function letter(x, y, w, h, paper, line, ink, rot, deco = '') {
  const L = [];
  for (let i = 1; i <= 5; i++) L.push(`<line x1="${x+16}" y1="${y+28+i*26}" x2="${x+w-16}" y2="${y+28+i*26}" stroke="${line}" stroke-width="1.5" stroke-dasharray="${i===5?'':'0'}"/>`);
  return `<g transform="rotate(${rot} ${x+w/2} ${y+h/2})">
  <rect x="${x+4}" y="${y+5}" width="${w}" height="${h}" rx="10" fill="rgba(60,30,10,.18)"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${paper}" ${O2}/>${L.join('')}${deco}
  <text x="${x+18}" y="${y+34}" class="h" font-size="17" fill="${ink}">사랑하는 엄마 아빠에게</text>
  <text x="${x+18}" y="${y+76}" class="h" font-size="15.5" fill="#4a3a30">엄마 아빠랑 캠핑 가서 마시멜로</text>
  <text x="${x+18}" y="${y+102}" class="h" font-size="15.5" fill="#4a3a30">구울 때 제일 행복해요!</text>
  <text x="${x+18}" y="${y+128}" class="h" font-size="15.5" fill="#4a3a30">내년엔 내가 설거지 해 줄게요.</text>
  <text x="${x+w-18}" y="${y+h-14}" text-anchor="end" class="h" font-size="15" fill="${ink}">- 하은 올림</text></g>`;
}
function title(x, y, main, sub, c, sc, glow) {
  return `<text x="${x}" y="${y+3}" text-anchor="middle" class="t" font-size="50" fill="${sc}">${main}</text>
  <text x="${x}" y="${y}" text-anchor="middle" class="t" font-size="50" fill="${c}" ${glow?'filter="url(#gl)"':''}>${main}</text>
  <text x="${x}" y="${y+38}" text-anchor="middle" class="t" font-size="20" fill="${c}" opacity=".95">${sub}</text>`;
}
const tapHint = (c, bg) => `<rect x="170" y="232" width="140" height="26" rx="13" fill="${bg}"/><text x="240" y="250" text-anchor="middle" font-family="Pretendard" font-weight="700" font-size="13" fill="${c}">눌러서 열어 보세요</text>`;
const defs = `<defs><filter id="gl" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
const svg = inner => `<svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">${defs}${inner}</svg>`;

/* ── 1. 눈 오는 밤 ── */
function nightBg() {
  seed = 11;
  let s = `<defs><linearGradient id="n1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16214a"/><stop offset="1" stop-color="#3b5596"/></linearGradient></defs>
  <rect width="480" height="270" fill="url(#n1)"/><circle cx="410" cy="48" r="24" fill="#fff4c8"/><circle cx="420" cy="42" r="22" fill="#25326a" opacity=".0"/>`;
  for (let i = 0; i < 14; i++) s += `<circle cx="${(rnd()*480).toFixed(0)}" cy="${(rnd()*120).toFixed(0)}" r="1.3" fill="#fff6c9"/>`;
  s += `<path d="M0 205 Q120 170 240 196 T480 186 V270 H0Z" fill="#dfe9fb"/><path d="M0 228 Q160 205 300 226 T480 222 V270 H0Z" fill="#f6f9ff"/>`;
  [[300,178,1],[350,184,.8],[400,176,1.1]].forEach(([x,y,k]) => s += `<rect x="${x}" y="${y}" width="${34*k}" height="${26*k}" fill="#a86a4a" ${O2}/><path d="M${x-5} ${y} L${x+17*k} ${y-18*k} L${x+34*k+5} ${y}Z" fill="#fff" ${O2}/><rect x="${x+11*k}" y="${y+8*k}" width="${12*k}" height="${10*k}" fill="#ffd34d"/>`);
  s += tree(440, 168, .7, true) + tree(262, 176, .6, true) + snow(55);
  return s;
}
const n_cover = svg(nightBg() + `<rect x="80" y="62" width="320" height="120" rx="22" fill="#16214a" opacity=".55"/>` + star(240, 50, 18) + title(240, 128, '메리 크리스마스', '엄마 아빠에게', '#fff4c8', '#b8862a', true) + tapHint('#16214a', '#fff4c8'));
const n_open = svg(nightBg() + me(108, 112, '#d9443f') + letter(210, 36, 250, 190, '#fffdf4', '#c9d6f0', '#2c4a8a', 2, star(445, 40, 10)));

/* ── 2. 따뜻한 거실 ── */
function roomBg() {
  seed = 23;
  let s = `<rect width="480" height="270" fill="#f9dcb8"/>`;
  for (let x = 0; x < 480; x += 32) s += `<rect x="${x}" y="0" width="14" height="210" fill="#f3cb9c" opacity=".7"/>`;
  s += `<rect y="204" width="480" height="66" fill="#b97a4c"/><rect y="204" width="480" height="6" fill="#8e5a35"/>`;
  s += `<rect x="150" y="28" width="96" height="72" rx="6" fill="#26386e" ${O2}/><line x1="198" y1="28" x2="198" y2="100" stroke="#5b3b2e" stroke-width="3"/><line x1="150" y1="64" x2="246" y2="64" stroke="#5b3b2e" stroke-width="3"/>` + `<g opacity=".9">${(()=>{let t='';for(let i=0;i<10;i++)t+=`<circle cx="${(156+rnd()*84).toFixed(0)}" cy="${(34+rnd()*60).toFixed(0)}" r="1.8" fill="#fff"/>`;return t;})()}</g>`;
  s += `<path d="M0 22 Q60 40 120 22 T240 22 T360 22 T480 22" fill="none" stroke="#3f9b5a" stroke-width="7"/>`;
  ['#ff5c5c','#ffd34d','#4fb3ff','#ff8fd0','#7be07b'].forEach((c,i)=>{ for(let k=0;k<2;k++){const x=30+i*44+k*240; s+=`<circle cx="${x}" cy="${28+Math.sin(x/38)*8}" r="5" fill="${c}" ${O2}/>`;} });
  s += tree(458, 124, 1.0) + star(458, 82, 12);
  [[436,112,'#ff5c5c'],[468,132,'#4fb3ff'],[444,150,'#ffd34d'],[462,102,'#ff8fd0']].forEach(([x,y,c])=>s+=`<circle cx="${x}" cy="${y}" r="5.5" fill="${c}" ${O2}/>`);
  s += gift(430, 186, 30, '#4fb3ff', '#ffd34d');
  return s;
}
function fireplace(x) {
  return `<rect x="${x}" y="110" width="120" height="98" fill="#c8553d" ${O}/><rect x="${x-10}" y="102" width="140" height="14" rx="4" fill="#8e5a35" ${O2}/>
  <rect x="${x+24}" y="140" width="72" height="68" rx="30" fill="#3a2a20"/><path d="M${x+40} 206 Q${x+44} 170 ${x+58} 158 Q${x+56} 182 ${x+66} 176 Q${x+76} 166 ${x+72} 150 Q${x+90} 176 ${x+82} 206Z" fill="#ffa02e"/><path d="M${x+50} 206 Q${x+56} 184 ${x+62} 180 Q${x+66} 192 ${x+72} 186 Q${x+76} 198 ${x+72} 206Z" fill="#ffe066"/>
  ${[0,40,80].map((d,i)=>`<path d="M${x+14+d} 116 v26 q0 12 12 12 h8 q8 0 8 -8 q0 -6 -8 -6 h-2 v-24Z" fill="${['#ff5c5c','#3f9b5a','#ff5c5c'][i]}" ${O2}/><rect x="${x+12+d}" y="112" width="20" height="8" fill="#fff" ${O2}/>`).join('')}`;
}
const r_cover = svg(`<rect width="480" height="270" fill="#b8322f"/>` + (()=>{let s='';for(let x=0;x<480;x+=40)s+=`<rect x="${x}" y="0" width="12" height="270" fill="#a12a28"/>`;for(let y=0;y<270;y+=40)s+=`<rect x="0" y="${y}" width="480" height="12" fill="#a12a28" opacity=".8"/>`;return s;})()
  + `<rect x="70" y="44" width="340" height="168" rx="18" fill="#fff8ea" ${O}/>`
  + `<g>${[[96,64],[384,64],[96,192],[384,192]].map(([x,y])=>`<ellipse cx="${x-8}" cy="${y}" rx="14" ry="7" fill="#3f9b5a" ${O2} transform="rotate(-30 ${x-8} ${y})"/><ellipse cx="${x+8}" cy="${y}" rx="14" ry="7" fill="#3f9b5a" ${O2} transform="rotate(30 ${x+8} ${y})"/><circle cx="${x}" cy="${y+4}" r="5" fill="#ff3d3d" ${O2}/>`).join('')}</g>`
  + title(240, 124, '메리 크리스마스', '엄마 아빠에게', '#b8322f', '#f0c9a0', false) + tapHint('#fff8ea', '#7a1f1d'));
const r_open = svg(roomBg() + fireplace(20) + me(170, 114, '#3f9b5a', '#fff', '#d9443f', {gift:['#4fb3ff','#ffd34d']}) + letter(262, 52, 184, 160, '#fff8ea', '#f0cfa8', '#b8322f', -3).replace(/font-size="15.5"/g,'font-size="12.5"').replace(/font-size="17"/g,'font-size="14"').replace(/font-size="15"/g,'font-size="12"'));

/* ── 3. 썰매 하늘 ── */
function skyBg() {
  seed = 31;
  let s = `<defs><linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1b52"/><stop offset=".6" stop-color="#7552a8"/><stop offset="1" stop-color="#f3a6bf"/></linearGradient></defs><rect width="480" height="270" fill="url(#s1)"/>`;
  for (let i = 0; i < 20; i++) s += `<circle cx="${(rnd()*480).toFixed(0)}" cy="${(rnd()*130).toFixed(0)}" r="${(1+rnd()*1.2).toFixed(1)}" fill="#fff"/>`;
  s += `<circle cx="340" cy="96" r="66" fill="#fff3cf"/><circle cx="318" cy="80" r="10" fill="#f1e2b4"/><circle cx="366" cy="116" r="7" fill="#f1e2b4"/>`;
  // 썰매+루돌프 실루엣
  const d = '#2a1b52';
  s += `<g fill="${d}"><path d="M300 110 h46 q12 0 14 -14 l4 -6 h6 l-6 12 q-4 18 -22 18 h-42 q-8 0 -8 -6z"/><path d="M296 120 h70 q10 0 12 -8" fill="none" stroke="${d}" stroke-width="3"/><circle cx="322" cy="96" r="7"/><path d="M314 104 h18 v8 h-18z"/>
  ${[0,30,60].map(k=>`<ellipse cx="${260-k}" cy="${98-k*.4}" rx="13" ry="6"/><path d="M${270-k} ${96-k*.4} l6 -8 l3 1 l-3 8z M${248-k} ${100-k*.4} l-4 9 h2 l5 -8z M${262-k} ${100-k*.4} l2 9 h2 l-1 -9z"/><path d="M${271-k} ${86-k*.4} l4 -8 M${274-k} ${82-k*.4} l5 -2" stroke="${d}" stroke-width="2"/>`).join('')}
  <path d="M296 104 L ${275} ${95} L 210 ${74}" stroke="${d}" stroke-width="1.5" fill="none"/></g>`;
  s += `<path d="M0 214 Q100 196 200 212 T400 206 T480 210 V270 H0Z" fill="#e9e3f7"/><path d="M0 236 Q140 222 280 238 T480 234 V270 H0Z" fill="#fff"/>`;
  s += tree(36, 170, .8, true) + tree(456, 176, .7, true) + snow(25, '#fff', 200);
  return s;
}
const s_cover = svg(skyBg().replace('cx="340" cy="96" r="66"','cx="340" cy="80" r="56"') + `<rect x="80" y="132" width="320" height="94" rx="20" fill="#2a1b52" opacity=".55"/>` + title(240, 180, '메리 크리스마스', '엄마 아빠에게', '#fff3cf', '#4a2f7a', true) + tapHint('#2a1b52', '#fff3cf'));
const s_open = svg(skyBg().replace('cx="340" cy="96" r="66"','cx="250" cy="70" r="46"').replace(/<g fill="#2a1b52">[\s\S]*?<\/g>/, '') + me(108, 110, '#d9443f', '#fff', '#d9443f', {gift:['#b48cff','#ffd34d']}) + letter(214, 48, 248, 182, '#fdf6ff', '#e0d0f2', '#5a3a96', 2, star(440, 60, 9, '#ffe27a')));

/* ── 4. 진저브레드 ── */
function candyBg() {
  seed = 41;
  let s = `<rect width="480" height="270" fill="#ffdbe5"/>`;
  for (let y = 10; y < 210; y += 28) for (let x = (y/28%2)*16+8; x < 480; x += 32) s += `<circle cx="${x}" cy="${y}" r="4" fill="#ffc4d4"/>`;
  s += `<path d="M0 214 Q60 204 120 214 T240 214 T360 214 T480 214 V270 H0Z" fill="#fff"/>`;
  // 과자집
  s += `<rect x="330" y="118" width="110" height="96" fill="#c98a4f" ${O}/><path d="M318 122 L385 64 L452 122Z" fill="#a8693a" ${O}/>
  <path d="M322 120 ${Array.from({length:13},(_,i)=>`L${322+i*10} ${i%2?128:120}`).join(' ')}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="368" y="162" width="34" height="52" rx="17" fill="#ff7fa5" ${O2}/><circle cx="394" cy="190" r="3" fill="#fff"/>
  <rect x="340" y="136" width="22" height="20" rx="3" fill="#fff6a8" ${O2}/><rect x="408" y="136" width="22" height="20" rx="3" fill="#fff6a8" ${O2}/>
  ${[[350,108,'#ff5c86'],[372,92,'#4fb3ff'],[396,92,'#7be07b'],[420,108,'#ffd34d']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="6" fill="${c}" ${O2}/>`).join('')}`;
  // 사탕 지팡이·막대사탕
  const cane = (x,y) => `<path d="M${x} ${y+70} V${y+14} a14 14 0 0 1 28 0" fill="none" stroke="#5b3b2e" stroke-width="13" stroke-linecap="round"/><path d="M${x} ${y+70} V${y+14} a14 14 0 0 1 28 0" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M${x} ${y+70} V${y+14} a14 14 0 0 1 28 0" fill="none" stroke="#ff4d6d" stroke-width="8" stroke-dasharray="7 7"/>`;
  s += cane(300, 144) + cane(456, 144);
  const lolly = (x,y,c) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y+50}" stroke="#5b3b2e" stroke-width="5"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y+50}" stroke="#fff" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="18" fill="${c}" ${O2}/><path d="M${x} ${y} m0 -12 a12 12 0 1 1 -1 0 m1 5 a7 7 0 1 0 1 0" fill="none" stroke="#fff" stroke-width="3"/>`;
  s += lolly(30, 160, '#8fd3ff');
  return s;
}
function gingerman(x, y) {
  return `<g><circle cx="${x}" cy="${y}" r="16" fill="#c98a4f" ${O2}/><path d="M${x-14} ${y+12} h28 l20 6 q6 6 0 12 l-16 -2 v16 l12 22 q-2 8 -12 4 l-12 -20 l-12 20 q-10 4 -12 -4 l12 -22 v-16 l-16 2 q-6 -6 0 -12z" fill="#c98a4f" ${O2}/><circle cx="${x-5}" cy="${y-2}" r="2.5" fill="#3a2a20"/><circle cx="${x+5}" cy="${y-2}" r="2.5" fill="#3a2a20"/><path d="M${x-5} ${y+6} q5 4 10 0" fill="none" stroke="#fff" stroke-width="2"/><circle cx="${x}" cy="${y+26}" r="3" fill="#ff5c86"/><circle cx="${x}" cy="${y+36}" r="3" fill="#7be07b"/></g>`;
}
const g_cover = svg(`<rect width="480" height="270" fill="#ffdbe5"/>` + (()=>{let s='';for(let i=-20;i<40;i++)s+=`<rect x="${i*24}" y="-20" width="12" height="320" fill="#ff8fab" transform="rotate(30 ${i*24} 0)"/>`;return s;})()
  + `<rect x="60" y="40" width="360" height="178" rx="24" fill="#fff4ea" ${O}/>` + gingerman(44, 112) + gingerman(436, 112)
  + title(240, 124, '메리 크리스마스', '엄마 아빠에게', '#c25a33', '#ffc4d4', false) + tapHint('#fff', '#ff5c86'));
const g_open = svg(candyBg() + me(110, 112, '#ff5c86', '#fff', '#ff5c86', {gift:['#8fd3ff','#ff5c86']}) + letter(206, 40, 222, 176, '#fff8ef', '#ffd0dc', '#c25a33', -2).replace(/font-size="15.5"/g,'font-size="14"'));

