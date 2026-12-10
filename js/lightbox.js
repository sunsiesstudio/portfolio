// Earlier work: tap a thumbnail to see it large. It grows out of the thumbnail and shrinks back into it.
(function () {
  if (!document.querySelector('.arch-zoom')) return;
  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML = '<img alt=""><button class="lb-close" type="button" aria-label="Close">×</button>';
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
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    requestAnimationFrame(function () { dlg.classList.add('open'); });
  });
  function closeLb() {
    if (!dlg.open) return;
    if (lastThumb) originFrom(lastThumb);
    dlg.classList.remove('open');
    setTimeout(function () { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); if (lastThumb) lastThumb.focus(); }, reduceMotion ? 0 : 260);
  }
  dlg.addEventListener('click', closeLb);
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeLb(); });
})();
