// 효과음: 파일 없이 브라우저가 직접 만드는 소리 (저작권 걱정 없음)
(function () {
  let ctx = null, master = null;
  const live = new Set();
  function unlock() {
    try {
      // 아이폰: 무음 스위치가 켜져 있어도 소리가 나도록 '재생' 모드로
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination); }
      if (ctx.state !== 'running') ctx.resume();
    } catch (e) { console.warn(e); }
  }
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, true));

  const keep = n => { live.add(n); n.onended = () => live.delete(n); return n; };
  function tone(type, f0, f1, t, dur, vol) {
    const o = keep(ctx.createOscillator()), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  let noiseBuf = null;
  function noise(t, dur, vol, ftype, fa, fb) {
    if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = keep(ctx.createBufferSource()), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = ftype; f.Q.value = 6; f.frequency.setValueAtTime(fa, t); if (fb) f.frequency.exponentialRampToValueAtTime(fb, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.05);
  }
  const SOUNDS = {
    bell: t => { for (let i = 0; i < 6; i++) { const u = t + i * 0.09; noise(u, 0.16, 0.5, 'bandpass', 6500); tone('sine', 2600 + (i % 2) * 300, 2600 + (i % 2) * 300, u, 0.18, 0.08); } return 0.7; },
    sparkle: t => { [1568, 1976, 2349, 2637, 3136, 3951].forEach((f, i) => tone('sine', f, f, t + i * 0.055, 0.35, 0.18)); return 0.65; },
    chime: t => { tone('sine', 1319, 1319, t, 0.9, 0.3); tone('sine', 2638, 2638, t, 0.4, 0.06); tone('sine', 1047, 1047, t + 0.32, 1.1, 0.3); tone('sine', 2094, 2094, t + 0.32, 0.5, 0.06); return 1.4; },
    pop: t => { tone('sine', 300, 1300, t, 0.14, 0.45); return 0.2; },
    clap: t => { for (let i = 0; i < 4; i++) noise(t + i * 0.13 + (i % 2) * 0.02, 0.09, 0.9, 'bandpass', 1500); return 0.6; },
    coin: t => { tone('square', 988, 988, t, 0.08, 0.12); tone('square', 1319, 1319, t + 0.08, 0.35, 0.12); return 0.45; },
    drum: t => { tone('sine', 160, 45, t, 0.45, 0.9); noise(t, 0.05, 0.3, 'lowpass', 900); return 0.5; },
    whoosh: t => { noise(t, 0.55, 0.6, 'bandpass', 400, 3500); return 0.6; }
  };
  function play(name) {
    unlock(); if (!ctx) return 0;
    const fn = SOUNDS[name] || SOUNDS.bell;
    return fn(ctx.currentTime + 0.01);
  }
  function stopAll() { for (const n of live) { try { n.stop(); } catch (e) {} } live.clear(); }
  window.SFX = { play, stopAll, unlock };
})();
