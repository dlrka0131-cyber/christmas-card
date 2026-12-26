// 배경음악: 픽사베이 "Jingle Bells On Music Box" (Art_Roseman, Pixabay Content License)
// 휴대폰은 화면을 누른 뒤에만 소리를 허락하므로, 표지를 누르는 순간 start()가 불린다
(function () {
  const au = new Audio('jingle.mp3?v=1');
  au.loop = true; au.preload = 'auto'; au.volume = 0.75;
  au.setAttribute('playsinline', '');
  let on = true;
  function start() { if (on && au.paused) au.play().catch(e => console.warn(e)); }
  function setOn(v) { on = v; if (v) au.play().catch(() => {}); else au.pause(); }
  window.MUSIC = { start, setOn, get on() { return on; }, get playing() { return !au.paused; } };
})();
