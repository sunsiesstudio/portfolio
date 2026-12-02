// Sun hero: Barcelona clock; the sun's light follows the cursor, a tap, or the phone's tilt.
(function () {
  var hero = document.querySelector('[data-sun]');
  if (!hero) return;
  var sys = hero.querySelector('.sun-system');
  var clockEl = hero.querySelector('[data-clock]');
  var mx = 0, my = 0, boost = false, boostTimer, asked = false, frame;

  function bcn(opts) {
    opts.timeZone = 'Europe/Madrid';
    return new Intl.DateTimeFormat('en-GB', opts).format(new Date());
  }
  function tick() {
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
  // In-page links: one smooth scroll, no second jump from the browser re-anchoring
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    var bar = document.querySelector('.site-top');
    var offset = bar ? bar.offsetHeight : 0;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  });
  // Earlier work: tap a thumbnail to see it large. It grows out of the thumbnail and shrinks back into it.
  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML = '<img alt=""><button class="lb-close" type="button" aria-label="Close">\u00d7</button>';
  document.body.appendChild(dlg);
  var lbImg = dlg.querySelector('img'), lastThumb = null;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function originFrom(el) {
    var r = el.getBoundingClientRect();
    dlg.style.setProperty('--dx', (r.left + r.width / 2 - window.innerWidth / 2) + 'px');
    dlg.style.setProperty('--dy', (r.top + r.height / 2 - window.innerHeight / 2) + 'px');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.arch-zoom');
    if (!b) return;
    lastThumb = b;
    var t = b.querySelector('img');
    lbImg.src = b.getAttribute('data-full');
    lbImg.alt = t ? t.alt : '';
    originFrom(b);
    dlg.showModal();
    requestAnimationFrame(function () { dlg.classList.add('open'); });
  });
  function closeLb() {
    if (!dlg.open) return;
    if (lastThumb) originFrom(lastThumb);
    dlg.classList.remove('open');
    setTimeout(function () { dlg.close(); if (lastThumb) lastThumb.focus(); }, reduceMotion ? 0 : 260);
  }
  dlg.addEventListener('click', closeLb);
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeLb(); });
  tick();
  paint();
  setInterval(tick, 30000);
})();
