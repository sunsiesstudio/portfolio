// Back to top: a little sun in the bottom-right corner once you scroll past the first screen
(function () {
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  var label = { es: 'Volver arriba', ca: 'Tornar a dalt' }[lang] || 'Back to top';
  var btn = document.createElement('button');
  btn.className = 'to-top';
  btn.type = 'button';
  btn.setAttribute('aria-label', label);
  btn.title = label;
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  });
  document.body.appendChild(btn);
  var shown = false;
  function check() {
    var on = window.pageYOffset > window.innerHeight * 0.8;
    if (on !== shown) { shown = on; btn.classList.toggle('show', on); }
  }
  window.addEventListener('scroll', check, { passive: true });
  check();
})();
