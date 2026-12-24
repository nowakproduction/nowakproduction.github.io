/* MultiMonitor — connection guide renderer. Content lives in guide-data.js (window.GUIDE). */
(function () {
  'use strict';
  var G = window.GUIDE;
  if (!G) return;
  var $ = function (id) { return document.getElementById(id); };
  var brandSel = $('brand'), modelSel = $('model'), ways = $('ways'), seg = $('seg'), access = $('access'), accessSeg = $('access-seg'), guide = $('guide'), empty = $('empty');
  var state = { brand: null, model: null, way: null, access: null };

  var ICONS = {
    camera: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="5" width="12" height="10" rx="2" fill="none" stroke="#7c8bff" stroke-width="1.6"/><path d="M14 9l4-2.5v7L14 11z" fill="none" stroke="#7c8bff" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    phone: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5.5" y="2" width="9" height="16" rx="2.2" fill="none" stroke="#4bd67e" stroke-width="1.6"/><path d="M8.5 15.5h3" stroke="#4bd67e" stroke-width="1.6" stroke-linecap="round"/></svg>',
    app: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="3.5" width="6.5" height="5.5" rx="1.2" fill="#7c8bff"/><rect x="11" y="3.5" width="6.5" height="5.5" rx="1.2" fill="#4bd67e"/><rect x="2.5" y="11" width="6.5" height="5.5" rx="1.2" fill="#ffc76a"/><circle cx="14.25" cy="13.75" r="2.6" fill="#ff5a4f"/></svg>'
  };
  var CALLOUT_IC = {
    warn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8v5M12 16.5v.5" stroke="#ffb340" stroke-width="2.2" stroke-linecap="round"/><path d="M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" fill="none" stroke="#ffb340" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#98a4ff" stroke-width="1.8"/><path d="M12 11v6M12 7.5v.5" stroke="#98a4ff" stroke-width="2.2" stroke-linecap="round"/></svg>'
  };

  function opt(value, label) { var o = document.createElement('option'); o.value = value; o.textContent = label; return o; }
  function brandById(id) { for (var i = 0; i < G.brands.length; i++) if (G.brands[i].id === id) return G.brands[i]; return null; }
  function modelById(b, id) { for (var i = 0; i < b.models.length; i++) if (b.models[i].id === id) return b.models[i]; return null; }

  G.brands.forEach(function (b) { brandSel.appendChild(opt(b.id, b.name)); });

  function fillModels() {
    modelSel.innerHTML = '';
    var b = state.brand;
    if (!b) { modelSel.appendChild(opt('', G.ui.pickBrandFirst)); modelSel.disabled = true; return; }
    modelSel.appendChild(opt('', G.ui.pickModel));
    (b.groups || [{ label: null, ids: b.models.map(function (m) { return m.id; }) }]).forEach(function (g) {
      var parent = modelSel;
      if (g.label) { parent = document.createElement('optgroup'); parent.label = g.label; modelSel.appendChild(parent); }
      g.ids.forEach(function (id) { var m = modelById(b, id); parent.appendChild(opt(m.id, m.name + (m.code ? ' (' + m.code + ')' : ''))); });
    });
    modelSel.disabled = false;
  }

  function fillWays() {
    seg.innerHTML = '';
    var m = state.model, b = state.brand;
    if (!m || !b.ways) { ways.hidden = true; return; }
    var list = m.ways || Object.keys(b.ways);
    if (list.indexOf(state.way) < 0) state.way = list[0];
    fillSeg(seg, b.ways, list, 'way');
    ways.hidden = list.length < 2;
  }

  /* Second choice, only for brands that have one (Sony: password or pairing). */
  function fillAccess() {
    accessSeg.innerHTML = '';
    var a = state.brand && state.brand.access;
    if (!state.model || !a || !a.appliesTo(state.model)) { state.access = null; access.hidden = true; return; }
    var list = Object.keys(a.options);
    if (list.indexOf(state.access) < 0) state.access = list[0];
    $('access-label').textContent = a.label;
    fillSeg(accessSeg, a.options, list, 'access');
    access.hidden = false;
  }

  function fillSeg(box, options, list, key) {
    list.forEach(function (id) {
      var d = options[id], btn = document.createElement('button');
      btn.type = 'button'; btn.setAttribute('aria-pressed', String(id === state[key]));
      btn.innerHTML = '<b>' + d.label + (d.tag ? '<span class="tag">' + d.tag + '</span>' : '') + '</b><span>' + d.detail + '</span>';
      btn.addEventListener('click', function () { state[key] = id; sync(true); });
      box.appendChild(btn);
    });
  }

  function shotsHtml(s) {
    var h = '';
    if (s.shots) {
      h += '<div class="shot">';
      s.shots.forEach(function (p) {
        if (p.card) { h += '<figure class="cardshot"><img src="' + G.imgBase + p.src + '" width="' + p.w + '" height="' + p.h + '" alt="' + p.alt + '" loading="lazy" decoding="async">' + (p.cap ? '<figcaption>' + p.cap + '</figcaption>' : '') + '</figure>'; return; }
        h += '<figure><div class="phone"><img src="' + G.imgBase + p.src + '" width="1206" height="2622" alt="' + p.alt + '" loading="lazy" decoding="async"></div>' + (p.cap ? '<figcaption>' + p.cap + '</figcaption>' : '') + '</figure>';
      });
      h += '</div>';
    }
    return h;
  }
  function calloutHtml(c) {
    return '<div class="callout ' + (c.kind || 'warn') + '"><div class="callout-ic">' + CALLOUT_IC[c.kind || 'warn'] + '</div><span>' + c.html + '</span></div>';
  }

  function render() {
    var b = state.brand, m = state.model;
    if (!b || !m) { guide.hidden = true; empty.hidden = false; return; }
    var g = b.build(m, state.way, state.access), h = '';
    h += '<div class="model-head"><h2>' + m.name + '</h2>' + (m.code ? '<span class="mono" style="color:var(--muted)">' + m.code + '</span>' : '');
    if (m.status && G.ui.status[m.status]) { var st = G.ui.status[m.status]; h += '<span class="badge ' + st.kind + '"><span class="dot"></span>' + st.label + '</span>'; }
    h += '</div>';
    (g.top || []).forEach(function (c) { h += calloutHtml(c); });
    if (g.facts) {
      h += '<div class="facts" style="margin-top:18px">';
      g.facts.forEach(function (f) { h += '<div class="plan"><h3>' + f.title + '</h3><ul class="list">' + f.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>'; });
      h += '</div>';
    }
    var n = 0, phase = null;
    (g.steps || []).forEach(function (s) {
      if (s.phase !== phase) {
        if (phase !== null) h += '</ol>';
        phase = s.phase;
        var p = G.ui.phases[phase];
        h += '<div class="phase"><div class="ic">' + ICONS[p.icon] + '</div><h3>' + p.title + '</h3></div><ol class="steps">';
      }
      n++;
      h += '<li data-n="' + n + '"><p>' + s.html + '</p>' + (s.sub ? '<span class="sub">' + s.sub + '</span>' : '') + shotsHtml(s) + (s.callout ? calloutHtml(s.callout) : '') + '</li>';
    });
    if (phase !== null) h += '</ol>';
    if (g.faq && g.faq.length) {
      h += '<div class="phase" id="help"><div class="ic">' + CALLOUT_IC.info + '</div><h3>' + G.ui.faqTitle + '</h3></div><div class="faq">';
      g.faq.forEach(function (f) { h += '<details><summary>' + f.q + '</summary>' + f.a.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</details>'; });
      h += '</div>';
    }
    guide.innerHTML = h;
    guide.hidden = false; empty.hidden = true;
  }

  function sync(push) {
    brandSel.value = state.brand ? state.brand.id : '';
    fillWays();
    fillAccess();
    render();
    if (push) {
      var hash = state.brand ? '#' + state.brand.id + (state.model ? '/' + state.model.id + (state.way && !ways.hidden ? '/' + state.way + (state.access ? '/' + state.access : '') : '') : '') : '';
      if (location.hash !== hash) history.replaceState(null, '', hash || location.pathname);
    }
  }

  brandSel.addEventListener('change', function () {
    state.brand = brandById(brandSel.value); state.model = null; fillModels();
    if (state.brand && state.brand.models.length === 1) { state.model = state.brand.models[0]; modelSel.value = state.model.id; }
    sync(true);
    if (!state.model && state.brand) modelSel.focus();
  });
  modelSel.addEventListener('change', function () { state.model = state.brand ? modelById(state.brand, modelSel.value) : null; sync(true); });

  function fromHash() {
    var p = location.hash.replace(/^#/, '').split('/');
    state.brand = brandById(p[0]) || null; fillModels();
    state.model = state.brand ? (modelById(state.brand, p[1]) || (state.brand.models.length === 1 ? state.brand.models[0] : null)) : null;
    modelSel.value = state.model ? state.model.id : '';
    state.way = p[2] || null;
    state.access = p[3] || null;
    sync(false);
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
