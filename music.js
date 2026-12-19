// 오르골 징글벨 (1857년 곡, 누구나 쓸 수 있음) — 파일 없이 브라우저가 직접 연주
(function () {
  // [음, 박자] 음은 미디 번호 (72 = 도5), 0 = 쉼
  const C = 72, D = 74, E = 76, F = 77, G = 79, Gl = 67;
  const A1 = [[E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2], [E, 1], [G, 1], [C, 1.5], [D, .5], [E, 4]];
  const MEL = [
    ...A1, [F, 1], [F, 1], [F, 1.5], [F, .5], [F, 1], [E, 1], [E, 1], [E, .5], [E, .5], [E, 1], [D, 1], [D, 1], [E, 1], [D, 2], [G, 2],
    ...A1, [F, 1], [F, 1], [F, 1.5], [F, .5], [F, 1], [E, 1], [E, 1], [E, .5], [E, .5], [G, 1], [G, 1], [F, 1], [D, 1], [C, 4]
  ];
  // 마디마다 낮은 음 (4박씩)
  const BASS = [48, 48, 53, 48, 53, 48, 50, 43, 48, 48, 53, 48, 53, 48, 43, 48];
  const BEAT = 0.36;
  let ctx = null, out = null, timer = null, next = 0, on = true;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  function note(m, t, len, vol) {
    // 오르골: 맑은 기본음 + 높은 배음이 '팅' 하고 빨리 사라짐
    [[1, vol], [4.02, vol * 0.28], [2, vol * 0.18]].forEach(([mul, v], i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = hz(m) * mul;
      const dec = i === 0 ? Math.max(1.1, len * 1.6) : 0.35;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + dec + 0.05);
    });
  }
  function schedule() {
    // 한 바퀴(64박)를 미리 예약하고, 끝나기 전에 다음 바퀴를 예약
    while (next < ctx.currentTime + 1.5) {
      let t = next;
      MEL.forEach(([m, b]) => { if (m) note(m, t, b * BEAT, 0.22); t += b * BEAT; });
      BASS.forEach((m, i) => { note(m, next + i * 4 * BEAT, 2 * BEAT, 0.10); note(m + 7, next + (i * 4 + 2) * BEAT, 2 * BEAT, 0.06); });
      next = t + 2 * BEAT; // 한 바퀴 끝나고 살짝 쉼
    }
  }
  function start() {
    if (!on) return;
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        // 작은 울림(메아리)으로 오르골 느낌
        out = ctx.createGain(); out.gain.value = 0.9;
        const dl = ctx.createDelay(), fb = ctx.createGain(), wet = ctx.createGain();
        dl.delayTime.value = 0.23; fb.gain.value = 0.28; wet.gain.value = 0.25;
        out.connect(ctx.destination); out.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(ctx.destination);
      }
      ctx.resume();
      if (!timer) { next = ctx.currentTime + 0.1; schedule(); timer = setInterval(schedule, 500); }
    } catch (e) { console.warn(e); }
  }
  function setOn(v) {
    on = v;
    if (!ctx) { if (v) start(); return; }
    if (v) { ctx.resume(); if (!timer) start(); } else ctx.suspend();
  }
  window.MUSIC = { start, setOn, get on() { return on; } };
})();
