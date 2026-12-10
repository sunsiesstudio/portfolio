// Skill filter: chips in Earlier work & experiments filter the archive by its tags.
(function () {
  var bar = document.querySelector('[data-skill-filter]');
  if (!bar) return;
  var MAP = {
    ux: ['ux/ui','ux','ui','ux research','ux writing','testing','prototyping','prototipado','prototipatge','customer experience','experiencia de cliente','experiència de client','design system','sistema de diseño','sistema de disseny'],
    product: ['product','producto','producte','mobile','móvil','mòbil','mobile web','web móvil','web mòbil','e-commerce','ai','ia'],
    threed: ['three.js','3d','3d printing','impresión 3d','impressió 3d'],
    ar: ['ar','spark ar','unity','projection mapping','mapping'],
    code: ['creative coding','código creativo','codi creatiu','p5.js','arduino','physical computing','computación física','computació física','interaction','interacción','interacció','wearables'],
    brand: ['brand','marca','branding','campaigns','campañas','campanyes','landing page','festival'],
    data: ['data','datos','dades','data viz','visualización de datos','visualització de dades','dashboard'],
    spec: ['speculative design','diseño especulativo','disseny especulatiu','concept','concepto','concepte','experiment','experimento']
  };
  var lookup = {};
  Object.keys(MAP).forEach(function (k) { MAP[k].forEach(function (t) { (lookup[t] = lookup[t] || []).push(k); }); });
  var items = Array.prototype.slice.call(document.querySelectorAll('#archive .arch-item'));
  items.forEach(function (el) {
    var s = {};
    el.querySelectorAll('.tag').forEach(function (t) { var ks = lookup[t.textContent.trim().toLowerCase()] || []; ks.forEach(function (k) { s[k] = 1; }); t.setAttribute('data-k', ks[0] || 'other'); });
    el._skills = s;
  });
  var chips = Array.prototype.slice.call(bar.querySelectorAll('button[data-skill]'));
  chips.forEach(function (b) {
    var k = b.getAttribute('data-skill');
    var n = k === 'all' ? items.length : items.filter(function (el) { return el._skills[k]; }).length;
    if (!n) { b.hidden = true; return; }
    var c = document.createElement('span'); c.className = 'n'; c.textContent = n; b.appendChild(c);
    b.addEventListener('click', function () { apply(k); });
  });
  function apply(k) {
    chips.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-skill') === k ? 'true' : 'false'); });
    items.forEach(function (el) { el.hidden = !(k === 'all' || !!el._skills[k]); });
  }
})();
