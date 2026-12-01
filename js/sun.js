// Sun hero: colour follows Barcelona's local time; light follows the cursor, a tap, or the phone's tilt.
(function () {
  var hero = document.querySelector('[data-sun]');
  if (!hero) return;
  var sys = hero.querySelector('.sun-system');
  var clockEl = hero.querySelector('[data-clock]');
  var PAL = {
    sunrise: ['#FFF6DE', '#FFB57E', '#EE7F6B', '255,170,120'],
    noon:    ['#FFFCEB', '#FFCB3D', '#F39A17', '255,196,60'],
    sunset:  ['#FFEBCB', '#FF8B5C', '#D6456B', '255,120,90'],
    night:   ['#FFFFFF', '#E7E3F7', '#A7A0D8', '167,160,216']
  };
  var mx = 0, my = 0, boost = false, boostTimer, asked = false, frame;

  function bcn(opts) {
    opts.timeZone = 'Europe/Madrid';
    return new Intl.DateTimeFormat('en-GB', opts).format(new Date());
  }
  function tick() {
    var h = parseInt(bcn({ hour: 'numeric', hour12: false }), 10);
    var phase = h >= 6 && h < 11 ? 'sunrise' : h >= 11 && h < 17 ? 'noon' : h >= 17 && h < 21 ? 'sunset' : 'night';
    var p = PAL[phase];
    hero.style.setProperty('--c0', p[0]);
    hero.style.setProperty('--c1', p[1]);
    hero.style.setProperty('--c2', p[2]);
    hero.style.setProperty('--glow', p[3]);
    hero.setAttribute('data-phase', phase);
    if (clockEl) clockEl.textContent = bcn({ hour: '2-digit', minute: '2-digit' });
  }
  function paint() {
    frame = null;
    var near = boost ? 1 : Math.max(0, 1 - Math.hypot(mx, my) * 2.2);
    sys.style.setProperty('--gx', Math.round(50 + mx * 70) + '%');
    sys.style.setProperty('--gy', Math.round(50 + my * 70) + '%');
    sys.style.setProperty('--blur', Math.round(70 + near * 90) + 'px');
    sys.style.setProperty('--spread', Math.round(10 + near * 30) + 'px');
    sys.style.setProperty('--alpha', (0.45 + near * 0.35).toFixed(2));
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
  function fromPointer(e) {
    var r = sys.getBoundingClientRect();
    var clamp = function (v) { return Math.max(-0.5, Math.min(0.5, v)); };
    mx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width * 1.4));
    my = clamp((e.clientY - (r.top + r.height / 2)) / (r.height * 1.4));
    schedule();
  }
  hero.addEventListener('pointermove', fromPointer);
  hero.addEventListener('pointerdown', function (e) {
    if (!asked) {
      asked = true;
      try {
        var D = window.DeviceOrientationEvent;
        if (D && typeof D.requestPermission === 'function') D.requestPermission().catch(function () {});
      } catch (err) {}
    }
    fromPointer(e);
    boost = true;
    clearTimeout(boostTimer);
    boostTimer = setTimeout(function () { boost = false; schedule(); }, 700);
  });
  window.addEventListener('deviceorientation', function (e) {
    if (e.gamma == null || e.beta == null) return;
    var clamp = function (v) { return Math.max(-0.5, Math.min(0.5, v)); };
    mx = clamp(e.gamma / 60);
    my = clamp((e.beta - 45) / 60);
    schedule();
  });
  tick();
  paint();
  setInterval(tick, 30000);
})();
