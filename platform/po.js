/* proto L13893 */
/* 2026-11-30 (user): this page is now just the current version. Old variants live in the archive artifact (HBrT1hVs...). Clear any saved review choices so every viewer gets the picks: New - Extracted, Stack Current (grey control plane slab, user 2026-11-30), headline fades, Explore solutions, page background, Tags preview, block tags with agent */
(function () { try { var keep = { 'po-note-v1': 1, 'po-notes-last': 1 }, ks = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('po-') === 0 && !keep[k]) ks.push(k); } ks.forEach(function (k) { localStorage.removeItem(k); });
  var set = { 'po-ver3': 'extracted', 'po-align-v2': 'off', 'po-solx-v2': 'explore', 'po-solx-bg': 'page', 'po-headfade': '1', 'po-pv': 'd', 'po-blocktags2': 'auto', 'po-verbar-open': '0' }; for (var k2 in set) localStorage.setItem(k2, set[k2]); } catch (e) {} })();

;
/* proto L14744 */

function plInit() { /* product layouts (2026-10-29): Iterate (default) or the current cards with graphics */
  var tabs = document.querySelectorAll('[data-pl-view]'), KEY = 'po-pl-view';
  function set(v) { var pr = document.querySelector('.po-prods'); if (pr) { pr.classList.toggle('is-iterate', v === 'iterate'); pr.classList.toggle('is-plain', v === 'plain'); }
    tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.plView === v)); }); try { localStorage.setItem(KEY, v); } catch (e) {}
    if (v === 'cards') (window.__poRedraws || []).forEach(function (f) { try { f(); } catch (e) {} }); }
  tabs.forEach(function (t) { t.addEventListener('click', function () { set(t.dataset.plView); }); });
  var v0 = 'iterate'; try { v0 = localStorage.getItem(KEY) || 'iterate'; } catch (e) {} set(v0 === 'cards' || v0 === 'plain' ? v0 : 'iterate');
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', plInit); else plInit();

;
/* proto L14754 */

function sxInit() { /* solutions view (2026-11-02): live Solutions list (default) or the pocket animations */
  var card = document.querySelector('.po-explore_card.is-solutions'); if (!card) return;
  var tabs = card.querySelectorAll('[data-sx-view]'), KEY = 'po-sx-view';
  function set(v) { card.classList.toggle('is-sx-anim', v === 'anim'); tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.sxView === v)); }); try { localStorage.setItem(KEY, v); } catch (e) {} if (v === 'anim') window.dispatchEvent(new Event('resize')); }
  tabs.forEach(function (t) { t.addEventListener('click', function () { set(t.dataset.sxView); }); });
  var v0 = 'list'; try { v0 = localStorage.getItem(KEY) || 'list'; } catch (e) {} set(v0 === 'anim' ? 'anim' : 'list');
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sxInit); else sxInit();

;
/* proto L14790 */

(function () { /* agent lab (2026-10-29): feeds window.__poAgentTune, which the stack engine's agents read every frame (page and panel) */
  var root = document.querySelector('[data-proto="agentlab"]'); if (!root) return;
  var q = function (sel) { return root.querySelector(sel); }, qa = function (sel) { return root.querySelectorAll(sel); };
  var DEF = { custom: 'all', edge: '210,74,47', /* Primary #D24A2F: Warm/700 read too dark (2026-11-04 comment) */ face: 'solid', lw: 100, shadowEdge: '74,72,69', shadowLine: 'dot', containerForm: 'cube', forms: {} };
  var SEGS = { custom: [['all', 'All but shadow'], ['cs', 'Containerized + serverless']], edge: [['168,48,24', 'Draco red #A83018', '#A83018'], ['210,74,47', 'Primary #D24A2F', '#D24A2F'], ['232,84,58', 'Accent #E8543A', '#E8543A']],
    face: [['solid', 'Solid near-black'], ['tint', 'Tinted glass']], shadowEdge: [['74,72,69', 'Draco grey #4A4845', '#4A4845'], ['110,107,102', '#6E6B66', '#6E6B66'], ['142,139,134', '#8E8B86', '#8E8B86']], shadowLine: [['dot', 'Dotted'], ['dash', 'Dashed'], ['solid', 'Solid']], containerForm: [['cube', 'In a cube'], ['nested', 'Nested pyramid']] };
  var PRESETS = [['draco', 'Draco hero', {}], ['before', 'Before (v393)', { custom: 'cs', containerForm: 'nested' }], ['primary', 'Primary edges', { edge: '210,74,47' }], ['tint', 'Tinted glass', { face: 'tint' }]];
  var KEY = 'po-agentlab-v2', /* v2: new default edge, so an old saved pick doesn't keep the dark red */ V = Object.assign({}, DEF), open = false, preset = 'draco';
  try { var st = JSON.parse(localStorage.getItem(KEY) || 'null'); if (st) { V = Object.assign({}, DEF, st.v || {}); open = !!st.open; preset = st.preset || null; } } catch (e) {}
  PRESETS.forEach(function (p) { var b = document.createElement('button'); b.type = 'button'; b.className = 'po-lab_pill'; b.dataset.ap = p[0]; b.textContent = p[1];
    b.addEventListener('click', function () { var keepForms = V.forms; V = Object.assign({}, DEF, p[2]); V.forms = p[0] === 'before' ? {} : keepForms; preset = p[0]; sync(); }); q('[data-alab-presets]').appendChild(b); }); /* presets keep the picked looks */
  Object.keys(SEGS).forEach(function (k) { var box = q('[data-alab-seg="' + k + '"]'); SEGS[k].forEach(function (o) { var b = document.createElement('button'); b.type = 'button'; b.dataset.v = o[0];
    b.innerHTML = (o[2] ? '<i style="background:' + o[2] + '"></i>' : '') + o[1]; b.addEventListener('click', function () { V[k] = o[0]; preset = null; sync(); }); box.appendChild(b); }); });
  qa('[data-alab-k]').forEach(function (el) { el.addEventListener('input', function () { V[el.dataset.alabK] = +el.value; preset = null; sync(); }); });
  qa('[data-alab-look]').forEach(function (b) { b.addEventListener('click', function () { var kf = b.dataset.alabLook.split('|'); V.forms = Object.assign({}, V.forms || {}); V.forms[kf[0]] = kf[1]; sync(); }); }); /* pick a look for that agent type */
  q('[data-alab-looks-reset]').addEventListener('click', function () { V.forms = {}; sync(); });
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ v: V, open: open, preset: preset })); } catch (e) {} }
  function sync() {
    qa('[data-alab-k]').forEach(function (el) { el.value = V[el.dataset.alabK]; }); qa('[data-alab-out]').forEach(function (o) { o.textContent = V[o.dataset.alabOut] + '%'; });
    qa('[data-alab-seg]').forEach(function (s) { s.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-on', b.dataset.v === V[s.dataset.alabSeg]); }); });
    qa('[data-ap]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.ap === preset); });
    var pr = PRESETS.filter(function (p) { return p[0] === preset; })[0]; q('[data-alab-state]').textContent = pr ? pr[1] : 'Custom';
    window.__poAgentTune = { custom: V.custom, edge: V.edge, face: V.face, lw: V.lw / 100, shadowEdge: V.shadowEdge, shadowLine: V.shadowLine, containerForm: V.containerForm, forms: V.forms || {} };
    var cur = { containers: (V.forms || {}).containers || (V.containerForm === 'nested' ? 'nested' : 'boxed'), serverless: (V.forms || {}).serverless || 'echo', saas: (V.forms || {}).saas || 'window', endpoints: (V.forms || {}).endpoints || 'plinth' };
    qa('[data-alab-look]').forEach(function (b) { var kf = b.dataset.alabLook.split('|'); b.classList.toggle('is-on', cur[kf[0]] === kf[1]); b.setAttribute('aria-pressed', String(cur[kf[0]] === kf[1])); });
    save(); }
  var art = null; function mountArt(n) { if (art) return; if (!window.StackExplorerLattice) { if ((n || 0) < 100) setTimeout(function () { mountArt((n || 0) + 1); }, 100); return; }
    try { art = StackExplorerLattice.mount(q('[data-alab-art]'), { only: 'agents', start: 'agents', still: true, warm: true, yaw: 25 }); } catch (e) {}
    qa('[data-alab-look]').forEach(function (el) { var kf = el.dataset.alabLook.split('|'); try { StackExplorerLattice.mount(el, { only: 'agents', start: 'agents', still: true, warm: true, yaw: 25, noTags: true, zoomZone: kf[0], zoomScale: 3.6, galleryForm: kf[1] }); } catch (e) {} });
    qa('[data-alab-zoom]').forEach(function (el) { try { StackExplorerLattice.mount(el, { only: 'agents', start: 'agents', still: true, warm: true, yaw: 25, noTags: true, zoomZone: el.getAttribute('data-alab-zoom') }); } catch (e) {} }); } /* each agent type close up, same angle as the layer */
  function setOpen(o) { open = o; root.classList.toggle('is-open', o); qa('[data-alab-toggle]').forEach(function (b) { b.setAttribute('aria-expanded', String(o)); }); if (o) { setTimeout(mountArt, 60); window.dispatchEvent(new CustomEvent('po-lab-open', { detail: 'agents' })); } save(); }
  qa('[data-alab-toggle]').forEach(function (b) { b.addEventListener('click', function () { setOpen(!open); }); });
  window.addEventListener('po-lab-open', function (e) { if (e.detail !== 'agents' && open) setOpen(false); }); /* one lab open at a time */
  q('[data-alab-copy]').addEventListener('click', function () { var b = this, nm = function (k) { return (SEGS[k].filter(function (o) { return o[0] === V[k]; })[0] || [0, V[k]])[1]; };
    var t = 'Custom: ' + nm('custom') + ', edges ' + nm('edge') + ', faces ' + nm('face') + ', width ' + V.lw + '%; shadow: ' + nm('shadowEdge') + ', ' + nm('shadowLine') + '; containerized: ' + nm('containerForm');
    var done = function (m) { b.textContent = m; setTimeout(function () { b.textContent = 'Copy settings'; }, 1600); };
    try { navigator.clipboard.writeText(t).then(function () { done('Copied'); }, function () { done(t); }); } catch (e) { done(t); } });
  setOpen(open); sync();
})();

;
/* proto L14875 */

(function () { /* control plane color lab (2026-10-29): feeds window.__poTune, which the stack engine reads every frame */
  var root = document.querySelector('[data-proto="colorlab"]'); if (!root) return;
  var COL = { keep: null, accent: '#E8543A', primary: '#D24A2F', warm700: '#A83018', warm900: '#562217' }, NAMES = { keep: 'Keep', accent: 'Accent', primary: 'Primary', warm700: 'Warm/700', warm900: 'Warm/900' };
  var TODAY = { line: 'keep', fill: 'keep', lineA: 100, detailA: 100, fillA: 100, shade: 100, wall: 38, flat: false, empty: false, solid: false, helixSolid: true, grey: false, lat: false, latStep: 5, latColor: 'db3926', latA: 75, latW: 0.7, latFaces: 'all', latDots: true, latDotR: 1.3, cube: 100, slab: 100 };
  var PRESETS = [['today', 'Today', {}], ['primary', 'Primary, see-through', { line: 'primary', fill: 'primary' }], ['primaryFlat', 'Primary, no build-up', { line: 'primary', fill: 'primary', flat: true, fillA: 150, wall: 30 }],
    ['accentLines', 'Accent lines, primary glass', { line: 'accent', fill: 'primary', flat: true, fillA: 130, lineA: 90 }], ['warmBody', 'Primary lines, Warm/700 glass', { line: 'primary', fill: 'warm700', flat: true, fillA: 170, wall: 40, shade: 130 }],
    ['solid', 'Single-layer glass', { solid: true }], ['quiet', 'Quiet glass', { line: 'primary', fill: 'primary', fillA: 60, detailA: 60, wall: 20, shade: 140, slab: 180 }]];
  var KEY = 'po-colorlab-v3', V = Object.assign({}, TODAY), open = false, preset = 'today';
  try { var st = JSON.parse(localStorage.getItem(KEY) || 'null'); if (st) { V = Object.assign({}, TODAY, st.v || {}); open = !!st.open; preset = st.preset || null; } } catch (e) {}
  var tune = function () { return { line: COL[V.line], fill: COL[V.fill], lineA: V.lineA / 100, detailA: V.detailA / 100, fillA: V.fillA / 100, shade: V.shade / 100, wall: V.wall / 100, flat: V.flat, empty: V.empty, solid: V.solid, helixSolid: V.helixSolid, grey: V.grey, lat: V.lat, latStep: V.latStep, latColor: '#' + V.latColor, latA: V.latA / 100, latW: V.latW, latFaces: V.latFaces, latDots: V.latDots, latDotR: V.latDotR, cube: V.cube / 100, slabK: V.slab / 100 }; }; /* 2026-11-04: slabK is a multiplier on the engine's own slab brightness (was an absolute 0.4 that overrode the default on every load) */
  var q = function (sel) { return root.querySelector(sel); }, qa = function (sel) { return root.querySelectorAll(sel); };
  var pBox = q('[data-lab-presets]');
  PRESETS.forEach(function (p) { var b = document.createElement('button'); b.type = 'button'; b.className = 'po-lab_pill'; b.dataset.p = p[0]; b.textContent = p[1];
    b.addEventListener('click', function () { var keep = {}; Object.keys(V).forEach(function (k) { if (k.indexOf('lat') === 0 || k === 'grey') keep[k] = V[k]; }); /* the lattice is its own option: presets leave it alone */ V = Object.assign({}, TODAY, keep, p[2]); preset = p[0]; sync(); }); pBox.appendChild(b); });
  [['latColor', [['db3926', '#DB3926', 'SVG grid'], ['d24a2f', '#D24A2F', 'Primary'], ['e8543a', '#E8543A', 'Accent'], ['a83018', '#A83018', 'Warm/700']]], ['latFaces', [['all', null, 'All faces'], ['top', null, 'Top only']]]].forEach(function (g) { /* the lattice overlay's choices */
    var box = q('[data-lab-seg="' + g[0] + '"]'); g[1].forEach(function (o) { var b = document.createElement('button'); b.type = 'button'; b.dataset.v = o[0]; b.innerHTML = (o[1] ? '<i style="background:' + o[1] + '"></i>' : '') + o[2];
      b.addEventListener('click', function () { V[g[0]] = o[0]; sync(); }); box.appendChild(b); }); });
  [['line', ['keep', 'accent', 'primary', 'warm700']], ['fill', ['keep', 'accent', 'primary', 'warm700', 'warm900']]].forEach(function (g) {
    var box = q('[data-lab-seg="' + g[0] + '"]');
    g[1].forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.dataset.v = k; b.innerHTML = (COL[k] ? '<i style="background:' + COL[k] + '"></i>' : '') + NAMES[k];
      b.addEventListener('click', function () { V[g[0]] = k; preset = null; sync(); }); box.appendChild(b); }); });
  qa('[data-lab-k]').forEach(function (el) { el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', function () { V[el.dataset.labK] = el.type === 'checkbox' ? el.checked : +el.value; if (el.dataset.labK.indexOf('lat') !== 0 && el.dataset.labK !== 'grey') preset = null; sync(); }); }); /* the lattice sits outside the presets */
  var labArt = null; function mountArt(n) { /* the control plane itself at the top of the panel: same engine, same settings, hero framing; mounted on first open so it starts in view */
    var art = q('[data-lab-art]'); if (!art || labArt) return; if (!window.StackExplorerLattice) { if ((n || 0) < 100) setTimeout(function () { mountArt((n || 0) + 1); }, 100); return; }
    try { labArt = StackExplorerLattice.mount(art, { only: 'plane', start: 'plane', still: true, noTags: true, yaw: 25, warm: true }); } catch (e) {}
    if (window.PlatformExplorer) qa('[data-lab-prod]').forEach(function (el) { var id = el.getAttribute('data-lab-prod'); /* the product cards' own graphics, same options as on the page */
      try { var api = PlatformExplorer.mount(el, id === 'helix' ? { option: 'split', cageOnly: true, styleLab: true, fitScale: 0.66 } : { option: 'split', focus: id, noCase: true }); if (id === 'helix') api.select('helix'); } catch (e) {} }); }
  function setOpen(o) { open = o; if (o) { setTimeout(mountArt, 60); window.dispatchEvent(new CustomEvent('po-lab-open', { detail: 'color' })); } root.classList.toggle('is-open', o); document.documentElement.classList.toggle('is-lab-open', o); window.dispatchEvent(new Event('resize')); qa('[data-lab-toggle]').forEach(function (b) { b.setAttribute('aria-expanded', String(o)); }); save(); }
  qa('[data-lab-toggle]').forEach(function (b) { b.addEventListener('click', function () { setOpen(!open); }); });
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ v: V, open: open, preset: preset })); } catch (e) {} }
  function sync() {
    qa('[data-lab-k]').forEach(function (el) { if (el.type === 'checkbox') el.checked = !!V[el.dataset.labK]; else el.value = V[el.dataset.labK]; });
    qa('[data-lab-out]').forEach(function (o) { var k = o.dataset.labOut; o.textContent = V[k] + ({ latStep: '', latW: 'px', latDotR: 'px' }[k] != null ? { latStep: '', latW: 'px', latDotR: 'px' }[k] : '%'); });
    qa('[data-lab-seg]').forEach(function (s) { s.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-on', b.dataset.v === V[s.dataset.labSeg]); }); });
    qa('[data-p]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.p === preset); });
    var pr = PRESETS.filter(function (p) { return p[0] === preset; })[0]; q('[data-lab-state]').textContent = pr ? pr[1] : 'Custom';
    q('[data-lab-helix-opt]').hidden = !V.solid; /* Helix's own Filled switch, only with Single-layer glass */
    window.__poTune = tune(); save(); (window.__poRedraws || []).forEach(function (f) { try { f(); } catch (e) {} }); if (typeof recolorAssets === 'function') recolorAssets(); /* the product graphics only redraw when asked */
  }
  var hold = q('[data-lab-hold]');
  var redrawAll = function () { (window.__poRedraws || []).forEach(function (f) { try { f(); } catch (e) {} }); };
  hold.addEventListener('pointerdown', function () { window.__poTune = {}; redrawAll(); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { hold.addEventListener(ev, function () { window.__poTune = tune(); redrawAll(); }); });
  q('[data-lab-copy]').addEventListener('click', function () { var b = this, t = 'Lines ' + NAMES[V.line] + ' at ' + V.lineA + '% (detail ' + V.detailA + '%), glass ' + NAMES[V.fill] + ' at ' + V.fillA + '%, shading ' + V.shade + '%, walls ' + V.wall + '%, overlaps ' + (V.flat ? 'not adding up' : 'adding up') + (V.grey ? ', grey alignment' : '') + (V.empty ? ', cubes emptied' : '') + (V.lat ? ', lattice ' + V.latStep + ' apart, #' + V.latColor.toUpperCase() + ' at ' + V.latA + '%, ' + V.latW + 'px, ' + V.latFaces + (V.latDots ? ', dots ' + V.latDotR + 'px' : ', no dots') : '') + (V.solid ? ', single-layer glass' + (V.helixSolid ? '' : ' (Helix left out)') : '') + ', cubes ' + V.cube + '%, slab ' + V.slab + '%';
    var done = function (m) { b.textContent = m; setTimeout(function () { b.textContent = 'Copy settings'; }, 1600); };
    try { navigator.clipboard.writeText(t).then(function () { done('Copied'); }, function () { done(t); }); } catch (e) { done(t); } });

  /* ---- All assets (2026-10-29): every graphic side by side, all under the lab's settings ---- */
  /* one color rule for everything outside the two canvas engines: the Exploded Stack SVG, the product icons and the Aquila and Helix pages.
     __poRemap(kind, color, alpha) -> null (leave it) or [color, alpha, compositeOp] */
  var RC = {};
  function rcol(s) { if (RC[s] !== undefined) return RC[s]; var c = null, m, x = String(s).trim();
    if (/^#[0-9a-f]{6}$/i.test(x)) c = [parseInt(x.slice(1, 3), 16), parseInt(x.slice(3, 5), 16), parseInt(x.slice(5, 7), 16), 1];
    else if (/^#[0-9a-f]{3}$/i.test(x)) c = [17 * parseInt(x[1], 16), 17 * parseInt(x[2], 16), 17 * parseInt(x[3], 16), 1];
    else if ((m = x.match(/^rgba?\(([^)]+)\)$/i))) { var pp = m[1].split(',').map(parseFloat); c = [pp[0], pp[1], pp[2], pp[3] == null ? 1 : pp[3]]; }
    return (RC[s] = c); }
  window.__poRemap = function (kind, color, ga, svg) { /* svg: an SVG attribute, which has no 'lighten' */
    var t = window.__poTune || {}, q = rcol(color); if (!q || !(q[0] >= 90 && q[0] > q[1] * 1.5 && q[0] > q[2] * 1.5)) return null;
    var k = t.cube == null ? 1 : +t.cube, sc = function (v) { return Math.round(Math.max(0, Math.min(255, v * k))); }, rgb = function (c) { return sc(c[0]) + ',' + sc(c[1]) + ',' + sc(c[2]); };
    var LT = t.line ? rcol(t.line) : null, FT = t.fill ? rcol(t.fill) : null, lA = t.lineA == null ? 1 : +t.lineA, fA = t.fillA == null ? 1 : +t.fillA; ga = ga == null ? 1 : ga;
    if (k === 1 && !LT && !FT && lA === 1 && fA === 1 && !t.flat && !t.solid) return null;
    if (kind === 'stroke') { var sl = LT || (t.solid ? [210, 74, 47] : q); return ['rgba(' + rgb(sl) + ',' + Math.min(1, q[3] * lA) + ')', ga, null]; }
    if (t.solid && svg && q[3] * ga < 0.999) return ['rgb(' + rgb([210, 74, 47]) + ')', 0.4, null]; /* SVG: Primary at 40%, as the Exploded Stack draws it */
    if (t.solid) return q[3] * ga >= 0.999 ? ['rgb(' + rgb(q) + ')', ga, null] /* opaque already: dots, packets */ : ['rgb(' + rgb([84, 30, 19]) + ')', ga > 0.02 && q[3] > 0.02 ? 1 : ga, 'lighten']; /* Single-layer glass: Primary at 40%, overlaps never add up */
    var src = FT || q, a = Math.min(1, q[3] * fA);
    if (t.flat && a * ga < 0.999) { var e = a * ga; return ['rgb(' + rgb([src[0] * e, src[1] * e, src[2] * e]) + ')', 1, 'lighten']; }
    return ['rgba(' + rgb(src) + ',' + a + ')', ga, null];
  };
  function recolorSvg(root) { if (!root) return; root.querySelectorAll('[fill],[stroke]').forEach(function (el) { ['fill', 'stroke'].forEach(function (n) {
      var key = 'po' + n, o = el.dataset ? el.dataset[key] : null; if (o == null) { o = el.getAttribute(n); if (o == null) return; if (el.dataset) el.dataset[key] = o; }
      var ok = n + 'Op', oo = el.dataset[ok]; if (oo == null) { oo = el.getAttribute(n + '-opacity') || ''; el.dataset[ok] = oo; }
      var r = window.__poRemap(n, o, oo === '' ? 1 : parseFloat(oo), true); el.setAttribute(n, r ? r[0] : o);
      if (r && r[1] !== (oo === '' ? 1 : parseFloat(oo))) el.setAttribute(n + '-opacity', r[1]); else if (oo === '') el.removeAttribute(n + '-opacity'); else el.setAttribute(n + '-opacity', oo); }); }); }
  /* injected into the Aquila and Helix pages: their canvas fills and lines, and their SVG fill and stroke attributes, go through __poRemap */
  var HOOK = '<script>(function(){var P=parent;if(!P||!P.__poRemap)return;var C=CanvasRenderingContext2D.prototype;' +
    'function wrap(name,prop,kind){var f0=C[name];C[name]=function(){var st=this[prop];var r=typeof st==="string"?P.__poRemap(kind,st,this.globalAlpha):null;if(!r)return f0.apply(this,arguments);' +
    'var a0=this.globalAlpha,op=this.globalCompositeOperation;this[prop]=r[0];this.globalAlpha=r[1];if(r[2])this.globalCompositeOperation=r[2];try{return f0.apply(this,arguments);}finally{this[prop]=st;this.globalAlpha=a0;this.globalCompositeOperation=op;}};}' +
    'wrap("fill","fillStyle","fill");wrap("fillRect","fillStyle","fill");wrap("stroke","strokeStyle","stroke");wrap("strokeRect","strokeStyle","stroke");' +
    'var sa=Element.prototype.setAttribute;Element.prototype.setAttribute=function(n,v){if((n==="fill"||n==="stroke")&&this instanceof SVGElement){this["__po_"+n]=v;var r=P.__poRemap(n,String(v),1);if(r)v=r[0];}return sa.call(this,n,v);};' +
    'window.__poRecolorAll=function(){document.querySelectorAll("[fill],[stroke]").forEach(function(el){["fill","stroke"].forEach(function(n){var o=el["__po_"+n];if(o==null){o=el.getAttribute(n);if(o==null)return;el["__po_"+n]=o;}var r=P.__poRemap(n,String(o),1);sa.call(el,n,r?r[0]:o);});});};' +
    'document.addEventListener("DOMContentLoaded",function(){window.__poRecolorAll();});})();<\/script>';
  function fetchFirst(list) { return list.reduce(function (pr, u) { return pr.catch(function () { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.text(); }); }); }, Promise.reject()); }
  var frames = [], assetsMounted = false;
  function fitFrames() { frames.forEach(function (f) { var box = f.parentNode, k = box.clientWidth / 1440; f.style.transform = 'scale(' + k + ')'; box.style.height = ''; }); }
  function mountAssets() { if (assetsMounted) return; if (!window.StackExplorerLattice || !window.PlatformExplorer) { setTimeout(mountAssets, 150); return; } assetsMounted = true;
    try { StackExplorerLattice.mount(q('[data-asset="plane"]'), { only: 'plane', start: 'plane', still: true, noTags: true, yaw: 25, warm: true }); } catch (e) {}
    ['draco', 'helix', 'aquila'].forEach(function (id) { try { var api = PlatformExplorer.mount(q('[data-asset="' + id + '"]'), id === 'helix' ? { option: 'split', cageOnly: true, styleLab: true, fitScale: 0.66 } : { option: 'split', focus: id, noCase: true }); if (id === 'helix') api.select('helix'); } catch (e) {} });
    var ic = q('[data-asset-icons]'); if (window.PRODUCT_ICONS) ['draco', 'helix', 'aquila'].forEach(function (id) { var I = PRODUCT_ICONS[id]; if (I && I.svg) { var sp = document.createElement('span'); sp.innerHTML = I.svg; ic.appendChild(sp); } });
    fetchFirst(['exploded-stack.svg', 'assets/product-overview/exploded-stack.svg']).then(function (t) { var box = q('[data-asset="stack"]'); box.insertAdjacentHTML('beforeend', t); var sv = box.querySelector('svg'); if (sv) { sv.removeAttribute('width'); sv.removeAttribute('height'); } recolorSvg(box); }).catch(function () {});
    qa('[data-src]').forEach(function (box) { fetchFirst(box.getAttribute('data-src').split('|')).then(function (h) {
      var f = document.createElement('iframe'); f.setAttribute('title', box.querySelector('.po-lab_prod-name').textContent); f.setAttribute('scrolling', 'no');
      f.srcdoc = h.indexOf('<head>') > -1 ? h.replace('<head>', '<head>' + HOOK) : HOOK + h; box.appendChild(f); frames.push(f); fitFrames();
      var scrub = box.querySelector('[data-scrub]'), go = function () { try { var d = f.contentDocument; f.contentWindow.scrollTo(0, (d.documentElement.scrollHeight - 810) * scrub.value / 100); } catch (e) {} };
      f.addEventListener('load', function () { try { var st = f.contentDocument.createElement('style'); st.textContent = 'body *{visibility:hidden!important} #stagewrap,#stagewrap *{visibility:visible!important}'; f.contentDocument.head.appendChild(st); } catch (e) {} go(); }); /* only the animation: the page copy hidden, the scroll set by Moment */
      scrub.addEventListener('input', go); }).catch(function () { box.insertAdjacentHTML('beforeend', '<span class="po-lab_hint" style="position:absolute;left:12px;top:36px">Could not load this page here.</span>'); }); });
    window.addEventListener('resize', fitFrames);
  }
  function recolorAssets() { recolorSvg(q('[data-asset="stack"]')); recolorSvg(q('[data-asset-icons]')); frames.forEach(function (f) { try { f.contentWindow.__poRecolorAll && f.contentWindow.__poRecolorAll(); } catch (e) {} }); }
  var view = 'graphics';
  function setView(v) { view = v; qa('[data-lab-view]').forEach(function (b) { var on = b.dataset.labView === v; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', String(on)); });
    q('[data-lab-assets]').hidden = v !== 'assets'; q('[data-lab-art]').hidden = v === 'assets'; q('.po-lab_prods').hidden = v === 'assets';
    if (v === 'assets') { mountAssets(); setTimeout(fitFrames, 50); } }
  qa('[data-lab-view]').forEach(function (b) { b.addEventListener('click', function () { setView(b.dataset.labView); }); });
  var pop = q('[data-lab-pop]');
  function setPop(o, from) { pop.hidden = !o; qa('[data-lab-gear]').forEach(function (g) { g.setAttribute('aria-expanded', String(o && g === from)); });
    if (o && from) { var r = from.getBoundingClientRect(), rr = root.getBoundingClientRect(); pop.style.top = (r.bottom - rr.top + 8) + 'px'; pop.style.right = Math.max(16, rr.right - r.right) + 'px'; } }
  qa('[data-lab-gear]').forEach(function (g) { g.addEventListener('click', function (e) { e.stopPropagation(); setPop(pop.hidden, g); }); });
  q('[data-lab-pop-x]').addEventListener('click', function () { setPop(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) setPop(false); });
  root.addEventListener('click', function (e) { if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('[data-lab-gear]')) setPop(false); });
  window.addEventListener('po-lab-open', function (e) { if (e.detail !== 'color' && open) setOpen(false); }); /* one lab open at a time */
  setOpen(open); sync();
  /* the control plane itself at the top of the panel, drawn by the same engine with the same settings (hero framing) */

  /* meters: the pixels of the hero and the tech stack as they show on the page's #050505 */
  function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  var LUT = new Float32Array(256); for (var i = 0; i < 256; i++) LUT[i] = lin(i);
  var LP = 0.2126 * LUT[210] + 0.7152 * LUT[74] + 0.0722 * LUT[47], LA = 0.2126 * LUT[232] + 0.7152 * LUT[84] + 0.0722 * LUT[58];
  function hex(c) { return '#' + c.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('').toUpperCase(); }
  function visibleCanvas(list) { for (var k = 0; k < list.length; k++) { var c = document.querySelector(list[k]); if (c && c.width && getComputedStyle(c).visibility !== 'hidden' && c.offsetParent) return c; } return null; }
  function measure(name, label, sels) {
    var el = q('[data-lab-meter="' + name + '"]'), cv = visibleCanvas(sels); if (!cv) { el.innerHTML = '<b>' + label + '</b><span class="po-lab_hint">Not on screen in this layout.</span>'; return; }
    var d; try { d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; } catch (e) { return; }
    var n = 0, hp = 0, ha = 0, NB = 400, hist = new Uint32Array(NB), hc = [];
    for (var p = 0; p < d.length; p += 12) { var al = d[p + 3] / 255; if (al < 0.02) continue;
      var r = Math.round(d[p] * al + 5 * (1 - al)), g = Math.round(d[p + 1] * al + 5 * (1 - al)), b = Math.round(d[p + 2] * al + 5 * (1 - al)); if (r < 60 || r < g * 1.4 || r < b * 1.4) continue;
      var L = 0.2126 * LUT[r] + 0.7152 * LUT[g] + 0.0722 * LUT[b]; n++; if (L > LP * 1.02) hp++; if (L > LA * 1.02) ha++; var bi = Math.min(NB - 1, Math.floor(L / 0.6 * NB)); hist[bi]++; hc[bi] = [r, g, b]; }
    var best = 0, bc = [0, 0, 0]; for (var b2 = NB - 1, acc = 0; b2 >= 0; b2--) { acc += hist[b2]; if (n && acc >= n * 0.005 && hc[b2]) { best = (b2 + 0.5) / NB * 0.6; bc = hc[b2]; break; } }
    var pp = n ? hp / n * 100 : 0, pa = n ? ha / n * 100 : 0;
    el.innerHTML = '<b>' + label + '</b><span class="po-lab_row"><span class="po-lab_chip" style="background:' + hex(bc) + '"></span>Brightest ' + hex(bc) + ', ' + Math.round(best / LP * 100) + '% of Primary</span>' +
      '<span class="po-lab_row">Above Primary <span class="po-lab_bar"><span style="width:' + pp.toFixed(1) + '%"></span></span><span class="po-lab_num">' + pp.toFixed(1) + '%</span></span>' +
      '<span class="po-lab_row">Above Accent <span class="po-lab_bar is-acc"><span style="width:' + pa.toFixed(1) + '%"></span></span><span class="po-lab_num">' + pa.toFixed(1) + '%</span></span>';
  }
  setInterval(function () { if (!open) return; measure('hero', 'Hero', ['[data-hero-art] canvas']); measure('stack', 'Tech stack (whole picture; the agents, lanes and labels are outside the lab)', ['.po-stack_alt canvas', '.po-stack_art canvas']); }, 700);
})();

;
/* proto L15021 */

(function () {
  var root = document.querySelector('[data-proto="note"]'); if (!root) return;
  var box = root.querySelector('[data-note-box]'), status = root.querySelector('[data-note-status]'), KEY = 'po-note-v1', open = false, timer;
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  var st = read(); box.value = st.text || '';
  function save(manual) { try { localStorage.setItem(KEY, JSON.stringify({ text: box.value, open: open, at: Date.now() })); status.textContent = 'Saved ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); } catch (e) { status.textContent = manual ? 'Could not save in this browser' : ''; } }
  function setOpen(o) { open = o; root.classList.toggle('is-open', o); document.documentElement.classList.toggle('is-note-open', o); root.querySelectorAll('[data-note-toggle]').forEach(function (b) { b.setAttribute('aria-expanded', String(o)); }); if (o) { window.dispatchEvent(new CustomEvent('po-lab-open', { detail: 'note' })); setTimeout(function () { box.focus(); }, 320); } save(); }
  root.querySelectorAll('[data-note-toggle]').forEach(function (b) { b.addEventListener('click', function () { setOpen(!open); }); });
  root.querySelector('[data-note-save]').addEventListener('click', function () { save(true); });
  box.addEventListener('input', function () { status.textContent = 'Editing'; clearTimeout(timer); timer = setTimeout(save, 600); });
  box.addEventListener('keydown', function (e) { if ((e.metaKey || e.ctrlKey) && e.key === 's') { e.preventDefault(); save(true); } });
  window.addEventListener('po-lab-open', function (e) { if (e.detail !== 'note' && open) setOpen(false); });
  if (st.open) setOpen(true);
})();

;
/* proto L15036 */
document.documentElement.setAttribute('data-po-v', '3'); /* opens on v3 (2026-11-03) */
;
/* proto L15037 */
(function () { /* Current / Proposed switch (2026-11-09) */
  var html = document.documentElement, bs = document.querySelectorAll('[data-fab]');
  function set(v) { var p = v === 'prop' || v === 'zoom'; html.classList.toggle('po-prop', p); html.classList.toggle('po-zoom', v === 'zoom'); window.__poProp = p; /* Zoom (2026-11-09): the proposed page, with the graphic zooming into one layer at a time */
    var mode = v === 'zoom' ? 'zoom' : 'stack'; if (window.__poPlaneMode !== mode) { window.__poPlaneMode = mode; if (window.__poPlaneRefresh) window.__poPlaneRefresh(); }
    if (v === 'zoom') window.__poOvwFresh = true; /* the first Overview after entering Zoom plays the opening */
    var ovr = document.querySelector('[data-nv-go="overview"]'); if (v === 'zoom') { if (ovr) ovr.click(); else { var tries = 0, iv = setInterval(function () { var o2 = document.querySelector('[data-nv-go="overview"]'); if (o2 && window.__poStackLat) { clearInterval(iv); if (html.classList.contains('po-zoom')) o2.click(); } else if (++tries > 60) clearInterval(iv); }, 50); } } else if (document.querySelector('.po-nvd_row.is-on[data-nvd="overview"]') && window.__poStackGo) window.__poStackGo('agents'); bs.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.fab === v)); });
    try { localStorage.setItem('po-version', v); } catch (e) {} window.dispatchEvent(new Event('resize')); if (window.__poStackLat && window.__poStackLat.redraw) window.__poStackLat.redraw(); }
  bs.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.fab); }); });
  set('zoom'); /* 2026-11-09: Current and Proposed tabs removed; the page always runs the Zoom version (tab hidden, code kept) */
})();
;
/* proto L15047 */

(function () { /* layout versions (2026-11-02): v1, v2 (default on every load), and the Iterate views Overview and Agentic stack */
  var btns = document.querySelectorAll('[data-po-ver]');
  function set(v) { document.documentElement.setAttribute('data-po-v', v); var nv2 = v === '2' && /^[ad]$/.test(window.__poNvOpt || ''); var si = v === 'stack' || v === 'nav' || v === '3' || v === '4' || v === '5' || nv2 || (v === '2' && saPref() !== 'current'); document.documentElement.classList.toggle('po-si', si); window.__poStackIter = si; /* the stack being iterated (html.po-si): always in Iterate, Agentic stack; in v2 unless the switch says Current. The earlier new layout (html.po-sa-new) stays parked. */ document.querySelectorAll('[data-sa-view]').forEach(function (b) { b.setAttribute('aria-selected', String((b.dataset.saView === 'new') === si)); }); var tp = (v === 'nav' || v === '3' || v === '4' || v === '5' || nv2) ? 'top' : tabsPref(); document.documentElement.classList.toggle('po-tabs-side', tp === 'side' || tp === 'scroll'); document.documentElement.classList.toggle('po-tabs-scroll', tp === 'scroll'); window.dispatchEvent(new Event('po-stack-mode')); document.querySelectorAll('[data-st-tabs]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.stTabs === tp)); }); /* the agents' floor, brighter in the stack iterate view */ (window.__poRedraws || []).forEach(function (f) { try { f(); } catch (e) {} }); btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.poVer === v)); }); if (window.lenis) lenis.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0); window.dispatchEvent(new Event('resize')); }
  function tabsPref() { try { return localStorage.getItem('po-st-tabs') || 'scroll'; } catch (e) { return 'scroll'; } }
  function saPref() { try { return localStorage.getItem('po-sa-view') || 'new'; } catch (e) { return 'new'; } }
  btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.poVer); }); });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-sa-view], [data-st-tabs]'); if (!b) return; try { if (b.dataset.saView) localStorage.setItem('po-sa-view', b.dataset.saView); else localStorage.setItem('po-st-tabs', b.dataset.stTabs); } catch (x) {} var y = window.scrollY; set(document.documentElement.getAttribute('data-po-v')); if (window.lenis) lenis.scrollTo(y, { immediate: true, force: true }); window.scrollTo(0, y); }); /* the stack switch in v2 keeps the scroll position */
  set('3');
  function ovInit() { /* overview options, kept in this browser */
    var ov = document.querySelector('.po-ov'), obtn = document.querySelectorAll('[data-ov-opt]'); if (!ov) return;
    function opt(o) { ov.setAttribute('data-ov', o); obtn.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.ovOpt === o)); }); try { localStorage.setItem('po-ov-opt', o); } catch (e) {} }
    obtn.forEach(function (b) { b.addEventListener('click', function () { opt(b.dataset.ovOpt); }); });
    var o0 = 'a'; try { o0 = localStorage.getItem('po-ov-opt') || 'a'; } catch (e) {} opt(/^[abc]$/.test(o0) ? o0 : 'a'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ovInit); else ovInit();
})();
(function () { /* overview, high fidelity (2026-11-02): A cycles the loop, C plays illustrative verdicts; both run only while their option is on screen */
 function poxInit() {
  var ov = document.querySelector('.po-ov'); if (!ov) return;
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function shown(el) { return el && el.offsetParent !== null && ov.getBoundingClientRect().bottom > 0 && ov.getBoundingClientRect().top < innerHeight; }
  /* A */
  var loop = ov.querySelector('[data-pox-loop]'), steps = loop ? [].slice.call(loop.querySelectorAll('[data-pox-step]')) : [], si = -1;
  function tickA() { if (!shown(loop)) return; loop.classList.add('is-live'); si = (si + 1) % steps.length; steps.forEach(function (s, i) { s.classList.toggle('is-on', i === si); s.classList.toggle('is-done', i < si); }); loop.style.setProperty('--pox-fill', (si === 0 ? 12.5 : (si + 0.5) * 25) + '%'); }
  /* A is static: shown as a completed loop (2026-11-02) */
  /* C */
  var path = ov.querySelector('[data-pox-path]'); if (!path) return;
  var log = ov.querySelector('[data-pox-log] ol'), msEl = path.querySelector('[data-pox-ms]');
  var EV = [
    { s: 0, agent: 'coding-agent', act: 'git push --force main', v: 'block', d: 1 },
    { s: 2, agent: 'crm-copilot', act: 'export 40,000 contacts', v: 'escalate', d: 0 },
    { s: 1, agent: 'claims-agent', act: 'read policy records', v: 'allow', d: 0 },
    { s: 3, agent: 'desktop-assistant', act: 'upload finance.xlsx to web', v: 'block', d: 2 },
    { s: 4, agent: 'invoice-fn', act: 'issue refund, $120', v: 'allow', d: 2 },
    { s: 2, agent: 'unregistered agent', act: 'first seen, no owner', v: 'escalate', d: -1 },
    { s: 1, agent: 'support-agent', act: 'call ticketing API', v: 'allow', d: 1 }
  ], ei = 0, busy = false;
  function q(sel) { return [].slice.call(path.querySelectorAll(sel)); }
  function clear() { q('.is-on').forEach(function (e) { e.classList.remove('is-on'); }); }
  function go(lane) { var p = path.querySelector('[data-pox-lane="' + lane + '"] .pox-packet'); p.classList.remove('is-go'); void p.offsetWidth; p.classList.add('is-go'); setTimeout(function () { p.classList.remove('is-go'); }, 700); }
  function at(ms, fn) { setTimeout(fn, RM ? 0 : ms); }
  function now() { var d = new Date(); return [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (n) { return ('0' + n).slice(-2); }).join(':'); }
  function play() {
    if (busy || !shown(path)) return; busy = true; var e = EV[ei++ % EV.length], ms = 18 + Math.round(Math.random() * 60);
    clear(); msEl.textContent = '— ms';
    path.querySelector('[data-pox-src="' + e.s + '"]').classList.add('is-on'); at(250, function () { go('in'); });
    at(800, function () { path.querySelector('[data-pox-core="find"]').classList.add('is-on'); });
    at(1150, function () { path.querySelector('[data-pox-core="read"]').classList.add('is-on'); });
    at(1500, function () { path.querySelector('[data-pox-core="enf"]').classList.add('is-on'); });
    at(1850, function () {
      path.querySelector('[data-pox-v="' + e.v + '"]').classList.add('is-on'); msEl.textContent = ms + ' ms';
      var li = document.createElement('li'); li.innerHTML = '<span>' + now() + '</span><span class="is-agent"></span><span class="is-act"></span><span class="is-v ' + e.v + '">' + e.v + '</span><span>' + ms + ' ms</span>';
      li.children[1].textContent = e.agent; li.children[2].textContent = e.act; log.insertBefore(li, log.firstChild); while (log.children.length > 4) log.removeChild(log.lastChild);
      if (e.v === 'allow' && e.d >= 0) { go('out'); at(600, function () { path.querySelector('[data-pox-dst="' + e.d + '"]').classList.add('is-on'); }); }
    });
    at(3200, function () { busy = false; });
  }
  setInterval(play, RM ? 4000 : 3400); setTimeout(play, 300);
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poxInit); else poxInit();
})();

(function () { /* Iterate 2 (2026-11-02): stack navigation options A (tabs), C (labeled arrows), D (list); kept in this browser */
  function init() {
    var side = document.querySelector('.po-stack_side'), panel = document.querySelector('[data-po="stack-panel"]'), html = document.documentElement; if (!side || !panel) return;
    var ORD = ['agents', 'plane', 'systems'], NAME = { agents: 'Agent estate', plane: 'Control plane', systems: 'Existing tools' }, cur = 'agents', home = panel.nextSibling, opt = 'a';
    var chev = function (d) { return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    /* C */
    side.insertAdjacentHTML('beforeend', '<div class="po-nv is-c" aria-label="Stack layers"><div class="po-nvc_prog">' + ORD.map(function (id, i) { return '<button type="button" class="po-nvc_seg" data-nv-go="' + id + '"><span>0' + (i + 1) + ' · ' + NAME[id] + '</span></button>'; }).join('') + '</div><div class="po-nvc_btns"><button type="button" class="po-nvc_btn is-prev" data-nv-dir="-1">' + chev('M12 4L6 10l6 6') + '<span class="po-nvc_txt"><span class="po-nvc_k">Previous</span><span class="po-nvc_n"></span></span></button><button type="button" class="po-nvc_btn is-next" data-nv-dir="1"><span class="po-nvc_txt"><span class="po-nvc_k">Next</span><span class="po-nvc_n"></span></span>' + chev('M8 4l6 6-6 6') + '</button></div></div>');
    /* D */
    side.insertAdjacentHTML('afterbegin', '<div class="po-nv is-d" role="list" aria-label="Stack layers">' + '<div class="po-nvd_row po-ovw_row" role="listitem" data-nvd="overview"><button type="button" class="po-nvd_head" data-nv-go="overview" aria-expanded="false"><span class="po-nvd_num">01</span><span class="po-nvd_name">Overview</span><span class="po-nvd_chev">' + chev('M5 8l5 5 5-5') + '</span></button><div class="po-explorer_card po-stack_panel po-ovw_panel"><div class="heading-component_wrap"><div class="heading-component"><h2 class="heading-text w-variant-70c6f07f-bb2a-4ede-3aeb-15ccf0589766">Every layer and agent.<br><span class="po-stack_accent">One control plane.</span></h2></div></div><p class="po-stack_lead">Alterion sits between the agents an enterprise runs and the tools it already uses. Each action passes through the control plane, and what it sees flows on to security, compliance and engineering.</p><p class="po-stack_lead po-agsub"><span class="po-agsub_a">Select an agent in the stack to see how Alterion secures it.</span><span class="po-agsub_b">Select another agent in the stack.</span><svg class="po-agsub_arw" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8h10M9 4.5L12.5 8 9 11.5"/></svg></p><div class="po-agtabs" role="tablist" aria-label="Agent types"><button type="button" class="po-pchip po-agtab" role="tab" data-agent-tab="shadow" aria-selected="false"><span class="po-pmark"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0.1 2.4" aria-hidden="true"><path d="M3.5 15L10 3l6.5 12-5.5 2.2zM10 3l1 14.2"/></svg></span><span>Shadow</span></button><button type="button" class="po-pchip po-agtab" role="tab" data-agent-tab="containers" aria-selected="false"><span class="po-pmark"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="15" height="15"/><path d="M6 14.5L10 6l4 8.5-3.4 1.4zM10 6l.6 9.9"/></svg></span><span>Containerized</span></button><button type="button" class="po-pchip po-agtab" role="tab" data-agent-tab="serverless" aria-selected="false"><span class="po-pmark"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true"><path d="M2 15.5l3.5-7 3.5 7" opacity=".35"/><path d="M5 15.5l3.5-7 3.5 7" opacity=".6"/><path d="M9 15.5L13 5.5l4 10-3.2 1.4zM13 5.5l.8 11.4"/></svg></span><span>Serverless</span></button><button type="button" class="po-pchip po-agtab" role="tab" data-agent-tab="saas" aria-selected="false"><span class="po-pmark"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true"><path d="M5.6 15.5h9.3a3.1 3.1 0 0 0 .3-6.2 4.5 4.5 0 0 0-8.7-1A3.6 3.6 0 0 0 5.6 15.5z"/><path d="M8.6 13.8L10.4 10l1.8 3.8-1.5.6zM10.4 10l.3 4.4"/></svg></span><span>SaaS</span></button><button type="button" class="po-pchip po-agtab" role="tab" data-agent-tab="endpoints" aria-selected="false"><span class="po-pmark"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="3" width="15" height="10"/><path d="M10 13v3M6.5 16.5h7"/><path d="M7.9 11.3L10 6.7l2.1 4.6-1.8.7zM10 6.7l.3 5.3"/></svg></span><span>Endpoint</span></button></div><div class="po-agtile" role="tabpanel" aria-live="polite" hidden></div></div></div>' + ORD.filter(function (id) { return id !== 'agents'; }).map(function (id, i) { return '<div class="po-nvd_row" role="listitem" data-nvd="' + id + '"><button type="button" class="po-nvd_head" data-nv-go="' + id + '" aria-expanded="false"><span class="po-nvd_num"><span class="po-num-a">0' + (i + 1) + '</span><span class="po-num-z">0' + (i + 2) + '</span></span><span class="po-nvd_name">' + NAME[id] + '</span><span class="po-nvd_chev">' + chev('M5 8l5 5 5-5') + '</span></button></div>'; }).join('') + '</div>');
    var c = side.querySelector('.po-nv.is-c'), d = side.querySelector('.po-nv.is-d');
    function go(id) { if (window.__poStackGo) window.__poStackGo(id); }
    function sync() {
      var at = ORD.indexOf(cur);
      c.querySelectorAll('[data-nv-go]').forEach(function (b, i) { b.classList.toggle('is-on', i === at); b.classList.toggle('is-done', i < at); b.setAttribute('aria-current', String(i === at)); });
      [-1, 1].forEach(function (dir) { var b = c.querySelector('[data-nv-dir="' + dir + '"]'), t = ORD[at + dir]; b.disabled = !t; b.querySelector('.po-nvc_n').textContent = t ? NAME[t] : ''; b.setAttribute('aria-label', t ? (dir < 0 ? 'Previous: ' : 'Next: ') + NAME[t] : ''); });
      d.querySelectorAll('[data-nvd]').forEach(function (r) { var on = r.dataset.nvd === cur; r.classList.toggle('is-on', on); r.querySelector('.po-nvd_head').setAttribute('aria-expanded', String(on)); });
      var v = html.getAttribute('data-po-v'), on = v === 'nav' || v === '3' || v === '4' || (v === '2' && (opt === 'a' || opt === 'd')); html.classList.toggle('po-nv-on', on); html.setAttribute('data-nv', (v === '3' || v === '4') ? 'd' : (v === 'nav' && opt === 'cur' ? 'a' : opt)); if (v === '3' || v === '4') { var keep = opt; opt = 'd'; setTimeout(function () { opt = keep; }, 0); } /* v3: the layer rows (option D) beside the graphic */ var inD = on && (opt === 'd' || false) && !(v === 'nav' && opt === 'cur');
      if (inD) { if (cur !== 'overview') { var row = d.querySelector('[data-nvd="' + cur + '"]'); if (row && panel.parentNode !== row) row.appendChild(panel); } } /* 2026-11-12: no row for a removed step (Agent estate): the panel stays put */ /* Overview (Zoom version) carries its own copy; the shared panel stays put, hidden */
      else if (panel.parentNode !== side || panel.nextSibling !== home) side.insertBefore(panel, home && home.parentNode === side ? home : null);
    }
    function swapFade(fn) { /* 2026-11-09: Overview <-> zoomed layer crossfades instead of cutting: a snapshot of the old view fades out over the new one */
      var cv = document.querySelector('.po-stack_alt canvas'); if (!cv || !cv.width) { fn(); return; } var snap = document.createElement('canvas'); snap.width = cv.width; snap.height = cv.height; snap.className = 'po-swapfade';
      try { snap.getContext('2d').drawImage(cv, 0, 0); } catch (x) { fn(); return; } cv.parentNode.appendChild(snap); fn();
      requestAnimationFrame(function () { requestAnimationFrame(function () { snap.style.opacity = '0'; }); }); setTimeout(function () { if (snap.parentNode) snap.parentNode.removeChild(snap); }, 700); }
    side.addEventListener('click', function (e) { var g = e.target.closest('[data-nv-go]');
      if (g && g.dataset.nvGo === 'overview') { cur = 'overview'; sync(); if (window.__poPlaneMode !== 'zoom') { window.__poPlaneMode = 'zoom'; if (window.__poPlaneRefresh) window.__poPlaneRefresh(); } var Lz = window.__poStackLat; if (Lz) { if (Lz.overview) Lz.overview(true, !!window.__poOvwFresh); window.__poOvwFresh = false; Lz.select('agents'); } return; } /* Zoom version: Overview pulls the camera back to the whole stack */ /* Zoom version: Overview shows the whole stack, zoomed out */
      if (g && html.classList.contains('po-zoom')) { if (window.__poPlaneMode !== 'zoom') { window.__poPlaneMode = 'zoom'; if (window.__poPlaneRefresh) window.__poPlaneRefresh(); } go(g.dataset.nvGo); if (window.__poStackLat && window.__poStackLat.overview) window.__poStackLat.overview(false); return; } /* from the Overview, the camera zooms into the layer */
      if (g) go(g.dataset.nvGo); var b = e.target.closest('[data-nv-dir]'); if (b) { var t = ORD[ORD.indexOf(cur) + (+b.dataset.nvDir)]; if (t) go(t); } });
    document.addEventListener('keydown', function (e) { if (!html.classList.contains('po-nv-on') || opt !== 'c' || /input|textarea/i.test((e.target.tagName || ''))) return; var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!k) return; var t = ORD[ORD.indexOf(cur) + k]; if (t) { e.preventDefault(); go(t); } });
    window.addEventListener('po-stack-row', function (e) { cur = e.detail; sync(); });
    var btns = document.querySelectorAll('[data-nv]');
    function setOpt(o) { opt = o; window.__poNvOpt = o; btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.nv === o)); }); try { localStorage.setItem('po-nv-opt', o); } catch (x) {} var vb = document.querySelector('[data-po-ver="' + html.getAttribute('data-po-v') + '"]'), y = window.scrollY; if (vb) { vb.click(); window.scrollTo(0, y); } sync(); window.dispatchEvent(new Event('resize')); } /* re-runs the layout version so the stack takes the pick */
    btns.forEach(function (b) { b.addEventListener('click', function () { setOpt(b.dataset.nv); }); });
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-po-ver]')) setTimeout(sync, 0); }); /* leaving Iterate 2 puts the panel back */
    var o0 = 'cur'; try { o0 = localStorage.getItem('po-nv-opt') || 'cur'; } catch (x) {} setOpt(/^(cur|[acd])$/.test(o0) ? o0 : 'cur');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function () { /* prototype switches behind one caret (2026-11-03); open or closed is kept in this browser */
  function init() { var t = document.querySelector('.po-sa_tools'); if (!t) return;
    t.insertAdjacentHTML('beforeend', '<button type="button" class="po-sa_caret" aria-expanded="false" aria-label="Show prototype options"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5"/></svg></button>');
    var b = t.querySelector('.po-sa_caret');
    function set(o) { t.classList.toggle('is-open', o); b.setAttribute('aria-expanded', String(o)); b.setAttribute('aria-label', (o ? 'Hide' : 'Show') + ' prototype options'); try { localStorage.setItem('po-sa-open', o ? '1' : '0'); } catch (x) {} }
    b.addEventListener('click', function () { set(!t.classList.contains('is-open')); });
    var o0 = false; try { o0 = localStorage.getItem('po-sa-open') === '1'; } catch (x) {} set(o0); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
(function () { /* notes hub (2026-11-02): one tab opens the note, feedback and both labs in one drawer */
  var PANES = [['note', 'Note & feedback', '[data-note-toggle]'], ['agentlab', 'Agent lab', '[data-alab-toggle]'], ['colorlab', 'Color lab', '[data-lab-toggle]']];
  var KEY = 'po-notes-last', html = document.documentElement, tab = document.querySelector('[data-notes-tab]');
  function el(p) { return document.querySelector('[data-proto="' + p[0] + '"]'); }
  function isOpen(p) { var a = el(p); return !!(a && a.classList.contains('is-open')); }
  function open(id) { var p = PANES.filter(function (x) { return x[0] === id; })[0] || PANES[0], a = el(p); if (!a || isOpen(p)) return;
    var swap = PANES.some(isOpen); if (swap) html.classList.add('po-notes-swap');
    a.querySelector(p[2]).click(); try { localStorage.setItem(KEY, p[0]); } catch (e) {}
    if (swap) requestAnimationFrame(function () { requestAnimationFrame(function () { html.classList.remove('po-notes-swap'); }); }); }
  function sync() { var any = PANES.some(isOpen); html.classList.toggle('is-notes-open', any); if (tab) tab.setAttribute('aria-expanded', String(any));
    document.querySelectorAll('[data-notes-go]').forEach(function (b) { b.setAttribute('aria-selected', String(isOpen(PANES.filter(function (x) { return x[0] === b.dataset.notesGo; })[0]))); }); }
  function init() {
    PANES.forEach(function (p) { var a = el(p); if (!a) return;
      var nav = document.createElement('div'); nav.className = 'po-notes-switch'; nav.setAttribute('role', 'tablist'); nav.setAttribute('aria-label', 'Notes');
      nav.innerHTML = '<span class="po-notes-switch_label">Notes</span>' + PANES.map(function (q) { return '<button type="button" role="tab" class="po-notes-switch_btn" data-notes-go="' + q[0] + '">' + q[1] + '</button>'; }).join('');
      a.insertBefore(nav, a.querySelector('.po-lab_head'));
      new MutationObserver(sync).observe(a, { attributes: true, attributeFilter: ['class'] }); });
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-notes-go]'); if (b) open(b.dataset.notesGo); });
    if (tab) tab.addEventListener('click', function () { var last = 'note'; try { last = localStorage.getItem(KEY) || 'note'; } catch (e) {} open(last); });
    sync(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L15179 */

(function () { /* agentic stack, iterate view: large previous / next arrows on the graphic drive the panel's own layer arrows */
  function init() {
    var art = document.querySelector('.po-stack_art'), panel = document.querySelector('[data-po="stack-panel"]'); if (!art || !panel) return;
    var ch = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    art.insertAdjacentHTML('beforeend', '<button type="button" class="po-sa-arrow is-prev" data-sa="-1" aria-label="Previous layer">' + ch('M15 4.5L7.5 12L15 19.5') + '</button><button type="button" class="po-sa-arrow is-next" data-sa="1" aria-label="Next layer">' + ch('M9 4.5L16.5 12L9 19.5') + '</button><span class="po-sa-count" aria-live="polite"></span>');
    var btns = art.querySelectorAll('[data-sa]'), count = art.querySelector('.po-sa-count');
    function sync() { btns.forEach(function (b) { var f = panel.querySelector('[data-flip="' + b.dataset.sa + '"]'); b.disabled = !f || f.disabled; });
      var c = panel.querySelector('.po-stack_flip-count'); count.textContent = c ? 'Layer ' + c.textContent.replace(/\s*\/\s*/, ' of ') : ''; }
    btns.forEach(function (b) { b.addEventListener('click', function () { var f = panel.querySelector('[data-flip="' + b.dataset.sa + '"]'); if (f && !f.disabled) f.click(); sync(); }); });
    new MutationObserver(sync).observe(panel, { childList: true, subtree: true }); sync(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L15192 */

(function () { /* stack iterate view: three tiles, one per layer, named for what each shows */
  function init() {
    var side = document.querySelector('.po-stack_side'); if (!side) return;
    var T = [['agents', 'Agent estate'], ['plane', 'Control plane'], ['systems', 'Existing tools']];
    side.insertAdjacentHTML('afterbegin', '<div class="po-stack_tiles" role="tablist" aria-label="Stack layers">' + T.map(function (t, i) { return '<button type="button" role="tab" class="po-stack_tile" data-stack-tile="' + t[0] + '" aria-selected="' + (i === 0) + '"><span class="po-stack_tile-num">0' + (i + 1) + '</span><span class="po-stack_tile-name">' + t[1] + '</span></button>'; }).join('') + '</div>');
    var tiles = side.querySelectorAll('[data-stack-tile]');
    tiles.forEach(function (b) { b.addEventListener('click', function () { if (window.__poStackGo) window.__poStackGo(b.dataset.stackTile); }); });
    window.addEventListener('po-stack-row', function (e) { tiles.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.stackTile === e.detail)); }); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L15203 */

(function () { /* scroll version: page scroll drives the layer; a numbered rail shows progress (2026-11-02) */
  function init() {
    var side = document.querySelector('.po-stack_side'), stack = document.querySelector('.po-stack'), head = document.querySelector('.po-stack_head'), grid = document.querySelector('.po-stack_grid'); if (!side || !stack) return;
    var ORD = ['agents', 'plane', 'systems'], html = document.documentElement, mq = window.matchMedia('(min-width: 992px)');
    side.insertAdjacentHTML('afterbegin', '<div class="po-stack_rail" aria-label="Stack layers"><span class="po-stack_rail-track" aria-hidden="true"></span><span class="po-stack_rail-fill" aria-hidden="true"></span>' + ORD.map(function (id, i) { return '<button type="button" class="po-stack_rail-num" data-rail="' + i + '" aria-label="Layer ' + (i + 1) + '">' + (i + 1) + '</button>'; }).join('') + '</div>');
    var rail = side.querySelector('.po-stack_rail'), nums = rail.querySelectorAll('[data-rail]'), at = -1;
    function on() { return html.classList.contains('po-si') && html.classList.contains('po-tabs-scroll') && mq.matches; }
    function geo() { var top = parseFloat(getComputedStyle(grid).top) || 88, hb = head.getBoundingClientRect(), nat = hb.bottom + (parseFloat(getComputedStyle(head).marginBottom) || 0), run = (parseFloat(getComputedStyle(stack, '::after').height) || 0) * 0.8; return { top: top, nat: nat, run: run }; }
    function center() { /* pin the module in the vertical middle of the screen, below the nav */ if (!on()) { grid.style.top = ''; return; } var nav = document.querySelector('.nav_bar'), nh = nav ? nav.getBoundingClientRect().height : 65; grid.style.top = Math.round(nh + Math.max(16, (window.innerHeight - nh - grid.offsetHeight) / 2)) + 'px'; }
    function tick() { if (!on()) return; var g = geo(), p = g.run > 0 ? Math.max(0, Math.min(1, (g.top - g.nat) / g.run)) : 0, k = p >= 0.999 ? 2 : p >= 0.5 ? 1 : 0;
      rail.style.setProperty('--sr-p', p.toFixed(4));
      nums.forEach(function (n, i) { n.classList.toggle('is-on', i === k); n.classList.toggle('is-done', i < k); });
      if (k !== at) { at = k; if (window.__poStackGo) window.__poStackGo(ORD[k]); } }
    nums.forEach(function (n) { n.addEventListener('click', function () { var g = geo(), i = +n.dataset.rail, y = window.scrollY + (g.nat - g.top) + g.run * [0, 0.5, 1][i] + (i ? 4 : 0); if (window.lenis) window.lenis.scrollTo(y); else window.scrollTo({ top: y, behavior: 'smooth' }); }); });
    window.addEventListener('scroll', tick, { passive: true }); window.addEventListener('resize', function () { center(); tick(); });
    window.addEventListener('po-stack-mode', function () { at = -1; center(); tick(); });
    if (window.lenis && window.lenis.on) window.lenis.on('scroll', tick);
    center(); tick(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L15224 */

window.__poAgentInk = 'grey'; /* 2026-11-04: agents are drawn grey (the Orange / Grey switch is retired) */
window.__poAgentMotion = 'float'; /* 2026-11-05: agents float gently (picked over spin, pulse and orbit; the switch is retired) */

;
/* proto L15227 */

(function () { /* control plane row: products or the old steps (2026-11-03 comment); the pick is kept in this browser */
  function init() { window.__poPlaneMode = window.__poPlaneMode === 'zoom' ? 'zoom' : 'stack'; /* 2026-11-04: the Products view is retired; the Stack view is the only one */ var btns = document.querySelectorAll('[data-cp-mode]'); if (!btns.length) { if (window.__poPlaneRefresh) window.__poPlaneRefresh(); return; }
    function setMode(m, quiet) { window.__poPlaneMode = m; btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.cpMode === m)); }); try { localStorage.setItem('po-cp-mode3', m); } catch (x) {} if (!quiet && window.__poPlaneRefresh) window.__poPlaneRefresh(); }
    btns.forEach(function (b) { b.addEventListener('click', function () { var was = window.__poPlaneMode; setMode(b.dataset.cpMode); if ((b.dataset.cpMode === 'stack' || b.dataset.cpMode === 'stack2' || b.dataset.cpMode === 'stack3') && was === b.dataset.cpMode && window.__poPlaneRefresh) { window.__poPlaneMode = 'prod'; window.__poPlaneRefresh(); window.__poPlaneMode = was; window.__poPlaneRefresh(); } }); }); /* clicking Stack again replays it */
    var m0 = 'stack'; try { m0 = localStorage.getItem('po-cp-mode3') || 'stack'; } catch (x) {} setMode(m0 === 'prod' ? 'prod' : 'stack', true); } /* 2026-11-04: Stack is the default; Products kept as the other option (Steps, Stack (cube) and Stack (homepage) retired) */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L15235 */

(function () { /* section arranger (2026-11-03) */
  var KEY = 'po-order-pv1', /* v3 (2026-11-03): What we do under the hero, then In the path */ /* v2 (2026-11-03): What we do moved below the control plane; a fresh key so the new default shows */ DEFAULT = ['Hero', 'What we do', 'Agentic stack', 'Platform explorer', 'Products head', 'Products', 'Deployment head', 'Deployment'] /* platform-v1 page order */;
  var LABEL = { 'Platform explorer': 'Products', 'Platform at a glance': 'The platform (section 2)', 'Mid-page CTA': 'Mid-page CTA', 'Explore': 'Solutions / Explore' };
  function main() { return document.querySelector('main.page-main'); }
  function lift() { /* the stack leaves the explorer section for one of its own, so it can be ordered on its own */
    var st = document.querySelector('.po-explorer.is-sections > .po-stack'); if (!st) return;
    var ex = document.querySelector('section[data-handoff-name="Platform explorer"]'), sec = document.createElement('section');
    sec.className = 'main-section'; sec.setAttribute('data-handoff', 'custom'); sec.setAttribute('data-handoff-name', 'Agentic stack'); sec.setAttribute('data-handoff-why', 'The agentic stack, its own section since 2026-11-03 so the page order can change; built as the stack half of the Platform explorer.');
    var wrap = document.createElement('div'); wrap.className = 'po-explorer is-sections'; wrap.appendChild(st); sec.appendChild(wrap); ex.parentNode.insertBefore(sec, ex.nextSibling); }
  function secs() { return [].slice.call(main().querySelectorAll(':scope > section[data-handoff-name]')); }
  function order() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {} if (!o || !o.length) o = DEFAULT.slice(); DEFAULT.forEach(function (n, i) { if (o.indexOf(n) >= 0) return; var prev = i ? o.indexOf(DEFAULT[i - 1]) : -1; o.splice(prev + 1, 0, n); }); return o; }
  function apply(o) { var m = main(), by = {}; secs().forEach(function (s) { by[s.getAttribute('data-handoff-name')] = s; }); var first = secs()[0];
    o.forEach(function (n) { if (by[n]) m.insertBefore(by[n], null); }); var foot = m.querySelector(':scope > .cc-footer-section'); if (foot) m.appendChild(foot); window.dispatchEvent(new Event('resize')); window.dispatchEvent(new Event('po-stack-mode')); }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  var HKEY = 'po-hidden-v1'; function hidden() { try { return JSON.parse(localStorage.getItem(HKEY) || '[]') || []; } catch (e) { return []; } }
  function setHidden(n, h) { var l = hidden().filter(function (x) { return x !== n; }); if (h) l.push(n); try { localStorage.setItem(HKEY, JSON.stringify(l)); } catch (e) {} applyHidden(); render(); }
  function applyHidden() { var l = hidden(); secs().forEach(function (s) { var n = s.getAttribute('data-handoff-name'); s.classList.toggle('po-user-hidden', l.indexOf(n) >= 0); if (!s.querySelector(':scope > .po-hide') && n !== 'Hero' && n !== 'Closing CTA') { var b = document.createElement('button'); b.type = 'button'; b.className = 'po-hide'; b.setAttribute('data-hide', n); b.setAttribute('aria-label', 'Hide this section (put it back from Notes)'); b.title = 'Hide this section (put it back from Notes)'; b.textContent = '\u00d7'; s.appendChild(b); } }); window.dispatchEvent(new Event('resize')); }
  function render() { var list = document.querySelector('[data-arr-list]'); if (!list) return; var o = order().filter(function (n) { return document.querySelector('section[data-handoff-name="' + n + '"]'); });
    var hid = hidden(); list.innerHTML = o.map(function (n, i) { var el = document.querySelector('section[data-handoff-name="' + n + '"]'), isH = hid.indexOf(n) >= 0, off = !isH && el && getComputedStyle(el).display === 'none';
      return '<li class="po-arr_row' + (off ? ' is-off' : '') + (isH ? ' is-hidden' : '') + '"><span class="po-arr_name">' + (LABEL[n] || n) + '</span><button type="button" class="po-arr_btn" data-arr-hide="' + n + '" aria-label="' + (isH ? 'Show' : 'Hide') + '" title="' + (isH ? 'Show' : 'Hide') + '">' + (isH ? '&#9679;' : '&#9675;') + '</button><button type="button" class="po-arr_btn" data-arr-move="-1" data-arr-i="' + i + '" aria-label="Move up"' + (i === 0 ? ' disabled' : '') + '>&uarr;</button><button type="button" class="po-arr_btn" data-arr-move="1" data-arr-i="' + i + '" aria-label="Move down"' + (i === o.length - 1 ? ' disabled' : '') + '>&darr;</button></li>'; }).join(''); }
  function init() { lift(); apply(order()); applyHidden(); render();
    document.addEventListener('click', function (e) { var h = e.target.closest && e.target.closest('[data-hide]'); if (h) { setHidden(h.dataset.hide, true); return; } var t = e.target.closest && e.target.closest('[data-arr-hide]'); if (t) setHidden(t.dataset.arrHide, hidden().indexOf(t.dataset.arrHide) < 0); });
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-arr-move]'); if (b) { var o = order(), i = +b.dataset.arrI, j = i + (+b.dataset.arrMove); if (j < 0 || j >= o.length) return; var t = o[i]; o[i] = o[j]; o[j] = t; save(o); apply(o); render(); return; }
      if (e.target.closest && e.target.closest('[data-arr-reset]')) { try { localStorage.removeItem(KEY); localStorage.removeItem(HKEY); } catch (x) {} apply(order()); applyHidden(); render(); }
      var lv = e.target.closest && e.target.closest('[data-arr-ver]'); if (lv) { var vb = document.querySelector('[data-po-ver="' + lv.dataset.arrVer + '"]'); if (vb) vb.click(); }
      if (e.target.closest && e.target.closest('[data-po-ver], [data-arr-ver]')) setTimeout(function () { render(); var cur = document.documentElement.getAttribute('data-po-v'); document.querySelectorAll('[data-arr-ver]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.arrVer === cur)); }); }, 0); });
    document.querySelectorAll('[data-arr-ver]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.arrVer === document.documentElement.getAttribute('data-po-v'))); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L15265 */

(function () { /* In the path layout tabs (2026-11-03); the pick is kept in this browser; C mounts the stack engine on first show */
  function init() { var sec = document.querySelector('.po-ip'); if (!sec) return; var btns = sec.querySelectorAll('[data-ip]'), art = null;
    var rows = sec.querySelectorAll('[data-f3-rows] > li'), ri = -1; function mount() {} if (rows.length && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) setInterval(function () { if (sec.getAttribute('data-ip') !== 'c') return; ri = (ri + 1) % rows.length; rows.forEach(function (r, i) { r.classList.toggle('is-on', i === ri); }); }, 1500); /* the ledger walks its rows */
    function set(o) { sec.setAttribute('data-ip', o); btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.ip === o)); }); try { localStorage.setItem('po-ip-opt', o); } catch (e) {} if (o === 'c') setTimeout(mount, 60); window.dispatchEvent(new Event('resize')); }
    btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.ip); }); });
    set('a'); /* back on A columns (2026-11-03 comment); D pocket animation stays in code */ }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L15274 */

(function () { /* What we do: layout and headline switches (2026-11-03); kept in this browser */
  function init() { var sec = document.querySelector('.po-wd'); if (!sec) return;
    function set(attr, key, v, sel) { sec.setAttribute(attr, v); sec.querySelectorAll(sel).forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute(sel.slice(1, -1)) === v)); }); try { localStorage.setItem(key, v); } catch (e) {} window.dispatchEvent(new Event('resize')); }
    sec.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-wd]'); if (b) set('data-wd', 'po-wd-opt2', b.dataset.wd, '[data-wd]'); var h = e.target.closest && e.target.closest('[data-wd-head]'); if (h) set('data-wd-head', 'po-wd-head', h.dataset.wdHead, '[data-wd-head]'); });
    var o = 'b', h = '1'; try { o = localStorage.getItem('po-wd-opt2') || 'b'; h = localStorage.getItem('po-wd-head') || '1'; } catch (e) {}
    set('data-wd', 'po-wd-opt2', 'a', '[data-wd]'); set('data-wd-head', 'po-wd-head', '2', '[data-wd-head]'); /* fixed (2026-11-03 comment): Row of 4, headline 2; the switches are hidden */ }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L15283 */

(function () { /* Products and solutions layout tabs (2026-11-03); kept in this browser */
  function init() { var sec = document.querySelector('.po-ps-sec'); if (!sec) return; var btns = sec.querySelectorAll('[data-ps]');
    function set(o) { sec.setAttribute('data-ps', o); btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.ps === o)); }); try { localStorage.setItem('po-ps-opt', o); } catch (e) {} window.dispatchEvent(new Event('resize')); }
    btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.ps); }); });
    set('b'); /* fixed on Strip + grid (2026-11-03 comment); the switch is hidden */ }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L15291 */

(function () { /* Deployment layout tabs (2026-11-03); kept in this browser */
  function init() { var sec = document.querySelector('.po-dep'); if (!sec) return; var btns = sec.querySelectorAll('[data-dep]');
    function set(o) { sec.setAttribute('data-dep', o); btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.dep === o)); }); try { localStorage.setItem('po-dep-opt', o); } catch (e) {} window.dispatchEvent(new Event('resize')); }
    btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.dep); }); });
    set('a'); /* fixed on Three across (2026-11-03 comment); the switch is hidden */ }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L15299 */

(function () {
  /* prototype tab: ?top=ruled shows the ruled-grid hero + What we do instead of the current pair */
  var tabs = document.querySelectorAll('[data-top-tab]');
  function saved() { try { return sessionStorage.getItem('po-top'); } catch (e) { return null; } }
  function set(m, keepUrl) {
    document.documentElement.classList.toggle('is-top-ruled', m === 'ruled');
    tabs.forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-top-tab') === m)); });
    try { sessionStorage.setItem('po-top', m); } catch (e) {}
    if (!keepUrl) { try { var u = new URL(location.href); u.searchParams.set('top', m); history.replaceState(null, '', u); } catch (e) {} }
    if (window.ScrollTrigger) { setTimeout(function () { window.ScrollTrigger.refresh(); }, 50); }
  }
  var q = null; try { q = new URLSearchParams(location.search).get('top'); } catch (e) {}
  set('ruled', true); /* fixed on the ruled top sections; the switch is hidden (2026-11-04) */
  tabs.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-top-tab')); }); });
})();

;
/* proto L16308 */
/* assets/product-overview/product-icons.js?v=110924113c */
/* Product icons (32px line set, stroke 1.4). Same data as icons/*.svg. Draco, Aquila and Helix are the v44 "Constellation" marks (Desktop/Draco/Alterion Product Icons.html, style s4): straight lines, mitred joins, square stars (q: [x, y, size]). Used by the canvas labels and the card. */
window.PRODUCT_ICONS = {"platform": {"s": ["M16 6L27 11.5L16 17L5 11.5Z", "M5 16.5L16 22L27 16.5", "M5 21.5L16 27L27 21.5"], "f": [], "rot": 0}, "draco": {"s": ["M9.97 3.33 L19.59 8.63 L22.6 14.73 L13.15 14.99 L9 19.13 L9.24 26.23 L16.57 28.67 L23 24.19"], "f": [], "q": [[8.57, 1.93, 2.8], [18.19, 7.23, 2.8], [21.2, 13.33, 2.8], [11.75, 13.59, 2.8], [7.6, 17.73, 2.8], [7.84, 24.83, 2.8], [15.17, 27.27, 2.8], [21.6, 22.79, 2.8]], "rot": 0, "sharp": true}, "aquila": {"s": ["M13.8 12.47 L3.33 5.89 L5.57 12.32 L12.93 17.08 L14.59 21.56 L13 23.93 L16.11 26.11 L19.07 23.93 L17.55 21.56 L19.21 17.08 L26.43 12.32 L28.67 6.04 L18.56 12.47"], "f": [], "q": [[12.4, 11.07, 2.8], [1.93, 4.49, 2.8], [4.17, 10.92, 2.8], [11.53, 15.68, 2.8], [11.6, 22.53, 2.8], [14.71, 24.71, 2.8], [17.67, 22.53, 2.8], [17.81, 15.68, 2.8], [25.03, 10.92, 2.8], [27.27, 4.64, 2.8], [17.16, 11.07, 2.8]], "rot": 0, "sharp": true}, "orion": {"s": ["M9 6L13 15", "M23 8L19 18", "M13 15L19 18", "M13 15L10 26", "M19 18L23 25"], "f": [[9, 6], [23, 8], [13, 15], [16, 16.5], [19, 18], [10, 26], [23, 25]], "rot": 0}, "andromeda": {"s": ["M4 16a12 6 0 1 0 24 0a12 6 0 1 0 -24 0", "M10 16a6 3 0 1 0 12 0a6 3 0 1 0 -12 0"], "f": [[16, 16]], "rot": -25}, "helix": {"s": ["M22.19 3.33 L9.99 7.65 L15.81 18.35", "M15.81 12.53 L24.35 19.19 L19.84 24.07 L7.65 28.67"], "f": [], "q": [[20.79, 1.93, 2.8], [8.59, 6.25, 2.8], [14.41, 16.95, 2.8], [14.41, 11.13, 2.8], [22.95, 17.79, 2.8], [18.44, 22.67, 2.8], [6.25, 27.27, 2.8]], "rot": 0, "sharp": true}};

;
/* proto L16311 */
/* assets/product-overview/volume-icons.js?v=110924113c */
/* The Volume product marks (pages/assets/product-icons/svg, on black), 2026-10-27. Only Helix, Draco and Aquila have a mark;
   the platform, Orion and Andromeda get no icon. The build (tools/apply_product_icons.py) does the same swap on snapshots;
   this file makes the source page match. Regenerate from the SVGs if the marks change. */
(function(){ var P=window.PRODUCT_ICONS; if(!P) return; var SVG={"helix": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-93.9 -93.9 187.9 187.9\" width=\"100%\" height=\"100%\" class=\"po-mark\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"#D24A2F\" stroke-width=\"4.110\" stroke-linejoin=\"round\"><path d=\"M-9.13,-2.06 L74.39,36.30 L39.40,-29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"/><path d=\"M-74.39,47.03 L-9.13,-2.06 L-50.43,-23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"/><path d=\"M-9.13,-2.06 L39.40,-29.64 L-9.13,-85.39 L-50.43,-23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"/><path d=\"M-74.39,47.03 L9.13,85.39 L74.39,36.30 L-9.13,-2.06Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"/><path d=\"M74.39,-47.03 L-9.13,-85.39 L39.40,-29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"/><path d=\"M-9.13,-85.39 L-74.39,-36.30 L-50.43,-23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"/><path d=\"M74.39,36.30 L50.43,23.16 L74.39,-47.03 L39.40,-29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.11\" stroke=\"none\"/><path d=\"M-74.39,47.03 L-50.43,-23.16 L-74.39,-36.30 L-39.40,29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"/><path d=\"M74.39,36.30 L9.13,85.39 L50.43,23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.09\" stroke=\"none\"/><path d=\"M9.13,85.39 L-74.39,47.03 L-39.40,29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.14\" stroke=\"none\"/><path d=\"M-9.13,-85.39 L74.39,-47.03 L9.13,2.06 L-74.39,-36.30Z\" fill=\"#D24A2F\" fill-opacity=\"0.27\" stroke=\"none\"/><path d=\"M9.13,85.39 L-39.40,29.64 L9.13,2.06 L50.43,23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.20\" stroke=\"none\"/><path d=\"M9.13,2.06 L74.39,-47.03 L50.43,23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.18\" stroke=\"none\"/><path d=\"M-74.39,-36.30 L9.13,2.06 L-39.40,29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.23\" stroke=\"none\"/><path d=\"M-9.13,-2.06 L74.39,36.30\"/><path d=\"M-9.13,-85.39 L74.39,-47.03\"/><path d=\"M-9.13,-2.06 L39.40,-29.64\"/><path d=\"M39.40,-29.64 L74.39,-47.03\"/><path d=\"M-9.13,-85.39 L39.40,-29.64\"/><path d=\"M39.40,-29.64 L74.39,36.30\"/><path d=\"M74.39,36.30 L9.13,85.39\"/><path d=\"M74.39,-47.03 L50.43,23.16\"/><path d=\"M50.43,23.16 L9.13,85.39\"/><path d=\"M9.13,85.39 L-74.39,47.03\"/><path d=\"M9.13,85.39 L-39.40,29.64\"/><path d=\"M-39.40,29.64 L-74.39,-36.30\"/><path d=\"M-74.39,47.03 L-9.13,-2.06\"/><path d=\"M-74.39,-36.30 L-9.13,-85.39\"/><path d=\"M-74.39,47.03 L-50.43,-23.16\"/><path d=\"M-50.43,-23.16 L-9.13,-85.39\"/><path d=\"M-74.39,-36.30 L-50.43,-23.16\"/><path d=\"M-50.43,-23.16 L-9.13,-2.06\"/></g></svg>", "draco": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-77.2 -75.6 154.4 154.4\" width=\"100%\" height=\"100%\" class=\"po-mark\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"#D24A2F\" stroke-width=\"3.377\" stroke-linejoin=\"round\"><path fill=\"#050505\" d=\"M-8.62,-16.98 L70.18,19.21 L8.62,65.52 L-70.18,29.34Z\"/><path d=\"M-8.62,-16.98 L70.18,19.21 L8.62,65.52 L-70.18,29.34Z\" fill=\"#D24A2F\" fill-opacity=\"0.10\" stroke=\"none\"/><path d=\"M-8.62,-16.98 L70.18,19.21 L8.62,65.52 L-70.18,29.34Z\" fill=\"none\"/><path d=\"M-8.62,-16.98 L70.18,19.21 L8.62,65.52 L-70.18,29.34 L-8.62,-16.98\"/><path d=\"M30.78,1.11 L-30.78,47.43\"/><path d=\"M-39.40,6.18 L39.40,42.36\"/><path fill=\"#050505\" d=\"M70.18,-5.07 L8.62,41.25 L8.62,20.22 L70.18,-26.10Z\"/><path d=\"M70.18,-5.07 L8.62,41.25 L8.62,20.22 L70.18,-26.10Z\" fill=\"#D24A2F\" fill-opacity=\"0.09\" stroke=\"none\"/><path d=\"M70.18,-5.07 L8.62,41.25 L8.62,20.22 L70.18,-26.10Z\" fill=\"none\"/><path fill=\"#050505\" d=\"M8.62,41.25 L-70.18,5.07 L-70.18,-15.97 L8.62,20.22Z\"/><path d=\"M8.62,41.25 L-70.18,5.07 L-70.18,-15.97 L8.62,20.22Z\" fill=\"#D24A2F\" fill-opacity=\"0.18\" stroke=\"none\"/><path d=\"M8.62,41.25 L-70.18,5.07 L-70.18,-15.97 L8.62,20.22Z\" fill=\"none\"/><path fill=\"#050505\" d=\"M-8.62,-62.29 L70.18,-26.10 L8.62,20.22 L-70.18,-15.97Z\"/><path d=\"M-8.62,-62.29 L70.18,-26.10 L8.62,20.22 L-70.18,-15.97Z\" fill=\"#D24A2F\" fill-opacity=\"0.30\" stroke=\"none\"/><path d=\"M-8.62,-62.29 L70.18,-26.10 L8.62,20.22 L-70.18,-15.97Z\" fill=\"none\"/><path d=\"M30.78,-44.19 L-30.78,2.12\"/><path d=\"M-39.40,-39.13 L39.40,-2.94\"/></g></svg>", "aquila": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-25.7 -32.3 51.4 51.4\" width=\"100%\" height=\"100%\" class=\"po-mark\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"#D24A2F\" stroke-width=\"1.124\" stroke-linejoin=\"round\"><path fill=\"#050505\" d=\"M0.00,10.55 L-23.38,-5.27 L23.38,-5.27Z\"/><path d=\"M0.00,10.55 L-23.38,-5.27 L23.38,-5.27Z\" fill=\"#D24A2F\" fill-opacity=\"0.060\" stroke=\"none\"/><path fill=\"#050505\" d=\"M-23.38,-5.27 L23.38,-5.27 L23.38,-23.68 L-23.38,-23.68Z\"/><path d=\"M-23.38,-5.27 L23.38,-5.27 L23.38,-23.68 L-23.38,-23.68Z\" fill=\"#D24A2F\" fill-opacity=\"0.200\" stroke=\"none\"/><path d=\"M23.38,-5.27 L23.38,-23.68 M23.38,-23.68 L-23.38,-23.68 M-23.38,-23.68 L-23.38,-5.27\" fill=\"none\"/><path fill=\"#050505\" d=\"M0.00,-22.09 L-12.99,-2.93 L12.99,-2.93Z\"/><path d=\"M0.00,-22.09 L-12.99,-2.93 L12.99,-2.93Z\" fill=\"#D24A2F\" fill-opacity=\"0.185\" stroke=\"none\"/><path d=\"M0.00,-22.09 L-12.99,-2.93 L12.99,-2.93Z\" fill=\"none\"/><path fill=\"#050505\" d=\"M0.00,-22.09 L0.00,5.86 L-12.99,-2.93Z\"/><path d=\"M0.00,-22.09 L0.00,5.86 L-12.99,-2.93Z\" fill=\"#D24A2F\" fill-opacity=\"0.336\" stroke=\"none\"/><path d=\"M0.00,-22.09 L0.00,5.86 L-12.99,-2.93Z\" fill=\"none\"/><path fill=\"#050505\" d=\"M0.00,-22.09 L12.99,-2.93 L0.00,5.86Z\"/><path d=\"M0.00,-22.09 L12.99,-2.93 L0.00,5.86Z\" fill=\"#D24A2F\" fill-opacity=\"0.560\" stroke=\"none\"/><path d=\"M0.00,-22.09 L12.99,-2.93 L0.00,5.86Z\" fill=\"none\"/><path d=\"M0.00,10.55 L-23.38,-5.27 L-23.38,-23.68 L0.00,-7.86Z\" fill=\"#D24A2F\" fill-opacity=\"0.150\" stroke=\"none\"/><path d=\"M0.00,10.55 L-23.38,-5.27 L-23.38,-23.68 L0.00,-7.86Z\" fill=\"none\"/><path d=\"M23.38,-5.27 L0.00,10.55 L0.00,-7.86 L23.38,-23.68Z\" fill=\"#D24A2F\" fill-opacity=\"0.150\" stroke=\"none\"/><path d=\"M23.38,-5.27 L0.00,10.55 L0.00,-7.86 L23.38,-23.68Z\" fill=\"none\"/></g></svg>"}, SRC={"helix": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii05My45IC05My45IDE4Ny45IDE4Ny45IiB3aWR0aD0iNjQiIGhlaWdodD0iNjQiPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0QyNEEyRiIgc3Ryb2tlLXdpZHRoPSI0LjExMCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTS05LjEzLC0yLjA2IEw3NC4zOSwzNi4zMCBMMzkuNDAsLTI5LjY0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjAzIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTc0LjM5LDQ3LjAzIEwtOS4xMywtMi4wNiBMLTUwLjQzLC0yMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS05LjEzLC0yLjA2IEwzOS40MCwtMjkuNjQgTC05LjEzLC04NS4zOSBMLTUwLjQzLC0yMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS03NC4zOSw0Ny4wMyBMOS4xMyw4NS4zOSBMNzQuMzksMzYuMzAgTC05LjEzLC0yLjA2WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjAzIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNNzQuMzksLTQ3LjAzIEwtOS4xMywtODUuMzkgTDM5LjQwLC0yOS42NFoiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS05LjEzLC04NS4zOSBMLTc0LjM5LC0zNi4zMCBMLTUwLjQzLC0yMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTc0LjM5LDM2LjMwIEw1MC40MywyMy4xNiBMNzQuMzksLTQ3LjAzIEwzOS40MCwtMjkuNjRaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMTEiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik0tNzQuMzksNDcuMDMgTC01MC40MywtMjMuMTYgTC03NC4zOSwtMzYuMzAgTC0zOS40MCwyOS42NFoiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTc0LjM5LDM2LjMwIEw5LjEzLDg1LjM5IEw1MC40MywyMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wOSIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTkuMTMsODUuMzkgTC03NC4zOSw0Ny4wMyBMLTM5LjQwLDI5LjY0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjE0IiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTkuMTMsLTg1LjM5IEw3NC4zOSwtNDcuMDMgTDkuMTMsMi4wNiBMLTc0LjM5LC0zNi4zMFoiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4yNyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTkuMTMsODUuMzkgTC0zOS40MCwyOS42NCBMOS4xMywyLjA2IEw1MC40MywyMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4yMCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTkuMTMsMi4wNiBMNzQuMzksLTQ3LjAzIEw1MC40MywyMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4xOCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS03NC4zOSwtMzYuMzAgTDkuMTMsMi4wNiBMLTM5LjQwLDI5LjY0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjIzIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTkuMTMsLTIuMDYgTDc0LjM5LDM2LjMwIi8+PHBhdGggZD0iTS05LjEzLC04NS4zOSBMNzQuMzksLTQ3LjAzIi8+PHBhdGggZD0iTS05LjEzLC0yLjA2IEwzOS40MCwtMjkuNjQiLz48cGF0aCBkPSJNMzkuNDAsLTI5LjY0IEw3NC4zOSwtNDcuMDMiLz48cGF0aCBkPSJNLTkuMTMsLTg1LjM5IEwzOS40MCwtMjkuNjQiLz48cGF0aCBkPSJNMzkuNDAsLTI5LjY0IEw3NC4zOSwzNi4zMCIvPjxwYXRoIGQ9Ik03NC4zOSwzNi4zMCBMOS4xMyw4NS4zOSIvPjxwYXRoIGQ9Ik03NC4zOSwtNDcuMDMgTDUwLjQzLDIzLjE2Ii8+PHBhdGggZD0iTTUwLjQzLDIzLjE2IEw5LjEzLDg1LjM5Ii8+PHBhdGggZD0iTTkuMTMsODUuMzkgTC03NC4zOSw0Ny4wMyIvPjxwYXRoIGQ9Ik05LjEzLDg1LjM5IEwtMzkuNDAsMjkuNjQiLz48cGF0aCBkPSJNLTM5LjQwLDI5LjY0IEwtNzQuMzksLTM2LjMwIi8+PHBhdGggZD0iTS03NC4zOSw0Ny4wMyBMLTkuMTMsLTIuMDYiLz48cGF0aCBkPSJNLTc0LjM5LC0zNi4zMCBMLTkuMTMsLTg1LjM5Ii8+PHBhdGggZD0iTS03NC4zOSw0Ny4wMyBMLTUwLjQzLC0yMy4xNiIvPjxwYXRoIGQ9Ik0tNTAuNDMsLTIzLjE2IEwtOS4xMywtODUuMzkiLz48cGF0aCBkPSJNLTc0LjM5LC0zNi4zMCBMLTUwLjQzLC0yMy4xNiIvPjxwYXRoIGQ9Ik0tNTAuNDMsLTIzLjE2IEwtOS4xMywtMi4wNiIvPjwvZz48L3N2Zz4=", "draco": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii03Ny4yIC03NS42IDE1NC40IDE1NC40IiB3aWR0aD0iNjQiIGhlaWdodD0iNjQiPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0QyNEEyRiIgc3Ryb2tlLXdpZHRoPSIzLjM3NyIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTS04LjYyLC0xNi45OCBMNzAuMTgsMTkuMjEgTDguNjIsNjUuNTIgTC03MC4xOCwyOS4zNFoiLz48cGF0aCBkPSJNLTguNjIsLTE2Ljk4IEw3MC4xOCwxOS4yMSBMOC42Miw2NS41MiBMLTcwLjE4LDI5LjM0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjEwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTguNjIsLTE2Ljk4IEw3MC4xOCwxOS4yMSBMOC42Miw2NS41MiBMLTcwLjE4LDI5LjM0WiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0tOC42MiwtMTYuOTggTDcwLjE4LDE5LjIxIEw4LjYyLDY1LjUyIEwtNzAuMTgsMjkuMzQgTC04LjYyLC0xNi45OCIvPjxwYXRoIGQ9Ik0zMC43OCwxLjExIEwtMzAuNzgsNDcuNDMiLz48cGF0aCBkPSJNLTM5LjQwLDYuMTggTDM5LjQwLDQyLjM2Ii8+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTTcwLjE4LC01LjA3IEw4LjYyLDQxLjI1IEw4LjYyLDIwLjIyIEw3MC4xOCwtMjYuMTBaIi8+PHBhdGggZD0iTTcwLjE4LC01LjA3IEw4LjYyLDQxLjI1IEw4LjYyLDIwLjIyIEw3MC4xOCwtMjYuMTBaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMDkiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik03MC4xOCwtNS4wNyBMOC42Miw0MS4yNSBMOC42MiwyMC4yMiBMNzAuMTgsLTI2LjEwWiIgZmlsbD0ibm9uZSIvPjxwYXRoIGZpbGw9IiMwNTA1MDUiIGQ9Ik04LjYyLDQxLjI1IEwtNzAuMTgsNS4wNyBMLTcwLjE4LC0xNS45NyBMOC42MiwyMC4yMloiLz48cGF0aCBkPSJNOC42Miw0MS4yNSBMLTcwLjE4LDUuMDcgTC03MC4xOCwtMTUuOTcgTDguNjIsMjAuMjJaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMTgiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik04LjYyLDQxLjI1IEwtNzAuMTgsNS4wNyBMLTcwLjE4LC0xNS45NyBMOC42MiwyMC4yMloiIGZpbGw9Im5vbmUiLz48cGF0aCBmaWxsPSIjMDUwNTA1IiBkPSJNLTguNjIsLTYyLjI5IEw3MC4xOCwtMjYuMTAgTDguNjIsMjAuMjIgTC03MC4xOCwtMTUuOTdaIi8+PHBhdGggZD0iTS04LjYyLC02Mi4yOSBMNzAuMTgsLTI2LjEwIEw4LjYyLDIwLjIyIEwtNzAuMTgsLTE1Ljk3WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjMwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTguNjIsLTYyLjI5IEw3MC4xOCwtMjYuMTAgTDguNjIsMjAuMjIgTC03MC4xOCwtMTUuOTdaIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTMwLjc4LC00NC4xOSBMLTMwLjc4LDIuMTIiLz48cGF0aCBkPSJNLTM5LjQwLC0zOS4xMyBMMzkuNDAsLTIuOTQiLz48L2c+PC9zdmc+", "aquila": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yNS43IC0zMi4zIDUxLjQgNTEuNCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNEMjRBMkYiIHN0cm9rZS13aWR0aD0iMS4xMjQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGZpbGw9IiMwNTA1MDUiIGQ9Ik0wLjAwLDEwLjU1IEwtMjMuMzgsLTUuMjcgTDIzLjM4LC01LjI3WiIvPjxwYXRoIGQ9Ik0wLjAwLDEwLjU1IEwtMjMuMzgsLTUuMjcgTDIzLjM4LC01LjI3WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjA2MCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTS0yMy4zOCwtNS4yNyBMMjMuMzgsLTUuMjcgTDIzLjM4LC0yMy42OCBMLTIzLjM4LC0yMy42OFoiLz48cGF0aCBkPSJNLTIzLjM4LC01LjI3IEwyMy4zOCwtNS4yNyBMMjMuMzgsLTIzLjY4IEwtMjMuMzgsLTIzLjY4WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjIwMCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTIzLjM4LC01LjI3IEwyMy4zOCwtMjMuNjggTTIzLjM4LC0yMy42OCBMLTIzLjM4LC0yMy42OCBNLTIzLjM4LC0yMy42OCBMLTIzLjM4LC01LjI3IiBmaWxsPSJub25lIi8+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTTAuMDAsLTIyLjA5IEwtMTIuOTksLTIuOTMgTDEyLjk5LC0yLjkzWiIvPjxwYXRoIGQ9Ik0wLjAwLC0yMi4wOSBMLTEyLjk5LC0yLjkzIEwxMi45OSwtMi45M1oiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4xODUiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik0wLjAwLC0yMi4wOSBMLTEyLjk5LC0yLjkzIEwxMi45OSwtMi45M1oiIGZpbGw9Im5vbmUiLz48cGF0aCBmaWxsPSIjMDUwNTA1IiBkPSJNMC4wMCwtMjIuMDkgTDAuMDAsNS44NiBMLTEyLjk5LC0yLjkzWiIvPjxwYXRoIGQ9Ik0wLjAwLC0yMi4wOSBMMC4wMCw1Ljg2IEwtMTIuOTksLTIuOTNaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMzM2IiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNMC4wMCwtMjIuMDkgTDAuMDAsNS44NiBMLTEyLjk5LC0yLjkzWiIgZmlsbD0ibm9uZSIvPjxwYXRoIGZpbGw9IiMwNTA1MDUiIGQ9Ik0wLjAwLC0yMi4wOSBMMTIuOTksLTIuOTMgTDAuMDAsNS44NloiLz48cGF0aCBkPSJNMC4wMCwtMjIuMDkgTDEyLjk5LC0yLjkzIEwwLjAwLDUuODZaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuNTYwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNMC4wMCwtMjIuMDkgTDEyLjk5LC0yLjkzIEwwLjAwLDUuODZaIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAuMDAsMTAuNTUgTC0yMy4zOCwtNS4yNyBMLTIzLjM4LC0yMy42OCBMMC4wMCwtNy44NloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4xNTAiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik0wLjAwLDEwLjU1IEwtMjMuMzgsLTUuMjcgTC0yMy4zOCwtMjMuNjggTDAuMDAsLTcuODZaIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTIzLjM4LC01LjI3IEwwLjAwLDEwLjU1IEwwLjAwLC03Ljg2IEwyMy4zOCwtMjMuNjhaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMTUwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNMjMuMzgsLTUuMjcgTDAuMDAsMTAuNTUgTDAuMDAsLTcuODYgTDIzLjM4LC0yMy42OFoiIGZpbGw9Im5vbmUiLz48L2c+PC9zdmc+"};
  Object.keys(P).forEach(function(k){ if(!SVG[k]){ delete P[k]; return; } var im=new Image(); im.src=SRC[k]; P[k]={s:[],f:[],q:[],img:im,svg:SVG[k]}; }); })();

;
/* proto L16318 */
/* assets/product-overview/platform-explorer.js?v=110924113c */
/* Platform explorer: the interactive product-overview illustration.
   Option A: four product layers floating inside the Helix cage.
   Option B: four upright product slices on a plinth inside the Helix cage.
   States: 'platform' (every layer lit), one product (that layer lit and lifted, the rest grey),
   'helix' (the cage lit, the layers grey). Lit = Aquila's active-tile treatment; cage = Helix
   cageNodes() topology with octahedron nodes, struts trimmed at the nodes and cut wherever a
   solid sits between them and the viewer.
   Usage: PlatformExplorer.mount(rootEl, {option:'a'|'b', onSelect(id)}) → {select(id), setOption(o)} */
(function () {
  var C = {
    slab: '#111111', edge: '#6E6B66', base: '#080808', baseEdge: '#535855',
    litTop: '#5A2219', litSideX: '#45180F', litSideY: '#36130C', litEdge: '#D24A2F',
    lat: '#D24A2F', dot: '#D24A2F', label: '#EDEDEA', labelLit: '#FFFFFF',
    cage: '#3A3D3A', cageNode: '#3A3D3A', /* Helix desktop slab-edge grey (GREYD) */ cageLit: '#D24A2F', lead: '#8E8B86'
  };
  var PRODUCTS = ['aquila', 'orion', 'andromeda', 'draco'];
  /* Aquila unfold (stacked plates -> Code / Browser / Gateway tiles): built and kept, switched off for now.
     Full working version also saved as platform-explorer.aquila-unfold.js. */
  var AQUILA_UNFOLD = false;
  var CUBE_LATTICE = false; // cube faces plain for now
  var UPCOMING = ['orion', 'andromeda'];
  var HOVER_TAGS = ['draco', 'aquila', 'helix']; // their tag and callout line turn orange on hover // greyed out in the platform view
  var SHOW_LEADER = false; // leader line from the selected layer to the card: removed for now
  /* Alt B tag lines (from the live product taglines; Orion and Andromeda copy still to come) */
  var TAG_DESC = { draco: 'Discover, govern, secure agents', aquila: 'Governs AI on every device', orion: 'Details coming soon', andromeda: 'Details coming soon', helix: 'Learns your environment' };
  var NAMES = { aquila: 'AQUILA', orion: 'ORION', andromeda: 'ANDROMEDA', draco: 'DRACO' };

  /* ---------- vector + colour helpers ---------- */
  function add(a, b, k) { k = k == null ? 1 : k; return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function nrm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function mean(ps) { var s = [0, 0, 0]; ps.forEach(function (p) { s = add(s, p, 1 / ps.length); }); return s; }
  function hex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function mix(a, b, t) { var A = hex(a), B = hex(b); return '#' + [0, 1, 2].map(function (i) { return ('0' + Math.round(A[i] + (B[i] - A[i]) * t).toString(16)).slice(-2); }).join(''); }
  function eoc(u) { u = Math.max(0, Math.min(1, u)); return 1 - Math.pow(1 - u, 3); }

  /* ---------- solids ---------- */
  function box(x0, y0, x1, y1, z0, z1, id, extra) {
    var fp = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], faces = [];
    faces.push({ pts: fp.map(function (p) { return [p[0], p[1], z1]; }), n: [0, 0, 1], top: true,
      fr: { o: [x0, y0, z1], eu: [1, 0, 0], ev: [0, 1, 0], U: x1 - x0, V: y1 - y0 } });
    faces.push({ pts: fp.map(function (p) { return [p[0], p[1], z0]; }).reverse(), n: [0, 0, -1], fr: { o: [x0, y0, z0], eu: [1, 0, 0], ev: [0, 1, 0], U: x1 - x0, V: y1 - y0 } });
    fp.forEach(function (a, i) {
      var b = fp[(i + 1) % 4], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
      faces.push({ pts: [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], n: [dy / l, -dx / l, 0],
        fr: { o: [a[0], a[1], z0], eu: [dx / l, dy / l, 0], ev: [0, 0, 1], U: l, V: z1 - z0 } });
    });
    var planes = [[[0, 0, 1], z1], [[0, 0, -1], -z0], [[1, 0, 0], x1], [[-1, 0, 0], -x0], [[0, 1, 0], y1], [[0, -1, 0], -y0]];
    var s = { id: id, faces: faces, planes: planes, c: mean(faces[0].pts.concat(faces[1].pts)), z1: z1, bb: [x0, y0, x1, y1, z0, z1] };
    for (var k in extra) s[k] = extra[k];
    return s;
  }
  function cage(S, o, zb, zt, m) {
    var N = {};
    [[-o, -o], [S + o, -o], [S + o, S + o], [-o, S + o]].forEach(function (p, i) { N['b' + i] = [p[0], p[1], zb]; N['t' + i] = [p[0], p[1], zt]; });
    [[S / 2, -o - m], [S + o + m, S / 2], [S / 2, S + o + m], [-o - m, S / 2]].forEach(function (p, i) { N['m' + i] = [p[0], p[1], (zb + zt) / 2]; });
    var E = [];
    for (var i = 0; i < 4; i++) { var j = (i + 1) % 4; E.push(['b' + i, 'b' + j], ['t' + i, 't' + j], ['b' + i, 'm' + i], ['m' + i, 't' + j], ['t' + i, 'm' + i], ['m' + i, 'b' + j]); }
    return { N: N, E: E };
  }

  /* lift: per-product 0..1 (selected layer rises) */
  var OPTIONS = {
    a: { yaw: 38, pitch: 36, anchorNode: 'm1', backDotted: false, openFront: false, drop: ['t2'], spine: false, floor: -4, pin: ['t0', 'b0'], // top and bottom back corners hold still // top front corner removed with its 4 struts: opens the cage toward the viewer
       // back half of the cage dotted, like the hidden edges of the wire cube in sketch #18
      build: function (lift) {
        var w = 34, g = 8, a = 50 - g / 2 - w, b = 50 + g / 2, S = [];
        [[a, a, 58], [b, a, 42], [a, b, 26], [b, b, 10]].forEach(function (p, i) {
          var id = ['draco', 'aquila', 'orion', 'andromeda'][i], z = p[2] + 6 * lift[id]; // Draco is the top layer
          S.push(box(p[0], p[1], p[0] + w, p[1] + w, z, z + 12, id, { product: true }));
        });
        return { S: S, C: cage(100, 3, -7, 96, 11) };
      } },
    slices: { yaw: 36, pitch: 34, anchorNode: 'm1', slice: true, // retired: the upright product slices (former Option B), kept for reference
      build: function (lift) {
        var S = [box(0, 0, 100, 100, 0, 12, 'base', { base: true })], t = 9, g = 15, x0 = 50 - (4 * t + 3 * g) / 2;
        PRODUCTS.forEach(function (id, i) {
          var x = x0 + i * (t + g), z = 12 + 9 * lift[id];
          S.push(box(x, 12, x + t, 88, z, z + 70, id, { product: true, slice: true }));
        });
        return { S: S, C: cage(100, 3, -7, 112, 11) };
      } }
  };

  /* Option B: Option A with Aquila unfolding into its Code / Browser / Gateway tiles when selected */
  OPTIONS.b = {}; for (var ok in OPTIONS.a) OPTIONS.b[ok] = OPTIONS.a[ok]; OPTIONS.b.unfold = true; OPTIONS.b.centre = true; OPTIONS.b.helixTag = true;
  /* Alt B: Option B plus a fixed tag (icon, name, four-word line) on every layer */
  OPTIONS.c = {}; for (var oc in OPTIONS.b) OPTIONS.c[oc] = OPTIONS.b[oc]; OPTIONS.c.tags = true; OPTIONS.b.iconOnly = false; /* back to the three tiles unfolding (user preferred it over the icon) */ OPTIONS.b.tags = true;
  /* Option B2: Option B with the headline moved below the animation (page layout only) */
  /* Option D: Option B with the products as solid cubes stacked 1-2-1 (Draco top, Aquila / Orion middle, Andromeda bottom) */
  OPTIONS.d = {}; for (var od in OPTIONS.b) OPTIONS.d[od] = OPTIONS.b[od];
  OPTIONS.d.solid = true; OPTIONS.d.yaw = 38; OPTIONS.d.pitch = 30;
  OPTIONS.d.build = function (lift) {
    var w = 27, g = 3, s = w + g, yw = OPTIONS.d.yaw * Math.PI / 180, Rx = Math.cos(yw), Ry = -Math.sin(yw), off = (w + g) / 2, S = [];
    [['andromeda', 0, 0], ['aquila', -off, s], ['orion', off, s], ['draco', 0, 2 * s]].forEach(function (c) {
      var cx = 50 + Rx * c[1], cy = 50 + Ry * c[1], z = c[2] + 4 * lift[c[0]];
      S.push(box(cx - w / 2, cy - w / 2, cx + w / 2, cy + w / 2, z, z + w, c[0], { product: true, solid: true }));
    });
    return { S: S, C: cage(100, 3, -7, 3 * s + 6, 11) };
  };
  /* Cube treatments (review): Option A's layout and cage, each product a cube instead of stacked plates.
     cube: 'glass' (see-through bright faces) | 'wire' (edges + lattice only) | 'solid' (opaque bright faces) */
  ['glass', 'wire', 'solid', 'orange', 'case'].forEach(function (mode) {
    var o = {}; for (var k in OPTIONS.b) o[k] = OPTIONS.b[k];
    o.cubeMode = mode;
    o.build = function (lift) {
      var w = 30, g = 8, a = 50 - g / 2 - w, b = 50 + g / 2, S = [];
      [[a, a, 56], [b, a, 38], [a, b, 20], [b, b, 2]].forEach(function (p, i) {
        var id = ['draco', 'aquila', 'orion', 'andromeda'][i], z = p[2] + 6 * lift[id];
        S.push(box(p[0], p[1], p[0] + w, p[1] + w, z, z + w, id, { product: true, cube: mode, see: mode !== 'solid' }));
      });
      return { S: S, C: cage(100, 3, -7, 96, 11) };
    };
    OPTIONS['cube_' + mode] = o;
  });
  /* Columns: Option A's product plates, each standing on a solid dark column from the floor */
  /* glass-case iterations: 6b = empty cases for products not launched yet */
  OPTIONS.case_b = {}; for (var ocb in OPTIONS.cube_case) OPTIONS.case_b[ocb] = OPTIONS.cube_case[ocb]; OPTIONS.case_b.emptyUpcoming = true;
  /* 6c: the user's arrangement (cube arranger): a diagonal stair of smaller cases, Draco top-back, Orion left and
     Aquila right one step down, Andromeda front-bottom; three plates per case */
  OPTIONS.case_c = {}; for (var occ in OPTIONS.cube_case) OPTIONS.case_c[occ] = OPTIONS.cube_case[occ];
  OPTIONS.case_c.plates = 3; OPTIONS.case_c.caseInset = 3; OPTIONS.case_c.yaw = 45; OPTIONS.case_c.pitch = 35.26; /* true isometric, like the arranger */
  OPTIONS.case_c.build = function (lift) {
    var w = 22, g = 1, st = w + g, h = this.caseH || w, sz = h + g, o = 50 - st, z0 = this.caseH ? 20 : 12, S = []; /* caseH: shorter cases that three plates fill */
    // [id, x cell, y cell, level]: y-high reads screen-left at this camera, x-high reads screen-right
    [['draco', 0, 0, 2], ['orion', 0, 1, 1], ['aquila', 1, 0, 1], ['andromeda', 1, 1, 0]].forEach(function (c) {
      var x = o + c[1] * st, y = o + c[2] * st, z = z0 + c[3] * sz + 4 * lift[c[0]];
      S.push(box(x, y, x + w, y + w, z, z + h, c[0], { product: true, cube: 'case', see: true }));
    });
    return { S: S, C: cage(100, 3, -7, 96, 11) };
  };
  OPTIONS.case_d = {}; for (var ocd in OPTIONS.case_c) OPTIONS.case_d[ocd] = OPTIONS.case_c[ocd]; OPTIONS.case_d.caseH = 13;
  /* 6e: the v5 glass case (full-size cubes, 5 plates, same treatment) in the user's arrangement:
     Draco top, Orion left, Aquila right, Andromeda bottom; true isometric so left/right read symmetric */
  OPTIONS.case_e = {}; for (var oce in OPTIONS.cube_case) OPTIONS.case_e[oce] = OPTIONS.cube_case[oce];
  OPTIONS.case_e.yaw = 45; OPTIONS.case_e.pitch = 35.26;
  OPTIONS.case_e.build = function (lift) {
    var w = 30, g = 1, st = w + g, o = 50 - st, z0 = 2, S = [];
    [['draco', 0, 0, 2], ['orion', 0, 1, 1], ['aquila', 1, 0, 1], ['andromeda', 1, 1, 0]].forEach(function (c) {
      var x = o + c[1] * st, y = o + c[2] * st, z = z0 + c[3] * st + 6 * lift[c[0]];
      S.push(box(x, y, x + w, y + w, z, z + w, c[0], { product: true, cube: 'case', see: true }));
    });
    return { S: S, C: cage(100, 3, -7, z0 + 3 * st + 10, 11) };
  };
  OPTIONS.case_f = {}; for (var ocf in OPTIONS.case_e) OPTIONS.case_f[ocf] = OPTIONS.case_e[ocf]; OPTIONS.case_f.contents = true; /* 6f: Draco filter + Aquila tiles inside */
  OPTIONS.case_g = {}; for (var ocg in OPTIONS.cube_case) OPTIONS.case_g[ocg] = OPTIONS.cube_case[ocg]; OPTIONS.case_g.contents = true; OPTIONS.case_g.emptyUpcoming = true; OPTIONS.case_g.solidBack = true; OPTIONS.case_g.tilesApart = true; /* 6g: 6f contents, empty Orion/Andromeda, prototype positions and camera */
  /* 6h: Draco and Aquila in glass cases (6g), Orion and Andromeda as grey plate stacks (coming soon) */
  OPTIONS.case_h = {}; for (var och in OPTIONS.case_g) OPTIONS.case_h[och] = OPTIONS.case_g[och];
  OPTIONS.case_h.build = function (lift) {
    var self = this, w = 30, g = 8, a = 50 - g / 2 - w, b = 50 + g / 2, S = [];
    [[a, a, 56], [b, a, 38], [a, b, 20], [b, b, 2]].forEach(function (p, i) {
      var id = ['draco', 'aquila', 'orion', 'andromeda'][i], z = p[2] + 6 * lift[id];
      if (UPCOMING.indexOf(id) > -1 && self.blockUpcoming) S.push(box(p[0], p[1], p[0] + w, p[1] + w, z, z + w, id, { product: true, cube: 'block' }));
      else if (UPCOMING.indexOf(id) > -1) { var pz = z + (w - 12) / 2; S.push(box(p[0], p[1], p[0] + w, p[1] + w, pz, pz + 12, id, { product: true })); }
      else S.push(box(p[0], p[1], p[0] + w, p[1] + w, z, z + w, id, { product: true, cube: 'case', see: true }));
    });
    return { S: S, C: cage(100, 3, -7, 96, 11) };
  };
  /* Option E (prototype): the 6h graphic in the Original's page style (card + tabs, no tags, no overlays) */
  OPTIONS.e = {}; for (var oe in OPTIONS.case_h) OPTIONS.e[oe] = OPTIONS.case_h[oe];
  OPTIONS.e.tags = false; OPTIONS.e.helixTag = true; OPTIONS.e.platformCage = false; /* Helix toned down 2026-10-19: the platform view leaves the cage grey */ /* Helix keeps its name tag + callout at the top right */ OPTIONS.e.unfold = false; OPTIONS.e.centre = false;
  OPTIONS.e.blockUpcoming = true; OPTIONS.e.caseLabels = true; OPTIONS.e.noDrops = true; OPTIONS.e.agentLayer = true; OPTIONS.e.noFootprints = true; /* no shadow squares on the floor under the cubes */ /* solid Orion/Andromeda, names on the cases, no drop lines, Aquila's shadow-agent layer */
  /* Option C (prototype): Option A's graphic in a 40/60 split; the page puts the headline and card in the left column */
  OPTIONS.e.helixNet = true; /* selecting Helix grows its neural network and runs signals along it, as in the Helix animation */
  OPTIONS.split = {}; for (var osp in OPTIONS.e) OPTIONS.split[osp] = OPTIONS.e[osp];
  OPTIONS.cube_columns = {}; for (var ocol in OPTIONS.b) OPTIONS.cube_columns[ocol] = OPTIONS.b[ocol];
  OPTIONS.cube_columns.columns = true;
  OPTIONS.cube_columns.build = function (lift) {
    var sc = OPTIONS.b.build(lift), cols = [], fz = OPTIONS.b.floor;
    sc.S.forEach(function (p) { if (!p.product) return; var bb = p.bb; cols.push(box(bb[0], bb[1], bb[2], bb[3], fz, bb[4], 'col_' + p.id, { column: true })); });
    sc.S = cols.concat(sc.S); return sc;
  };
  OPTIONS.b2 = {}; for (var ob in OPTIONS.b) OPTIONS.b2[ob] = OPTIONS.b[ob]; /* Option B: Aquila shows its icon above the headline instead of the tiles (Alt B keeps the tiles) */ /* Option B sits centred on the stage */ // Option B = Option A + Aquila unfold

  function camera(opt) {
    var yw = opt.yaw * Math.PI / 180, p = opt.pitch * Math.PI / 180, cy = Math.cos(yw), sy = Math.sin(yw), cp = Math.cos(p), sp = Math.sin(p);
    return {
      raw: function (q) { var X = q[0] - 50, Y = q[1] - 50, sx = X * cy - Y * sy, dy = X * sy + Y * cy; return [sx, dy * sp - q[2] * cp, dy * cp + q[2] * sp]; },
      w: [cp * sy, cp * cy, sp] // toward the viewer
    };
  }
  function blocks(sol, P, w) { // is a solid between point P and the viewer?
    var t0 = 0.6, t1 = 1e9;
    for (var i = 0; i < sol.planes.length; i++) {
      var n = sol.planes[i][0], o = sol.planes[i][1], den = dot(n, w), num = o - dot(n, P);
      if (Math.abs(den) < 1e-9) { if (num < 0) return false; continue; }
      var t = num / den; if (den > 0) t1 = Math.min(t1, t); else t0 = Math.max(t0, t); if (t0 > t1) return false;
    }
    return true;
  }
  function inPoly(x, y, poly) {
    var c = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var a = poly[i], b = poly[j];
      if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  function segDist(px, py, a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy, t = l2 ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l2)) : 0;
    return Math.hypot(px - a[0] - dx * t, py - a[1] - dy * t);
  }

  function mount(root, opts) {
    opts = opts || {};
    var canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
    var card = opts.card || null, focus = opts.focus || null, cageOnly = !!opts.cageOnly, styleLab = !!opts.styleLab, sty = { fill: 0.05, faces: 'all', layers: 1, blend: 'source-over', struts: 'orange', width: 0.5, nodes: true, open: true, shade: true } /* styleLab: the Helix card's look, picked in the style panel 2026-10-26 (panel removed) */, noCase = !!opts.noCase; var sigOn = !opts.signalsOnHover; /* signalsOnHover: the streaks along the network run only while sigOn (the Helix card turns it on while hovered, 2026-10-22) */ /* noCase: draw a product's contents without its glass case or name (product cards) */ /* cageOnly: just the Helix cage, no product cubes (the product cards prototype) */ /* focus: zoom onto one product's cube and draw only it (workbench) */
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var introOn = false /* Helix toned down 2026-10-19: no longer starts lit; it lights only when pointed at or selected */, option = OPTIONS[opts.option] ? opts.option : 'a', selected = 'platform', hover = null;
    var cur = {}, tgt = {}; // animated values: lit_<id>, lift_<id>, hov_<id>, cage
    function targets() {
      PRODUCTS.forEach(function (id) {
        tgt['lit_' + id] = (selected === 'platform' && UPCOMING.indexOf(id) < 0) || selected === id ? 1 : 0; // The Platform: Orion and Andromeda stay grey (not launched yet)
        tgt['lift_' + id] = selected === id ? 1 : 0;
        ['draco', 'orion', 'andromeda'].forEach(function (pid) { tgt['xf_' + pid] = OPTIONS[option].unfold && selected === pid ? 1 : 0; }); /* overlay for the other products */
        tgt.xf_aquila = (AQUILA_UNFOLD || OPTIONS[option].unfold) && selected === 'aquila' && !OPTIONS[option].slice ? 1 : 0; // Aquila unfolds into its three tiles (off for now)
        tgt['hov_' + id] = hover === id ? 1 : 0;
      });
      tgt.cage = selected === 'helix' || (selected === 'platform' && OPTIONS[option].platformCage) ? 1 : 0; /* platformCage: the platform view lights Helix too */
      tgt.hovCage = hover === 'helix' ? 1 : 0;
      tgt.intro = introOn ? 1 : 0; /* Helix starts lit; fades once the visitor points at something else */
    }
    targets(); for (var k in tgt) cur[k] = tgt[k];
    var from = {}, t0 = 0, running = false, DUR = 480, XF_DUR = 1700;
    var pick = { solids: [], struts: [], nodes: [] }, fitCache = null, spot = null, spotH = 130;

    var clock = 0, visible = true, lastClock = 0, bots = null; /* background agents */
    var netT = 0, netLast = null; /* Helix network growth clock (seconds): runs forward while Helix is selected, back (slower) after */
    for (var k0 in cur) from[k0] = cur[k0]; t0 = -1e9; // no tween pending at start
    function animate() {
      for (var k in tgt) from[k] = cur[k];
      XF_DUR = ['aquila', 'draco', 'orion', 'andromeda'].some(function (p) { return (tgt['xf_' + p] || 0) < (cur['xf_' + p] || 0); }) ? 350 : 500; // folding back is quick
      t0 = performance.now();
      if (reduce) { for (var k2 in tgt) cur[k2] = tgt[k2]; draw(); }
    }
    /* one continuous loop: state tweens plus the cage's ambient motion (paused off screen) */
    function loop(now) {
      if (visible) {
        var e = eoc((now - t0) / DUR), ex = Math.max(0, Math.min(1, (now - t0) / XF_DUR)); running = e < 1 || ex < 1;
        for (var k in tgt) cur[k] = from[k] + (tgt[k] - from[k]) * (k.indexOf('xf_') === 0 ? ex : e);
        clock = now / 1000; draw();
      }
      if (!reduce) requestAnimationFrame(loop);
    }
    if (!reduce) requestAnimationFrame(loop);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(root);

    function draw() { var t = window.__poTune; if (t && t.solid && opts.cageOnly && t.helixSolid === false) t = Object.assign({}, t, { solid: false }); /* Helix can opt out of Solid blocks */
      if (t && t.grey && opts.cageOnly) t = Object.assign({}, t, { line: '#535855', fill: '#535855', solid: false, flat: false, cube: 1 }); /* Grey alignment: Helix's orange in the Exploded Stack's layer grey (2026-10-29) */ if (t && window.__poTuneHook) window.__poTuneHook(ctx, t, draw0); else draw0(); } /* the color lab's settings (2026-10-29) */
    function draw0() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2), W = canvas.clientWidth, H = canvas.clientHeight;
      if (!W || !H) return;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); fitCache = null; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var opt = OPTIONS[option], cam = camera(opt), lift = {};
      PRODUCTS.forEach(function (id) { lift[id] = Math.max(cur['lift_' + id], 0.5 * (cur['hov_' + id] || 0)); }); /* hover: a small lift (3 units), select: 6 */
      var scene = opt.build(lift), S = scene.S, CG = scene.C;
      function drift(N, t) { // Helix cage life: 4° yaw sway (35s), 6% breathe (25s), 2.5-unit node drift
        var sw = 4 * Math.PI / 180 * Math.sin(t * 2 * Math.PI / 35), br = 1 + 0.06 * Math.sin(t * 2 * Math.PI / 25);
        var keys = Object.keys(N), cz = mean(keys.map(function (n) { return N[n]; }))[2];
        keys.forEach(function (n, i) {
          if (opt.pin && opt.pin.indexOf(n) > -1) return; // the pinned top node holds still: the stable axis of the cage
          var q = N[n], x = q[0] - 50, y = q[1] - 50, z = q[2] - cz;
          var rx = x * Math.cos(sw) - y * Math.sin(sw), ry = x * Math.sin(sw) + y * Math.cos(sw);
          N[n] = [50 + rx * br + 2.5 * Math.sin(t * 0.55 + i * 1.7), 50 + ry * br + 2.5 * Math.cos(t * 0.47 + i * 2.3), cz + z * br + 2.5 * Math.sin(t * 0.61 + i * 0.9)];
        });
      }
      if (!reduce) drift(CG.N, clock);

      // the card sits over the right of the stage on desktop: keep the drawing clear of it
      var cr = card && getComputedStyle(card).position === 'absolute' ? card.getBoundingClientRect() : null, vr = canvas.getBoundingClientRect();
      var cardLeft = cr && (cr.left + cr.right) / 2 < vr.left + W / 2; // card on the left half of the stage?
      var centreIt = OPTIONS[option].centre, left = cr && cardLeft && !centreIt ? Math.max(0, cr.right - vr.left - 40) : 0, right = cr && !cardLeft && !centreIt ? Math.min(W, cr.left - vr.left + 40) : W; // may tuck slightly under the card's edge
      if (OPTIONS[option].helixTag && !focus && !cageOnly) right = Math.min(right, W - 150 * Math.max(0.8, Math.min(1.2, W / 900))); /* leave room for the HELIX tag at the right */
      var cs = card && !cr && card.offsetParent ? card.getBoundingClientRect() : null, alignTop = cs && !focus ? Math.max(0, Math.round(cs.top - vr.top)) : null; /* card beside the canvas: the cage's top joint lines up with the card's top edge */
      var key = option + '|' + W + '|' + H + '|' + Math.round(left) + '|' + Math.round(right) + '|' + focus + '|' + alignTop;
      if (!fitCache || fitCache.key !== key) {
        var rest = opt.build({ aquila: 0, orion: 0, andromeda: 0, draco: 0 }), pts = [];
        rest.S.forEach(function (s) { if (cageOnly || (focus && s.id !== focus)) return; s.faces.forEach(function (f) { f.pts.forEach(function (q) { pts.push(cam.raw(q)); }); }); });
        if (!focus) Object.keys(rest.C.N).forEach(function (n) { pts.push(cam.raw(rest.C.N[n])); });
        var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; }), pad = focus ? 3 : 10;
        var bx0 = Math.min.apply(0, xs) - pad, bx1 = Math.max.apply(0, xs) + pad, by0 = Math.min.apply(0, ys) - pad - (focus ? 0 : 10), by1 = Math.max.apply(0, ys) + pad;
        var R = { x: left + W * 0.01, y: H * 0.02, w: right - left - W * 0.02, h: H * 0.96 }, sc = Math.min(R.w / (bx1 - bx0), R.h / (by1 - by0)); if (opts.fitScale) sc *= opts.fitScale; /* fitScale: draw smaller than the fit (product cards: Helix sized like Draco and Aquila, 2026-10-22) */
        if (alignTop != null) { var yTop = Math.min.apply(0, ys), ER0 = 1.7 * 1.25 * Math.sqrt(3); sc = Math.min(sc, (H - alignTop - 4) / (by1 - yTop + ER0)); }
        fitCache = { key: key, k: sc, ox: R.x + (R.w - (bx1 - bx0) * sc) / 2 - bx0 * sc, oy: alignTop != null ? alignTop - (yTop - ER0) * sc : (focus || opts.fitScale) ? R.y + (R.h - (by1 - by0) * sc) / 2 - by0 * sc : R.y - by0 * sc /* sits at the top of the stage (centred when focused) */ };
      }
      var F = fitCache;
      function P(q) { var r = cam.raw(q); return [F.ox + r[0] * F.k, F.oy + r[1] * F.k, r[2]]; }
      function path(ps) { ctx.beginPath(); ps.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }
      function seg(a, b) { var A = P(a), B = P(b); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); }
      var vis = function (f) { return dot(f.n, cam.w) > 1e-6; };
      var restHit = {}; opt.build({ aquila: 0, orion: 0, andromeda: 0, draco: 0 }).S.forEach(function (s) { if (s.product) restHit[s.id] = s.faces.filter(vis).map(function (f) { return f.pts.map(P); }); });
      var uiScale = Math.min(1.25, Math.max(0.75, W / 760));
      pick = { solids: [], struts: [], nodes: [], rest: restHit };

      /* Aquila lit-tile lattice: straight grid, #D24A2F lines, #D24A2F dots on interior nodes */
      function litGrid(f, alpha) {
        if (alpha < 0.01) return;
        var fr = f.fr, U = fr.U, V = fr.V; if (f.top && Math.min(U, V) < 12) return;
        var cell = Math.max(8.5, Math.max(U, V) / 6), nu = Math.max(1, Math.round(U / cell)), nv = Math.max(1, Math.round(V / cell));
        var at = function (u, v) { return add(add(fr.o, fr.eu, u), fr.ev, v); };
        ctx.save(); path(f.pts.map(P)); ctx.clip();
        ctx.strokeStyle = C.lat; ctx.globalAlpha = 0.85 * alpha; ctx.lineWidth = 1.0 * uiScale; ctx.beginPath();
        for (var i = 1; i < nu; i++) seg(at(U * i / nu, 0), at(U * i / nu, V));
        for (var j = 1; j < nv; j++) seg(at(0, V * j / nv), at(U, V * j / nv));
        ctx.stroke(); ctx.globalAlpha = alpha; ctx.fillStyle = C.dot; ctx.beginPath();
        var rows = []; if (nv > 1) for (var r = 1; r < nv; r++) rows.push(V * r / nv); else rows.push(V / 2);
        for (var c = 1; c < nu; c++) rows.forEach(function (v) { var q = P(at(U * c / nu, v)), rr = 1.5 * uiScale; ctx.moveTo(q[0] + rr, q[1]); ctx.arc(q[0], q[1], rr, 0, 7); });
        ctx.fill(); ctx.restore(); ctx.globalAlpha = 1;
      }
      function litGridLines(f, alpha) {
        if (alpha < 0.01) return;
        var fr = f.fr, U = fr.U, V = fr.V, cell = Math.max(8.5, Math.max(U, V) / 6), nu = Math.max(1, Math.round(U / cell)), nv = Math.max(1, Math.round(V / cell));
        var at = function (u, v) { return add(add(fr.o, fr.eu, u), fr.ev, v); };
        ctx.strokeStyle = C.lat; ctx.globalAlpha = alpha; ctx.lineWidth = 0.8 * uiScale; ctx.beginPath();
        for (var i = 1; i < nu; i++) seg(at(U * i / nu, 0), at(U * i / nu, V));
        for (var j = 1; j < nv; j++) seg(at(0, V * j / nv), at(U, V * j / nv));
        ctx.stroke(); ctx.globalAlpha = 1;
      }
      /* name laid on the top face: reads left to right on screen */
      function label(text, at, eu, maxLen, col, iconId, sub) { // sub: an optional smaller second line under the name
        if (P(add(at, eu))[0] < P(at)[0]) eu = eu.map(function (x) { return -x; });
        var ev = nrm(cross([0, 0, 1], eu)); if (P(add(at, ev))[1] < P(at)[1]) ev = ev.map(function (x) { return -x; });
        var O = P(at), A = P(add(at, eu)), B = P(add(at, ev)), au = Math.hypot(A[0] - O[0], A[1] - O[1]), bv = Math.hypot(B[0] - O[0], B[1] - O[1]);
        ctx.save(); ctx.setTransform(dpr * (A[0] - O[0]), dpr * (A[1] - O[1]), dpr * (B[0] - O[0]), dpr * (B[1] - O[1]), dpr * O[0], dpr * O[1]);
        var fs = Math.max(10, (OPTIONS[option].slice ? 13 : 15.5) * Math.min(1, W / 760)) / bv, /* larger names on the cubes (feedback 2026-10-19) */ ls = 2 / au;
        ctx.font = '400 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace';
        if ('letterSpacing' in ctx) ctx.letterSpacing = ls + 'px';
        var wid = ctx.measureText(text).width + ('letterSpacing' in ctx ? 0 : ls * (text.length - 1));
        if (wid > maxLen) { fs *= maxLen / wid; ctx.font = '400 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; }
        var IC = iconId && window.PRODUCT_ICONS && PRODUCT_ICONS[iconId], isz = fs * 1.25, gap = fs * 0.55;
        wid = ctx.measureText(text).width;
        var shift = IC ? (isz + gap) / 2 : 0;
        if (sub) { ctx.translate(0, -fs * 0.7); ctx.save(); ctx.font = '400 ' + (fs * 0.78) + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.globalAlpha = 0.75; ctx.fillText(sub, 0, fs * 1.55); ctx.restore(); }
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(text, shift, 0);
        if (IC) { // product icon to the left of the name
          ctx.translate(shift - wid / 2 - gap - isz, -isz / 2); ctx.scale(isz / 32, isz / 32);
          if (IC.rot) { ctx.translate(16, 16); ctx.rotate(IC.rot * Math.PI / 180); ctx.translate(-16, -16); }
          ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.lineCap = IC.sharp ? 'butt' : 'round'; ctx.lineJoin = IC.sharp ? 'miter' : 'round';
          (IC.img ? ctx.drawImage(IC.img, 0, 0, 32, 32) : IC.s.forEach(function (d) { ctx.stroke(new Path2D(d)); }));
          ctx.fillStyle = col; IC.f.forEach(function (q) { ctx.beginPath(); ctx.arc(q[0], q[1], 1.6, 0, 7); ctx.fill(); });
          (IC.q || []).forEach(function (q) { ctx.fillRect(q[0], q[1], q[2], q[2]); }); /* square stars (Constellation marks) */
        }
        ctx.restore();
      }

      /* two background agents (tetrahedra) that roam like Roombas: straight runs, bump, pause, turn.
         They keep out of the cage (its outline plus a margin) and the product tags, and stay on the stage. */
      (function () {
        if (focus || cageOnly) return;
        var restN = opt.build({ aquila: 0, orion: 0, andromeda: 0, draco: 0 }).C.N, pts = Object.keys(restN).map(function (n) { return P(restN[n]); });
        pts.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
        var cr2 = function (o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }, lo = [], up = [];
        pts.forEach(function (p) { while (lo.length >= 2 && cr2(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
        pts.slice().reverse().forEach(function (p) { while (up.length >= 2 && cr2(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); });
        var hull = lo.slice(0, -1).concat(up.slice(0, -1)), margin = 28, br = 9;
        function blocked(x, y) {
          if (x < br + 6 || y < br + 6 || x > W - br - 6 || y > H - br - 6) return true;
          if (inPoly(x, y, hull)) return true;
          for (var i = 0; i < hull.length; i++) if (segDist(x, y, hull[i], hull[(i + 1) % hull.length]) < margin) return true;
          var tg = pick.tags || [];
          for (var j = 0; j < tg.length; j++) { var T = tg[j]; if (x > T.x0 - 18 && x < T.x1 + 18 && y > T.y0 - 18 && y < T.y1 + 18) return true; }
          return false;
        }
        if (!bots) {
          bots = [];
          for (var b = 0; b < 2; b++) {
            for (var tries = 0; tries < 400; tries++) { var x0 = Math.random() * W, y0 = Math.random() * H; if (!blocked(x0, y0)) break; }
            var a0 = Math.random() * Math.PI * 2;
            bots.push({ x: x0, y: y0, a: a0, spin: Math.random() * 6, pause: 0, speed: 26 + b * 8 });
          }
        }
        var dt = Math.min(0.05, Math.max(0, clock - lastClock)); lastClock = clock; if (reduce) dt = 0;
        bots.forEach(function (bt, bi) {
          if (blocked(bt.x, bt.y)) { // stage resized under it: hop to a free spot
            for (var t2 = 0; t2 < 400; t2++) { var nx0 = Math.random() * W, ny0 = Math.random() * H; if (!blocked(nx0, ny0)) { bt.x = nx0; bt.y = ny0; break; } }
          }
          if (bt.pause > 0) { bt.pause -= dt; bt.a += bt.turn * dt / 0.45; } // turning on the spot after a bump
          else {
            var nx = bt.x + Math.cos(bt.a) * bt.speed * dt, ny = bt.y + Math.sin(bt.a) * bt.speed * dt;
            if (blocked(nx, ny)) { bt.pause = 0.45; bt.turn = (Math.PI * 0.6 + Math.random() * Math.PI * 0.8) * (Math.random() < 0.5 ? -1 : 1); }
            else { bt.x = nx; bt.y = ny; if (Math.random() < 0.004) bt.a += (Math.random() - 0.5) * 0.8; } // the odd wander
          }
          bt.spin += dt * (bt.pause > 0 ? 2.4 : 0.9);
          // a tumbling tetrahedron, drawn as a wireframe
          var V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], s1 = Math.sin(bt.spin), c1 = Math.cos(bt.spin), s2 = Math.sin(bt.spin * 0.7 + bi), c2 = Math.cos(bt.spin * 0.7 + bi);
          var Q = V.map(function (v) { var x = v[0] * c1 - v[2] * s1, z = v[0] * s1 + v[2] * c1, y = v[1] * c2 - z * s2; return [bt.x + x * br * 0.62, bt.y + y * br * 0.62]; });
          ctx.save(); ctx.strokeStyle = '#8E8B86'; ctx.globalAlpha = 0.55; ctx.lineWidth = 1; ctx.lineJoin = 'round'; ctx.beginPath();
          [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].forEach(function (e) { ctx.moveTo(Q[e[0]][0], Q[e[0]][1]); ctx.lineTo(Q[e[1]][0], Q[e[1]][1]); });
          ctx.stroke(); ctx.restore();
        });
      })();

      /* solids, far to near; the base is the ground and always goes first */
      /* shared floor: one faint grid under the platform; each layer drops to its own footprint */
      if (opt.floor != null && !focus && !cageOnly) {
        var fz = opt.floor;
        ctx.strokeStyle = '#151715'; ctx.lineWidth = 1; ctx.beginPath();
        for (var gi = 0; gi <= 10; gi++) { seg([gi * 10, 0, fz], [gi * 10, 100, fz]); seg([0, gi * 10, fz], [100, gi * 10, fz]); }
        ctx.stroke();
        path([[0, 0, fz], [100, 0, fz], [100, 100, fz], [0, 100, fz]].map(P)); ctx.strokeStyle = '#2A2C2A'; ctx.stroke();
        if (!opt.noFootprints) S.forEach(function (s) {
          if (!s.product) return;
          var bb = s.bb, u = cur['lit_' + s.id], fp = [[bb[0], bb[1], fz], [bb[2], bb[1], fz], [bb[2], bb[3], fz], [bb[0], bb[3], fz]];
          path(fp.map(P)); ctx.globalAlpha = 0.1 * u; ctx.fillStyle = '#D24A2F'; ctx.fill();
          ctx.globalAlpha = 0.5 + 0.4 * u; ctx.strokeStyle = mix('#3A3D3A', '#D24A2F', 0.7 * u); ctx.lineWidth = 1; ctx.stroke();
          ctx.globalAlpha = 0.7; ctx.strokeStyle = '#3A3D3A'; ctx.setLineDash([1, 4]); ctx.lineCap = 'round'; ctx.beginPath();
          if (!opt.columns && !opt.noDrops) [[bb[0], bb[3]], [bb[2], bb[3]], [bb[2], bb[1]]].forEach(function (c) { seg([c[0], c[1], bb[4]], [c[0], c[1], fz]); }); /* columns replace the drop lines */
          ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
        });
      }
      /* Aquila transform: the four stacked plates separate, three swing upright and slide into a staggered
         row (Code, Browser, Gateway), overshoot, then lock: edges flash and the 6x4 lattice draws on from the
         middle out. The fourth plate folds away. t runs 0..1 (reverses on deselect). */
      function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
      function outBack(x) { var c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
      function lerp3(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
      function rectPlate(c, a, b) {
        var o = sub(sub(c, a), b), la = Math.hypot(a[0], a[1], a[2]), lb = Math.hypot(b[0], b[1], b[2]);
        return { pts: [o, add(sub(c, b), a), add(add(c, a), b), add(sub(c, a), b)], fr: { o: o, eu: nrm(a), ev: nrm(b), U: 2 * la, V: 2 * lb }, c: c };
      }
      var AQ_ICONS = { // Aquila's product icons, from its animation (44 units across, y down); {c: [cx, cy, rx, ry]} is an ellipse
        code: [[[-10, 12], [-22, 0], [-10, -12]], [[10, 12], [22, 0], [10, -12]], [[5, 15], [-5, -15]]],
        browser: [{ c: [0, 0, 17.2, 17.2] }, { c: [0, 0, 7.2, 17.2] }, [[-17.2, 0], [17.2, 0]]],
        gateway: [[[-21.6, 12], [-16.9, 12], [-10.4, 10.4], [-5.4, 6], [-0.2, 2], [3.1, 0.5], [6.2, 0], [21.6, 0]], [[-21.6, -12], [-16.9, -12], [-10.4, -10.4], [-5.4, -6], [-0.2, -2], [3.1, -0.5], [6.2, 0], [19.2, 0]], [[14.4, 7.2], [21.6, 0], [14.4, -7.2]]]
      };
      function tileGrid(f, alpha, grow, lineCol, dotCol, lw) { // Aquila 6x4 lattice, lines growing from their midpoints; lw: line-width factor
        if (alpha < 0.01 || grow <= 0) return;
        var fr = f.fr, U = fr.U, V = fr.V, at = function (u, v) { return add(add(fr.o, fr.eu, u), fr.ev, v); };
        ctx.strokeStyle = lineCol || C.lat; ctx.globalAlpha = 0.85 * alpha; ctx.lineWidth = 0.9 * uiScale * (lw || 1); ctx.beginPath();
        for (var i = 1; i < 6; i++) seg(at(U * i / 6, V / 2 * (1 - grow)), at(U * i / 6, V / 2 * (1 + grow)));
        for (var j = 1; j < 4; j++) seg(at(U / 2 * (1 - grow), V * j / 4), at(U / 2 * (1 + grow), V * j / 4));
        ctx.stroke(); if (dotCol === 'none') { ctx.globalAlpha = 1; return; } ctx.globalAlpha = alpha * clamp01((grow - 0.55) / 0.45); ctx.fillStyle = dotCol || C.dot; ctx.beginPath();
        for (var a2 = 1; a2 < 6; a2++) for (var b2 = 1; b2 < 4; b2++) { var q = P(at(U * a2 / 6, V * b2 / 4)), rr = 1.3 * uiScale; ctx.moveTo(q[0] + rr, q[1]); ctx.arc(q[0], q[1], rr, 0, 7); }
        ctx.fill(); ctx.globalAlpha = 1;
      }
      function tileText(text, at, eu, down, col, maxLen) {
        var O = P(at), A = P(add(at, eu)), B = P(add(at, down)), bv = Math.hypot(B[0] - O[0], B[1] - O[1]);
        ctx.save(); ctx.setTransform(dpr * (A[0] - O[0]), dpr * (A[1] - O[1]), dpr * (B[0] - O[0]), dpr * (B[1] - O[1]), dpr * O[0], dpr * O[1]);
        var fs = Math.max(6, 8 * Math.min(1, W / 760)) / bv; ctx.font = '400 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace';
        var tw = ctx.measureText(text).width; if (tw > maxLen) ctx.font = '400 ' + (fs * maxLen / tw) + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace';
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(text, 0, 0); ctx.restore();
      }
      function aquilaTransform(s, u, h, t) {
        var bb = s.bb, w = bb[2] - bb[0], cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2, tiles = [], names = ['CODE', 'BROWSER', 'GATEWAY'];
        // end state: three tiles squarely facing the viewer, overlapping in a row, the centre one larger and in front
        var R = nrm([Math.cos(opt.yaw * Math.PI / 180), -Math.sin(opt.yaw * Math.PI / 180), 0]), Wv = cam.w, Up = nrm(cross(Wv, R));
        if (P(add([cx, cy, bb[4]], Up))[1] > P([cx, cy, bb[4]])[1]) Up = Up.map(function (x) { return -x; });
        var mid0 = add(add([50, 50, 46], Wv, 30), Up, 24); // raised so the whole stack (tiles, title, copy, button) sits centred on the object // centre of the platform, pulled toward the viewer so it sits in front of the other layers
        // stack, top to bottom: icon, AQUILA, the page's copy + button (spotH tall), then the tiles.
        // The text starts where the tiles' top edge would be; the tiles move down below the button.
        var fsz = Math.max(13, 19 * Math.min(1, W / 760)), isz = fsz * 1.5;
        var topY = P(add(add(mid0, Wv, 4), Up, 9.2))[1], ppu = Math.hypot(P(add(mid0, Up, 1))[0] - P(mid0)[0], P(add(mid0, Up, 1))[1] - P(mid0)[1]) || 1;
        // the tiles take the icon's place at the top of the stack: tiles, AQUILA, then the page's copy + button
        var mid = mid0, botY = P(add(add(mid0, Wv, 4), Up, -9.2))[1];
        var isz2 = fsz * 2.6, iconTop = P(add(add(mid0, Wv, 4), Up, 9.2))[1] + 10;
        var titleY = opt.iconOnly ? iconTop + isz2 + 14 + fsz * 0.5 : botY + 18 + fsz * 0.5, copyY = titleY + fsz * 0.5 + 10;
        for (var i = 0; i < 3; i++) {
          var ti = clamp01((t - 0.05 * i) / 0.9), sep = eoc(clamp01(ti / 0.3)), rk = clamp01((ti - 0.1) / 0.9), mv = eoc(rk), rot = mv; // calm: no overshoot
          var z0 = bb[4] + (bb[5] - bb[4]) * i / 3 + sep * i * 2 * (1 - mv), big = i === 1;
          var end = add(add(mid, R, (i - 1) * 15.5), Wv, big ? 4 : -2);
          var c = lerp3([cx, cy, z0], end, mv);
          var ha = (w / 2) + ((big ? 14 : 10.5) - w / 2) * mv, hb = (w / 2) + ((big ? 9.2 : 6.9) - w / 2) * mv; // Aquila tile proportions (304 x 200)
          var aDir = nrm(lerp3([1, 0, 0], R, mv)), bDir = nrm(lerp3([0, 1, 0], Up, rot));
          var f = rectPlate(c, aDir.map(function (x) { return x * ha; }), bDir.map(function (x) { return x * hb; })); f.ti = ti; tiles.push(f);
        }
        var k3 = eoc(clamp01(t / 0.35)), z3 = bb[5] - 4 * k3, s3 = 1 - 0.35 * k3, top = rectPlate([cx, cy, z3], [w / 2 * s3, 0, 0], [0, w / 2 * s3, 0]);
        top.fade = 1 - k3; top.ti = -1; tiles.push(top);
        tiles.sort(function (p1, p2) { return P(p1.c)[2] - P(p2.c)[2]; });
        if (!opt.iconOnly) tiles.forEach(function (f) {
          var sp = f.pts.map(P), fade = f.fade == null ? 1 : f.fade; if (fade < 0.01) return;
          var ti = Math.max(0, f.ti), flash = 0; // no edge flash on lock
          if (f.ti >= 0) { path(sp); ctx.globalAlpha = clamp01((f.ti - 0.3) / 0.4); ctx.fillStyle = '#0B0A09'; ctx.fill(); } // solid backing once upright, so overlaps read cleanly
          path(sp); ctx.globalAlpha = (0.3 + 0.12 * u) * fade; ctx.fillStyle = mix('#141311', '#D24A2F', u); ctx.fill();
          ctx.globalAlpha = fade;
          if (f.ti >= 0) tileGrid(f, u, 1); // lattice stays on throughout else litGridLines(f, 0.45 * u * fade);
          ctx.globalAlpha = fade; path(sp); ctx.strokeStyle = mix(mix(mix(C.edge, '#9A9690', h), C.litEdge, u), '#D24A2F', 0.7 * flash);
          ctx.lineWidth = 1.3 + 0.4 * u + 1.4 * flash; ctx.lineJoin = 'round'; ctx.stroke(); ctx.globalAlpha = 1;
          if (false && f.name && f.ti > 0.85) { ctx.globalAlpha = clamp01((f.ti - 0.85) / 0.15); tileText(f.name, add(add(f.fr.o, f.fr.eu, 2.5), f.fr.ev, f.fr.V - 3.2), f.fr.eu, f.fr.ev.map(function (x) { return -x; }), C.labelLit, f.fr.U - 4); ctx.globalAlpha = 1; }
        });
        // the Aquila name and icon stay present, centred under the row of tiles, facing the viewer
        var cT = tiles.filter(function (f) { return f.ti >= 0; }).sort(function (p1, p2) { return Math.abs(p1.c[0] - mid[0]) + Math.abs(p1.c[1] - mid[1]) - Math.abs(p2.c[0] - mid[0]) - Math.abs(p2.c[1] - mid[1]); })[0];
        var la = clamp01((t - 0.25) / 0.3); // title + copy fade in early and fast
        // under the tiles: the Aquila icon, then AQUILA in orange directly beneath it, then (in the page) the copy
        var cxs = P(mid)[0];
        if (la > 0.01 && !opt.cardMode) {
          var IC = window.PRODUCT_ICONS && PRODUCT_ICONS.aquila;
          ctx.save(); ctx.globalAlpha = la; ctx.fillStyle = C.dot; ctx.strokeStyle = C.dot;
          ctx.font = '400 ' + fsz + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '4px';
          ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText('AQUILA', cxs + 2, titleY); // +2 balances the trailing letter-spacing
          if (opt.iconOnly && IC) { /* Option B: the icon stands in for the tiles */ ctx.translate(cxs - isz2 / 2, iconTop); ctx.scale(isz2 / 32, isz2 / 32); ctx.lineWidth = 1.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; (IC.img ? ctx.drawImage(IC.img, 0, 0, 32, 32) : IC.s.forEach(function (d) { ctx.stroke(new Path2D(d)); })); }
          ctx.restore();
        }
        spot = opt.cardMode ? null : { x: cxs, y: copyY, a: la, id: 'aquila' }; // the page puts the copy and button here
        return tiles;
      }
      var order = S.slice().sort(function (a, b) { return (a.base ? -1e6 : P(a.c)[2]) - (b.base ? -1e6 : P(b.c)[2]); });
      spot = null;
      var deferred = []; // drawn after every layer (the unfolded Aquila comes forward)
      order.forEach(function (s) {
        if (cageOnly || (focus && s.id !== focus)) return;
        if (s.column) { // a solid dark column under a product: near-black faces, a slightly lighter edge
          s.faces.filter(vis).forEach(function (f) {
            var sp = f.pts.map(P), side = f.top ? 0 : (Math.abs(f.n[0]) > Math.abs(f.n[1]) ? 1 : 2);
            path(sp); ctx.fillStyle = ['#131312', '#0D0D0C', '#0A0A09'][side]; ctx.fill();
            ctx.strokeStyle = '#2C2E2B'; ctx.lineWidth = 1; ctx.lineJoin = 'round'; ctx.stroke();
          });
          return;
        }
        if (s.base) {
          var hull = s.faces.filter(vis);
          ctx.fillStyle = C.base; ctx.globalAlpha = 0.9; hull.forEach(function (f) { path(f.pts.map(P)); ctx.fill(); });
          ctx.strokeStyle = C.baseEdge; ctx.lineWidth = 0.9; ctx.globalAlpha = 0.42; ctx.beginPath();
          s.faces.forEach(function (f) { f.pts.forEach(function (q, i) { seg(q, f.pts[(i + 1) % f.pts.length]); }); }); ctx.stroke();
          ctx.globalAlpha = 0.85; ctx.lineWidth = 1.1; ctx.beginPath();
          hull.forEach(function (f) { f.pts.forEach(function (q, i) { seg(q, f.pts[(i + 1) % f.pts.length]); }); }); ctx.stroke(); ctx.globalAlpha = 1;
          return;
        }
        /* a layer = Aquila tiles lined up against one another: translucent plates with an outline and
           the lattice, nothing solid in between (lattice dots on the outer plate only) */
        var u = cur['lit_' + s.id], h = cur['hov_' + s.id], polys = s.faces.filter(vis).map(function (f) { return f.pts.map(P); });
        var xf = !s.slice && s.id === 'aquila' ? cur.xf_aquila : 0;
        if (xf > 0.001 && opt.cardMode) { pick.solids.push({ id: s.id, polys: polys, anchor: P(s.c), anchorL: P(s.c) }); return; } // Option C: Aquila's tiles are shown in the card
        if (xf > 0.001) { deferred.push(function () {
          var tl = aquilaTransform(s, u, h, xf), tpts = [];
          tl.forEach(function (f) { if (f.fade == null || f.fade > 0.05) { var q = f.pts.map(P); polys.push(q); tpts = tpts.concat(q); } });
          if (xf < 0.25) { ctx.globalAlpha = 1 - xf / 0.25; label(NAMES[s.id], mean(s.faces[0].pts), [1, 0, 0], s.faces[0].fr.U * 0.68, mix(C.label, C.labelLit, u), s.id); ctx.globalAlpha = 1; }
          pick.solids.push({ id: s.id, polys: polys, anchor: tpts.reduce(function (m, q) { return q[0] > m[0] ? q : m; }), anchorL: tpts.reduce(function (m, q) { return q[0] < m[0] ? q : m; }) });
          }); return;
        }
        if (s.cube) { // a product as a cube: no dark core; bright orange when lit
          var mode = s.cube, ORG = '#D24A2F', EDGE_LIT = '#D24A2F', GREY = '#3A3D3A';
          var faces = s.faces.map(function (f) { return { f: f, v: vis(f), d: P(mean(f.pts))[2] }; }).sort(function (a, b) { return (a.v ? 1 : 0) - (b.v ? 1 : 0) || a.d - b.d; });
          function grid(f, lineCol, dotCol, a) { // 4x4 lattice on a face (switched off: plain faces)
            if (!CUBE_LATTICE || a < 0.01) return; var fr = f.fr, at = function (uu, vv) { return add(add(fr.o, fr.eu, uu), fr.ev, vv); };
            ctx.save(); path(f.pts.map(P)); ctx.clip(); ctx.globalAlpha = a; ctx.strokeStyle = lineCol; ctx.lineWidth = 1 * uiScale; ctx.beginPath();
            for (var gi = 1; gi < 4; gi++) { seg(at(fr.U * gi / 4, 0), at(fr.U * gi / 4, fr.V)); seg(at(0, fr.V * gi / 4), at(fr.U, fr.V * gi / 4)); }
            ctx.stroke(); ctx.fillStyle = dotCol; ctx.beginPath();
            for (var gx = 1; gx < 4; gx++) for (var gy = 1; gy < 4; gy++) { var q = P(at(fr.U * gx / 4, fr.V * gy / 4)), rr = 1.6 * uiScale; ctx.moveTo(q[0] + rr, q[1]); ctx.arc(q[0], q[1], rr, 0, 7); }
            ctx.fill(); ctx.restore();
          }
          /* Aquila lit-tile palette: fill #D24A2F @ 0.38 (reads #541F17 on the dark), edge #D24A2F, lattice #D24A2F @ 0.85, dots #D24A2F */
          faces.forEach(function (o) {
            var f = o.f, sp = f.pts.map(P), front = o.v, side = f.top ? 0 : (Math.abs(f.n[0]) > Math.abs(f.n[1]) ? 1 : 2);
            if (mode === 'block') { // a solid black cube with a faint grey edge
              if (!front) return;
              path(sp); ctx.fillStyle = mix(['#070707', '#050505', '#040404'][side], ['#5E2419', '#4E1D15', '#421912'][side], u); ctx.fill();
              ctx.strokeStyle = mix(mix('#2A2C2A', '#4A4C49', h), '#D24A2F', u); ctx.lineWidth = 1 + 0.4 * u; ctx.lineJoin = 'round'; ctx.stroke();
              return;
            }
            if (mode === 'case') { // glass walls; the plates are drawn between the back and front walls (below)
              if (front || noCase) return;
              if (opt.solidBack) { path(sp); ctx.fillStyle = mix('#121312', '#2D100B', u); ctx.fill(); } // opaque back walls: the cage and floor pass behind
              path(sp); ctx.globalAlpha = 0.12; ctx.fillStyle = mix('#2A2C2A', '#D24A2F', u); ctx.fill();
              ctx.globalAlpha = 0.4; ctx.strokeStyle = mix(C.edge, '#D24A2F', u); ctx.lineWidth = 0.9; ctx.stroke(); ctx.globalAlpha = 1;
              return;
            }
            if (mode === 'orange') { // opaque brand orange, three tones so the cube reads as a solid
              if (!front) return;
              path(sp); ctx.fillStyle = mix(['#1E1F1E', '#191A19', '#141514'][side], ['#D24A2F', '#D24A2F', '#93321E'][side], u); ctx.fill();
              path(sp); ctx.strokeStyle = mix(mix(C.edge, '#9A9690', h), '#D24A2F', u); ctx.lineWidth = 1.2 + 0.5 * u; ctx.lineJoin = 'round'; ctx.stroke();
            } else if (mode === 'solid') {
              if (!front) return; // opaque: the Aquila tile colour as a solid, a touch lighter on top
              path(sp); ctx.fillStyle = mix(['#1E1F1E', '#191A19', '#141514'][side], ['#5E2419', '#4E1D15', '#421912'][side], u); ctx.fill();
              grid(f, mix('#3A3D3A', '#D24A2F', u), mix('#4A4C48', '#D24A2F', u), 0.85);
              path(sp); ctx.strokeStyle = mix(mix(C.edge, '#9A9690', h), '#D24A2F', u); ctx.lineWidth = 1.2 + 0.5 * u; ctx.lineJoin = 'round'; ctx.stroke();
            } else {
              if (mode === 'glass') { path(sp); ctx.globalAlpha = front ? 0.38 : 0.14; ctx.fillStyle = mix('#2A2C2A', '#D24A2F', u); ctx.fill(); ctx.globalAlpha = 1; }
              grid(f, mix('#4A4C48', '#D24A2F', u), mix('#5A5C58', '#D24A2F', u), front ? 0.85 : 0.25);
              path(sp); ctx.globalAlpha = front ? 1 : 0.35; ctx.strokeStyle = mix(mix(C.edge, '#9A9690', h), '#D24A2F', u); ctx.lineWidth = front ? 1.2 + 0.5 * u : 0.9; ctx.lineJoin = 'round'; ctx.stroke(); ctx.globalAlpha = 1;
            }
          });
          if (mode === 'case') {
            var cb = s.bb, ins = (opt.caseInset || 3.5), NPL = (opt.plates || 5);
            var ORG = mix('#6E6B66', '#D24A2F', u), ORG2 = mix('#3A3D3A', '#D24A2F', u), FILL = mix('#2A2C2A', '#D24A2F', u);
            /* the color lab's Grey alignment (2026-10-29): Draco all in the Exploded Stack's greys with solid tray floors; Aquila orange only on its three tiles */
            var GREY = !!(window.__poTune && window.__poTune.grey), G_FILL = '#171A17', G_EDGE = '#333833', G_RIM = '#535855', G_AGENT = '#535855', G_FLOOR = '#0B0C0B'; /* the strokes of the Exploded Stack's grey layers: outer box #535855, inner boxes #333833 (not the bottom cube's heavier stroke) */
            if (GREY && s.id === 'draco') { ORG = G_RIM; ORG2 = G_EDGE; FILL = G_FILL; }
            function frontWalls() { if (noCase) return; faces.forEach(function (o) { if (!o.v) return; var sp = o.f.pts.map(P); // front walls (glass)
              path(sp); ctx.globalAlpha = 0.1; ctx.fillStyle = mix('#2A2C2A', '#D24A2F', u); ctx.fill(); ctx.globalAlpha = 1;
              ctx.strokeStyle = mix(mix(C.edge, '#9A9690', h), '#D24A2F', u); ctx.lineWidth = 1.2 + 0.4 * u; ctx.lineJoin = 'round'; ctx.stroke(); }); }
            if (opt.contentsOnTop) frontWalls(); // the case first, its contents over it: no case edge crosses what's inside
            if (opt.contents && s.id === 'draco') {
              /* Draco's filter (from its product graphic): three stacked open trays, each split into quadrants by low
                 dividers, catching more agents on the way down: Explore (1), Protect (3), Comply (5) */
              var X0 = cb[0] + ins, Y0 = cb[1] + ins, X1 = cb[2] - ins, Y1 = cb[3] - ins, HH = cb[5] - cb[4], th = HH * 0.13, xm = (X0 + X1) / 2, ym = (Y0 + Y1) / 2;
              var trays = [[0.70, [[0.5, 0.5, 1.5]]], [0.40, [[0.3, 0.32, 1], [0.7, 0.4, 1], [0.45, 0.72, 1]]], [0.10, [[0.25, 0.3, 0.9], [0.62, 0.22, 0.9], [0.38, 0.6, 0.9], [0.78, 0.62, 0.9], [0.55, 0.84, 0.9]]]];
              trays.slice().reverse().forEach(function (tr) {
                var tz = cb[4] + HH * tr[0], fl = [[X0, Y0, tz], [X1, Y0, tz], [X1, Y1, tz], [X0, Y1, tz]];
                var wall = function (a, b) { var q = [a, b, [b[0], b[1], b[2] + th], [a[0], a[1], a[2] + th]].map(P); path(q); ctx.globalAlpha = 0.16; ctx.fillStyle = FILL; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = ORG2; ctx.lineWidth = 0.9; ctx.stroke(); };
                if (GREY) { path(fl.map(P)); ctx.fillStyle = G_FLOOR; ctx.fill(); } /* a solid floor, as the Exploded Stack's layers have */
                path(fl.map(P)); ctx.globalAlpha = 0.28; ctx.fillStyle = FILL; ctx.fill(); ctx.globalAlpha = 1;
                wall(fl[0], fl[1]); wall(fl[3], fl[0]);                                         // back walls
                wall([xm, Y0, tz], [xm, Y1, tz]); wall([X0, ym, tz], [X1, ym, tz]);             // quadrant dividers
                tr[1].forEach(function (a) { // an agent: a small upright triangle standing in the tray
                  var c = P([X0 + (X1 - X0) * a[0], Y0 + (Y1 - Y0) * a[1], tz]), r = a[2] * 3.2 * F.k / 4;
                  ctx.beginPath(); ctx.moveTo(c[0], c[1] - r * 2); ctx.lineTo(c[0] + r * 1.15, c[1]); ctx.lineTo(c[0] - r * 1.15, c[1]); ctx.closePath();
                  ctx.globalAlpha = 0.35; ctx.fillStyle = GREY ? G_AGENT : ORG; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = GREY ? G_AGENT : ORG; ctx.lineWidth = 1.1; ctx.stroke();
                  ctx.beginPath(); ctx.moveTo(c[0], c[1] - r * 2); ctx.lineTo(c[0], c[1]); ctx.stroke();
                });
                wall(fl[1], fl[2]); wall(fl[2], fl[3]);                                         // front walls
                path(fl.map(function (q) { return P([q[0], q[1], q[2] + th]); })); ctx.strokeStyle = ORG; ctx.lineWidth = 1.2; ctx.stroke();
              });
            } else if (opt.contents && s.id === 'aquila') {
              /* Aquila: its three tiles (Code, Browser, Gateway) standing upright, one behind another, each with the 6x4 lattice */
              var ywr = opt.yaw * Math.PI / 180, Rv = [Math.cos(ywr), -Math.sin(ywr), 0], Dv = [Math.sin(ywr), Math.cos(ywr), 0], Zv = [0, 0, 1], /* tiles face the camera at any yaw */ cc = [(cb[0] + cb[2]) / 2, (cb[1] + cb[3]) / 2, (cb[4] + cb[5]) / 2];
              if (opt.agentLayer) {
                /* Aquila, as 3D as Draco's filter: upright slabs aligned to the case (not to the camera), stacked back to front,
                   all translucent orange so the overlaps build density. Back: the shadow-agent plane with slowly drifting agents.
                   Middle: a dashed enforcement frame. Front: the three product tiles (Code, Browser, Gateway) as thick slabs,
                   side ones behind, the centre one larger and in front, each with the 6x4 lattice (no dots) and an inner window. */
                var tm = clock, LAT = mix('#55574F', C.lat, u);
                var X0 = cb[0] + ins, Y0 = cb[1] + ins, X1 = cb[2] - ins, Y1 = cb[3] - ins, Z0 = cb[4] + ins, Z1 = cb[5] - ins, xm = (X0 + X1) / 2, zm = (Z0 + Z1) / 2, WD = X1 - X0, DP = Y1 - Y0, HT = Z1 - Z0;
                function rect(q) { path(q.map(P)); }
                function box3(x0, x1, y0, y1, z0, z1, fa, grid, icon) { // camera sits toward +x +y +z: draw the far faces first; icon: code / browser / gateway on the front face
                  var c = function (x, y, z) { return [x, y, z]; };
                  var back = [c(x0, y0, z0), c(x1, y0, z0), c(x1, y0, z1), c(x0, y0, z1)], left = [c(x0, y0, z0), c(x0, y1, z0), c(x0, y1, z1), c(x0, y0, z1)], bot = [c(x0, y0, z0), c(x1, y0, z0), c(x1, y1, z0), c(x0, y1, z0)];
                  var right = [c(x1, y0, z0), c(x1, y1, z0), c(x1, y1, z1), c(x1, y0, z1)], top = [c(x0, y0, z1), c(x1, y0, z1), c(x1, y1, z1), c(x0, y1, z1)], front = [c(x0, y1, z0), c(x1, y1, z0), c(x1, y1, z1), c(x0, y1, z1)];
                  [back, left, bot].forEach(function (q) { rect(q); ctx.globalAlpha = fa * 0.5; ctx.fillStyle = FILL; ctx.fill(); ctx.globalAlpha = 0.35; ctx.strokeStyle = ORG2; ctx.lineWidth = 0.7; ctx.stroke(); });
                  [right, top].forEach(function (q, i) { rect(q); ctx.globalAlpha = fa * (i ? 1.3 : 0.9); ctx.fillStyle = FILL; ctx.fill(); ctx.globalAlpha = 0.8; ctx.strokeStyle = ORG2; ctx.lineWidth = 0.9; ctx.stroke(); });
                  rect(front); ctx.globalAlpha = fa; ctx.fillStyle = FILL; ctx.fill(); ctx.globalAlpha = 1;
                  var fq = { pts: front, fr: { o: front[0], eu: [1, 0, 0], ev: [0, 0, 1], U: x1 - x0, V: z1 - z0 } };
                  var ic = icon && AQ_ICONS[icon], isz = Math.min(x1 - x0, z1 - z0) * 0.5 / 44, icx = (x0 + x1) / 2, icz = (z0 + z1) / 2;
                  var ipt = function (x, y) { return P([icx + x * isz, y1 + 0.03, icz - y * isz]); };
                  if (grid) {
                    ctx.save();
                    if (ic) { var hw = 28 * isz, hh = 22 * isz, hole = [[icx - hw, y1, icz - hh], [icx + hw, y1, icz - hh], [icx + hw, y1, icz + hh], [icx - hw, y1, icz + hh]].map(P); /* keep the lattice clear of the icon */
                      ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.moveTo(hole[0][0], hole[0][1]); hole.slice(1).forEach(function (q) { ctx.lineTo(q[0], q[1]); }); ctx.closePath(); ctx.clip('evenodd'); }
                    tileGrid(fq, Math.max(u, 0.35), 1, LAT, 'none', 0.6); /* fine lines, like Draco's trays */
                    ctx.restore();
                  }
                  if (ic) { ctx.save(); ctx.strokeStyle = GREY ? G_RIM : mix('#8E8B86', '#D24A2F', u); ctx.lineWidth = 1.3 + 0.3 * u; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
                    ic.forEach(function (d) { if (d.c) { for (var a = 0; a <= 48; a++) { var t = a / 48 * Math.PI * 2, q = ipt(d.c[0] + d.c[2] * Math.cos(t), d.c[1] + d.c[3] * Math.sin(t)); if (a) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } return; }
                      d.forEach(function (pt, i) { var q = ipt(pt[0], pt[1]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); });
                    ctx.stroke(); ctx.restore(); }
                  rect(front); ctx.strokeStyle = ORG; ctx.lineWidth = 1 + 0.3 * u; ctx.stroke();
                  return fq;
                }
                // 1. the agent plane at the back, filling the case, with an inner frame
                var ay = Y0 + DP * 0.2; /* brought forward from the back wall */
                var keepO = [ORG, ORG2, FILL]; if (GREY) { ORG = G_RIM; ORG2 = G_EDGE; FILL = G_FILL; } /* Grey alignment: the agent plane and the frame in grey */
                box3(X0, X1, ay - 0.6, ay, Z0, Z1, 0.16, false);
                rect([[X0 + 1.2, ay + 0.02, Z0 + 1.2], [X1 - 1.2, ay + 0.02, Z0 + 1.2], [X1 - 1.2, ay + 0.02, Z1 - 1.2], [X0 + 1.2, ay + 0.02, Z1 - 1.2]]); ctx.globalAlpha = 0.6; ctx.strokeStyle = ORG2; ctx.lineWidth = 0.7; ctx.stroke(); ctx.globalAlpha = 1;
                var AG = [[0.1, 0.8], [0.35, 0.3], [0.62, 0.86], [0.88, 0.42], [0.5, 0.56], [0.22, 0.12], [0.76, 0.1], [0.06, 0.45], [0.92, 0.82], [0.3, 0.9], [0.6, 0.38], [0.45, 0.08], [0.8, 0.6], [0.16, 0.62]];
                var agPos = AG.map(function (a, k) { return [X0 + 2 + (WD - 4) * a[0] + 0.3 * Math.sin(tm * 0.22 + k * 1.7), ay + 0.3, Z0 + 2 + (HT - 4) * a[1] + 0.3 * Math.cos(tm * 0.18 + k * 2.1)]; /* slow, small drift */ });
                agPos.forEach(function (q, k) { var c = P(q), r = 0.55 * F.k, sp2 = tm * (0.25 + k * 0.03) + k; /* slow tumble */
                  var V2 = [[0, -1.6], [1.2 * Math.cos(sp2), 0.7], [-1.2 * Math.cos(sp2), 0.7], [0.5 * Math.sin(sp2), 0.2]].map(function (v) { return [c[0] + v[0] * r, c[1] + v[1] * r]; });
                  ctx.strokeStyle = GREY ? G_AGENT : mix('#8E8B86', '#D24A2F', u); ctx.globalAlpha = 0.9; ctx.lineWidth = 1; ctx.beginPath();
                  [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]].forEach(function (e) { ctx.moveTo(V2[e[0]][0], V2[e[0]][1]); ctx.lineTo(V2[e[1]][0], V2[e[1]][1]); }); ctx.stroke(); ctx.globalAlpha = 1; });
                // 2. the enforcement frame between the agents and the tiles: a thin dashed slab
                var my = Y0 + DP * 0.4;
                rect([[X0 + 0.6, my, Z0 + 0.6], [X1 - 0.6, my, Z0 + 0.6], [X1 - 0.6, my, Z1 - 0.6], [X0 + 0.6, my, Z1 - 0.6]]); ctx.globalAlpha = 0.12; ctx.fillStyle = FILL; ctx.fill(); ctx.globalAlpha = 0.55; ctx.strokeStyle = ORG2; ctx.setLineDash([2, 3]); ctx.lineWidth = 0.8; ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
                if (!GREY) { ORG = keepO[0]; ORG2 = keepO[1]; FILL = keepO[2]; } /* Grey alignment: the three tiles grey too (2026-10-29) */
                if (GREY) LAT = G_EDGE;
                // 3. the three tiles as thick slabs: [x0, x1, y (front face), z centre, half-height]; side ones behind, the centre one in front
                var tw = WD * 0.44, TL = [[X0, X0 + tw, Y0 + DP * 0.62, zm + HT * 0.12, HT * 0.24], [X1 - tw, X1, Y0 + DP * 0.62, zm + HT * 0.12, HT * 0.24], [xm - tw / 2, xm + tw / 2, Y1, zm - HT * 0.1, HT * 0.24]], TH = 2.6; /* all three tiles the same size */
                TL.forEach(function (t, ti) {
                  var cen = [(t[0] + t[1]) / 2, t[2], t[3]];
                  if (ti === 2 && !GREY) [[1, 0], [4, 2], [3, 1], [6, 2]].forEach(function (L) { /* Grey alignment: no dashed data lines */ var A = P(agPos[L[0]]), B = P(L[1] === 2 ? cen : [(TL[L[1]][0] + TL[L[1]][1]) / 2, TL[L[1]][2], TL[L[1]][3]]); // lanes from agents into the tiles
                    ctx.save(); ctx.setLineDash([1.5, 3.5]); ctx.lineCap = 'round'; ctx.strokeStyle = mix('#8E8B86', '#E8E4DD', 0.4 * u); ctx.globalAlpha = 0.6; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.restore(); });
                  box3(t[0], t[1], t[2] - TH, t[2], t[3] - t[4], t[3] + t[4], 0.22, true, ['code', 'gateway', 'browser'][ti]);
                  var iy = t[2] + 0.02; rect([[t[0] + 1.3, iy, t[3] - t[4] + 1.1], [t[1] - 1.3, iy, t[3] - t[4] + 1.1], [t[1] - 1.3, iy, t[3] + t[4] - 1.1], [t[0] + 1.3, iy, t[3] + t[4] - 1.1]]); ctx.globalAlpha = 0.45; ctx.strokeStyle = ORG; ctx.lineWidth = 0.7; ctx.stroke(); ctx.globalAlpha = 1; // inner window frame
                });
              } else {
              // [offset across, offset toward the viewer, half-width, half-height]: side tiles behind, the centre one larger and in front
              (opt.tilesApart ? [[-12.6, 0, 4.8, 3.2, 0], [12.6, 0, 4.8, 3.2, 0], [0, 1.5, 6.8, 4.5, 0]] : [[-8.5, -5, 7.8, 5.2, 0], [8.5, -5, 7.8, 5.2, 0], [0, 3, 10.4, 7, 0]]).forEach(function (t) { /* tilesApart: the original row (centre larger, in front), spaced so none overlap */
                var c0 = add(add(add(cc, Rv, t[0]), Dv, t[1]), Zv, t[4]), o0 = add(add(c0, Rv, -t[2]), Zv, -t[3]);
                var pl = { pts: [o0, add(o0, Rv, 2 * t[2]), add(add(o0, Rv, 2 * t[2]), Zv, 2 * t[3]), add(o0, Zv, 2 * t[3])], fr: { o: o0, eu: Rv, ev: Zv, U: 2 * t[2], V: 2 * t[3] } };
                var psp = pl.pts.map(P); path(psp); ctx.globalAlpha = 0.38; /* translucent like an Aquila tile: no solid backing */ ctx.fillStyle = FILL; ctx.fill(); ctx.globalAlpha = 1;
                tileGrid(pl, Math.max(u, 0.35), 1, mix('#55574F', C.lat, u), mix('#6A6C66', C.dot, u)); // grey lattice when Aquila isn't lit
                path(psp); ctx.strokeStyle = ORG; ctx.lineWidth = 1.2 + 0.4 * u; ctx.stroke();
              });
              }
            } else if (!opt.emptyUpcoming || UPCOMING.indexOf(s.id) < 0 || s.id === selected) for (var pk = 0; pk < NPL; pk++) { // five plates stacked inside the case (empty case for products not launched yet), the top one carries the lattice
              var pz = cb[4] + (cb[5] - cb[4]) * (opt.caseH ? 0.18 + 0.64 * pk / (NPL - 1) : 0.14 + 0.72 * pk / (NPL - 1)), x0p = cb[0] + ins, y0p = cb[1] + ins, x1p = cb[2] - ins, y1p = cb[3] - ins;
              var pl = { pts: [[x0p, y0p, pz], [x1p, y0p, pz], [x1p, y1p, pz], [x0p, y1p, pz]], top: true, fr: { o: [x0p, y0p, pz], eu: [1, 0, 0], ev: [0, 1, 0], U: x1p - x0p, V: y1p - y0p } };
              var psp = pl.pts.map(P), topPl = pk === NPL - 1;
              path(psp); ctx.globalAlpha = 0.3 + 0.12 * u; ctx.fillStyle = mix('#141311', '#D24A2F', u); ctx.fill(); ctx.globalAlpha = 1;
              if (topPl) litGrid(pl, u); else litGridLines(pl, 0.4 * u);
              path(psp); ctx.strokeStyle = mix(C.edge, C.litEdge, u); ctx.lineWidth = topPl ? 1.2 + 0.4 * u : 1; ctx.stroke();
            }
            if (!opt.contentsOnTop) frontWalls();
          }
          var tf = s.faces[0]; if (!noCase && (mode !== 'case' || opt.caseLabels)) label(NAMES[s.id], mean(tf.pts), [1, 0, 0], tf.fr.U * 0.92, mode === 'block' ? mix(mix('#A29E98', '#C9C6C0', h), C.labelLit, u) /* brighter on the grey cubes (feedback 2026-10-19) */ : mix(C.label, C.labelLit, u), s.id); // the glass case carries no name: the tags name it; coming-soon blocks get a grey name and icon
          var tq = tf.pts.map(P);
          pick.solids.push({ id: s.id, polys: polys, anchor: tq.reduce(function (m, q) { return q[0] > m[0] ? q : m; }), anchorL: tq.reduce(function (m, q) { return q[0] < m[0] ? q : m; }) });
          return;
        }
        if (s.solid) { // Option D: a solid cube, lit like an Aquila tile on every visible face
          s.faces.filter(vis).sort(function (a, b) { return (a.top ? 1 : 0) - (b.top ? 1 : 0); }).forEach(function (f) {
            var sp = f.pts.map(P); path(sp);
            var lit = f.top ? C.litTop : (Math.abs(f.n[0]) > Math.abs(f.n[1]) ? C.litSideX : C.litSideY);
            ctx.fillStyle = mix(f.top ? '#161514' : '#0F0E0D', lit, u); ctx.fill();
            litGrid(f, u);
            path(sp); ctx.strokeStyle = mix(mix(C.edge, '#9A9690', h), C.litEdge, u); ctx.lineWidth = 1.2 + 0.4 * u; ctx.lineJoin = 'round'; ctx.stroke();
          });
          var tf = s.faces[0]; label(NAMES[s.id], mean(tf.pts), [1, 0, 0], tf.fr.U * 0.7, mix(C.label, C.labelLit, u), s.id);
          var tq = tf.pts.map(P);
          pick.solids.push({ id: s.id, polys: polys, anchor: tq.reduce(function (m, q) { return q[0] > m[0] ? q : m; }), anchorL: tq.reduce(function (m, q) { return q[0] < m[0] ? q : m; }) });
          return;
        }
        var bb = s.bb, plates = [], n;
        if (s.slice) { n = 3; for (var pi = 0; pi < n; pi++) { var px = bb[0] + (bb[2] - bb[0]) * pi / (n - 1);
            plates.push({ pts: [[px, bb[1], bb[4]], [px, bb[3], bb[4]], [px, bb[3], bb[5]], [px, bb[1], bb[5]]], fr: { o: [px, bb[1], bb[4]], eu: [0, 1, 0], ev: [0, 0, 1], U: bb[3] - bb[1], V: bb[5] - bb[4] } }); } }
        else { n = 4; for (var pz = 0; pz < n; pz++) { var z = bb[4] + (bb[5] - bb[4]) * pz / (n - 1);
            plates.push({ pts: [[bb[0], bb[1], z], [bb[2], bb[1], z], [bb[2], bb[3], z], [bb[0], bb[3], z]], top: true, fr: { o: [bb[0], bb[1], z], eu: [1, 0, 0], ev: [0, 1, 0], U: bb[2] - bb[0], V: bb[3] - bb[1] } }); } }
        plates.forEach(function (f, i) {
          var outer = i === plates.length - 1, sp = f.pts.map(P);
          path(sp); ctx.globalAlpha = 0.3 + 0.12 * u; ctx.fillStyle = mix('#141311', '#D24A2F', u); ctx.fill(); ctx.globalAlpha = 1;
          if (outer) litGrid({ pts: f.pts, fr: f.fr }, u); else litGridLines(f, 0.45 * u);
          path(sp); ctx.strokeStyle = mix(mix(C.edge, '#9A9690', h), C.litEdge, u); ctx.lineWidth = outer ? 1.2 + 0.5 * u : 1 + 0.2 * u; ctx.lineJoin = 'round'; ctx.stroke();
        });
        var top = s.faces[0], at = mean(top.pts), eu = s.slice ? [0, 1, 0] : [1, 0, 0], maxL = s.slice ? top.fr.V * 0.78 : top.fr.U * 0.8;
        label(NAMES[s.id], at, eu, maxL * 0.85, mix(C.label, C.labelLit, u), s.id);
        var tp = top.pts.map(P), anchor = tp.reduce(function (m, q) { return q[0] > m[0] ? q : m; }), anchorL = tp.reduce(function (m, q) { return q[0] < m[0] ? q : m; });
        pick.solids.push({ id: s.id, polys: polys, anchor: anchor, anchorL: anchorL });
      });

      /* Helix cage */
      var ER = 1.35 * 1.25 * (1 + 0.13 * Math.sin(1.1 * clock)) /* smaller Helix nodes (toned down 2026-10-19) */, R3 = Math.sqrt(3) * ER, trim = ER * 1.45, k = cur.cage, hc = cur.hovCage;
      var ck = Math.max(k, hc, cur.intro || 0); // hovering the cage lights it orange, like selecting Helix
      var strutCol = mix(C.cage, C.cageLit, ck);
      var nodeCol = mix(C.cageNode, C.cageLit, ck);
      function occluded(q) { if (cageOnly) return false; /* no cubes drawn: nothing hides the cage */ for (var i = 0; i < S.length; i++) { if (S[i].see && !opt.solidBack) continue; /* see-through cubes don't hide the cage */ if (S[i].id === 'aquila' && cur.xf_aquila > 0.5) continue; /* unfolded: no solid block left */ if (blocks(S[i], q, cam.w)) return true; } return false; }
      /* depth cue (Helix/Draco two-tone depth): the nearer a stretch of cage is to the viewer, the lighter,
         heavier and more opaque it is; the far side fades back */
      var nodeDepths = Object.keys(CG.N).map(function (n) { return P(CG.N[n])[2]; });
      var dMin = Math.min.apply(0, nodeDepths), dMax = Math.max.apply(0, nodeDepths);
      function nearness(q) { return Math.max(0, Math.min(1, (P(q)[2] - dMin) / ((dMax - dMin) || 1))); }
      function visibleStroke(a, b, col, wid, dotted) {
        var L = Math.hypot.apply(0, sub(b, a)), n = Math.max(8, Math.ceil(L * F.k / 2.5));
        ctx.lineCap = 'round'; ctx.setLineDash(dotted ? [0.1, wid * 2.6] : []);
        for (var i = 0; i < n; i++) {
          var q0 = add(a, sub(b, a), i / n), q1 = add(a, sub(b, a), (i + 1) / n), mid = add(q0, sub(q1, q0), 0.5);
          if (occluded(mid)) continue;
          var t = nearness(mid), A = P(q0), B = P(q1), ga = ctx.globalAlpha;
          var dc = 1 - ck; /* depth shading only while the cage is grey: lit (orange) it is one flat colour, even width, full opacity */
          ctx.strokeStyle = mix(col, '#8E8B86', 0.55 * t * dc); ctx.lineWidth = wid * (0.9 + (0.7 * t - 0.35) * dc);
          ctx.globalAlpha = ga * (1 - 0.65 * (1 - t) * dc);
          ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.globalAlpha = ga;
        }
        ctx.setLineDash([]);
      }
      var cDepth = P(mean(Object.keys(CG.N).map(function (n) { return CG.N[n]; })))[2];
      var yw = opt.yaw * Math.PI / 180;
      function facing(q) { return (q[0] - 50) * Math.sin(yw) + (q[1] - 50) * Math.cos(yw); } // >0: on the side facing the viewer
      function isBack(q) { return P(q)[2] < cDepth - 0.5; }
      /* spine: one column through the middle of the platform, a spoke to each layer's inner corner */
      if (opt.spine && !cageOnly) {
        var sp0 = [50, 50, opt.floor != null ? opt.floor : -4], sp1 = [50, 50, 86], sw = Math.max(1.2, 0.4 * F.k);
        visibleStroke(sp0, sp1, '#535855', sw);
        S.forEach(function (s) {
          if (!s.product) return;
          var bb = s.bb, cx = Math.abs(bb[0] - 50) < Math.abs(bb[2] - 50) ? bb[0] : bb[2], cy = Math.abs(bb[1] - 50) < Math.abs(bb[3] - 50) ? bb[1] : bb[3];
          var zc = (bb[4] + bb[5]) / 2, j = [50, 50, zc];
          visibleStroke(j, [cx, cy, zc], '#535855', sw * 0.7);
          if (!occluded(j)) { var J = P(j); ctx.fillStyle = '#8E8B86'; ctx.beginPath(); ctx.arc(J[0], J[1], 2.2, 0, 7); ctx.fill(); }
        });
      }
      /* spine: a still vertical line from the back corner of the shared floor up to the pinned top node */
      if (!focus && !cageOnly && opt.pin && CG.N[opt.pin[0]] && CG.N[opt.pin[1]]) { // between the two pinned back corners
        var pTop = CG.N[opt.pin[0]], pBot = CG.N[opt.pin[1]];
        visibleStroke([pBot[0], pBot[1], pBot[2] + trim], [pTop[0], pTop[1], pTop[2] - trim], strutCol, Math.max(1.4, 0.5 * F.k));
      }
      /* styleLab (prototype, 2026-10-26): the Helix card's cage with an orange glass fill and nested inner cages, so the
         overlapping fills build up like Draco's stacked trays. Every setting comes from sty, changed live by api.setStyle. */
      var iconDrop = null, flatOuter = false;
      if (styleLab) {
        var NI = CG.N, keys0 = Object.keys(NI), cc0 = mean(keys0.map(function (n) { return NI[n]; })), tris = [], inner = [], lays = [1, 0.66, 0.36].slice(0, Math.max(1, Math.min(3, sty.layers | 0)));
        if (sty.open) keys0.forEach(function (n) { if (n[0] === 't' && (iconDrop == null || P(NI[n])[2] > P(NI[iconDrop])[2])) iconDrop = n; });
        flatOuter = sty.struts !== 'original';
        lays.forEach(function (sc, li) {
          var NL = {}; keys0.forEach(function (n) { NL[n] = add(cc0, sub(NI[n], cc0), sc); });
          function face(ks, top) {
            if (li === 0 && iconDrop && ks.indexOf(iconDrop) > -1) return;
            var ps = ks.map(function (k5) { return NL[k5]; }), fc = mean(ps), n5 = nrm(cross(sub(ps[1], ps[0]), sub(ps[2], ps[0])));
            if (dot(n5, sub(fc, cc0)) < 0) n5 = [-n5[0], -n5[1], -n5[2]];
            var f5 = dot(n5, nrm(cam.w)), front = f5 > 0;
            if ((sty.faces === 'front' && !front) || (sty.faces === 'back' && front)) return;
            var a5 = sty.fill * (sty.shade ? (front ? 0.6 + 0.8 * f5 + (top ? 0.25 : 0) : 0.45) : 1);
            tris.push({ pts: ps, z: P(fc)[2], a: Math.min(0.9, a5) });
          }
          for (var fi = 0; fi < 4; fi++) { var fj = (fi + 1) % 4; face(['b' + fi, 'b' + fj, 'm' + fi]); face(['b' + fj, 't' + fj, 'm' + fi]); face(['t' + fj, 't' + fi, 'm' + fi]); face(['t' + fi, 'b' + fi, 'm' + fi]); }
          face(['t0', 't1', 't2', 't3'], true); face(['b0', 'b1', 'b2', 'b3']);
          if (li > 0) inner.push(NL); /* inner cages: flat lines, a little lighter, drawn over the fill */
        });
        if (sty.fill > 0) {
          ctx.save(); ctx.globalCompositeOperation = sty.blend || 'source-over';
          tris.sort(function (x, y) { return x.z - y.z; }).forEach(function (tr) { path(tr.pts.map(P)); ctx.fillStyle = 'rgba(210,74,47,' + tr.a.toFixed(3) + ')'; ctx.fill(); });
          ctx.restore();
        }
        inner.forEach(function (NL) { ctx.save(); ctx.strokeStyle = sty.struts === 'grey' ? C.cage : C.cageLit; ctx.globalAlpha = 0.75; ctx.lineWidth = Math.max(0.8, 0.45 * F.k * sty.width); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; CG.E.forEach(function (e) { ctx.beginPath(); seg(NL[e[0]], NL[e[1]]); ctx.stroke(); }); ctx.restore(); });
        if (flatOuter) {
          ctx.save(); ctx.strokeStyle = sty.struts === 'grey' ? C.cage : C.cageLit; ctx.lineWidth = Math.max(1, 0.62 * F.k * sty.width); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          CG.E.forEach(function (e) { if (e[0] === iconDrop || e[1] === iconDrop) return; ctx.beginPath(); seg(NI[e[0]], NI[e[1]]); ctx.stroke(); pick.struts.push([P(NI[e[0]]), P(NI[e[1]])]); });
          ctx.restore();
        }
      }
      var usedNodes = {};
      if (!focus && !flatOuter) CG.E.forEach(function (e) {
        var A = CG.N[e[0]], B = CG.N[e[1]], d = nrm(sub(B, A)), a2 = add(A, d, trim), b2 = add(B, d, -trim);
        if (opt.openFront && facing(add(A, sub(B, A), 0.5)) > 0) return;
        if (opt.drop && (opt.drop.indexOf(e[0]) > -1 || opt.drop.indexOf(e[1]) > -1)) return;
        if (iconDrop && (e[0] === iconDrop || e[1] === iconDrop)) return;
        usedNodes[e[0]] = usedNodes[e[1]] = 1;
        var back = opt.backDotted && isBack(add(A, sub(B, A), 0.5));
        visibleStroke(a2, b2, strutCol, back ? Math.max(1.4, 0.42 * F.k) : Math.max(1.6, 0.62 * F.k), back);
        pick.struts.push([P(a2), P(b2)]);
      });
      if (!focus && !(styleLab && !sty.nodes)) Object.keys(CG.N).forEach(function (key, ni) {
        if (key === iconDrop) return;
        if (!flatOuter && (opt.openFront || opt.drop) && !usedNodes[key]) return;
        var spin = opt.pin && opt.pin.indexOf(key) > -1 ? 0 : clock, c = CG.N[key], r1 = 0.6 + ni * 1.37 + spin * 0.35, r2 = 0.3 + ni * 0.91 + spin * 0.27, r3 = ni * 0.53 + spin * 0.19;
        function rot(v) {
          var x = v[0], y = v[1], z = v[2], t;
          t = y * Math.cos(r1) - z * Math.sin(r1); z = y * Math.sin(r1) + z * Math.cos(r1); y = t;
          t = x * Math.cos(r2) + z * Math.sin(r2); z = -x * Math.sin(r2) + z * Math.cos(r2); x = t;
          t = x * Math.cos(r3) - y * Math.sin(r3); y = x * Math.sin(r3) + y * Math.cos(r3); x = t;
          return [x, y, z];
        }
        var V = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(function (v) { return add(c, rot(v), R3); });
        var backNode = opt.backDotted && isBack(c);
        ctx.globalAlpha = backNode ? 0.55 : 1;
        [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5]].forEach(function (e) { visibleStroke(V[e[0]], V[e[1]], nodeCol, Math.max(0.8, 0.2 * F.k)); });
        ctx.globalAlpha = 1;
        pick.nodes.push(P(c));
      });

      /* Helix selected: the neural network grows (from the Helix animation's memory network). New joints are minted on the
         cage's faces, lines draw in as a chain from the lit end to the new one, then short signals run along the network and
         the cage. Clicking off Helix runs the chain backwards at a slower pace, last line first. */
      if (opt.helixNet) {
        var NET = []; /* no network draw-in for now (tried 2026-10-08, removed): only the signals run, along the cage's struts. Earlier list: [['t0','x0'],['x0','t1'],['x0','t3'],['t1','x1'],['x1','b2'],['t3','x2'],['x2','b2']] */
        var LINE_T = 0.32, NET_END = Math.max(0.6, 0.25 + (NET.length - 1) * 0.22 + LINE_T); /* with no lines, signals still fade in over about half a second */
        var dtn = netLast == null ? 0 : Math.max(0, Math.min(0.1, clock - netLast)); netLast = clock;
        if (reduce) netT = selected === 'helix' ? NET_END : 0;
        else netT = Math.max(0, Math.min(NET_END, netT + dtn * (selected === 'helix' || hover === 'helix' ? 1 : -2.5))); /* removal is quick: about half a second */
        if (netT > 0) {
          var NN = CG.N, avg = function (ks) { return mean(ks.map(function (q) { return NN[q]; })); };
          var XN = { x0: avg(['t1', 't3']), x1: avg(['t1', 'm1', 'b1']), x2: avg(['t3', 'm2', 'b3']) }; /* minted joints ride the drifting cage */
          var nodeAt = function (q) { return XN[q] || NN[q]; }, isNew = function (q) { return !!XN[q]; };
          var segK = function (i) { var t = (netT - (0.25 + i * 0.22)) / LINE_T; t = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - t, 3); };
          var xA = {}, netW = Math.max(1.3, 0.5 * F.k), netCol = C.cageLit;
          NET.forEach(function (sg, i) {
            var k2 = segK(i); if (k2 <= 0) return;
            var from2 = isNew(sg[1]) || !isNew(sg[0]) ? sg[0] : sg[1], to2 = from2 === sg[0] ? sg[1] : sg[0]; /* draw from the lit end */
            if (isNew(to2)) xA[to2] = Math.max(xA[to2] || 0, k2);
            var A2 = nodeAt(from2), B2 = nodeAt(to2), d2 = nrm(sub(B2, A2)), a3 = add(A2, d2, trim), b3 = add(B2, d2, -trim);
            visibleStroke(a3, add(a3, sub(b3, a3), k2), netCol, netW);
          });
          Object.keys(XN).forEach(function (q, qi) { /* the minted joints: octahedra that fade in as the first line reaches them */
            var a4 = xA[q] || 0; if (a4 <= 0.02) return;
            var c4 = XN[q], s4 = ER * (0.55 + 0.45 * a4), r1 = qi * 1.3 + clock * 0.35, r2 = qi * 0.7 + clock * 0.27;
            var V4 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(function (v) {
              var x = v[0], y = v[1], z = v[2], t5;
              t5 = y * Math.cos(r1) - z * Math.sin(r1); z = y * Math.sin(r1) + z * Math.cos(r1); y = t5;
              t5 = x * Math.cos(r2) + z * Math.sin(r2); z = -x * Math.sin(r2) + z * Math.cos(r2); x = t5;
              return add(c4, [x, y, z], s4 * Math.sqrt(3)); });
            ctx.globalAlpha = a4;
            [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5]].forEach(function (e5) { visibleStroke(V4[e5[0]], V4[e5[1]], netCol, Math.max(0.8, 0.2 * F.k)); });
            ctx.globalAlpha = 1;
          });
          /* signals: short bright streaks running along the finished network lines and the cage's struts */
          var sigA = Math.max(0, Math.min(1, (netT - (NET_END - 0.4)) / 0.4)) * (selected === 'helix' || hover === 'helix' ? 1 : netT / NET_END); if (!sigOn) sigA = 0;
          if (sigA > 0.01 && !reduce) {
            var wires = NET.map(function (sg) { return [nodeAt(sg[0]), nodeAt(sg[1])]; });
            CG.E.forEach(function (e) { if (opt.drop && (opt.drop.indexOf(e[0]) > -1 || opt.drop.indexOf(e[1]) > -1)) return; if (iconDrop && (e[0] === iconDrop || e[1] === iconDrop)) return; wires.push([NN[e[0]], NN[e[1]]]); });
            ctx.save(); ctx.lineCap = 'round';
            wires.forEach(function (w, i) {
              var Pd = 1.4 + ((i * 7) % 6) * 0.22, ph = ((i * 0.617) % 1) * Pd, D = 0.55, cc = (clock + ph) % Pd; if (cc > D) return;
              var u = cc / D, dir = i % 3 === 0 ? -1 : 1, u0 = dir > 0 ? u : 1 - u, u1 = Math.max(0, Math.min(1, u0 - dir * 0.12));
              var d6 = nrm(sub(w[1], w[0])), a6 = add(w[0], d6, trim), b6 = add(w[1], d6, -trim);
              var pA = add(a6, sub(b6, a6), u0), pB = add(a6, sub(b6, a6), u1); if (occluded(pA)) return;
              var al = Math.pow(Math.sin(Math.PI * u), 0.6) * sigA, qA = P(pA), qB = P(pB);
              ctx.globalAlpha = 0.95 * al; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = Math.max(1.6, 0.7 * F.k); ctx.beginPath(); ctx.moveTo(qB[0], qB[1]); ctx.lineTo(qA[0], qA[1]); ctx.stroke();
              ctx.globalAlpha = al; ctx.fillStyle = '#D24A2F'; ctx.beginPath(); ctx.arc(qA[0], qA[1], Math.max(1.6, 0.5 * F.k), 0, 7); ctx.fill();
            });
            ctx.restore(); ctx.globalAlpha = 1;
          }
        }
      }

      /* hover: short streaks run along the hovered product's edges. Glass cases show all 12 edges; solid blocks only their visible ones.
         Orange for launched products, a faint grey for the coming-soon ones */
      if (!reduce) S.forEach(function (s) {
        if (!s.product) return; var ha = cur['hov_' + s.id] || 0; if (ha < 0.02) return;
        var b = s.bb, Q = function (i) { return [i & 1 ? b[2] : b[0], i & 2 ? b[3] : b[1], i & 4 ? b[5] : b[4]]; };
        var E12 = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
        if (s.cube === 'block') { var mid = mean([Q(0), Q(7)]); E12 = E12.filter(function (e) { var m = mean([Q(e[0]), Q(e[1])]), dn = sub(m, mid); return s.faces.some(function (f) { return vis(f) && dot(f.n, dn) > 0.1 && Math.abs(dot(f.n, sub(m, f.pts[0]))) < 1e-6; }); }); }
        var soon = UPCOMING.indexOf(s.id) > -1, col = soon ? '#8E8B86' : '#D24A2F', head = soon ? '#C9C6C0' : '#D24A2F', amax = soon ? 0.55 : 0.95;
        ctx.save(); ctx.lineCap = 'round';
        E12.forEach(function (e, i) {
          var Pd = 1.1 + ((i * 5) % 7) * 0.13, ph = ((i * 0.383) % 1) * Pd, D = 0.6, cc = (clock + ph) % Pd; if (cc > D) return;
          var u = cc / D, dir = i % 2 ? -1 : 1, u0 = dir > 0 ? u : 1 - u, u1 = Math.max(0, Math.min(1, u0 - dir * 0.22));
          var A = Q(e[0]), B = Q(e[1]), pA = add(A, sub(B, A), u0), pB = add(A, sub(B, A), u1);
          var al = Math.pow(Math.sin(Math.PI * u), 0.6) * ha * amax, qA = P(pA), qB = P(pB);
          ctx.globalAlpha = al; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.6, 0.6 * F.k); ctx.beginPath(); ctx.moveTo(qB[0], qB[1]); ctx.lineTo(qA[0], qA[1]); ctx.stroke();
          ctx.fillStyle = head; ctx.beginPath(); ctx.arc(qA[0], qA[1], Math.max(1.5, 0.45 * F.k), 0, 7); ctx.fill();
        });
        ctx.restore(); ctx.globalAlpha = 1;
      });

      /* Option B: a still HELIX tag (icon + name) tied to the cage's pinned top joint by a fixed callout line */
      if (opt.helixTag && !cageOnly && opt.pin && CG.N[opt.pin[0]]) {
        var rest = opt.build({ aquila: 0, orion: 0, andromeda: 0, draco: 0 }).C.N, hA = P(add(CG.N.t0, sub(CG.N.t1, CG.N.t0), 0.82)), hR = P(add(rest.t0, sub(rest.t1, rest.t0), 0.82)), /* the dot rides the live strut; the tag is placed from the rest pose */ /* on the top edge, near the upper right: the callout climbs away from the cage, so it crosses nothing */ cageR = Math.max.apply(0, Object.keys(rest).map(function (n) { return P(rest[n])[0]; })), hs = Math.max(0.8, Math.min(1.2, W / 900)), hk = Math.max(hover === 'helix' ? 1 : k, cur.intro || 0), hc2 = mix('#8E8B86', C.cageLit, Math.max(hk, 0)), hl = mix('#5C5A55', C.cageLit, hk);
        var hy1 = hR[1] - 40 * hs, hx1 = hR[0] + 40 * hs, hx2 = Math.max(hx1 + 40 * hs, cageR + 36 * hs), hfs = 12 * hs, hisz = 16 * hs;
        if (!F.helixTag) { /* sweep: sample the drifting cage over its full cycle, then lift / push the tag until nothing the cage can reach touches it */
          var cloud = [], E2 = opt.build({ aquila: 0, orion: 0, andromeda: 0, draco: 0 }).C.E;
          for (var ts = 0; ts < 175; ts += 0.7) { var Nn = opt.build({ aquila: 0, orion: 0, andromeda: 0, draco: 0 }).C.N; drift(Nn, ts);
            E2.forEach(function (e) { if (!Nn[e[0]] || !Nn[e[1]] || (opt.drop && (opt.drop.indexOf(e[0]) > -1 || opt.drop.indexOf(e[1]) > -1))) return; for (var f2 = 0; f2 <= 12; f2++) cloud.push(P(add(Nn[e[0]], sub(Nn[e[1]], Nn[e[0]]), f2 / 12))); });
            Object.keys(Nn).forEach(function (n) { cloud.push(P(Nn[n])); }); }
          cloud = cloud.filter(function (q) { return q[0] > hx1 - 40 && q[1] < hA[1] + 80; }); /* only the cage's upper right matters */
          var gap = 10 * hs, hit = function (x0, x1, y0, y1) { return cloud.some(function (q) { return q[0] > x0 - gap && q[0] < x1 + gap && q[1] > y0 - gap && q[1] < y1 + gap; }); };
          var tw = hisz + 7 * hs + 70 * hs, y = hy1, x2 = hx2;
          for (var it = 0; it < 80; it++) {
            x2 = hx1 + 40 * hs; while (hit(x2, x2 + 8 * hs + tw, y - 10 * hs, y + 10 * hs)) x2 += 4; /* label right of the cage at this height */
            if (!hit(hx1, x2, y - 1, y + 1)) break; y -= 4; /* the callout's flat run clears the cage too, else go higher */
          }
          F.helixTag = { y: y, x2: x2 };
        }
        hy1 = F.helixTag.y; hx2 = F.helixTag.x2;
        ctx.save(); ctx.strokeStyle = hl; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(hA[0], hA[1]); ctx.lineTo(hx1, hy1); ctx.lineTo(hx2, hy1); ctx.stroke(); ctx.fillStyle = hl; ctx.beginPath(); ctx.arc(hA[0], hA[1], 2, 0, 7); ctx.fill();
        var HI = window.PRODUCT_ICONS && PRODUCT_ICONS.helix, hix = hx2 + 8 * hs;
        if (HI) { ctx.save(); ctx.translate(hix, hy1 - hisz / 2); ctx.scale(hisz / 32, hisz / 32); ctx.strokeStyle = hc2; ctx.lineWidth = 1.6; ctx.lineCap = HI.sharp ? 'butt' : 'round'; ctx.lineJoin = HI.sharp ? 'miter' : 'round'; (HI.img ? ctx.drawImage(HI.img, 0, 0, 32, 32) : HI.s.forEach(function (d) { ctx.stroke(new Path2D(d)); })); ctx.fillStyle = hc2; (HI.q || []).forEach(function (q) { ctx.fillRect(q[0], q[1], q[2], q[2]); }); ctx.restore(); }
        ctx.font = '400 ' + hfs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = 3 * hs + 'px';
        ctx.fillStyle = hc2; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('HELIX', hix + hisz + 7 * hs, hy1);
        var hw = ctx.measureText('HELIX').width;
        if (opt.tags) { ctx.font = '400 ' + (11.5 * hs) + 'px "Host Grotesk Variable", system-ui, sans-serif'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; ctx.fillStyle = '#8E8B86'; ctx.fillText(TAG_DESC.helix, hix, hy1 + 17 * hs); }
        ctx.restore();
        pick.tags = [{ id: 'helix', x0: hx1, y0: hy1 - 14 * hs, x1: hix + hisz + 7 * hs + hw + 6, y1: hy1 + 14 * hs }];
      } else pick.tags = [];

      /* Alt B: a still tag for each product layer (anchored to its resting position), left or right of the cage */
      if (opt.tags) {
        var restB = opt.build({ aquila: 0, orion: 0, andromeda: 0, draco: 0 }), rN = restB.C.N, ts = Math.max(0.8, Math.min(1.2, W / 900));
        var xs = Object.keys(rN).map(function (n) { return P(rN[n])[0]; }), cL = Math.min.apply(0, xs), cR = Math.max.apply(0, xs), cMid = (cL + cR) / 2;
        var items = restB.S.filter(function (sb) { return sb.product; }).map(function (sb) {
          var tp = sb.faces[0].pts.map(P), cxp = tp.reduce(function (m, q) { return m + q[0] / tp.length; }, 0), left = cxp < cMid;
          var an = tp.reduce(function (m, q) { return left ? (q[0] < m[0] ? q : m) : (q[0] > m[0] ? q : m); });
          return { id: sb.id, left: left, a: an, ly: an[1] };
        });
        [true, false].forEach(function (side) { // keep tags on one side from colliding
          var grp = items.filter(function (it) { return it.left === side; }).sort(function (p1, p2) { return p1.a[1] - p2.a[1]; }), prev = -1e9;
          grp.forEach(function (it) { it.ly = Math.max(it.a[1] - 12 * ts, prev + 52 * ts); prev = it.ly; });
        });
        items.forEach(function (it) {
          var on = selected === it.id || (hover === it.id && HOVER_TAGS.indexOf(it.id) > -1), col = on ? C.dot : '#C9C6C1', lc = on ? C.dot : '#5C5A55', dir = it.left ? -1 : 1;
          var tx = it.left ? cL - 34 * ts : cR + 34 * ts, jx = it.a[0] + dir * 22 * ts, fs = 12 * ts, isz = 15 * ts;
          ctx.save(); ctx.globalAlpha = 1 - 0.75 * Math.max(it.id === 'aquila' ? 0 : (cur.xf_aquila || 0), it.id === 'draco' ? 0 : (cur.xf_draco || 0), it.id === 'orion' ? 0 : (cur.xf_orion || 0), it.id === 'andromeda' ? 0 : (cur.xf_andromeda || 0));
          ctx.strokeStyle = lc; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(it.a[0], it.a[1]); ctx.lineTo(jx, it.ly); ctx.lineTo(tx - dir * 6 * ts, it.ly); ctx.stroke();
          ctx.fillStyle = lc; ctx.beginPath(); ctx.arc(it.a[0], it.a[1], 2, 0, 7); ctx.fill();
          ctx.font = '400 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = 3 * ts + 'px';
          var nm = NAMES[it.id], nw = ctx.measureText(nm).width, IC2 = window.PRODUCT_ICONS && PRODUCT_ICONS[it.id];
          var ix = it.left ? tx - nw - isz - 7 * ts : tx, nx = ix + isz + 7 * ts;
          if (IC2) { ctx.save(); ctx.translate(ix, it.ly - isz / 2); ctx.scale(isz / 32, isz / 32); if (IC2.rot) { ctx.translate(16, 16); ctx.rotate(IC2.rot * Math.PI / 180); ctx.translate(-16, -16); } ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; (IC2.img ? ctx.drawImage(IC2.img, 0, 0, 32, 32) : IC2.s.forEach(function (d) { ctx.stroke(new Path2D(d)); })); ctx.fillStyle = col; IC2.f.forEach(function (q) { ctx.beginPath(); ctx.arc(q[0], q[1], 1.6, 0, 7); ctx.fill(); }); ctx.restore(); }
          ctx.fillStyle = col; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(nm, nx, it.ly);
          ctx.font = '400 ' + (11.5 * ts) + 'px "Host Grotesk Variable", system-ui, sans-serif'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
          ctx.fillStyle = '#8E8B86'; ctx.textAlign = it.left ? 'right' : 'left'; ctx.fillText(TAG_DESC[it.id], it.left ? tx : ix, it.ly + 17 * ts);
          ctx.restore();
          pick.tags.push({ id: it.id, x0: Math.min(ix, tx) - 4 - (it.left ? 60 * ts : 0), y0: it.ly - 14 * ts, x1: Math.max(nx + nw, tx) + 4 + (it.left ? 0 : 60 * ts), y1: it.ly + 26 * ts });
        });
      }

      /* spotlight: while Aquila is unfolded in the centre, everything else (layers, floor, Helix cage) drops back */
      var xfA = Math.max(cur.xf_aquila || 0, cur.xf_draco || 0, cur.xf_orion || 0, cur.xf_andromeda || 0);
      if (xfA > 0.001) {
        var sc = P(add([50, 50, 46], cam.w, 30)), r0 = Math.min(W, H) * 0.12, r1 = Math.max(W, H) * 0.65;
        var gr = ctx.createRadialGradient(sc[0], sc[1], r0, sc[0], sc[1], r1);
        gr.addColorStop(0, 'rgba(5,5,5,' + (0.55 * xfA) + ')'); gr.addColorStop(1, 'rgba(5,5,5,' + (0.82 * xfA) + ')');
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      }
      deferred.forEach(function (fn) { fn(); }); // the unfolded Aquila, above the dimmed scene
      /* Draco / Orion / Andromeda overlay: large icon, name in orange, then the page's copy (same layout as Aquila's) */
      ['draco', 'orion', 'andromeda'].forEach(function (pid) {
        var t = cur['xf_' + pid] || 0; if (t < 0.01) return;
        var la2 = clamp01((t - 0.15) / 0.45), yw2 = opt.yaw * Math.PI / 180, R2 = nrm([Math.cos(yw2), -Math.sin(yw2), 0]), Up2 = nrm(cross(cam.w, R2));
        if (P(add([50, 50, 46], Up2))[1] > P([50, 50, 46])[1]) Up2 = Up2.map(function (x) { return -x; });
        var m0 = add(add([50, 50, 46], cam.w, 30), Up2, 24), fsz = Math.max(13, 19 * Math.min(1, W / 760)), isz = fsz * 3;
        var top = P(add(add(m0, cam.w, 4), Up2, 9.2))[1], cx2 = P(m0)[0], titleY = top + isz + 16 + fsz * 0.5;
        var IC = window.PRODUCT_ICONS && PRODUCT_ICONS[pid];
        ctx.save(); ctx.globalAlpha = la2; ctx.strokeStyle = C.dot; ctx.fillStyle = C.dot;
        if (IC) { ctx.save(); ctx.translate(cx2 - isz / 2, top); ctx.scale(isz / 32, isz / 32); if (IC.rot) { ctx.translate(16, 16); ctx.rotate(IC.rot * Math.PI / 180); ctx.translate(-16, -16); } ctx.lineWidth = 1.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; (IC.img ? ctx.drawImage(IC.img, 0, 0, 32, 32) : IC.s.forEach(function (d) { ctx.stroke(new Path2D(d)); })); IC.f.forEach(function (q) { ctx.beginPath(); ctx.arc(q[0], q[1], 1.4, 0, 7); ctx.fill(); }); ctx.restore(); }
        ctx.font = '400 ' + fsz + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '4px';
        ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.fillText(NAMES[pid], cx2 + 2, titleY); ctx.restore();
        spot = { x: cx2, y: titleY + fsz * 0.5 + 10, a: la2, id: pid };
      });
      if (opts.onSpot) opts.onSpot(spot);

      /* leader from the selected layer to the card (Helix callout style) */
      if (SHOW_LEADER && cr && !running) {
        var A;
        if (selected === 'helix') A = P(CG.N[cardLeft ? 'm3' : opt.anchorNode]);
        else { var target = selected === 'platform' ? 'draco' : selected, ps = pick.solids.filter(function (x) { return x.id === target; })[0]; /* The Platform points at the top layer */ A = ps && (cardLeft ? ps.anchorL : ps.anchor); }
        if (A && cardLeft) { // card on the left: lead-in leftward, 45° jog, tail into the card's right edge
          var lx = cr.right - vr.left, ly = Math.max(cr.top - vr.top + 34, Math.min(cr.bottom - vr.top - 34, A[1])), lt = 18, lr = Math.abs(A[1] - ly), lx1 = Math.min(A[0] - 10, lx + lt + lr);
          ctx.strokeStyle = C.lead; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(lx1, A[1]);
          ctx.lineTo(Math.max(lx + lt, lx1 - lr), ly); ctx.lineTo(lx, ly); ctx.stroke();
          ctx.fillStyle = C.lead; ctx.beginPath(); ctx.arc(A[0], A[1], 2.5, 0, 7); ctx.fill();
        } else if (A) {
          var cx = cr.left - vr.left, cy = Math.max(cr.top - vr.top + 34, Math.min(cr.bottom - vr.top - 34, A[1])), tail = 18, rise = A[1] - cy, x1 = Math.max(A[0] + 10, cx - tail - Math.abs(rise));
          ctx.strokeStyle = C.lead; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(x1, A[1]);
          ctx.lineTo(Math.min(cx - tail, x1 + Math.abs(rise)), cy); ctx.lineTo(cx, cy); ctx.stroke();
          ctx.fillStyle = C.lead; ctx.beginPath(); ctx.arc(A[0], A[1], 2, 0, 7); ctx.fill();
        }
      }
    }

    function hitTest(x, y) {
      for (var tg = 0; tg < (pick.tags || []).length; tg++) { var T = pick.tags[tg]; if (x >= T.x0 && x <= T.x1 && y >= T.y0 && y <= T.y1) return T.id; }
      for (var i = pick.solids.length - 1; i >= 0; i--) {
        var s = pick.solids[i];
        for (var j = 0; j < s.polys.length; j++) if (inPoly(x, y, s.polys[j])) return s.id;
        var rp2 = (pick.rest || {})[s.id] || []; for (var j2 = 0; j2 < rp2.length; j2++) if (inPoly(x, y, rp2[j2])) return s.id; /* its resting outline counts too */
      }
      for (var n = 0; n < pick.nodes.length; n++) if (Math.hypot(x - pick.nodes[n][0], y - pick.nodes[n][1]) < 12) return 'helix';
      for (var m = 0; m < pick.struts.length; m++) if (segDist(x, y, pick.struts[m][0], pick.struts[m][1]) < 6) return 'helix';
      return null;
    }
    function local(e) { var r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    canvas.addEventListener('pointermove', function (e) {
      var p = local(e), id = hitTest(p[0], p[1]);
      canvas.style.cursor = id ? 'pointer' : 'default';
      if (id && id !== 'helix') introOn = false; /* first time they point at another product, Helix lets go */
      if (id !== hover) { hover = id; targets(); animate(); }
    });
    canvas.addEventListener('pointerleave', function () { if (hover) { hover = null; targets(); animate(); } canvas.style.cursor = 'default'; });
    canvas.addEventListener('click', function (e) {
      var p = local(e), id = hitTest(p[0], p[1]) || 'platform';
      api.select(id); if (opts.onSelect) opts.onSelect(id);
    });

    var api = {
      setStyle: function (o) { for (var k in o) sty[k] = o[k]; draw(); }, getStyle: function () { return JSON.parse(JSON.stringify(sty)); },
      hover: function (id) { if (id === hover) return; hover = id || null; if (id && id !== 'helix') introOn = false; targets(); animate(); },
      signals: function (v) { sigOn = !!v; animate(); },
      select: function (id) { if (id === selected) return; if (id !== 'helix') { introOn = false; } /* a real change of selection ends the intro */ selected = id; targets(); animate(); },
      setOption: function (o) { option = OPTIONS[o] ? o : 'a'; fitCache = null; targets(); animate(); draw(); },
      redraw: function () { fitCache = null; draw(); },
      setSpotHeight: function (h) { if (h && Math.abs(h - spotH) > 1) { spotH = h; draw(); } }, // height of the page's copy + button block,
      /* screen centre of a layer, relative to the canvas (used for the zoom into a product) */
      centre: function (id) { var ps = pick.solids.filter(function (x) { return x.id === id; })[0]; if (!ps) return null;
        var all = [].concat.apply([], ps.polys); return [all.reduce(function (m, q) { return m + q[0]; }, 0) / all.length, all.reduce(function (m, q) { return m + q[1]; }, 0) / all.length]; },
      /* review/debug: render a frozen state, e.g. {sel:'aquila', xf_aquila:0.5} */
      freeze: function (v) { if (v.sel) selected = v.sel; targets(); for (var k in tgt) { cur[k] = from[k] = tgt[k]; } for (var k2 in v) if (k2 !== 'sel') cur[k2] = from[k2] = tgt[k2] = v[k2]; t0 = -1e9; reduce = true; draw(); }
    };
    var rt; new ResizeObserver(function () { clearTimeout(rt); rt = setTimeout(api.redraw, 50); }).observe(root);
    draw(); if (document.fonts) document.fonts.ready.then(api.redraw);
    (window.__poRedraws = window.__poRedraws || []).push(api.redraw); /* the color lab redraws every product graphic when a setting changes */
    return api;
  }

  /* color lab hook (2026-10-29), the same rules as the control plane's tuned(): every orange fill and line recolored and
     re-weighted from window.__poTune { cube, flat, line, lineA, detailA, fill, fillA }; greys and whites untouched */
  var TCOL = {};
  function tcol(s) { var c = TCOL[s], m; if (c !== undefined) return c;
    if (s[0] === '#' && s.length === 7) c = [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16), 1];
    else if ((m = s.match(/^rgba?\(([^)]+)\)$/))) { var p = m[1].split(',').map(parseFloat); c = [p[0], p[1], p[2], p[3] == null ? 1 : p[3]]; } else c = null;
    return (TCOL[s] = c); }
  window.__poTuneHook = window.__poTuneHook || function (c, t, fn) {
    var k = t.cube == null ? 1 : +t.cube, fl = !!t.flat, LT = t.line ? tcol(t.line) : null, FT = t.fill ? tcol(t.fill) : null,
      la = t.lineA == null ? 1 : +t.lineA, da = t.detailA == null ? 1 : +t.detailA, fA = t.fillA == null ? 1 : +t.fillA, SO = !!t.solid;
    if (SO) { LT = LT || [210, 74, 47, 1]; } /* Single-layer glass: lines in Primary, see-through fills Primary at 0.4 with no build-up */
    if (k === 1 && !fl && !SO && !LT && !FT && la === 1 && da === 1 && fA === 1) { fn(); return; }
    var f0 = c.fill, s0 = c.stroke, sc = function (v) { return Math.round(Math.max(0, Math.min(255, v * k))); };
    var orange = function (q) { return q[0] >= 90 && q[0] > q[1] * 1.5 && q[0] > q[2] * 1.5; }, rgb = function (q) { return sc(q[0]) + ',' + sc(q[1]) + ',' + sc(q[2]); };
    c.fill = function () { var st = c.fillStyle, q = typeof st === 'string' ? tcol(st) : null; if (!q || !orange(q)) return f0.apply(c, arguments);
      if (SO && q[3] * c.globalAlpha < 0.999) { var ga0 = c.globalAlpha, op0 = c.globalCompositeOperation; c.fillStyle = 'rgb(' + rgb([84, 30, 19]) + ')'; c.globalAlpha = ga0 > 0.02 ? 1 : ga0; c.globalCompositeOperation = 'lighten'; f0.apply(c, arguments); c.globalAlpha = ga0; c.globalCompositeOperation = op0; c.fillStyle = st; return; } /* Single-layer glass: every see-through fill is Primary at 40% (premixed: #541E13) and overlaps never add up, as in the Exploded Stack SVG */
      var src = FT || q, a = Math.min(1, q[3] * fA), ea = a * c.globalAlpha;
      if (fl && ea < 0.999) { var ga = c.globalAlpha, op = c.globalCompositeOperation; c.fillStyle = 'rgb(' + sc(src[0] * ea) + ',' + sc(src[1] * ea) + ',' + sc(src[2] * ea) + ')'; c.globalAlpha = 1; c.globalCompositeOperation = 'lighten'; f0.apply(c, arguments); c.globalAlpha = ga; c.globalCompositeOperation = op; }
      else { c.fillStyle = 'rgba(' + rgb(src) + ',' + a + ')'; f0.apply(c, arguments); }
      c.fillStyle = st; };
    c.stroke = function () { var st = c.strokeStyle, q = typeof st === 'string' ? tcol(st) : null; if (!q || !orange(q)) return s0.apply(c, arguments);
      var src = LT || q, a = Math.min(1, q[3] * la * (c.lineWidth < 1.05 ? da : 1));
      c.strokeStyle = 'rgba(' + rgb(src) + ',' + a + ')'; s0.apply(c, arguments); c.strokeStyle = st; };
    try { fn(); } finally { delete c.fill; delete c.stroke; } };
  window.PlatformExplorer = { mount: mount };
})();

;
/* proto L17399 */
/* assets/product-overview/stack-explorer-lattice.js?v=110924113c */
/* Snapshot of the tech stack engine as of v170 (2026-10-13): 12x12 lattice on tops and sides, dashed zones. */
/* "How we fit in your tech stack" illustration, one layer at a time, in the house style.
   Three exploded isometric planes; the camera sits on one (default: the Alterion control plane) and the neighbors
   peek in faintly above and below. Clicking a neighbor (or its hint at the edge) moves the camera to it.
   01 Where your agents run: a grey plane with five zones, each with our own line drawing of what runs there
      (container wheels, serverless function blocks, SaaS app windows, ghosted shadow agents, a laptop and a monitor),
      agents standing in them and an orange Alterion connector at the front of each.
   02 Alterion control plane: the lit orange plane with its lattice; gateway, governance and three engines as glass blocks.
   03 Your existing tools: a grey plane with three solid blocks.
   Lanes run from the connectors down into the gateway and from the engines into your systems; signals travel along them.
   StackExplorer.mount(root, {onSelect}) -> {select(id), redraw()} */
(function () {
  var S = 100, T = 6, T0 = 6, Z = { systems: 0, plane: 95, agents: 190 }, IDS = ['agents', 'plane', 'systems'];
  var TITLES = { agents: ['01', 'Where your agents run'], plane: ['02', 'Alterion control plane'], systems: ['03', 'Your existing tools'] };
  var ZONES = [ // [x, y, w, d, label, kind]
    [5, 6, 27, 27, 'Containerized agents', 'containers'], [36.5, 6, 27, 27, 'Serverless agents', 'serverless'], [68, 6, 27, 27, 'SaaS & third-party agents', 'saas'],
    [20, 60, 27, 27, 'Shadow agents', 'shadow'], [53, 60, 27, 27, 'Endpoint agents', 'endpoints']];
  var ZONES_A = ZONES, ZONES_B = [ /* proposed (2026-11-09): five on the face like a die, two at the back, one in the middle, two at the front, so their tags overlap less */
    [9, 7, 27, 27, 'Containerized agents', 'containers'], [36.5, 36.5, 27, 27, 'Serverless agents', 'serverless'], [64, 7, 27, 27, 'SaaS & third-party agents', 'saas'],
    [9, 66, 27, 27, 'Shadow agents', 'shadow'], [64, 66, 27, 27, 'Endpoint agents', 'endpoints']];
  var ZONES_C = [ /* 2026-11-12: zoom version, one agent in each corner of the slab and one in the center (user, 2026-11-12).
       Centers solved from screen offsets (±26 across, ±31 down) back onto the plane */
    [7, 7, 22, 22, 'Containerized agents', 'containers'], [71, 7, 22, 22, 'SaaS & third-party agents', 'saas'], [39, 39, 22, 22, 'Serverless agents', 'serverless'],
    [7, 71, 22, 22, 'Shadow agents', 'shadow'], [71, 71, 22, 22, 'Endpoint agents', 'endpoints']]; /* corners moved in a little (was 2 / 76), 2026-11-12 */
  var PROP_TAG_POS = {"Containerized agents": {"t": [0, -3]}, "Serverless agents": {"t": [0, -9]}, "SaaS & third-party agents": {"t": [0, -6]}, "Shadow agents": {"t": [0, -6]}, "Endpoint agents": {"t": [0, -6]}}; /* die layout: every tag straight above its agent, no overlaps, every stem at least 20px */
  var STACK_TAG_POS = {"Containerized agents": {"t": [-44.91, -3.73]}, "Serverless agents": {"t": [-30, 0]}, "SaaS & third-party agents": {"t": [37.43, -22]}, "Shadow agents": {"t": [-25.91, -8.98]}, "Endpoint agents": {"t": [8.58, -8.98]}, "Gateway": {"t": [-35.93, 4.94], "p": [[0, -11.31]]}, "Threat Engine (SLMs)": {"t": [-39.37, 56.27], "e": [-9.87, 19.74]}, "Policy Engine": {"t": [33.67, 67.56], "e": [-9.82, 19.78], "p": [[-9.82, 37.47]]}, "Eval Engine": {"t": [22.21, 5.56], "e": [9.52, 11.1], "p": [[24.58, 11.1]]}, "GRC System": {"t": [0, -4.02]}, "SIEM & SOAR": {"t": [0, -8.54]}}; /* control plane laid out in Figma; agent estate on straight stems at about the Existing tools height; Existing tools staggered just enough at 13px (2026-11-05); SaaS above Serverless on the taller stem, Serverless short and to the left so neither stem crosses a tag (2026-11-09) */ /* Stack view tag offsets picked in the slab tuner: { 'Tag name': [dx, dy] } in drawing units */
  var BLOCKS = [[8, 10, 20, 80, 20, 'Gateway'], [36, 10, 56, 26, 12, 'Governance'], [36, 52, 16, 38, 17, 'Threat Engine (SLMs)'], [56, 52, 16, 38, 17, 'Policy Engine'], [76, 52, 16, 38, 17, 'Eval Engine']]; /* taller since 2026-10-21: each block hosts a scene */ // names as in the source diagram
  var SYS = [[8, 30, 24, 40, 18, 'SIEM & SOAR'], [38, 30, 24, 40, 18, 'GRC System'], [68, 30, 24, 40, 18, 'CI/CD Pipeline']], SYS0 = SYS.map(function (b) { return b[1]; }); /* SYS0: home rows, so sysShift can move the tools forward and back */
  var BLOCK_IDS = ['gateway', 'governance', 'threat', 'policy', 'eval'], SYS_IDS = ['siem', 'grc', 'cicd'];
  var WHITE = '#EDEDEA', SIG = '#D24A2F', SIGH = '#D24A2F';

  function mix(a, b, t) {
    var pa = [1, 3, 5].map(function (i) { return parseInt(a.slice(i, i + 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.slice(i, i + 2), 16); });
    return '#' + pa.map(function (v, i) { var x = Math.round(v + (pb[i] - v) * t).toString(16); return x.length < 2 ? '0' + x : x; }).join('');
  }
  function mount(root, opts) {
    opts = opts || {};
    var canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
    var ALL = !!opts.all || !!opts.only; var ONLY = opts.only || null, WITH = opts.withLayer || null; /* withLayer: a second layer drawn with the only one (hero: the tools layer under the plane, 2026-10-26) */ /* only: one layer by itself, for review figures (2026-10-21) */ /* print/figure mode: every layer lit, pulled apart, every tag up, no motion */
    var reduce = ALL || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var hoverItem = null, pinned = null, items = [], DEMO_DONE = false, DEMO_T = 0, HOVA = {}, HSPIN = {}, HF = 0, HV_T = 0, HLIFT = 9, AKS = ['containers', 'serverless', 'saas', 'shadow', 'endpoints'], SELA = null, AGB = 0, LAST_SEL = null, LPLAN = null, AGLIFT = 0, GKC = 1, AGF = 0, LNF = 1, CBO = 0, PICK_T0 = 0, LSTYLE = (function () { try { return 'burst'; /* 2026-11-16: Burst chosen, switcher removed (user) */ } catch (e) { return 'signal'; } })(), OVOPEN = false, OVSEL = false, HOTP = null, HINT = 'shadow',
      AGPARTS = { shadow: ['gateway', 'governance', 'threat', 'policy', 'siem'], containers: ['gateway', 'governance', 'policy', 'eval', 'cicd'], serverless: ['gateway', 'governance', 'threat', 'policy', 'siem'], saas: ['gateway', 'governance', 'policy', 'grc'], endpoints: ['threat', 'policy', 'siem'] }; /* 2026-11-16: wiring = exactly what each agent's panel names (Draco = Gateway, Governance, Policy; Helix = Threat Engine; tools as named). Endpoint skips the Gateway: Aquila enforces on the device (live Endpoint page). Record: ~/Desktop/Decisions */ /* 2026-11-12: the agent picked in the Overview (SELA) and the parts its data passes through; HINT bounces until one is picked */ /* 2026-11-12: a hovered agent lifts (HLIFT units) and turns slowly; HF fades the rest */ /* hoverable parts of the layer in view: zones, blocks */
    var focus = opts.start || 'agents', hover = null, W = 0, H = 0, dpr = 1, F = null, clock = 0, hits = [];
    var cur = { fz: Z[focus] }, tgt = {}, cur_sl = {};
    /* intro: the whole stack, compact and lit, until the section is first seen; then the lower layers sink and the camera settles on the focused one */
    var ov = reduce ? 0 : 1, introT0 = null, INTRO_MS = 1900, INTRO_HOLD = 500;
    /* stack view (2026-11-04, View tab "Stack"): the homepage stack's motion. The three layers start packed into one block, hold, then open bottom first
       (650ms each, 110ms apart, cubic-bezier(0.76,0,0.24,1), as on alterion.ai); the top layer stays put. The camera keeps the whole stack in frame,
       the open row's layer is lit, and each layer is named on the right on an elbow leader once the stack is open */
    var STK = !!opts.stack && !ALL, ST_HOLD = 650, ST_DUR = 650, ST_STAG = 110, ST_GC = 0.24, ST_GO = 0.9, stE = { plane: STK && !reduce ? 0 : 1, systems: STK && !reduce ? 0 : 1 }, stA = STK && !reduce ? 0 : 1;
    /* Stack (cube), 2026-11-04: the same stack view, but it starts as the homepage's closed cube (grey edges, an orange lattice on its faces,
       the control plane's orange band showing through), drawn at this camera so the handoff is seamless; the cube fades as the layers open */
    var TAGR = [], LB = {}, SOLO_STK = !!opts.stackSolo; /* stackSolo (the tag canvas): only the focused layer is drawn, at the Stack view's exact scale */
    var CUBE = !!opts.stackCube, ST_XF = 280, cubeA = CUBE && !reduce ? 1 : 0;
    function stBez(t) { t = Math.max(0, Math.min(1, t)); var lo = 0, hi = 1, u = t; for (var i = 0; i < 18; i++) { u = (lo + hi) / 2; var x = 3 * (1 - u) * (1 - u) * u * 0.76 + 3 * (1 - u) * u * u * 0.24 + u * u * u; if (x < t) lo = u; else hi = u; } return 3 * (1 - u) * u * u + u * u * u; } /* cubic-bezier(0.76, 0, 0.24, 1) */ /* hold cut 1600 -> 500 (2026-11-03): nothing warms during the hold any more */ /* INTRO_MS: renamed 2026-11-02, the hero's INTRO (below) overwrote it and the intro snapped */
    /* solution view (2026-10-21): a Solutions chip pulls the camera back to the whole stack, lights the parts that solution uses
       in the order the data travels and dims the rest. sol = { partId: delay in s } or null; sv eases 0 (layer view) to 1 (solution view) */
    var sol = null, sv = 0, solT0 = 0, PARTS = ZONES.map(function (z) { return z[5]; }).concat(BLOCK_IDS, SYS_IDS);
    PARTS.forEach(function (id) { cur_sl[id] = 0; });
    function inSol(id) { return !!sol && sol[id] != null; }
    function slOf(id) { return cur_sl[id] || 0; }
    var TAGSOLO = false; var TAGHOT = null, HXW = false, hxw = 0; /* HXW: Helix's wires in the gaps between the control plane cubes (2026-11-09) */ /* 2026-11-09: hovering a product tile turns its parts' tags and leader lines Warm 500 */
    var PROD = null, PROD_SET = null, pfv = 0, hxv = 0; /* 2026-11-03: a product picked in the control plane row lights its cubes on this layer (no zoom); Helix runs wiring between the cubes */
    function dimOf(id) { var d = sol && !inSol(id) ? 1 - 0.72 * sv : 1; if (PROD_SET && pfv > 0 && BLOCK_IDS.indexOf(id) > -1 && PROD_SET.indexOf(id) < 0) d *= 1 - 0.78 * pfv; return d; } /* parts the solution doesn't use fade back */
    function layerLit(id) { var list = id === 'agents' ? ZONES.map(function (z) { return z[5]; }) : id === 'plane' ? BLOCK_IDS : SYS_IDS; return list.some(inSol); }
    /* camera: yaw turns the stack about its center (45 = a corner toward you, 0 = an edge toward you). The "flat 3D" view adds
       light perspective (the far edge narrows) and looks down a little more steeply, so a face-on stack still reads as a floor going away from you */
    var YC, YS, DEP = 0.7071, ZH = 1, PK = 0, EL0 = 35.264 * Math.PI / 180;
    var SV_MODE = opts.solView || 'explode', F3 = 1, SLABA = 1, LASTSOL = null; /* solution view (2026-10-21): 'explode' spreads the stack and fades the slabs, 'flow' crossfades to a flat three-row diagram */
    function setYaw(deg, persp) { var a = (deg == null ? 45 : deg) * Math.PI / 180, el = (persp ? 44 : 35.264) * Math.PI / 180; EL0 = el; YC = Math.cos(a); YS = Math.sin(a); DEP = 1.2247 * Math.sin(el); ZH = 1.2247 * Math.cos(el); PK = persp ? 0.0042 : 0; }
    setYaw(opts.yaw, opts.persp);
    var YAWL = opts.yaw == null ? 45 : opts.yaw;
    function ITER() { return !!window.__poStackIter && !ALL && !ONLY; } /* the stack iterate view (2026-11-02): layers closer together, the next layer down drawn stronger */
    function gap() { if (ALL) return opts.allGap || 1.55; var GC9 = +window.__poPackGap || ST_GC, g0 = !STK && PROPL() ? GC9 + (ST_GO - GC9) * OPN : 0.42 /* 2026-11-17: Cube iterations can set the packed layer spacing (window.__poPackGap) */ /* zoom version: the whole-stack view opens the layers like the stack view, then closes them as the camera zooms in */, g = g0 + ((ITER() ? 0.62 : 1) - g0) * (1 - ov); return g + ((SV_MODE === 'explode' ? 1.02 : 0.64) - g) * sv * (1 - ov); } /* iterate view: opened layers sit closer (0.62); the intro's compact stack is unchanged */ /* the solution view keeps the layers a little apart so every part reads */ // how far apart the layers sit (1 = the explored stack)
    function zOf(z) { if (!STK && PROPL()) { var gF = ITER() ? 0.62 : 1, GOk = ST_GO * GKC, GCz = +window.__poPackGap || ST_GC, gp = GCz + (GOk - GCz) * OPN, gs = GCz + (GOk - GCz) * OPS, /* 2026-11-16: __poGapK tightens the open stack (Heavy Compact tab) */ gO = z >= Z.plane ? gp : gs + (gp - gs) * (z - Z.systems) / (Z.plane - Z.systems); return Z.agents - (Z.agents - z) * (gF + (gO - gF) * ov); } /* zoom version: whole-stack view opens like the stack view, layer by layer */ if (STK) { var gp = ST_GC + (ST_GO - ST_GC) * stE.plane, gs = ST_GC + (ST_GO - ST_GC) * stE.systems, g = z >= Z.plane ? gp : gs + (gp - gs) * (z - Z.systems) / (Z.plane - Z.systems); return Z.agents - (Z.agents - z) * g; } return Z.agents - (Z.agents - z) * gap(); } /* stack view: each layer travels on its own clock */
    IDS.forEach(function (id) { cur['on_' + id] = id === focus ? 1 : 0; cur['hov_' + id] = 0; cur['pop_' + id] = 0; });

    function NARROW() { return W > 0 && window.innerWidth <= 767 && !opts.desk; } /* opts.desk: draw the desktop way on a phone (the mobile layout's copies) */ /* 2026-11-09: phones only (a narrow desktop frame was tripping this and dropping the proposed / zoom styling) */ /* phones (2026-11-05): the stack fills the width, only the open layer's tags show, no layer names (the accordion names them) */
    var STSH_T = 0, HX_T0 = 0, OVHOLD = false, OPN = 0, OPS = 0, OPN_T0 = 0, ZSH = 0; /* the zoom version's stack starts packed, so it never shows open, then packed, then open */ /* OPS / OPN: the zoom version's opening per layer, systems then plane, with the stack view's easing and stagger */ /* ZSH: lifts the zoom version's whole-stack view toward the top of the frame; it scales with ov, so the zoom-in glides from there */ /* OPN: the zoom version's Overview opens the stack like the stack view's intro (0 packed .. 1 open) */ /* OVHOLD: the zoom version's Overview holds the camera on the whole stack (2026-11-09) */ var TAGZ = null, TAGK = 0, STSH = 0, ABV = { agents: 0, plane: 0, systems: 0 }; /* proposed (2026-11-09): STSH = the stack's vertical shift that centers the open layer; ABV = how far each layer above the open one has faded */ /* TAGK: the scale tag offsets use; in the proposed (bigger) stack they keep the current view's pixel offsets so stems stay straight */
    function PROPL() { return !!window.__poProp && !NARROW(); } /* proposed version (2026-11-09): layer names move to each slab's left corner, so the stack can fill the width */
    function fit() {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
      if (!PK) { var elv = EL0 - (SV_MODE === 'explode' ? 0.17 * sv : 0); DEP = 1.2247 * Math.sin(elv); ZH = 1.2247 * Math.cos(elv); } /* exploded: the camera drops a little so the gaps read */
      F3 = SV_MODE === 'flow' ? 1 - sv : 1; SLABA = SV_MODE === 'explode' ? 1 - 0.85 * sv : 1;
      var spread = Math.abs(YC) + Math.abs(YS), wU = S * 1.2247 * spread, hP = S * DEP * spread; // the plane's width and depth on screen at this angle
      var kF = Math.min((W - 24) / wU, (H * 0.8) / (hP + 20)) * (opts.focusScale || 0.84); // one plane fills most of the stage, with room left on each side so it never runs into the panel (2026-10-21)
      var hAll = hP + (Z.agents - Z.systems) * gap() * ZH + 40, kA = Math.min((W - 24) / wU, (H * 0.9) / hAll); // the whole stack fits
      var V = Math.max(ov, sv), k = kF + (kA - kF) * V, zF = zOf(cur.fz), zMid = (zOf(Z.agents) + zOf(Z.systems)) / 2 + 14, zc = zF + (zMid - zF) * V, yc0 = (ITER() ? 0.39 : 0.47) + ((opts.tagCfg && opts.tagCfg.drop) || 0) / 100, /* iterate view: the focused layer sits higher, level with the copy (2026-11-02) */ yc = yc0 + (0.5 - yc0) * ov + (0.515 - yc0) * Math.max(0, V - ov); /* V: the intro or the solution view, both show the whole stack */ // drop: lowers the focused layer in the frame, to give its tag room above
      if (ALL) { k = Math.min((W - 24) / wU, (H * 0.94) / (hAll + 30)); zc = zMid; yc = 0.54; }
      if (STK) { var hO = hP + (Z.agents - Z.systems) * ST_GO * ZH + 40; k = PROPL() ? Math.min((W - 24) * 0.66 / wU, (H * 1.1) / hO) : Math.min((W - 24) * (NARROW() ? 0.9 : 0.64) / wU, (H * 0.92) / hO); zc = Z.agents - (Z.agents - Z.systems) * ST_GO / 2 + 10; yc = 0.5; } /* stack view: framed on the open stack the whole time, room on the right for the names */
      if (ONLY) { k = Math.min((W - 40) / wU, (H * 0.86) / (hP + 34)); zc = zOf(Z[ONLY]); yc = 0.56; }
      if (ONLY && WITH) { var dz = Math.abs(zOf(Z[ONLY]) - zOf(Z[WITH])), h2 = hP + dz * ZH + 34; k = Math.min((W - 40) / wU, (H * 0.9) / h2); zc = (zOf(Z[ONLY]) + zOf(Z[WITH])) / 2 + 6; yc = 0.52; } /* both layers fill the frame */ /* one layer fills the frame */ /* all layers: fit the whole pulled-apart stack, with room above for the top layer's tags */
      if (SOLO()) { k = Math.min((W - 40) / wU, (H * 0.86) / (hP + 34)); zc = zF; yc = 0.56; } /* solo: the focused layer alone fills the frame */
      if (PK) k *= 0.9; // room for the near edge, which perspective widens
      if (!STK && PROPL() && !NARROW()) { /* zoom version (2026-11-09): the whole-stack view is framed exactly like the stack view, on the fully opened stack, so the camera holds still while the layers open; the zoom into a layer blends from this framing */
        var hOz = hP + (Z.agents - Z.systems) * ST_GO * ZH + 40, kZ = Math.min((W - 24) * 0.66 / wU, (H * 1.1) / hOz), zcZ = Z.agents - (Z.agents - Z.systems) * ST_GO / 2 + 10;
        k = kF + (kZ - kF) * ov; zc = zF + (zcZ - zF) * ov; yc = yc0 + (0.5 - yc0) * ov; }
      TAGK = STK && PROPL() ? Math.min(k, (W - 24) * 0.64 / wU) : k;
      F = { k: k, ox: STK && !NARROW() ? (PROPL() ? W * 0.61 : W * 0.39) : W * (0.5 + (!STK && PROPL() && !NARROW() ? 0.11 * ov : 0)), oy: H * yc + zc * k, cy: H * yc + (STK && PROPL() ? STSH : 0) + (!STK && PROPL() && !NARROW() ? ZSH * ov : 0), zc: zc }; // focused: the plane sits a little above the middle so the layer below peeks in; intro: the stack is centered
      if (ONLY && opts.zoomZone) { var zz = ZONES.filter(function (z) { return z[5] === opts.zoomZone; })[0]; /* the agent lab's close-ups (2026-10-29): one zone, same angle, zoomed in */
        if (zz) { F.k *= opts.zoomScale || 3.4; var zc0 = P(zz[0] + zz[2] / 2, zz[1] + zz[3] / 2, zOf(Z.agents) + T + 7); F.ox += W / 2 - zc0[0]; F.cy += H * 0.5 - zc0[1]; } }
    }
    /* the camera turns about the plane's center: yaw 45 is true isometric (a corner points at you), yaw 0 puts the front edge flat to you */
    function P(x, y, z) {
      var u = x - S / 2, v = y - S / 2, d = u * YS + v * YC, sx = (u * YC - v * YS) * 1.2247, sy = d * DEP - (z - F.zc) * ZH;
      var g = PK ? 1 / (1 - (d - (z - F.zc) * 0.35) * PK) : 1; // nearer (and lower) points draw a little larger
      return [F.ox + sx * F.k * g, F.cy + sy * F.k * g];
    }
    function poly(pts) { ctx.beginPath(); var qs = pts.map(function (p, i) { var q = P(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); return q; }); ctx.closePath(); if (DI.on) { qs.closed = true; ctx.__pts = qs; } }
    function line(a, b) { var A = P(a[0], a[1], a[2]), B = P(b[0], b[1], b[2]); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); if (DI.on) ctx.__pts = [A, B]; ctx.stroke(); }
    /* draw into existence (2026-11-10, as on the Draco page): layers build bottom up; in each, edges grow from their midpoints in drawing order
       (slab, grid, then cubes) and fills fade in behind them. opts.drawIn turns it on; it plays when the stack is first seen and replays with the intro */
    var DI = { on: false, t0: null, lt: 1e9, lt0: 1e9, n: 0, all: 1, tag: false, ph: null }, DI_LAYER = { systems: 0, plane: 380, agents: 760 }, DI_MS = 2600;
    function diK(extra, dur) { var ph = DI.ph; if (ph) { var uf = extra > 0 ? (DI.lt - ph.fd) / ph.fdur : (DI.lt - ph.d) / ph.dur; uf = uf < 0 ? 0 : uf > 1 ? 1 : uf; return 1 - Math.pow(1 - uf, 3); } var u = (DI.lt - Math.min(DI.n, 80) * 9 - extra) / dur; u = u < 0 ? 0 : u > 1 ? 1 : u; return 1 - Math.pow(1 - u, 3); }
    function diWrap(c) { if (!c || c.__di) return; c.__di = 1; var oF = c.fill, oS = c.stroke, oB = c.beginPath, oT = c.fillText;
      c.beginPath = function () { c.__pts = null; return oB.apply(c, arguments); };
      c.fill = function () { if (!DI.on) return oF.apply(c, arguments); if (DI.tag) { var gt = c.globalAlpha; if (DI.all <= 0) return; c.globalAlpha = gt * DI.all; oF.apply(c, arguments); c.globalAlpha = gt; return; } var f = diK(220, 700), ga = c.globalAlpha; DI.n++; if (f <= 0) return; c.globalAlpha = ga * f; oF.apply(c, arguments); c.globalAlpha = ga; };
      c.fillText = function () { if (!DI.on) return oT.apply(c, arguments); var ga = c.globalAlpha; c.globalAlpha = ga * DI.all; oT.apply(c, arguments); c.globalAlpha = ga; };
      c.stroke = function () { if (!DI.on) return oS.apply(c, arguments); if (DI.tag) { var gs = c.globalAlpha; if (DI.all <= 0) return; c.globalAlpha = gs * DI.all; oS.apply(c, arguments); c.globalAlpha = gs; return; } var k = diK(0, 620), p = c.__pts; DI.n++; if (k >= 1) return oS.apply(c, arguments); if (k <= 0) return;
        if (!p) { var ga = c.globalAlpha; c.globalAlpha = ga * k; oS.apply(c, arguments); c.globalAlpha = ga; return; }
        oB.call(c); var n = p.closed ? p.length : p.length - 1;
        for (var i = 0; i < n; i++) { var a = p[i], b = p[(i + 1) % p.length], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; c.moveTo(mx + (a[0] - mx) * k, my + (a[1] - my) * k); c.lineTo(mx + (b[0] - mx) * k, my + (b[1] - my) * k); }
        oS.call(c); oB.call(c); p.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); if (p.closed) c.closePath(); c.__pts = p; }; }
    function onTop(text, x, y, z, size, col, weight, maxW) {
      var O = P(x, y, z), A = P(x + 1, y, z), B = P(x, y + 1, z);
      ctx.save(); ctx.setTransform(dpr * (A[0] - O[0]), dpr * (A[1] - O[1]), dpr * (B[0] - O[0]), dpr * (B[1] - O[1]), dpr * O[0], dpr * O[1]);
      ctx.font = (weight || 500) + ' ' + size + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if (maxW) { var tw = ctx.measureText(text.toUpperCase()).width; if (tw > maxW) { size *= maxW / tw; ctx.font = (weight || 500) + ' ' + size + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; } } /* shrink to fit its zone */ ctx.fillStyle = col; ctx.textBaseline = 'middle'; ctx.fillText(text.toUpperCase(), 0, 0); ctx.restore();
    }
    function box(x, y, w, d, z0, h, top, s1, s2, edge) { var _ph = DI.ph; if (DI.on && !DI.tag) DI.ph = { d: 0, dur: 700, fd: 420, fdur: 600 }; try { return box0(x, y, w, d, z0, h, top, s1, s2, edge); } finally { DI.ph = _ph; } }
    function box0(x, y, w, d, z0, h, top, s1, s2, edge) {
      poly([[x, y + d, z0], [x + w, y + d, z0], [x + w, y + d, z0 + h], [x, y + d, z0 + h]]); ctx.fillStyle = s1; ctx.fill(); ctx.strokeStyle = edge; ctx.lineWidth = 1; ctx.lineJoin = 'round'; ctx.stroke();
      var sx = !PK ? x + w : x + w < S / 2 ? x + w : x > S / 2 ? x : null; // the side facing the camera (with perspective: the inner side; none when the camera is level with it)
      if (sx != null) { poly([[sx, y, z0], [sx, y + d, z0], [sx, y + d, z0 + h], [sx, y, z0 + h]]); ctx.fillStyle = s2; ctx.fill(); ctx.stroke(); }
      poly([[x, y, z0 + h], [x + w, y, z0 + h], [x + w, y + d, z0 + h], [x, y + d, z0 + h]]); ctx.fillStyle = top; ctx.fill(); ctx.stroke();
    }
    function lattice(z, n, col, alpha, dots) {
      ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = 0.9; // Aquila's lattice: a sparse grid, 0.9 strokes
      for (var i = 1; i < n; i++) { if (DI.on) DI.ph = { d: 360 + Math.abs(i - n / 2) * 45, dur: 460, fd: 360 + Math.abs(i - n / 2) * 45, fdur: 460 }; line([S * i / n, 0, z], [S * i / n, S, z]); line([0, S * i / n, z], [S, S * i / n, z]); } DI.ph = null;
      if (dots) { ctx.fillStyle = '#D24A2F'; for (var a = 0; a <= n; a++) for (var b = 0; b <= n; b++) { if ((a === 0 || a === n) && (b === 0 || b === n)) continue; var q = P(S * a / n, S * b / n, z); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1.3, 0.42 * F.k) * DOTK, 0, 7); ctx.fill(); } } // dots on every crossing, edges too, not the corners
      ctx.restore();
    }
    function sideLattice(z, n, col, alpha, thk) { var T = thk || T0; // the two visible sides: a post at every grid line, a rail through the middle
      ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = 0.9;
      var sx = !PK ? S : null, k; // the right side faces the camera at the angled views (with perspective the sides are near edge-on)
      for (k = 1; k < n; k++) { if (DI.on) DI.ph = { d: 360 + Math.abs(k - n / 2) * 45, dur: 460, fd: 0, fdur: 1 }; line([S * k / n, S, z], [S * k / n, S, z + T]); } // front side
      if (DI.on) DI.ph = { d: 640, dur: 420, fd: 0, fdur: 1 }; line([0, S, z + T / 2], [S, S, z + T / 2]);
      if (sx != null) { for (k = 1; k < n; k++) { if (DI.on) DI.ph = { d: 360 + Math.abs(k - n / 2) * 45, dur: 460, fd: 0, fdur: 1 }; line([S, S * k / n, z], [S, S * k / n, z + T]); } if (DI.on) DI.ph = { d: 640, dur: 420, fd: 0, fdur: 1 }; line([S, 0, z + T / 2], [S, S, z + T / 2]); } DI.ph = null; // right side
      ctx.restore();
    }
    /* your existing tools, tunable from the review page (2026-10-21): block height, fill, orange tint, edge brightness, plate brightness, plate lattice */
    var SYSS = { h: 18, fill: 1, tint: 0, edge: 0.33, plate: 0, lat: 0.9 }; if (opts.sys) for (var sk in opts.sys) SYSS[sk] = opts.sys[sk];
    function hexA(hex, a) { return 'rgba(' + [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16); }).join(',') + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')'; }
    /* the control plane, tunable from the review page (2026-10-21): the slab the cubes sit on (tone, fill, lattice, density, dots, side weave, edge, thickness) and the cubes (height, edge) */
    var PL = { tone: 0.11, fill: 1, lat: 0.31, n: 12, dot: 0, side: 1, edge: 0, th: 12, hs: 1, cedge: 0.8 }; /* picked on the review page, 2026-10-21 */ if (opts.plane) for (var pk2 in opts.plane) PL[pk2] = opts.plane[pk2];
    var DOTK = 1, TOOL_CASES = opts.toolCases !== false /* your existing tools in the control plane's unlit style (2026-10-21) */, AGENT_CASES = opts.agentCases !== false; var AGENT_FORMS = opts.agentForms || { containers: 'nested', serverless: 'echo', saas: 'cloud', shadow: 'ghost', endpoints: 'screen' }; /* 2026-11-12: endpoint agents stand before a screen, SaaS & third-party agents before a cloud (after Draco) */ /* picked 2026-10-22 */ /* agent zones as orange cases with an object inside (2026-10-21) */
    /* the control plane starts in dark greys and warms to its orange the first time it is shown (2026-10-21); figures (all/only) are always warm */
    var BWARM = {}, BRISE = {}, SEQ = null, EP = null; /* EP: the Eval Engine's own loop, it dips to inactive and back every few seconds (2026-10-22) */ /* each control plane cube warms on its own: on the first visit one after another, in step with the panel (2026-10-21) */
    var WARM = (ALL || opts.warm) ? 1 : 0, revealed = WARM === 1, offC = document.createElement('canvas'), offX = offC.getContext('2d');
    function greyLayer(fn, kind) { /* the slab the cubes sit on: always the deep grey of the unlit plane, never warmed (2026-10-21) */
      if (!('filter' in ctx)) { fn(); return; }
      if (offC.width !== canvas.width || offC.height !== canvas.height) { offC.width = canvas.width; offC.height = canvas.height; }
      var main = ctx; offX.setTransform(1, 0, 0, 1, 0, 0); offX.clearRect(0, 0, offC.width, offC.height); offX.setTransform(dpr, 0, 0, dpr, 0, 0); offX.globalAlpha = 1; offX.filter = 'none';
      ctx = offX; try { fn(); } finally { ctx = main; }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = F3; var bri = (TUNE().slab == null ? 0.5 : +TUNE().slab) * (TUNE().slabK == null ? 1 : +TUNE().slabK); /* 2026-11-04: 0.64 default (was 0.4); slab = absolute (the slab tuner), slabK = the color lab's multiplier */ if (kind === 'agents' && window.__poAgentSlab != null) bri = +window.__poAgentSlab; /* the agents' floor can be lit on its own (stack iterate view, 2026-11-02) */ ctx.filter = 'grayscale(1) brightness(' + bri.toFixed(3) + ')'; ctx.drawImage(offC, 0, 0); ctx.restore();
      var SQ = window.__poSkinQ; if (SQ && SQ.length) { window.__poSkinQ = []; SQ.forEach(function (f) { f(); }); } /* 2026-11-17 Aligned variants: slab skins queued inside the grey pass draw here, in color */
    }
    /* review controls (2026-10-27): window.__poTune, or opts.tune for one mount (the color lab), read every frame. Inside the
       control plane cubes:
       cube     scales every color (1 = as drawn)
       flat     stops overlapping see-through fills from adding up: each fill is premixed and drawn with 'lighten', so where faces
                overlap the brighter one shows instead of their sum
       line     '#rrggbb': every orange line drawn in this color (null keeps each line's own orange)
       lineA    orange line opacity (x); detailA the thin inner lines (grids, under 1.05px) on top of that
       fill     '#rrggbb': every orange fill drawn in this color; fillA orange fill opacity (x)
       shade    how much the glass faces differ in strength (1 = as drawn, 0 = every face the same)
       wall     the case walls' opacity (0.34 = as drawn)
       slab     the grey slab's brightness (0.4 = as drawn) */
    function TUNE() { return opts.tune || window.__poTune || {}; }
    function LESS() { return !!TUNE().solid; } /* the color lab's Solid blocks (2026-10-29): each cube one solid block, see solidBlock() */
    var TCOL = {};
    function tcol(s) { var c = TCOL[s], m; if (c !== undefined) return c;
      if (s[0] === '#' && s.length === 7) c = [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16), 1];
      else if ((m = s.match(/^rgba?\(([^)]+)\)$/))) { var p = m[1].split(',').map(parseFloat); c = [p[0], p[1], p[2], p[3] == null ? 1 : p[3]]; } else c = null;
      return (TCOL[s] = c); }
    function tuned(fn) { var t = TUNE(), k = t.cube == null ? 1 : +t.cube, fl = !!t.flat, LT = t.line ? tcol(t.line) : null, FT = t.fill ? tcol(t.fill) : null,
        la = t.lineA == null ? 1 : +t.lineA, da = t.detailA == null ? 1 : +t.detailA, fA = t.fillA == null ? 1 : +t.fillA;
      if (k === 1 && !fl && !LT && !FT && la === 1 && da === 1 && fA === 1) { fn(); return; }
      var c = ctx, f0 = c.fill, s0 = c.stroke, sc = function (v) { return Math.round(Math.max(0, Math.min(255, v * k))); };
      var orange = function (q) { return q[0] >= 90 && q[0] > q[1] * 1.5 && q[0] > q[2] * 1.5; }, rgb = function (q) { return sc(q[0]) + ',' + sc(q[1]) + ',' + sc(q[2]); };
      c.fill = function () { var st = c.fillStyle, q = typeof st === 'string' ? tcol(st) : null; if (!q) return f0.apply(c, arguments);
        var o = orange(q), src = o && FT ? FT : q, a = Math.min(1, q[3] * (o ? fA : 1)), ea = a * c.globalAlpha;
        if (fl && ea < 0.999) { var ga = c.globalAlpha, op = c.globalCompositeOperation; c.fillStyle = 'rgb(' + sc(src[0] * ea) + ',' + sc(src[1] * ea) + ',' + sc(src[2] * ea) + ')'; c.globalAlpha = 1; c.globalCompositeOperation = 'lighten'; f0.apply(c, arguments); c.globalAlpha = ga; c.globalCompositeOperation = op; }
        else { c.fillStyle = 'rgba(' + rgb(src) + ',' + a + ')'; f0.apply(c, arguments); }
        c.fillStyle = st; };
      c.stroke = function () { var st = c.strokeStyle, q = typeof st === 'string' ? tcol(st) : null; if (!q) return s0.apply(c, arguments);
        var o = orange(q), src = o && LT ? LT : q, a = Math.min(1, q[3] * (o ? la * (c.lineWidth < 1.05 ? da : 1) : 1));
        c.strokeStyle = 'rgba(' + rgb(src) + ',' + a + ')'; s0.apply(c, arguments); c.strokeStyle = st; };
      try { fn(); } finally { delete c.fill; delete c.stroke; } }
    BLOCK_IDS.forEach(function (id) { BWARM[id] = WARM; BRISE[id] = false; });
    /* sweep (2026-10-26, hero): on load the whole control plane layer lights from grey to orange in one fast pass, top to bottom on screen,
       with a bright, glowing front leading it */
    /* 2026-10-26: opts.intro, the hero's load animation. The light starts at the top corner of the top-left cube (Gateway) and surges
       down through the rest of the layer in well under a second, with a glowing front:
       cascade        an even surge outward from that corner
       cascade-fall   the same, stretched downward so it pours down the layer
       cascade-surge  the even surge, with the freshly lit part overexposed for a moment before it settles
       warm           the whole plane warms slowly from grey to its orange, all at once (about 2.4 s)
       build          a clockwork model, after the Game of Thrones titles: gears turn in the slab's edges; each cube's footprint draws
                      itself, its four walls lie flat and hinge up into place (back walls first), then the machinery inside telescopes up
                      from the floor in hard-stop notches; one cube after another, house orange only, no glow */
    var INTRO_K = opts.intro || (opts.wave ? 'cascade' : null), INTRO = INTRO_K && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) ? { k: INTRO_K, t0: performance.now() + (opts.introDelay || 350), dur: INTRO_K === 'warm' ? 2400 : INTRO_K === 'build' ? 1560 : INTRO_K === 'cascade-surge' ? 900 : 650 } : null;
    var HA_T0 = performance.now() + (opts.introDelay || 350); /* hero background agents (2026-10-26): three agents deep in the background, in the empty corners around
       the plane (never over the cubes), come forward into focus one after another and turn from grey to orange: an ornament for compliance */
    var TVH = [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]], TEH = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], TFH = [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]];
    function heroAgentsBG(zp) {
      var t = (window.__poIntroT != null ? +window.__poIntroT : performance.now() - HA_T0) / 1000, red = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var cl = function (u) { return Math.max(0, Math.min(1, u)); }, eo = function (u) { u = cl(u); return 1 - Math.pow(1 - u, 3); };
      var hull = cvx([[0, 0], [S, 0], [S, S], [0, S]].reduce(function (a, q) { return a.concat([P(q[0], q[1], zp + T - 12), P(q[0], q[1], zp + T + 24)]); }, [])); /* the plane and its cubes, on screen */
      var inside = function (x, y) { var c = false; for (var i = 0, j = hull.length - 1; i < hull.length; j = i++) { if ((hull[i][1] > y) !== (hull[j][1] > y) && x < (hull[j][0] - hull[i][0]) * (y - hull[i][1]) / (hull[j][1] - hull[i][1]) + hull[i][0]) c = !c; } return c; };
      var R = Math.min(W, H) * 0.075, spots = [[0.13, 0.14, 0.55], [0.88, 0.12, 0.95], [0.1, 0.84, 1.35]];
      spots.forEach(function (sp, i) {
        var x = W * sp[0], y = H * sp[1], k = 0; /* nudge outward until the agent's whole circle clears the plane */
        var clear = function () { for (var a = 0; a < 12; a++) { var an = a / 12 * Math.PI * 2; if (inside(x + Math.cos(an) * R * 1.25, y + Math.sin(an) * R * 1.25)) return false; } return true; };
        while (!clear() && k < 14) { x += (x - W / 2) * 0.06; y += (y - H / 2) * 0.06; k++; }
        var u = red ? 1 : eo((t - sp[2]) / 0.9), sc = 0.35 + 0.65 * u, al = 0.16 + 0.74 * u, warm = red ? 1 : cl((t - sp[2] - 0.45) / 0.5), r = R * sc;
        var a1 = 0.9 + 0.35 * t + i * 1.3, a2 = 0.5 * t + i, a3 = 0.3 + 0.2 * t;
        var V = TVH.map(function (v) { var X = v[0], Y = v[1], Zz = v[2], q;
          q = Y * Math.cos(a1) - Zz * Math.sin(a1); Zz = Y * Math.sin(a1) + Zz * Math.cos(a1); Y = q; q = X * Math.cos(a2) + Zz * Math.sin(a2); Zz = -X * Math.sin(a2) + Zz * Math.cos(a2); X = q;
          q = X * Math.cos(a3) - Y * Math.sin(a3); Y = X * Math.sin(a3) + Y * Math.cos(a3); X = q; var pz = 2.6 / (2.6 - Zz); return [x + X * r * pz, y - Y * r * pz, Zz]; });
        var edge = mix('#6E6B66', '#D24A2F', warm);
        ctx.save(); ctx.globalAlpha = al * F3; if ('filter' in ctx && u < 0.98) ctx.filter = 'blur(' + ((1 - u) * 2.4).toFixed(2) + 'px)'; /* out of focus while it is far back */
        TFH.map(function (f) { return { f: f, d: (V[f[0]][2] + V[f[1]][2] + V[f[2]][2]) / 3 }; }).sort(function (p, q) { return p.d - q.d; }).forEach(function (o) {
          ctx.beginPath(); ctx.moveTo(V[o.f[0]][0], V[o.f[0]][1]); ctx.lineTo(V[o.f[1]][0], V[o.f[1]][1]); ctx.lineTo(V[o.f[2]][0], V[o.f[2]][1]); ctx.closePath();
          ctx.fillStyle = warm > 0.01 ? 'rgba(210,74,47,' + (0.06 + 0.1 * warm + 0.05 * (o.d + 1)).toFixed(3) + ')' : 'rgba(110,107,102,' + (0.05 + 0.04 * (o.d + 1)).toFixed(3) + ')'; ctx.fill(); });
        ctx.lineJoin = 'round'; ctx.strokeStyle = edge;
        TEH.forEach(function (e) { var d = (V[e[0]][2] + V[e[1]][2]) / 2; ctx.lineWidth = (1 + 0.5 * (d + 1) / 2) * (0.6 + 0.4 * sc); ctx.beginPath(); ctx.moveTo(V[e[0]][0], V[e[0]][1]); ctx.lineTo(V[e[1]][0], V[e[1]][1]); ctx.stroke(); });
        ctx.restore(); });
    }
    function glowPass(fn, br, gl) { /* draw fn lit, then brighten and glow it */
      if (offC.width !== canvas.width || offC.height !== canvas.height) { offC.width = canvas.width; offC.height = canvas.height; }
      var main = ctx; offX.setTransform(1, 0, 0, 1, 0, 0); offX.clearRect(0, 0, offC.width, offC.height); offX.setTransform(dpr, 0, 0, dpr, 0, 0); offX.globalAlpha = 1; offX.filter = 'none';
      ctx = offX; try { fn(); } finally { ctx = main; }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = F3; ctx.filter = 'brightness(' + br.toFixed(3) + ')' + (gl > 0.5 ? ' drop-shadow(0 0 ' + (gl * dpr).toFixed(1) + 'px rgba(210,74,47,0.85))' : ''); ctx.drawImage(offC, 0, 0); ctx.restore(); }
    function warmLayer(fn, W0, rising) { if (GREYCUBE) { fn(); return; } /* grey cubes are drawn in their greys directly (2026-11-05) */ if (W0 == null) W0 = WARM; if (rising == null) rising = revealed;
      if (W0 >= 0.999 || !('filter' in ctx)) { fn(); return; } /* no canvas filters (older Safari): draw it in colour */
      if (offC.width !== canvas.width || offC.height !== canvas.height) { offC.width = canvas.width; offC.height = canvas.height; }
      var main = ctx; offX.setTransform(1, 0, 0, 1, 0, 0); offX.clearRect(0, 0, offC.width, offC.height); offX.setTransform(dpr, 0, 0, dpr, 0, 0); offX.globalAlpha = 1; offX.filter = 'none';
      ctx = offX; try { fn(); } finally { ctx = main; }
      var w = W0 < 0.5 ? 4 * W0 * W0 * W0 : 1 - Math.pow(-2 * W0 + 2, 3) / 2, bump = 0; /* no flare: a cube lighting up never goes brighter than its resting orange (2026-10-29) */
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = F3;
      ctx.filter = 'grayscale(' + (1 - w).toFixed(3) + ') brightness(' + (0.4 + 0.6 * w + 0.55 * bump).toFixed(3) + ') saturate(' + (1 + 0.5 * bump).toFixed(3) + ')' + (bump > 0.02 ? ' drop-shadow(0 0 ' + (22 * bump * dpr).toFixed(1) + 'px rgba(210,74,47,' + (0.75 * bump).toFixed(3) + '))' : '');
      ctx.drawImage(offC, 0, 0); ctx.restore();
    }
    function plate(id, z, on) { plate0(id, z, on); var SK = window.__poSlabSkin; if ((STK || opts.layerNames) && typeof SK === 'function') { var thK = (id === 'plane' || (id === 'agents' && AGENT_CASES) || (id === 'systems' && TOOL_CASES)) ? PL.th : T; var run9 = function () { ctx.save(); try { SK({ ctx: ctx, P: P, line: line, poly: poly, S: S, T: T, id: id, zt: z + T, zb: z + T - thK, on: on, closed: !!window.__poCubeHold }); } catch (e) { if (!window.__poSkinErr) { window.__poSkinErr = 1; console.error('slab skin', e); } } ctx.restore(); }; if (ctx === offX) (window.__poSkinQ = window.__poSkinQ || []).push(run9); else run9(); } } /* 2026-11-17 Aligned variants: a skin restyles each slab like the closed cube */
    function plate0(id, z, on) {
      if (id === 'plane' || (id === 'agents' && AGENT_CASES) || (id === 'systems' && TOOL_CASES)) { var hvP = cur['hov_' + id], /* the agent estate shares the control plane's slab (2026-10-21) */ litP = Math.max(on, hvP), th = PL.th, zb = z + T - th, fP = PL.fill, tP = PL.tone, nP = Math.max(2, Math.round(PL.n));
        box(0, 0, S, S, zb, th, hexA(mix('#4A1A12', '#D24A2F', tP), fP), hexA(mix('#3A140E', '#D24A2F', tP), fP), hexA(mix('#2D100B', '#8A2614', tP), fP), mix('#D24A2F', '#D24A2F', PL.edge * (0.45 + 0.55 * litP)));
        DOTK = PL.dot; lattice(z + T, nP, '#D24A2F', PL.lat, PL.dot > 0.01); DOTK = 1; sideLattice(zb, nP, '#D24A2F', PL.lat * PL.side, th); return; }
      if (id === 'systems') { var hvS = cur['hov_' + id], eS = mix('#2E302E', '#8E8B86', Math.max(on * 0.5, hvS)), pb = SYSS.plate;
        box(0, 0, S, S, z, T, mix('#111211', '#3A3D3A', pb), mix('#0B0C0B', '#2A2C2A', pb), mix('#090A09', '#222422', pb), eS);
        lattice(z + T, 12, '#4A4C48', SYSS.lat, false); sideLattice(z, 12, '#4A4C48', SYSS.lat * 0.8); return; }
      var orange = id === 'plane', hv = cur['hov_' + id];
      var edge = orange ? mix('#D24A2F', '#D24A2F', 0.35 + 0.65 * Math.max(on, hv)) : mix('#2E302E', '#8E8B86', Math.max(on * 0.5, hv));
      box(0, 0, S, S, z, T, orange ? '#4A1A12' : '#111211', orange ? '#3A140E' : '#0B0C0B', orange ? '#2D100B' : '#090A09', edge);
      var n = 12, col = orange ? '#D24A2F' : '#4A4C48', al = orange ? 0.7 : 0.9;
      lattice(z + T, n, col, al, orange); // the orange plane gets Aquila's dotted lattice; the dark layers a plain grey one
      sideLattice(z, n, col, al * 0.8); // and the slab's visible sides carry the same weave
    }
    function tet(x, y, z, r, spin, col, a) {
      var c = P(x, y, z), rr = r * F.k, V = [[0, -1.7], [1.1 * Math.cos(spin), 0.4], [-1.1 * Math.cos(spin), 0.4], [0.5 * Math.sin(spin), 0.05]].map(function (v) { return [c[0] + v[0] * rr, c[1] + v[1] * rr]; });
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, ctx.lineWidth); ctx.beginPath();
      [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]].forEach(function (e) { ctx.moveTo(V[e[0]][0], V[e[0]][1]); ctx.lineTo(V[e[1]][0], V[e[1]][1]); }); ctx.stroke(); ctx.restore();
    }
    /* our own drawings of what runs in each zone (screen-space line icons standing on the plane) */
    function glyph(kind, x, y, z, s, col) {
      var c = P(x, y, z), u = s * F.k * 0.72; /* a glyph is about 10 units across: ~4 plane units */ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.1; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      var L = function (pts, close) { ctx.beginPath(); pts.forEach(function (p, i) { var X = c[0] + p[0] * u, Y = c[1] + p[1] * u; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); if (close) ctx.closePath(); ctx.stroke(); };
      if (kind === 'wheel') { // a container: a hexagon with a hub and spokes
        var hex = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; hex.push([4.2 * Math.cos(a), -4.2 + 4.2 * Math.sin(a)]); } L(hex, true);
        ctx.beginPath(); ctx.arc(c[0], c[1] - 4.2 * u, 1.3 * u, 0, 7); ctx.stroke();
        for (var j = 0; j < 6; j += 2) { var b = Math.PI / 2 + j * Math.PI / 3; L([[1.3 * Math.cos(b), -4.2 + 1.3 * Math.sin(b)], [3.3 * Math.cos(b), -4.2 + 3.3 * Math.sin(b)]]); }
      } else if (kind === 'func') { // a serverless function: a small open cube
        L([[-3.5, -1.5], [0, 0], [3.5, -1.5], [3.5, -6], [0, -7.5], [-3.5, -6]], true); L([[-3.5, -6], [0, -4.5], [3.5, -6]]); L([[0, -4.5], [0, 0]]);
      } else if (kind === 'cloud') { // a serverless platform: a cloud
        var B = function (pts) { return pts.map(function (q) { return [c[0] + q[0] * u, c[1] + q[1] * u]; }); }, Q = B([[-5, -0.8], [-7.2, -0.8], [-6.8, -4.6], [-3.9, -4.2], [-3.6, -7.6], [1.6, -8.2], [2.5, -5], [5.8, -5.6], [6.8, -0.8], [4.6, -0.8]]);
        ctx.beginPath(); ctx.moveTo(Q[0][0], Q[0][1]); ctx.bezierCurveTo(Q[1][0], Q[1][1], Q[2][0], Q[2][1], Q[3][0], Q[3][1]); ctx.bezierCurveTo(Q[4][0], Q[4][1], Q[5][0], Q[5][1], Q[6][0], Q[6][1]); ctx.bezierCurveTo(Q[7][0], Q[7][1], Q[8][0], Q[8][1], Q[9][0], Q[9][1]); ctx.closePath(); ctx.stroke();
      } else if (kind === 'window') { // a SaaS app: a window with a title bar
        L([[-5, -8], [5, -8], [5, 0], [-5, 0]], true); L([[-5, -6], [5, -6]]); L([[-3, -3.5], [2, -3.5]]); L([[-3, -1.8], [0.5, -1.8]]);
      } else if (kind === 'laptop') {
        L([[-4.5, -8], [4.5, -8], [4.5, -2.5], [-4.5, -2.5]], true); L([[-6, 0], [6, 0], [4.5, -2.5], [-4.5, -2.5]], true);
      } else if (kind === 'monitor') {
        L([[-6, -11], [6, -11], [6, -3], [-6, -3]], true); L([[0, -3], [0, 0]]); L([[-2.5, 0], [2.5, 0]]);
      }
      ctx.restore();
    }
    function streak(a, b, phase, period, col, head, alpha) {
      var u = ((clock + phase) % period) / 0.9; if (u > 1 || alpha < 0.02) return;
      var A = [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * u; }), B = [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * Math.max(0, u - 0.18); });
      var pA = P(A[0], A[1], A[2]), pB = P(B[0], B[1], B[2]); ctx.save(); ctx.globalAlpha *= Math.pow(Math.sin(Math.PI * u), 0.6) * alpha;
      ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(pB[0], pB[1]); ctx.lineTo(pA[0], pA[1]); ctx.stroke();
      ctx.fillStyle = head; ctx.beginPath(); ctx.arc(pA[0], pA[1], 1.8, 0, 7); ctx.fill(); ctx.restore();
    }
    function lane(a, b) { if (PROPL()) return; /* proposed and zoom versions: no grey data lanes between the layers */ ctx.save(); ctx.strokeStyle = '#4A4C48'; ctx.lineWidth = 1; ctx.setLineDash([2, 4]); line(a, b); ctx.restore(); }
    function cvx(pts) { // convex hull of screen points (for a block's hover outline)
      pts = pts.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      var cr = function (o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }, lo = [], up = [];
      pts.forEach(function (p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
      pts.slice().reverse().forEach(function (p) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); });
      return lo.slice(0, -1).concat(up.slice(0, -1));
    }
    function boxPoly(x, y, w, d, z0, h) { var c = []; [0, 1].forEach(function (i) { [0, 1].forEach(function (j) { [0, 1].forEach(function (k) { c.push(P(x + i * w, y + j * d, z0 + k * h)); }); }); }); return cvx(c); }
    function rectPoly(x, y, w, d, z) { return [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]].map(function (q) { return P(q[0], q[1], q[2]); }); }
    function hull(z, head) { return [[0, 0, z], [S, 0, z], [S, 0, z + T + head], [0, 0, z + T + head], [0, S, z + T + head], [0, S, z], [S, S, z], [S, 0, z]].map(function (p) { return P(p[0], p[1], p[2]); }); }


    /* ---- control plane pockets (2026-10-21) ----
       Each block is a case: an opaque dark floor and back walls (the plane's lattice never shows through), a small scene inside,
       and tinted front glass. One packet runs a fixed route on a shared clock: down from an agent zone into the Gateway,
       through its gates, across to the Threat Engine (scanned), the Policy Engine (allowed, or stopped at the wall), and on to
       Governance, where it lands as a record. The Eval Engine runs its own test loop. */
    var MOTION = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), CYC = 5.2, STILL = !!opts.still; /* still: the objects at rest, no data moving (review figures) */
    var PK_ = { hot: '#D24A2F', glow: '#D24A2F', dim: 'rgba(210,74,47,0.55)', wall: '#0E0E0D', wall2: '#0B0B0A', floor: '#080808' }; /* near-black cases, like the product cards' ground */
    function lerp3(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
    function along(pts, u) { var n = pts.length - 1, f = Math.max(0, Math.min(0.9999, u)) * n, i = Math.floor(f); return lerp3(pts[i], pts[i + 1], f - i); }
    function seg(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
    function pclock() { return STILL ? 0.95 : MOTION ? clock : 2.3; } /* 0.95 s into the cycle: between packets, every block at rest */ /* reduced motion: one still frame, the packet inside the Threat Engine */
    function hero(zTop) { /* the packet between blocks: down a lane into the Gateway, then the short hops from port to port */
      var c = pclock(), n = Math.floor(c / CYC), t = c - n * CYC, zone = n % 5, flag = n % 3 === 2;
      if (t < 0.8) return { at: 'lane', u: t / 0.8, zone: zone, n: n, flag: flag };
      if (t >= 1.4 && t < 1.6) return { at: 'hop', p: lerp3([28, 71, zTop + 5], [36, 71, zTop + 4.5], seg(t, 1.4, 1.6)), n: n, flag: false };
      if (t >= 2.6 && t < 2.75) return { at: 'hop', p: lerp3([52, 71, zTop + 4.5], [56, 71, zTop + 4], seg(t, 2.6, 2.75)), n: n, flag: flag };
      if (!flag && t >= 3.85 && t < 3.95) return { at: 'hop', p: lerp3([64, 52, zTop + 4], [64, 36, zTop + 3], seg(t, 3.85, 3.95)), n: n, flag: false };
      return { at: 'rest', n: n, flag: flag };
    }
    function packet(p, flag, a) { var q = P(p[0], p[1], p[2]), r = Math.max(2.6, 1.05 * F.k); ctx.save(); ctx.globalAlpha *= (a == null ? 1 : a);
      ctx.fillStyle = flag ? '#D24A2F' : PK_.hot; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill();
      ctx.strokeStyle = PK_.glow; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(q[0], q[1], r * (flag ? 2.2 : 1.7), 0, 7); ctx.globalAlpha *= 0.6; ctx.stroke(); ctx.restore(); }
    var WALL_A = opts.wallAlpha == null ? 0.38 : opts.wallAlpha; /* 0.38: Aquila's lit plane fill opacity (2026-10-29; was 0.34) */ /* picked 2026-10-21 */ /* the cases' wall and floor opacity (review slider) */
    /* grey cubes (2026-11-05): with opts.grey the control plane cubes and the tool boxes are drawn here, not through the grey filter.
       One see-through fill whose overlaps read the same as a single layer, outlines in a palette grey, and any edge behind a fill (a box's own
       back edges, or a box further back) in a second grey. Colors from window.__poCube = { line, hidden, fill } (read every frame) */
    var GREYCUBE = !!opts.grey;
    function CUBEC() { var c = window.__poCube || {}; return { line: c.line || '#535855', hidden: c.hidden || '#333833', fill: c.fill || '#767C7E', fillA: c.fillA == null ? 0.14 : +c.fillA }; }
    var offF = document.createElement('canvas'), offFX = offF.getContext('2d'); /* the cubes' fills, drawn as one shape and faded once */
    function helixBridges(z0) { /* Helix (2026-11-09): short Warm 500 wires bridging each gap between neighboring control plane cubes, face to face at half height; never through a cube.
       Each wire is sampled and ray-tested toward the camera: where a cube sits in front of it, that stretch is left out */
      var bx = BLOCKS.map(function (b0) { return [b0[0], b0[1], z0, b0[0] + b0[2], b0[1] + b0[3], z0 + b0[4] * PL.hs]; });
      var Hh = function (a, b) { return z0 + 0.5 * Math.min(bx[a][5] - z0, bx[b][5] - z0); };
      var BR = [[[28, 23], [36, 23], 0, 1], [[28, 71], [36, 71], 0, 2], [[44, 36], [44, 52], 1, 2], [[64, 36], [64, 52], 1, 3], [[84, 36], [84, 52], 1, 4], [[52, 71], [56, 71], 2, 3], [[72, 71], [76, 71], 3, 4]];
      var p0 = P(0, 0, 0), ex = P(1, 0, 0), ey = P(0, 1, 0), ez = P(0, 0, 1), r1 = [ex[0] - p0[0], ey[0] - p0[0], ez[0] - p0[0]], r2 = [ex[1] - p0[1], ey[1] - p0[1], ez[1] - p0[1]];
      var v = [r1[1] * r2[2] - r1[2] * r2[1], r1[2] * r2[0] - r1[0] * r2[2], r1[0] * r2[1] - r1[1] * r2[0]]; if (v[2] < 0) v = [-v[0], -v[1], -v[2]]; /* toward the viewer */
      var hidden = function (p) { for (var k = 0; k < bx.length; k++) { var B = bx[k], t0 = 1e-3, t1 = 1e9, ok = true;
          for (var a = 0; a < 3 && ok; a++) { var lo = B[a], hi = B[a + 3]; if (Math.abs(v[a]) < 1e-9) { if (p[a] <= lo || p[a] >= hi) ok = false; } else { var ta = (lo - p[a]) / v[a], tb = (hi - p[a]) / v[a]; if (ta > tb) { var tt = ta; ta = tb; tb = tt; } t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); if (t0 >= t1) ok = false; } }
          if (ok) return true; } return false; };
      /* like the Helix animation (2026-11-09, second pass): a handful of wires that draw in rapidly as a chain, one after the next, then short white
         signals start running along each finished wire. No nodes. Bridges cross the gaps face to face; two outer runs wrap the front and right sides. */
      var zx = z0 + 0.42 * Math.min.apply(null, bx.map(function (b) { return b[5] - z0; }));
      var HB = function (a, b, p, q) { var z = Hh(a, b); return [[p[0], p[1], z], [q[0], q[1], z]]; };
      var LINES = [[[18, 90, zx], [18, 95, zx], [84, 95, zx], [84, 90, zx]], HB(0, 1, [28, 23], [36, 23]), HB(1, 2, [44, 36], [44, 52]), [[92, 23, zx], [96, 23, zx], [96, 71, zx], [92, 71, zx]],
        HB(2, 3, [52, 71], [56, 71]), HB(3, 4, [72, 71], [76, 71]), HB(1, 4, [84, 36], [84, 52]), HB(0, 2, [28, 71], [36, 71])]; /* the outer runs draw early so the build reads at once */
      var tN = performance.now() / 1000, tH = reduce ? 99 : tN - HX_T0 / 1000, OR = '#D24A2F', SIGW = '#FFF4EB', LT = 0.26;
      var eoc = function (x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); };
      var at = function (pl, u) { var Ls = [], tot = 0; for (var q = 1; q < pl.length; q++) { var l = Math.hypot(pl[q][0] - pl[q - 1][0], pl[q][1] - pl[q - 1][1], pl[q][2] - pl[q - 1][2]); Ls.push(l); tot += l; }
        var d = u * tot; for (q = 1; q < pl.length; q++) { if (d <= Ls[q - 1] || q === pl.length - 1) { var f = Ls[q - 1] ? Math.min(1, d / Ls[q - 1]) : 0, A = pl[q - 1], B = pl[q]; return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, A[2] + (B[2] - A[2]) * f, B[0] - A[0], B[1] - A[1]]; } d -= Ls[q - 1]; } return pl[pl.length - 1]; };
      var seen = function (w) { return !hidden([w[0] + (w[3] || 0) * 0.001, w[1] + (w[4] || 0) * 0.001, w[2]]); };
      var stroke = function (pl, u0, u1, N) { var prev = null, prevOk = false; for (var n = 0; n <= N; n++) { var w = at(pl, u0 + (u1 - u0) * n / N), q = P(w[0], w[1], w[2]), ok = seen(w); if (prev && ok && prevOk) { ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } prev = q; prevOk = ok; } };
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      LINES.forEach(function (pl, i) { var t0 = 0.1 + i * 0.16, k = eoc((tH - t0) / LT); if (k <= 0) return; /* draw-in: each wire grows from one end, the next one starts as it lands */
        ctx.globalAlpha = 0.9 * hxw; ctx.strokeStyle = OR; ctx.lineWidth = 1.6; stroke(pl, 0, k, pl.length > 2 ? 60 : 18);
        if (k < 1 || reduce) return; var since = tH - (t0 + LT), Pd = 1.3 + ((i * 7) % 5) * 0.2, ph = ((i * 0.617) % 1) * Pd, D = pl.length > 2 ? 0.9 : 0.5, c = (since + ph) % Pd; if (since < 0 || c > D) return; /* then white signals run along it */
        var u = c / D, dir = i % 3 === 0 ? -1 : 1, ua = dir > 0 ? u : 1 - u, ub = Math.max(0, Math.min(1, ua - dir * (pl.length > 2 ? 0.1 : 0.3))), al = Math.pow(Math.sin(Math.PI * u), 0.6);
        ctx.globalAlpha = al * hxw; ctx.strokeStyle = SIGW; ctx.lineWidth = 2; stroke(pl, Math.min(ua, ub), Math.max(ua, ub), 8);
        var hp = at(pl, ua); if (seen(hp)) { var qh = P(hp[0], hp[1], hp[2]); ctx.fillStyle = SIGW; ctx.beginPath(); ctx.arc(qh[0], qh[1], 1.6, 0, 7); ctx.fill(); } });
      ctx.restore();
    }
    function greyBoxes(list, z0) { /* list: [{ b: [x, y, w, d, h], hv }] on one layer */
      var C = CUBEC(), boxes = list.map(function (o) { var b = o.b, x = b[0], y = b[1], X = x + b[2], Y = y + b[3], Z = z0 + b[4];
          return { hv: o.hv || (o.lit || 0) > 0.5, lit: o.lit || 0, d: (X - S / 2) * YS + (Y - S / 2) * YC + (x - S / 2) * YS * 0.01, x: x, y: y, X: X, Y: Y, Z: Z,
            faces: [[[x, Y, z0], [X, Y, z0], [X, Y, Z], [x, Y, Z]], [[X, y, z0], [X, Y, z0], [X, Y, Z], [X, y, Z]], [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]],
            vis: [[[x, Y, z0], [X, Y, z0]], [[X, y, z0], [X, Y, z0]], [[x, Y, z0], [x, Y, Z]], [[X, Y, z0], [X, Y, Z]], [[X, y, z0], [X, y, Z]], [[x, y, Z], [X, y, Z]], [[X, y, Z], [X, Y, Z]], [[X, Y, Z], [x, Y, Z]], [[x, Y, Z], [x, y, Z]]],
            hid: [[[x, y, z0], [X, y, z0]], [[x, y, z0], [x, Y, z0]], [[x, y, z0], [x, y, Z]]] }; }).sort(function (a, c) { return a.d - c.d; });
      /* see-through fill, overlaps neutralized (2026-11-05): every visible face goes into one offscreen shape at full strength, then that
         shape is laid down once at the glass opacity, so where cubes overlap the tint is the same as a single cube and what is behind shows through */
      if (offF.width !== canvas.width || offF.height !== canvas.height) { offF.width = canvas.width; offF.height = canvas.height; }
      offFX.setTransform(1, 0, 0, 1, 0, 0); offFX.clearRect(0, 0, offF.width, offF.height); offFX.setTransform(dpr, 0, 0, dpr, 0, 0);
      var DIM = (!!(TAGHOT && TAGHOT.length) || boxes.some(function (B) { return B.lit > 0.5; })) && boxes.some(function (B) { return B.hv; }); /* 2026-11-16: the Overview pick follows the control plane convention: cubes the wiring touches stay light grey, the rest go dark (user) */ /* a pick's parts are outlined brighter, the rest stay as they are */ /* 2026-11-09: while a product is lit, the cubes outside it fade darker */
      var main = ctx; ctx = offFX; try { boxes.forEach(function (B, bi) { if (DI.on) DI.ph = { d: 0, dur: 1, fd: 980 + bi * 110, fdur: 520 }; B.faces.forEach(function (f) { poly(f); ctx.fillStyle = DIM && !B.hv ? '#2A2D2B' : C.fill; ctx.fill(); }); }); } finally { ctx = main; DI.ph = null; }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha *= C.fillA; ctx.drawImage(offF, 0, 0); ctx.restore();
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      boxes.forEach(function (B, k) { if (DI.on) DI.ph = { d: 760 + k * 110, dur: 520, fd: 980 + k * 110, fdur: 520 };
        ctx.save(); ctx.beginPath(); B.faces.forEach(function (f) { f.forEach(function (p, i) { var q = P(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }); ctx.clip();
        ctx.strokeStyle = C.hidden; ctx.lineWidth = 1; B.hid.forEach(function (e) { line(e[0], e[1]); }); /* its own back edges, seen through the fill */
        for (var j = 0; j < k; j++) { boxes[j].vis.concat(boxes[j].hid).forEach(function (e) { line(e[0], e[1]); }); } /* boxes further back, seen through it */
        ctx.restore();
        ctx.strokeStyle = DIM && !B.hv ? '#2A2D2A' : C.line; ctx.lineWidth = B.hv ? 1.5 : 1.15; B.vis.forEach(function (e) { line(e[0], e[1]); }); /* 2026-11-16: orange outline on active cubes removed again (user: too much); active = light grey, inactive = dark */ /* its outline; darker when another product is lit (orange outline tried and dropped, 2026-11-09) */
      }); DI.ph = null;
      ctx.restore();
    }
    function caseBlock(b, z0, hv, on, inner) { /* orange walls and floor, the object inside, open top */
      var x = b[0], y = b[1], w = b[2], d = b[3], h = b[4], X = x + w, Y = y + d, Z = z0 + h, edge = '#D24A2F' /* Aquila's lit plane edge (2026-10-29); hover and active keep it, never brighter */, wall = 'rgba(210,74,47,' + (TUNE().wall == null ? WALL_A : +TUNE().wall).toFixed(3) + ')';
      ctx.lineWidth = 1; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(210,74,47,0.28)';
      poly([[x, y, z0], [X, y, z0], [X, Y, z0], [x, Y, z0]]); ctx.fillStyle = wall; ctx.fill();
      poly([[x, y, z0], [X, y, z0], [X, y, Z], [x, y, Z]]); ctx.fillStyle = wall; ctx.fill(); ctx.stroke();
      poly([[x, y, z0], [x, Y, z0], [x, Y, Z], [x, y, Z]]); ctx.fill(); ctx.stroke(); /* back walls */
      ctx.save(); ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; inner(x, y, w, d, z0, h); ctx.restore(); /* the scene draws a little heavier than the case */
      ctx.strokeStyle = edge; ctx.lineWidth = 1;
      poly([[x, Y, z0], [X, Y, z0], [X, Y, Z], [x, Y, Z]]); ctx.fillStyle = wall; ctx.fill(); ctx.stroke();
      if (!PK) { poly([[X, y, z0], [X, Y, z0], [X, Y, Z], [X, y, Z]]); ctx.fillStyle = wall; ctx.fill(); ctx.stroke(); } /* front walls */
      poly([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]); ctx.stroke(); /* the top stays open */
    }
    /* "Less orange" tab (2026-10-29): a cube as one solid block, after the orange layer in the Exploded Stack SVG
       (Illustrations Context Package/Text Edit - Exploded Stack.svg): only the three faces in view, each #D24A2F at 0.4 and see-through
       (the slab and the block's hidden edges show through), a #D24A2F edge (the SVG's grid and dots left out, 2026-10-29).
       One see-through layer per face, so faces never stack */
    function solidBlock(b, z0, hv) {
      var x = b[0], y = b[1], w = b[2], d = b[3], h = b[4], X = x + w, Y = y + d, Z = z0 + h, step = 5;
      var top = [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], fy = [[x, Y, z0], [X, Y, z0], [X, Y, Z], [x, Y, Z]], fx = [[X, y, z0], [X, Y, z0], [X, Y, Z], [X, y, Z]];
      var faces = PK ? [fy, top] : [fy, fx, top];
      ctx.save(); ctx.lineJoin = 'round';
      faces.forEach(function (f) { poly(f); ctx.fillStyle = 'rgba(210,74,47,0.4)'; ctx.fill(); }); /* see-through, as in the SVG: what is behind (the slab, the hidden edges) shows through (2026-10-29: the dark base removed) */
      /* no grid or dots on the faces (removed 2026-10-29) */
      ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = hv ? 1.6 : 1.35; /* active: a heavier line, same orange */ faces.forEach(function (f) { poly(f); ctx.stroke(); });
      line([x, y, z0], [X, y, z0]); line([x, y, z0], [x, Y, z0]); line([x, y, z0], [x, y, Z]); /* the three hidden back edges, drawn over the fill at full strength as in the SVG's outline path (stroke 1.35) */
      ctx.restore();
    }
    /* the color lab's control plane lattice (2026-10-29): a grid on each cube's faces, after the Exploded Stack SVG's.
       TUNE(): lat (on), latStep (plane units between lines), latColor, latA (opacity), latW (line width), latDots, latDotR (px), latFaces ('all' or 'top') */
    function latBlock(b, z0) {
      var t = TUNE(), x = b[0], y = b[1], w = b[2], d = b[3], h = b[4], X = x + w, Y = y + d, Z = z0 + h, step = Math.max(1, +t.latStep || 5), all = t.latFaces !== 'top';
      var c = tcol(t.latColor || '#D24A2F') || [210, 74, 47], a = t.latA == null ? 0.75 : +t.latA;
      var nx = Math.max(1, Math.round(w / step)), ny = Math.max(1, Math.round(d / step)), nz = Math.max(1, Math.round(h / step)), i;
      ctx.save(); ctx.strokeStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; ctx.lineWidth = t.latW == null ? 0.7 : +t.latW;
      for (i = 1; i < nx; i++) { var gx = x + w * i / nx; line([gx, y, Z], [gx, Y, Z]); if (all) line([gx, Y, z0], [gx, Y, Z]); }
      for (i = 1; i < ny; i++) { var gy = y + d * i / ny; line([x, gy, Z], [X, gy, Z]); if (all && !PK) line([X, gy, z0], [X, gy, Z]); }
      if (all) for (i = 1; i < nz; i++) { var gz = z0 + h * i / nz; line([x, Y, gz], [X, Y, gz]); if (!PK) line([X, y, gz], [X, Y, gz]); }
      if (t.latDots !== false) { ctx.fillStyle = 'rgba(210,74,47,' + Math.min(1, a / 0.75) + ')'; var r = t.latDotR == null ? 1.3 : +t.latDotR;
        for (var p = 0; p <= nx; p++) for (var q2 = 0; q2 <= ny; q2++) { var Q = P(x + w * p / nx, y + d * q2 / ny, Z); ctx.beginPath(); ctx.arc(Q[0], Q[1], r, 0, 7); ctx.fill(); } }
      ctx.restore();
    }
    function rectXZ(x1, x2, y, z1, z2) { return [[x1, y, z1], [x2, y, z1], [x2, y, z2], [x1, y, z2]]; }
    function rectYZ(x, y1, y2, z1, z2) { return [[x, y1, z1], [x, y2, z1], [x, y2, z2], [x, y1, z2]]; }

    /* ---- control plane objects (picked 2026-10-21 in the Control Plane Object Lab): Gateway A filter layers, Threat C heat wall,
       Policy C decision cube, Governance A ledger stacks, Eval B nested sandboxes. The drawing code is the lab's, run in each
       block's own coordinates; the packet clock is shared, so one packet runs Gateway > Threat > Policy > Governance in turn. */
    var UNIFORM = false, EMPTY = !!opts.cubesEmpty; /* EMPTY: the control plane cubes hold nothing (prototype switch, 2026-10-21) */ /* one object for all five blocks (the Gateway's layers); false brings back the per-block picks below */
    var PICK = { gateway: 'a', threat: 'c', policy: 'c', governance: 'a', eval: 'b' }, LAB_SELF = { gateway: {}, threat: {}, policy: {}, governance: {}, eval: {} };
    function labD(ox, oy, oz, BW, BD, BH, cycFn) {
      var reduce = !MOTION, clock = pclock(), KK = F.k, idle = false;
      function P2(x, y, z) { return P(ox + x, oy + y, oz + z); }
    function poly(pts) { ctx.beginPath(); pts.forEach(function (p, i) { var q = P2(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }
    function path(pts) { ctx.beginPath(); pts.forEach(function (p, i) { var q = P2(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); }
    function line(a, b) { path([a, b]); ctx.stroke(); }
    function lerp3(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
    function along(pts, u) { var n = pts.length - 1, f = Math.max(0, Math.min(0.9999, u)) * n, i = Math.floor(f); return lerp3(pts[i], pts[i + 1], f - i); }
    function ease(t) { t = Math.max(0, Math.min(1, t)); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function seg(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
    function fa(a) { return 'rgba(210,74,47,' + Math.max(0, a).toFixed(3) + ')'; }
    function hot(a) { return 'rgba(210,74,47,' + Math.max(0, a).toFixed(3) + ')'; }
    function gbox(x, y, w, d, z0, h, o) { /* glass volume in the product-card style */
      o = o || {}; var fg = o.flat ? function () { return o.flat; } : function (v) { return 'rgba(210,74,47,' + Math.max(0, v).toFixed(3) + ')'; } /* Aquila's lit plane fill, #D24A2F (2026-10-29); o.flat: one color on every face */, a = o.a == null ? 0.2 : o.a, X = x + w, Y = y + d, Z = z0 + h, ed = o.edge || '#D24A2F';
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = o.lw || 1.2; if (o.dash) ctx.setLineDash(o.dash);
      ctx.strokeStyle = o.flat && o.edge ? o.edge : 'rgba(210,74,47,0.35)';
      var shT = TUNE().shade, sh = shT == null ? function (m) { return m; } : function (m) { return Math.max(0, 1 + (m - 1) * shT); }; /* face shading (color lab) */
      poly([[x, y, z0], [X, y, z0], [X, Y, z0], [x, Y, z0]]); ctx.fillStyle = fg(a * sh(0.5)); ctx.fill();
      poly([[x, y, z0], [X, y, z0], [X, y, Z], [x, y, Z]]); ctx.fillStyle = fg(a * sh(0.55)); ctx.fill(); ctx.stroke();
      poly([[x, y, z0], [x, Y, z0], [x, Y, Z], [x, y, Z]]); ctx.fillStyle = fg(a * sh(0.55)); ctx.fill(); ctx.stroke();
      var fy = [[x, Y, z0], [X, Y, z0], [X, Y, Z], [x, Y, Z]], fx = [[X, y, z0], [X, Y, z0], [X, Y, Z], [X, y, Z]], tp = [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]];
      poly(tp); ctx.fillStyle = o.top || fg(a * sh(0.8)); ctx.fill(); poly(fy); ctx.fillStyle = fg(a * sh(1.25)); ctx.fill(); poly(fx); ctx.fillStyle = fg(a * sh(1.6)); ctx.fill();
      if (o.grid) { var n = o.grid, i; ctx.setLineDash([]); ctx.strokeStyle = 'rgba(210,74,47,0.85)'; ctx.lineWidth = 0.8; /* Aquila's grid: #D24A2F at 0.85 */
        for (i = 1; i < n[0]; i++) { var gx = x + w * i / n[0]; line([gx, y, Z], [gx, Y, Z]); line([gx, Y, z0], [gx, Y, Z]); }
        for (i = 1; i < n[1]; i++) { var gy = y + d * i / n[1]; line([x, gy, Z], [X, gy, Z]); line([X, gy, z0], [X, gy, Z]); }
        for (i = 1; i < (n[2] || 1); i++) { var gz = z0 + h * i / n[2]; line([x, Y, gz], [X, Y, gz]); line([X, y, gz], [X, Y, gz]); }
        if (o.dots) { ctx.fillStyle = '#D24A2F'; for (var u = 1; u < n[0]; u++) for (var v = 1; v < n[1]; v++) { var q = P2(x + w * u / n[0], y + d * v / n[1], Z); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1, 0.2 * KK), 0, 7); ctx.fill(); } }
        if (o.dash) ctx.setLineDash(o.dash); }
      if (o.inset) { var t = o.inset; ctx.strokeStyle = 'rgba(210,74,47,0.85)'; ctx.lineWidth = 1; poly([[x + t, y + t, Z], [X - t, y + t, Z], [X - t, Y - t, Z], [x + t, Y - t, Z]]); ctx.stroke(); }
      ctx.lineWidth = o.lw || 1.2; ctx.strokeStyle = ed; [tp, fy, fx].forEach(function (f) { poly(f); ctx.stroke(); }); ctx.restore();
    }
    function packet(p, o) { o = o || {}; var q = P2(p[0], p[1], p[2]), r = Math.max(2.2, (o.r || 0.32) * KK); ctx.save(); ctx.globalAlpha *= (o.a == null ? 1 : o.a);
      ctx.fillStyle = o.risky ? '#D24A2F' : '#D24A2F'; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill(); ctx.strokeStyle = o.risky ? '#D24A2F' : '#D24A2F'; ctx.globalAlpha *= 0.55; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(q[0], q[1], r * 1.9, 0, 7); ctx.stroke(); ctx.restore(); }
    function trail(pts, u, len, a) { var n = 10; ctx.save(); ctx.lineCap = 'round'; for (var i = 0; i < n; i++) { var u0 = u - len * i / n, u1 = u - len * (i + 1) / n; if (u1 < 0) break; var A = P2.apply(0, along(pts, u0)), Bq = P2.apply(0, along(pts, u1)); ctx.strokeStyle = hot((a || 1) * (1 - i / n) * 0.8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); } ctx.restore(); }
    function tet(x, y, z, r, spin, col, a) { var c = P2(x, y, z), rr = r * KK * 0.5, V = [[0, -1.7], [1.1 * Math.cos(spin), 0.4], [-1.1 * Math.cos(spin), 0.4], [0.5 * Math.sin(spin), 0.05]].map(function (v) { return [c[0] + v[0] * rr, c[1] + v[1] * rr]; });
      ctx.save(); ctx.globalAlpha *= (a == null ? 1 : a); ctx.strokeStyle = col || '#D24A2F'; ctx.lineWidth = 1.4; ctx.lineJoin = 'round'; ctx.beginPath(); [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]].forEach(function (e) { ctx.moveTo(V[e[0]][0], V[e[0]][1]); ctx.lineTo(V[e[1]][0], V[e[1]][1]); }); ctx.stroke();
      ctx.fillStyle = fa(0.35); ctx.beginPath(); ctx.moveTo(V[0][0], V[0][1]); ctx.lineTo(V[1][0], V[1][1]); ctx.lineTo(V[2][0], V[2][1]); ctx.closePath(); ctx.fill(); ctx.restore(); }
    function ellipse(cx, cy, z, rx, ry, a0, a1) { var pts = [], n = 48; for (var i = 0; i <= n; i++) { var t = a0 + (a1 - a0) * i / n; pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t), z]); } path(pts); }

      var packet0 = packet, trail0 = trail; packet = function (p, o) { if (!idle && !STILL) packet0(p, o); }; trail = function (a, b, c, d) { if (!idle && !STILL) trail0(a, b, c, d); };
      function cyc(T) { var r = cycFn(T); idle = !!r.idle; return r; }
    var D = {
      gateway: { a: function () {
        /* one filter layer, was three (2026-10-26 feedback: too many layers inside) */
        var Z = [10], holes = [[10, 25, 40, 55, 70]], ENTRY = [10, 25, 40, 55, 70], EXIT = [BW, 61, 5], lit = {};
        var routes = ENTRY.map(function (ye) {
          return [[10, ye, BH + 4], [10, ye, Z[0] + 0.6], [10, ye, Z[0] - 0.2], [10, ye, 1.5], [10, 61, 1.5], EXIT]; });
        var t = reduce ? 1.3 : clock, Pk = STILL ? [] : [0, 1, 2, 3, 4].map(function (i) { return { i: i, u: (t / 4.2 + i * 0.2 + (i % 2) * 0.07) % 1 }; });
        Pk.forEach(function (p) { var pos = along(routes[p.i], ease(p.u)); Z.forEach(function (z, L) { if (Math.abs(pos[2] - z) < 1.6) lit[L + ':' + Math.round(pos[1])] = 1; }); });
        gbox(4, 2, 12, BD - 4, 0, 1, { a: 0.14, grid: [3, 16, 1], dots: true }); gbox(7.5, 4, 5, 57, 1, 1, { a: 0.3, grid: [1, 8, 1] }); gbox(7.5, 59, 12.5, 4, 1, 1, { a: 0.4, grid: [3, 1, 1] });
        Z.forEach(function (z, L) { gbox(2.5, 2.5, BW - 5, BD - 5, z - 0.6, 1.2, { a: 0.2 }); /* plain glass, no lattice (2026-10-26); the base keeps its lattice */
          holes[L].forEach(function (hy) { var on = Object.keys(lit).some(function (key) { var s = key.split(':'); return +s[0] === L && Math.abs(+s[1] - hy) < 3; });
            ctx.save(); ctx.strokeStyle = on ? '#D24A2F' : '#D24A2F'; ctx.lineWidth = on ? 2 : 1.2; poly([[7, hy - 3, z + 0.6], [13, hy - 3, z + 0.6], [13, hy + 3, z + 0.6], [7, hy + 3, z + 0.6]]); ctx.fillStyle = on ? hot(0.45) : 'rgba(210,74,47,0.14)'; ctx.fill(); ctx.stroke(); ctx.restore(); }); });
        Pk.forEach(function (p) { var e = ease(p.u); trail(routes[p.i], e, 0.06); packet(along(routes[p.i], e), { a: p.u > 0.94 ? (1 - p.u) / 0.06 : 1 }); });
      } },

      threat: {
        a: function () { /* sensor sheets */
          var C = cyc(3), route = [[-3, 19, 4], [BW + 3, 19, 4]], pos = along(route, C.u), sy = 2 + (BD - 4) * ((reduce ? 0.5 : clock * 0.35) % 1), caged = C.risky && C.u > 0.5;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.12, grid: [4, 10, 1], dots: true });
          [6.5, 9.5, 12.5, 15].forEach(function (z, L) { gbox(2, 2, BW - 4, BD - 4, z - 0.4, 0.8, { a: 0.12 + 0.03 * L, grid: [4, 10, 1] });
            var col = pos[0] > 0.5 && pos[0] < BW - 0.5 ? Math.max(0, 1 - Math.abs(pos[0] - BW / 2) / (BW / 2 + 3)) : 0; if (col > 0.02) { /* only inside the block */ poly([[pos[0] - 2, 17, z + 0.4], [pos[0] + 2, 17, z + 0.4], [pos[0] + 2, 21, z + 0.4], [pos[0] - 2, 21, z + 0.4]]); ctx.fillStyle = (caged ? 'rgba(210,74,47,' : 'rgba(210,74,47,') + (0.25 + 0.5 * col).toFixed(3) + ')'; ctx.fill(); } });
          poly([[1.5, sy, 0.8], [BW - 1.5, sy, 0.8], [BW - 1.5, sy, 16], [1.5, sy, 16]]); ctx.fillStyle = hot(0.1); ctx.fill(); ctx.save(); ctx.setLineDash([3, 2]); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.1; ctx.stroke(); ctx.restore();
          trail(route, C.u, 0.18); packet(pos, { risky: caged });
          if (caged) gbox(pos[0] - 2.4, 16.6, 4.8, 4.8, 1.6, 4.8, { a: 0.06, edge: '#D24A2F', dash: [2, 2], lw: 1.3 });
        },
        b: function () { /* prism */
          var C = cyc(3.2), cx = BW / 2, cy = 19, inP = [[-3, cy, 4], [cx - 3.5, cy, 4]], outP = [[cx + 3.5, cy, 4], [BW + 3, cy, 4]];
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.12, grid: [4, 10, 1], dots: true });
          gbox(cx - 4.5, cy - 9, 9, 18, 0.8, 14, { a: 0.07, grid: [3, 5, 5] }); gbox(cx - 2.5, cy - 5, 5, 10, 2.5, 10, { a: 0.14, grid: [2, 3, 4], inset: 0.8 });
          if (C.u < 0.25) { var e = ease(C.u / 0.25); trail(inP, e, 0.4); packet(along(inP, e)); }
          else if (C.u < 0.75) { var s = (C.u - 0.25) / 0.5;
            for (var i = 0; i < 6; i++) { var ang = i / 6 * Math.PI * 2, lift = Math.sin(Math.PI * s), px = cx - 3.5 + 7 * s, py = cy + Math.sin(ang) * 3.6 * lift, pz = 4 + (5 + 4 * Math.cos(ang)) * lift, risky = C.risky && i === 2 && s > 0.35;
              ctx.save(); ctx.strokeStyle = risky ? 'rgba(210,74,47,0.6)' : 'rgba(210,74,47,0.4)'; ctx.lineWidth = 1; line([cx - 3.5, cy, 4], [px, py, pz]); ctx.restore(); packet([px, py, pz], { r: 0.2, risky: risky }); } }
          else { var e2 = ease((C.u - 0.75) / 0.25); trail(outP, e2, 0.4); packet(along(outP, e2), { risky: C.risky }); }
        },
        c: function () { /* heat wall */
          var C = cyc(3), route = [[-3, 19, 4.5], [BW + 3, 19, 4.5]], pos = along(route, C.u), wx = BW / 2;
          if (!this.heat) this.heat = {}; var H_ = this.heat, now = reduce ? 1 : clock;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.12, grid: [4, 10, 1], dots: true });
          if (Math.abs(pos[0] - wx) < 1) for (var r = 0; r < 4; r++) for (var c = 0; c < 7; c++) { var cyy = 5 + c * 4.3 + 2.15, cz = 1.5 + r * 3.4 + 1.7, dd = Math.hypot(cyy - 19, cz - 4.5); if (dd < 6) H_[r + ':' + c] = { t: now, risky: C.risky && dd < 2.5 }; }
          for (var r2 = 0; r2 < 4; r2++) for (var c2 = 0; c2 < 7; c2++) { var h0 = H_[r2 + ':' + c2], heat = h0 ? Math.max(h0.risky ? 0.55 : 0, 1 - (now - h0.t) / (h0.risky ? 6 : 1.6)) : 0, y0 = 5 + c2 * 4.3, z0 = 1.5 + r2 * 3.4;
            poly([[wx, y0 + 0.3, z0 + 0.3], [wx, y0 + 4, z0 + 0.3], [wx, y0 + 4, z0 + 3.1], [wx, y0 + 0.3, z0 + 3.1]]); ctx.fillStyle = h0 && h0.risky && heat > 0.5 ? 'rgba(210,74,47,' + (0.2 + 0.6 * heat).toFixed(3) + ')' : hot(0.06 + 0.6 * heat); ctx.fill(); ctx.strokeStyle = heat > 0.3 ? '#D24A2F' : 'rgba(210,74,47,0.6)'; ctx.lineWidth = 0.9; ctx.stroke(); }
          gbox(wx - 0.3, 5, 0.6, 30.1, 1.5, 13.6, { a: 0.05, edge: '#D24A2F' });
          trail(route, C.u, 0.18); packet(pos, { risky: C.risky && C.u > 0.5 });
        }
      },

      policy: {
        a: function () { /* switchyard */
          var C = cyc(3.4), pv = [8, 19, 1.2], ang0 = C.risky ? Math.PI / 2 : -Math.PI / 2, sw = ease(seg(C.u, 0.15, 0.35)), cur = -0.0 + (ang0) * sw;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.1, grid: [4, 10, 1] });
          gbox(0.5, 17.5, 6.5, 3, 0.8, 0.6, { a: 0.3, grid: [3, 1, 1] }); gbox(6.5, 1, 3, 11, 0.8, 0.6, { a: 0.3, grid: [1, 4, 1] }); gbox(6.5, 26, 3, 7, 0.8, 0.6, { a: 0.3, grid: [1, 3, 1] }); /* tracks */
          gbox(5.5, 33, 5, 2.5, 0.8, 6, { a: 0.32, grid: [2, 1, 3], edge: C.risky && C.u > 0.6 ? '#D24A2F' : '#D24A2F' }); /* the dead end */
          ctx.save(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.2; ellipse(8, 19, 1.4, 3.6, 3.6, 0, Math.PI * 2); ctx.fillStyle = fa(0.2); ctx.fill(); ctx.stroke(); ctx.restore();
          var tip = [8 + 3.4 * Math.cos(Math.PI + 0) * 0 + 3.4 * Math.sin(-cur) * 0, 19 + 3.4 * Math.sin(cur), 1.5]; ctx.save(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 2.4; line([8, 19, 1.6], [8 + 0, 19 + 3.4 * (C.risky ? sw : -sw), 1.6]); ctx.restore(); /* the switch arm */
          var routeOK = [[-3, 19, 2.6], [8, 19, 2.6], [8, 1, 2.6], [8, -3, 2.6]], routeNo = [[-3, 19, 2.6], [8, 19, 2.6], [8, 32, 2.6]], r = C.risky ? routeNo : routeOK, u = ease(seg(C.u, 0.0, 0.85));
          trail(r, u, 0.12); packet(along(r, u), { risky: C.risky && C.u > 0.35, a: !C.risky && C.u > 0.9 ? (1 - C.u) / 0.1 : 1 });
        },
        b: function () { /* rule plates */
          var C = cyc(3.4), Y = 19, plates = [3.5, 8, 12.5], closed = C.risky ? ease(seg(C.u, 0.45, 0.6)) : 0;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.1, grid: [4, 10, 1] });
          var routeOK = [[-3, Y, 5], [8, Y, 5], [8, Y, 5], [8, 1, 5], [8, -3, 5]], routeNo = [[-3, Y, 5], [11.5, Y, 5]], r = C.risky ? routeNo : [[-3, Y, 5], [14, Y, 5], [14, 1, 5], [14, -3, 5]], u = ease(seg(C.u, 0, 0.85));
          var pos = along(r, u);
          plates.forEach(function (px, i) { var near = Math.max(0, 1 - Math.abs(pos[0] - px) / 2.5) * (Math.abs(pos[1] - Y) < 2 ? 1 : 0), shut = i === 2 ? closed : 0;
            gbox(px - 0.5, Y - 7, 1, 14, 0.8, 11, { a: 0.24 + 0.25 * near, grid: [1, 4, 4], edge: near > 0.4 ? '#D24A2F' : '#D24A2F' });
            poly([[px + 0.6, Y - 2.4, 2.6], [px + 0.6, Y + 2.4, 2.6], [px + 0.6, Y + 2.4, 7.4], [px + 0.6, Y - 2.4, 7.4]]); ctx.fillStyle = shut > 0 ? 'rgba(210,74,47,' + (0.15 + 0.5 * shut).toFixed(3) + ')' : 'rgba(210,74,47,0.14)'; ctx.fill(); ctx.strokeStyle = shut > 0.5 ? '#D24A2F' : '#D24A2F'; ctx.lineWidth = 1.2; ctx.stroke(); });
          trail(r, u, 0.12); packet(pos, { risky: C.risky && C.u > 0.4, a: !C.risky && C.u > 0.9 ? (1 - C.u) / 0.1 : 1 });
        },
        c: function () { /* decision cube */
          var C = cyc(3.6), cc = [8, 21], hold = seg(C.u, 0.3, 0.55), go = ease(seg(C.u, 0.55, 0.85)), pulse = hold > 0 && hold < 1 ? 0.5 + 0.5 * Math.sin(clock * 10) : 0;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.1, grid: [4, 10, 1] });
          var okC = [8, 6], noC = [8, 33];
          gbox(okC[0] - 3, okC[1] - 3, 6, 6, 0.8, 6, { a: !C.risky && go > 0.6 ? 0.45 : 0.18, grid: [2, 2, 2], edge: !C.risky && go > 0.6 ? '#D24A2F' : '#D24A2F' });
          gbox(cc[0] - 4.5, cc[1] - 4.5, 9, 9, 0.8, 9, { a: 0.1 + 0.15 * pulse, grid: [3, 3, 3], dots: true }); gbox(cc[0] - 2.2, cc[1] - 2.2, 4.4, 4.4, 3, 4.4, { a: 0.3 + 0.35 * pulse, inset: 0.6, edge: pulse > 0.5 ? '#D24A2F' : '#D24A2F' });
          gbox(noC[0] - 2.5, noC[1] - 2.5, 5, 5, 0.8, 5, { a: C.risky && go > 0.6 ? 0.5 : 0.16, grid: [2, 2, 2], edge: C.risky && go > 0.6 ? '#D24A2F' : '#D24A2F' });
          var inR = [[-3, 19, 4], [cc[0], cc[1], 5.2]], outR = C.risky ? [[cc[0], cc[1], 5.2], [noC[0], noC[1], 3]] : [[cc[0], cc[1], 5.2], [okC[0], okC[1], 4], [8, -3, 4]];
          if (C.u < 0.3) { var e = ease(C.u / 0.3); trail(inR, e, 0.3); packet(along(inR, e)); } else if (C.u < 0.55) packet([cc[0], cc[1], 5.2], { r: 0.26 }); else { trail(outR, go, 0.25); packet(along(outR, go), { risky: C.risky, a: !C.risky && go > 0.95 ? 0.4 : 1 }); }
        }
      },

      governance: {
        a: function () { /* ledger stacks */
          var C = cyc(3), base = [1, 2, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1], col = C.n % 12, land = ease(seg(C.u, 0.35, 0.8)); /* lower stacks that stay low, was up to 3 and growing (2026-10-26 feedback) */
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.6, { a: 0.1, grid: [8, 4, 1] });
          var drop = [[28, BD + 3, 3], [28, BD - 3, 3]];
          for (var r = 1; r >= 0; r--) for (var c = 0; c < 6; c++) { var kk = r * 6 + c, px = 4 + c * 8.4, py = 3 + r * 11.5, n = base[kk];
            for (var lv = 0; lv < n; lv++) gbox(px, py, 6, 8.5, 0.6 + lv * 1.4, 1, { a: 0.2 + 0.04 * lv, grid: [2, 2, 1] });
            if (kk === col && C.u > 0.35) { var zl = 0.6 + n * 1.4 + (1 - land) * 7; gbox(px, py, 6, 8.5, zl, 1, { a: 0.5, grid: [2, 2, 1], edge: '#D24A2F' }); if (land < 1) packet([px + 3, py + 4.2, zl + 1.5], { a: 1 - land }); } }
          if (C.u < 0.35) { var e = ease(C.u / 0.35); trail(drop, e, 0.5); packet(along(drop, e)); }
        },
        b: function () { /* audit rail */
          var C = cyc(2.6), step = ease(seg(C.u, 0.5, 0.85)), n = 9;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.6, { a: 0.1, grid: [8, 4, 1] });
          gbox(3, 9.5, BW - 6, 7, 0.6, 1.2, { a: 0.26, grid: [12, 2, 1], dots: true }); /* the rail */
          for (var i = 0; i < n; i++) { var x = 5 + (i - step) * 5.6; if (x < 3.5) continue; var newest = i === n - 1; gbox(x, 10.5, 4, 5, 1.8, 4, { a: newest ? 0.45 : 0.22, grid: [2, 2, 2], edge: newest ? '#D24A2F' : '#D24A2F' }); }
          var r = [[28, BD + 3, 3.5], [28, 13, 3.5], [5 + (n - 1 - step) * 5.6 + 2, 13, 4]]; if (C.u < 0.5) { var e = ease(C.u / 0.5); trail(r, e, 0.3); packet(along(r, e)); }
        },
        c: function () { /* vault grid */
          var C = cyc(2.8), slot = C.n % 24, seal = ease(seg(C.u, 0.55, 0.9));
          gbox(2, 2, BW - 4, BD - 4, 0, 2.2, { a: 0.14, grid: [8, 3, 1] }); /* the slab */
          for (var k2 = 0; k2 < 24; k2++) { var c = k2 % 8, r = Math.floor(k2 / 8), x = 2.6 + c * 6.35, y = 2.6 + r * 6.95, filled = k2 < slot || (k2 === slot && C.u > 0.55);
            poly([[x, y, 2.25], [x + 5.2, y, 2.25], [x + 5.2, y + 5.8, 2.25], [x, y + 5.8, 2.25]]); ctx.fillStyle = filled ? fa(k2 === slot ? 0.3 + 0.4 * seal : 0.38) : 'rgba(210,74,47,0.1)'; ctx.fill(); ctx.strokeStyle = filled ? '#D24A2F' : 'rgba(210,74,47,0.45)'; ctx.lineWidth = 0.9; ctx.stroke();
            if (filled) { ctx.save(); ctx.strokeStyle = k2 === slot ? '#D24A2F' : 'rgba(210,74,47,0.7)'; poly([[x + 1, y + 1, 2.3], [x + 4.2, y + 1, 2.3], [x + 4.2, y + 4.8, 2.3], [x + 1, y + 4.8, 2.3]]); ctx.stroke(); ctx.restore(); } }
          var sc = slot % 8, sr = Math.floor(slot / 8), tx = 2.6 + sc * 6.35 + 2.6, ty = 2.6 + sr * 6.95 + 2.9, r2 = [[28, BD + 3, 3], [28, BD - 2, 3], [tx, ty, 7], [tx, ty, 2.4]];
          if (C.u < 0.6) { var e = ease(C.u / 0.6); trail(r2, e, 0.25); packet(along(r2, e)); }
          if (C.u > 0.55 && C.u < 0.95) { ctx.save(); ctx.strokeStyle = 'rgba(210,74,47,' + (1 - seal).toFixed(3) + ')'; ctx.lineWidth = 1.4; ellipse(tx, ty, 2.4, 2 + 6 * seal, 2 + 6 * seal, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
        }
      },

      eval: {
        a: function () { /* test loop */
          var c = reduce ? 1 : clock, cx = BW / 2, cy = 22, R = 4.6, a = c * 1.5, laps = Math.floor((a + Math.PI / 2) / (Math.PI * 2));
          gbox(2, 9, BW - 4, BD - 11, 0, 0.8, { a: 0.16, grid: [3, 6, 1], dots: true });
          ctx.save(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.6; ellipse(cx, cy, 1, R, R * 2, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
          [0, 1, 2].forEach(function (k2) { var hh = 2 + ((laps + k2 * 2) % 5) * 1.6; gbox(3 + k2 * 4, 3, 3, 3, 0, hh, { a: 0.3, grid: [1, 1, Math.max(1, Math.round(hh / 1.6))] }); });
          var hit = Math.max(0, Math.cos(a)) > 0.96; gbox(cx + R + 1.4, cy - 1.2, 2.4, 2.4, 0.8, 5, { a: hit ? 0.7 : 0.25, edge: hit ? '#D24A2F' : '#D24A2F' });
          gbox(2, 9, BW - 4, BD - 11, 0, BH - 4, { a: 0.03, dash: [2, 3], edge: 'rgba(210,74,47,0.7)', lw: 1 });
          tet(cx + R * Math.cos(a), cy + R * 2 * Math.sin(a), 1, 3, a * 2, '#D24A2F', 1);
        },
        b: function () { /* nested sandboxes */
          var C = cyc(2.4), cx = BW / 2, cy = 19, fl = C.u > 0.7 ? (C.u - 0.7) / 0.3 : -1, c = reduce ? 1 : clock;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.6, { a: 0.1, grid: [4, 10, 1] });
          [[6.8, 15, 14], [4.8, 10.5, 10], [2.8, 6, 6]].forEach(function (s, i) { var lit = fl >= 0 ? Math.max(0, 1 - Math.abs(fl * 3 - (2 - i)) ) : 0;
            gbox(cx - s[0], cy - s[1], s[0] * 2, s[1] * 2, 0.6 + i * 1.5, s[2], { a: 0.05 + 0.06 * i + 0.3 * lit, grid: i === 0 ? [3, 6, 3] : [2, 3, 2], dash: i === 0 ? [3, 3] : null, edge: lit > 0.4 ? '#D24A2F' : '#D24A2F', lw: i === 2 ? 1.4 : 1 }); });
          tet(cx + 1.6 * Math.sin(c * 2.1), cy + 3.4 * Math.sin(c * 1.3), 3.6 + Math.abs(Math.sin(c * 3)) * 1.5, 2.6, c * 2, '#D24A2F', 1);
        },
        c: function () { /* replay lanes */
          var c = reduce ? 1 : clock, lanes = [4, 8, 12], speeds = [0.42, 0.31, 0.55];
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.6, { a: 0.1, grid: [4, 10, 1] });
          lanes.forEach(function (lx, i) { gbox(lx - 1.2, 3, 2.4, 30, 0.6, 0.6, { a: 0.24, grid: [1, 8, 1] });
            var u = (c * speeds[i] + i * 0.3) % 1, done = Math.floor(c * speeds[i] + i * 0.3), at = u > 0.9;
            gbox(lx - 1.6, 32, 3.2, 1, 0.6, 6, { a: at ? 0.6 : 0.2, edge: at ? '#D24A2F' : '#D24A2F' }); /* the gate */
            var stack = done % 5; for (var s2 = 0; s2 < stack; s2++) gbox(lx - 1.4, 34, 2.8, 2.6, 0.6 + s2 * 1.2, 0.9, { a: 0.35, grid: [1, 1, 1] }); /* results */
            var rr = [[lx, 4, 2], [lx, 31, 2]]; trail(rr, u, 0.2); packet(along(rr, u), { r: 0.26 }); });
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, BH - 3, { a: 0.02, dash: [2, 3], edge: 'rgba(210,74,47,0.6)', lw: 1 });
        }
      }
    };

      /* every block holds the same object as the Gateway (2026-10-21): three lattice layers with openings, sized to the block.
         Openings run along the block's long side; more on the top layer, fewer below (the Gateway's 5, 3, 2 at 80 long). */
      D.layered = function () {
        var lng = BD >= BW, Lg = lng ? BD : BW, Sh = lng ? BW : BD, zs = [0.275, 0.525, 0.775].map(function (f) { return BH * f; });
        var counts = [Math.max(2, Math.round(Lg / 16)), Math.max(2, Math.round(Lg / 27)), Math.max(1, Math.round(Lg / 40))];
        var at = function (u, v, z) { return lng ? [v, u, z] : [u, v, z]; };
        gbox(lng ? 4 : 2, lng ? 2 : 4, lng ? BW - 8 : BW - 4, lng ? BD - 4 : BD - 8, 0, 1, { a: 0.14, grid: lng ? [3, 16, 1] : [16, 3, 1], dots: true }); /* the floor */
        zs.forEach(function (z, li) {
          gbox(2.5, 2.5, BW - 5, BD - 5, z - 0.6, 1.2, { a: 0.16 + 0.04 * li, grid: lng ? [4, 14, 1] : [14, 4, 1], dots: li === 2 }); /* the layer */
          var n = counts[2 - li], c = Sh / 2, hw = Math.min(3, Sh * 0.15), hl = 3;
          for (var k2 = 0; k2 < n; k2++) { var u = Lg * (k2 + 0.5) / n;
            ctx.save(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.2; poly([at(u - hl, c - hw, z + 0.6), at(u + hl, c - hw, z + 0.6), at(u + hl, c + hw, z + 0.6), at(u - hl, c + hw, z + 0.6)]); ctx.fillStyle = 'rgba(210,74,47,0.14)'; ctx.fill(); ctx.stroke(); ctx.restore(); } /* its openings */
        });
      };
      /* the agent estate's objects (2026-10-21): one per agent type, in the control plane's volume style; a small agent rides on each */
      /* each agent type gets its own small variation on the tetrahedron, picked in review/agent-estate-lab (2026-10-22) */
      D.agentTop = function (kind) {
        var form = (AGENT_FORMS && AGENT_FORMS[kind]) || (kind === 'shadow' ? 'ghost' : 'tet');
        if (kind === 'containers' && ((window.__poAgentTune || {}).containerForm || 'cube') === 'cube') form = 'boxed'; /* the agent lab (2026-10-29): a containerized agent inside its container, a see-through cube */
        var ATF = (window.__poAgentTune || {}).forms; if (ATF && ATF[kind]) form = ATF[kind]; if (opts.galleryForm && opts.zoomZone === kind) form = opts.galleryForm; /* the agent lab's look gallery (2026-10-29): a picked look per type, or one look per gallery tile */
        var cx = BW / 2, cy = BD / 2, R = Math.min(BW, BD) * 0.4, z0 = BH + (D.lift == null ? 6 : D.lift), spin = { containers: 0.2, serverless: 0.9, saas: 1.6, shadow: 0.5, endpoints: 1.2 }[kind] || 0;
        /* 2026-11-05: agent motion options (window.__poAgentMotion: 'none' | 'float' | 'spin' | 'pulse' | 'orbit'), each agent on its own phase */
        var MV = null, AMO = window.__poAgentMotion || 'none'; if (AMO !== 'none' && !reduce) { var ph = { containers: 0, serverless: 1.3, saas: 2.6, shadow: 3.9, endpoints: 5.2 }[kind] || 0, tt = performance.now() / 1000; /* real time: the lab clock here is frozen in still mode */
          MV = { dx: 0, dy: 0, dz: 0, ds: 1, dsp: 0 };
          if (AMO === 'float') MV.dz = (Math.sin(tt * 1.3 + ph) * 0.5 + 0.5) * R * 0.35;
          else if (AMO === 'spin') MV.dsp = tt * 0.55 + ph;
          else if (AMO === 'pulse') MV.ds = 1 + 0.08 * Math.sin(tt * 1.8 + ph);
          else if (AMO === 'orbit') { MV.dx = Math.cos(tt * 0.8 + ph) * R * 0.22; MV.dy = Math.sin(tt * 0.8 + ph) * R * 0.22; } }
        var HA0 = HOVA[kind] || 0; if (HA0 > 0.001) { if (!MV) MV = { dx: 0, dy: 0, dz: 0, ds: 1, dsp: 0 }; MV.dsp += HSPIN[kind] || 0; MV.dz *= 1 - HA0; } /* hovered: turns slowly, no bob */
        /* agent colors as on the Draco hero (sampled 2026-10-27): solid near-black faces (#0C0C0C) with colored edges; shadow agents
           grey #4A4845 (Draco's shadow stroke), custom agents (containerized, serverless) Warm/700 #D24A2F. SaaS and endpoint agents stay as they were */
        /* the agent lab (2026-10-29): window.__poAgentTune = { custom: 'all' | 'cs', edge: 'r,g,b', face: 'solid' | 'tint', lw (x), shadowEdge: 'r,g,b', shadowLine: 'dot' | 'dash' | 'solid' }.
           Default: every agent but the shadow ones drawn as Draco's custom agent (Warm/700 #D24A2F edges, near-black faces) */
        var AT = window.__poAgentTune || {}, CUST = AT.custom === 'cs' ? { containers: 1, serverless: 1 } : { containers: 1, serverless: 1, saas: 1, endpoints: 1 }, LWK = AT.lw == null ? 1 : +AT.lw;
        var AC = kind === 'shadow' ? (AT.shadowEdge || '74,72,69') : CUST[kind] ? (window.__poAgentInk === 'grey' ? (AT.shadowEdge || '74,72,69') : (AT.edge || '210,74,47')) : null, /* 2026-11-04: the page's Agents switch can draw them grey (#8E8B86); shadow agents keep their darker dotted grey */ EDGE = AC ? 'rgb(' + AC + ')' : '#D24A2F', FACE = AC && AT.face !== 'tint' ? '#0C0C0C' : null, fa0 = fa; if (AC) fa = function (a) { return 'rgba(' + AC + ',' + Math.max(0, a).toFixed(3) + ')'; };
        function tetra(x, y, zb, r, sp, o) { o = o || {}; if (MV) { x += MV.dx; y += MV.dy; zb += MV.dz; r *= MV.ds; sp += MV.dsp; } var h = r * 1.6, inv = !!o.inv, zBase = inv ? zb + h : zb, zTip = inv ? zb : zb + h;
          var B = [0, 1, 2].map(function (k2) { var t = sp + k2 * Math.PI * 2 / 3; return [x + r * Math.cos(t), y + r * Math.sin(t), zBase]; }), A = [x, y, zTip];
          var faces = [[B[0], B[1], A], [B[1], B[2], A], [B[2], B[0], A]].map(function (f) { var m = (f[0][0] + f[1][0]) / 2 * YS + (f[0][1] + f[1][1]) / 2 * YC; return { f: f, d: m }; }).sort(function (a, b) { return a.d - b.d; });
          var g = o.ghost, k = o.k == null ? 1 : o.k; ctx.save(); ctx.lineJoin = 'round'; if (g) { var SL = AT.shadowLine || 'dot'; if (SL === 'dot') { ctx.setLineDash([0.01, 3.2]); ctx.lineCap = 'round'; } else if (SL === 'dash') ctx.setLineDash([3, 2.5]); } /* shadow agents: dotted edges by default (2026-10-27) */
          if (!inv) { poly(B); ctx.fillStyle = FACE || fa((g ? 0.05 : 0.18) * k); ctx.fill(); ctx.strokeStyle = fa(g ? 0.5 : 0.7); ctx.lineWidth = 1; ctx.stroke(); }
          faces.forEach(function (q, k2) { poly(q.f); ctx.fillStyle = FACE || fa((g ? 0.1 + 0.05 * k2 : 0.2 + 0.12 * k2) * k); ctx.fill(); ctx.strokeStyle = o.edge || EDGE; ctx.lineWidth = (o.lw || (g ? 1.8 : 1.5)) * LWK; ctx.stroke(); });
          if (inv) { poly(B); ctx.fillStyle = FACE || fa(0.3 * k); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = o.lw || 1.5; ctx.stroke(); }
          ctx.restore(); return { B: B, A: A, h: h }; }
        function tether(x, y, zt) { if (MV) { x += MV.dx; y += MV.dy; zt += MV.dz; } if (zt - BH > 1) { ctx.save(); ctx.strokeStyle = fa(0.45); ctx.lineWidth = 1; ctx.setLineDash([1.5, 2.5]); line([x, y, BH], [x, y, zt]); ctx.restore(); } }
        function ring(x, y, zr, rr, dash) { ctx.save(); ctx.strokeStyle = fa(0.75); ctx.lineWidth = 1.1; if (dash) ctx.setLineDash(dash); var pts = []; for (var a = 0; a <= 40; a++) { var t = a / 40 * Math.PI * 2; pts.push([x + rr * Math.cos(t), y + rr * Math.sin(t), zr]); } path(pts); ctx.stroke(); ctx.restore(); }
        var F = {
          tet: function () { tether(cx, cy, z0); tetra(cx, cy, z0, R, spin); },
          boxed: function () { /* a container in the reference box style (2026-10-29): floor in the control plane cubes' fill, walls and top outline only,
               solid #D24A2F edges in front, dashed hidden edges behind, a flattened dot on every corner; the agent stands inside */
            var s = R * 1.25, x0 = cx - s, x1 = cx + s, y0 = cy - s, y1 = cy + s, zb = BH + 0.2, zt = zb + R * 2.2, C = AC || '210,74,47', P8 = []; /* edges in the agent's color, as the endpoint plinth's (2026-10-29) */
            [x0, x1].forEach(function (x) { [y0, y1].forEach(function (y) { [zb, zt].forEach(function (z) { P8.push([x, y, z]); }); }); });
            var lw = 0.9 * LWK;
            ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
            var WF = AC ? (FACE || 'rgba(' + AC + ',0.14)') : 'rgba(210,74,47,' + (TUNE().wall == null ? WALL_A : +TUNE().wall).toFixed(3) + ')'; /* the endpoint plinth's treatment (2026-10-29): a solid near-black floor (a light tint with Tinted glass) */
            poly([[x0, y0, zb], [x1, y0, zb], [x1, y1, zb], [x0, y1, zb]]); ctx.fillStyle = WF; ctx.fill(); /* the floor */
            ctx.strokeStyle = 'rgba(' + C + ',0.85)'; ctx.lineWidth = lw; ctx.setLineDash([2.5, 2.5]); /* hidden edges, dashed */
            line([x0, y0, zb], [x1, y0, zb]); line([x0, y0, zb], [x0, y1, zb]); line([x0, y0, zb], [x0, y0, zt]); ctx.setLineDash([]);
            ctx.restore();
            tetra(cx, cy, zb + 0.4, R * 0.78, spin);
            ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
            /* no fill on the walls (2026-10-29): only the floor carries the cubes' fill; walls and top are outline only */
            ctx.strokeStyle = 'rgb(' + C + ')'; ctx.lineWidth = lw;
            line([x1, y0, zb], [x1, y1, zb]); line([x1, y1, zb], [x0, y1, zb]); /* floor, front */
            line([x1, y0, zb], [x1, y0, zt]); line([x1, y1, zb], [x1, y1, zt]); line([x0, y1, zb], [x0, y1, zt]); /* uprights */
            line([x0, y0, zt], [x1, y0, zt]); line([x1, y0, zt], [x1, y1, zt]); line([x1, y1, zt], [x0, y1, zt]); line([x0, y1, zt], [x0, y0, zt]); /* top */
            ctx.fillStyle = 'rgb(' + C + ')'; var rx = Math.max(1.8, 0.3 * KK); P8.forEach(function (p) { var q = P2(p[0], p[1], p[2]); ctx.beginPath(); ctx.ellipse(q[0], q[1], rx, rx * 0.62, 0, 0, 7); ctx.fill(); }); /* corner dots, flattened like the floor */
            ctx.restore(); },
          ghost: function () { tether(cx, cy, z0); tetra(cx, cy, z0, R, spin, { ghost: true }); },
          ghostring: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R * 0.85, spin, { ghost: true }); ring(cx, cy, BH + 0.3, R * 1.35, [2, 3]); },
          ghostpair: function () { tetra(cx + R * 0.55, cy - R * 0.45, z0, R * 0.7, spin + 0.5, { ghost: true, k: 0.6, edge: fa(0.55), lw: 1.1 }); tether(cx, cy, z0); tetra(cx - R * 0.2, cy + R * 0.25, z0, R * 0.85, spin, { ghost: true }); },
          cluster: function () { var rr = R * 0.55; [[-0.55, 0.45], [0.55, 0.45], [0, -0.5]].map(function (d) { return [cx + d[0] * R * 1.15, cy + d[1] * R * 1.15]; }).sort(function (a, b) { return (a[0] * YS + a[1] * YC) - (b[0] * YS + b[1] * YC); }).forEach(function (p, i) { tetra(p[0], p[1], z0, rr, spin + i * 0.7); }); },
          nested: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R, spin, { k: 0.55 }); ctx.save(); ctx.globalAlpha *= 0.95; tetra(cx, cy, z0 + t.h * 0.12, R * 0.45, spin + 0.6, { k: 1.6, lw: 1.2 }); ctx.restore(); },
          echo: function () { ctx.save(); [0.22, 0.45].forEach(function (a, i) { ctx.globalAlpha = a; tetra(cx - R * (0.9 - i * 0.45), cy + R * (0.9 - i * 0.45), z0, R * 0.8, spin, { ghost: false, k: 0.5, lw: 1 }); }); ctx.restore(); tether(cx, cy, z0); tetra(cx, cy, z0, R * 0.9, spin); },
          stacked: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R * 0.9, spin); tetra(cx, cy, z0 + t.h + 1.2, R * 0.5, spin + 1.0, { k: 1.2, lw: 1.2 }); },
          plinth: function () { var w = R * 1.7; gbox(cx - w / 2, cy - w / 2, w, w, BH + 0.2, 1.8, AC ? { a: 0.28, lw: LWK, edge: EDGE, flat: FACE || 'rgba(' + AC + ',0.14)' } : { a: 0.28, lw: 1 }); tetra(cx, cy, BH + 2.2, R * 0.82, spin); },
          window: function () { var w = R * 2.1, hh = R * 2.0, y0 = cy - R * 0.85; ctx.save(); ctx.lineWidth = AC ? LWK : 1; ctx.strokeStyle = AC ? EDGE : fa(0.6); poly([[cx - w / 2, y0, z0], [cx + w / 2, y0, z0], [cx + w / 2, y0, z0 + hh], [cx - w / 2, y0, z0 + hh]]); ctx.fillStyle = AC ? (FACE || 'rgba(' + AC + ',0.14)') : fa(0.08); ctx.fill(); ctx.stroke(); /* the app window gets the endpoint plinth's treatment (2026-10-29): solid near-black, edges in the agent's color */ line([cx - w / 2, y0, z0 + hh - 1.6], [cx + w / 2, y0, z0 + hh - 1.6]); ctx.restore(); tether(cx, cy + R * 0.2, z0); tetra(cx, cy + R * 0.2, z0, R * 0.8, spin); },
          screen: function () { /* a monitor behind the agent: screen on a neck, a small foot on the ground (2026-11-12) */
            var w = R * 2.4, hh = R * 1.55, sh = R * 0.75, y0 = cy - R * 0.9, zb = z0 + sh; ctx.save(); ctx.lineWidth = AC ? LWK : 1; ctx.strokeStyle = AC ? EDGE : fa(0.6); ctx.fillStyle = AC ? (FACE || 'rgba(' + AC + ',0.14)') : fa(0.08);
            poly([[cx - R * 0.55, y0 - R * 0.28, z0], [cx + R * 0.55, y0 - R * 0.28, z0], [cx + R * 0.55, y0 + R * 0.28, z0], [cx - R * 0.55, y0 + R * 0.28, z0]]); ctx.fill(); ctx.stroke(); line([cx, y0, z0], [cx, y0, zb]);
            poly([[cx - w / 2, y0, zb], [cx + w / 2, y0, zb], [cx + w / 2, y0, zb + hh], [cx - w / 2, y0, zb + hh]]); ctx.fill(); ctx.stroke(); var bz = R * 0.16; poly([[cx - w / 2 + bz, y0, zb + bz], [cx + w / 2 - bz, y0, zb + bz], [cx + w / 2 - bz, y0, zb + hh - bz], [cx - w / 2 + bz, y0, zb + hh - bz]]); ctx.globalAlpha *= 0.55; ctx.stroke(); ctx.restore();
            tether(cx, cy + R * 0.25, z0); tetra(cx, cy + R * 0.25, z0, R * 0.78, spin); },
          cloud: function () { /* a cloud behind the agent, standing on the slab (2026-11-12) */
            var y0 = cy - R * 0.9, pts = (window.__poCloudOL = window.__poCloudOL || (function (R) { /* cloud outline (2026-11-12 v2): a flat-bottomed capsule with round ends, three bumps on top; [u, h] pairs */ var rE = 0.42 * R, a = 1.03 * R, U = a + rE, CS = [[-a, rE, rE], [a, rE, rE], [-0.5 * R, 0.78 * R, 0.52 * R], [0.12 * R, 1.02 * R, 0.72 * R], [0.72 * R, 0.74 * R, 0.46 * R]], o = [], q, k;
      for (q = 0; q <= 56; q++) { var u = -U + 2 * U * q / 56, v = Math.abs(u) <= a ? 2 * rE : 0; CS.forEach(function (c) { var d = u - c[0]; if (Math.abs(d) <= c[2]) v = Math.max(v, c[1] + Math.sqrt(c[2] * c[2] - d * d)); }); o.push([u, v]); }
      for (k = 1; k <= 8; k++) { var t1 = -Math.PI / 2 * k / 8; o.push([a + rE * Math.cos(t1), rE + rE * Math.sin(t1)]); }
      for (k = 0; k < 8; k++) { var t2 = -Math.PI / 2 - Math.PI / 2 * k / 8; o.push([-a + rE * Math.cos(t2), rE + rE * Math.sin(t2)]); } return o; }))(R).map(function (p) { return [cx + p[0], y0, z0 + 0.3 + p[1]]; });
            ctx.save(); ctx.lineWidth = AC ? LWK : 1; ctx.strokeStyle = AC ? EDGE : fa(0.6); ctx.lineJoin = 'round'; poly(pts); ctx.fillStyle = AC ? (FACE || 'rgba(' + AC + ',0.14)') : fa(0.08); ctx.fill(); ctx.stroke(); ctx.restore();
            tether(cx, cy + R * 0.25, z0); tetra(cx, cy + R * 0.25, z0, R * 0.78, spin); },
          ring: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R * 0.85, spin); ring(cx, cy, z0 + t.h * 0.35, R * 1.25); },
          orbit: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R * 0.85, spin); ring(cx, cy, z0 + t.h * 0.35, R * 1.25, [1.5, 3]); [0.4, 2.5, 4.4].forEach(function (a) { var p = [cx + R * 1.25 * Math.cos(a), cy + R * 1.25 * Math.sin(a), z0 + t.h * 0.35]; gbox(p[0] - 0.7, p[1] - 0.7, 1.4, 1.4, p[2] - 0.7, 1.4, { a: 0.9, lw: 0.8 }); }); },
          inverted: function () { tetra(cx, cy, z0 + 1, R, spin, { inv: true, ghost: kind === 'shadow' }); tether(cx, cy, z0 + 1); },
          octa: function () { tether(cx, cy, z0); var h = R * 1.1, zm = z0 + h, B = [0, 1, 2, 3].map(function (k2) { var t = spin + k2 * Math.PI / 2; return [cx + R * Math.cos(t), cy + R * Math.sin(t), zm]; }), T2 = [cx, cy, zm + h], Bo = [cx, cy, z0];
            var faces = []; for (var k2 = 0; k2 < 4; k2++) { faces.push([B[k2], B[(k2 + 1) % 4], Bo]); faces.push([B[k2], B[(k2 + 1) % 4], T2]); }
            faces.map(function (f) { var m = (f[0][0] + f[1][0] + f[2][0]) / 3 * YS + (f[0][1] + f[1][1] + f[2][1]) / 3 * YC + (f[2][2] > zm ? 0.01 : 0); return { f: f, d: m }; }).sort(function (a, b) { return a.d - b.d; }).forEach(function (q, i) { poly(q.f); ctx.fillStyle = fa(0.15 + 0.04 * i); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 1.4; ctx.lineJoin = 'round'; ctx.stroke(); }); },
          split: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R, spin, { k: 0.8 }); var u = 0.45, cut = t.B.map(function (b) { return lerp3(b, t.A, u); }); ctx.save(); poly(cut); ctx.fillStyle = fa(0.35); ctx.fill(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore(); }
        };
        try { (F[form] || F.tet)(); } finally { fa = fa0; }
      };
      D.agent = {
        containers: function () { gbox(3, 3, 17, 17, 0, 1, { a: 0.14, grid: [4, 4, 1], dots: true });
          gbox(4, 5, 7, 13, 1, 4.5, { a: 0.28, grid: [2, 4, 2] }); gbox(12.5, 5, 7, 13, 1, 4.5, { a: 0.28, grid: [2, 4, 2] }); gbox(8, 6, 7, 11, 5.5, 4.5, { a: 0.36, grid: [2, 3, 2], inset: 0.8 }); },
        serverless: function () { gbox(3, 3, 17, 17, 0, 0.8, { a: 0.12, grid: [4, 4, 1], dots: true });
          var c = [[6.5, 15.5, 1.5], [11.5, 8.5, 4.5], [16.5, 15.5, 7]]; ctx.save(); ctx.setLineDash([2, 2]); ctx.strokeStyle = fa(0.7); ctx.lineWidth = 1; line([c[0][0], c[0][1], c[0][2] + 2.5], [c[1][0], c[1][1], c[1][2] + 2.5]); line([c[1][0], c[1][1], c[1][2] + 2.5], [c[2][0], c[2][1], c[2][2] + 2.5]); ctx.restore();
          c.forEach(function (q, i) { gbox(q[0] - 2.5, q[1] - 2.5, 5, 5, q[2], 5, { a: 0.3 + 0.05 * i, grid: [2, 2, 2], inset: i === 2 ? 0.6 : 0 }); }); },
        saas: function () { gbox(3, 3, 17, 17, 0, 0.8, { a: 0.12, grid: [4, 4, 1], dots: true });
          gbox(6, 13, 13, 1.2, 0.8, 8, { a: 0.22, grid: [3, 1, 3] }); gbox(4, 7, 15, 1.2, 0.8, 10, { a: 0.3, grid: [4, 1, 4] });
          ctx.save(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.2; line([4.6, 8.25, 8.6], [18.4, 8.25, 8.6]); [[6, 6.8, 12], [6, 5.2, 10], [6, 3.6, 13]].forEach(function (l) { line([l[0], 8.25, l[1]], [l[2], 8.25, l[1]]); }); ctx.restore(); /* a title bar and lines of an app */ },
        shadow: function () { gbox(3, 3, 17, 17, 0, 0.8, { a: 0.1, grid: [4, 4, 1] });
          gbox(5, 5, 13, 13, 0.8, 10, { a: 0.04, dash: [2, 2], grid: [3, 3, 3], lw: 1 }); /* unregistered: a dashed ghost of a case */
            },
        endpoints: function () { gbox(3, 3, 17, 17, 0, 0.8, { a: 0.12, grid: [4, 4, 1], dots: true });
          gbox(5, 8, 13, 9, 0.8, 1, { a: 0.34, grid: [4, 3, 1] }); /* the laptop's base */
          gbox(5, 6.8, 13, 1.2, 1.8, 8.5, { a: 0.3, grid: [4, 1, 3] }); /* its screen */
          ctx.save(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.1; poly([[6.2, 8.05, 3], [16.8, 8.05, 3], [16.8, 8.05, 9.2], [6.2, 8.05, 9.2]]); ctx.stroke(); ctx.restore(); }
      };
      return D;
    }
    function blockCycle(id) { /* the shared route's timing, per block (seconds within one CYC) */
      var pc = pclock(), n = Math.floor(pc / CYC), t = pc - n * CYC, risky = n % 3 === 2;
      return function (T) {
        if (id === 'threat') { var u = seg(t, 1.6, 2.6); return { u: u, n: n, risky: risky, idle: u <= 0 || u >= 1 }; }
        if (id === 'policy') { var u2 = seg(t, 2.75, 3.95); return { u: u2, n: n, risky: risky, idle: u2 <= 0 || (u2 >= 1 && !risky) }; }
        if (id === 'governance') { var u3 = risky ? 0 : seg(t, 3.95, 5.15), m = n - Math.floor((n + 1) / 3); return { u: u3, n: m, risky: false, idle: u3 <= 0 || u3 >= 1 }; }
        var u4 = (pc / T) % 1; return { u: u4, n: Math.floor(pc / T), risky: Math.floor(pc / T) % 3 === 2, idle: false }; /* gateway, eval: their own loops */
      };
    }
    var SCENE = {};
    ['gateway', 'threat', 'policy', 'governance', 'eval'].forEach(function (id) {
      SCENE[id] = function (x, y, w, d, z0, h) { if (EMPTY || TUNE().empty) return; /* TUNE().empty: the color lab's Empty the cubes (2026-10-29) */ var DD = labD(x, y, z0, w, d, h, blockCycle(id)); ctx.save(); ctx.lineWidth = 1.2; if (UNIFORM) DD.layered(); else DD[id][PICK[id]].call(LAB_SELF[id]); ctx.restore(); };
    });
    function SOLO() { return !!window.__poSolo && !ALL; } /* the stack iterate view (2026-11-02): only the focused layer is drawn, the others fade out, and the camera frames that one layer */
    function layer(id, fn) { if (id === 'systems' && opts.hideSys && opts.hideSys()) return; /* opts.hideSys: no tools layer (phone agent view) */ if (DI.on) { DI.lt = DI.lt0 - (DI_LAYER[id] || 0); DI.n = 0; try { return layer0(id, fn); } finally { DI.lt = DI.lt0; DI.n = 0; } } return layer0(id, fn); }
    function layer0(id, fn) { // draw a layer at its own opacity: full when focused, faint as context
      if (SOLO()) { var so = cur['on_' + id] * (1 - sv); if (so < 0.01) return; ctx.save(); ctx.globalAlpha = Math.min(1, so) * F3; fn(so); ctx.restore(); return; }
      if (ONLY && id !== ONLY && id !== WITH) return;
      if (SOLO_STK && id !== focus) return;
      var stD = TUNE().stDim == null ? 0.62 : +TUNE().stDim, /* unselected layers in the Stack view (was 0.36) */ on = ALL ? 1 : STK ? Math.max(ov, (stD + (1 - stD) * cur['on_' + id]) * (1 - sv), sv * (layerLit(id) ? 1 : 0.4)) : Math.max(cur['on_' + id] * (1 - sv), ov, sv * (layerLit(id) ? 1 : 0.4)), a = 0.14 + 0.86 * on + 0.15 * cur['hov_' + id] * (1 - on); if (ITER() && id === IDS[IDS.indexOf(focus) + 1]) a = Math.max(a, 0.5); /* solution view: a layer the solution doesn't touch stays faint */ if (!ALL && !STK && IDS.indexOf(id) < IDS.indexOf(focus)) { a *= Math.max(ov, sv, cur['on_' + id]); if (a < 0.01) return; } /* 2026-11-04 comment: layers above the one in focus fade out completely */ /* during the intro every layer is fully lit */
      if (STK && ABV[id] > 0.001) a *= 1 - 0.6 * ABV[id]; /* proposed: a layer above the open one steps back */
      ctx.save(); ctx.globalAlpha = Math.min(1, a) * F3 * (id === 'agents' || OVSEL ? 1 : 1 - 0.55 * HF); fn(on); ctx.restore(); /* 2026-11-12: other layers step back while an agent is hovered */
    }
    /* titles: once a layer is settled in focus, each part's title pops up into the air on a thin stem and turns to face you */
    var tags = [];
    function popOf(id, i) { if (ALL) return 1; return Math.max(0, Math.min(1, cur['pop_' + id] * 1.3 - i * 0.06)); } // a gentle ripple across the parts
    function smooth(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; } // ease in and out, no overshoot
    function hintCall(fn, zn, z, bounce) { /* runs a click hint from the review (written for a footprint at 41..59, slab top z = 0) on this agent's footprint */
      var dx = zn[0] + zn[2] / 2 - 50, dy = zn[1] + zn[3] / 2 - 50, P2 = function (x, y, zz) { return P(x + dx, y + dy, (zz || 0) + z); };
      var api = { ctx: ctx, P: P2, px: 1, k: F.k, t: clock, reduce: reduce, OR: '#D24A2F', fp: { x0: 41, y0: 41, x1: 59, y1: 59, z: 0 }, agent: { x: 50, y: 50, z: 0, bounce: bounce || 0 },
        path: function (pts, close) { ctx.beginPath(); pts.forEach(function (p, i) { var q = P2(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); if (close) ctx.closePath(); } };
      ctx.save(); try { fn(api, clock); } catch (e) { if (window.console) console.error(e); } ctx.restore(); }
    function tag(text, x, y, z, p, rise, hv, side, icon, aid) { if (opts.noTags) return; /* hero pictures: no labels */ if (p > 0.01) tags.push([text, x, y, z, p, rise, hv, side, icon, aid]); } /* aid: the agent a tag names (Iteration: HTML buttons sit on these tags) */ /* icon: an agent kind drawn at the tag's left (2026-11-12) */
    function drawTags() { DI.tag = true; try { return drawTags0(); } finally { DI.tag = false; } }
    function drawTags0() {
      /* 2026-11-04 comment: on the control plane layer the part tags sit off to the side of the layer, each on a leader line to its cube */
      var SIDE = false && !ALL && !STK && focus === 'plane' && ov < 0.05, /* 2026-11-04 comment: side tags retired; every view uses the vertical stems */ /* stack view: the right side holds the layer names, so the plane's parts keep their floating tags */ sideT = SIDE ? tags.filter(function (t) { return t[7] === 'side'; }) : [];
      if (sideT.length) {
        var z0 = sideT[0][3], cs = [[0, 0], [S, 0], [S, S], [0, S]].map(function (q) { return P(q[0], q[1], z0); }), minX = Math.min.apply(null, cs.map(function (c) { return c[0]; })), maxX = Math.max.apply(null, cs.map(function (c) { return c[0]; })), midX = (minX + maxX) / 2;
        var fsS = Math.max(9, Math.min(12, 3.3 * F.k)), hS = fsS + 9, gapY = hS + 12;
        ctx.save(); ctx.font = '500 ' + fsS + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.06em';
        var items = sideT.map(function (t) { var A = P(t[1], t[2], t[3]), label = t[0].toUpperCase(); return { t: t, A: A, label: label, w: ctx.measureText(label).width + 14, left: A[0] < midX - 8 }; });
        [true, false].forEach(function (L) { var col = items.filter(function (it) { return it.left === L; }).sort(function (a, b) { return a.A[1] - b.A[1]; });
          var prev = -1e9; col.forEach(function (it) { var y = Math.max(it.A[1] - hS / 2, prev + gapY); y = Math.min(y, H - hS - 6); it.y0 = Math.round(y) + 0.5; prev = y;
            it.x0 = Math.round(L ? Math.max(6, minX - 28 - it.w) : Math.min(W - it.w - 6, maxX + 28)) + 0.5; }); });
        ctx.restore();
        items.forEach(function (it) { var p = it.t[4], hv = it.t[6]; ctx.save(); ctx.globalAlpha = smooth(p) * F3; ctx.font = '500 ' + fsS + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.06em';
          var ex = it.left ? it.x0 + it.w : it.x0, ey = it.y0 + hS / 2, kx = it.left ? ex + 12 : ex - 12;
          ctx.strokeStyle = hv ? '#D24A2F' : '#6E6B66'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(it.A[0], it.A[1]); ctx.lineTo(kx, ey); ctx.lineTo(ex, ey); ctx.stroke(); // leader: from the cube out to the tag, then level into it
          ctx.fillStyle = '#D24A2F'; ctx.beginPath(); ctx.arc(it.A[0], it.A[1], 1.7, 0, 7); ctx.fill();
          ctx.fillStyle = '#0A0A0A'; ctx.fillRect(it.x0, it.y0, it.w, hS); ctx.strokeStyle = hv ? '#D24A2F' : '#3A3D3A'; ctx.strokeRect(it.x0, it.y0, it.w, hS);
          var mt = ctx.measureText(it.label); ctx.fillStyle = WHITE; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(it.label, it.x0 + it.w / 2, it.y0 + (hS + mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2);
          ctx.restore(); });
      }
      /* 2026-11-04: in the Stack view each tag can be moved off its stem (placed in the slab tuner); the leader bends to reach it.
         Offsets are in drawing units (x F.k), keyed by the tag's name: STACK_TAG_POS holds the picked ones, window.__poTagPos overrides live */
      var AGR = []; var TP = STK ? Object.assign({}, STACK_TAG_POS, PROPL() ? PROP_TAG_POS : {}, window.__poTagPos || {}) : (document.documentElement.classList.contains('po-v2x') && window.__poTagPosX ? window.__poTagPosX : null), /* 2026-11-30 (user): New - Extracted places the control plane tags in clear space (window.__poTagPosX) */ NRT = []; if (STK) { TAGR = []; window.__poTagRects = TAGR; window.__poTagK = F.k; } /* TAGR: this instance's tag boxes (the tag canvas runs three) */
      tags.forEach(function (t) { if (sideT.length && t[7] === 'side') return;
        if (TAGSOLO && !t[9] && !OVOPEN) { var bi = -1; /* 2026-11-16: the control plane's solo filter never hides the agents' name tags, and is off in the open Overview (user: tags vanished after visiting the Control plane step) */ for (var q2 = 0; q2 < BLOCKS.length; q2++) if (BLOCKS[q2][5] === t[0]) bi = q2; if (bi < 0 || !TAGHOT || TAGHOT.indexOf(BLOCK_IDS[bi]) < 0) return; } /* solo: tags outside the active product stay hidden */
        if (STK && NARROW() && TAGZ) { var lay = t[3] >= TAGZ.agents - 1 ? 'agents' : t[3] >= TAGZ.plane - 1 ? 'plane' : 'systems'; if (lay !== focus) return; } /* phones: only the open layer's tags */
        var p = t[4], A = P(t[1], t[2], t[3]), top = A[1] - t[5] * F.k * smooth(p);
        var sc = ALL ? F.k / 4.5 : 1, fs = ALL ? 12 * sc : Math.max(9, Math.min(12, 3.3 * F.k)) + (!NARROW() ? (STK ? 8 : 4) : 0) /* platform-v3: every desktop tag 4px larger */ /* 2026-11-05: Stack view tags 4px larger (not on phones) */, label = t[0].toUpperCase(); if (STK && NARROW()) label = label.replace(/ & THIRD-PARTY/, '').replace(/ AGENTS$/, ''); /* phones: short names */ else if (STK && PROPL()) label = label.replace(/ AGENTS$/, ''); /* proposed: the layer already says agents */ /* figure mode: the tags scale with the drawing, as they look on the site */
        ctx.save(); ctx.globalAlpha = smooth(p) * F3; if (STK && TAGZ && !NARROW()) { var lyr = t[3] >= TAGZ.agents - 1 ? 'agents' : t[3] >= TAGZ.plane - 1 ? 'plane' : 'systems'; ctx.globalAlpha *= 1 - 0.6 * ABV[lyr]; } /* its tags step back with it */
        ctx.font = '500 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.06em';
        /* a tag's placement (2026-11-04, set in the Tag Editor): t = the box's offset, e = where the end dot sits (offset from the part),
           p = bend points along the leader, like anchor points on a path. All in drawing units (x F.k) from the part; [dx, dy] alone is the old box offset */
        var raw = TP && TP[t[0]], o = raw ? (Array.isArray(raw) ? { t: raw } : raw) : null, K = (STK && TAGK) || F.k, ot = o && o.t, oe = o && o.e;
        var IC = t[8] ? Math.round(fs * 1.6) : 0, w = ctx.measureText(label).width + 14 * sc + IC, h = fs + 9 * sc, x0 = Math.round(A[0] - w / 2 + (ot ? ot[0] * K : 0)) + 0.5, y0 = Math.round(top - h + (ot ? ot[1] * K : 0)) + 0.5;
        if (STK && PROPL()) { if (!(o && (o.p || o.e))) x0 = Math.max(A[0] - w + 10, Math.min(A[0] - 10, x0)); x0 = Math.round(Math.max(4, Math.min(W - w - 4, x0))) + 0.5; } /* proposed: a straight stem (the box stays over its part) and every tag inside the frame */
        if (STK && NARROW()) { x0 = Math.round(Math.max(4, Math.min(W - w - 4, x0))) + 0.5; /* phones: inside the frame, and lifted clear of any tag already placed */
          for (var nr = 0; nr < NRT.length; nr++) { var b = NRT[nr]; if (x0 < b[0] + b[2] + 4 && x0 + w + 4 > b[0] && y0 < b[1] + b[3] + 3 && y0 + h + 3 > b[1]) { y0 = b[1] - h - 4; nr = -1; } } NRT.push([x0, y0, w, h]); }
        var S0 = [A[0] + (oe ? oe[0] * K : 0), A[1] + (oe ? oe[1] * K : 0)], path = [S0];
        if (o && o.p && o.p.length) { o.p.forEach(function (q) { path.push([A[0] + q[0] * K, A[1] + q[1] * K]); }); var L = path[path.length - 1];
          path.push(L[1] > y0 + h ? [Math.max(x0, Math.min(x0 + w, L[0])), y0 + h] : L[1] < y0 ? [Math.max(x0, Math.min(x0 + w, L[0])), y0] : L[0] < x0 ? [x0, Math.max(y0, Math.min(y0 + h, L[1]))] : [x0 + w, Math.max(y0, Math.min(y0 + h, L[1]))]); } /* the last bend meets the side of the tag that faces it */
        else if (S0[0] >= x0 + 3 && S0[0] <= x0 + w - 3) path.push([S0[0], S0[1] > y0 + h ? y0 + h : y0]); /* the tag is over (or under) its part: a straight stem */
        else { var ey = y0 + h / 2; path.push([S0[0], ey], [S0[0] < x0 ? x0 : x0 + w, ey]); } /* moved aside: up (or down), then across into its side */
        if (STK && smooth(p) > 0.5) TAGR.push({ key: t[0], label: label, fs: fs, x: x0, y: y0, w: w, h: h, ax: A[0], ay: A[1], k: K, path: path });
        if (t[9] && smooth(p) > 0.5) AGR.push({ id: t[9], x: x0, y: y0, w: w, h: h });
        if (window.__poHideTags) { ctx.restore(); return; } /* SVG export: the art is captured without the tags, which go out as vectors */
        ctx.strokeStyle = t[6] ? '#D24A2F' : '#6E6B66'; ctx.lineWidth = 1; ctx.lineJoin = 'round'; ctx.beginPath(); path.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke();
        ctx.fillStyle = '#D24A2F'; ctx.beginPath(); ctx.arc(S0[0], S0[1], 1.7, 0, 7); ctx.fill(); // where it points
        ctx.fillStyle = '#0A0A0A'; ctx.fillRect(x0, y0, w, h); ctx.strokeStyle = t[6] ? '#D24A2F' : '#3A3D3A'; ctx.strokeRect(x0, y0, w, h);
        if (IC) { var icx = x0 + 7 * sc + IC * 0.42, icy = y0 + h / 2 + 0.5, isz = fs * 0.5; ctx.save(); ctx.strokeStyle = '#AAAEB0'; ctx.lineWidth = 1.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash(t[8] === 'shadow' ? [0.1, 2.3] : []); /* the agent kind as a small tetrahedron (shadow: dotted) */
          var ia = [icx, icy - isz * 1.05], il = [icx - isz, icy + isz * 0.62], ir = [icx + isz, icy + isz * 0.62], ifr = [icx + isz * 0.18, icy + isz * 0.86]; ctx.beginPath(); ctx.moveTo(il[0], il[1]); ctx.lineTo(ia[0], ia[1]); ctx.lineTo(ir[0], ir[1]); ctx.lineTo(ifr[0], ifr[1]); ctx.closePath(); ctx.moveTo(ia[0], ia[1]); ctx.lineTo(ifr[0], ifr[1]); ctx.stroke(); ctx.restore(); }
        var mt = ctx.measureText(label); ctx.fillStyle = WHITE; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(label, x0 + IC + (w - IC) / 2, y0 + (h + mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2);
        ctx.restore();
      });
      if (AGR.length) { window.__poAgTags = { r: AGR, c: ctx.canvas, t: performance.now() }; } /* 2026-11-13: agent tag boxes for the HTML buttons */
    }
    /* the layer's own name: a larger orange tag that rises off the layer's left corner on a stem and points down at it */
    function layerTag(zTop, stemOnly, id) {
      if (opts.noTags) return; id = id || focus; var p = ALL ? 1 : smooth(cur['pop_' + id] || 0) * (1 - sv); /* the solution view names the lit parts instead of the layers */ if (p < 0.01 || !opts.layerNames || !opts.layerNames[id] || (root.getAttribute('data-place') || 'e') !== 'e') return; // only in the tag placement (prototype switcher)
      var tc = opts.tagCfg || { x: 49, y: 0, rise: 28, align: 0.5 }, A = P(tc.x, tc.y, zTop); // where the tag stands on the layer (plane units, 0-100), tunable from the page // just along the far-left edge from the back corner: the highest point of the layer, so the tag floats above everything on it
      var sc = ALL ? F.k / 4.5 : 1, fs = ALL ? 17 * sc : Math.max(13, Math.min(17, 4.4 * F.k)), label = opts.layerNames[id].toUpperCase();
      ctx.save(); ctx.globalAlpha = p * F3; ctx.font = '500 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.08em';
      var w = ctx.measureText(label).width + 28 * sc, h = fs + 18 * sc, nib = 7 * sc, tip = A[1] - (tc.rise + (opts.agentCubes && id === 'agents' ? 30 : 0)) * F.k * p, /* cubes stand tall: lift the estate's tag clear of their tags */ x0 = Math.round(Math.max(6, Math.min(W - w - 6, A[0] - w * tc.align))) + 0.5, y0 = Math.round(Math.max(6, tip - nib - h)) + 0.5; tip = Math.max(tip, y0 + h + nib); // never past the top of the frame
      if (stemOnly) { ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(A[0], tip); ctx.stroke(); ctx.fillStyle = '#D24A2F'; ctx.beginPath(); ctx.arc(A[0], A[1], 2.6, 0, 7); ctx.fill(); ctx.restore(); return; } // the stem is drawn first, so the layer's blocks pass in front of it
      ctx.fillStyle = '#D24A2F'; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1; // the solid orange of the site's CTA buttons (Get a Demo)
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.lineTo(x0 + w, y0 + h); ctx.lineTo(A[0] + nib, y0 + h); ctx.lineTo(A[0], tip); ctx.lineTo(A[0] - nib, y0 + h); ctx.lineTo(x0, y0 + h); ctx.closePath(); ctx.fill(); ctx.stroke(); // the tag, with a point aimed down at the layer
      var mt = ctx.measureText(label); ctx.fillStyle = WHITE; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(label, x0 + 14 * sc, y0 + (h + mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2); // caps centered by their real height
      ctx.restore();
    }
    /* stack view names, in the homepage stack's style: an elbow leader off each layer's right corner, mono caps, the control plane in orange;
       dotted arrows run up the left and right edges between the open layers */
    function stackNames(ZT) { DI.tag = true; try { return stackNames0(ZT); } finally { DI.tag = false; } }
    function stackNames0(ZT) { if (opts.noStackNames) return; /* 2026-11-30: the phone layout's copies show no side layer names */
      var a0 = STK ? stA : (PROPL() ? ov : 0); if (a0 < 0.01) return; var a = smooth(a0), /* zoom version: the names show with the whole-stack view and fade as the camera zooms in */ names = opts.stackNames || opts.layerNames || {}, fs = Math.max(10, Math.min(12, 3 * F.k));
      ctx.save(); ctx.globalAlpha = a * F3; ctx.lineWidth = 1; ctx.lineCap = 'round';
      for (var i = 0; i < IDS.length - 1 && !PROPL(); i++) { var up = ZT[IDS[i]], dn = ZT[IDS[i + 1]] + T + 6; /* proposed: no dotted flow lines between the layers */ [[0, S], [S, 0]].forEach(function (c) { var A = P(c[0], c[1], dn), B = P(c[0], c[1], up - 6); if (A[1] - B[1] < 24) return;
        ctx.strokeStyle = 'rgba(255,255,255,0.32)'; ctx.setLineDash([0.01, 3.2]); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1] + 3); ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(B[0] - 3.5, B[1] + 4); ctx.lineTo(B[0], B[1]); ctx.lineTo(B[0] + 3.5, B[1] + 4); ctx.stroke(); }); }
      ctx.font = '500 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.08em'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      IDS.forEach(function (id) { var zz = ZT[id] + T * 0.5, cs = [P(0, 0, zz), P(S, 0, zz), P(S, S, zz), P(0, S, zz)], R = cs.reduce(function (m, c) { return c[0] > m[0] ? c : m; }), on = 0.5 + 0.5 * cur['on_' + id];
        var LFT = PROPL(), Lc = LFT ? cs.reduce(function (m, c) { return c[0] < m[0] ? c : m; }) : R, sg = LFT ? -1 : 1; /* proposed (2026-11-09): names sit left of the stack, pointing right at it */
        var hotL = window.__poLblHot === id, x = Lc[0] + 10 * sg, y = Lc[1], col = id === 'plane' || hotL ? '#D24A2F' : WHITE; /* 2026-11-16: a hovered layer name turns Warm 500 (Heavy Compact preview) */ ctx.globalAlpha = (LFT ? a * F3 * (1 - 0.6 * (ABV[id] || 0)) : a * F3 * on) * LNF; /* proposed: full color, but a name fades back with its layer when a layer below is open */
        ctx.strokeStyle = id === 'plane' || hotL ? '#D24A2F' : 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 12 * sg, y); ctx.lineTo(x + 22 * sg, y - 10); ctx.lineTo(x + 34 * sg, y - 10); ctx.stroke();
        var lines = String(names[id] || id).toUpperCase().split('\n'), lh = fs * 1.35, y0 = y - 10 - (lines.length - 1) * lh / 2;
        ctx.fillStyle = col; ctx.font = (id === 'plane' ? '600 ' : '500 ') + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; ctx.textAlign = LFT ? 'right' : 'left'; lines.forEach(function (t, k) { ctx.fillText(t, x + 40 * sg, y0 + k * lh); });
        var tw = Math.max.apply(null, lines.map(function (t) { return ctx.measureText(t).width; })); (window.__poLayerLbl = window.__poLayerLbl || {})[id] = { c: ctx.canvas, x0: LFT ? x - 40 - tw - 6 : x - 2, x1: LFT ? x + 2 : x + 40 + tw + 6, y0: y0 - lh / 2 - 4, y1: Math.max(y + 4, y0 + (lines.length - 1) * lh + lh / 2 + 4) }; });
      ctx.restore();
    }
    function stackCube(zS, zA, zP) { /* the closed cube around the packed layers. Look tuned by the user on the Stack look tab (2026-11-16): walls .67, lattice 1 / 1.1px, 7 columns, 8 wall rows, dots 2.2 / .88, band .58. 2026-11-16: every look value can be overridden live from window.__poCubeLook (the Stack look tab) */
      var CLF = window.__poClosedLook; if (typeof CLF === 'function') { /* 2026-11-17 Closed looks: a plug-in draws the whole closed cube over the packed stack (see the Closed looks tab) */
        var zb9 = zS - 3, zt9 = zA + T + 34, bh9 = 5, B0 = Math.max(zb9 + 2, zP - 2 - bh9), B1 = Math.min(zt9 - 2, zP + T + 5 + bh9);
        ctx.save(); ctx.globalAlpha = cubeA * F3; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.setLineDash([]);
        try { CLF({ ctx: ctx, P: P, line: line, poly: poly, S: S, T: T, zS: zS, zA: zA, zP: zP, cube: { m: -3, M: S + 3, zb: zb9, zt: zt9 }, band: { b0: B0, b1: B1 }, layers: { tools: zS, plane: zP, agents: zA, th: PL.th }, time: performance.now() / 1000, alpha: cubeA * F3 }); } catch (e9) { if (!window.__poCLerr) { window.__poCLerr = 1; console.error('closed look', e9); } }
        ctx.restore(); return; }
      var CL = window.__poCubeLook || {}, g = function (key, d) { return CL[key] == null ? d : +CL[key]; }, rgb = function (hex, a) { var c = tcol(hex || '#D24A2F') || [210, 74, 47]; return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; };
      var pad = g('pad', 3), m = -pad, M = S + pad, zb = zS - pad, zt = zA + T + g('head', 34), n = Math.max(1, Math.round(g('n', 7))), st = (M - m) / n, k, i, LC = CL.latC || '#D24A2F', hn = Math.max(0, Math.round(g('hn', 8)));
      ctx.save(); ctx.globalAlpha = cubeA * F3; ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(255,255,255,' + g('hidA', 0.14) + ')'; ctx.lineWidth = 1; line([m, m, zb], [M, m, zb]); line([m, m, zb], [m, M, zb]); line([m, m, zb], [m, m, zt]); /* hidden edges */
      var fX = [[M, m, zb], [M, M, zb], [M, M, zt], [M, m, zt]], fY = [[m, M, zb], [M, M, zb], [M, M, zt], [m, M, zt]], fT = [[m, m, zt], [M, m, zt], [M, M, zt], [m, M, zt]];
      [fX, fY, fT].forEach(function (f) { poly(f); ctx.fillStyle = 'rgba(6,6,6,' + g('wallA', 0.67) + ')'; ctx.fill(); });
      var bH = g('bandH', 5), b0 = Math.max(zb + 2, zP - 2 - bH), b1 = Math.min(zt - 2, zP + T + 5 + bH); /* the control plane's band (runtime layer), seen through the walls; bandH makes it taller (2026-11-16, user) */
      if (g('band', 1)) [[[M, m + 4, b0], [M, M, b0], [M, M, b1], [M, m + 4, b1]], [[m + 4, M, b0], [M, M, b0], [M, M, b1], [m + 4, M, b1]]].forEach(function (f) { poly(f); ctx.fillStyle = rgb(CL.bandC, g('bandA', 0.58)); ctx.fill(); if (g('bandLine', 1)) { ctx.strokeStyle = rgb(CL.bandC, 1); ctx.lineWidth = 1.1; ctx.stroke(); } });
      ctx.strokeStyle = rgb(LC, g('latA', 1)); ctx.lineWidth = g('latW', 1.1); /* the lattice on the faces */
      var BND = g('band', 1), TL = g('topLat', 1), WL = g('wallLat', 1), BG = g('bulge', 0); /* 2026-11-16: no lattice over the runtime band; the wall rows line up with its top and bottom edges (user). 2026-11-17 Closed looks: topLat / wallLat switch the lattice per face; bulge bows it outward like a pillow (the homepage cube's curved lattice) */
      var cxm = (m + M) / 2, hxm = (M - m) / 2, czm = (zb + zt) / 2, hzm = (zt - zb) / 2;
      var bp = function (p, f) { if (!BG) return p; var u, v, w; if (f === 0) { u = (p[0] - cxm) / hxm; v = (p[1] - cxm) / hxm; w = BG * (1 - u * u) * (1 - v * v); return [p[0], p[1], p[2] + w]; } if (f === 1) { u = (p[1] - cxm) / hxm; v = (p[2] - czm) / hzm; w = BG * (1 - u * u) * (1 - v * v); return [p[0] + w, p[1], p[2]]; } u = (p[0] - cxm) / hxm; v = (p[2] - czm) / hzm; w = BG * (1 - u * u) * (1 - v * v); return [p[0], p[1] + w, p[2]]; };
      var lf = function (a, b, f) { if (!BG) { line(a, b); return; } ctx.beginPath(); for (var q = 0; q <= 12; q++) { var t = q / 12, pp = bp([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], f), sc = P(pp[0], pp[1], pp[2]); if (q) ctx.lineTo(sc[0], sc[1]); else ctx.moveTo(sc[0], sc[1]); } ctx.stroke(); };
      for (i = 1; i < n; i++) { k = m + i * st; if (TL) { lf([k, m, zt], [k, M, zt], 0); lf([m, k, zt], [M, k, zt], 0); } if (WL) { if (BND) { lf([M, k, zb], [M, k, b0], 1); lf([M, k, b1], [M, k, zt], 1); lf([k, M, zb], [k, M, b0], 2); lf([k, M, b1], [k, M, zt], 2); } else { lf([M, k, zb], [M, k, zt], 1); lf([k, M, zb], [k, M, zt], 2); } } }
      var hz = []; if (BND) { var sp = (zt - zb) / (hn + 1), nb = Math.max(1, Math.round((b0 - zb) / sp)), na = Math.max(1, Math.round((zt - b1) / sp)); for (i = 1; i <= nb; i++) hz.push(zb + (b0 - zb) * i / nb); for (i = 0; i < na; i++) hz.push(b1 + (zt - b1) * i / na); } else for (i = 1; i <= hn; i++) hz.push(zb + (zt - zb) * i / (hn + 1)); if (WL) hz.forEach(function (z) { lf([M, m, z], [M, M, z], 1); lf([m, M, z], [M, M, z], 2); });
      if (g('dots', 1)) { ctx.fillStyle = rgb(LC, g('dotA', 0.88)); var dr = g('dotR', 2.2), dot = function (p, f) { var pp = bp(p, f), q = P(pp[0], pp[1], pp[2]); ctx.beginPath(); ctx.arc(q[0], q[1], dr, 0, 7); ctx.fill(); };
        if (TL) for (i = 1; i < n; i++) for (var j = 1; j < n; j++) dot([m + i * st, m + j * st, zt], 0);
        if (WL) for (i = 1; i < n; i++) hz.forEach(function (z) { dot([M, m + i * st, z], 1); dot([m + i * st, M, z], 2); }); }
      ctx.strokeStyle = 'rgba(255,255,255,' + g('edgeA', 0.42) + ')'; ctx.lineWidth = g('edgeW', 1.2); /* the cube's own edges */
      poly(fT); ctx.stroke(); line([M, m, zb], [M, m, zt]); line([M, M, zb], [M, M, zt]); line([m, M, zb], [m, M, zt]); line([M, m, zb], [M, M, zb]); line([M, M, zb], [m, M, zb]);
      ctx.restore();
    }
    function flat(p, fn) { } // names are no longer printed on the surfaces: the floating tags are the only labels
    function draw() {
      if (!canvas.clientWidth) return; if (STK || opts.layerNames) { if (!window.__poPLdef) { window.__poPLdef = JSON.parse(JSON.stringify(PL)); window.__poYawDef = opts.yaw == null ? 45 : opts.yaw; } var PLO = window.__poPL || window.__poPLdef; for (var q9 in PLO) PL[q9] = +PLO[q9]; var YW = window.__poYaw == null ? window.__poYawDef : +window.__poYaw; if (YW !== YAWL) { YAWL = YW; setYaw(YW, opts.persp); } } /* 2026-11-16 Stack look tab: slab shape and camera yaw read live (stack mount only) */ fit(); ZONES = STK && PROPL() ? ZONES_B : PROPL() ? ZONES_C : ZONES_A;
      var hvNow = performance.now(), hdt = HV_T ? Math.min(0.1, (hvNow - HV_T) / 1000) : 0, ovSel; OVOPEN = PROPL() && OVHOLD && OPN > 0.99 && !sol && sv < 0.05; OVSEL = ovSel = OVOPEN && !!SELA; HOTP = ovSel ? AGPARTS[SELA] : null; var hvK = AKS.indexOf(hoverItem) > -1 && !OVOPEN ? hoverItem : null; /* 2026-11-12: a pick in the Overview does not lift, turn, grow or fade anything (user); it only lights its ground and shows the data path */ /* Overview: the picked agent lifts; hovering there only shows the pointer */ HV_T = hvNow; /* 2026-11-12: in the Overview, Shadow agents is selected (no hover there) */
      AKS.forEach(function (k) { var tg = k === hvK ? 1 : 0, c0 = HOVA[k] || 0; HOVA[k] = reduce ? tg : c0 + (tg - c0) * Math.min(1, hdt * 4.5); if (HOVA[k] > 0.02 && !reduce) HSPIN[k] = (HSPIN[k] || 0) + hdt * 0.75; });
      HF = reduce ? (hvK ? 1 : 0) : HF + ((hvK ? 1 : 0) - HF) * Math.min(1, hdt * 4.5); /* proposed: the die layout */ /* 2026-11-12: the zoom version (Overview, Agent estate) uses ZONES_C */
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); hits = []; items = []; tags = [];
      var settled = ov < 0.05 && sv < 0.05, act = function (id) { return settled && focus === id && cur['on_' + id] > 0.9; }, ovAct = PROPL() && OVHOLD && OPN > 0.99 && !sol && sv < 0.05; /* 2026-11-12: in the zoom version's Overview (the whole stack, open) the agents can be hovered too */
      GKC += ((opts.gapK != null ? opts.gapK : (window.__poGapK || 1)) - GKC) * (reduce || opts.gapK != null ? 1 : 0.12); /* opts.gapK: this copy keeps its own fixed gap (phone product stack) */ AGF += ((window.__poAgFade || 0) - AGF) * (reduce ? 1 : 0.12); LNF += ((window.__poWall ? 0 : 1) - LNF) * (reduce || window.__poWall ? 1 : 0.08); /* 2026-11-16: layer names stay hidden until the intro is fully in, then fade up (user) */ /* 2026-11-16: the agent estate fades back while the control plane is open (Heavy Compact) */ /* 2026-11-16: the layer gap eases between compact and open (Heavy Compact widens when an agent is picked) */
      AGLIFT += ((window.__poLblHot === 'agents' && AKS.indexOf(hoverItem) < 0 ? 1 : 0) - AGLIFT) * (reduce ? 1 : 0.18); /* 2026-11-16: the top layer floats up on hover like the other two (user) */
      var zS = zOf(Z.systems) + 4 * cur.hov_systems, zP = zOf(Z.plane) + 4 * cur.hov_plane, zA = zOf(Z.agents) + 4 * Math.max(cur.hov_agents, AGLIFT);
      /* 2026-11-12: the picked agent's data path, after the Helix cage. Links run on world axes with right-angle turns: down from the agent through its slab to the
         control plane, along the plane to each part, then down through the plane to the tools. Drawn in two passes, before the plane slab (the lower runs) and before
         the agent slab (the upper runs), so each slab covers what passes through it; while an agent is picked the slabs are a little see-through. Styles: LSTYLE. */
      var LN = null;
      if (OVSEL && SELA) { if (SELA !== LAST_SEL) { LAST_SEL = SELA; PICK_T0 = performance.now(); }
        var lzn = ZONES.filter(function (q) { return q[5] === SELA; })[0];
        if (lzn) { var lax = lzn[0] + lzn[2] / 2, lay = lzn[1] + lzn[3] / 2, lzP = zP + T + 0.3, lzS = zS + T + 0.3, lanes = [], lastE = null;
          var lroute = function (sx, sy, z0, z1, b) { var x0 = b[0], x1 = b[0] + b[2], y0 = b[1], y1 = b[1] + b[3], cy = y0 + b[3] / 2, pts = [[sx, sy, z0], [sx, sy, z1]];
            if (sx >= x0 && sx <= x1) { pts.push([sx, sy < y0 ? y0 : y1, z1]); return pts; } var ex = sx < x0 ? x0 : x1; if (Math.abs(sy - cy) > 0.5) pts.push([sx, cy, z1]); pts.push([ex, cy, z1]); return pts; };
          /* 2026-11-16: wiring touches the side of each cube it serves and never runs through one (user). Routes are planned once per pick on a 1-unit grid
             (cubes inflated by 3 units as obstacles, right-angle turns penalized), ending on a face the camera can see; layers may still be crossed. */
          if (!LPLAN || LPLAN.sel !== SELA) LPLAN = (function () { var Mg = 4, NG = 101, /* 2026-11-16: 4 units of clearance (was 3) so the wiring reads apart from the cubes' orange outlines (user) */ BX = BLOCKS, SX = SYS;
            var free = function (R, x, y) { if (x < 2 || x > 98 || y < 2 || y > 98) return false; for (var i = 0; i < R.length; i++) { var r = R[i]; if (x > r[0] - Mg && x < r[0] + r[2] + Mg && y > r[1] - Mg && y < r[1] + r[3] + Mg) return false; } return true; };
            var near = function (R, s0, also) { var seen = {}, q = [s0]; seen[s0[0] + ',' + s0[1]] = 1; while (q.length) { var c = q.shift(); if (free(R, c[0], c[1]) && (!also || free(also, c[0], c[1]))) return c; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var n = [c[0] + d[0], c[1] + d[1]], k = n[0] + ',' + n[1]; if (n[0] >= 0 && n[1] >= 0 && n[0] < NG && n[1] < NG && !seen[k]) { seen[k] = 1; q.push(n); } }); } return s0; };
            var grid = function (R, s0, goals) { var INF = 1e9, dist = new Float64Array(NG * NG * 4).fill(INF), prev = new Int32Array(NG * NG * 4).fill(-1), Hq = [], DX = [1, -1, 0, 0], DY = [0, 0, 1, -1], gset = {};
              goals.forEach(function (g, gi) { gset[g.cell[1] * NG + g.cell[0]] = gi; });
              var push = function (d, st) { Hq.push([d, st]); var i = Hq.length - 1; while (i > 0) { var pp = (i - 1) >> 1; if (Hq[pp][0] <= Hq[i][0]) break; var t = Hq[pp]; Hq[pp] = Hq[i]; Hq[i] = t; i = pp; } };
              var pop = function () { var top = Hq[0], last = Hq.pop(); if (Hq.length) { Hq[0] = last; var i = 0; for (;;) { var l = 2 * i + 1, r = l + 1, m = i; if (l < Hq.length && Hq[l][0] < Hq[m][0]) m = l; if (r < Hq.length && Hq[r][0] < Hq[m][0]) m = r; if (m === i) break; var t = Hq[m]; Hq[m] = Hq[i]; Hq[i] = t; i = m; } } return top; };
              for (var d0 = 0; d0 < 4; d0++) { var st0 = (s0[1] * NG + s0[0]) * 4 + d0; dist[st0] = 0; push(0, st0); }
              while (Hq.length) { var it = pop(), d = it[0], st = it[1]; if (d > dist[st]) continue; var c = st >> 2, dir = st & 3, x = c % NG, y = (c / NG) | 0;
                if (gset[c] !== undefined) { var pts = [], cur = st; while (cur >= 0) { var cc = cur >> 2; pts.push([cc % NG, (cc / NG) | 0]); cur = prev[cur]; } pts.reverse();
                  var cor = [pts[0]]; for (var q = 1; q < pts.length - 1; q++) { var a = pts[q - 1], b = pts[q], e = pts[q + 1]; if ((b[0] - a[0]) !== (e[0] - b[0]) || (b[1] - a[1]) !== (e[1] - b[1])) cor.push(b); } if (pts.length > 1) cor.push(pts[pts.length - 1]); return { pts: cor, g: goals[gset[c]] }; }
                for (var k = 0; k < 4; k++) { var nx = x + DX[k], ny = y + DY[k]; if (nx < 0 || ny < 0 || nx >= NG || ny >= NG || !free(R, nx, ny)) continue; var nd = d + 1 + (k !== dir ? 6 : 0), ns = (ny * NG + nx) * 4 + k; if (nd < dist[ns]) { dist[ns] = nd; prev[ns] = st; push(nd, ns); } } }
              return null; };
            var RD2 = [YS * ZH, YC * ZH, DEP], OB = []; BLOCKS.forEach(function (b) { OB.push([b[0], b[0] + b[2], b[1], b[1] + b[3], zP + T, zP + T + b[4] * PL.hs]); }); SYS.forEach(function (b) { OB.push([b[0], b[0] + b[2], b[1], b[1] + b[3], zS + T, zS + T + b[4] * PL.hs]); });
            var hidP = function (w) { for (var i = 0; i < OB.length; i++) { var Bq = OB[i], t0 = 0.02, t1 = 1e9, ok = true, lo = [Bq[0] + 0.05, Bq[2] + 0.05, Bq[4] + 0.05], hi = [Bq[1] - 0.05, Bq[3] - 0.05, Bq[5] - 0.05];
                for (var ax = 0; ax < 3 && ok; ax++) { if (Math.abs(RD2[ax]) < 1e-9) { if (w[ax] < lo[ax] || w[ax] > hi[ax]) ok = false; } else { var ta = (lo[ax] - w[ax]) / RD2[ax], tz = (hi[ax] - w[ax]) / RD2[ax]; if (ta > tz) { var tq = ta; ta = tz; tz = tq; } t0 = Math.max(t0, ta); t1 = Math.min(t1, tz); if (t0 > t1) ok = false; } }
                if (ok) return true; } return false; };
            var faces = function (R, b, zr) { var x0 = b[0], x1 = b[0] + b[2], y0 = b[1], y1 = b[1] + b[3], o = Mg + 1, out = []; /* 2026-11-16: every 2 units along each side; keep spots where the meeting point and its stub can be seen (user: Serverless met the Gateway out of sight) */
              var add = function (fx, fy, cx, cy, front) { if (!free(R, cx, cy)) return; out.push({ cell: [cx, cy], face: [fx, fy], front: front, vis: !hidP([fx + (cx - fx) * 0.3, fy + (cy - fy) * 0.3, zr]) && !hidP([cx, cy, zr]) }); };
              for (var yy = Math.ceil(y0 + 2); yy <= y1 - 2; yy += 2) { add(x1, yy, Math.round(x1 + o), yy, YS > 0); add(x0, yy, Math.round(x0 - o), yy, YS < 0); }
              for (var xx = Math.ceil(x0 + 2); xx <= x1 - 2; xx += 2) { add(xx, y1, xx, Math.round(y1 + o), YC > 0); add(xx, y0, xx, Math.round(y0 - o), YC < 0); }
              var v = out.filter(function (g) { return g.front && g.vis; }); if (v.length) return v; v = out.filter(function (g) { return g.vis; }); if (v.length) return v; v = out.filter(function (g) { return g.front; }); return v.length ? v : out; };
            var s0 = [Math.round(lax), Math.round(lay)], up = !free(BX, s0[0], s0[1]), st = up ? near(BX, s0) : s0, pl = [];
            var plen = function (q) { var n = 0; for (var i = 1; i < q.length; i++) n += Math.abs(q[i][0] - q[i - 1][0]) + Math.abs(q[i][1] - q[i - 1][1]); return n; };
            var cur = st, left = []; BLOCKS.forEach(function (b, bi) { if (HOTP.indexOf(BLOCK_IDS[bi]) > -1) left.push(bi); });
            while (left.length) { var bl = null; left.forEach(function (bi) { var r = grid(BX, cur, faces(BX, BLOCKS[bi], zP + T + 0.6)); if (r) { var c = plen(r.pts); if (!bl || c < bl.c) bl = { c: c, bi: bi, r: r }; } }); if (!bl) break;
              pl.push({ id: BLOCK_IDS[bl.bi], sys: false, path: bl.r.pts, face: bl.r.g.face, first: !pl.length }); cur = bl.r.g.cell; left.splice(left.indexOf(bl.bi), 1); } /* 2026-11-16: one chain, cube to cube, nearest next (user: far less wiring) */
            var plen = function (q) { var n = 0; for (var i = 1; i < q.length; i++) n += Math.abs(q[i][0] - q[i - 1][0]) + Math.abs(q[i][1] - q[i - 1][1]); return n; };
            var DFfrom = function (src) { var D = new Int32Array(NG * NG).fill(-1), q = [src], h = 0; D[src[1] * NG + src[0]] = 0; while (h < q.length) { var c = q[h++], dc = D[c[1] * NG + c[0]]; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var nx = c[0] + d[0], ny = c[1] + d[1]; if (nx < 0 || ny < 0 || nx >= NG || ny >= NG || D[ny * NG + nx] > -1 || !free(BX, nx, ny)) return; D[ny * NG + nx] = dc + 1; q.push([nx, ny]); }); } return D; }; /* plane distances from a start cell */
            var clear = function (x, y) { for (var i = 0; i < BX.length; i++) { var r = BX[i]; if (x > r[0] - 1.5 && x < r[0] + r[2] + 1.5 && y > r[1] - 1.5 && y < r[1] + r[3] + 1.5) return false; } return true; };
            var tl = []; SYS.forEach(function (b, bi) { if (opts.hideSys && opts.hideSys()) return; if (HOTP.indexOf(SYS_IDS[bi]) > -1) tl.push(bi); }); /* hideSys: the path ends in the control plane */
            while (tl.length) { var DF = DFfrom(cur), bt = null; /* 2026-11-16: a tool line drops straight onto the top of its tool, chained on from the last stop; landing spot over the tool and clear of the plane's cubes, reached along the plane, then a short straight hop */
              tl.forEach(function (bi) { var b = SYS[bi];
                for (var yy = Math.ceil(b[1] + 2); yy <= b[1] + b[3] - 2; yy++) for (var xx = Math.ceil(b[0] + 2); xx <= b[0] + b[2] - 2; xx++) { if (!clear(xx, yy)) continue;
                  [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]].forEach(function (d) { for (var k = 0; k <= 6; k++) { var cx = xx + d[0] * k, cy = yy + d[1] * k; if (cx < 0 || cy < 0 || cx >= NG || cy >= NG) break; if (!clear(cx, cy)) break; var dv = DF[cy * NG + cx]; if (dv > -1) { var c = dv + k; if (!bt || c < bt.c) bt = { c: c, bi: bi, cell: [cx, cy], land: [xx, yy] }; break; } if (d[0] === 0 && d[1] === 0) break; } }); } });
              if (!bt) break; var q1 = grid(BX, cur, [{ cell: bt.cell, face: bt.cell }]); pl.push({ id: SYS_IDS[bt.bi], sys: true, pre: (q1 ? q1.pts : [cur]).concat([bt.land]), top: zS + T + SYS[bt.bi][4] * PL.hs }); cur = bt.cell; tl.splice(tl.indexOf(bt.bi), 1); }
            return { sel: SELA, up: up, st: st, lanes: pl }; })();
          var zw = zP + T + 0.6, zwS = zS + T + 0.6, /* low on the floor, so a run in front of a cube sits clearly below its base edge */ zt = zA + T + 0.3, sx0 = LPLAN.st[0], sy0 = LPLAN.st[1];
          var head = [[lax, lay, zt]]; if (LPLAN.up) { if (Math.abs(sx0 - lax) > 0.01) head.push([sx0, lay, zt]); if (Math.abs(sy0 - lay) > 0.01) head.push([sx0, sy0, zt]); } head.push([sx0, sy0, zw]); /* 2026-11-16: an agent over a cube leaves along its own layer to a clear spot, then drops straight down (no run over the cube tops) */
          var tidy = function (q) { var o = []; q.forEach(function (c) { var l = o[o.length - 1]; if (l && Math.abs(l[0] - c[0]) < 0.01 && Math.abs(l[1] - c[1]) < 0.01) return; o.push(c);
              while (o.length >= 3) { var a = o[o.length - 3], b = o[o.length - 2], e = o[o.length - 1]; if ((Math.abs(a[0] - b[0]) < 0.01 && Math.abs(b[0] - e[0]) < 0.01) || (Math.abs(a[1] - b[1]) < 0.01 && Math.abs(b[1] - e[1]) < 0.01)) o.splice(o.length - 2, 1); else break; } }); return o; }; /* 2026-11-16: drops straight runs' middle points and the little back-and-forth spikes at the ends (user: awkward curl) */
          var lids = []; LPLAN.lanes.forEach(function (pl) { var L2;
            if (!pl.sys) { var q2 = tidy(pl.path.concat([pl.face])); L2 = pl.first ? head.concat(q2.slice(1).map(function (q) { return [q[0], q[1], zw]; })) : q2.map(function (q) { return [q[0], q[1], zw]; }); } /* later links start where the previous one met its cube */
            else { var pre2 = tidy(pl.pre), dq = pre2[pre2.length - 1]; L2 = pre2.map(function (q) { return [q[0], q[1], zw]; }).concat([[dq[0], dq[1], pl.top + 0.05]]); } /* down through the plane onto the tool's top */
            lanes.push(L2); lids.push(pl.id); });
          var OCC = []; if (!window.__poNoCubes) BLOCKS.forEach(function (b) { OCC.push([b[0], b[0] + b[2], b[1], b[1] + b[3], zP + T, zP + T + b[4] * PL.hs]); }); if (!window.__poNoCubes) SYS.forEach(function (b) { OCC.push([b[0], b[0] + b[2], b[1], b[1] + b[3], zS + T, zS + T + b[4] * PL.hs]); });
          window.__poTraceInfo = { sel: SELA, ids: lids, t0: PICK_T0 }; /* 2026-11-13 Trace tab: the page times its log lines to these lanes */
          LN = { lanes: lanes.map(function (L) { var cum = [0]; for (var q = 1; q < L.length; q++) cum.push(cum[q - 1] + Math.abs(L[q][0] - L[q - 1][0]) + Math.abs(L[q][1] - L[q - 1][1]) + Math.abs(L[q][2] - L[q - 1][2])); return { L: L, cum: cum, tot: cum[cum.length - 1] || 1 }; }), tb: (performance.now() - PICK_T0) / 1000, zc: zP + T - 0.05, occ: OCC, ids: lids };
          var TRC = document.documentElement.classList.contains('po-trace'), VD = window.__poTraceVerdict && window.__poTraceVerdict[SELA];
          if (TRC && VD && !reduce) { var nb = lids.filter(function (q) { return BLOCK_IDS.indexOf(q) > -1; }).length, gi = lids.indexOf('gateway'), tv = 1.0 + (nb - 1) * 0.8 + 0.7 + 0.3; /* the verdict lands on the Gateway once the last control plane part has answered */
            if (LN.tb > tv) { var gE = gi > -1 ? LN.lanes[gi].L[LN.lanes[gi].L.length - 1] : [lax, lay, zA + T + 6]; tag(VD, gE[0], gE[1], gE[2], Math.min(1, (LN.tb - tv) / 0.4), 9, true); } /* no Gateway (endpoint): the verdict sits on the device */ } } }
      var drawCube = function () { /* 2026-11-16 Heavy Compact intro (v4, "Scan plane" from the Burn options): the closed glass cube (engine stackCube) is cut away by a tilted plane sweeping down; everything above the plane is gone, an orange cut line marks it, with a faint plane tint and fading trace outlines (user) */
        if (window.__poBurnMode === 'slab' && window.__poWall && !reduce) { /* 2026-11-17 Intro tab, default: "Light slab" (option A3 of the 24 burns) on cube iteration 04. A slab of light sweeps through the cube; the walls heat inside it, are cut at its trailing face (sparks, wall flakes), and a wire ghost of the shell fades behind the cut. Dim ember colors (user). Every motion value comes from window.__poSlabCfg (the Light slab controls on the Intro tab): dur, az, el, wave, wlen, shape, thick, ghost, ease, sparks, flakes */
          var CF = window.__poSlabCfg || {}, cf = function (k, d) { return CF[k] == null || isNaN(+CF[k]) ? d : +CF[k]; }, DUR = Math.max(0.2, cf('dur', 0.83)); /* defaults below are the user's picks from the controls, 2026-11-17: dur 1.1, az 225, el 10, thick 19, sparks 0.3, flakes 0.5 */
          var sT0 = window.__poBurnT0, TS = sT0 ? (performance.now() - sT0) / (DUR * 1000) : 0;
          if (TS <= 0) { var cz1 = cubeA; cubeA = 1; stackCube(zS, zA, zP); cubeA = cz1; window.__poSlab = null; return; }
          if (TS > 1 + 1.7 / DUR) return;
          var SO = window.__poDecSvg || {}, th8 = SO.th || 23, m1 = -3, M1 = S + 3, zb1 = zS + T - th8 - 3, zt1 = zb1 + (SO.H || 97), bb0 = zP + T - th8 - 1, bb1 = Math.min(zP + T + 10, zA + T - th8 - 0.5), n1 = 5, st1 = (M1 - m1) / n1, rows1 = [1, 2, 3, 4].map(function (i) { return zb1 + (zt1 - zb1) * i / 5; });
          var W5 = function (a) { return 'rgba(210,74,47,' + Math.max(0, a).toFixed(3) + ')'; }, GR = function (a) { return 'rgba(120,124,122,' + Math.max(0, a).toFixed(3) + ')'; };
          var d3 = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }, l3 = function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }, x3 = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }, nz3 = function (a) { var l = Math.sqrt(d3(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
          var azR = cf('az', 225) * Math.PI / 180, elR = cf('el', 10) * Math.PI / 180, NR = [Math.cos(elR) * Math.cos(azR), Math.cos(elR) * Math.sin(azR), Math.sin(elR)]; /* the burn starts on the side this points to: az turns it around the cube, el tips it from the bottom (-90) through the sides (0) to the top (90) */
          var CEN = [50, 50, (zb1 + zt1) / 2], T1 = nz3(x3(NR, Math.abs(NR[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1])), T2 = x3(NR, T1), BV = [], BE = [], Rr = 0, i2, j2, k2;
          var WA = Math.max(0, cf('wave', 0)), WL = Math.max(4, cf('wlen', 40)), WSH = CF.shape === 'jagged' ? 1 : 0, tri = function (x) { x = x - Math.floor(x); return x < 0.5 ? 4 * x - 1 : 3 - 4 * x; };
          var wob = !WA ? null : function (q) { var r = [q[0] - CEN[0], q[1] - CEN[1], q[2] - CEN[2]], u = d3(T1, r) / WL, v = d3(T2, r) / WL; return WSH ? WA * (0.62 * tri(u) + 0.38 * tri(u * 2.7 + 0.31)) * (0.75 + 0.25 * tri(v * 0.9 + 0.2)) : WA * (0.7 * Math.sin(6.2832 * u) + 0.3 * Math.sin(6.2832 * (v * 1.3 + 0.15))); }; /* a burn edge that is not straight: the cut surface is offset by a wave (smooth or jagged) */
          [m1, M1].forEach(function (x) { [m1, M1].forEach(function (y) { [zb1, zt1].forEach(function (z) { BV.push([x, y, z]); }); }); });
          for (i2 = 0; i2 < 8; i2++) for (j2 = i2 + 1; j2 < 8; j2++) { var df = 0; for (k2 = 0; k2 < 3; k2++) if (BV[i2][k2] !== BV[j2][k2]) df++; if (df === 1) BE.push([BV[i2], BV[j2]]); }
          BV.forEach(function (v) { var q = Math.abs(d3(NR, [v[0] - CEN[0], v[1] - CEN[1], v[2] - CEN[2]])); if (q > Rr) Rr = q; }); Rr += WA;
          var THk = Math.max(0.5, cf('thick', 19)), GLk = Math.max(0, cf('ghost', 24)), NB = 6, NG = 4, tt = Math.min(1, TS), EZ = CF.ease || 'inout', es = EZ === 'linear' ? tt : EZ === 'in' ? tt * tt : EZ === 'out' ? 1 - (1 - tt) * (1 - tt) : -(Math.cos(Math.PI * tt) - 1) / 2, dd = (Rr + THk + 1) - es * (2 * Rr + THk + GLk + 2), k0 = d3(NR, CEN);
          var kB = function (off) { return { n: NR, k: k0 + dd + (off || 0), s: 1 }; }, kA = function (off) { return { n: [-NR[0], -NR[1], -NR[2]], k: -(k0 + dd + (off || 0)), s: -1 }; }, hv = function (Hh, q) { return d3(Hh.n, q) - Hh.k + (wob ? Hh.s * wob(q) : 0); };
          var cPH = function (pts, Hh, col) { var out = [], cr = [], gs = pts.map(function (q) { return hv(Hh, q); }), nP = pts.length; for (var i = 0; i < nP; i++) { var j = (i + 1) % nP, ga = gs[i], gb = gs[j]; if (ga <= 0) out.push(pts[i]); if ((ga <= 0) !== (gb <= 0)) { var x = l3(pts[i], pts[j], ga / (ga - gb)); out.push(x); cr.push(x); } } if (col && cr.length === 2) col.push(cr); return out; };
          var cPL = function (pts, Lc) { var out = pts; for (var i = 0; i < Lc.length; i++) { out = cPH(out, Lc[i]); if (out.length < 3) return []; } return out; };
          var cSL = function (a, b, Lc) { for (var i = 0; i < Lc.length; i++) { var ga = hv(Lc[i], a), gb = hv(Lc[i], b); if (ga > 0 && gb > 0) return null; if (ga <= 0 && gb <= 0) continue; var x = l3(a, b, ga / (ga - gb)); if (ga <= 0) b = x; else a = x; } return [a, b]; };
          var inL = function (q, Lc) { for (var i = 0; i < Lc.length; i++) if (hv(Lc[i], q) > 0) return false; return true; };
          var fT = [[m1, m1, zt1], [M1, m1, zt1], [M1, M1, zt1], [m1, M1, zt1]], fX = [[M1, m1, zb1], [M1, M1, zb1], [M1, M1, zt1], [M1, m1, zt1]], fY = [[m1, M1, zb1], [M1, M1, zb1], [M1, M1, zt1], [m1, M1, zt1]];
          var tess = function (f, nu, nv) { var out = [], bl = function (u, v) { return l3(l3(f[0], f[1], u), l3(f[3], f[2], u), v); }; for (var i = 0; i < nu; i++) for (var j = 0; j < nv; j++) out.push([bl(i / nu, j / nv), bl((i + 1) / nu, j / nv), bl((i + 1) / nu, (j + 1) / nv), bl(i / nu, (j + 1) / nv)]); return out; };
          var NS = wob ? 14 : 1, KS = wob ? 10 : 1, FCL = [tess(fT, NS, NS), tess(fX, NS, NS), tess(fY, NS, NS)]; /* a wavy edge needs the faces and lines cut in small pieces; a straight one does not */
          var LAT = [], DOTS = [], kk; for (i2 = 1; i2 < n1; i2++) { kk = m1 + i2 * st1; LAT.push([[kk, m1, zt1], [kk, M1, zt1]], [[m1, kk, zt1], [M1, kk, zt1]], [[M1, kk, zb1], [M1, kk, zt1]], [[kk, M1, zb1], [kk, M1, zt1]]); DOTS.push([M1, kk, zt1], [kk, M1, zt1]); for (j2 = 1; j2 < n1; j2++) DOTS.push([kk, m1 + j2 * st1, zt1]); rows1.forEach(function (z) { DOTS.push([M1, kk, z], [kk, M1, z]); }); }
          rows1.forEach(function (z) { LAT.push([[M1, m1, z], [M1, M1, z]], [[m1, M1, z], [M1, M1, z]]); DOTS.push([M1, M1, z]); });
          var EDG = [[fT[0], fT[1]], [fT[1], fT[2]], [fT[2], fT[3]], [fT[3], fT[0]], [[M1, m1, zb1], [M1, m1, zt1]], [[M1, M1, zb1], [M1, M1, zt1]], [[m1, M1, zb1], [m1, M1, zt1]], [[M1, m1, zb1], [M1, M1, zb1]], [[M1, M1, zb1], [m1, M1, zb1]]], HID = [[[m1, m1, zb1], [M1, m1, zb1]], [[m1, m1, zb1], [m1, M1, zb1]], [[m1, m1, zb1], [m1, m1, zt1]]];
          var OBF = [[[100, 0, bb0], [100, 100, bb0], [100, 100, bb1], [100, 0, bb1]], [[0, 100, bb0], [100, 100, bb0], [100, 100, bb1], [0, 100, bb1]]], OBC = tess(OBF[0], NS, wob ? 4 : 1).concat(tess(OBF[1], NS, wob ? 4 : 1)), OBE = [[[100, 0, bb1], [100, 100, bb1]], [[100, 100, bb1], [0, 100, bb1]], [[100, 0, bb0], [100, 100, bb0]], [[100, 100, bb0], [0, 100, bb0]], [[100, 100, bb0], [100, 100, bb1]], [[100, 0, bb0], [100, 0, bb1]], [[0, 100, bb0], [0, 100, bb1]]];
          var og2 = ctx.createLinearGradient(0, P(100, 100, bb1)[1], 0, P(100, 100, bb0)[1]); og2.addColorStop(0, W5(0.42)); og2.addColorStop(1, W5(0.74));
          var segs = function (list, Lc) { list.forEach(function (sg) { var rs = null, re = null; for (var q = 0; q < KS; q++) { var cs = cSL(l3(sg[0], sg[1], q / KS), l3(sg[0], sg[1], (q + 1) / KS), Lc); if (cs && rs && Math.abs(re[0] - cs[0][0]) + Math.abs(re[1] - cs[0][1]) + Math.abs(re[2] - cs[0][2]) < 1e-6) { re = cs[1]; continue; } if (rs) line(rs, re); rs = cs ? cs[0] : null; re = cs ? cs[1] : null; } if (rs) line(rs, re); }); }; /* kept pieces are joined back into runs, so dashes stay even */
          var path = function (cells, Lc) { ctx.beginPath(); var any = false; cells.forEach(function (c) { var c2 = Lc ? cPL(c, Lc) : c; if (c2.length < 3) return; any = true; c2.forEach(function (q, i) { var sp = P(q[0], q[1], q[2]); if (i) ctx.lineTo(sp[0], sp[1]); else ctx.moveTo(sp[0], sp[1]); }); ctx.closePath(); }); return any; };
          var shell = function (Lc, la, ghost) { ctx.setLineDash([]);
            if (!ghost) { ctx.strokeStyle = GR(0.22); ctx.lineWidth = 1; segs(HID, Lc); if (path(OBC, Lc)) { ctx.fillStyle = og2; ctx.fill(); } }
            ctx.strokeStyle = W5(0.95 * la); ctx.lineWidth = ghost ? 0.8 : 1.3; segs(OBE, Lc);
            if (!ghost) FCL.forEach(function (cells, i) { if (path(cells, Lc)) { ctx.fillStyle = 'rgba(8,9,8,' + (i ? 0.24 : 0.34) + ')'; ctx.fill(); } });
            ctx.setLineDash([2.4, 2.4]); ctx.strokeStyle = W5(0.92 * la); ctx.lineWidth = 0.9; segs(LAT, Lc); ctx.setLineDash([]);
            if (!ghost) { ctx.fillStyle = W5(0.95); DOTS.forEach(function (q) { if (inL(q, Lc)) { var sp = P(q[0], q[1], q[2]); ctx.beginPath(); ctx.arc(sp[0], sp[1], 2, 0, 7); ctx.fill(); } }); }
            ctx.strokeStyle = GR(0.85 * la); ctx.lineWidth = ghost ? 1 : 1.6; segs(EDG, Lc); };
          var sec = function (Hh) { var pts = []; BE.forEach(function (ed) { var ga = hv(Hh, ed[0]), gb = hv(Hh, ed[1]); if ((ga < 0 && gb > 0) || (ga > 0 && gb < 0)) pts.push(l3(ed[0], ed[1], ga / (ga - gb))); }); if (pts.length < 3) return [];
            var sc = pts.map(function (q) { return P(q[0], q[1], q[2]); }), cx = 0, cy = 0; sc.forEach(function (q) { cx += q[0]; cy += q[1]; }); cx /= sc.length; cy /= sc.length; var idx = pts.map(function (q, i) { return i; }); idx.sort(function (a, b) { return Math.atan2(sc[a][1] - cy, sc[a][0] - cx) - Math.atan2(sc[b][1] - cy, sc[b][0] - cx); }); return idx.map(function (i) { return pts[i]; }); };
          var tags = function (q) { var t = [], e = 1e-4; if (q[0] >= M1 - e) t.push('px'); if (q[0] <= m1 + e) t.push('nx'); if (q[1] >= M1 - e) t.push('py'); if (q[1] <= m1 + e) t.push('ny'); if (q[2] >= zt1 - e) t.push('pz'); if (q[2] <= zb1 + e) t.push('nz'); return t; };
          var LS = window.__poSlab || (window.__poSlab = { sparks: [], flakes: [], acc: 0, acf: 0, last: performance.now(), seed: 11 }), rnd = function () { LS.seed |= 0; LS.seed = LS.seed + 0x6D2B79F5 | 0; var t = Math.imul(LS.seed ^ LS.seed >>> 15, 1 | LS.seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
          var front = []; ctx.save(); ctx.lineJoin = 'round'; ctx.globalAlpha = 1;
          if (TS < 1) { shell([kB(0)], 1, false); var jb, ab, ALLC = FCL[0].concat(FCL[1], FCL[2]);
            for (jb = 0; jb < NB; jb++) { ab = Math.pow(1 - (jb + 0.5) / NB, 1.8); var LBn = [kB(-THk * jb / NB), kA(-THk * (jb + 1) / NB)]; if (path(ALLC, LBn)) { ctx.fillStyle = W5(0.15 * ab); ctx.fill(); } ctx.strokeStyle = W5(0.55 * ab); ctx.lineWidth = 0.7; segs(LAT, LBn); } /* heat: graded sub-bands inside the slab, hottest at the cut */
            if (!wob) for (jb = NB - 1; jb >= 0; jb--) { var sc2 = sec(kB(-THk * jb / NB)); if (sc2.length < 3) continue; poly(sc2); ctx.fillStyle = W5(0.022 * (1 - jb / NB)); ctx.fill(); } /* the slab volume */
            if (GLk > 0.5) for (jb = 0; jb < NG; jb++) { ab = Math.pow(1 - (jb + 0.5) / NG, 1.5); shell([kA(GLk * jb / NG), kB(GLk * (jb + 1) / NG)], 0.3 * ab, true); } /* ghost of the walls just cut */
            if (!wob) { var cut = sec(kB(0)); if (cut.length >= 3) { ctx.setLineDash([3, 3]); ctx.strokeStyle = W5(0.3); ctx.lineWidth = 0.8; for (i2 = 0; i2 < cut.length; i2++) { var A2 = cut[i2], B2 = cut[(i2 + 1) % cut.length], ta = tags(A2), tb = tags(B2), sh = ta.filter(function (t) { return tb.indexOf(t) >= 0; }); if (sh.length && !sh.some(function (t) { return t === 'px' || t === 'py' || t === 'pz'; })) line(A2, B2); } ctx.setLineDash([]); } } /* the cut where it crosses the hidden faces: dashed */
            var cutS = [], kB0 = kB(0); ALLC.forEach(function (c) { cPH(c, kB0, cutS); }); /* the cut line on the visible faces, wherever the burn edge crosses them */
            if (cutS.length) { ctx.lineCap = 'round'; [[W5(0.10), 5], [W5(0.8), 1.5]].forEach(function (q) { ctx.strokeStyle = q[0]; ctx.lineWidth = q[1]; ctx.beginPath(); cutS.forEach(function (sg) { var a = P(sg[0][0], sg[0][1], sg[0][2]), b = P(sg[1][0], sg[1][1], sg[1][2]); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }); ctx.stroke(); }); ctx.lineCap = 'butt';
              cutS.forEach(function (sg) { front.push([P(sg[0][0], sg[0][1], sg[0][2]), P(sg[1][0], sg[1][1], sg[1][2])]); }); } }
          var nowS = performance.now(), dtS = Math.min(0.05, Math.max(0, (nowS - LS.last) / 1000)); LS.last = nowS; /* sparks and wall flakes off the cut line, in screen space */
          var pa = P(CEN[0], CEN[1], CEN[2]), pb2 = P(CEN[0] + NR[0] * 10, CEN[1] + NR[1] * 10, CEN[2] + NR[2] * 10), sdx = pb2[0] - pa[0], sdy = pb2[1] - pa[1], sdl = Math.sqrt(sdx * sdx + sdy * sdy) || 1; sdx = -sdx / sdl; sdy = -sdy / sdl; var ppx = -sdy, ppy = sdx, SPM = Math.max(0, cf('sparks', 0.3)), FLM = Math.max(0, cf('flakes', 0.5));
          if (front.length) { var tot = 0, lens = front.map(function (ed) { var l = Math.hypot(ed[1][0] - ed[0][0], ed[1][1] - ed[0][1]); tot += l; return l; }); LS.acc += tot * 0.26 * SPM * dtS; LS.acf += tot * 0.045 * FLM * dtS;
            var pick = function () { var x = rnd() * tot, i = 0; while (i < lens.length - 1 && x > lens[i]) { x -= lens[i]; i++; } var ed = front[i], t = lens[i] ? x / lens[i] : 0; return [ed[0][0] + (ed[1][0] - ed[0][0]) * t, ed[0][1] + (ed[1][1] - ed[0][1]) * t]; };
            while (LS.acc >= 1) { LS.acc -= 1; var q1 = pick(), spd = 40 + 210 * rnd(), side = (rnd() - 0.5) * 170; LS.sparks.push({ x: q1[0], y: q1[1], vx: sdx * spd + ppx * side, vy: sdy * spd + ppy * side - 50 * rnd(), age: 0, life: 0.3 + 0.55 * rnd() }); }
            while (LS.acf >= 1) { LS.acf -= 1; var q2 = pick(), fs2 = 20 + 70 * rnd(), fsd = (rnd() - 0.5) * 70; LS.flakes.push({ x: q2[0], y: q2[1], vx: sdx * fs2 + ppx * fsd, vy: sdy * fs2 + ppy * fsd - 20, ang: rnd() * 6.28, spin: (rnd() - 0.5) * 9, size: 3.4 + 3.2 * rnd(), age: 0, life: 0.8 + 0.7 * rnd() }); } }
          var drS = Math.exp(-1.9 * dtS), frS = Math.exp(-1.2 * dtS);
          LS.sparks = LS.sparks.filter(function (q) { q.age += dtS; q.vx *= drS; q.vy = q.vy * drS + 620 * dtS; q.x += q.vx * dtS; q.y += q.vy * dtS; return q.age < q.life; });
          LS.flakes = LS.flakes.filter(function (q) { q.age += dtS; q.vx *= frS; q.vy = q.vy * frS + 280 * dtS; q.x += q.vx * dtS; q.y += q.vy * dtS; q.ang += q.spin * dtS; return q.age < q.life; });
          LS.flakes.forEach(function (f) { var k = f.age / f.life, al = 1 - k * k, c = Math.cos(f.ang), sn = Math.sin(f.ang), tw = Math.cos(f.ang * 0.7), hx = f.size, hy = f.size * 0.58, pts = [[hx, 0], [0, hy], [-hx, 0], [0, -hy]].map(function (q) { var x = q[0] * tw, y = q[1]; return [f.x + x * c - y * sn, f.y + x * sn + y * c]; });
            ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < 4; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fillStyle = 'rgba(14,14,14,' + (0.95 * al).toFixed(3) + ')'; ctx.fill(); ctx.lineWidth = 0.7; ctx.strokeStyle = k < 0.45 ? W5(0.7 * al * (1 - k / 0.45)) : GR(0.5 * al); ctx.stroke(); });
          ctx.lineCap = 'round';
          LS.sparks.forEach(function (q) { var k = q.age / q.life, al = 1 - k, tx = q.x - q.vx * 0.03, ty = q.y - q.vy * 0.03; ctx.strokeStyle = W5(0.55 * al); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(q.x, q.y); ctx.stroke(); });
          ctx.restore(); return; }
        if (window.__poBurnMode === 'etch' && window.__poWall && !reduce) { /* 2026-11-17 Intro tab: option E1 "Laser etch" from the 24 burns, ported onto cube iteration 04. Each face is 9 panels; one laser head per face traces the panel outlines in serpentine order, leaving a glowing kerf; when a loop closes that panel drops out of the wall and fades */
          var eT0 = window.__poBurnT0, tauE = eT0 ? (performance.now() - eT0) / 1000 : 0;
          if (tauE <= 0) { var cz2 = cubeA; cubeA = 1; stackCube(zS, zA, zP); cubeA = cz2; return; }
          var EO = window.__poDecSvg || {}, thE = EO.th || 23, mE = -3, ME = S + 3, zbE = zS + T - thE - 3, ztE = zbE + (EO.H || 97), obz0 = zP + T - thE - 1, obz1 = Math.min(zP + T + 10, zA + T - thE - 0.5), SE = ME - mE, HE = ztE - zbE;
          var keyE = [Math.round(zbE * 10), Math.round(ztE * 10), YAWL, 'v2'].join(','), LE = window.__poEtch;
          var wfE = [function (a, b) { return [mE + a * SE, mE + b * SE, ztE]; }, function (a, b) { return [ME, mE + a * SE, zbE + b * HE]; }, function (a, b) { return [mE + a * SE, ME, zbE + b * HE]; }];
          var cl1 = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; }, lp3 = function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
          if (!LE || LE.key !== keyE) { var PA = [0, 0.4, 0.6, 1], LOOP = 0.10, HOP = 0.022, OFFS = [0, 0.05, 0.10], /* 2026-11-17: faster (user) */ NRM = [[0, 0, 1], [1, 0, 0], [0, 1, 0]], panels = [], legs = [], heads = [], pmap = {};
            for (var fE = 0; fE < 3; fE++) { var order = []; for (var rE = 0; rE < 3; rE++) for (var cE = 0; cE < 3; cE++) { var ccE = rE % 2 ? 2 - cE : cE; order.push(fE === 0 ? [ccE, rE] : [ccE, 2 - rE]); }
              var tE = OFFS[fE], prevE = null, prevPt = null, head = { f: fE, segs: [] };
              for (var kE = 0; kE < order.length; kE++) { var oE = order[kE], a0 = PA[oE[0]], a1 = PA[oE[0] + 1], b0e = PA[oE[1]], b1e = PA[oE[1] + 1], cs = [[a0, b0e], [a1, b0e], [a1, b1e], [a0, b1e]];
                if (prevE) { var bi = 0, bd = Infinity; for (var qE = 0; qE < 4; qE++) { var ddE = Math.pow(cs[qE][0] - prevE[0], 2) + Math.pow(cs[qE][1] - prevE[1], 2); if (ddE < bd) { bd = ddE; bi = qE; } } cs = cs.slice(bi).concat(cs.slice(0, bi)); }
                var ptsE = cs.map(function (cp) { return wfE[fE](cp[0], cp[1]); }); if (prevPt) { head.segs.push({ on: false, A: prevPt, B: ptsE[0], t0: tE, t1: tE + HOP }); tE += HOP; }
                var pan = { id: panels.length, f: fE, r: [a0, a1, b0e, b1e], n: NRM[fE], cut: 0 }; pmap[fE + '_' + oE[0] + '_' + oE[1]] = pan.id;
                for (var gE = 0; gE < 4; gE++) { var leg = { A: ptsE[gE], B: ptsE[(gE + 1) % 4], t0: tE + gE * LOOP / 4, t1: tE + (gE + 1) * LOOP / 4, pan: pan }; legs.push(leg); head.segs.push({ on: true, A: leg.A, B: leg.B, t0: leg.t0, t1: leg.t1 }); }
                tE += LOOP; pan.cut = tE; panels.push(pan); prevE = cs[0]; prevPt = ptsE[0]; }
              head.t0 = OFFS[fE]; head.end = tE; heads.push(head); }
            var cellsE = [], segM = {}, dotM = {}, band3 = function (i) { return i < 2 ? 0 : i < 3 ? 1 : 2; }, kp = function (q) { return q.map(function (v) { return Math.round(v * 100); }).join(','); };
            for (var f2 = 0; f2 < 3; f2++) for (var ii = 0; ii < 5; ii++) for (var jj = 0; jj < 5; jj++) { var w = wfE[f2], x0 = ii / 5, x1 = (ii + 1) / 5, y0 = jj / 5, y1 = (jj + 1) / 5; cellsE.push({ f: f2, pid: pmap[f2 + '_' + band3(ii) + '_' + band3(jj)], cn: [w(x0, y0), w(x1, y0), w(x1, y1), w(x0, y1)] }); }
            cellsE.forEach(function (c, ci) { [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(function (sd) { var A = c.cn[sd[0]], B = c.cn[sd[1]], ka = kp(A), kb = kp(B), k = ka < kb ? ka + '|' + kb : kb + '|' + ka; (segM[k] || (segM[k] = { a: A, b: B, cells: [] })).cells.push(ci); }); c.cn.forEach(function (q) { var k = kp(q); (dotM[k] || (dotM[k] = { p: q, cells: [] })).cells.push(ci); }); });
            var classify = function (el, isEdge) { var pans = {}, fs = {}; el.cells.forEach(function (ci) { pans[cellsE[ci].pid] = 1; fs[cellsE[ci].f] = 1; }); var ids = Object.keys(pans).map(Number); el.edge = isEdge ? (el.cells.length === 1 || Object.keys(fs).length > 1) : false; if (ids.length === 1 && !el.edge) { el.pan = ids[0]; el.etch = Infinity; } else { el.pan = -1; el.etch = 0; ids.forEach(function (id) { if (panels[id].cut > el.etch) el.etch = panels[id].cut; }); } return el; };
            var segsE = Object.keys(segM).map(function (k) { return classify(segM[k], true); }), dotsE = Object.keys(dotM).map(function (k) { return dotM[k]; }).filter(function (d) { return d.cells.length === 4; }).map(function (d) { return classify(d, false); });
            var lastE = 0; panels.forEach(function (q) { if (q.cut > lastE) lastE = q.cut; });
            LE = window.__poEtch = { key: keyE, panels: panels, legs: legs, heads: heads, lat: segsE.filter(function (q) { return !q.edge; }), edges: segsE.filter(function (q) { return q.edge; }), dots: dotsE, DROP: 0.34, KERF: 0.36, total: lastE + 0.42 }; }
          if (tauE > LE.total + 0.1) return;
          var W5e = function (a) { return 'rgba(210,74,47,' + Math.max(0, a).toFixed(3) + ')'; }, ogE = ctx.createLinearGradient(0, P(100, 100, obz1)[1], 0, P(100, 100, obz0)[1]); ogE.addColorStop(0, W5e(0.42)); ogE.addColorStop(1, W5e(0.74));
          var rectE = function (pn) { var w = wfE[pn.f], r = pn.r; return [w(r[0], r[2]), w(r[1], r[2]), w(r[1], r[3]), w(r[0], r[3])]; };
          var bodyE = function (pn, alpha) { ctx.globalAlpha = alpha; ctx.setLineDash([]);
            if (pn.f > 0) { var z0 = Math.max(zbE + pn.r[2] * HE, obz0), z1 = Math.min(zbE + pn.r[3] * HE, obz1), q0 = Math.max(mE + pn.r[0] * SE, 0), q1 = Math.min(mE + pn.r[1] * SE, 100); if (z1 > z0 && q1 > q0) { var w3 = pn.f === 1 ? function (a, z) { return [100, a, z]; } : function (a, z) { return [a, 100, z]; }; poly([w3(q0, z0), w3(q1, z0), w3(q1, z1), w3(q0, z1)]); ctx.fillStyle = ogE; ctx.fill(); ctx.strokeStyle = W5e(0.95); ctx.lineWidth = 1.3; if (Math.abs(z1 - obz1) < 0.01) line(w3(q0, z1), w3(q1, z1)); if (Math.abs(z0 - obz0) < 0.01) line(w3(q0, z0), w3(q1, z0)); if (q1 === 100) line(w3(100, z0), w3(100, z1)); if (q0 === 0) line(w3(0, z0), w3(0, z1)); } }
            poly(rectE(pn)); ctx.fillStyle = 'rgba(8,9,8,' + (pn.f === 0 ? 0.34 : 0.24) + ')'; ctx.fill();
            ctx.setLineDash([2.4, 2.4]); ctx.strokeStyle = W5e(0.92); ctx.lineWidth = 0.9; LE.lat.forEach(function (sg) { if (sg.pan === pn.id) line(sg.a, sg.b); }); ctx.setLineDash([]);
            ctx.fillStyle = W5e(0.95); LE.dots.forEach(function (d) { if (d.pan === pn.id) { var sp = P(d.p[0], d.p[1], d.p[2]); ctx.beginPath(); ctx.arc(sp[0], sp[1], 2, 0, 7); ctx.fill(); } }); };
          var headAt = function (h, tau) { var sg = h.segs; if (tau <= 0) return { p: sg[0].A, on: false, a: 0 }; if (tau < sg[0].t0) return { p: sg[0].A, on: false, a: cl1(tau / 0.06) }; for (var i = 0; i < sg.length; i++) if (tau < sg[i].t1) { var u = cl1((tau - sg[i].t0) / (sg[i].t1 - sg[i].t0)); return { p: lp3(sg[i].A, sg[i].B, u), on: sg[i].on, a: 1 }; } return { p: sg[sg.length - 1].B, on: false, a: cl1(1 - (tau - h.end) / 0.18) }; };
          var hashE = function (n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
          ctx.save(); ctx.lineJoin = 'round';
          var hAe = 1 - cl1(tauE / 1.0); if (hAe > 0) { ctx.globalAlpha = hAe; ctx.strokeStyle = 'rgba(120,124,122,0.22)'; ctx.lineWidth = 1; line([mE, mE, zbE], [ME, mE, zbE]); line([mE, mE, zbE], [mE, ME, zbE]); line([mE, mE, zbE], [mE, mE, ztE]); }
          LE.panels.forEach(function (q) { q.e = cl1((tauE - q.cut - 0.03) / LE.DROP); });
          LE.panels.forEach(function (q) { if (q.e <= 0) bodyE(q, 1); }); ctx.globalAlpha = 1; /* intact panels */
          ctx.setLineDash([2.4, 2.4]); ctx.strokeStyle = W5e(0.92); ctx.lineWidth = 0.9; LE.lat.forEach(function (sg) { if (sg.pan < 0 && tauE < sg.etch) line(sg.a, sg.b); }); ctx.setLineDash([]); /* uncut border lines, dots and cube edges */
          ctx.fillStyle = W5e(0.95); LE.dots.forEach(function (d) { if (d.pan < 0 && tauE < d.etch) { var sp = P(d.p[0], d.p[1], d.p[2]); ctx.beginPath(); ctx.arc(sp[0], sp[1], 2, 0, 7); ctx.fill(); } });
          ctx.strokeStyle = 'rgba(120,124,122,0.85)'; ctx.lineWidth = 1.6; LE.edges.forEach(function (sg) { if (tauE < sg.etch) line(sg.a, sg.b); });
          var o0 = P(50, 50, zbE); LE.panels.forEach(function (q) { if (q.e <= 0 || q.e >= 1) return; var ei = q.e * q.e, eo = 1 - (1 - q.e) * (1 - q.e), top = q.f === 0, push = top ? 3 : 7, fall = top ? 9 : 22, sv = P(50 + q.n[0] * push * eo, 50 + q.n[1] * push * eo, zbE + q.n[2] * push * eo - fall * ei), a = Math.pow(1 - q.e, 1.4); /* panels dropping out, their cut edges still hot */
            ctx.save(); ctx.translate(sv[0] - o0[0], sv[1] - o0[1]); bodyE(q, a); ctx.globalAlpha = 0.6 * a * (1 - q.e); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1; poly(rectE(q)); ctx.stroke(); ctx.restore(); });
          ctx.globalAlpha = 1; ctx.lineCap = 'round'; /* kerf: wide glow, orange core, white-hot tail behind the head */
          LE.legs.forEach(function (lg) { if (tauE < lg.t0) return; var kd = 1 - cl1((tauE - lg.pan.cut - 0.03) / LE.KERF); if (kd <= 0) return; var u = cl1((tauE - lg.t0) / (lg.t1 - lg.t0)), end = lp3(lg.A, lg.B, u);
            ctx.globalAlpha = 0.07 * kd; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 4; line(lg.A, end); ctx.globalAlpha = 0.55 * kd; ctx.lineWidth = 1.1; line(lg.A, end); /* 2026-11-17: dimmer, ember-like kerf; no white-hot core (user) */
            if (tauE - 0.08 < lg.t1) { var u0 = cl1((tauE - 0.08 - lg.t0) / (lg.t1 - lg.t0)); if (u > u0) { ctx.globalAlpha = 0.95; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.4; line(lp3(lg.A, lg.B, u0), end); } } });
          var SPk = 0.034, LIFE = 0.4; LE.heads.forEach(function (h, hi) { var k0 = Math.max(0, Math.ceil((tauE - LIFE) / SPk)), k1 = Math.floor(tauE / SPk); /* sparks: deterministic, spawned along the cut */
            for (var k = k0; k <= k1; k++) { var ts = k * SPk, hs = headAt(h, ts); if (!hs.on) continue; var n = hi * 10000 + k, life = 0.22 + 0.25 * hashE(n + 0.3), age = tauE - ts; if (age > life) continue;
              var vx = (hashE(n + 0.7) - 0.5) * 160, vy = -25 - hashE(n + 0.9) * 95, o = P(hs.p[0], hs.p[1], hs.p[2]), ap = Math.max(0, age - 0.022), x1 = o[0] + vx * age, y1 = o[1] + vy * age + 260 * age * age, x0 = o[0] + vx * ap, y0 = o[1] + vy * ap + 260 * ap * ap, q = age / life;
              ctx.globalAlpha = (1 - q) * 0.5; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); } });
          LE.heads.forEach(function (h) { var hs = headAt(h, tauE); if (hs.a <= 0) return; var sp = P(hs.p[0], hs.p[1], hs.p[2]); /* laser heads */
            if (hs.on) { var gr = ctx.createRadialGradient(sp[0], sp[1], 0, sp[0], sp[1], 13); gr.addColorStop(0, 'rgba(210,74,47,0.26)'); gr.addColorStop(1, 'rgba(210,74,47,0)'); ctx.globalAlpha = hs.a; ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(sp[0], sp[1], 13, 0, 7); ctx.fill(); ctx.fillStyle = '#D24A2F'; ctx.beginPath(); ctx.arc(sp[0], sp[1], 1.8, 0, 7); ctx.fill(); }
            else { ctx.globalAlpha = 0.55 * hs.a; ctx.fillStyle = '#D24A2F'; ctx.beginPath(); ctx.arc(sp[0], sp[1], 1.6, 0, 7); ctx.fill(); } });
          ctx.globalAlpha = 1; ctx.lineCap = 'butt'; ctx.restore(); return; }
        if (window.__poBurnMode === 'decode' && window.__poWall && !reduce) { /* 2026-11-17 Intro (Decode) tab: option F1 "Decode" from the 24 burns, ported onto the real closed cube. Each face is read like a payload: a cell scrambles hex bytes, locks on its value in orange, then its panel and byte clear; the lattice follows; then the real stack opens */
          var dT0 = window.__poBurnT0, TD = dT0 ? (performance.now() - dT0) / 2400 : 0; if (TD >= 1.02) return; if (TD <= 0) { var cz0 = cubeA; cubeA = 1; stackCube(zS, zA, zP); cubeA = cz0; return; }
          var CL = window.__poCubeLook || {}, g = function (key, d) { return CL[key] == null ? d : +CL[key]; }, rgb = function (hex, a) { var c = tcol(hex || '#D24A2F') || [210, 74, 47]; return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; };
          var cl01 = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; }, eio = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
          var pad = g('pad', 3), m0 = -pad, M0 = S + pad, zb = zS - pad, zt = zA + T + g('head', 34), n = Math.max(1, Math.round(g('n', 7))), hn = Math.max(0, Math.round(g('hn', 8))), LC = CL.latC || '#D24A2F', BND = g('band', 1);
          var bH = g('bandH', 5), b0 = Math.max(zb + 2, zP - 2 - bH), b1 = Math.min(zt - 2, zP + T + 5 + bH);
          var SV = window.__poDecStyle === 'svg', SVo = window.__poDecSvg || {}; if (SV) { var th9 = SVo.th || 23; m0 = -3; M0 = S + 3; zb = zS + T - th9 - 3; zt = zb + (SVo.H || 97); n = 5; hn = 4; BND = 0; b0 = zP + T - th9 - 1; b1 = Math.min(zP + T + 10, zA + T - th9 - 0.5); } /* 2026-11-17: Decode on cube iteration 04 (see-through glass, straight dashed net, inset orange control-plane box, thick layers) */
          var hz = []; if (BND) { var sp = (zt - zb) / (hn + 1), nb = Math.max(1, Math.round((b0 - zb) / sp)), na = Math.max(1, Math.round((zt - b1) / sp)), i0; for (i0 = 1; i0 <= nb; i0++) hz.push(zb + (b0 - zb) * i0 / nb); for (i0 = 0; i0 < na; i0++) hz.push(b1 + (zt - b1) * i0 / na); } else for (var i1 = 1; i1 <= hn; i1++) hz.push(zb + (zt - zb) * i1 / (hn + 1));
          var COLS = []; for (var c0 = 0; c0 <= n; c0++) COLS.push(m0 + (M0 - m0) * c0 / n); var ROWS = [zb].concat(hz.filter(function (z) { return z > zb + 0.01 && z < zt - 0.01; })).concat([zt]);
          var FW = [function (a, b) { return [a, b, zt]; }, function (a, b) { return [M0, a, b]; }, function (a, b) { return [a, M0, b]; }], FB = [COLS, ROWS, ROWS];
          var key = window.__poDecKey = [m0, M0, zb, zt, n, ROWS.length, YAWL, SV ? 1 : 0].map(function (v) { return Math.round(v * 10); }).join(',');
          if (!window.__poDec || window.__poDec.key !== key) { var cells = [], segM = {}, dotM = {}, rr = 11, rnd = function () { rr |= 0; rr = rr + 0x6D2B79F5 | 0; var t = Math.imul(rr ^ rr >>> 15, 1 | rr); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, HX = '0123456789ABCDEF';
            [0, 1, 2].forEach(function (f) { var B = FB[f]; for (var i = 0; i < n; i++) for (var j = 0; j < B.length - 1; j++) { var a0 = COLS[i], a1 = COLS[i + 1], bb0 = B[j], bb1 = B[j + 1], w = FW[f]; var inBand = f > 0 && BND && bb0 >= b0 - 0.01 && bb1 <= b1 + 0.01; cells.push({ id: cells.length, f: f, i: i, j: j, a0: a0, a1: a1, b0: bb0, b1: bb1, band: inBand, cn: [w(a0, bb0), w(a1, bb0), w(a1, bb1), w(a0, bb1)] }); } });
            var kp = function (q) { return q.map(function (v) { return Math.round(v * 100); }).join(','); };
            cells.forEach(function (c) { [[0, 1, 'h'], [1, 2, 'v'], [2, 3, 'h'], [3, 0, 'v']].forEach(function (sd) { var A = c.cn[sd[0]], Bp = c.cn[sd[1]], ka = kp(A), kb = kp(Bp), k = ka < kb ? ka + '|' + kb : kb + '|' + ka, sg = segM[k] || (segM[k] = { a: A, b: Bp, cells: [], vert: sd[2] === 'v', band: false }); sg.cells.push(c.id); if (c.band && sg.vert) sg.band = true; }); c.cn.forEach(function (q) { var k = kp(q); (dotM[k] || (dotM[k] = { p: q, cells: [] })).cells.push(c.id); }); });
            var segs = Object.keys(segM).map(function (k) { return segM[k]; }); segs.forEach(function (sg) { var fs = {}; sg.cells.forEach(function (id) { fs[cells[id].f] = 1; }); sg.edge = sg.cells.length === 1 || Object.keys(fs).length > 1; });
            var dots = Object.keys(dotM).map(function (k) { return dotM[k]; }).filter(function (d) { var fs = {}; d.cells.forEach(function (id) { fs[cells[id].f] = 1; }); return d.cells.length === 4 && (SV || Object.keys(fs).length === 1); });
            var OFF = [0, 0.12, 0.06], SPAN = 0.55, sT = [], bytes = [];
            [0, 1, 2].forEach(function (f) { var list = cells.filter(function (c) { return c.f === f; }); list.sort(function (p2, q2) { var rp = f === 0 ? p2.j : -p2.j, rq = f === 0 ? q2.j : -q2.j; if (rp !== rq) return rp - rq; return f === 1 ? q2.i - p2.i : p2.i - q2.i; }); list.forEach(function (c, k) { sT[c.id] = OFF[f] + SPAN * k / list.length + (rnd() - 0.5) * 0.02; }); });
            cells.forEach(function (c) { var v = Math.floor(rnd() * 256); bytes[c.id] = HX[v >> 4] + HX[v & 15]; });
            window.__poDec = { key: key, cells: cells, lat: segs.filter(function (q) { return !q.edge && !q.band; }), edges: segs.filter(function (q) { return q.edge; }), dots: dots, s: sT, bytes: bytes, HX: HX }; }
          var DC = window.__poDec, cells2 = DC.cells, u = cells2.map(function (c, i) { return (TD - DC.s[i]) / 0.3; }), A = u.map(function (v) { return 1 - eio(cl01((v - 0.6) / 0.34)); }), Lw = u.map(function (v) { return 1 - cl01((v - 0.66) / 0.4); });
          var mx = function (ids, arr) { var r2 = 0; ids.forEach(function (id) { if (arr[id] > r2) r2 = arr[id]; }); return r2; };
          ctx.save(); ctx.lineJoin = 'round'; ctx.globalAlpha = 1;
          var hA = 1 - eio(cl01(TD * 1.3)); if (hA > 0) { ctx.globalAlpha = hA; ctx.strokeStyle = SV ? 'rgba(120,124,122,0.22)' : 'rgba(255,255,255,' + g('hidA', 0.14) + ')'; ctx.lineWidth = 1; line([m0, m0, zb], [M0, m0, zb]); line([m0, m0, zb], [m0, M0, zb]); line([m0, m0, zb], [m0, m0, zt]); ctx.globalAlpha = 1; }
          if (SV) { var oy1 = P(100, 100, b1)[1], oy0 = P(100, 100, b0)[1], og = ctx.createLinearGradient(0, oy1, 0, oy0); og.addColorStop(0, 'rgba(210,74,47,0.42)'); og.addColorStop(1, 'rgba(210,74,47,0.74)'); /* the inset orange box clears with the glass cell in front of it */
            cells2.forEach(function (c, i) { if (c.f === 0 || A[i] <= 0) return; var z0 = Math.max(c.b0, b0), z1 = Math.min(c.b1, b1), q0 = Math.max(c.a0, 0), q1 = Math.min(c.a1, 100); if (z1 <= z0 || q1 <= q0) return; var w3 = c.f === 1 ? function (a, z) { return [100, a, z]; } : function (a, z) { return [a, 100, z]; };
              ctx.globalAlpha = A[i]; poly([w3(q0, z0), w3(q1, z0), w3(q1, z1), w3(q0, z1)]); ctx.fillStyle = og; ctx.fill(); ctx.strokeStyle = 'rgba(210,74,47,0.95)'; ctx.lineWidth = 1.3; if (Math.abs(z1 - b1) < 0.01) line(w3(q0, z1), w3(q1, z1)); if (Math.abs(z0 - b0) < 0.01) line(w3(q0, z0), w3(q1, z0)); if (q1 === 100) line(w3(100, z0), w3(100, z1)); if (q0 === 0) line(w3(0, z0), w3(0, z1)); }); ctx.globalAlpha = 1; }
          cells2.forEach(function (c, i) { if (A[i] <= 0) return; ctx.globalAlpha = A[i]; poly(c.cn); ctx.fillStyle = SV ? 'rgba(8,9,8,' + (c.f === 0 ? 0.34 : 0.24) + ')' : 'rgba(6,6,6,' + g('wallA', 0.67) + ')'; ctx.fill(); if (c.band) { var bx0 = c.f === 1 ? Math.max(c.a0, m0 + 4) : Math.max(c.a0, m0 + 4); if (bx0 < c.a1) { var w2 = FW[c.f]; poly([w2(bx0, c.b0), w2(c.a1, c.b0), w2(c.a1, c.b1), w2(bx0, c.b1)]); ctx.fillStyle = rgb(CL.bandC, g('bandA', 0.58)); ctx.fill(); } } });
          ctx.globalAlpha = 1; cells2.forEach(function (c, i) { var v = u[i]; if (v < 0.55 || v > 0.85 || A[i] <= 0) return; ctx.fillStyle = 'rgba(210,74,47,' + (0.2 * (1 - (v - 0.55) / 0.3)).toFixed(3) + ')'; poly(c.cn); ctx.fill(); }); /* the lock flash */
          if (BND && g('bandLine', 1)) { ctx.strokeStyle = rgb(CL.bandC, 1); ctx.lineWidth = 1.1; [[1, 0], [2, 0]].forEach(function (fb) { var f = fb[0], w2 = FW[f]; cells2.forEach(function (c, i) { if (c.f !== f || !c.band || A[i] <= 0) return; ctx.globalAlpha = A[i]; var ax = Math.max(c.a0, m0 + 4); if (ax >= c.a1) return; line(w2(ax, b0), w2(c.a1, b0)); line(w2(ax, b1), w2(c.a1, b1)); if (Math.abs(c.a1 - M0) < 0.01) line(w2(c.a1, b0), w2(c.a1, b1)); }); }); ctx.globalAlpha = 1; }
          if (SV) { ctx.setLineDash([2.4, 2.4]); ctx.strokeStyle = 'rgba(210,74,47,0.92)'; ctx.lineWidth = 0.9; } else { ctx.strokeStyle = rgb(LC, g('latA', 1)); ctx.lineWidth = g('latW', 1.1); } DC.lat.forEach(function (sg) { var a = mx(sg.cells, Lw); if (a <= 0) return; ctx.globalAlpha = a; line(sg.a, sg.b); }); ctx.setLineDash([]);
          if (SV || g('dots', 1)) { ctx.fillStyle = SV ? 'rgba(210,74,47,0.95)' : rgb(LC, g('dotA', 0.88)); var dr = SV ? 2 : g('dotR', 2.2); DC.dots.forEach(function (d) { var a = mx(d.cells, Lw); if (a <= 0) return; ctx.globalAlpha = a; var q = P(d.p[0], d.p[1], d.p[2]); ctx.beginPath(); ctx.arc(q[0], q[1], dr, 0, 7); ctx.fill(); }); }
          ctx.strokeStyle = SV ? 'rgba(120,124,122,0.85)' : 'rgba(255,255,255,' + g('edgeA', 0.42) + ')'; ctx.lineWidth = SV ? 1.6 : g('edgeW', 1.2); DC.edges.forEach(function (sg) { var a = mx(sg.cells, Lw); if (a <= 0) return; ctx.globalAlpha = a; line(sg.a, sg.b); });
          ctx.globalAlpha = 1; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '500 40px "IBM Plex Mono", ui-monospace, Menlo, monospace'; /* the bytes */
          cells2.forEach(function (c, i) { var v = u[i]; if (v <= 0 || A[i] <= 0) return; var str, col; if (v < 0.55) { var step = Math.floor(Math.sqrt(v / 0.55) * 11), h = Math.imul((c.id + 1) * 374761393 + (step + 1) * 668265263 | 0, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); h = (h ^ (h >>> 16)) >>> 0; str = DC.HX[h & 15] + DC.HX[(h >>> 4) & 15]; col = 'rgba(255,255,255,' + (0.62 * Math.min(1, v / 0.12)).toFixed(3) + ')'; ctx.globalAlpha = 1; } else { str = DC.bytes[c.id]; col = '#D24A2F'; ctx.globalAlpha = A[i]; }
            var w2 = FW[c.f], am = (c.a0 + c.a1) / 2, bm = (c.b0 + c.b1) / 2, o = P.apply(null, w2(am, bm)), pa = P.apply(null, w2(am + 1, bm)), pb = c.f === 0 ? P.apply(null, w2(am, bm + 1)) : P.apply(null, w2(am, bm - 1)), ex = [pa[0] - o[0], pa[1] - o[1]], ey = [pb[0] - o[0], pb[1] - o[1]]; if (ex[0] * ey[1] - ex[1] * ey[0] < 0) ex = [-ex[0], -ex[1]];
            var gs = Math.min(c.a1 - c.a0, c.b1 - c.b0) * (c.f === 0 ? 0.36 : 0.42), k = gs / 40; ctx.save(); ctx.transform(ex[0] * k, ex[1] * k, ey[0] * k, ey[1] * k, o[0], o[1]); ctx.fillStyle = col; ctx.fillText(str, 0, 1.5); ctx.restore(); });
          ctx.restore(); return; }
        if (!window.__poWall || reduce) return; var T0 = window.__poBurnT0, pr = T0 ? (performance.now() - T0) / 1800 : 0; if (pr >= 1.05) return;
        var m = -3, M = S + 3, zb = zS - 3, zt = zA + T + 34, TL = 0.45, ez = pr <= 0 ? 0 : pr >= 1 ? 1 : (pr < 0.5 ? 2 * pr * pr : 1 - Math.pow(-2 * pr + 2, 2) / 2), Z0 = zt + TL * (M - 50) + 4, Z1 = zb - TL * (M - 50) - 4, Zc = Z0 + (Z1 - Z0) * ez;
        var zc = function (x, y, Zv) { return (Zv == null ? Zc : Zv) - TL * ((x + y) / 2 - 50); }, cl = function (z) { return Math.max(zb, Math.min(zt, z)); };
        var Pp = function (w) { return P(w[0], w[1], w[2]); };
        if (pr <= 0) { var ca0 = cubeA; cubeA = 1; stackCube(zS, zA, zP); cubeA = ca0; return; }
        ctx.save(); ctx.beginPath(); var addPoly = function (pts) { if (pts.length < 3) return; var q = pts.map(Pp); ctx.moveTo(q[0][0], q[0][1]); for (var i = 1; i < q.length; i++) ctx.lineTo(q[i][0], q[i][1]); ctx.closePath(); };
        addPoly([[M, m, zb], [M, M, zb], [M, M, cl(zc(M, M))], [M, m, cl(zc(M, m))]]); addPoly([[m, M, zb], [M, M, zb], [M, M, cl(zc(M, M))], [m, M, cl(zc(m, M))]]);
        var c = 2 * (50 + (Zc - zt) / TL), top = []; [[m, m], [M, m], [M, M], [m, M]].forEach(function (p0, i, A) { var p1 = A[(i + 1) % 4], in0 = p0[0] + p0[1] <= c, in1 = p1[0] + p1[1] <= c; if (in0) top.push([p0[0], p0[1], zt]); if (in0 !== in1) { var t = (c - p0[0] - p0[1]) / ((p1[0] + p1[1]) - (p0[0] + p0[1])); top.push([p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t, zt]); } }); addPoly(top);
        ctx.clip(); var ca = cubeA; cubeA = 1; stackCube(zS, zA, zP); cubeA = ca; ctx.restore();
        var quad = function (Zv) { return [[m, m], [M, m], [M, M], [m, M]].map(function (p0) { return [p0[0], p0[1], cl(zc(p0[0], p0[1], Zv))]; }); };
        ctx.save(); ctx.setLineDash([]); ctx.lineJoin = 'round';
        [3, 2, 1].forEach(function (k) { var Zk = Zc + k * 7; if (Zk > Z0) return; ctx.globalAlpha = 0.12 * (4 - k); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 0.8; poly(quad(Zk)); ctx.stroke(); }); /* earlier passes */
        ctx.globalAlpha = 1; poly(quad()); ctx.fillStyle = 'rgba(210,74,47,0.07)'; ctx.fill(); /* the plane's faint tint */
        ctx.strokeStyle = 'rgba(210,74,47,0.5)'; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); line([m, m, cl(zc(m, m))], [M, m, cl(zc(M, m))]); line([m, m, cl(zc(m, m))], [m, M, cl(zc(m, M))]); ctx.setLineDash([]); /* hidden sides: dashed */
        ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.4; line([M, m, cl(zc(M, m))], [M, M, cl(zc(M, M))]); line([m, M, cl(zc(m, M))], [M, M, cl(zc(M, M))]); /* the cut on the visible walls */
        ctx.restore(); };
      var drawWall = function (zLoB, zHiB) { /* 2026-11-16 Heavy Compact intro: walls close the gaps between the layers, then burn off cell by cell from the top, with a Warm 500 burning edge (user) */
        if (!window.__poWall || reduce) return; var T0 = window.__poBurnT0, pb = T0 ? (performance.now() - T0) / 1500 : 0; if (pb >= 1.1) return;
        var zLo = zLoB + T, zHi = zHiB + T - (PL.th || T); if (zHi - zLo < 0.5) return; var NU = 14, NV = 5, BAND = 0.08;
        var hsh = function (i, j, f) { var x = Math.sin(i * 12.9898 + j * 78.233 + f * 37.719) * 43758.5453; return x - Math.floor(x); };
        [function (u, v) { return [S, u * S, zLo + v * (zHi - zLo)]; }, function (u, v) { return [u * S, S, zLo + v * (zHi - zLo)]; }].forEach(function (W, f) {
          ctx.save(); ctx.setLineDash([]); ctx.lineJoin = 'round';
          for (var i = 0; i < NU; i++) for (var j = 0; j < NV; j++) { var thr = 0.55 * (1 - (j + 0.5) / NV) + 0.45 * hsh(i, j, f + zLoB * 0.01); if (thr < pb) continue;
            var q = [W(i / NU, j / NV), W((i + 1) / NU, j / NV), W((i + 1) / NU, (j + 1) / NV), W(i / NU, (j + 1) / NV)]; poly(q);
            var hot = pb > 0 && thr - pb < BAND; ctx.globalAlpha = 1; ctx.fillStyle = hot ? 'rgba(210,74,47,' + (0.85 * (1 - (thr - pb) / BAND)).toFixed(3) + ')' : '#0F100F'; ctx.fill();
            ctx.strokeStyle = hot ? '#D24A2F' : 'rgba(255,255,255,0.07)'; ctx.lineWidth = hot ? 1 : 0.6; ctx.stroke(); }
          if (pb <= 0) { ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1; poly([W(0, 0), W(1, 0), W(1, 1), W(0, 1)]); ctx.stroke(); }
          ctx.restore(); }); };
      var litP = function (id) { return LN && LN.ids && LN.ids.indexOf(id) > -1 ? 1 : 0; };
      var slabHot = function (id, zIn) { var zt = zIn + T, z = zt - (PL.th || T), q = [P(0, 0, zt), P(S, 0, zt), P(S, 0, z), P(S, S, z), P(0, S, z), P(0, S, zt)]; (window.__poSlabPoly = window.__poSlabPoly || {})[id] = { c: ctx.canvas, pts: q.map(function (v) { return [v[0], v[1]]; }) }; if (window.__poLblHot !== id || (id === 'agents' && AKS.indexOf(hoverItem) > -1)) return; /* an agent under the pointer takes over: no layer outline */
        ctx.save(); ctx.globalAlpha = 1; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.3; ctx.setLineDash([]); ctx.lineJoin = 'round';
        line([0, 0, zt], [S, 0, zt]); line([S, 0, zt], [S, S, zt]); line([S, S, zt], [0, S, zt]); line([0, S, zt], [0, 0, zt]); line([S, 0, z], [S, S, z]); line([S, S, z], [0, S, z]); line([S, 0, z], [S, 0, zt]); line([S, S, z], [S, S, zt]); line([0, S, z], [0, S, zt]); ctx.restore(); }; /* 2026-11-16: a hovered layer's slab edges turn Warm 500 (Heavy Compact preview); also records each slab's outline for hit-testing */ /* 2026-11-16: the wired cubes stay light from the moment of the pick, the rest go dark at once (no light-dark-light flicker, user) */ /* 2026-11-16: a cube the picked agent's wiring serves lights up when its line arrives (user) */
      var lanePass = function (band) { if (!LN) return; var TRL = document.documentElement.classList.contains('po-trace'), LT = TRL ? 0.7 : 0.0001, GAP = TRL ? 0.8 : 0, /* 2026-11-16: the orange wiring appears at once on a pick, no draw-in (user); the Burst runs right after */ /* links now chain cube to cube, so each starts as the last one lands */ OFF = TRL ? 1.0 : 0, tb = LN.tb, /* Trace tab: slower, one part at a time, after a 1s lead-in */ eoc = function (u) { u = Math.min(1, Math.max(0, u)); return 1 - Math.pow(1 - u, 3); };
        var atW = function (ln, d) { d = Math.max(0, Math.min(ln.tot, d)); for (var q = 1; q < ln.L.length; q++) { if (d <= ln.cum[q]) { var f = (d - ln.cum[q - 1]) / ((ln.cum[q] - ln.cum[q - 1]) || 1), a = ln.L[q - 1], b = ln.L[q]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; } } return ln.L[ln.L.length - 1]; };
        var sub = function (ln, d0, d1) { var out = [atW(ln, d0)]; for (var q = 1; q < ln.L.length; q++) if (ln.cum[q] > d0 && ln.cum[q] < d1) out.push(ln.L[q]); out.push(atW(ln, d1)); /* split vertical runs at the plane top so each part lands in its own pass */
          var res = [out[0]]; for (var r = 1; r < out.length; r++) { var a = out[r - 1], b = out[r]; if ((a[2] - LN.zc) * (b[2] - LN.zc) < 0) { var f = (LN.zc - a[2]) / (b[2] - a[2]); res.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, LN.zc]); } res.push(b); } return res; };
        var inBand = function (a, b) { var zm = (a[2] + b[2]) / 2; return band === 0 ? zm < LN.zc : zm >= LN.zc; };
        var RD = [YS * ZH, YC * ZH, DEP], hid = function (w) { var O = LN.occ || []; for (var i = 0; i < O.length; i++) { var B = O[i], lo = [B[0] + 0.05, B[2] + 0.05, B[4] + 0.05], hi = [B[1] - 0.05, B[3] - 0.05, B[5] - 0.05], t0 = 0.02, t1 = 1e9, ok = true;
            for (var ax = 0; ax < 3 && ok; ax++) { if (Math.abs(RD[ax]) < 1e-9) { if (w[ax] < lo[ax] || w[ax] > hi[ax]) ok = false; } else { var ta = (lo[ax] - w[ax]) / RD[ax], tz = (hi[ax] - w[ax]) / RD[ax]; if (ta > tz) { var tq = ta; ta = tz; tz = tq; } t0 = Math.max(t0, ta); t1 = Math.min(t1, tz); if (t0 > t1) ok = false; } }
            if (ok) return true; } return false; }; /* 2026-11-16: a point is hidden when a cube sits between it and the camera, so wiring behind a cube never shows through it */
        var stroke = function (pts) { ctx.beginPath(); for (var r = 1; r < pts.length; r++) { var a = pts[r - 1], b = pts[r]; if (!inBand(a, b)) continue; var len = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]) + Math.abs(b[2] - a[2]), n = Math.max(1, Math.ceil(len / 0.6)), on = false;
            for (var q = 0; q < n; q++) { var f0 = q / n, f1 = (q + 1) / n, fm = (f0 + f1) / 2, wm = [a[0] + (b[0] - a[0]) * fm, a[1] + (b[1] - a[1]) * fm, a[2] + (b[2] - a[2]) * fm]; if (hid(wm)) { on = false; continue; }
              var A = P(a[0] + (b[0] - a[0]) * f0, a[1] + (b[1] - a[1]) * f0, a[2] + (b[2] - a[2]) * f0), B = P(a[0] + (b[0] - a[0]) * f1, a[1] + (b[1] - a[1]) * f1, a[2] + (b[2] - a[2]) * f1); if (!on) { ctx.moveTo(A[0], A[1]); on = true; } ctx.lineTo(B[0], B[1]); } } ctx.stroke(); };
        var dot = function (w, r, col, a) { var bandOf = w[2] < LN.zc ? 0 : 1; if (bandOf !== band || hid(w)) return; var q = P(w[0], w[1], w[2]); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill(); };
        var sty = LSTYLE;
        ctx.save(); ctx.setLineDash([]); ctx.lineJoin = 'miter';
        LN.lanes.forEach(function (ln, li) { var t0l = OFF + li * GAP, kk = reduce ? 1 : eoc((tb - t0l) / LT); if (kk <= 0) return; var built = kk * ln.tot, live = !reduce && kk >= 1, tt = tb - (t0l + LT);
          /* the link (all styles build in the same way) */
          if (sty === 'beam') { ctx.globalAlpha = 0.16; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 6; ctx.lineCap = 'butt'; stroke(sub(ln, 0, built)); ctx.globalAlpha = 1; ctx.lineWidth = 1.5; stroke(sub(ln, 0, built)); }
          else { ctx.globalAlpha = sty === 'packets' ? 0.5 : sty === 'sweep' ? 0.6 : 0.9; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = sty === 'packets' ? 1.4 : 2; ctx.lineCap = 'butt'; stroke(sub(ln, 0, built)); }
          if (kk >= 0.999) { var e3 = ln.L[ln.L.length - 1]; dot(e3, 2.6, '#D24A2F', 1); ctx.globalAlpha = 1; } /* 2026-11-16: where a link meets a cube's surface it ends in a small Warm 500 dot (user), no pad */
          if (!live) return;
          ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          if (sty === 'burst') { /* 2026-11-16: Burst: a fast white run races the chain out, link after link, then the control plane sends one back up the same links to the picked agent; then quiet (user) */
            var DB = 0.32, NL = LN.lanes.length, NB = LN.ids ? LN.ids.filter(function (q) { return BLOCK_IDS.indexOf(q) > -1; }).length : NL, T0B = OFF + (NL - 1) * GAP + LT + 0.15, cyc = tb - T0B; /* 2026-11-16: one run per pick, right after the wiring has drawn in (user: only when an agent is pressed) */
            var run = function (a, b, hd) { ctx.globalAlpha = 0.25; ctx.strokeStyle = '#FFF4EB'; ctx.lineWidth = 5.5; stroke(sub(ln, a, b)); ctx.globalAlpha = 1; ctx.lineWidth = 2.4; stroke(sub(ln, hd > a + 0.01 ? Math.max(a, hd - ln.tot * 0.18) : a, hd > a + 0.01 ? hd : Math.min(b, a + ln.tot * 0.18))); dot(atW(ln, hd), 2.4, '#FFFFFF', 1); };
            var cF = cyc - li * DB; if (cF >= 0 && cF <= DB) { var eF = 1 - Math.pow(1 - cF / DB, 2.2), hF = eF * ln.tot; run(Math.max(0, hF - ln.tot * 0.35), hF, hF); }
            if (li === 0) { var cR = cyc - (DB + 0.08); if (cR >= 0 && cR <= DB) { /* 2026-11-16: the answer goes straight back up the first link as soon as the run lands (user: the long way back was too long) */ var eR = 1 - Math.pow(1 - cR / DB, 2.2), hR = (1 - eR) * ln.tot; run(hR, Math.min(ln.tot, hR + ln.tot * 0.35), hR); } } }
          else if (sty === 'signal') { /* Helix: one short white streak per link, a sin-shaped fade, some running back */
            var Pd = 1.4 + ((li * 7) % 6) * 0.22, ph = ((li * 0.617) % 1) * Pd, D = 0.85, c = ((tt + ph) % Pd); if (c <= D) { var u = c / D, dir = li % 3 === 0 ? -1 : 1, u0 = dir > 0 ? u : 1 - u, u1 = Math.max(0, Math.min(1, u0 - dir * 0.12)), al = Math.pow(Math.sin(Math.PI * u), 0.6);
              ctx.globalAlpha = 0.95 * al; ctx.strokeStyle = '#FFF4EB'; ctx.lineWidth = 2.4; stroke(sub(ln, Math.min(u0, u1) * ln.tot, Math.max(u0, u1) * ln.tot)); dot(atW(ln, u0 * ln.tot), 1.8, '#FFFFFF', al); } }
          else if (sty === 'packets') { /* a steady train of small white packets with short fading tails, always moving down */
            var gap2 = 16, spd = 26; for (var d = ((tt * spd) % gap2); d < ln.tot; d += gap2) { for (var tl = 0; tl < 4; tl++) { var dd = d - tl * 1.6; if (dd < 0) continue; var w = atW(ln, dd), fa = Math.min(1, d / 6, (ln.tot - d) / 6); dot(w, tl ? 1.3 - tl * 0.25 : 1.9, '#FFF4EB', Math.max(0, fa) * (tl ? 0.5 - tl * 0.12 : 1)); } } }
          else if (sty === 'sweep') { /* a long soft white band washes down each link in turn, like a cascade */
            var Pw = 2.4, cw = ((tt - li * 0.25) % Pw + Pw) % Pw / Pw, len = 0.35, h0 = cw * (1 + len) - len, a0 = Math.max(0, h0) * ln.tot, a1 = Math.min(1, h0 + len) * ln.tot;
            if (a1 > a0) { var mid = (a0 + a1) / 2; ctx.globalAlpha = 0.14; ctx.strokeStyle = '#FFF4EB'; ctx.lineWidth = 6; stroke(sub(ln, a0, a1)); ctx.globalAlpha = 0.5; ctx.lineWidth = 2.2; stroke(sub(ln, a0, a1)); ctx.globalAlpha = 0.95; ctx.lineWidth = 2.2; stroke(sub(ln, mid - (a1 - a0) * 0.18, Math.min(a1, mid + (a1 - a0) * 0.18))); } }
          else if (sty === 'beam') { /* two white comets per link with fading tails */
            for (var cm = 0; cm < 2; cm++) { var Pb = 1.9 + li * 0.13, ub = (((tt / Pb) + cm * 0.5 + li * 0.21) % 1), hd = ub * ln.tot, tail = ln.tot * 0.1; for (var sgi = 0; sgi < 4; sgi++) { var s0 = Math.max(0, hd - tail * (sgi + 1) / 4), s1 = Math.max(0, hd - tail * sgi / 4); if (s1 <= s0) continue; ctx.globalAlpha = (1 - sgi / 4) * 0.9; ctx.strokeStyle = '#FFF4EB'; ctx.lineWidth = 2.2 - sgi * 0.3; stroke(sub(ln, s0, s1)); } dot(atW(ln, hd), 2, '#FFFFFF', 1); } }
          ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; });
        ctx.restore(); };
      if (opts.heroAgents) heroAgentsBG(zP); /* behind everything */
      var gw = BLOCKS[0], gwTop = function (i) { return [gw[0] + gw[2] / 2, gw[1] + 10 + i * 15, zP + T + gw[4]]; };
      var eng = BLOCKS.slice(2), sysTop = function (s) { return [s[0] + s[2] / 2, s[1] + s[3] / 2, zS + T + (TOOL_CASES ? s[4] * PL.hs : SYSS.h)]; };
      var laneA = function (x, y) { if (ONLY || SOLO() || SOLO_STK) return 0; if (ALL) return 0.9; return (Math.max(cur['on_' + x], cur['on_' + y]) * 0.85 + 0.1) * (1 - sv) + 0.9 * sv; };
      var laneP = function (a, b) { return sol ? (inSol(a) && inSol(b) ? Math.min(slOf(a), slOf(b)) : 0.25 * (1 - sv)) + (1 - sv) * 0.75 : 1; }; /* solution view: a lane shows when both its ends are lit */

      var ZT = { agents: zA, plane: zP, systems: zS }, zFoc = ZT[focus] + T; if (ALL) IDS.forEach(function (id) { if (!ONLY || id === ONLY) layerTag(ZT[id] + T, true, id); }); else if (!STK && !PROPL()) layerTag(zFoc, true); /* zoom version: no title, so no stem */
      if (TOOL_CASES) {
        var toolCase = function (s, i, on) { var hv = hoverItem === SYS_IDS[i] || slOf(SYS_IDS[i]) > 0.5, cb = [s[0], s[1], s[2], s[3], s[4] * PL.hs, s[5]]; ctx.save(); ctx.globalAlpha *= dimOf(SYS_IDS[i]);
          if (!GREYCUBE) caseBlock(cb, zS + T, hv, on, function () {});
          if (act('systems')) items.push({ id: SYS_IDS[i], poly: boxPoly(cb[0], cb[1], cb[2], cb[3], zS + T, cb[4]) });
          tag(s[5], cb[0] + cb[2] / 2, cb[1] + cb[3] / 2, zS + T + cb[4], Math.max(popOf('systems', i), slOf(SYS_IDS[i])), 12, hv); ctx.restore(); };
        greyLayer(function () { layer('systems', function (on) { /* the tools' slab, in the slab grey */
          ctx.save(); ctx.globalAlpha *= SLABA * (OVSEL ? 0.8 : 1); plate('systems', zS, on); ctx.restore(); }); }); slabHot('systems', zS); /* slabs a little see-through while an agent's data path shows (2026-11-12) */
        warmLayer(function () { layer('systems', function (on) { /* 2026-11-04: the tool cases in the same unlit grey as the control plane's cubes (they used to take the slab's brightness) */
          if (GREYCUBE && !window.__poNoCubes) greyBoxes(SYS.map(function (s2, i) { return { b: [s2[0], s2[1], s2[2], s2[3], s2[4] * PL.hs], hv: hoverItem === SYS_IDS[i], lit: litP(SYS_IDS[i]) }; }), zS + T);
          if (!window.__poNoCubes) SYS.forEach(function (s, i) { if (!(sol && inSol(SYS_IDS[i]) && slOf(SYS_IDS[i]) > 0.01)) toolCase(s, i, on); }); }); }, 0, false); /* and the tools' cases */
        SYS.forEach(function (s, i) { var l = slOf(SYS_IDS[i]); if (sol && inSol(SYS_IDS[i]) && l > 0.01) warmLayer(function () { layer('systems', function (on) { toolCase(s, i, on); }); }, l, true); }); /* a tool the picked solution uses warms to orange */
      }
      else layer('systems', function (on) {
        plate('systems', zS, on);
        SYS.forEach(function (s, i) { var hv = hoverItem === SYS_IDS[i] || slOf(SYS_IDS[i]) > 0.5; ctx.save(); ctx.globalAlpha *= dimOf(SYS_IDS[i]); var sh = SYSS.h, tn = SYSS.tint, fl = SYSS.fill, se = mix(mix('#2A2C2A', '#EDEDEA', SYSS.edge * (0.6 + 0.4 * on)), '#D24A2F', tn);
          box(s[0], s[1], s[2], s[3], zS + T, sh, hexA(mix(hv ? '#161716' : '#0A0A0A', '#5A2219', tn), fl), hexA(mix('#070707', '#45180F', tn), fl), hexA(mix('#050505', '#36130C', tn), fl), hv ? '#D24A2F' : se); if (act('systems')) items.push({ id: SYS_IDS[i], poly: boxPoly(s[0], s[1], s[2], s[3], zS + T, sh) }); var pp = popOf('systems', i); flat(pp, function () { onTop(s[5], s[0] + 2, s[1] + s[3] / 2, zS + T + sh, 3.3, mix('#6E6B66', WHITE, on)); }); /* small enough that SIEM & SOAR fits its block */ tag(s[5], s[0] + s[2] / 2, s[1] + s[3] / 2, zS + T + sh, Math.max(pp, slOf(SYS_IDS[i])), 12, hv); ctx.restore(); });
      });
      hits.push({ id: 'systems', poly: hull(zS, 22) });
      ctx.save(); ctx.globalAlpha = laneA('plane', 'systems') * F3;
      eng.forEach(function (e, i) { var a = [e[0] + e[2] / 2, e[1] + e[3] / 2, zP], b = sysTop(SYS[i]), lp = laneP(BLOCK_IDS[i + 2], SYS_IDS[i]); if (lp < 0.02) return; ctx.save(); ctx.globalAlpha *= lp; lane(a, b);
        if (!reduce && !STILL) { streak(a, b, i * 0.7, 2.4, SIG, SIGH, 0.95); streak(b, a, 1.2 + i * 0.5, 2.9, '#8E8B86', '#C9C6C0', 0.7); } ctx.restore(); });
      ctx.restore();

      lanePass(0); /* data below the plane top: drawn before the plane slab, which covers what passes through it */
      greyLayer(function () { layer('plane', function (on) { ctx.globalAlpha *= SLABA * (OVSEL ? 0.8 : 1); plate('plane', zP, on); }); }); slabHot('plane', zP);
      if (hxv > 0.01) layer('plane', function () { /* Helix: wiring on the slab around the cubes' outsides, straight runs with hard right-angle turns, the Helix cage's orange and weight; signals travel along it */
        var zw = zP + T + 0.3, W8 = [[4, 95], [4, 5], [96, 5], [96, 40], [32, 40], [32, 95], [54, 95], [54, 48], [74, 48], [74, 95], [96, 95]], seg = [], tot = 0;
        for (var q = 1; q < W8.length; q++) { var l = Math.abs(W8[q][0] - W8[q - 1][0]) + Math.abs(W8[q][1] - W8[q - 1][1]); seg.push(l); tot += l; }
        var at = function (d) { d = ((d % tot) + tot) % tot; for (var q = 1; q < W8.length; q++) { if (d <= seg[q - 1]) { var f = d / seg[q - 1]; return [W8[q - 1][0] + (W8[q][0] - W8[q - 1][0]) * f, W8[q - 1][1] + (W8[q][1] - W8[q - 1][1]) * f]; } d -= seg[q - 1]; } return W8[W8.length - 1]; };
        ctx.save(); ctx.globalAlpha *= hxv; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 2; ctx.lineJoin = 'miter'; ctx.beginPath();
        W8.forEach(function (w, q) { var r = P(w[0], w[1], zw); if (q) ctx.lineTo(r[0], r[1]); else ctx.moveTo(r[0], r[1]); }); ctx.stroke(); ctx.restore();
        if (!reduce && !STILL) { var tt = performance.now() / 1000; for (var n = 0; n < 6; n++) { var head = tt * 70 + n * tot / 6; ctx.save(); ctx.globalAlpha *= hxv; ctx.strokeStyle = SIG; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath();
          for (var k = 0; k <= 10; k++) { var pt = at(head - k * 1.4), r2 = P(pt[0], pt[1], zw); if (k) ctx.lineTo(r2[0], r2[1]); else ctx.moveTo(r2[0], r2[1]); } ctx.stroke(); var hp = at(head), hr = P(hp[0], hp[1], zw); ctx.fillStyle = SIGH; ctx.beginPath(); ctx.arc(hr[0], hr[1], 2.8, 0, 7); ctx.fill(); ctx.restore(); } }
      });
      var drawBlock = function (b0, i, on) { var b = [b0[0], b0[1], b0[2], b0[3], b0[4] * PL.hs, b0[5]];
          var hv = hoverItem === BLOCK_IDS[i] || slOf(BLOCK_IDS[i]) > 0.5; ctx.save(); ctx.globalAlpha *= dimOf(BLOCK_IDS[i]);
          if (!GREYCUBE) tuned(function () { if (LESS()) { solidBlock(b, zP + T, hv); if (TUNE().lat) latBlock(b, zP + T); return; } caseBlock(b, zP + T, hv, on, function (x, y, w, d, z0, h) { SCENE[BLOCK_IDS[i]](x, y, w, d, z0, h); }); if (TUNE().lat) latBlock(b, zP + T); }); /* a solid case with its pocket inside */
          if (act('plane')) items.push({ id: BLOCK_IDS[i], poly: boxPoly(b[0], b[1], b[2], b[3], zP + T, b[4]) });
          if (PROD_SET && pfv > 0.01 && PROD_SET.indexOf(BLOCK_IDS[i]) > -1) { var hull = boxPoly(b[0], b[1], b[2], b[3], zP + T, b[4]); if (hull && hull.length > 2) { ctx.save(); ctx.globalAlpha *= pfv; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.4; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(hull[0][0], hull[0][1]); for (var hi = 1; hi < hull.length; hi++) ctx.lineTo(hull[hi][0], hull[hi][1]); ctx.closePath(); ctx.stroke(); ctx.restore(); } } /* 2026-11-25 (user): a picked product's blocks get an orange outer stroke (silhouette only) */
          var lz = zP + T + b[4];
          var pp = popOf('plane', i);
          flat(pp, function () { if (i === 0) onTop('Gateway', b[0] + 3, b[1] + b[3] - 5, lz, 4.4, WHITE); else if (i === 1) onTop('Governance', b[0] + 3, b[1] + b[3] / 2, lz, 4.4, WHITE); else onTop(b[5], b[0] + 2, b[1] + b[3] / 2, lz, 3.8, WHITE); });
          tag(b[5], b[0] + b[2] / 2, b[1] + b[3] / 2, lz, Math.max(pp, slOf(BLOCK_IDS[i]), PROD_SET && PROD !== 'helix-all' && PROD_SET.indexOf(BLOCK_IDS[i]) > -1 ? pfv : 0 /* platform-v3: Helix lights every cube outline with no part tags */, ((window.__poTagShow && document.documentElement.classList.contains('po-v2x') && window.__poTagShow.indexOf(BLOCK_IDS[i]) > -1) || (opts.tagShow && opts.tagShow.indexOf(BLOCK_IDS[i]) > -1)) ? 1 : 0), [11, 22, 8, 25, 8][i], hv && !PROPL(), 'side'); /* 2026-11-16: no name tags on the active cubes (user) */ /* lit products no longer turn their tags orange (2026-11-09: too much) */ ctx.restore(); // engine tags alternate heights so the full names don't overlap
      };
      var sameW = BLOCK_IDS.every(function (id) { return Math.abs(BWARM[id] - BWARM[BLOCK_IDS[0]]) < 0.002 && BRISE[id] === BRISE[BLOCK_IDS[0]]; });
      var planeAll = function () { layer('plane', function (on) { var ord = BLOCKS.map(function (b0, i) { return i; });
        if (LESS()) ord.sort(function (a, c) { var A = BLOCKS[a], C = BLOCKS[c], da = (A[0] + A[2] / 2 - S / 2) * YS + (A[1] + A[3] / 2 - S / 2) * YC, dc = (C[0] + C[2] / 2 - S / 2) * YS + (C[1] + C[3] / 2 - S / 2) * YC; return da - dc; }); /* solid blocks: far ones first */
        if (GREYCUBE && !window.__poNoCubes) greyBoxes(BLOCKS.map(function (b0, i) { return { b: [b0[0], b0[1], b0[2], b0[3], b0[4] * PL.hs], hv: hoverItem === BLOCK_IDS[i] || !!(TAGHOT && TAGHOT.indexOf(BLOCK_IDS[i]) > -1), lit: litP(BLOCK_IDS[i]) }; }), zP + T); /* a cube is highlighted when hovered or when its product is lit */
        if (hxw > 0.01) helixBridges(zP + T);
        if (!window.__poNoCubes) ord.forEach(function (i) { drawBlock(BLOCKS[i], i, on); }); }); }; /* 2026-11-16: __poNoCubes hides the control plane's cubes (Heavy Compact) */
      if (INTRO && INTRO.k === 'warm') { var wt = (window.__poIntroT != null ? +window.__poIntroT : performance.now() - INTRO.t0) / INTRO.dur; /* the whole plane warms slowly from grey to its orange, all at once */
        if (wt >= 1) { planeAll(); INTRO = null; } else warmLayer(planeAll, Math.min(0.998, wt <= 0 ? 0 : 1 - Math.pow(1 - wt, 2.2)), false); }
      else if (INTRO && INTRO.k === 'build') { var bt = window.__poIntroT != null ? +window.__poIntroT : performance.now() - INTRO.t0, z0b = zP + T; /* __poIntroT: freeze a frame for review */
        var cl = function (u) { return Math.max(0, Math.min(1, u)); }, clock2 = function (u) { u = cl(u); var c1 = 1.5, c3 = c1 + 1; return u >= 1 ? 1 : 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); }; /* fast move, hard stop, a small settle */
        var notches = function (u, n) { if (u <= 0) return 0; if (u >= 1) return 1; var k = Math.floor(u * n), f = u * n - k; return (k + clock2(f / 0.5)) / n; };
        var path4 = function (pts) { ctx.beginPath(); pts.forEach(function (q, k) { var r = P(q[0], q[1], q[2]); if (k) ctx.lineTo(r[0], r[1]); else ctx.moveTo(r[0], r[1]); }); ctx.closePath(); };
        if (bt >= INTRO.dur) { planeAll(); INTRO = null; }
        else {
          /* gears set into the slab's two near faces turn while the city builds, then slow to a stop */
          var gearSpin = 7 * (1 - Math.pow(1 - cl(bt / INTRO.dur), 2)), gAl = bt > INTRO.dur - 220 ? (INTRO.dur - bt) / 220 : Math.min(1, bt / 200);
          [[{ x: S * 0.32, y: S }, 'y', 1], [{ x: S, y: S * 0.68 }, 'x', -1]].forEach(function (G) { var gz = z0b - 6, R0 = 4.6, n = 12, face = G[1] === 'y' ? [[0, S, z0b - 12], [S, S, z0b - 12], [S, S, z0b], [0, S, z0b]] : [[S, 0, z0b - 12], [S, S, z0b - 12], [S, S, z0b], [S, 0, z0b]];
            ctx.save(); ctx.globalAlpha = F3 * 0.85 * gAl; path4(face); ctx.clip(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.1; ctx.lineJoin = 'round';
            var pt = function (a, r) { var u = Math.cos(a) * r, v = Math.sin(a) * r; return G[1] === 'y' ? [G[0].x + u, S, gz + v] : [S, G[0].y + u, gz + v]; }, rot = gearSpin * G[2], ring = [];
            for (var k = 0; k < n * 2; k++) { var a0 = rot + k * Math.PI / n, rr = k % 2 ? R0 : R0 * 1.28; ring.push(pt(a0 - 0.12, rr), pt(a0 + 0.12, rr)); }
            path4(ring); ctx.fillStyle = 'rgba(210,74,47,0.55)'; ctx.fill(); ctx.stroke(); path4([0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return pt(k * Math.PI / 4, R0 * 0.38); })); ctx.stroke(); ctx.restore(); });
          BLOCKS.forEach(function (b0, i) {
            var dl = i * 95, hb = b0[4] * PL.hs, x = b0[0], y = b0[1], X = x + b0[2], Y = y + b0[3], fp = cl((bt - dl) / 200);
            var foot = [[x, y], [X, y], [X, Y], [x, Y]], hingeAt = function (k) { return clock2((bt - dl - 170 - k * 60) / 300); }, built = cl((bt - dl - 170 - 3 * 60 - 300) / 480);
            if (fp > 0 && built <= 0) { /* 1 · the footprint draws itself on the slab, like a pen */
              var cs = foot.concat([foot[0]]).map(function (q) { return P(q[0], q[1], z0b); }), lens = [], tot = 0;
              for (var k = 1; k < cs.length; k++) { var l = Math.hypot(cs[k][0] - cs[k - 1][0], cs[k][1] - cs[k - 1][1]); lens.push(l); tot += l; }
              var left = tot * fp; ctx.save(); ctx.globalAlpha = F3; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cs[0][0], cs[0][1]);
              for (var k2 = 1; k2 < cs.length && left > 0; k2++) { var f2 = Math.min(1, left / lens[k2 - 1]); ctx.lineTo(cs[k2 - 1][0] + (cs[k2][0] - cs[k2 - 1][0]) * f2, cs[k2 - 1][1] + (cs[k2][1] - cs[k2 - 1][1]) * f2); left -= lens[k2 - 1]; }
              ctx.stroke(); ctx.restore(); }
            if (built > 0) { /* 3 · walls locked up; the machinery inside telescopes up from the floor in hard-stop notches */
              var s3 = notches(built, 4); warmLayer(function () { layer('plane', function (on) { var b = [x, y, b0[2], b0[3], hb, b0[5]]; caseBlock(b, z0b, false, on, function (xx, yy, ww, dd, zz, hh) { SCENE[BLOCK_IDS[i]](xx, yy, ww, dd, zz, hh * Math.max(0.04, s3)); }); }); }, Math.min(0.998, 0.6 + 0.4 * built), false); return; }
            /* 2 · the four walls lie flat around the footprint and hinge up into place, back walls first, like a pop-up model */
            var walls = [[[x, y], [X, y], [0, -1], 0], [[x, Y], [x, y], [-1, 0], 1], [[X, y], [X, Y], [1, 0], 2], [[X, Y], [x, Y], [0, 1], 3]];
            ctx.save(); ctx.globalAlpha = F3; ctx.lineJoin = 'round';
            walls.forEach(function (Wl) { var th2 = hingeAt(Wl[3]); if (th2 <= 0) return; var a = th2 * Math.PI / 2, ox = Wl[2][0] * hb * Math.cos(a), oy = Wl[2][1] * hb * Math.cos(a), oz = hb * Math.sin(a);
              path4([[Wl[0][0], Wl[0][1], z0b], [Wl[1][0], Wl[1][1], z0b], [Wl[1][0] + ox, Wl[1][1] + oy, z0b + oz], [Wl[0][0] + ox, Wl[0][1] + oy, z0b + oz]]);
              ctx.fillStyle = 'rgba(210,74,47,' + (WALL_A * 0.9).toFixed(3) + ')'; ctx.fill(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.1; ctx.stroke(); });
            ctx.restore();
          }); } }
      else if (INTRO) { var iu = (performance.now() - INTRO.t0) / INTRO.dur;
        if (iu >= 1) { planeAll(); INTRO = null; }
        else if (iu <= 0) warmLayer(planeAll, 0, false);
        else { var g0 = BLOCKS[0], gz = zP + T + g0[4] * PL.hs, oc = [[g0[0], g0[1]], [g0[0] + g0[2], g0[1]], [g0[0] + g0[2], g0[1] + g0[3]], [g0[0], g0[1] + g0[3]]].map(function (q) { return P(q[0], q[1], gz); }).sort(function (a, b) { return a[1] - b[1]; })[0]; /* the top corner of the top-left cube */
          var fall = INTRO.k === 'cascade-fall', sy = fall ? 0.55 : 1, Rm = Math.max(Math.hypot(oc[0], oc[1] / sy), Math.hypot(W - oc[0], oc[1] / sy), Math.hypot(oc[0], (H - oc[1]) / sy), Math.hypot(W - oc[0], (H - oc[1]) / sy)) + 40;
          var ue = iu * iu * (3 - 2 * iu) * 0.4 + iu * iu * 0.6, rr = Rm * ue, rb = 34 + 30 * iu; /* starts quick, keeps accelerating: a surge */
          var ring = function (r) { ctx.save(); ctx.translate(oc[0], oc[1]); ctx.scale(1, sy); ctx.arc(0, 0, Math.max(0, r), 0, Math.PI * 2); ctx.restore(); };
          ctx.save(); ctx.beginPath(); ctx.rect(-2, -2, W + 4, H + 4); ring(rr); ctx.clip('evenodd'); warmLayer(planeAll, 0, false); ctx.restore(); /* still grey beyond the front */
          ctx.save(); ctx.beginPath(); ring(rr - rb); ctx.clip();
          if (INTRO.k === 'cascade-surge') glowPass(planeAll, 1 + 0.8 * (1 - iu), 18 * (1 - iu)); else planeAll(); ctx.restore(); /* lit behind it */
          ctx.save(); ctx.beginPath(); ring(rr); ring(rr - rb); ctx.clip('evenodd'); warmLayer(planeAll, 0.6, true); ctx.restore(); } } /* the front: brighter, glowing */
      else if (sameW) warmLayer(planeAll, BWARM[BLOCK_IDS[0]], BRISE[BLOCK_IDS[0]]);
      else BLOCKS.forEach(function (b0, i) { warmLayer(function () { layer('plane', function (on) { drawBlock(b0, i, on); }); }, BWARM[BLOCK_IDS[i]], BRISE[BLOCK_IDS[i]]); }); /* mid-sequence: a pass per cube */
      warmLayer(function () { layer('plane', function () { var H = hero(zP + T); if (!STILL && H.at === 'hop') packet(H.p, H.flag); }); /* the packet crossing between cases */ });
      hits.push({ id: 'plane', poly: hull(zP, 20) });
      ctx.save(); ctx.globalAlpha = laneA('agents', 'plane') * F3;
      (function () { var H = hero(zP + T); if (STILL || H.at !== 'lane') return; var zn = ZONES[H.zone], a = [zn[0] + zn[2] / 2, zn[1] + zn[3], zA], b = gwTop(H.zone); packet(lerp3(a, b, H.u < 0.5 ? 4 * H.u * H.u * H.u : 1 - Math.pow(-2 * H.u + 2, 3) / 2), false); })(); /* the traced packet, on its way down */
      ZONES.forEach(function (zn, i) { var a = [zn[0] + zn[2] / 2, zn[1] + zn[3], zA], b = gwTop(Math.min(i, 4)), lp = sol ? laneP(zn[5], zn[5]) : 1; if (lp < 0.02) return; ctx.save(); ctx.globalAlpha *= lp; lane(a, b); if (!reduce && !STILL) streak(a, b, i * 0.53, 2.2 + (i % 3) * 0.3, SIG, SIGH, 0.95); ctx.restore(); }); /* agents always enter through the gateway */
      ctx.restore();

      lanePass(1); /* data on the plane and up to the agent: drawn before the agent slab */
      if (AGENT_CASES) { greyLayer(function () { layer('agents', function (on) { ctx.globalAlpha *= SLABA * (OVSEL ? 0.8 : 1 - 0.6 * HF) * (1 - 0.72 * AGF); plate('agents', zA, on); }); }, 'agents'); slabHot('agents', zA); }
      layer('agents', function (on) {
        if (!AGENT_CASES) plate('agents', zA, on); var z = zA + T, ink = mix('#6E6B66', WHITE, 0.25 + 0.75 * on);
        ZONES.forEach(function (zn, i) {
          var hv = hoverItem === zn[5] || slOf(zn[5]) > 0.5, hL = HOVA[zn[5]] || 0, Lz = hL * HLIFT, HH = null; if (OVOPEN && !SELA && zn[5] === HINT && !window.__poNoHint) { var HK = window.__poHintKey || '0-1'; HH = null; } /* 2026-11-13: hint = a static orange square (user); the Fading tail is off */ /* 2026-11-12: the click hint picked in the review bar (window.HINTS, from the click hint review) */ ctx.save(); ctx.globalAlpha *= dimOf(zn[5]) * (OVSEL ? 1 : 1 - 0.86 * HF * (1 - hL)) * (1 - 0.72 * AGF); /* 2026-11-12: no fade for a pick in the Overview (user) */ /* 2026-11-12: faded further (was 0.62) */ /* the other agents fade while one is hovered */
          if (AGENT_CASES) { /* 2026-10-21: the agent estate is just the agents, one tetrahedron per type standing on the grey slab; no cases, objects or connector blocks */
            var ts = 14.4 * (1 + 0.25 * hL) /* 2026-11-13: back to the original size (user; was 18 for a day), the selected or hovered one 25% more */, tx = zn[0] + (zn[2] - ts) / 2, ty = zn[1] + (zn[3] - ts) / 2, AGB = OVOPEN && !SELA && zn[5] === HINT && !window.__poNoHint && !reduce && !(HH && HH.noBounce) ? 3.2 * Math.abs(Math.sin(clock * Math.PI / 0.9)) : 0, KT = labD(tx, ty, z + Lz + AGB, ts, ts, 0, function () { return { u: 0, n: 0, idle: true }; }); /* 2026-11-12: the dotted breathing rings under the agents were removed (user: they don't work) */
            var fq = [[zn[0] + 2, zn[1] + 2, z], [zn[0] + zn[2] - 2, zn[1] + 2, z], [zn[0] + zn[2] - 2, zn[1] + zn[3] - 2, z], [zn[0] + 2, zn[1] + zn[3] - 2, z]];
            if (ovSel && zn[5] === SELA) { ctx.save(); poly(fq); ctx.fillStyle = '#0C0C0C'; ctx.fill(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.2; ctx.setLineDash([]); ctx.stroke(); ctx.restore(); } /* picked: a floor in the container agent's near-black, edged in solid orange (user, 2026-11-12) */
            else if (OVOPEN && !SELA && zn[5] === HINT && !window.__poNoHint && HH) { hintCall(HH.draw, zn, z, AGB); }
            else if (OVOPEN && !SELA && zn[5] === HINT && !window.__poNoHint) { ctx.save(); poly(fq); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.2; ctx.setLineDash([]); ctx.stroke(); ctx.restore(); } /* the hint: a static solid orange square around the agent (user, 2026-11-13; replaced the snake) */
            else if (hv) { ctx.save(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.2; ctx.setLineDash(document.documentElement.classList.contains('po-v2k') ? [] : [2, 3]); /* Heavy Compact: hover = a solid orange square (user) */ poly([[zn[0] + 2, zn[1] + 2, z], [zn[0] + zn[2] - 2, zn[1] + 2, z], [zn[0] + zn[2] - 2, zn[1] + zn[3] - 2, z], [zn[0] + 2, zn[1] + zn[3] - 2, z]]); ctx.stroke(); ctx.restore(); } /* hover: the section outlined */ else if (window.__poLblHot === 'agents' && AKS.indexOf(hoverItem) < 0) { ctx.save(); ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.2; ctx.setLineDash([2, 3]); poly(fq); ctx.stroke(); ctx.restore(); } /* 2026-11-16: the agent layer hovered: every agent gets a dotted orange square, they're the things to click (user) */ /* 2026-11-12: the footprints draw before the agent, so the agent stands in front of them */
            KT.lift = 0.6; KT.agentTop(zn[5]); if (HH && HH.front) hintCall(HH.front, zn, z, AGB);
            
            if (act('agents') || ovAct) items.push({ id: zn[5], poly: boxPoly(tx, ty, ts, ts, z, ts * 0.4 * 1.6 + 1 + HLIFT * hL + 4) });
            var ppa = Math.max(popOf('agents', i), slOf(zn[5])); var ITER = document.documentElement.classList.contains('po-iter') && !window.__poWall; if (!OVOPEN) tag(zn[4], zn[0] + zn[2] / 2, zn[1] + zn[3] / 2, z + 0.6 + ts * 0.4 * 1.6 + Lz, ppa * (1 - hL), zn[1] > 30 ? 3 : 8, hv); else if (ITER) tag({ shadow: 'Shadow', containers: 'Containerized', serverless: 'Serverless', saas: 'SaaS', endpoints: 'Endpoint' }[zn[5]] || zn[4], zn[0] + zn[2] / 2, zn[1] + zn[3] / 2, z + 0.6 + ts * 0.4 * 1.6 + Lz + AGB, 1 - 0.72 * AGF, 6, hv || SELA === zn[5], undefined, undefined, zn[5]); /* 2026-11-13 Iteration: each agent carries its name tag in the Overview; the picking happens in the graphic only (user) */ /* the hovered agent's window replaces its tag */
            ctx.restore(); return; }
          if (opts.agentCubes) { /* prototype: each zone is a glass cube holding one object that stands for it */
            var cw = 19, cx0 = zn[0] + (zn[2] - cw) / 2, cy0 = zn[1] + (zn[3] - cw) / 2 - 1, ccx = cx0 + cw / 2, ccy = cy0 + cw / 2, edgeC = hv ? '#D24A2F' : mix('#3A3D3A', '#8E8B86', on);
            ctx.save(); ctx.strokeStyle = edgeC; ctx.globalAlpha *= 0.45; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); /* the three hidden edges, dotted */
            line([cx0, cy0, z], [cx0 + cw, cy0, z]); line([cx0, cy0, z], [cx0, cy0 + cw, z]); line([cx0, cy0, z], [cx0, cy0, z + cw]); ctx.restore();
            var oz = z + cw * 0.28, big = 1.9;
            if (zn[5] === 'containers') glyph('wheel', ccx, ccy, oz, big, ink);
            else if (zn[5] === 'serverless') glyph('cloud', ccx, ccy, oz, big, ink);
            else if (zn[5] === 'saas') glyph('window', ccx, ccy, oz, big, ink);
            else if (zn[5] === 'endpoints') glyph('laptop', ccx, ccy, oz, big, ink);
            else { ctx.save(); ctx.setLineDash([2, 2]); tet(ccx, ccy, oz + 4, 4.2, clock * 0.25 + 0.6, ink, 0.6); ctx.restore(); } /* shadow agents: one ghosted agent */
            box(cx0, cy0, cw, cw, z, cw, hv ? 'rgba(210,74,47,0.10)' : 'rgba(142,139,134,0.07)', hv ? 'rgba(210,74,47,0.14)' : 'rgba(142,139,134,0.12)', hv ? 'rgba(210,74,47,0.18)' : 'rgba(142,139,134,0.17)', edgeC);
            if (act('agents')) items.push({ id: zn[5], poly: boxPoly(cx0, cy0, cw, cw, z, cw) });
            var ppc = popOf('agents', i); tag(zn[4], ccx, cy0, z + cw, ppc, zn[1] > 30 ? 4 : 10, hv);
            box(ccx - 2, cy0 + cw + 0.5, 4, 4, z, 2.5, '#D24A2F', '#D24A2F', '#D24A2F', '#D24A2F'); // the Alterion connector, just in front of the cube
            ctx.restore(); return;
          }
          ctx.save(); poly([[zn[0], zn[1], z], [zn[0] + zn[2], zn[1], z], [zn[0] + zn[2], zn[1] + zn[3], z], [zn[0], zn[1] + zn[3], z]]);
          if (hv) { ctx.fillStyle = 'rgba(210,74,47,0.08)'; ctx.fill(); }
          ctx.strokeStyle = hv ? '#D24A2F' : mix('#3A3D3A', '#8E8B86', on); ctx.setLineDash(hv ? [] : [2, 3]); ctx.lineWidth = hv ? 1.4 : 1; ctx.stroke(); ctx.restore();
          if (act('agents')) items.push({ id: zn[5], poly: rectPoly(zn[0], zn[1], zn[2], zn[3], z) });
          var pp = Math.max(popOf('agents', i), slOf(zn[5])); flat(pp, function () { onTop(zn[4], zn[0] + 1.5, zn[1] + 3.5, z, 3.4, ink, 500, zn[2] - 3); }); tag(zn[4], zn[0] + zn[2] / 2, zn[1], z, pp, zn[1] > 30 ? 1.5 : 12, hv); /* front-row tags sit low, in the gap between the rows, so they clear the back row's drawings */ // stands on the zone's back edge, clear of its drawings
          var cx = zn[0] + zn[2] / 2, cy = zn[1] + zn[3] / 2 + 2;
          if (zn[5] === 'containers') [-8, 0, 8].forEach(function (d) { glyph('wheel', cx + d, cy + 3, z, 1, ink); });
          else if (zn[5] === 'serverless') [-8, 0, 8].forEach(function (d) { glyph('cloud', cx + d, cy + 3, z, 1, ink); });
          else if (zn[5] === 'saas') { [-6, 6].forEach(function (d) { glyph('window', cx + d, cy, z, 1, ink); glyph('window', cx + d, cy + 9, z, 1, ink); }); }
          else if (zn[5] === 'endpoints') { glyph('laptop', cx - 6, cy + 3, z, 1, ink); glyph('monitor', cx + 6, cy + 3, z, 1, ink); }
          else for (var r = 0; r < 3; r++) for (var q = 0; q < 4; q++) tet(zn[0] + 6 + q * 5.2, zn[1] + 9 + r * 5.5, z, 1.7, clock * 0.25 + r + q, ink, 0.35); // shadow agents: a ghosted crowd
          if (zn[5] !== 'shadow' && zn[5] !== 'endpoints') for (var k = 0; k < 3; k++) tet(zn[0] + 6 + k * 7, zn[1] + 8.5 + 0.8 * Math.sin(clock * 0.4 + i + k), z, 1.9, clock * 0.3 + i + k, ink, 0.85); // agents
          box(zn[0] + zn[2] / 2 - 2, zn[1] + zn[3] - 2, 4, 4, z, 2.5, '#D24A2F', '#D24A2F', '#D24A2F', '#D24A2F'); // the Alterion connector
          ctx.restore();
        });
      });
      hits.push({ id: 'agents', poly: hull(zA, 24) });
      if (sv > 0.02 && SV_MODE === 'explode' && sol) solPath(zA, zP, zS);
      var SKS = window.__poStackSkin; if ((STK || opts.layerNames) && typeof SKS === 'function') { ctx.save(); try { SKS({ ctx: ctx, P: P, line: line, poly: poly, S: S, T: T, zS: zS, zA: zA, zP: zP, th: PL.th || T, closed: !!window.__poCubeHold }); } catch (e) { if (!window.__poSkinErr) { window.__poSkinErr = 1; console.error('stack skin', e); } } ctx.restore(); } /* 2026-11-17 Aligned variants: frame and guides over the whole open stack */
      drawCube(); TAGZ = { agents: zA, plane: zP, systems: zS }; drawTags();
      if (!DEMO_DONE && opts.agentDemo !== false && PROPL() && !sol && act('agents')) { if (!DEMO_T) DEMO_T = performance.now(); if (performance.now() - DEMO_T > 600 && !pinned) { var dIt = items.filter(function (x) { return x.id === 'shadow'; })[0]; if (dIt) { pinned = 'shadow'; hoverItem = '\u0000'; setItem(dIt); } } } else DEMO_T = 0; /* 2026-11-12: in the Overview (and Agent estate), the Shadow agents window opens by itself, showing what hovering does; it stays until an agent is hovered */
      if (sv > 0.01 && SV_MODE === 'flow' && (sol || LASTSOL)) flow2D();
      var zF = ({ agents: zA, plane: zP, systems: zS })[focus] + T, cs = [P(0, 0, zF), P(S, 0, zF), P(S, S, zF), P(0, S, zF)], back = cs.reduce(function (m, c) { return c[1] < m[1] ? c : m; });
      if (ALL) IDS.forEach(function (id) { if (!ONLY || id === ONLY) layerTag(({ agents: zA, plane: zP, systems: zS })[id] + T, false, id); }); else if (STK) { if (!SOLO_STK && !NARROW()) stackNames({ agents: zA, plane: zP, systems: zS }); } else if (!PROPL()) layerTag(zF); /* zoom version: no big orange title over the layer (2026-11-09) */ else if (!NARROW()) stackNames({ agents: zA, plane: zP, systems: zS });
      if (STK && cubeA > 0.01) stackCube(zS, zA, zP);
      [['agents', zA], ['plane', zP], ['systems', zS]].forEach(function (L2) { var c4 = [P(0, 0, L2[1]), P(S, 0, L2[1]), P(S, S, L2[1]), P(0, S, L2[1]), P(0, 0, L2[1] + T), P(S, S, L2[1] + T)]; LB[L2[0]] = [Math.min.apply(null, c4.map(function (c) { return c[0]; })), Math.min.apply(null, c4.map(function (c) { return c[1]; })), Math.max.apply(null, c4.map(function (c) { return c[0]; })), Math.max.apply(null, c4.map(function (c) { return c[1]; }))]; }); /* each layer's box on screen, for cropping */
      if (opts.onAnchors) { var an = {}, key = ''; [['agents', zA], ['plane', zP], ['systems', zS]].forEach(function (L) { var zz = L[1] + T, cs2 = [P(0, 0, zz), P(S, 0, zz), P(S, S, zz), P(0, S, zz)], lm = cs2.reduce(function (m, c) { return c[0] > m[0] ? c : m; }); /* the layer's right corner */ an[L[0]] = [Math.round(lm[0]), Math.round(lm[1])]; key += an[L[0]].join(','); });
        if (key !== draw.__anKey) { draw.__anKey = key; opts.onAnchors(an); } } /* the page pins its layer labels here (hero D) */
      root.style.setProperty('--layer-x', back[0].toFixed(1) + 'px'); root.style.setProperty('--layer-y', back[1].toFixed(1) + 'px'); // the focused layer's far corner, for a title pinned to it

    }

    /* ---- solution view helpers ---- */
    var SHORTN = { containers: 'Containerized', serverless: 'Serverless', saas: 'SaaS & third-party', shadow: 'Shadow', endpoints: 'Endpoint', gateway: 'Gateway', threat: 'Threat Engine', policy: 'Policy Engine', governance: 'Governance', eval: 'Eval Engine', siem: 'SIEM & SOAR', grc: 'GRC System', cicd: 'CI/CD Pipeline' };
    function solGroups() { var src = sol, out = [], byD = {}; if (!src) return out; Object.keys(src).forEach(function (id) { var d = src[id].toFixed(2); (byD[d] = byD[d] || []).push(id); }); Object.keys(byD).sort(function (a, b) { return a - b; }).forEach(function (d) { out.push(byD[d]); }); return out; }
    function solPath(zA, zP, zS) { /* exploded: one still orange path through the lit parts, in flow order */
      var at = function (id) { var zi = ZONES.map(function (z) { return z[5]; }).indexOf(id); if (zi > -1) { var zn = ZONES[zi]; return [zn[0] + zn[2] / 2, zn[1] + zn[3] / 2, zA + T + 4]; }
        var bi = BLOCK_IDS.indexOf(id); if (bi > -1) { var b = BLOCKS[bi]; return [b[0] + b[2] / 2, b[1] + b[3] / 2, zP + T + b[4] * PL.hs]; }
        var si = SYS_IDS.indexOf(id); if (si > -1) { var s2 = SYS[si]; return [s2[0] + s2[2] / 2, s2[1] + s2[3] / 2, zS + T + s2[4] * PL.hs]; } return null; };
      var G = solGroups(); ctx.save(); ctx.globalAlpha = Math.min(1, sv * 1.4); ctx.lineCap = 'round';
      for (var g = 0; g + 1 < G.length; g++) G[g].forEach(function (a) { G[g + 1].forEach(function (b) { var A = at(a), Bp = at(b), pr = slOf(b); if (!A || !Bp || pr < 0.02) return;
        var E = [A[0] + (Bp[0] - A[0]) * pr, A[1] + (Bp[1] - A[1]) * pr, A[2] + (Bp[2] - A[2]) * pr], p1 = P(A[0], A[1], A[2]), p2 = P(E[0], E[1], E[2]);
        ctx.strokeStyle = 'rgba(210,74,47,0.35)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); /* a soft glow under the line */
        ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); }); });
      G.forEach(function (grp) { grp.forEach(function (id) { var A = at(id), l = slOf(id); if (!A || l < 0.05) return; var q = P(A[0], A[1], A[2]); ctx.fillStyle = '#D24A2F'; ctx.globalAlpha = Math.min(1, sv * 1.4) * l; ctx.beginPath(); ctx.arc(q[0], q[1], 3.2, 0, 7); ctx.fill(); }); });
      ctx.restore();
    }
    function flow2D() { /* flow: the solution as a flat three-row diagram, the stack faded out behind it */
      var rows = [['Your agent estate', ZONES.map(function (z) { return z[5]; }), 'tri'], ['Alterion control plane', BLOCK_IDS.slice(0, 1).concat(['threat', 'policy', 'governance', 'eval']), 'box'], ['Your existing tools', SYS_IDS, 'box']];
      var pad = 28, ys = [H * 0.24, H * 0.53, H * 0.82], pos = {}, bh = 38;
      ctx.save(); ctx.globalAlpha = sv; ctx.font = '500 11px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.08em'; ctx.textBaseline = 'middle';
      rows.forEach(function (r, ri) { var n = r[1].length, cw = (W - pad * 2) / n, y = ys[ri];
        ctx.fillStyle = ri === 1 ? '#D24A2F' : '#8E8B86'; ctx.textAlign = 'left'; ctx.fillText(r[0].toUpperCase(), pad, y - 46);
        ctx.strokeStyle = 'rgba(142,139,134,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pad, y - 34.5); ctx.lineTo(W - pad, y - 34.5); ctx.stroke();
        r[1].forEach(function (id, i) { var cx = pad + cw * (i + 0.5), l = slOf(id), bw = Math.min(cw - 14, 150), edge = mix('#3A3D3A', '#D24A2F', l), ink = mix('#6E6B66', '#EDEDEA', l);
          if (r[2] === 'tri') { var s2 = 11; ctx.beginPath(); ctx.moveTo(cx, y - s2 - 6); ctx.lineTo(cx + s2, y + s2 * 0.7 - 6); ctx.lineTo(cx - s2, y + s2 * 0.7 - 6); ctx.closePath(); ctx.fillStyle = 'rgba(210,74,47,' + (0.06 + 0.3 * l).toFixed(3) + ')'; ctx.fill(); ctx.strokeStyle = edge; ctx.lineWidth = 1.4; ctx.setLineDash(id === 'shadow' ? [3, 2] : []); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.fillText(SHORTN[id].toUpperCase(), cx, y + 18); pos[id] = { x: cx, top: y - 18, bot: y + 28, y: y, l: cx - 14, r: cx + 14, row: ri, i: i }; }
          else { ctx.fillStyle = 'rgba(210,74,47,' + (0.04 + 0.22 * l).toFixed(3) + ')'; ctx.fillRect(cx - bw / 2, y - bh / 2, bw, bh); ctx.strokeStyle = edge; ctx.lineWidth = 1.2; ctx.strokeRect(Math.round(cx - bw / 2) + 0.5, Math.round(y - bh / 2) + 0.5, Math.round(bw), bh);
            ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.fillText(SHORTN[id].toUpperCase(), cx, y + 1); pos[id] = { x: cx, top: y - bh / 2, bot: y + bh / 2, y: y, l: cx - bw / 2, r: cx + bw / 2, row: ri, i: i }; } }); });
      var G = solGroups(); if (!G.length && LASTSOL) { G = LASTSOL; }
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (var g = 0; g + 1 < G.length; g++) G[g].forEach(function (a) { G[g + 1].forEach(function (b) { var A = pos[a], B2 = pos[b]; if (!A || !B2) return; var pr = slOf(b); if (pr < 0.02) return;
        ctx.globalAlpha = sv * pr; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.6; ctx.beginPath(); var end;
        if (A.row !== B2.row) { var mid = (A.bot + B2.top) / 2; ctx.moveTo(A.x, A.bot); ctx.lineTo(A.x, mid); ctx.lineTo(B2.x, mid); ctx.lineTo(B2.x, B2.top); end = [B2.x, B2.top, Math.PI / 2]; }
        else if (Math.abs(A.i - B2.i) === 1) { var dir = B2.x > A.x ? 1 : -1; ctx.moveTo(dir > 0 ? A.r : A.l, A.y); ctx.lineTo(dir > 0 ? B2.l : B2.r, B2.y); end = [dir > 0 ? B2.l : B2.r, B2.y, dir > 0 ? 0 : Math.PI]; }
        else { var lo = A.bot + 14; ctx.moveTo(A.x, A.bot); ctx.lineTo(A.x, lo); ctx.lineTo(B2.x, lo); ctx.lineTo(B2.x, B2.bot); end = [B2.x, B2.bot, -Math.PI / 2]; } /* not neighbours: route under the row */
        ctx.stroke(); var t = end[2]; ctx.beginPath(); ctx.moveTo(end[0] - 6 * Math.cos(t - 0.45), end[1] - 6 * Math.sin(t - 0.45)); ctx.lineTo(end[0], end[1]); ctx.lineTo(end[0] - 6 * Math.cos(t + 0.45), end[1] - 6 * Math.sin(t + 0.45)); ctx.stroke(); }); });
      ctx.restore();
    }
    function targets() { IDS.forEach(function (id) { tgt['on_' + id] = id === focus ? 1 : 0; tgt['hov_' + id] = hover === id && id !== focus ? 1 : 0; }); tgt.fz = Z[focus]; }
    targets();
    var visible = true, last = performance.now();
    function focusEase(snap) { var now = performance.now(), dt = snap ? 10 : Math.min(0.1, Math.max(0, (now - (STSH_T || now)) / 1000)); STSH_T = now; /* real time: the still mode freezes the clock */ if (OVHOLD && !STK) { ov += (1 - ov) * (reduce ? 1 : Math.min(1, dt * 3)); if (ov > 0.999) ov = 1; } /* back out to the whole stack */
      if (OVHOLD && !STK && PROPL() && !NARROW() && ov > 0.95 && LB.agents) { var cbT = window.__poWall && !window.__poFrameOff && !reduce ? (38 + (+window.__poCubeDrop || 0)) * F.k * ZH : 0; if (window.__poCubeSnap) { CBO = cbT; window.__poCubeSnap = 0; } else CBO += (cbT - CBO) * Math.min(1, dt * (window.__poFrameOff ? 3.5 : 4)); /* __poFrameOff: the intro lets go of the closed-cube framing as the slide starts, so the stack settles in one move instead of rising again afterwards */ /* 2026-11-17: an intro start snaps the framing, so the closed cube never shows with its top cut off */ ZSH += (36 + CBO - 4 * AGLIFT * F.k * ZH - LB.agents[1]); } /* 2026-11-16: during the intro the framing drops by the cube's extra height so its top isn't cut off, then eases back */ /* 2026-11-16: the pin leaves room for the top layer's hover lift, so it visibly floats */ /* applied in one step: the framing is fixed, so it never drifts */ /* the open stack's top sits just under the frame's top edge, level with the copy */
      if (OVHOLD && !STK && OPN < 1) { if (reduce || opts.noOpen) { OPN = 1; OPS = 1; } /* opts.noOpen: start open, no opening animation (phone layout) */ else { var rb0 = root.getBoundingClientRect(); if (!OPN_T0 && !window.__poCubeHold && rb0.top < window.innerHeight * 0.8 && rb0.bottom > 0 && !(opts.drawIn && DI.t0 == null)) OPN_T0 = opts.drawIn ? Math.max(now + ST_HOLD, DI.t0 + DI_MS + 350) : now + ST_HOLD; /* 2026-11-10: the packed stack draws in fully, holds a beat, then opens */ if (OPN_T0) { OPS = stBez((now - OPN_T0) / ST_DUR); OPN = stBez((now - OPN_T0 - ST_STAG) / ST_DUR); } } } /* opens once it is in view */ hxw += ((HXW ? 1 : 0) - hxw) * (reduce ? 1 : Math.min(1, dt * 6)); if (Math.abs((HXW ? 1 : 0) - hxw) < 0.01) hxw = HXW ? 1 : 0; var on = STK && PROPL(), fi = IDS.indexOf(focus), tgt = 0; /* proposed: the open layer slides to the middle of the frame; the layers above it fade back */
        if (on && focus !== 'agents' && LB[focus]) tgt = STSH + (H * (focus === 'plane' ? 0.4 : 0.5) - (LB[focus][1] + LB[focus][3]) / 2); /* the control plane sits a little above the middle */
        else if (on && TAGR.length) tgt = STSH + (18 - Math.min.apply(null, TAGR.map(function (r) { return r.y; }))); /* agent estate: the top tag sits just under the frame's top edge, level with the copy */
        tgt = Math.max(-H, Math.min(H, tgt)); STSH += (tgt - STSH) * (reduce ? 1 : Math.min(1, dt * 4)); if (Math.abs(tgt - STSH) < 0.3) STSH = tgt;
        IDS.forEach(function (id) { var t2 = on && IDS.indexOf(id) < fi ? 1 : 0; ABV[id] += (t2 - ABV[id]) * (reduce ? 1 : Math.min(1, dt * 5)); }); }
    function loop(now) {
      var dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (opts.drawIn && !reduce) { [ctx, typeof offFX !== 'undefined' ? offFX : null, typeof offX !== 'undefined' ? offX : null].forEach(diWrap);
        if (DI.t0 == null) { var dr = canvas.getBoundingClientRect(), dvh = window.innerHeight, dvis = Math.min(dr.bottom, dvh) - Math.max(dr.top, 0); if (dr.height > 0 && dvis >= Math.min(dr.height, dvh) * 0.4) DI.t0 = now; } var de = DI.t0 == null ? 0 : now - DI.t0; DI.on = de < DI_MS + 400; DI.lt0 = DI.lt = de; DI.n = 0; DI.all = Math.max(0, Math.min(1, (de - 2250) / 300)); /* tags and names: right after the last edges land */ }
      focusEase();
      pfv += ((PROD_SET ? 1 : 0) - pfv) * Math.min(1, dt * 5); hxv += ((PROD === 'helix' ? 1 : 0) - hxv) * Math.min(1, dt * 4); if (reduce) { pfv = PROD_SET ? 1 : 0; hxv = PROD === 'helix' ? 1 : 0; }
      if (STK && introT0 == null && ov >= 1 && !reduce && now - (loop.chk || 0) > 400) { loop.chk = now; var rb = root.getBoundingClientRect(), vh = window.innerHeight, vis = Math.min(rb.bottom, vh) - Math.max(rb.top, 0); if (rb.height > 0 && vis >= Math.min(rb.height, vh) * 0.4) { visible = true; introT0 = now + 450; } } /* 2026-11-04: the observer can miss a stack that is already in view (page jumps, sections shown late); check here too */
      if (STK) { if (introT0 == null && ov >= 1) { stE.plane = stE.systems = 0; cubeA = CUBE && !reduce ? 1 : 0; }
        else if (introT0 != null && ov > 0) { var tC = now - introT0 - ST_HOLD; cubeA = CUBE ? 1 - Math.max(0, Math.min(1, tC / ST_XF)) : 0; var tS = tC - (CUBE ? ST_XF : 0); stE.systems = stBez(tS / ST_DUR); stE.plane = stBez((tS - ST_STAG) / ST_DUR); ov = 1 - stE.plane; if (tS >= ST_DUR + ST_STAG) { ov = 0; stE.plane = stE.systems = 1; cubeA = 0; if (opts.onIntro) opts.onIntro(); } }
        stA = ov < 0.02 ? Math.min(1, stA + (reduce ? 1 : dt / 0.45)) : 0; }
      if (!STK && introT0 != null && ov > 0 && !OVHOLD) { var ZV = PROPL() && !STK, iu = Math.max(0, Math.min(1, (now - introT0 - (ITER() && !ZV ? INTRO_HOLD : 0)) / (ZV ? 1100 : INTRO_MS))); /* zoom version: a quicker zoom into the layer, no hold (2026-11-09) */ /* iterate view: hold on the whole stack while the control plane warms, then open */ ov = 1 - (iu < 0.5 ? 4 * iu * iu * iu : 1 - Math.pow(-2 * iu + 2, 3) / 2); if (iu >= 1) { ov = 0; if (opts.onIntro) opts.onIntro(); } }
      IDS.forEach(function (id) { var zv = PROPL() && !STK, g = id === focus && ov < (zv ? 0.3 : 0.05) && !sol && sv < 0.3 ? 1 : 0; cur['pop_' + id] += Math.sign(g - cur['pop_' + id]) * Math.min(Math.abs(g - cur['pop_' + id]), reduce ? 1 : dt / (zv ? 0.45 : 0.9)); }); // titles rise over about 0.9s (zoom version: start before the zoom lands and rise in about 0.45s)
      if (opts.grey) { revealed = false; WARM = 0; BLOCK_IDS.forEach(function (id) { BWARM[id] = 0; BRISE[id] = false; }); } else if (!(ALL || opts.warm)) { revealed = (focus === 'plane' && (ov < 0.05 || !!SEQ) && !sol) || (!!sol && layerLit('plane') && sv > 0.5) ; /* 2026-11-03 comment: the intro stays grey; the plane only warms once it is the layer in view */ /* orange only while the plane is the layer in view */
        WARM = reduce ? (revealed ? 1 : 0) : revealed ? Math.min(1, WARM + dt / 1.6) : Math.max(0, WARM - dt / 0.7); /* a slow, bright warm-up; a quicker fade back to grey */
        BLOCK_IDS.forEach(function (id) { var k = SEQ ? SEQ.order.indexOf(id) : -1, on2 = revealed && (!SEQ || k < 0 || now >= SEQ.t0 + SEQ.gap * k); var ep = EP && id === 'eval' && now >= EP.t0; if (ep && on2 && (now - EP.t0) % EP.period >= EP.period - EP.dim) on2 = false; BRISE[id] = on2;
          BWARM[id] = reduce ? (on2 ? 1 : 0) : on2 ? Math.min(1, BWARM[id] + dt / (ep ? 0.6 : SEQ ? 0.9 : 1)) : Math.max(0, BWARM[id] - dt / (ep ? 0.47 : 0.7)); }); }
      sv += ((sol ? 1 : 0) - sv) * (reduce ? 1 : Math.min(1, dt * 3.2)); if (Math.abs((sol ? 1 : 0) - sv) < 0.002) sv = sol ? 1 : 0;
      var st = (now - solT0) / 1000; PARTS.forEach(function (id) { var g = inSol(id) && st >= sol[id] ? 1 : 0; cur_sl[id] += (g - cur_sl[id]) * (reduce ? 1 : Math.min(1, dt * 7)); }); /* lit one step after another */
      if (visible && canvas.clientWidth) { for (var k in tgt) cur[k] += (tgt[k] - cur[k]) * (reduce ? 1 : Math.min(1, dt * 6)); clock = now / 1000; draw(); }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(root);
      new IntersectionObserver(function (es) {
        var e = es[0];
        if (!e.isIntersecting && !reduce && !(PROPL() && !STK) && (introT0 != null || ov < 1)) { // scrolled fully away (the zoom version keeps whatever layer is open): set the intro up again (whole stack, top layer next)
          ov = 1; introT0 = null; DI.t0 = null; focus = opts.start || 'agents'; hoverItem = null; pinned = null; targets(); cur.fz = Z[focus]; IDS.forEach(function (id) { cur['on_' + id] = tgt['on_' + id]; cur['pop_' + id] = 0; });
          sol = null; sv = 0; if (!ALL && !opts.warm) { revealed = false; WARM = 0; } /* the intro replays: grey */ if (opts.onReset) opts.onReset();
        }
        if (introT0 == null && ov > 0 && e.intersectionRatio >= 0.4 && !OVHOLD && !(PROPL() && !STK)) introT0 = performance.now() + 450; /* the zoom version never zooms in on its own: only a click on a layer does */ // well in view: a beat, then settle
      }, { threshold: [0, 0.4, 0.7] }).observe(root);
    } else introT0 = performance.now();
    if (reduce && opts.onIntro) setTimeout(opts.onIntro, 0);

    function inPoly(x, y, ps) { var c = false; for (var i = 0, j = ps.length - 1; i < ps.length; j = i++) { if ((ps[i][1] > y) !== (ps[j][1] > y) && x < (ps[j][0] - ps[i][0]) * (y - ps[i][1]) / (ps[j][1] - ps[i][1]) + ps[i][0]) c = !c; } return c; }
    function hitTest(x, y) {
      for (var i = hits.length - 1; i >= 0; i--) { var h = hits[i];
        if (h.rect && x >= h.rect[0] && x <= h.rect[0] + h.rect[2] && y >= h.rect[1] && y <= h.rect[1] + h.rect[3]) return h.id; }
      var order = [focus].concat(IDS.filter(function (id) { return id !== focus; })); // the focused layer wins where layers overlap
      for (var o = 0; o < order.length; o++) for (var j = 0; j < hits.length; j++) if (hits[j].id === order[o] && hits[j].poly && inPoly(x, y, hits[j].poly)) return order[o];
      return null;
    }
    function local(e) { var r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function itemAt(x, y) { for (var i = items.length - 1; i >= 0; i--) if (inPoly(x, y, items[i].poly)) return items[i]; return null; }
    function setItem(it) {
      var id = it ? it.id : null; if (id === hoverItem) return; hoverItem = id; if (OVOPEN) return; /* Overview: agents are picked by click, no hover window */
      if (!opts.onItem) return;
      if (!it) { opts.onItem(null); return; }
      var xs = it.poly.map(function (q) { return q[0]; }), ys = it.poly.map(function (q) { return q[1]; });
      opts.onItem(id, { left: Math.min.apply(0, xs), right: Math.max.apply(0, xs), top: Math.min.apply(0, ys), bottom: Math.max.apply(0, ys), width: W, height: H, lift: AKS.indexOf(id) > -1 ? HLIFT * ZH * F.k : 0, agent: AKS.indexOf(id) > -1 });
    }
    canvas.addEventListener('pointermove', function (e) { if (document.documentElement.classList.contains('po-v2x')) { var pX = local(e), itX = itemAt(pX[0], pX[1]); if (itX && AKS.indexOf(itX.id) < 0) itX = null; setItem(itX); if (hover !== null) { hover = null; targets(); } canvas.style.cursor = itX ? 'pointer' : 'default'; return; } /* 2026-11-30 (user): on Extracted, hovering a layer or block shows no active state; only agents react */
      var p = local(e), it = itemAt(p[0], p[1]); if (it) { pinned = null; DEMO_DONE = true; } if (it || !pinned) setItem(it); // a window opened from the panel stays until another part is hovered
      var id = it ? focus : hitTest(p[0], p[1]); canvas.style.cursor = (id && (id !== focus || sol)) || it ? 'pointer' : 'default'; if (id !== hover) { hover = id; targets(); }
    });
    canvas.addEventListener('pointerleave', function () { hover = null; if (!pinned) setItem(null); targets(); canvas.style.cursor = 'default'; });
    canvas.addEventListener('click', function (e) { if (document.documentElement.classList.contains('po-v2x')) { var pE = local(e), iE = itemAt(pE[0], pE[1]); if (iE && AKS.indexOf(iE.id) > -1) { SELA = SELA === iE.id ? null : iE.id; if (opts.onAgentPick) opts.onAgentPick(SELA); draw(); } return; } /* 2026-11-30 (user): on Extracted only agents are clickable; a layer click never changes the stack step */ var p = local(e), pIt = OVOPEN ? itemAt(p[0], p[1]) : null; if (pIt && AKS.indexOf(pIt.id) > -1) { SELA = SELA === pIt.id ? null : pIt.id; if (opts.onAgentPick) opts.onAgentPick(SELA); draw(); return; } if (OVOPEN) return; /* 2026-11-12: in the Overview a click off the agents does nothing (no zoom into a layer) */ /* 2026-11-12: Overview: click an agent to pick it (again to let go) */ var id = hitTest(p[0], p[1]); if (!id || (id === focus && !sol)) return; if (sol) { sol = null; } focus = id; pinned = null; setItem(null); targets(); if (opts.onSelect) opts.onSelect(id); });
    return {
      select: function (id) { if (IDS.indexOf(id) > -1) { focus = id; pinned = null; setItem(null); targets(); } },
      replay: function () { if (reduce) return; pinned = null; setItem(null); focus = opts.start || 'agents'; targets(); cur.fz = Z[focus]; IDS.forEach(function (id) { cur['on_' + id] = tgt['on_' + id]; cur['pop_' + id] = 0; }); ov = 1; introT0 = performance.now() + 350; if (typeof DI !== 'undefined') DI.t0 = null; }, // show the whole stack again, then settle
      solution: function (steps) { /* steps: [[part ids], ...] in the order the data travels, or null to go back to the layer view */
        pinned = null; setItem(null); hoverItem = null;
        if (!steps) { sol = null; return; }
        LASTSOL = steps;
        if (ov > 0 && !OVHOLD && !(PROPL() && !STK)) { ov = 0; introT0 = introT0 || 0; } /* skip the rest of the intro (the zoom version only zooms in when a layer is clicked) */
        sol = {}; steps.forEach(function (ids, i) { ids.forEach(function (id) { if (sol[id] == null) sol[id] = 0.35 + i * 0.4; }); }); solT0 = performance.now();
        PARTS.forEach(function (id) { if (!inSol(id)) cur_sl[id] = Math.min(cur_sl[id], 0.4); else cur_sl[id] = 0; });
      },
      evalPulse: function (t0, period, dim) { EP = t0 == null ? null : { t0: t0, period: period || 3600, dim: dim || 300 }; }, /* from t0: active for period - dim ms, then dim ms inactive, repeating */
      sequence: function (order, t0, gap) { SEQ = order ? { order: order, t0: t0, gap: gap || 1000 } : null; }, /* light the cubes one by one from t0 (performance.now time), gap ms apart; null: together */
      laneStyle: function (v) { LSTYLE = v; PICK_T0 = performance.now(); try { localStorage.setItem('po-lane-style', v); } catch (e) {} draw(); }, /* 2026-11-12: data path style: signal | packets | sweep | beam (switcher on the graphic) */
      selectAgent: function (id) { SELA = AKS.indexOf(id) > -1 ? id : null; draw(); },
      sysShift: function (dy) { SYS.forEach(function (b, i) { b[1] = SYS0[i] + (dy || 0); }); LPLAN = null; draw(); }, /* 2026-11-16: Heavy Compact moves the tools toward the front (user) */
      ovState: function () { return { open: !!OVOPEN, sel: SELA, hov: hoverItem }; }, /* 2026-11-13: lets the page pre-pick an agent once the Overview is open */ /* 2026-11-12: pick an agent from the panel tabs (null lets go) */
      solView: function (v) { SV_MODE = v === 'flow' ? 'flow' : 'explode'; },
      cubesEmpty: function (v) { EMPTY = !!v; draw(); },
      planeStyle: function (o) { for (var k3 in o) PL[k3] = +o[k3]; draw(); },
      sysStyle: function (o) { for (var k2 in o) SYSS[k2] = +o[k2]; draw(); },
      wallAlpha: function (v) { WALL_A = Math.max(0, Math.min(1, +v)); draw(); },
      overview: function (on, fresh) { if (on) { OVHOLD = true; introT0 = null; if (fresh) { DEMO_DONE = false; DEMO_T = 0; pinned = null; setItem(null); hoverItem = null; if (SELA) { SELA = null; if (opts.onAgentPick) opts.onAgentPick(null); } } /* replay also lets go of a picked agent, so the hint plays again */ /* 2026-11-12: replay closes any window and plays the agent demo again once the stack has opened */ if (fresh && !reduce) { OPN = 0; OPS = 0; OPN_T0 = 0; if (typeof DI !== 'undefined') DI.t0 = null; } } else if (OVHOLD) { OVHOLD = false; ov = 1; introT0 = reduce ? null : performance.now(); if (reduce) ov = 0; } draw(); }, /* zoom version: hold on the whole stack, then zoom into the focused layer */
      helixWires: function (on) { if (on && !HXW) HX_T0 = performance.now(); HXW = !!on; draw(); }, /* each time Helix lights, its wires draw in again */
      tagHot: function (ids, solo) { TAGSOLO = !!solo && !!ids; TAGHOT = ids && (ids.length || TAGSOLO) ? ids : null; draw(); }, /* solo: only those parts' tags show (proposed product sequence, 2026-11-09) */
      product: function (id, set) { PROD = id || null; PROD_SET = id ? (set || null) : null; }, // 2026-11-03: light a product's cubes on the control plane layer, or run the Helix wiring
      light: function (id) { hoverItem = id || pinned; }, // highlight a part from outside (the panel's steps)
      showItem: function (id) { var it = null; items.forEach(function (x) { if (x.id === id) it = x; }); pinned = it ? id : null; hoverItem = '\u0000'; setItem(it); }, // open a part's info window from outside (the panel's steps); null closes it
      yaw: function (deg, persp) { setYaw(deg, persp); setItem(null); },
      stack: function (on, cube) { var was = STK, wasC = CUBE; STK = !!on && !ALL; CUBE = STK && !!cube; pinned = null; setItem(null); if (STK && (!was || wasC !== CUBE) && !reduce) { cubeA = CUBE ? 1 : 0; ov = 1; stE.plane = stE.systems = 0; stA = 0; introT0 = visible ? performance.now() + 150 : null; } else if (!STK) { stE.plane = stE.systems = 1; if (was) { ov = 0; introT0 = introT0 || 0; } } targets(); }, // the View tab's Stack: replay the packed block opening
      state: function () { return { stsh: Math.round(STSH), abv: ABV, stack: STK, cube: CUBE, ov: ov, introT0: introT0, visible: visible, stE: stE, chk: loop.chk || 0, last: last }; }, // for debugging the intro
      tagRects: function () { return TAGR; }, layerBox: function (id) { return LB[id] || null; },
      settle: function () { draw(); focusEase(true); draw(); focusEase(true); if (!(PROPL() && !STK && (OVHOLD || ov >= 1))) ov = 0; /* the zoom version keeps its whole-stack view */ introT0 = introT0 || 0; stE.plane = stE.systems = 1; stA = 1; cubeA = 0; targets(); cur.fz = Z[focus]; IDS.forEach(function (id) { cur['on_' + id] = tgt['on_' + id]; cur['pop_' + id] = id === focus ? 1 : 0; }); draw(); }, // for review renders: jump to the settled view
      redraw: draw
    };
  }
  window.StackExplorerLattice = { mount: mount }; // v170 engine, kept as the "Lattice" style
})();

;
/* proto L18917 */
/* assets/product-overview/stack-home.js?v=110924113c */
/* Stack (homepage) view, 2026-11-04: the control plane graphic redrawn as the alterion.ai homepage stack.
   Four layers in true isometric: Agents, Runtime infrastructure, the orange lattice control plane (now holding the five cubes)
   and Agent services & enablement. Grey glass boxes, labels on leaders left and right, dotted arrows between layers.
   Motion as on the homepage: a packed block holds, the layers open bottom first (650ms each, 110ms apart,
   cubic-bezier(0.76, 0, 0.24, 1)), then the labels fade in. Hovering a cube opens its info window. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var VW = 760, VH = 960, S = 190, CX = 350, C30 = 0.866;
  var OPEN = [8, 244, 480, 716], PACK = [292, 340, 388, 436]; /* layer tops, open and packed (the packed block sits mid-frame) */
  var HOLD = 650, DUR = 650, STAG = 110;
  function bez(t) { t = Math.max(0, Math.min(1, t)); var lo = 0, hi = 1, u = t; for (var i = 0; i < 18; i++) { u = (lo + hi) / 2; var x = 3 * (1 - u) * (1 - u) * u * 0.76 + 3 * (1 - u) * u * u * 0.24 + u * u * u; if (x < t) lo = u; else hi = u; } return 3 * (1 - u) * u * u + u * u * u; }
  function el(tag, at, parent) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
  /* a layer's own coordinates: x runs down-right, y down-left, z up; the top face's back corner of a box of height hb sits at y = 0 */
  function Pf(hb) { return function (x, y, z) { return [CX + (x - y) * C30, (x + y) * 0.5 + (hb - z)]; }; }
  function pts(P, a) { return a.map(function (p) { var q = P(p[0], p[1], p[2]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
  function seg(P, a, b) { var A = P(a[0], a[1], a[2]), B = P(b[0], b[1], b[2]); return 'M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + 'L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1); }
  /* a box: hidden edges faint (glass), then the two front faces and the top */
  function box(g, P, x, y, w, d, z, h, st) {
    var X = x + w, Y = y + d, Z = z + h;
    if (st.glass) el('path', { d: seg(P, [x, y, z], [X, y, z]) + seg(P, [x, y, z], [x, Y, z]) + seg(P, [x, y, z], [x, y, Z]), stroke: st.hid || 'rgba(255,255,255,0.14)', 'stroke-width': 1, fill: 'none' }, g);
    el('polygon', { points: pts(P, [[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]]), fill: st.right, stroke: st.edge, 'stroke-width': st.lw || 1, 'stroke-linejoin': 'round' }, g);
    el('polygon', { points: pts(P, [[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]]), fill: st.left, stroke: st.edge, 'stroke-width': st.lw || 1, 'stroke-linejoin': 'round' }, g);
    el('polygon', { points: pts(P, [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]), fill: st.top, stroke: st.edge, 'stroke-width': st.lw || 1, 'stroke-linejoin': 'round' }, g);
  }
  var GLASS = { glass: true, top: 'rgba(255,255,255,0.035)', left: 'rgba(255,255,255,0.02)', right: 'rgba(255,255,255,0.03)', edge: 'rgba(255,255,255,0.34)' };
  var INNER = { glass: true, top: 'rgba(255,255,255,0.03)', left: 'rgba(255,255,255,0.025)', right: 'rgba(255,255,255,0.035)', edge: 'rgba(255,255,255,0.24)', hid: 'rgba(255,255,255,0.1)' };
  function wall(g, P, a, b, z0, z1) { el('polygon', { points: pts(P, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]]), fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.24)', 'stroke-width': 1 }, g); }

  var BLOCKS = [[8, 10, 20, 80, 20, 'gateway'], [36, 10, 56, 26, 12, 'governance'], [36, 52, 16, 38, 17, 'threat'], [56, 52, 16, 38, 17, 'policy'], [76, 52, 16, 38, 17, 'eval']]; /* the lattice engine's cube layout, plane units 0-100 */
  var LAYERS = [
    { id: 'agents', hb: 48, name: 'Agents', draw: function (g, P) {
        box(g, P, 0, 0, S, S, 0, 48, GLASS); box(g, P, 16, 16, S - 32, S - 32, 12, 30, INNER);
        wall(g, P, [S / 2, 16], [S / 2, S - 16], 12, 42); wall(g, P, [16, S / 2], [S - 16, S / 2], 12, 42); },
      items: [['Managed\nagents', [S * 0.2, S * 0.12, 42]], ['SaaS\nagents', [S * 0.22, S * 0.8, 42]], ['Endpoint\nagents', [S * 0.84, S * 0.84, 42]]] },
    { id: 'infra', hb: 44, name: 'Runtime\ninfrastructure', draw: function (g, P) {
        box(g, P, 0, 0, S, S, 0, 44, GLASS);
        [[16, 18, 104, 46, 34], [48, 76, 112, 46, 30], [80, 134, 94, 40, 36]].forEach(function (b) { box(g, P, b[0], b[1], b[2], b[3], 6, b[4], INNER); }); },
      items: [['Virtual\nmachines', [68, 41, 40]], ['Containers', [104, 99, 36]], ['Serverless', [127, 154, 42]]] },
    { id: 'plane', hb: 40, name: 'Alterion runtime\ncontrol plane', orange: true, draw: function (g, P, cubes) {
        box(g, P, 0, 0, S, S, 0, 40, { top: 'rgba(210,74,47,0.46)', left: 'rgba(210,74,47,0.5)', right: 'rgba(210,74,47,0.44)', edge: '#D24A2F', lw: 1.1 });
        var n = 8, step = S / n, d = '';
        for (var i = 1; i < n; i++) { d += seg(P, [i * step, 0, 40], [i * step, S, 40]) + seg(P, [0, i * step, 40], [S, i * step, 40]) + seg(P, [S, i * step, 0], [S, i * step, 40]) + seg(P, [i * step, S, 0], [i * step, S, 40]); }
        el('path', { d: d, stroke: 'rgba(210,74,47,0.32)', 'stroke-width': 0.7, fill: 'none' }, g);
        var dots = el('g', { fill: '#D24A2F', opacity: 0.7 }, g); for (var a = 1; a < n; a++) for (var b = 1; b < n; b++) { var q = P(a * step, b * step, 40); el('circle', { cx: q[0].toFixed(1), cy: q[1].toFixed(1), r: 1.3 }, dots); }
        var k = S / 100;
        BLOCKS.slice().sort(function (p, q) { return (p[0] + p[1]) - (q[0] + q[1]); }).forEach(function (b) {
          var c = el('g', { 'class': 'sh-cube', 'data-id': b[5] }, g);
          box(c, P, b[0] * k, b[1] * k, b[2] * k, b[3] * k, 40, b[4] * 2.3, { top: 'rgba(210,74,47,0.6)', left: 'rgba(120,32,18,0.92)', right: 'rgba(150,40,22,0.9)', edge: '#D24A2F', lw: 1.1 });
          cubes.push(c); }); },
      items: [] },
    { id: 'services', hb: 44, name: 'Agent services\n& enablement', draw: function (g, P) {
        box(g, P, 0, 0, S, S, 0, 44, GLASS); box(g, P, 16, 16, S - 32, S - 32, 8, 28, INNER); wall(g, P, [S / 2, 16], [S / 2, S - 16], 8, 36); },
      items: [['Models', [S * 0.3, S * 0.45, 36]], ['Tools\n& MCPs', [S * 0.72, S * 0.62, 36]]] }
  ];
  var LIT = { agents: ['agents', 'infra'], plane: ['plane'], systems: ['services'] }; /* the page's rows onto these layers */

  function mount(root, opts) {
    opts = opts || {};
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var svg = el('svg', { viewBox: '0 0 ' + VW + ' ' + VH, 'class': 'po-stackhome_svg', 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMid meet' }, root);
    var font = '"IBM Plex Mono", ui-monospace, Menlo, monospace';
    var lay = {}, cubes = [];
    /* layers: drawn bottom up so each upper layer covers the one below */
    LAYERS.slice().reverse().forEach(function (L) { var g = el('g', { 'class': 'sh-layer' }, svg); L.draw(g, Pf(L.hb), cubes); lay[L.id] = g; });
    /* labels and arrows sit at the open positions and fade in once the stack is open */
    var ann = el('g', { 'class': 'sh-ann', opacity: 0 }, svg);
    LAYERS.forEach(function (L, i) {
      var P = Pf(L.hb), y0 = OPEN[i];
      L.items.forEach(function (it) { var q = P(it[1][0], it[1][1], it[1][2]), y = q[1] + y0, lines = it[0].toUpperCase().split('\n');
        el('path', { d: 'M150 ' + y.toFixed(1) + 'H' + q[0].toFixed(1), stroke: 'rgba(255,255,255,0.32)', 'stroke-width': 1 }, ann);
        el('circle', { cx: q[0].toFixed(1), cy: y.toFixed(1), r: 2, fill: 'rgba(255,255,255,0.8)' }, ann);
        var t = el('text', { x: 138, y: (y - (lines.length - 1) * 12).toFixed(1), 'text-anchor': 'end', 'dominant-baseline': 'middle', fill: 'rgba(255,255,255,0.78)', 'font-family': font, 'font-size': 20, 'letter-spacing': 1.4 }, ann);
        lines.forEach(function (ln, k) { var s = el('tspan', { x: 138, dy: k ? 25 : 0 }, t); s.textContent = ln; }); });
      var R = P(S, 0, L.hb / 2), rx = R[0] + 14, ry = R[1] + y0, col = L.orange ? '#D24A2F' : 'rgba(255,255,255,0.6)';
      el('path', { d: 'M' + rx + ' ' + ry + 'h18l14 -16h18', stroke: col, 'stroke-width': 1.2, fill: 'none' }, ann);
      var nl = L.name.toUpperCase().split('\n'), tt = el('text', { x: rx + 58, y: (ry - 16 - (nl.length - 1) * 12).toFixed(1), 'dominant-baseline': 'middle', fill: L.orange ? '#D24A2F' : 'rgba(255,255,255,0.86)', 'font-family': font, 'font-size': 21, 'font-weight': L.orange ? 600 : 500, 'letter-spacing': 1.6 }, ann);
      nl.forEach(function (ln, k) { var s = el('tspan', { x: rx + 58, dy: k ? 24 : 0 }, tt); s.textContent = ln; });
      if (i < LAYERS.length - 1) { var N = LAYERS[i + 1], Pn = Pf(N.hb), top = OPEN[i + 1]; /* from the next layer's top corners up to this layer's bottom corners */
        [[0, S], [S, 0]].forEach(function (c) { var a = Pn(c[0], c[1], N.hb), b = P(c[0], c[1], 0), ya = a[1] + top - 10, yb = b[1] + y0 + 12; if (ya - yb < 30) return;
          el('path', { d: 'M' + a[0].toFixed(1) + ' ' + ya.toFixed(1) + 'V' + yb.toFixed(1), stroke: 'rgba(255,255,255,0.4)', 'stroke-width': 1.3, 'stroke-dasharray': '0.01 5', 'stroke-linecap': 'round' }, ann);
          el('path', { d: 'M' + (a[0] - 5).toFixed(1) + ' ' + (yb + 6).toFixed(1) + 'L' + a[0].toFixed(1) + ' ' + yb.toFixed(1) + 'L' + (a[0] + 5).toFixed(1) + ' ' + (yb + 6).toFixed(1), stroke: 'rgba(255,255,255,0.45)', 'stroke-width': 1.2, fill: 'none' }, ann); }); }
    });

    var prog = LAYERS.map(function () { return reduce ? 1 : 0; }), t0 = null, focus = null, raf = 0, annA = reduce ? 1 : 0;
    function place() {
      LAYERS.forEach(function (L, i) { var y = PACK[i] + (OPEN[i] - PACK[i]) * prog[i], lit = !focus || Math.min.apply(null, prog) < 1 || (LIT[focus] || []).indexOf(L.id) > -1; lay[L.id].setAttribute('transform', 'translate(0 ' + y.toFixed(1) + ')'); lay[L.id].style.opacity = lit ? 1 : 0.38; });
      ann.setAttribute('opacity', annA.toFixed(3));
    }
    function tick(now) {
      raf = 0; if (t0 == null) return;
      var t = now - t0 - HOLD; /* bottom first: services, plane, infra, then agents (the homepage keeps its top layer still; here every layer opens from the middle) */
      for (var i = 0; i < 4; i++) prog[3 - i] = bez((t - i * STAG) / DUR);
      var end = HOLD + 3 * STAG + DUR; annA = Math.max(0, Math.min(1, (now - t0 - end) / 450));
      place(); if (now - t0 < end + 460) raf = requestAnimationFrame(tick);
    }
    function play() { if (reduce) { prog = [1, 1, 1, 1]; annA = 1; place(); return; } prog = [0, 0, 0, 0]; annA = 0; place(); t0 = performance.now(); if (!raf) raf = requestAnimationFrame(tick); }
    function reset() { t0 = null; if (reduce) return; prog = [0, 0, 0, 0]; annA = 0; place(); }
    place();
    var on = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { var e = es[0]; if (!on) return;
      if (!e.isIntersecting) { reset(); return; } if (t0 == null && e.intersectionRatio >= 0.4) play(); }, { threshold: [0, 0.4] }).observe(root);
    /* info windows for the cubes */
    cubes.forEach(function (c) {
      c.addEventListener('mouseenter', function () { if (!opts.onItem) return; var r = c.getBoundingClientRect(), rr = root.getBoundingClientRect(); opts.onItem(c.getAttribute('data-id'), { left: r.left - rr.left, right: r.right - rr.left, top: r.top - rr.top, bottom: r.bottom - rr.top, width: rr.width, height: rr.height }); c.classList.add('is-hot'); });
      c.addEventListener('mouseleave', function () { if (opts.onItem) opts.onItem(null); c.classList.remove('is-hot'); }); });
    return {
      show: function (v) { on = !!v; root.hidden = !on; if (on) { var r = root.getBoundingClientRect(); if (r.top < innerHeight * 0.8 && r.bottom > innerHeight * 0.2) play(); else reset(); } },
      focus: function (id) { focus = id; place(); },
      replay: play
    };
  }
  window.StackHome = { mount: mount };
})();

;
/* proto L19031 */
/* assets/product-overview/slab-tuner.js?v=110924113c */
/* Slab tuner (2026-11-04): a separate review build of the overview that shows only the control plane section, with sliders for the
   layers everything sits on (the three slabs). Active only when window.__poSlabTuner is set (the tuner artifact sets it).
   Brightness, tone and the agent floor go through window.__poTune / __poAgentSlab (read every frame); the rest through the
   lattice engine's planeStyle(). Values persist in this browser and copy out as JSON. */
(function () {
  if (!window.__poSlabTuner && location.hash !== '#slabs') return; /* #slabs opens it on the main page too */
  var KEY = 'po-slab-tuner-v5';
  var CTRLS = [
    ['Slab brightness', 'slab', 0.2, 1.6, 0.01, 0.5, 'tune'],
    ['Unselected layers (Stack)', 'stDim', 0, 1, 0.01, 0.62, 'tune'],
    ['Agent floor brightness', 'agentSlab', 0.2, 1.6, 0.01, null, 'agent'],
    ['Slab tone', 'tone', 0, 1, 0.01, 0.11, 'pl'],
    ['Slab fill', 'fill', 0, 1, 0.01, 1, 'pl'],
    ['Edge brightness', 'edge', 0, 1, 0.01, 0, 'pl'],
    ['Top grid strength', 'lat', 0, 1, 0.01, 0.31, 'pl'],
    ['Grid density', 'n', 4, 24, 1, 12, 'pl'],
    ['Grid dots', 'dot', 0, 1.5, 0.01, 0, 'pl'],
    ['Side weave', 'side', 0, 2, 0.01, 1, 'pl'],
    ['Slab thickness', 'th', 4, 24, 1, 12, 'pl']
  ];
  var val = {}; CTRLS.forEach(function (c) { val[c[1]] = c[5]; }); val.tags = {}; /* Stack view tag offsets: { 'Tag name': [dx, dy] } in drawing units */
  try { var saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved) for (var k in saved) if (k in val) val[k] = saved[k]; } catch (e) {}
  function apply() {
    window.__poTune = window.__poTune || {}; window.__poTune.slab = val.slab; window.__poTune.stDim = val.stDim;
    window.__poAgentSlab = val.agentSlab == null ? null : val.agentSlab;
    var pl = {}; CTRLS.forEach(function (c) { if (c[6] === 'pl') pl[c[1]] = val[c[1]]; });
    var L = window.__poStackLat; if (L && L.planeStyle) L.planeStyle(pl);
    try { localStorage.setItem(KEY, JSON.stringify(val)); } catch (e) {}
  }
  var css = '.po-tuner{position:fixed;top:16px;right:16px;bottom:16px;z-index:9999;width:280px;overflow:auto;padding:18px 18px 20px;background:#0c0d0c;border:1px solid rgba(255,255,255,.14);color:#fff;font:13px/1.4 "IBM Plex Mono",ui-monospace,Menlo,monospace}' +
    '.po-tuner h2{margin:0 0 4px;font-family:inherit;font-size:12px;font-weight:500;line-height:1.3;letter-spacing:.12em;text-transform:uppercase;color:#E8543A}.po-tuner p{margin:0 0 16px;color:rgba(255,255,255,.6);font-size:11px}' +
    '.po-tuner label{display:block;margin:0 0 14px}.po-tuner .row{display:flex;justify-content:space-between;gap:8px;font-size:11px;letter-spacing:.06em;text-transform:uppercase}.po-tuner output{color:#E8543A;font-variant-numeric:tabular-nums}' +
    '.po-tuner input[type=range]{width:100%;margin:6px 0 0;accent-color:#D24A2F}.po-tuner .btns{display:flex;gap:8px;margin-top:6px}.po-tuner button{flex:1;padding:9px 0;background:none;border:1px solid rgba(255,255,255,.24);color:#fff;font:inherit;font-size:11px;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}.po-tuner button:hover{border-color:#E8543A}' +
    '.po-tuner textarea{width:100%;height:120px;margin-top:10px;background:#050505;color:rgba(255,255,255,.8);border:1px solid rgba(255,255,255,.14);font-family:inherit;font-size:11px;line-height:1.4;padding:8px;box-sizing:border-box}' +
    '.po-tuner.is-min{bottom:auto;overflow:hidden}.po-tuner.is-min>*:not(.po-tuner_bar){display:none}.po-tuner_bar{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 4px}.po-tuner_bar button{flex:0 0 auto;padding:4px 8px}@media (max-width:900px){.po-tuner{top:auto;left:16px;width:auto;height:46vh}}';
  function build() {
    var ts = document.getElementById('tech-stack'); if (!ts) return;
    /* 1:1 with the overview (2026-11-04): the page is left exactly as it is (nothing hidden, no layout shift); the panel floats over it and folds away */
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var p = document.createElement('aside'); p.className = 'po-tuner'; p.setAttribute('aria-label', 'Slab tuner');
    p.innerHTML = '<div class="po-tuner_bar"><h2>Tuner</h2><button type="button" data-act="min">Hide</button></div><p>Tags are placed in the separate Tag Editor.</p><h2>Slabs</h2><p>The layers everything sits on. Check both views with the Stack / Products tabs.</p>' + CTRLS.map(function (c, i) {
      var v = val[c[1]], shown = v == null ? 'same' : v;
      return '<label><span class="row"><span>' + c[0] + '</span><output data-o="' + i + '">' + shown + '</output></span><input type="range" data-i="' + i + '" min="' + c[2] + '" max="' + c[3] + '" step="' + c[4] + '" value="' + (v == null ? val.slab : v) + '"></label>';
    }).join('') + '<div class="btns"><button type="button" data-act="copy">Copy values</button><button type="button" data-act="reset">Reset</button></div><textarea readonly aria-label="Current values"></textarea>';
    document.body.appendChild(p);
    var ta = p.querySelector('textarea');
    function out() { ta.value = JSON.stringify(val, null, 1); CTRLS.forEach(function (c, i) { var v = val[c[1]]; p.querySelector('[data-o="' + i + '"]').textContent = v == null ? 'same' : v; }); }
    p.querySelectorAll('input[type=range]').forEach(function (r) { r.addEventListener('input', function () { var c = CTRLS[+r.dataset.i]; val[c[1]] = +r.value; apply(); out(); }); });
    p.querySelector('[data-act="reset"]').addEventListener('click', function () { CTRLS.forEach(function (c, i) { val[c[1]] = c[5]; var r = p.querySelector('[data-i="' + i + '"]'); r.value = c[5] == null ? val.slab : c[5]; }); apply(); out(); });
    p.querySelector('[data-act="copy"]').addEventListener('click', function (e) { var b = e.currentTarget; out(); var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy values'; }, 1200); };
      try { navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); }); } catch (x) { ta.select(); } });
    p.querySelector('[data-act="min"]').addEventListener('click', function (e) { var m = p.classList.toggle('is-min'); e.currentTarget.textContent = m ? 'Show' : 'Hide'; });
    /* drag the Stack view's tags (2026-11-04): hit-test the tag boxes the engine reports, move by pointer delta / the drawing scale */
    var editing = false, drag = null, swallow = false, art = document.querySelector('[data-embed="stack-lattice"]');
    var eb = p.querySelector('[data-act="edit"]'); if (!eb) art = null; /* the tag drag moved to the Tag Editor (2026-11-04) */
    if (eb) eb.addEventListener('click', function () { editing = !editing; eb.setAttribute('aria-pressed', String(editing)); eb.textContent = 'Edit tags: ' + (editing ? 'on' : 'off'); eb.style.borderColor = editing ? '#E8543A' : ''; if (art) art.style.cursor = ''; });
    if (eb) p.querySelector('[data-act="tagreset"]').addEventListener('click', function () { val.tags = {}; apply(); out(); });
    function hitTag(e) { var c = art && art.querySelector('canvas'); if (!c) return null; var r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, R = window.__poTagRects || [];
      for (var i = R.length - 1; i >= 0; i--) { var q = R[i]; if (x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h) return q; } return null; }
    if (art) {
      art.addEventListener('pointerdown', function (e) { if (!editing) return; var q = hitTag(e); if (!q) return; e.preventDefault(); e.stopPropagation(); swallow = true;
        var o = val.tags[q.key] || [0, 0]; drag = { key: q.key, x: e.clientX, y: e.clientY, ox: o[0], oy: o[1] }; try { art.setPointerCapture(e.pointerId); } catch (x) {} }, true);
      art.addEventListener('pointermove', function (e) { if (!editing) return; if (!drag) { art.style.cursor = hitTag(e) ? 'move' : ''; return; } e.stopPropagation();
        var k = window.__poTagK || 1, r2 = function (n) { return Math.round(n * 100) / 100; }; val.tags[drag.key] = [r2(drag.ox + (e.clientX - drag.x) / k), r2(drag.oy + (e.clientY - drag.y) / k)]; window.__poTagPos = val.tags; }, true);
      var end = function (e) { if (!drag) return; drag = null; apply(); out(); try { art.releasePointerCapture(e.pointerId); } catch (x) {} };
      art.addEventListener('pointerup', end, true); art.addEventListener('pointercancel', end, true);
      art.addEventListener('click', function (e) { if (swallow) { e.stopPropagation(); e.preventDefault(); swallow = false; } }, true); /* a drag never selects a layer */
    }
    out(); apply();
    var tries = 0, t = setInterval(function () { tries++; if (window.__poStackLat || tries > 40) { clearInterval(t); apply(); } }, 250); /* the engine mounts a beat later */
    setTimeout(function () { var y = ts.getBoundingClientRect().top + window.scrollY - 40; if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(y, { immediate: true }); else window.scrollTo(0, y); }, 600); /* open on the control plane section */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

;
/* proto L19106 */
/* assets/product-overview/stack-explorer.js?v=110924113c */
/* "How we fit in your tech stack" illustration, one layer at a time, in the house style.
   Three exploded isometric planes; the camera sits on one (default: the Alterion control plane) and the neighbors
   peek in faintly above and below. Clicking a neighbor (or its hint at the edge) moves the camera to it.
   01 Where your agents run: a grey plane with five zones, each with our own line drawing of what runs there
      (container wheels, serverless function blocks, SaaS app windows, ghosted shadow agents, a laptop and a monitor),
      agents standing in them and an orange Alterion connector at the front of each.
   02 Alterion control plane: the lit orange plane with its lattice; gateway, governance and three engines as glass blocks.
   03 Your existing tools: a grey plane with three solid blocks.
   Lanes run from the connectors down into the gateway and from the engines into your systems; signals travel along them.
   StackExplorer.mount(root, {onSelect}) -> {select(id), redraw()} */
(function () {
  var S = 100, T = 9, /* default slab thickness; mount() may override */ Z = { systems: 0, plane: 95, agents: 190 }, IDS = ['agents', 'plane', 'systems'];
  var TITLES = { agents: ['01', 'Where your agents run'], plane: ['02', 'Alterion control plane'], systems: ['03', 'Your existing tools'] };
  var ZONES = [ // [x, y, w, d, label, kind]
    [5, 6, 27, 27, 'Containerized agents', 'containers'], [36.5, 6, 27, 27, 'Serverless agents', 'serverless'], [68, 6, 27, 27, 'SaaS & third-party agents', 'saas'],
    [20, 60, 27, 27, 'Shadow agents', 'shadow'], [53, 60, 27, 27, 'Endpoint agents', 'endpoints']];
  var BLOCKS = [[8, 10, 20, 80, 16, 'Gateway'], [36, 10, 56, 26, 8, 'Governance'], [36, 52, 16, 38, 12, 'Threat Engine (SLMs)'], [56, 52, 16, 38, 12, 'Policy Engine'], [76, 52, 16, 38, 12, 'Eval Engine']]; // names as in the source diagram
  var SYS = [[8, 30, 24, 40, 18, 'SIEM & SOAR'], [38, 30, 24, 40, 18, 'GRC System'], [68, 30, 24, 40, 18, 'CI/CD Pipeline']];
  var BLOCK_IDS = ['gateway', 'governance', 'threat', 'policy', 'eval'], SYS_IDS = ['siem', 'grc', 'cicd'];
  var WHITE = '#EDEDEA', SIG = '#D24A2F', SIGH = '#D24A2F';

  function mix(a, b, t) {
    var pa = [1, 3, 5].map(function (i) { return parseInt(a.slice(i, i + 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.slice(i, i + 2), 16); });
    return '#' + pa.map(function (v, i) { var x = Math.round(v + (pb[i] - v) * t).toString(16); return x.length < 2 ? '0' + x : x; }).join('');
  }
  function mount(root, opts) {
    opts = opts || {};
    var canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
    var ALL = !!opts.all; /* print/figure mode: every layer lit, pulled apart, every tag up, no motion */
    var reduce = ALL || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var XR = !!opts.xray, XH = 24, CH = 14 /* cube height in the current look */, T = XR ? 2 : 20; /* base slabs as thick as the exploded stack's shells */ /* xray (exploded-stack look): each layer is a tall glass shell with its parts inside; T shadows the module slab thickness */
    var hoverItem = null, pinned = null, items = [], bots = null, lastClock = 0; /* hoverable parts of the layer in view: zones, blocks */
    var focus = opts.start || 'agents', hover = null, W = 0, H = 0, dpr = 1, F = null, clock = 0, hits = [];
    var cur = { fz: Z[focus] }, tgt = {};
    /* intro: the whole stack, compact and lit, until the section is first seen; then the lower layers sink and the camera settles on the focused one */
    var ov = ALL ? 0 : reduce && !opts.showAll ? 0 : 1, introT0 = null, INTRO = 1900;
    /* camera: yaw turns the stack about its center (45 = a corner toward you, 0 = an edge toward you). The "flat 3D" view adds
       light perspective (the far edge narrows) and looks down a little more steeply, so a face-on stack still reads as a floor going away from you */
    var YC, YS, DEP = 0.7071, ZH = 1, PK = 0;
    function setYaw(deg, persp) { var a = (deg == null ? 45 : deg) * Math.PI / 180, el = (persp ? 44 : 35.264) * Math.PI / 180; YC = Math.cos(a); YS = Math.sin(a); DEP = 1.2247 * Math.sin(el); ZH = 1.2247 * Math.cos(el); PK = persp ? 0.0042 : 0; }
    setYaw(XR ? 45 : opts.yaw, XR ? false : opts.persp);
    function gap() { if (ALL) return opts.allGap || (XR ? 1.75 : 1.6); return opts.showAll ? 1 : 0.42 + 0.58 * (1 - ov); } // showAll (layer lab): every layer lit, fully spread, no intro // how far apart the layers sit (1 = the explored stack)
    function zOf(z) { return Z.agents - (Z.agents - z) * gap(); }
    IDS.forEach(function (id) { cur['on_' + id] = id === focus ? 1 : 0; cur['hov_' + id] = 0; cur['pop_' + id] = 0; });

    function fit() {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
      var spread = Math.abs(YC) + Math.abs(YS), wU = S * 1.2247 * spread, hP = S * DEP * spread; // the plane's width and depth on screen at this angle
      var kF = Math.min((W - 24) / wU, (H * 0.8) / (hP + T + (XR ? 0 : CH) + 20)) * (XR ? 1 : 0.92); // room for the thicker slab // one plane fills most of the stage
      var hAll = hP + (Z.agents - Z.systems) * gap() * ZH + 40, kA = Math.min((W - 24) / wU, (H * 0.9) / hAll); // the whole stack fits
      var k = kF + (kA - kF) * ov, zF = zOf(cur.fz), zMid = (zOf(Z.agents) + zOf(Z.systems)) / 2 + 14, zc = zF + (zMid - zF) * ov, yc0 = 0.47 + ((opts.tagCfg && opts.tagCfg.drop) || 0) / 100, yc = yc0 + (0.5 - yc0) * ov; // drop: lowers the focused layer in the frame, to give its tag room above
      if (PK) k *= 0.9;
      if (XR && !ALL) k *= 0.72; // exploded style: pull back so the whole layer and its shell read as a stack // room for the near edge, which perspective widens
      if (ALL) { k = Math.min((W - 24) / wU, (H * 0.94) / (hAll + 30 + (XR ? XH : CH))); zc = zMid; yc = 0.54; } /* all layers: fit the whole pulled-apart stack */
      F = { k: k, ox: W / 2, oy: H * yc + zc * k, cy: H * yc, zc: zc }; // focused: the plane sits a little above the middle so the layer below peeks in; intro: the stack is centered
    }
    /* the camera turns about the plane's center: yaw 45 is true isometric (a corner points at you), yaw 0 puts the front edge flat to you */
    function P(x, y, z) {
      var u = x - S / 2, v = y - S / 2, d = u * YS + v * YC, sx = (u * YC - v * YS) * 1.2247, sy = d * DEP - (z - F.zc) * ZH;
      var g = PK ? 1 / (1 - (d - (z - F.zc) * 0.35) * PK) : 1; // nearer (and lower) points draw a little larger
      return [F.ox + sx * F.k * g, F.cy + sy * F.k * g];
    }
    function poly(pts) { ctx.beginPath(); pts.forEach(function (p, i) { var q = P(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }
    function line(a, b) { var A = P(a[0], a[1], a[2]), B = P(b[0], b[1], b[2]); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); }
    function onTop(text, x, y, z, size, col, weight, maxW) {
      var O = P(x, y, z), A = P(x + 1, y, z), B = P(x, y + 1, z);
      ctx.save(); ctx.setTransform(dpr * (A[0] - O[0]), dpr * (A[1] - O[1]), dpr * (B[0] - O[0]), dpr * (B[1] - O[1]), dpr * O[0], dpr * O[1]);
      ctx.font = (weight || 500) + ' ' + size + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if (maxW) { var tw = ctx.measureText(text.toUpperCase()).width; if (tw > maxW) { size *= maxW / tw; ctx.font = (weight || 500) + ' ' + size + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; } } /* shrink to fit its zone */ ctx.fillStyle = col; ctx.textBaseline = 'middle'; ctx.fillText(text.toUpperCase(), 0, 0); ctx.restore();
    }
    function box(x, y, w, d, z0, h, top, s1, s2, edge) {
      poly([[x, y + d, z0], [x + w, y + d, z0], [x + w, y + d, z0 + h], [x, y + d, z0 + h]]); ctx.fillStyle = s1; ctx.fill(); ctx.strokeStyle = edge; ctx.lineWidth = 1; ctx.lineJoin = 'round'; ctx.stroke();
      var sx = !PK ? x + w : x + w < S / 2 ? x + w : x > S / 2 ? x : null; // the side facing the camera (with perspective: the inner side; none when the camera is level with it)
      if (sx != null) { poly([[sx, y, z0], [sx, y + d, z0], [sx, y + d, z0 + h], [sx, y, z0 + h]]); ctx.fillStyle = s2; ctx.fill(); ctx.stroke(); }
      poly([[x, y, z0 + h], [x + w, y, z0 + h], [x + w, y + d, z0 + h], [x, y + d, z0 + h]]); ctx.fillStyle = top; ctx.fill(); ctx.stroke();
    }
    function lattice(z, n, col, alpha, dots) {
      ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = 0.9; // Aquila's lattice: a sparse grid, 0.9 strokes
      for (var i = 1; i < n; i++) { line([S * i / n, 0, z], [S * i / n, S, z]); line([0, S * i / n, z], [S, S * i / n, z]); }
      if (dots) { ctx.fillStyle = '#D24A2F'; for (var a = 0; a <= n; a++) for (var b = 0; b <= n; b++) { if ((a === 0 || a === n) && (b === 0 || b === n)) continue; var q = P(S * a / n, S * b / n, z); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1.3, 0.42 * F.k), 0, 7); ctx.fill(); } } // dots on every crossing, edges too, not the corners
      ctx.restore();
    }
    function sideLattice(z, n, col, alpha) { // the two visible sides: a post at every grid line
      ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = 0.9;
      var sx = !PK ? S : null, k; // the right side faces the camera at the angled views (with perspective the sides are near edge-on)
      for (k = 1; k < n; k++) line([S * k / n, S, z], [S * k / n, S, z + T]); // front side
      if (sx != null) { for (k = 1; k < n; k++) line([S, S * k / n, z], [S, S * k / n, z + T]); } // right side
      ctx.restore();
    }
    function wire(x, y, w, d, z0, h, col) { // all twelve edges of a box, hidden ones included (the exploded-stack look)
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.lineJoin = 'round';
      [[0, 0], [w, 0], [w, d], [0, d]].forEach(function (c, i, a) { var n2 = a[(i + 1) % 4]; line([x + c[0], y + c[1], z0], [x + n2[0], y + n2[1], z0]); line([x + c[0], y + c[1], z0 + h], [x + n2[0], y + n2[1], z0 + h]); line([x + c[0], y + c[1], z0], [x + c[0], y + c[1], z0 + h]); });
      ctx.restore();
    }
    function shell(id, z, on) { // the layer's glass shell, drawn over its contents
      var orange = id === 'plane', zt = z + T + XH, col = orange ? mix('#D24A2F', '#D24A2F', 0.4 + 0.6 * on) : mix('#3A3C39', '#8E8B86', 0.3 + 0.5 * on);
      ctx.save();
      poly([[0, S, z], [S, S, z], [S, S, zt], [0, S, zt]]); ctx.fillStyle = orange ? 'rgba(210,74,47,0.05)' : 'rgba(200,200,190,0.025)'; ctx.fill();
      poly([[S, 0, z], [S, S, z], [S, S, zt], [S, 0, zt]]); ctx.fillStyle = orange ? 'rgba(210,74,47,0.035)' : 'rgba(200,200,190,0.018)'; ctx.fill();
      poly([[0, 0, zt], [S, 0, zt], [S, S, zt], [0, S, zt]]); ctx.fillStyle = orange ? 'rgba(210,74,47,0.03)' : 'rgba(200,200,190,0.015)'; ctx.fill();
      ctx.restore();
      wire(0, 0, S, S, z, T + XH, col);
    }
    /* exploded style (matches the "Exploded Stack" reference): a black floor, a thin wireframe shell with every edge,
       translucent blocks with their names printed on top; the control plane is the same build in orange, its shell tinted */
    var XPARTS = {
      agents: ZONES.map(function (zn) { return [zn[0], zn[1], zn[2], zn[3], zn[4], zn[5]]; }),
      plane: BLOCKS.map(function (b, i) { return [b[0], b[1], b[2], b[3], b[5], BLOCK_IDS[i]]; }),
      systems: SYS.map(function (b, i) { return [b[0], b[1], b[2], b[3], b[5], SYS_IDS[i]]; })
    };
    function nameOn(text, x, y, w, d, z, col) { // printed on a block's top face, along its longer side
      var alongY = d > w, cx = x + w / 2, cy = y + d / 2, O = P(cx, cy, z), A = alongY ? P(cx, cy - 1, z) : P(cx + 1, cy, z), B = alongY ? P(cx + 1, cy, z) : P(cx, cy + 1, z);
      var label = text.toUpperCase(), size = 3.4;
      ctx.save(); ctx.setTransform(dpr * (A[0] - O[0]), dpr * (A[1] - O[1]), dpr * (B[0] - O[0]), dpr * (B[1] - O[1]), dpr * O[0], dpr * O[1]);
      ctx.font = '500 ' + size + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.08em';
      var room = (alongY ? d : w) - 3, tw = ctx.measureText(label).width; if (tw > room) { size *= room / tw; ctx.font = '500 ' + size + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; }
      ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, 0); ctx.restore();
    }
    function xrFaces(x, y, w, d, z, h, fill) { // the three faces toward the viewer
      ctx.fillStyle = fill;
      poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]); ctx.fill();
      poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]); ctx.fill();
      poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]); ctx.fill();
    }
    function xrLayer(id, z, on, act) {
      var orange = id === 'plane', zb = z + T, H = XH;
      poly([[0, 0, zb], [S, 0, zb], [S, S, zb], [0, S, zb]]); ctx.fillStyle = '#050505'; ctx.fill(); // the black floor
      var RISE = { agents: [10, 10, 10, 10, 10], plane: [11, 22, 8, 25, 8], systems: [12, 12, 12] }[id];
      XPARTS[id].map(function (b, i) { return b.concat([i]); }).sort(function (p, q) { return (p[0] + p[1]) - (q[0] + q[1]); }).forEach(function (b) {
        var hv = hoverItem === b[5];
        ctx.save(); ctx.globalAlpha *= 0.9;
        xrFaces(b[0], b[1], b[2], b[3], zb, H, orange ? (hv ? 'rgba(210,74,47,0.5)' : 'rgba(210,74,47,0.3)') : (hv ? 'rgba(210,74,47,0.16)' : 'rgba(58,62,58,0.35)'));
        ctx.restore();
        wire(b[0], b[1], b[2], b[3], zb, H, hv ? '#D24A2F' : orange ? '#D24A2F' : '#4A4F4A');
        tag(b[4], b[0] + b[2] / 2, id === 'agents' ? b[1] : b[1] + b[3] / 2, zb + H, popOf(id, b[6]), RISE[b[6]], hv); // names as tags pointing down at the block, like the current look
        if (act(id)) items.push({ id: b[5], poly: boxPoly(b[0], b[1], b[2], b[3], zb, H) });
      });
      if (orange) { ctx.save(); xrFaces(0, 0, S, S, zb, H, 'rgba(210,74,47,0.08)'); ctx.restore(); } // the control plane's shell carries a light orange tint
      ctx.save(); ctx.globalAlpha *= orange ? 0.55 : 0.4; wire(0, 0, S, S, zb, H, orange ? '#D24A2F' : '#535855'); ctx.restore(); // the shell
    }
    function xrGuides(zUp, zDown) { // dotted guides with arrowheads between two layers, at the left and right corners
      ctx.save(); ctx.strokeStyle = '#535855'; ctx.fillStyle = '#535855'; ctx.lineWidth = 1; ctx.setLineDash([2, 4]);
      [[0, S], [S, 0]].forEach(function (c) {
        var a = P(c[0], c[1], zUp + T), b = P(c[0], c[1], zDown + T + XH);
        ctx.beginPath(); ctx.moveTo(a[0], a[1] + 12); ctx.lineTo(b[0], b[1] - 12); ctx.stroke();
        ctx.save(); ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(b[0] - 3.5, b[1] - 18); ctx.lineTo(b[0] + 3.5, b[1] - 18); ctx.lineTo(b[0], b[1] - 11); ctx.fill();
        ctx.beginPath(); ctx.moveTo(a[0] - 3.5, a[1] + 18); ctx.lineTo(a[0] + 3.5, a[1] + 18); ctx.lineTo(a[0], a[1] + 11); ctx.fill(); ctx.restore();
      });
      ctx.restore();
    }
    function plate(id, z, on) {
      var orange = id === 'plane', hv = cur['hov_' + id];
      if (XR) { poly([[0, 0, z + T], [S, 0, z + T], [S, S, z + T], [0, S, z + T]]); ctx.fillStyle = orange ? 'rgba(80,24,14,0.55)' : 'rgba(12,13,12,0.75)'; ctx.fill(); return; } // xray: a floor only; the shell comes after the contents
      var edge = orange ? mix('#D24A2F', '#D24A2F', 0.35 + 0.65 * Math.max(on, hv)) : mix('#2E302E', '#8E8B86', Math.max(on * 0.5, hv));
      xrFaces(0, 0, S, S, z, T, '#050505'); // the exploded look's base: a black slab...
      if (orange) xrFaces(0, 0, S, S, z, T, 'rgba(210,74,47,0.08)'); // (the control plane's carries a light orange tint)
      ctx.save(); ctx.globalAlpha *= orange ? 0.55 + 0.45 * Math.max(on, hv) : 0.4 + 0.4 * Math.max(on * 0.5, hv); wire(0, 0, S, S, z, T, orange ? '#D24A2F' : '#535855'); ctx.restore(); // ...outlined on every edge, hidden ones included
      var n = 12, col = orange ? '#D24A2F' : '#4A4C48', al = orange ? 0.7 : 0.9;
      /* lattice retired 2026-10-13: plain slabs, like the exploded look */
    }
    function tet(x, y, z, r, spin, col, a) {
      var c = P(x, y, z), rr = r * F.k, V = [[0, -1.7], [1.1 * Math.cos(spin), 0.4], [-1.1 * Math.cos(spin), 0.4], [0.5 * Math.sin(spin), 0.05]].map(function (v) { return [c[0] + v[0] * rr, c[1] + v[1] * rr]; });
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.beginPath();
      [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]].forEach(function (e) { ctx.moveTo(V[e[0]][0], V[e[0]][1]); ctx.lineTo(V[e[1]][0], V[e[1]][1]); }); ctx.stroke(); ctx.restore();
    }
    /* our own drawings of what runs in each zone (screen-space line icons standing on the plane) */
    function glyph(kind, x, y, z, s, col) {
      var c = P(x, y, z), u = s * F.k * 0.72; /* a glyph is about 10 units across: ~4 plane units */ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.1; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      var L = function (pts, close) { ctx.beginPath(); pts.forEach(function (p, i) { var X = c[0] + p[0] * u, Y = c[1] + p[1] * u; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }); if (close) ctx.closePath(); ctx.stroke(); };
      if (kind === 'wheel') { // a container: a hexagon with a hub and spokes
        var hex = []; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; hex.push([4.2 * Math.cos(a), -4.2 + 4.2 * Math.sin(a)]); } L(hex, true);
        ctx.beginPath(); ctx.arc(c[0], c[1] - 4.2 * u, 1.3 * u, 0, 7); ctx.stroke();
        for (var j = 0; j < 6; j += 2) { var b = Math.PI / 2 + j * Math.PI / 3; L([[1.3 * Math.cos(b), -4.2 + 1.3 * Math.sin(b)], [3.3 * Math.cos(b), -4.2 + 3.3 * Math.sin(b)]]); }
      } else if (kind === 'func') { // a serverless function: a small open cube
        L([[-3.5, -1.5], [0, 0], [3.5, -1.5], [3.5, -6], [0, -7.5], [-3.5, -6]], true); L([[-3.5, -6], [0, -4.5], [3.5, -6]]); L([[0, -4.5], [0, 0]]);
      } else if (kind === 'cloud') { // a serverless platform: a cloud
        var B = function (pts) { return pts.map(function (q) { return [c[0] + q[0] * u, c[1] + q[1] * u]; }); }, Q = B([[-5, -0.8], [-7.2, -0.8], [-6.8, -4.6], [-3.9, -4.2], [-3.6, -7.6], [1.6, -8.2], [2.5, -5], [5.8, -5.6], [6.8, -0.8], [4.6, -0.8]]);
        ctx.beginPath(); ctx.moveTo(Q[0][0], Q[0][1]); ctx.bezierCurveTo(Q[1][0], Q[1][1], Q[2][0], Q[2][1], Q[3][0], Q[3][1]); ctx.bezierCurveTo(Q[4][0], Q[4][1], Q[5][0], Q[5][1], Q[6][0], Q[6][1]); ctx.bezierCurveTo(Q[7][0], Q[7][1], Q[8][0], Q[8][1], Q[9][0], Q[9][1]); ctx.closePath(); ctx.stroke();
      } else if (kind === 'window') { // a SaaS app: a window with a title bar
        L([[-5, -8], [5, -8], [5, 0], [-5, 0]], true); L([[-5, -6], [5, -6]]); L([[-3, -3.5], [2, -3.5]]); L([[-3, -1.8], [0.5, -1.8]]);
      } else if (kind === 'laptop') {
        L([[-4.5, -8], [4.5, -8], [4.5, -2.5], [-4.5, -2.5]], true); L([[-6, 0], [6, 0], [4.5, -2.5], [-4.5, -2.5]], true);
      } else if (kind === 'monitor') {
        L([[-6, -11], [6, -11], [6, -3], [-6, -3]], true); L([[0, -3], [0, 0]]); L([[-2.5, 0], [2.5, 0]]);
      }
      ctx.restore();
    }
    function streak(a, b, phase, period, col, head, alpha) {
      var u = ((clock + phase) % period) / 0.9; if (u > 1 || alpha < 0.02) return;
      var A = [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * u; }), B = [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * Math.max(0, u - 0.18); });
      var pA = P(A[0], A[1], A[2]), pB = P(B[0], B[1], B[2]); ctx.save(); ctx.globalAlpha *= Math.pow(Math.sin(Math.PI * u), 0.6) * alpha;
      ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(pB[0], pB[1]); ctx.lineTo(pA[0], pA[1]); ctx.stroke();
      ctx.fillStyle = head; ctx.beginPath(); ctx.arc(pA[0], pA[1], 1.8, 0, 7); ctx.fill(); ctx.restore();
    }
    function lane(a, b) { ctx.save(); ctx.strokeStyle = '#4A4C48'; ctx.lineWidth = 1; ctx.setLineDash([2, 4]); line(a, b); ctx.restore(); }
    function cvx(pts) { // convex hull of screen points (for a block's hover outline)
      pts = pts.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      var cr = function (o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }, lo = [], up = [];
      pts.forEach(function (p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
      pts.slice().reverse().forEach(function (p) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); });
      return lo.slice(0, -1).concat(up.slice(0, -1));
    }
    function boxPoly(x, y, w, d, z0, h) { var c = []; [0, 1].forEach(function (i) { [0, 1].forEach(function (j) { [0, 1].forEach(function (k) { c.push(P(x + i * w, y + j * d, z0 + k * h)); }); }); }); return cvx(c); }
    function rectPoly(x, y, w, d, z) { return [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]].map(function (q) { return P(q[0], q[1], q[2]); }); }
    function hull(z, head) { return [[0, 0, z], [S, 0, z], [S, 0, z + T + head], [0, 0, z + T + head], [0, S, z + T + head], [0, S, z], [S, S, z], [S, 0, z]].map(function (p) { return P(p[0], p[1], p[2]); }); }

    function layer(id, fn) { // draw a layer at its own opacity: full when focused, faint as context
      var on = ALL ? 1 : Math.max(cur['on_' + id], ov), a = 0.14 + 0.86 * on + 0.15 * cur['hov_' + id] * (1 - on); /* during the intro every layer is fully lit */
      ctx.save(); ctx.globalAlpha = Math.min(1, a); fn(on); ctx.restore();
    }
    /* titles: once a layer is settled in focus, each part's title pops up into the air on a thin stem and turns to face you */
    var tags = [];
    function popOf(id, i) { if (ALL) return 1; return Math.max(0, Math.min(1, cur['pop_' + id] * 1.3 - i * 0.06)); } // a gentle ripple across the parts
    function smooth(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; } // ease in and out, no overshoot
    function tag(text, x, y, z, p, rise, hv) { if (p > 0.01) tags.push([text, x, y, z, p, rise, hv]); }
    function drawTags() {
      tags.forEach(function (t) {
        var p = t[4], A = P(t[1], t[2], t[3]), top = A[1] - t[5] * F.k * smooth(p);
        var sc = ALL ? F.k / 4.5 : 1, fs = ALL ? 12 * sc : Math.max(9, Math.min(12, 3.3 * F.k)), label = t[0].toUpperCase(); /* figure mode: tags scale with the drawing */
        ctx.save(); ctx.globalAlpha = smooth(p);
        ctx.font = '500 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.06em';
        var w = ctx.measureText(label).width + 14 * sc, h = fs + 9 * sc, x0 = Math.round(A[0] - w / 2) + 0.5, y0 = Math.round(top - h) + 0.5;
        ctx.strokeStyle = t[6] ? '#D24A2F' : '#6E6B66'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(A[0], y0 + h); ctx.stroke(); // stem
        ctx.fillStyle = '#D24A2F'; ctx.beginPath(); ctx.arc(A[0], A[1], 1.7, 0, 7); ctx.fill(); // where it stands
        ctx.fillStyle = '#0A0A0A'; ctx.fillRect(x0, y0, w, h); ctx.strokeStyle = t[6] ? '#D24A2F' : '#3A3D3A'; ctx.strokeRect(x0, y0, w, h);
        var mt = ctx.measureText(label); ctx.fillStyle = WHITE; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(label, A[0], y0 + (h + mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2);
        ctx.restore();
      });
    }
    /* the layer's own name: a larger orange tag that rises off the layer's left corner on a stem and points down at it */
    function layerTag(zTop, stemOnly, id) {
      id = id || focus; var p = ALL ? 1 : smooth(cur['pop_' + id] || 0); if (p < 0.01 || !opts.layerNames || !opts.layerNames[id] || (root.getAttribute('data-place') || 'e') !== 'e') return; // only in the tag placement (prototype switcher)
      var tc = opts.tagCfg || { x: 49, y: 0, rise: 28, align: 0.5 }, A = P(tc.x, tc.y, zTop); // where the tag stands on the layer (plane units, 0-100), tunable from the page // just along the far-left edge from the back corner: the highest point of the layer, so the tag floats above everything on it
      var sc = ALL ? F.k / 4.5 : 1, fs = ALL ? 17 * sc : Math.max(13, Math.min(17, 4.4 * F.k)), label = opts.layerNames[id].toUpperCase();
      ctx.save(); ctx.globalAlpha = p; ctx.font = '500 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.08em';
      var w = ctx.measureText(label).width + 28 * sc, h = fs + 18 * sc, nib = 7 * sc, tip = A[1] - tc.rise * F.k * p, x0 = Math.round(Math.max(6, Math.min(W - w - 6, A[0] - w * tc.align))) + 0.5, y0 = Math.round(Math.max(6, tip - nib - h)) + 0.5; tip = Math.max(tip, y0 + h + nib); // never past the top of the frame
      if (stemOnly) { ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(A[0], tip); ctx.stroke(); ctx.fillStyle = '#D24A2F'; ctx.beginPath(); ctx.arc(A[0], A[1], 2.6, 0, 7); ctx.fill(); ctx.restore(); return; } // the stem is drawn first, so the layer's blocks pass in front of it
      ctx.fillStyle = '#D24A2F'; ctx.strokeStyle = '#D24A2F'; ctx.lineWidth = 1; // the solid orange of the site's CTA buttons (Get a Demo)
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.lineTo(x0 + w, y0 + h); ctx.lineTo(A[0] + nib, y0 + h); ctx.lineTo(A[0], tip); ctx.lineTo(A[0] - nib, y0 + h); ctx.lineTo(x0, y0 + h); ctx.closePath(); ctx.fill(); ctx.stroke(); // the tag, with a point aimed down at the layer
      var mt = ctx.measureText(label); ctx.fillStyle = WHITE; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(label, x0 + 14 * sc, y0 + (h + mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2); // caps centered by their real height
      ctx.restore();
    }
    function flat(p, fn) { } // names are no longer printed on the surfaces: the floating tags are the only labels
    /* two background agents (tetrahedra) that roam like Roombas, as in the products illustration above:
       straight runs, bump, pause, turn. They keep out of the layer in view (its outline plus a margin) and stay on the stage. */
    function segDist(px, py, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l)) : 0; return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy); }
    function roam() {
      if (showAllMode()) return;
      var zf = ({ agents: zOf(Z.agents), plane: zOf(Z.plane), systems: zOf(Z.systems) })[focus], hull = boxPoly(0, 0, S, S, zf, T + XH + 14), margin = 26, br = 9;
      function blocked(x, y) {
        if (x < br + 6 || y < br + 6 || x > W - br - 6 || y > H - br - 6) return true;
        if (inPoly(x, y, hull)) return true;
        for (var i = 0; i < hull.length; i++) if (segDist(x, y, hull[i], hull[(i + 1) % hull.length]) < margin) return true;
        return false;
      }
      if (!bots) {
        bots = [];
        for (var b = 0; b < 2; b++) {
          for (var tries = 0, x0 = 20, y0 = 20; tries < 400; tries++) { x0 = Math.random() * W; y0 = Math.random() * H; if (!blocked(x0, y0)) break; }
          bots.push({ x: x0, y: y0, a: Math.random() * Math.PI * 2, spin: Math.random() * 6, pause: 0, speed: 26 + b * 8 });
        }
      }
      var dt = Math.min(0.05, Math.max(0, clock - lastClock)); lastClock = clock; if (reduce) dt = 0;
      bots.forEach(function (bt, bi) {
        if (blocked(bt.x, bt.y)) { for (var t2 = 0; t2 < 400; t2++) { var nx0 = Math.random() * W, ny0 = Math.random() * H; if (!blocked(nx0, ny0)) { bt.x = nx0; bt.y = ny0; break; } } } // the layer moved under it: hop to a free spot
        if (bt.pause > 0) { bt.pause -= dt; bt.a += bt.turn * dt / 0.45; } // turning on the spot after a bump
        else {
          var nx = bt.x + Math.cos(bt.a) * bt.speed * dt, ny = bt.y + Math.sin(bt.a) * bt.speed * dt;
          if (blocked(nx, ny)) { bt.pause = 0.45; bt.turn = (Math.PI * 0.6 + Math.random() * Math.PI * 0.8) * (Math.random() < 0.5 ? -1 : 1); }
          else { bt.x = nx; bt.y = ny; if (Math.random() < 0.004) bt.a += (Math.random() - 0.5) * 0.8; }
        }
        bt.spin += dt * (bt.pause > 0 ? 2.4 : 0.9);
        var V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], s1 = Math.sin(bt.spin), c1 = Math.cos(bt.spin), s2 = Math.sin(bt.spin * 0.7 + bi), c2 = Math.cos(bt.spin * 0.7 + bi);
        var Q = V.map(function (v) { var x = v[0] * c1 - v[2] * s1, z = v[0] * s1 + v[2] * c1, y = v[1] * c2 - z * s2; return [bt.x + x * br * 0.62, bt.y + y * br * 0.62]; });
        ctx.save(); ctx.strokeStyle = '#8E8B86'; ctx.globalAlpha = 0.55; ctx.lineWidth = 1; ctx.lineJoin = 'round'; ctx.beginPath();
        [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].forEach(function (e) { ctx.moveTo(Q[e[0]][0], Q[e[0]][1]); ctx.lineTo(Q[e[1]][0], Q[e[1]][1]); });
        ctx.stroke(); ctx.restore();
      });
    }
    function showAllMode() { return !!opts.showAll; }
    function draw() {
      if (!canvas.clientWidth) return; fit();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); hits = []; items = []; tags = [];
      var settled = ov < 0.05, act = function (id) { return settled && focus === id && cur['on_' + id] > 0.9; };
      /* roam(); background agents removed 2026-10-13: they read as haphazard here */
      var zS = zOf(Z.systems) + 4 * cur.hov_systems, zP = zOf(Z.plane) + 4 * cur.hov_plane, zA = zOf(Z.agents) + 4 * cur.hov_agents;
      var gw = BLOCKS[0], gwTop = function (i) { return [gw[0] + gw[2] / 2, gw[1] + 10 + i * 15, zP + T + (XR ? XH : CH)]; };
      var eng = BLOCKS.slice(2), sysTop = function (s) { return [s[0] + s[2] / 2, s[1] + s[3] / 2, zS + T + (XR ? XH : CH)]; };
      var laneA = function (x, y) { return XR ? 0 : Math.max(cur['on_' + x], cur['on_' + y]) * 0.85 + 0.1; }; // exploded style: dotted corner guides instead of lanes

      if (XR) { ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * Math.max(ov, 0.6); xrGuides(zA, zP); xrGuides(zP, zS); ctx.restore(); }
      var ZT = { agents: zA, plane: zP, systems: zS }, zFoc = ZT[focus] + T + (XR ? XH : CH); if (ALL) IDS.forEach(function (id) { layerTag(ZT[id] + T + (XR ? XH : CH), true, id); }); else layerTag(zFoc, true);
      layer('systems', function (on) {
        if (XR) { xrLayer('systems', zS, on, act); return; }
        plate('systems', zS, on);
        SYS.forEach(function (s, i) { var hv = hoverItem === SYS_IDS[i]; if (XR) wire(s[0], s[1], s[2], s[3], zS + T, s[4], hv ? '#D24A2F' : mix('#3A3C39', '#B5B2AC', on)); else { ctx.save(); ctx.globalAlpha *= 0.9; xrFaces(s[0], s[1], s[2], s[3], zS + T, CH, hv ? 'rgba(210,74,47,0.16)' : 'rgba(58,62,58,0.35)'); ctx.restore(); wire(s[0], s[1], s[2], s[3], zS + T, CH, hv ? '#D24A2F' : '#4A4F4A'); } /* translucent grey blocks, like the exploded look */ if (act('systems')) items.push({ id: SYS_IDS[i], poly: boxPoly(s[0], s[1], s[2], s[3], zS + T, CH) }); var pp = popOf('systems', i); flat(pp, function () { onTop(s[5], s[0] + 2, s[1] + s[3] / 2, zS + T + s[4], 3.3, mix('#6E6B66', WHITE, on)); }); /* small enough that SIEM & SOAR fits its block */ tag(s[5], s[0] + s[2] / 2, s[1] + s[3] / 2, zS + T + CH, pp, 12, hv); });
      });
      hits.push({ id: 'systems', poly: hull(zS, 22) });
      ctx.save(); ctx.globalAlpha = laneA('plane', 'systems');
      eng.forEach(function (e, i) { var a = [e[0] + e[2] / 2, e[1] + e[3] / 2, zP], b = sysTop(SYS[i]); lane(a, b);
        if (!reduce) { streak(a, b, i * 0.7, 2.4, SIG, SIGH, 0.95); streak(b, a, 1.2 + i * 0.5, 2.9, '#8E8B86', '#C9C6C0', 0.7); } });
      ctx.restore();

      layer('plane', function (on) {
        if (XR) { xrLayer('plane', zP, on, act); return; }
        plate('plane', zP, on);
        BLOCKS.forEach(function (b, i) {
          var hv = hoverItem === BLOCK_IDS[i]; ctx.save(); ctx.globalAlpha *= 0.9; xrFaces(b[0], b[1], b[2], b[3], zP + T, CH, hv ? 'rgba(210,74,47,0.5)' : 'rgba(210,74,47,0.3)'); ctx.restore(); wire(b[0], b[1], b[2], b[3], zP + T, CH, hv ? '#D24A2F' : '#D24A2F');
          if (act('plane')) items.push({ id: BLOCK_IDS[i], poly: boxPoly(b[0], b[1], b[2], b[3], zP + T, CH) });
          var lz = zP + T + CH;
          var pp = popOf('plane', i);
          flat(pp, function () { if (i === 0) onTop('Gateway', b[0] + 3, b[1] + b[3] - 5, lz, 4.4, WHITE); else if (i === 1) onTop('Governance', b[0] + 3, b[1] + b[3] / 2, lz, 4.4, WHITE); else onTop(b[5], b[0] + 2, b[1] + b[3] / 2, lz, 3.8, WHITE); });
          tag(b[5], b[0] + b[2] / 2, b[1] + b[3] / 2, lz, pp, [11, 22, 8, 25, 8][i], hv); // engine tags alternate heights so the full names don't overlap
        });
      });
      hits.push({ id: 'plane', poly: hull(zP, 20) });
      ctx.save(); ctx.globalAlpha = laneA('agents', 'plane');
      ZONES.forEach(function (zn, i) { var a = [zn[0] + zn[2] / 2, zn[1] + zn[3], zA], b = gwTop(Math.min(i, 4)); lane(a, b); if (!reduce) streak(a, b, i * 0.53, 2.2 + (i % 3) * 0.3, SIG, SIGH, 0.95); });
      ctx.restore();

      layer('agents', function (on) {
        if (XR) { xrLayer('agents', zA, on, act); return; }
        plate('agents', zA, on); var z = zA + T, ink = mix('#6E6B66', WHITE, 0.25 + 0.75 * on);
        ZONES.forEach(function (zn, i) {
          var hv = hoverItem === zn[5], x0 = zn[0], y0 = zn[1], zt = z + CH, zf = z + 0.5;
          /* each zone is an exploded-stack cube (same size, fill, opacity and edges as the Exploded style), with its agents and icons inside */
          if (act('agents')) items.push({ id: zn[5], poly: boxPoly(x0, y0, zn[2], zn[3], z, CH) });
          var pp = popOf('agents', i); tag(zn[4], zn[0] + zn[2] / 2, zn[1], zt, pp, 10, hv); // stands on the cube's top, at its back edge
          var cx = zn[0] + zn[2] / 2, cy = zn[1] + zn[3] / 2 + 2;
          if (zn[5] === 'containers') [-8, 0, 8].forEach(function (d) { glyph('wheel', cx + d, cy + 3, zf, 1, ink); });
          else if (zn[5] === 'serverless') [-8, 0, 8].forEach(function (d) { glyph('cloud', cx + d, cy + 3, zf, 1, ink); });
          else if (zn[5] === 'saas') { [-6, 6].forEach(function (d) { glyph('window', cx + d, cy, zf, 1, ink); glyph('window', cx + d, cy + 9, zf, 1, ink); }); }
          else if (zn[5] === 'endpoints') { glyph('laptop', cx - 6, cy + 3, zf, 1, ink); glyph('monitor', cx + 6, cy + 3, zf, 1, ink); }
          else for (var r = 0; r < 3; r++) for (var q = 0; q < 4; q++) tet(zn[0] + 6 + q * 5.2, zn[1] + 9 + r * 5.5, zf, 1.7, clock * 0.25 + r + q, ink, 0.35); // shadow agents: a ghosted crowd
          if (zn[5] !== 'shadow' && zn[5] !== 'endpoints') for (var k = 0; k < 3; k++) tet(zn[0] + 6 + k * 7, zn[1] + 8.5 + 0.8 * Math.sin(clock * 0.4 + i + k), zf, 1.9, clock * 0.3 + i + k, ink, 0.85); // agents
          box(zn[0] + zn[2] / 2 - 2, zn[1] + zn[3] - 5, 4, 4, zf, 2.5, '#D24A2F', '#D24A2F', '#D24A2F', '#D24A2F'); // the Alterion connector, inside at the front
          ctx.save(); ctx.globalAlpha *= 0.9; xrFaces(x0, y0, zn[2], zn[3], z, CH, hv ? 'rgba(210,74,47,0.16)' : 'rgba(58,62,58,0.35)'); ctx.restore();
          wire(x0, y0, zn[2], zn[3], z, CH, hv ? '#D24A2F' : '#4A4F4A');
        });
      });
      hits.push({ id: 'agents', poly: hull(zA, 24) });
      drawTags();
      var zF = ({ agents: zA, plane: zP, systems: zS })[focus] + T + (XR ? XH : CH), cs = [P(0, 0, zF), P(S, 0, zF), P(S, S, zF), P(0, S, zF)], back = cs.reduce(function (m, c) { return c[1] < m[1] ? c : m; });
      if (ALL) IDS.forEach(function (id) { layerTag(({ agents: zA, plane: zP, systems: zS })[id] + T + (XR ? XH : CH), false, id); }); else layerTag(zF);
      root.style.setProperty('--layer-x', back[0].toFixed(1) + 'px'); root.style.setProperty('--layer-y', back[1].toFixed(1) + 'px'); // the focused layer's far corner, for a title pinned to it

    }

    function targets() { IDS.forEach(function (id) { tgt['on_' + id] = id === focus ? 1 : 0; tgt['hov_' + id] = hover === id && id !== focus ? 1 : 0; }); tgt.fz = Z[focus]; }
    targets();
    var visible = true, last = performance.now();
    function loop(now) {
      var dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (introT0 != null && ov > 0) { var iu = Math.max(0, Math.min(1, (now - introT0) / INTRO)); ov = 1 - (iu < 0.5 ? 4 * iu * iu * iu : 1 - Math.pow(-2 * iu + 2, 3) / 2); if (iu >= 1) { ov = 0; if (opts.onIntro) opts.onIntro(); } }
      IDS.forEach(function (id) { var g = id === focus && ov < 0.05 ? 1 : 0; cur['pop_' + id] += Math.sign(g - cur['pop_' + id]) * Math.min(Math.abs(g - cur['pop_' + id]), reduce ? 1 : dt / 0.9); }); // titles rise over about 0.9s
      if (visible && canvas.clientWidth) { for (var k in tgt) cur[k] += (tgt[k] - cur[k]) * (reduce ? 1 : Math.min(1, dt * 6)); clock = now / 1000; draw(); }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(root);
      new IntersectionObserver(function (es) {
        var e = es[0];
        if (!e.isIntersecting && !reduce && !opts.showAll && (introT0 != null || ov < 1)) { // scrolled fully away: set the intro up again (whole stack, top layer next)
          ov = 1; introT0 = null; focus = opts.start || 'agents'; hoverItem = null; pinned = null; targets(); cur.fz = Z[focus]; IDS.forEach(function (id) { cur['on_' + id] = tgt['on_' + id]; cur['pop_' + id] = 0; });
          if (opts.onReset) opts.onReset();
        }
        if (!opts.showAll && introT0 == null && ov > 0 && e.intersectionRatio >= 0.4) introT0 = performance.now() + 450; // well in view: a beat, then settle
      }, { threshold: [0, 0.4, 0.7] }).observe(root);
    } else introT0 = performance.now();
    if (reduce && opts.onIntro) setTimeout(opts.onIntro, 0);

    function inPoly(x, y, ps) { var c = false; for (var i = 0, j = ps.length - 1; i < ps.length; j = i++) { if ((ps[i][1] > y) !== (ps[j][1] > y) && x < (ps[j][0] - ps[i][0]) * (y - ps[i][1]) / (ps[j][1] - ps[i][1]) + ps[i][0]) c = !c; } return c; }
    function hitTest(x, y) {
      for (var i = hits.length - 1; i >= 0; i--) { var h = hits[i];
        if (h.rect && x >= h.rect[0] && x <= h.rect[0] + h.rect[2] && y >= h.rect[1] && y <= h.rect[1] + h.rect[3]) return h.id; }
      var order = [focus].concat(IDS.filter(function (id) { return id !== focus; })); // the focused layer wins where layers overlap
      for (var o = 0; o < order.length; o++) for (var j = 0; j < hits.length; j++) if (hits[j].id === order[o] && hits[j].poly && inPoly(x, y, hits[j].poly)) return order[o];
      return null;
    }
    function local(e) { var r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function itemAt(x, y) { for (var i = items.length - 1; i >= 0; i--) if (inPoly(x, y, items[i].poly)) return items[i]; return null; }
    function setItem(it) {
      var id = it ? it.id : null; if (id === hoverItem) return; hoverItem = id;
      if (!opts.onItem) return;
      if (!it) { opts.onItem(null); return; }
      var xs = it.poly.map(function (q) { return q[0]; }), ys = it.poly.map(function (q) { return q[1]; });
      opts.onItem(id, { left: Math.min.apply(0, xs), right: Math.max.apply(0, xs), top: Math.min.apply(0, ys), bottom: Math.max.apply(0, ys), width: W, height: H });
    }
    canvas.addEventListener('pointermove', function (e) {
      if (document.documentElement.classList.contains('po-v2x')) { var pX = local(e), itX = itemAt(pX[0], pX[1]); if (itX && ['containers', 'serverless', 'saas', 'shadow', 'endpoints'].indexOf(itX.id) < 0) itX = null; pinned = null; setItem(itX); if (hover !== null) { hover = null; targets(); } canvas.style.cursor = itX ? 'pointer' : 'default'; return; } /* 2026-11-30 (user): on Extracted, layers and blocks show no hover state; only agents react */
      var p = local(e), it = itemAt(p[0], p[1]); if (it) pinned = null; if (it || !pinned) setItem(it); // a window opened from the panel stays until another part is hovered
      var id = it ? focus : hitTest(p[0], p[1]); canvas.style.cursor = (id && id !== focus) || it ? 'pointer' : 'default'; if (id !== hover) { hover = id; targets(); }
    });
    canvas.addEventListener('pointerleave', function () { hover = null; if (!pinned) setItem(null); targets(); canvas.style.cursor = 'default'; });
    canvas.addEventListener('click', function (e) { if (document.documentElement.classList.contains('po-v2x')) { var pE = local(e), iE = itemAt(pE[0], pE[1]); if (iE && ['containers', 'serverless', 'saas', 'shadow', 'endpoints'].indexOf(iE.id) > -1 && window.__poPickAgent) { var on = document.querySelector('.po-hx [data-hx-agent="' + iE.id + '"][aria-pressed="true"]'); window.__poPickAgent(on ? null : iE.id, true); } return; } /* 2026-11-30 (user): on Extracted a click on an agent opens its info on the left; layers do nothing */ var p = local(e), id = hitTest(p[0], p[1]); if (!id || id === focus) return; focus = id; pinned = null; setItem(null); targets(); if (opts.onSelect) opts.onSelect(id); });
    return {
      select: function (id) { if (IDS.indexOf(id) > -1) { focus = id; pinned = null; setItem(null); targets(); } },
      replay: function () { if (reduce) return; pinned = null; setItem(null); focus = opts.start || 'agents'; targets(); cur.fz = Z[focus]; IDS.forEach(function (id) { cur['on_' + id] = tgt['on_' + id]; cur['pop_' + id] = 0; }); ov = 1; introT0 = performance.now() + 350; }, // show the whole stack again, then settle
      light: function (id) { hoverItem = id || pinned; }, // highlight a part from outside (the panel's steps)
      showItem: function (id) { var it = null; items.forEach(function (x) { if (x.id === id) it = x; }); pinned = it ? id : null; hoverItem = '\u0000'; setItem(it); }, // open a part's info window from outside (the panel's steps); null closes it
      yaw: function (deg, persp) { setYaw(deg, persp); setItem(null); },
      style: function (exploded) { XR = !!exploded; T = XR ? 2 : 20; setYaw(XR ? 45 : (opts.yaw == null ? 45 : opts.yaw), XR ? false : opts.persp); pinned = null; setItem(null); draw(); }, // switch between the current look and the exploded-stack look
      settle: function () { ov = 0; introT0 = introT0 || 0; targets(); cur.fz = Z[focus]; IDS.forEach(function (id) { cur['on_' + id] = tgt['on_' + id]; cur['pop_' + id] = id === focus ? 1 : 0; }); draw(); }, // for review renders: jump to the settled view
      redraw: draw
    };
  }
  window.StackExplorer = { mount: mount };
})();

;
/* proto L19516 */
/* assets/product-overview/usecase-pockets.js?v=110924113c */
/* Use-case pockets for the product overview: one small looping isometric scene per use-case headline, in the house style
   (orange strokes, opaque rgb(210,74,47) fills, tetrahedron agents, lattices). Each one acts out its headline on its own:
   shadow   find and control shadow agents: a scan sweeps the plate, the ghost agents it passes turn solid and get tied to an owner
   endpoint secure agents on every endpoint: a laptop's actions run toward a target; a gate lets one through and blocks the next
   estate   control your entire agent estate: three separate estates below, one control plane above, signals fanning down to all
   drift    stop agent drift: an agent drifts off its path, a check snaps it back, it carries on
   risk     evaluate risk, ensure compliance: agents pass a scan gate; most are cleared with a check, the risky one is held back
   cost     optimize agent cost: work goes to a large model and the meter climbs, then routes to a small one and stays under the cap
   Markup: <canvas class="ucp" data-ucp="shadow|endpoint|estate|drift|risk|cost|control|predict|govern|improve" aria-hidden="true"></canvas>, sized by CSS.
   Starts itself, pauses off screen, draws one still frame under prefers-reduced-motion. */
(function () {
  var OR = '#D24A2F', HI = '#D24A2F', LAT = 'rgba(210,74,47,0.55)', FILL = 'rgb(210,74,47)', DIM = 'rgba(210,74,47,0.45)', GREY = '#6E6B66', SIG = '#D24A2F', HEAD = '#D24A2F';
  var cl = function (u) { return u < 0 ? 0 : u > 1 ? 1 : u; }, eo = function (u) { u = cl(u); return 1 - Math.pow(1 - u, 3); }, lerp = function (a, b, u) { return a + (b - a) * u; };
  var TV = [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]], TE = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];

  function G(c, sc, cy) { // isometric helpers for one canvas; sc scales the scene, cy sets its vertical center
    var ctx = c.getContext('2d'), g = { ctx: ctx };
    g.size = function () { var r = c.getBoundingClientRect(), px = Math.min(window.devicePixelRatio || 1, 2); if (!r.width) return false;
      var W = Math.round(r.width * px), H = Math.round(r.height * px); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      g.W = W; g.H = H; g.px = px; g.k = Math.min(W, H * 1.25) / 4.4 * (sc || 1); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); return true; };
    g.P = function (x, y, z) { return [g.W / 2 + (x - z) * 0.866 * g.k, g.H * (cy || 0.6) + (x + z) * 0.5 * g.k - y * g.k]; }; // y is up
    g.path = function (pts, close) { ctx.beginPath(); pts.forEach(function (p, i) { var q = g.P(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); if (close) ctx.closePath(); };
    g.line = function (a, b, col, lw, dash, alpha) { ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.strokeStyle = col; ctx.lineWidth = (lw || 1) * g.px; ctx.setLineDash((dash || []).map(function (d) { return d * g.px; })); g.path([a, b]); ctx.stroke(); ctx.restore(); };
    g.plate = function (cx, cz, w, d, y, h, lit, n) { // a slab with a lattice on top
      var x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2, t = y + h;
      ctx.lineJoin = 'round';
      [[[x0, y, z1], [x1, y, z1], [x1, t, z1], [x0, t, z1]], [[x1, y, z0], [x1, y, z1], [x1, t, z1], [x1, t, z0]]].forEach(function (f) { g.path(f, true); ctx.fillStyle = FILL; ctx.fill(); ctx.strokeStyle = OR; ctx.lineWidth = 1.1 * g.px; ctx.stroke(); });
      g.path([[x0, t, z0], [x1, t, z0], [x1, t, z1], [x0, t, z1]], true); ctx.fillStyle = FILL; ctx.fill();
      ctx.save(); ctx.strokeStyle = LAT; ctx.globalAlpha = lit == null ? 1 : lit; ctx.lineWidth = 0.7 * g.px; ctx.beginPath(); var N = n || 6;
      for (var i = 1; i < N; i++) { var a = g.P(lerp(x0, x1, i / N), t, z0), b = g.P(lerp(x0, x1, i / N), t, z1), c2 = g.P(x0, t, lerp(z0, z1, i / N)), d2 = g.P(x1, t, lerp(z0, z1, i / N)); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c2[0], c2[1]); ctx.lineTo(d2[0], d2[1]); }
      ctx.stroke(); ctx.restore();
      g.path([[x0, t, z0], [x1, t, z0], [x1, t, z1], [x0, t, z1]], true); ctx.strokeStyle = OR; ctx.lineWidth = 1.2 * g.px; ctx.stroke();
    };
    g.agent = function (x, y, z, r, spin, solid, alpha) { // a tetrahedron standing on (x, y, z); dashed and grey when not yet found
      var c0 = g.P(x, y + r * 0.9, z), R = r * g.k, a = 0.5, b = spin;
      var V = TV.map(function (v) { var X = v[0], Y = v[1], Z = v[2], t2; t2 = Y * Math.cos(a) - Z * Math.sin(a); Z = Y * Math.sin(a) + Z * Math.cos(a); Y = t2; t2 = X * Math.cos(b) + Z * Math.sin(b); Z = -X * Math.sin(b) + Z * Math.cos(b); X = t2; return [c0[0] + X * R, c0[1] - Y * R]; });
      ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.strokeStyle = solid ? HI : GREY; ctx.lineWidth = 1.1 * g.px; ctx.lineJoin = 'round'; ctx.setLineDash(solid ? [] : [2 * g.px, 2 * g.px]);
      if (solid) { ctx.beginPath(); ctx.moveTo(V[1][0], V[1][1]); ctx.lineTo(V[2][0], V[2][1]); ctx.lineTo(V[3][0], V[3][1]); ctx.closePath(); ctx.fillStyle = 'rgba(210,74,47,0.18)'; ctx.fill(); }
      ctx.beginPath(); TE.forEach(function (e) { ctx.moveTo(V[e[0]][0], V[e[0]][1]); ctx.lineTo(V[e[1]][0], V[e[1]][1]); }); ctx.stroke(); ctx.restore();
    };
    g.dot = function (p, r, col, alpha) { var q = g.P(p[0], p[1], p[2]); ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(q[0], q[1], r * g.px, 0, 7); ctx.fill(); ctx.restore(); };
    g.ring = function (p, r, col, alpha) { var q = g.P(p[0], p[1], p[2]); ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = 1.2 * g.px; ctx.beginPath(); ctx.ellipse(q[0], q[1], r * g.k, r * g.k * 0.5, 0, 0, 7); ctx.stroke(); ctx.restore(); };
    g.streak = function (a, b, u, col) { if (u <= 0 || u >= 1) return; var p = [0, 1, 2].map(function (i) { return lerp(a[i], b[i], u); }), q = [0, 1, 2].map(function (i) { return lerp(a[i], b[i], Math.max(0, u - 0.18)); }), al = Math.sin(Math.PI * u);
      g.line(q, p, col || SIG, 1.8, null, al); g.dot(p, 1.6, HEAD, al); };
    g.box = function (cx, cz, w, d, y, h, col) { // a small solid block (a target, a model, a system)
      var x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2, t = y + h; ctx.lineJoin = 'round';
      [[[x0, y, z1], [x1, y, z1], [x1, t, z1], [x0, t, z1]], [[x1, y, z0], [x1, y, z1], [x1, t, z1], [x1, t, z0]], [[x0, t, z0], [x1, t, z0], [x1, t, z1], [x0, t, z1]]].forEach(function (f) { g.path(f, true); ctx.fillStyle = FILL; ctx.fill(); ctx.strokeStyle = col || OR; ctx.lineWidth = 1.1 * g.px; ctx.stroke(); });
    };
    return g;
  }

  var SCENES = {
    shadow: { sc: 0.78, cy: 0.56, P: 7, still: 0.6, draw: function (g, u, t) {
      g.plate(0, 0, 2.6, 2.6, 0, 0.18, 0.8, 6);
      var y = 0.18, owner = [0, y, 0], spots = [[-0.8, -0.75], [0.15, -0.95], [0.85, -0.2], [0.75, 0.75], [-0.25, 0.85], [-0.95, 0.15]];
      var sweep = lerp(-1.6, 1.6, eo(u / 0.55)), fade = cl((u - 0.86) / 0.12);
      if (u < 0.6) g.line([sweep, y + 0.01, -1.3], [sweep, y + 0.01, 1.3], HI, 1.6, null, Math.sin(Math.PI * cl(u / 0.55))); // the scan line
      g.box(0, 0, 0.32, 0.32, y, 0.3, HI); // the owner
      spots.forEach(function (s, i) {
        var hit = cl((sweep - s[0] + 0.1) * 4) * (1 - fade), found = hit > 0.5;
        if (found) { var k = eo((hit - 0.5) * 2); g.line([0, y + 0.3, 0], [lerp(0, s[0], k), y + 0.05, lerp(0, s[1], k)], OR, 1, [2, 2], 0.9); }
        g.agent(s[0], y, s[1], 0.2, t * 0.6 + i, found, 0.55 + 0.45 * hit);
      });
    } },
    endpoint: { sc: 0.82, cy: 0.62, P: 6, still: 0.32, draw: function (g, u, t) {
      g.plate(-1.05, 0.15, 1.3, 1.0, 0, 0.12, 0.7, 4); // the laptop base
      var sx0 = -1.7, sx1 = -0.4, sz = -0.35; g.path([[sx0, 0.12, sz], [sx1, 0.12, sz], [sx1, 1.0, sz - 0.15], [sx0, 1.0, sz - 0.15]], true); g.ctx.fillStyle = FILL; g.ctx.fill(); g.ctx.strokeStyle = OR; g.ctx.lineWidth = 1.1 * g.px; g.ctx.stroke(); // its screen
      g.agent(-1.05, 0.12, 0.2, 0.18, t * 0.7, true, 1);
      g.box(1.3, 0.2, 0.5, 0.5, 0, 0.5, OR); // the target (data, a tool)
      var gx = 0.45; // the gate in the path
      var half = u < 0.5, v = half ? u / 0.5 : (u - 0.5) / 0.5, blocked = !half, flash = blocked ? Math.max(0, 1 - Math.abs(v - 0.55) * 6) : 0;
      g.line([gx, 0, 0.2], [gx, 0.75, 0.2], flash > 0 ? HI : OR, 1.3 + 2 * flash); g.line([gx - 0.25, 0.75, 0.2], [gx + 0.25, 0.75, 0.2], flash > 0 ? HI : OR, 1.3 + 2 * flash); g.line([gx - 0.25, 0, 0.2], [gx - 0.25, 0.75, 0.2], OR, 1.1); g.line([gx + 0.25, 0, 0.2], [gx + 0.25, 0.75, 0.2], OR, 1.1);
      g.line([-0.5, 0.2, 0.2], [1.05, 0.2, 0.2], DIM, 1, [2, 3]);
      if (!blocked) g.streak([-0.5, 0.2, 0.2], [1.05, 0.2, 0.2], v * 1.1, SIG); // allowed: it reaches the target
      else { var w = Math.min(v * 1.1, 0.55); if (v < 0.62) g.streak([-0.5, 0.2, 0.2], [1.05, 0.2, 0.2], w, SIG); if (flash > 0) g.ring([gx, 0.2, 0.2], 0.25 + 0.3 * (1 - flash), HI, flash); } // blocked: it stops at the gate
    } },
    estate: { sc: 0.78, cy: 0.42, P: 6, still: 0.5, draw: function (g, u, t) {
      var lows = [[-1.25, 0.55], [0, 1.1], [1.25, 0.55]];
      lows.forEach(function (l, i) { g.plate(l[0], l[1], 0.85, 0.85, -0.6, 0.1, 0.6, 3); g.agent(l[0] - 0.15, -0.5, l[1] - 0.1, 0.13, t * 0.6 + i, true, 0.9); g.agent(l[0] + 0.18, -0.5, l[1] + 0.12, 0.13, t * 0.6 + i + 2, true, 0.9); });
      lows.forEach(function (l) { g.line([0, 0.55, -0.3], [l[0], -0.5, l[1]], DIM, 1, [2, 3]); });
      g.plate(0, -0.3, 1.5, 1.0, 0.55, 0.14, 1, 5); // one control plane over all of them
      lows.forEach(function (l, i) { g.streak([0, 0.55, -0.3], [l[0], -0.5, l[1]], cl((u * 3 - i * 0.5) % 3), SIG); });
    } },
    drift: { sc: 0.85, cy: 0.55, P: 6, still: 0.45, draw: function (g, u, t) {
      g.plate(0, 0, 3.0, 1.6, 0, 0.12, 0.6, 6);
      var y = 0.12, z0 = 0.1; g.line([-1.4, y + 0.01, z0], [1.4, y + 0.01, z0], OR, 1.2, [3, 3]); // the path it should follow
      var x = lerp(-1.25, 1.25, u), off = u < 0.55 ? Math.pow(cl((u - 0.2) / 0.35), 2) * 0.55 : 0.55 * (1 - eo((u - 0.55) / 0.06)), snap = Math.max(0, 1 - Math.abs(u - 0.57) * 12);
      for (var k = 1; k <= 6; k++) { var uu = u - k * 0.03; if (uu < 0) break; var xo = lerp(-1.25, 1.25, uu), oo = uu < 0.55 ? Math.pow(cl((uu - 0.2) / 0.35), 2) * 0.55 : 0.55 * (1 - eo((uu - 0.55) / 0.06)); g.dot([xo, y + 0.02, z0 + oo], 1.3, HI, 0.5 - k * 0.07); } // its trail
      if (snap > 0) g.ring([x, y + 0.02, z0], 0.2 + 0.25 * (1 - snap), HI, snap);
      g.agent(x, y, z0 + off, 0.2, t * 0.8, off < 0.3, 1);
    } },
    risk: { sc: 0.85, cy: 0.6, P: 7, still: 0.4, draw: function (g, u, t) {
      g.plate(0, 0, 3.0, 1.4, 0, 0.12, 0.6, 6);
      var y = 0.12, gx = 0.1, z = 0.15;
      g.line([gx, y, z - 0.45], [gx, y + 0.9, z - 0.45], OR, 1.2); g.line([gx, y, z + 0.45], [gx, y + 0.9, z + 0.45], OR, 1.2); g.line([gx, y + 0.9, z - 0.45], [gx, y + 0.9, z + 0.45], OR, 1.2); // the scan gate
      for (var i = 0; i < 4; i++) {
        var p = (u * 1.4 - i * 0.28), risky = i === 2;
        if (p < 0 || p > 1.15) continue;
        var x = lerp(-1.4, 1.4, cl(p)), held = risky && x > gx - 0.05; if (held) x = gx - 0.05;
        var past = x >= gx, a = Math.min(1, p * 6, (1.15 - p) * 6);
        if (risky && held) { g.agent(x, y, z, 0.17, t * 0.5, false, a); g.ring([x, y + 0.02, z], 0.3, HI, 0.5 + 0.5 * Math.sin(t * 6)); }
        else { g.agent(x, y, z, 0.17, t * 0.6 + i, past, a); if (past) { var c = g.P(x, y + 0.55, z), ctx = g.ctx; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = HI; ctx.lineWidth = 1.4 * g.px; ctx.beginPath(); ctx.moveTo(c[0] - 4 * g.px, c[1]); ctx.lineTo(c[0] - 1 * g.px, c[1] + 3 * g.px); ctx.lineTo(c[0] + 5 * g.px, c[1] - 3 * g.px); ctx.stroke(); ctx.restore(); } } // cleared: a check
      }
    } },
    control: { sc: 0.95, cy: 0.58, P: 7, still: 0.7, draw: function (g, u, t) { // control all agents: one control block in the middle of the estate, ties reach each agent in turn and it comes under control
      g.plate(0, 0, 2.8, 2.0, 0, 0.14, 0.7, 6);
      var y = 0.14, spots = [[-1.05, -0.55], [0.95, -0.6], [1.05, 0.55], [-0.95, 0.6], [0.05, 0.85]];
      g.box(0, 0, 0.42, 0.42, y, 0.42, HI);
      spots.forEach(function (s, i) {
        var k = cl((u * 6 - i) ), tied = k > 0.5, reach = eo(Math.min(1, k * 2));
        if (k > 0) g.line([0, y + 0.42, 0], [lerp(0, s[0], reach), y + 0.05, lerp(0, s[1], reach)], tied ? OR : DIM, 1, [2, 2], 0.9);
        if (k > 0 && k < 1) g.streak([0, y + 0.42, 0], [s[0], y + 0.05, s[1]], k, SIG);
        g.agent(s[0], y, s[1], 0.19, t * 0.6 + i, tied, 0.6 + 0.4 * cl(k * 2));
      });
    } },
    predict: { sc: 0.95, cy: 0.56, P: 6, still: 0.4, draw: function (g, u, t) { // predict bad behavior: the path ahead forks, the bad branch is flagged before the agent gets there and it takes the safe one
      g.plate(0, 0, 3.0, 1.8, 0, 0.12, 0.6, 6);
      var y = 0.12, fx = 0.1, A = [-1.35, y + 0.01, 0.1], F = [fx, y + 0.01, 0.1], BAD = [1.3, y + 0.01, -0.6], OK = [1.3, y + 0.01, 0.6];
      g.line(A, F, OR, 1.2, [3, 3]); g.line(F, OK, OR, 1.2, [3, 3]); g.line(F, BAD, u > 0.35 ? HI : DIM, 1.2, [3, 3]);
      g.box(1.3, -0.6, 0.3, 0.3, y, 0.3, HI); g.box(1.3, 0.6, 0.3, 0.3, y, 0.3, OR);
      var warn = cl((u - 0.3) / 0.12), seen = u > 0.3;
      if (seen) { var r = 0.22 + 0.18 * (0.5 + 0.5 * Math.sin(t * 5)); g.ring([1.3, y + 0.02, -0.6], r, HI, 0.9 * warn); g.line(F, BAD, HI, 1.6, null, 0.35 * warn); }
      var p = u * 1.15, x, z;
      if (p < 0.5) { x = lerp(-1.35, fx, p / 0.5); z = 0.1; } else { var q = cl((p - 0.5) / 0.5); x = lerp(fx, 1.3, q); z = lerp(0.1, 0.6, q); }
      if (u > 0.08) g.streak(A, F, cl(u * 1.6), SIG);
      g.agent(x, y, z, 0.2, t * 0.8, true, 1);
    } },
    govern: { sc: 0.95, cy: 0.58, P: 7, still: 0.6, draw: function (g, u, t) { // set governance rules: a policy block writes the rule once, a ring carries it across the estate and every agent it passes falls under it
      g.plate(0, 0, 2.8, 2.0, 0, 0.14, 0.7, 6);
      var y = 0.14, spots = [[-1.05, -0.55], [0.95, -0.6], [1.0, 0.6], [-0.95, 0.65], [0.1, -0.1]];
      g.box(-0.05, 0.15, 0.36, 0.36, y, 0.5, HI);
      var R = eo(cl(u / 0.7)) * 1.75, fade = cl((u - 0.9) / 0.1);
      if (u < 0.9) { g.ring([-0.05, y + 0.02, 0.15], R, HI, 0.9 * (1 - cl((u - 0.7) / 0.2))); g.ring([-0.05, y + 0.02, 0.15], R * 0.72, OR, 0.5 * (1 - cl((u - 0.7) / 0.2))); }
      spots.forEach(function (s, i) { var d = Math.hypot(s[0] + 0.05, s[1] - 0.15), under = R > d && fade < 1; if (under) g.line([-0.05, y + 0.5, 0.15], [s[0], y + 0.05, s[1]], OR, 1, [2, 2], 0.7); g.agent(s[0], y, s[1], 0.18, t * 0.6 + i, under, 0.65 + 0.35 * (under ? 1 : 0)); });
    } },
    improve: { sc: 1.0, cy: 0.6, P: 8, still: 0.75, draw: function (g, u, t) { // improve agents: the agent runs through an eval loop; each pass sends a check back and the score climbs a step
      g.plate(0, 0, 3.0, 1.6, 0, 0.1, 0.5, 6);
      var y = 0.1, ax = -1.05, bx = 0.35; g.box(bx, 0, 0.55, 0.55, y, 0.6, OR); // the eval engine
      var steps = 4, i = Math.min(steps - 1, Math.floor(u * steps)), v = (u * steps) % 1;
      g.line([ax + 0.2, y + 0.18, -0.12], [bx - 0.3, y + 0.18, -0.12], DIM, 1, [2, 3]); g.line([bx - 0.3, y + 0.18, 0.14], [ax + 0.2, y + 0.18, 0.14], DIM, 1, [2, 3]);
      if (v < 0.5) g.streak([ax + 0.2, y + 0.18, -0.12], [bx - 0.3, y + 0.18, -0.12], v * 2, SIG); else g.streak([bx - 0.3, y + 0.18, 0.14], [ax + 0.2, y + 0.18, 0.14], (v - 0.5) * 2, HI);
      g.agent(ax, y, 0, 0.2, t * (0.5 + 0.15 * i), true, 1);
      var mx = 1.15, mz = -0.3, lvl = (i + (v > 0.95 ? 1 : 0)) / steps * 1.3 + 0.1, ctx = g.ctx;
      g.line([mx, y, mz], [mx, y + 1.4, mz], DIM, 3); g.line([mx, y, mz], [mx, y + lvl, mz], HI, 3);
      for (var k = 1; k <= steps; k++) g.line([mx - 0.12, y + k / steps * 1.3 + 0.1, mz], [mx + 0.12, y + k / steps * 1.3 + 0.1, mz], k <= i ? HI : DIM, 1.2);
      if (v > 0.5 && v < 0.95) { var c = g.P(ax, y + 0.6, 0); ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * (v - 0.5) / 0.45); ctx.strokeStyle = HI; ctx.lineWidth = 1.4 * g.px; ctx.beginPath(); ctx.moveTo(c[0] - 4 * g.px, c[1]); ctx.lineTo(c[0] - 1 * g.px, c[1] + 3 * g.px); ctx.lineTo(c[0] + 5 * g.px, c[1] - 3 * g.px); ctx.stroke(); ctx.restore(); }
    } },
    path: { sc: 1, cy: 0.56, P: 7, still: 0.3, draw: function (g, u, t) { // In the path (2026-11-03): agents | Alterion | systems in one row; actions travel through the control plane, one is stopped there
      var W = g.W, H = g.H, k = g.k, s = (W / 3) / (0.866 * k), L = Math.min(0.52 * H / k, 0.29 * W / (1.732 * k));
      var A = [-s / 2, 0, s / 2], C = [0, 0, 0], S = [s / 2, 0, -s / 2], h = L * 0.08, ty = h + L * 0.16;
      var at = function (o, dx, dz, y) { return [o[0] + dx * L, y, o[2] + dz * L]; };
      // rails between the three plates
      var hc = h * 3; g.line(at(A, 0.5, -0.5, h), at(C, -0.52, 0.52, hc), OR, 1.2, [4, 4], 0.75); g.line(at(C, 0.52, -0.52, hc), at(S, -0.5, 0.5, h), OR, 1.2, [4, 4], 0.75);
      var gc = g.P(C[0], 0, C[2]), gr = g.ctx.createRadialGradient(gc[0], gc[1], 0, gc[0], gc[1], L * k * 1.3); gr.addColorStop(0, 'rgba(210,74,47,0.22)'); gr.addColorStop(1, 'rgba(210,74,47,0)'); g.ctx.fillStyle = gr; g.ctx.fillRect(gc[0] - L * k * 1.4, gc[1] - L * k * 1.4, L * k * 2.8, L * k * 2.8); // the control plane glows
      g.plate(A[0], A[2], L, L, 0, h, 0.35, 5); g.plate(S[0], S[2], L, L, 0, h, 0.35, 5);
      g.plate(C[0], C[2], L * 1.05, L * 1.05, 0, hc, 1, 6);
      var cubes = [[-0.28, -0.22], [0.22, -0.28], [0, 0], [-0.22, 0.28], [0.28, 0.22]]; // the control plane's five parts
      cubes.forEach(function (q, i) { var on = 0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.3); g.box(C[0] + q[0] * L, C[2] + q[1] * L, L * 0.18, L * 0.18, hc, L * (0.16 + 0.05 * on), on > 0.7 ? HI : OR); });
      var AG = [[-0.26, -0.24], [0.24, -0.26], [0.02, 0.04], [-0.24, 0.26], [0.26, 0.22]];
      AG.forEach(function (q, i) { g.agent(A[0] + q[0] * L, h, A[2] + q[1] * L, L * 0.12, t * 0.55 + i * 1.7, true, 1); });
      var SY = [[-0.22, -0.2], [0.24, -0.1], [-0.04, 0.26]];
      SY.forEach(function (q) { g.box(S[0] + q[0] * L, S[2] + q[1] * L, L * 0.22, L * 0.22, h, L * 0.26, OR); });
      var mid = [C[0], hc + L * 0.24, C[2]];
      [0, 1, 2, 3].forEach(function (n) { // four actions per loop; the third is blocked at the control plane
        var w = (((u - n * 0.25) % 1) + 1) % 1 / 0.5; if (w >= 1) return;
        var a = AG[(n * 2) % 5], from = [A[0] + a[0] * L, h + L * 0.2, A[2] + a[1] * L], sy = SY[n % 3], to = [S[0] + sy[0] * L, h + L * 0.3, S[2] + sy[1] * L], blocked = n === 2;
        if (w < 0.45) g.streak(from, mid, w / 0.45, SIG);
        else if (w < 0.6) { var v = (w - 0.45) / 0.15; g.dot(mid, 2.2, blocked ? HI : HEAD, 1); g.ring([C[0], hc + 0.01, C[2]], L * (0.2 + 0.35 * v), blocked ? HI : OR, (1 - v) * (blocked ? 1 : 0.6)); }
        else if (!blocked) g.streak(mid, to, (w - 0.6) / 0.4, SIG);
        else if (w < 0.85) { var c = g.P(mid[0], mid[1], mid[2]), x = 5 * g.px, ctx = g.ctx; ctx.save(); ctx.globalAlpha = 1 - (w - 0.6) / 0.25; ctx.strokeStyle = HI; ctx.lineWidth = 1.6 * g.px; ctx.beginPath(); ctx.moveTo(c[0] - x, c[1] - x); ctx.lineTo(c[0] + x, c[1] + x); ctx.moveTo(c[0] + x, c[1] - x); ctx.lineTo(c[0] - x, c[1] + x); ctx.stroke(); ctx.restore(); }
      });
    } },
    cost: { sc: 0.8, cy: 0.58, P: 7, still: 0.8, draw: function (g, u, t) {
      g.plate(-0.2, 0, 2.6, 1.6, 0, 0.1, 0.5, 6);
      var y = 0.1; g.agent(-1.2, y, 0, 0.18, t * 0.6, true, 1);
      g.box(0.55, -0.45, 0.6, 0.6, y, 0.8, OR); g.box(0.55, 0.45, 0.35, 0.35, y, 0.3, HI); // a large model and a small one
      var routed = u > 0.45, i = Math.floor(u * 8), v = (u * 8) % 1;
      g.line([-1.0, y + 0.15, 0], [0.3, y + 0.4, -0.45], routed ? DIM : OR, 1, [2, 3]); g.line([-1.0, y + 0.15, 0], [0.4, y + 0.15, 0.45], routed ? OR : DIM, 1, [2, 3]);
      if (!routed) g.streak([-1.0, y + 0.15, 0], [0.3, y + 0.4, -0.45], v, SIG); else g.streak([-1.0, y + 0.15, 0], [0.4, y + 0.15, 0.45], v, SIG);
      // the spend meter, with its cap
      var mx = 1.45, mz = -0.1, cap = 1.05, lvl = u < 0.45 ? eo(u / 0.45) * 1.2 : lerp(1.2, 0.7, eo((u - 0.45) / 0.2)), ctx = g.ctx;
      g.line([mx, y, mz], [mx, y + 1.4, mz], DIM, 3);
      g.line([mx, y, mz], [mx, y + lvl, mz], lvl > cap ? HI : OR, 3);
      g.line([mx - 0.2, y + cap, mz], [mx + 0.2, y + cap, mz], HI, 1.2, [2, 2]);
    } }
  };

  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = [].map.call(document.querySelectorAll('canvas.ucp'), function (c) { var sc = SCENES[c.dataset.ucp]; return sc ? { c: c, sc: sc, g: G(c, sc.sc, sc.cy), vis: true } : null; }).filter(Boolean);
  if (!items.length) return;
  function paint(o, t) { if (!o.g.size()) return; var u = reduced ? o.sc.still : (t / o.sc.P) % 1; try { o.sc.draw(o.g, u, t); } catch (e) {} }
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { items.forEach(function (o) { if (o.c === e.target) o.vis = e.isIntersecting; }); }); }); items.forEach(function (o) { io.observe(o.c); }); }
  var t0 = performance.now();
  (function loop(now) { var t = (now - t0) / 1000; items.forEach(function (o) { if (o.vis) paint(o, reduced ? 0 : t); }); if (!reduced) requestAnimationFrame(loop); else setTimeout(function () { requestAnimationFrame(loop); }, 500); })(t0);
})();

;
/* proto L19712 */
/* assets/product-overview/wwd-pockets.js?v=20261111b */
/* What we do pockets (2026-11-10): four small looping isometric scenes for the "Every agent, under control." head cell.
   House style from the stack pocket: a dark slab with a grey grid, orange glass boxes with wireframe edges, tetrahedron agents
   (grey and dotted while unowned, orange once under control).
   sweep    a scan plane crosses the estate; each agent it passes gets caged and tied to one control block above
   gate     agents run three lanes into a glass gate; one is allowed through, one blocked, one lifted to review
   skyline  agents move across a 4 x 4 lattice; the cell under each one rises as a glass rack, then settles when it leaves
   orbit    agents circle a control tower; one drifts out and goes grey, a tether pulls it back into the ring
   tide     risk rises over the slab like water; owned agents stay dry on glass islands, one shadow agent gets lifted onto a new one (2026-11-11)
   field    shadow agents bend the grid into a well as they cross; passing the governance frame turns them orange and the grid relaxes (2026-11-11)
   crystal  governance grows cell by cell out of two owned agents and closes a glass cage around each shadow agent it reaches (2026-11-11)
   Markup: <canvas data-wwd-pocket aria-hidden="true"></canvas>, sized by CSS. The scene comes from data-pk on the closest [data-pk] ancestor.
   Pauses off screen; draws one still frame under prefers-reduced-motion. */
(function () {
  var OR = '#D24A2F', GLASS = 'rgba(210,74,47,0.14)', GLASS_TOP = 'rgba(210,74,47,0.24)', GHOST = '#6E6B66',
      SLAB_TOP = '#0f100f', SLAB_L = '#0b0c0b', SLAB_R = '#090a09', GRID = 'rgba(130,136,130,0.22)', EDGE = 'rgba(120,126,120,0.5)';
  var cl = function (u) { return u < 0 ? 0 : u > 1 ? 1 : u; }, eo = function (u) { u = cl(u); return 1 - Math.pow(1 - u, 3); },
      eio = function (u) { u = cl(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }, lerp = function (a, b, u) { return a + (b - a) * u; };
  var TV = [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]], TE = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];

  function G(c) {
    var ctx = c.getContext('2d'), g = { ctx: ctx, k: 1, W: 0, H: 0, px: 1, cy: 0.62, sc: 1 };
    // fit: the scene's bounds [x0, x1, y0, y1, z0, z1] are framed to fill the canvas with a margin
    g.size = function (bd) { var r = c.getBoundingClientRect(), px = Math.min(window.devicePixelRatio || 1, 2); if (!r.width || !r.height) return false;
      var W = Math.round(r.width * px), H = Math.round(r.height * px); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      var sx0 = 1e9, sx1 = -1e9, sy0 = 1e9, sy1 = -1e9;
      [bd[0], bd[1]].forEach(function (x) { [bd[2], bd[3]].forEach(function (y) { [bd[4], bd[5]].forEach(function (z) {
        var a = (x - z) * 0.866, b = (x + z) * 0.5 - y; sx0 = Math.min(sx0, a); sx1 = Math.max(sx1, a); sy0 = Math.min(sy0, b); sy1 = Math.max(sy1, b); }); }); });
      g.W = W; g.H = H; g.px = px; g.k = Math.min(W * 0.94 / (sx1 - sx0), H * 0.9 / (sy1 - sy0));
      g.ox = W / 2 - (sx0 + sx1) / 2 * g.k; g.oy = H / 2 - (sy0 + sy1) / 2 * g.k;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); return true; };
    g.P = function (x, y, z) { return [g.ox + (x - z) * 0.866 * g.k, g.oy + (x + z) * 0.5 * g.k - y * g.k]; };
    g.poly = function (pts, fill, stroke, lw, dash, alpha) { ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.beginPath();
      pts.forEach(function (p, i) { var q = g.P(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = (lw || 1) * g.px; ctx.setLineDash(dash ? dash.map(function (d) { return d * g.px; }) : []); ctx.stroke(); } ctx.restore(); };
    g.line = function (a, b, col, lw, dash, alpha) { ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; var A = g.P(a[0], a[1], a[2]), B = g.P(b[0], b[1], b[2]);
      ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.strokeStyle = col; ctx.lineWidth = (lw || 1) * g.px;
      ctx.setLineDash(dash ? dash.map(function (d) { return d * g.px; }) : []); ctx.stroke(); ctx.restore(); };
    // the dark slab: top at y = 0, a grid of n x m cells on top
    g.slab = function (a, b, t, n, m) {
      g.poly([[a, 0, -b], [a, 0, b], [a, -t, b], [a, -t, -b]], SLAB_R, EDGE, 1);
      g.poly([[-a, 0, b], [a, 0, b], [a, -t, b], [-a, -t, b]], SLAB_L, EDGE, 1);
      g.poly([[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b]], SLAB_TOP, EDGE, 1);
      for (var i = 1; i < n; i++) { var x = -a + 2 * a * i / n; g.line([x, 0, -b], [x, 0, b], GRID, 1); g.line([x, 0, b], [x, -t, b], GRID, 1); }
      for (var j = 1; j < m; j++) { var z = -b + 2 * b * j / m; g.line([-a, 0, z], [a, 0, z], GRID, 1); g.line([a, 0, z], [a, -t, z], GRID, 1); }
    };
    // an orange glass box: (x, z) is its center, w along x, d along z, from y0 up h; floors adds rack lines
    g.box = function (x, z, w, d, y0, h, alpha, floors) { if (h <= 0.001) return; alpha = alpha == null ? 1 : alpha;
      var x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y1 = y0 + h;
      g.line([x0, y0, z0], [x1, y0, z0], OR, 1, null, 0.28 * alpha); g.line([x0, y0, z0], [x0, y0, z1], OR, 1, null, 0.28 * alpha); g.line([x0, y0, z0], [x0, y1, z0], OR, 1, null, 0.28 * alpha); // back edges
      g.poly([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], GLASS, OR, 1, null, alpha);
      g.poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], GLASS, OR, 1, null, alpha);
      g.poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], GLASS_TOP, OR, 1, null, alpha);
      if (floors) for (var f = floors; f < h - 0.04; f += floors) { g.line([x1, y0 + f, z0], [x1, y0 + f, z1], OR, 1, null, 0.45 * alpha); g.line([x0, y0 + f, z1], [x1, y0 + f, z1], OR, 1, null, 0.45 * alpha); }
    };
    // a tetrahedron agent standing at (x, y, z)
    g.agent = function (x, y, z, r, rot, owned, alpha) { alpha = alpha == null ? 1 : alpha; var cs = Math.cos(rot), sn = Math.sin(rot);
      var v = TV.map(function (p) { var px = p[0] * cs - p[2] * sn, pz = p[0] * sn + p[2] * cs; return [x + px * r, y + (p[1] + 0.333) * r, z + pz * r]; });
      if (owned) { g.poly([v[1], v[2], v[3]], 'rgba(210,74,47,0.35)', null, 1, null, alpha); g.poly([v[0], v[1], v[2]], 'rgba(210,74,47,0.5)', null, 1, null, alpha); }
      TE.forEach(function (e) { g.line(v[e[0]], v[e[1]], owned ? OR : GHOST, owned ? 1.2 : 1, owned ? null : [2, 2], alpha); });
    };
    g.ring = function (x, y, z, r, col, lw, dash, alpha) { ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.beginPath();
      for (var i = 0; i <= 64; i++) { var a = i / 64 * Math.PI * 2, q = g.P(x + Math.cos(a) * r, y, z + Math.sin(a) * r); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }
      ctx.strokeStyle = col; ctx.lineWidth = (lw || 1) * g.px; ctx.setLineDash(dash ? dash.map(function (d) { return d * g.px; }) : []); ctx.stroke(); ctx.restore(); };
    g.dot = function (p, rad, col, alpha) { var q = g.P(p[0], p[1], p[2]); ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(q[0], q[1], rad * g.px, 0, Math.PI * 2); ctx.fill(); ctx.restore(); };
    g.cross = function (p, s, col, alpha) { var q = g.P(p[0], p[1], p[2]), d = s * g.px; ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = 1.6 * g.px;
      ctx.beginPath(); ctx.moveTo(q[0] - d, q[1] - d); ctx.lineTo(q[0] + d, q[1] + d); ctx.moveTo(q[0] + d, q[1] - d); ctx.lineTo(q[0] - d, q[1] + d); ctx.stroke(); ctx.restore(); };
    return g;
  }

  var SCENES = {
    sweep: { P: 7, bd: [-2.2, 2.2, -0.32, 2.2, -1.6, 1.6], still: 0.62, draw: function (g, u, t) {
      var a = 2.2, b = 1.6; g.slab(a, b, 0.32, 8, 6);
      var spots = [[-1.6, -0.9], [-1.0, 0.8], [-0.3, -0.2], [0.3, 1.1], [0.8, -1.1], [1.3, 0.3], [1.75, -0.4]];
      var sx = lerp(-a, a, eio(u / 0.72)), fade = 1 - cl((u - 0.86) / 0.12), C = [0, 1.75, 0];
      g.line([sx, 0.002, -b], [sx, 0.002, b], OR, 1.4, null, 1 * (u < 0.74 ? 1 : 0));
      var items = spots.map(function (s, i) { return { s: s, i: i, k: cl((sx - s[0]) / 0.5) * fade }; }).sort(function (p, q) { return (p.s[0] + p.s[1]) - (q.s[0] + q.s[1]); });
      items.forEach(function (o) { var s = o.s, k = o.k;
        g.agent(s[0], 0, s[1], 0.2, t * 0.7 + o.i, k > 0.4, 0.75 + 0.25 * k);
        g.box(s[0], s[1], 0.56, 0.56, 0, 0.62 * eo(k), k);
      });
      if (u < 0.74) g.poly([[sx, 0, -b], [sx, 0, b], [sx, 1.0, b], [sx, 1.0, -b]], 'rgba(210,74,47,0.08)', OR, 1, null, 0.8);
      items.forEach(function (o) { if (o.k > 0.5) { var p = [o.s[0], 0.62, o.s[1]]; g.line(p, C, OR, 1, [2, 3], 0.7 * o.k); } });
      g.box(0, 0, 0.42, 0.42, C[1] - 0.05, 0.42, 1, 0.14);
    } },
    gate: { P: 6, bd: [-2.4, 2.4, -0.3, 1.95, -1.2, 1.2], still: 0.48, draw: function (g, u, t) {
      var a = 2.4, b = 1.2, gx = 0.25; g.slab(a, b, 0.3, 10, 4);
      var lanes = [-0.6, 0, 0.6];
      lanes.forEach(function (z) { g.line([-a, 0.002, z], [a, 0.002, z], OR, 1, [3, 4], 0.35); });
      g.box(gx, 0, 0.5, 0.42, 1.55, 0.36, 1, 0.12); // review box above the gate
      var flash = 0, agents = [];
      lanes.forEach(function (z, i) { var v = (u + 1 - i / 3) % 1, x = lerp(-a + 0.2, a - 0.2, v), y = 0, owned = false, alpha = 1, mark = 0;
        var at = gx - 0.32, reach = (at - (-a + 0.2)) / ((a - 0.2) - (-a + 0.2));
        if (i === 0) { owned = v > reach; if (Math.abs(v - reach) < 0.06) flash = Math.max(flash, 1 - Math.abs(v - reach) / 0.06); }
        if (i === 1) { if (v > reach) { x = at; mark = cl((v - reach) / 0.1); alpha = 1 - cl((v - reach - 0.25) / 0.15); } }
        if (i === 2) { if (v > reach) { var w = eo((v - reach) / 0.25); x = lerp(at, gx, w); y = lerp(0, 1.6, w); owned = true; alpha = 1 - cl((v - 0.85) / 0.15); } }
        agents.push({ x: x, y: y, z: z, owned: owned, alpha: alpha, mark: mark, i: i });
      });
      agents.filter(function (o) { return o.x + o.z < gx; }).forEach(function (o) { g.agent(o.x, o.y, o.z, 0.2, t + o.i, o.owned, o.alpha); });
      g.box(gx, -1.0, 0.12, 0.12, 0, 1.05, 1); g.poly([[gx, 0, -0.94], [gx, 0, 0.94], [gx, 0.98, 0.94], [gx, 0.98, -0.94]], 'rgba(210,74,47,' + (0.06 + 0.22 * flash) + ')', null);
      g.box(gx, 0, 0.12, 2.12, 0.98, 0.1, 1); g.box(gx, 1.0, 0.12, 0.12, 0, 1.05, 1);
      agents.filter(function (o) { return o.x + o.z >= gx; }).forEach(function (o) { g.agent(o.x, o.y, o.z, 0.2, t + o.i, o.owned, o.alpha); });
      agents.forEach(function (o) { if (o.mark > 0) g.cross([o.x - 0.05, 0.62, o.z], 5, OR, o.mark * o.alpha); });
    } },
    skyline: { P: 12, bd: [-2, 2, -0.3, 1.55, -2, 2], still: 0.3, draw: function (g, u, t) {
      var n = 4, a = 2, c = 1; g.slab(a, a, 0.3, n, n);
      var paths = [[[0, 0], [1, 0], [1, 2], [3, 2], [3, 0], [0, 0]], [[3, 3], [2, 3], [2, 1], [0, 1], [0, 3], [3, 3]], [[1, 3], [1, 1], [3, 1], [3, 3], [2, 3], [1, 3]]];
      var pos = paths.map(function (p, i) { var L = p.length - 1, f = ((u + i * 0.13) % 1) * L, s = Math.floor(f), w = eio((f - s) * 1.4 - 0.2);
        var A = p[s], B = p[Math.min(s + 1, L)]; return [lerp(A[0], B[0], w), lerp(A[1], B[1], w)]; });
      var cells = [];
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) { var pr = 0;
        pos.forEach(function (p) { var d = Math.hypot(p[0] - i, p[1] - j); pr = Math.max(pr, cl(1 - d / 1.1)); });
        var base = 0.12 + 0.1 * (0.5 + 0.5 * Math.sin(i * 1.7 + j * 2.3 + t * 0.6));
        cells.push({ i: i, j: j, h: base + 1.05 * eio(pr), pr: pr }); }
      cells.sort(function (p, q) { return (p.i + p.j) - (q.i + q.j); });
      var cx = function (i) { return -a + c * (i + 0.5); };
      cells.forEach(function (o) {
        g.box(cx(o.i), cx(o.j), 0.78, 0.78, 0, o.h, 0.45 + 0.55 * cl(o.pr * 1.5 + 0.2), 0.16);
        pos.forEach(function (p, k) { if (Math.round(p[0]) === o.i && Math.round(p[1]) === o.j) {
          var hh = 0; cells.forEach(function (q) { if (q.i === Math.round(p[0]) && q.j === Math.round(p[1])) hh = q.h; });
          g.agent(cx(p[0]), hh + 0.02, cx(p[1]), 0.2, t * 0.8 + k, true, 1); } });
      });
    } },
    orbit: { P: 8, bd: [-2.1, 2.1, -0.3, 1.5, -2.1, 2.1], still: 0.55, draw: function (g, u, t) {
      g.slab(1.9, 1.9, 0.3, 6, 6);
      var y = 0.55, R = 1.35, rogue = 2;
      g.ring(0, y, 0, R, OR, 1, [3, 4], 0.5);
      var out = u < 0.2 ? 0 : u < 0.42 ? eo((u - 0.2) / 0.22) : u < 0.55 ? 1 : u < 0.78 ? 1 - eio((u - 0.55) / 0.23) : 0;
      var tether = u > 0.46 && u < 0.8 ? cl((u - 0.46) / 0.06) * (1 - cl((u - 0.74) / 0.06)) : 0;
      var ags = []; for (var i = 0; i < 6; i++) { var ang = t * 0.45 + i * Math.PI * 2 / 6, r = R, ay = y, owned = true;
        if (i === rogue) { r = R + 0.75 * out; ay = y + 0.15 * out; owned = out < 0.5; }
        ags.push({ x: Math.cos(ang) * r, z: Math.sin(ang) * r, y: ay, owned: owned, i: i }); }
      var behind = ags.filter(function (o) { return o.x + o.z < 0; }), front = ags.filter(function (o) { return o.x + o.z >= 0; });
      behind.forEach(function (o) { g.agent(o.x, o.y, o.z, 0.19, t + o.i, o.owned, 1); });
      g.box(0, 0, 0.62, 0.62, 0, 1.25, 1, 0.16); g.box(0, 0, 0.36, 0.36, 1.25, 0.2, 1);
      front.forEach(function (o) { g.agent(o.x, o.y, o.z, 0.19, t + o.i, o.owned, 1); });
      if (tether > 0) { var r0 = ags[rogue]; g.line([0, 1.1, 0], [r0.x, r0.y + 0.2, r0.z], OR, 1.3, [2, 3], tether); g.dot([r0.x, r0.y + 0.2, r0.z], 2.2, OR, tether); }
    } },
    /* 2026-11-11: three field scenes in the Skyline spirit: the ground itself responds, no gates or tethers */
    tide: { P: 10, bd: [-2, 2, -0.3, 1.4, -2, 2], still: 0.5, draw: function (g, u, t) {
      var a = 2, n = 6, c = 2 * a / n; g.slab(a, a, 0.3, n, n);
      var cx = function (i) { return -a + c * (i + 0.5); };
      var wl = 0.62 * (u < 0.15 ? 0 : u < 0.45 ? eio((u - 0.15) / 0.3) : u < 0.68 ? 1 : u < 0.92 ? 1 - eio((u - 0.68) / 0.24) : 0);
      var rise = u < 0.1 ? 0 : u < 0.3 ? eo((u - 0.1) / 0.2) : u < 0.93 ? 1 : 1 - eio((u - 0.93) / 0.07); // the rescued agent's island
      var isl = [[1, 1, 0.82], [4, 1, 0.92], [1, 4, 0.86], [4, 4, 0.8], [3, 2, 0.84 * rise]];
      var loose = [[0, 3], [2, 5], [5, 2.6], [2.4, 0]];
      var items = isl.map(function (s, k) { return { x: cx(s[0]), z: cx(s[1]), h: s[2], k: k, isl: true }; })
        .concat(loose.map(function (s, k) { return { x: cx(s[0]), z: cx(s[1]), h: 0, k: k, isl: false }; }))
        .sort(function (p, q) { return (p.x + p.z) - (q.x + q.z); });
      // under the water line
      items.forEach(function (o) {
        if (o.isl) g.box(o.x, o.z, 0.5, 0.5, 0, Math.min(o.h, wl), 0.55);
        else g.agent(o.x, 0, o.z, 0.19, t * 0.6 + o.k, false, 1 - 0.45 * cl(wl / 0.3));
      });
      if (wl > 0.004) { // the surface, its two front walls and drifting ripples
        g.poly([[-a, wl, -a], [a, wl, -a], [a, wl, a], [-a, wl, a]], 'rgba(110,107,102,0.2)', GHOST, 1, [3, 3], 0.9);
        g.poly([[a, 0, -a], [a, 0, a], [a, wl, a], [a, wl, -a]], 'rgba(110,107,102,0.12)', null);
        g.poly([[-a, 0, a], [a, 0, a], [a, wl, a], [-a, wl, a]], 'rgba(110,107,102,0.12)', null);
        for (var r = 0; r < 3; r++) { var f = (t * 0.12 + r / 3) % 1, z = -a + 2 * a * f, al = Math.sin(f * Math.PI) * 0.5;
          g.line([-a, wl + 0.002, z], [a, wl + 0.002, z], GHOST, 1, [2, 5], al); }
      }
      // above the water line: islands stay dry, their agents owned
      items.forEach(function (o) { if (!o.isl || o.h <= 0.01) return;
        if (o.h > wl) g.box(o.x, o.z, 0.5, 0.5, wl, o.h - wl, 1, 0.16);
        g.agent(o.x, o.h + 0.02, o.z, 0.19, t * 0.6 + o.k, o.k < 4 || rise > 0.95, 1); });
      if (rise <= 0.01) g.agent(cx(3), 0, cx(2), 0.19, t * 0.6 + 4, false, 1 - 0.45 * cl(wl / 0.3));
    } },
    field: { P: 9, bd: [-2.1, 2.1, -0.5, 1.1, -2.1, 2.1], still: 0.3, draw: function (g, u, t) {
      var a = 2.1, n = 10, ctx = g.ctx; g.slab(a, a, 0.3, 1, 1);
      // two shadow agents cross the slab; each one bends the grid around it until it passes the governance frame in the middle
      var runs = [{ from: [-1.9, -0.3], to: [1.9, -0.3], off: 0 }, { from: [0.3, 1.9], to: [0.3, -1.9], off: 0.5 }];
      var ags = runs.map(function (r, k) { var v = (u + r.off) % 1, w = eio(cl(v / 0.9)), x = lerp(r.from[0], r.to[0], w), z = lerp(r.from[1], r.to[1], w);
        var pass = cl((w - 0.47) / 0.1); // 0 before the frame in the middle, 1 once through it
        var fade = Math.min(cl(v / 0.06), 1 - cl((v - 0.9) / 0.08));
        return { x: x, z: z, k: (1 - pass) * fade, owned: pass > 0.5, alpha: fade, i: k }; });
      function warp(x, z) { var dx = 0, dz = 0, dy = 0;
        ags.forEach(function (o) { var ex = o.x - x, ez = o.z - z, e = Math.exp(-(ex * ex + ez * ez) / 0.6) * o.k; dx += ex * 0.5 * e; dz += ez * 0.5 * e; dy -= 0.4 * e; });
        return [x + dx, dy, z + dz, Math.min(1, Math.abs(dy) / 0.25)]; }
      function gridLine(fn) { var prev = null; for (var s = 0; s <= 48; s++) { var p = fn(s / 48), q = warp(p[0], p[1]);
        if (prev) g.line([prev[0], prev[1], prev[2]], [q[0], q[1], q[2]], q[3] > 0.06 ? '#8F8B84' : 'rgba(130,136,130,0.34)', 1, null, 0.6 + 0.4 * Math.max(prev[3], q[3])); prev = q; } }
      for (var i = 1; i < n; i++) { var c = -a + 2 * a * i / n;
        gridLine(function (s) { return [c, -a + 2 * a * s]; }); gridLine(function (s) { return [-a + 2 * a * s, c]; }); }
      g.poly([[-0.5, 0.002, -0.5], [0.5, 0.002, -0.5], [0.5, 0.002, 0.5], [-0.5, 0.002, 0.5]], 'rgba(210,74,47,0.10)', OR, 1, [3, 3], 0.9);
      ags.sort(function (p, q) { return (p.x + p.z) - (q.x + q.z); });
      ags.forEach(function (o) { var y = warp(o.x, o.z)[1]; if (o.x + o.z < 0) g.agent(o.x, y + 0.02, o.z, 0.2, t + o.i, o.owned, o.alpha); });
      g.box(0, 0, 0.36, 0.36, 0, 0.7, 1, 0.14);
      ags.forEach(function (o) { var y = warp(o.x, o.z)[1]; if (o.x + o.z >= 0) g.agent(o.x, y + 0.02, o.z, 0.2, t + o.i, o.owned, o.alpha); });
    } },
    crystal: { P: 12, bd: [-2.1, 2.1, -0.3, 1.0, -2.1, 2.1], still: 0.62, draw: function (g, u, t) {
      var a = 2.1, n = 7, c = 2 * a / n; g.slab(a, a, 0.3, n, n);
      var cx = function (i) { return -a + c * (i + 0.5); }, hash = function (i, j) { var s = Math.sin(i * 12.99 + j * 78.23) * 43758.5; return s - Math.floor(s); };
      // governance grows cell by cell out of two owned agents and closes around each shadow agent it reaches
      var seeds = [[1, 1], [5, 4]], shadows = [[3, 1], [1, 5], [5, 6], [6, 1]];
      var grow = cl(u / 0.72) * 7.2, fade = 1 - cl((u - 0.88) / 0.1);
      var cells = [];
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
        var d = 1e9; seeds.forEach(function (s) { d = Math.min(d, Math.hypot(s[0] - i, s[1] - j) * (0.85 + 0.3 * hash(i, j))); });
        var on = eo(cl((grow - d) / 0.9)), sh = -1; shadows.forEach(function (s, k) { if (s[0] === i && s[1] === j) sh = k; });
        var sd = seeds.some(function (s) { return s[0] === i && s[1] === j; });
        cells.push({ i: i, j: j, on: on, h: 0.05 + 0.22 * Math.pow(hash(j, i), 3), sh: sh, sd: sd }); }
      cells.sort(function (p, q) { return (p.i + p.j) - (q.i + q.j); });
      cells.forEach(function (o) { var x = cx(o.i), z = cx(o.j), A = o.on * fade;
        if (A > 0.01) g.box(x, z, c * 0.86, c * 0.86, 0, o.h * eo(o.on), 0.35 + 0.65 * A);
        if (o.sd) g.agent(x, o.h * eo(o.on) + 0.02, z, 0.17, t * 0.7 + o.i, true, 1);
        if (o.sh > -1) { var cap = eo(cl((o.on - 0.6) / 0.4)) * fade, y0 = o.h * eo(o.on);
          g.agent(x, y0 + 0.02, z, 0.17, t * 0.7 + o.sh, cap > 0.5, 1);
          if (cap > 0.01) g.box(x, z, c * 0.62, c * 0.62, y0, 0.5 * cap, cap, 0.12); }
      });
    } }

  };

  /* Second takes on tide, field and crystal (2026-11-11, built in parallel with 5-7 above; shown as 8-10 to compare) */
  var gpl = function (g, pts, col, lw, alpha) { var ctx = g.ctx; ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.beginPath();
    pts.forEach(function (p, i) { var q = g.P(p[0], p[1], p[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
    ctx.strokeStyle = col; ctx.lineWidth = (lw || 1) * g.px; ctx.setLineDash([]); ctx.stroke(); ctx.restore(); };
  var hash2 = function (i, j) { var v = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return v - Math.floor(v); };
  var depth2 = function (p, q) { return (p.x + p.z) - (q.x + q.z); };

  SCENES.tide2 = { P: 11, bd: [-2, 2, -0.3, 1.25, -2, 2], still: 0.6, draw: function (g, u, t) {
    var a = 2; g.slab(a, a, 0.3, 6, 6);
    var h = u < 0.82 ? lerp(0.05, 0.48, eio(u / 0.6)) : lerp(0.48, 0.05, eio((u - 0.82) / 0.18)), PL = 0.72;
    var spots = [{ x: -1.2, z: -1.0, c: -1 }, { x: 0.95, z: 0.55, c: -1 }, { x: -0.35, z: 1.05, c: 0.24 }, { x: 1.15, z: -1.1, c: 0.4 }, { x: -1.35, z: 0.55, c: 0.56 }, { x: 0.2, z: -0.3, c: 0.7 }];
    spots.forEach(function (o, i) { o.i = i; var k = o.c < 0 ? 1 : cl((u - o.c) / 0.08) * (1 - cl((u - 0.86) / 0.1)); o.k = k; o.ph = PL * eo(k); });
    spots.sort(depth2);
    spots.forEach(function (o) { g.box(o.x, o.z, 0.5, 0.5, 0, Math.min(o.ph, h), 0.35);
      if (o.ph < h - 0.05) g.agent(o.x, o.ph, o.z, 0.2, t * 0.6 + o.i, false, 0.45); });
    // the tide: a tinted volume over the slab, its surface drawn as moving contours
    g.poly([[a, 0, -a], [a, 0, a], [a, h, a], [a, h, -a]], 'rgba(210,74,47,0.08)', null);
    g.poly([[-a, 0, a], [a, 0, a], [a, h, a], [-a, h, a]], 'rgba(210,74,47,0.1)', null);
    g.poly([[-a, h, -a], [a, h, -a], [a, h, a], [-a, h, a]], 'rgba(210,74,47,0.07)', null);
    for (var z = -a + 0.25; z < a; z += 0.5) { var pts = []; for (var x = -a; x <= a + 0.001; x += 0.2) pts.push([x, h + 0.035 * Math.sin(x * 2.2 + z * 1.3 + t * 1.8), z]); gpl(g, pts, OR, 1, 0.28); }
    g.line([-a, h, a], [a, h, a], OR, 1, null, 0.6); g.line([a, h, a], [a, h, -a], OR, 1, null, 0.6);
    spots.forEach(function (o) { if (o.ph > h) g.box(o.x, o.z, 0.5, 0.5, h, o.ph - h, 1, 0.18);
      if (o.ph >= h - 0.05) g.agent(o.x, o.ph, o.z, 0.2, t * 0.6 + o.i, o.k > 0.5, 1); });
  } };

  SCENES.field2 = { P: 10, bd: [-2, 2, -0.75, 1.7, -2, 2], still: 0.45, draw: function (g, u, t) {
    var a = 2; g.slab(a, a, 0.3, 1, 1);
    var home = [0.7, 0.9], path = [[0.7, 0.9], [1.2, 0.2], [0.9, -0.8], [-0.2, -1.2]], drift = u < 0.5 ? eio(u / 0.5) : u < 0.62 ? 1 : 1 - eio((u - 0.62) / 0.28);
    var seg = drift * (path.length - 1), si = Math.min(Math.floor(seg), path.length - 2), sw = seg - si, R = [lerp(path[si][0], path[si + 1][0], sw), lerp(path[si][1], path[si + 1][1], sw)];
    var caught = cl((u - 0.5) / 0.1), freed = cl((u - 0.9) / 0.08), str = lerp(0.12, 0.7, eo(drift)) * (1 - 0.6 * caught);
    var wells = [{ x: -1.1, z: -0.6, s: 0.14 }, { x: -0.8, z: 1.1, s: 0.14 }, { x: 1.3, z: -1.4, s: 0.12 }, { x: -1.5, z: 0.3, s: 0.12 }, { x: R[0], z: R[1], s: str, rogue: true }];
    var disp = function (x, z) { var y = 0, dx = 0, dz = 0, hot = 0;
      wells.forEach(function (w) { var ex = w.x - x, ez = w.z - z, d2 = ex * ex + ez * ez, f = Math.exp(-d2 / (w.rogue ? 0.55 : 0.25)); y -= w.s * f; dx += ex * f * w.s * 0.35; dz += ez * f * w.s * 0.35; if (w.rogue) hot = Math.max(hot, f * cl(drift * 1.4)); });
      return { p: [x + dx, y, z + dz], hot: hot }; };
    for (var L = 0; L < 2; L++) for (var i = 1; i < 14; i++) { var c = -a + 2 * a * i / 14, prev = null;
      for (var j = 0; j <= 28; j++) { var v = -a + 2 * a * j / 28, d = L ? disp(c, v) : disp(v, c);
        if (prev) { var hot = Math.max(prev.hot, d.hot); g.line(prev.p, d.p, hot > 0.15 ? OR : 'rgba(150,156,150,0.4)', 1, null, hot > 0.15 ? 0.35 + 0.6 * hot : 1); }
        prev = d; } }
    var ags = wells.map(function (w, i) { var dd = disp(w.x, w.z); return { x: w.x, z: w.z, y: dd.p[1] + 0.02, i: i, rogue: w.rogue }; }).sort(depth2);
    ags.forEach(function (o) { var owned = !o.rogue || drift < 0.35 || caught > 0.5; g.agent(o.x, o.y, o.z, 0.19, t * 0.5 + o.i, owned, 1);
      if (o.rogue && caught > 0) { var cy = lerp(1.5, o.y, eo(caught)) + 1.2 * eo(freed); g.box(o.x, o.z, 0.5, 0.5, cy, 0.5, 1 - freed, 0.25); } });
  } };

  SCENES.crystal2 = { P: 10, bd: [-2.1, 2.1, -0.3, 0.75, -2.1, 2.1], still: 0.7, draw: function (g, u, t) {
    var n = 6, a = 2.1, c = 2 * a / n, seeds = [[1, 1], [4, 3]], shadows = [[3, 0], [0, 4], [5, 5]], cells = [], fade = 1 - cl((u - 0.86) / 0.12);
    var cx = function (i) { return -a + c * (i + 0.5); };
    g.slab(a, a, 0.3, n, n);
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      var d = 99; seeds.forEach(function (s) { d = Math.min(d, Math.abs(s[0] - i) + Math.abs(s[1] - j)); });
      var tc = 0.04 + d * 0.085 + hash2(i, j) * 0.05, k = cl((u - tc) / 0.07) * fade, sh = shadows.some(function (s) { return s[0] === i && s[1] === j; }),
          sd = seeds.some(function (s) { return s[0] === i && s[1] === j; });
      cells.push({ i: i, j: j, x: cx(i), z: cx(j), k: k, sh: sh, sd: sd, h: sh ? 0.5 : sd ? 0.3 : 0.07 + 0.2 * hash2(j + 3, i + 7), fresh: cl(1 - (u - tc) / 0.14) });
    }
    cells.sort(depth2);
    cells.forEach(function (o) { var hh = o.h * eo(o.k);
      if (o.sh) { g.agent(o.x, 0, o.z, 0.2, t * 0.6 + o.i, o.k > 0.5, 1); g.box(o.x, o.z, c * 0.86, c * 0.86, 0, hh, o.k, 0.12); return; }
      if (o.sd) { g.box(o.x, o.z, c * 0.86, c * 0.86, 0, Math.max(hh, 0.3 * fade), Math.max(o.k, fade)); g.agent(o.x, Math.max(hh, 0.3 * fade), o.z, 0.2, t * 0.6 + o.i, true, 1); return; }
      if (o.k > 0) { g.box(o.x, o.z, c * 0.86, c * 0.86, 0, hh, 0.55 + 0.45 * o.fresh * o.k);
        if (o.fresh > 0 && o.k > 0) { var q = [o.x, hh + 0.01, o.z]; g.dot(q, 1.6, OR, o.fresh * o.k); } }
    });
  } };

  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = [].map.call(document.querySelectorAll('canvas[data-wwd-pocket]'), function (c) { return { c: c, g: G(c), vis: true, host: c.closest('[data-pk]') }; });
  if (!items.length) return;
  function paint(o, t) { var id = (o.host && o.host.getAttribute('data-pk')) || 'sweep', sc = SCENES[id] || SCENES.sweep;
    if (!o.g.size(sc.bd)) return; var u = reduced ? sc.still : (t / sc.P) % 1; try { sc.draw(o.g, u, reduced ? 0 : t); } catch (e) {} }
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { items.forEach(function (o) { if (o.c === e.target) o.vis = e.isIntersecting; }); }); }); items.forEach(function (o) { io.observe(o.c); }); }
  var t0 = performance.now();
  (function loop(now) { var t = (now - t0) / 1000; items.forEach(function (o) { if (o.vis) paint(o, t); }); if (!reduced) requestAnimationFrame(loop); })(t0);
  if (reduced) { window.addEventListener('resize', function () { items.forEach(function (o) { paint(o, 0); }); });
    items.forEach(function (o) { if (o.host) new MutationObserver(function () { paint(o, 0); }).observe(o.host, { attributes: true, attributeFilter: ['data-pk'] }); }); }
  window.WWDPockets = { scenes: Object.keys(SCENES) };
})();

;
/* proto L19998 */
/* assets/product-overview/solution-pockets.js?v=110924113c */
/**
 * Minified by jsDelivr using Terser v5.48.0.
 * Original file: /gh/AlterionAI/Marketing-Website-Artifacts@solutions-v1/solutions/solution-pockets.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
!function(){const t="#D24A2F",o="#D24A2F",l="rgba(210,74,47,0.85)",n="rgb(210,74,47)",a="#D24A2F",s=42*Math.PI/180,e=-.62,c=2*Math.PI,h=[[0,1,0],[.943,-.333,0],[-.471,-.333,.816],[-.471,-.333,-.816]],r=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],i=t=>t<0?0:t>1?1:t,f=t=>1-Math.pow(1-i(t),3),p=t=>(t=i(t))<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,M=(t,o,l)=>t+(o-t)*l;function g(t,o){const l=[];let n=0;for(let o=1;o<t.length;o++){const a=Math.hypot(t[o][0]-t[o-1][0],t[o][1]-t[o-1][1],t[o][2]-t[o-1][2]);l.push(a),n+=a}let a=i(o)*n;for(let o=0;o<l.length;o++){if(a<=l[o]||o===l.length-1){const n=l[o]?Math.min(1,a/l[o]):0,s=t[o],e=t[o+1];return[M(s[0],e[0],n),M(s[1],e[1],n),M(s[2],e[2],n)]}a-=l[o]}}function b(i,f,p){const M=i.getContext("2d"),g=i.width,b=i.height,u=.34*Math.min(g,b)*(p||1),d={ctx:M,W:g,H:b,yaw:e,pass:"all"},w=d.P=(t,o,l)=>{const n=Math.cos(d.yaw),a=Math.sin(d.yaw),e=t*a+l*n;return[g/2+(t*n-l*a)*u,b*f-o*Math.cos(s)*u+e*Math.sin(s)*u*.62]};return d.depth=t=>t[0]*Math.sin(d.yaw)+t[2]*Math.cos(d.yaw),d.poly=(t,o)=>{M.beginPath(),t.forEach((t,o)=>{const l=w(t[0],t[1],t[2]);o?M.lineTo(l[0],l[1]):M.moveTo(l[0],l[1])}),o&&M.closePath()},d.ln=(t,o,l,n)=>{"fill"!==d.pass&&(d.poly(t),M.setLineDash(n||[]),M.strokeStyle=o,M.lineWidth=l,M.stroke(),M.setLineDash([]))},d.face=t=>{"line"!==d.pass&&(d.poly(t,!0),M.fillStyle=n,M.fill())},d.hull=t=>{if("line"===d.pass)return;const o=t.map(t=>w(t[0],t[1],t[2])).sort((t,o)=>t[0]-o[0]||t[1]-o[1]),l=(t,o,l)=>(o[0]-t[0])*(l[1]-t[1])-(o[1]-t[1])*(l[0]-t[0]),a=[],s=[];for(const t of o){for(;a.length>=2&&l(a[a.length-2],a[a.length-1],t)<=0;)a.pop();a.push(t)}for(let t=o.length-1;t>=0;t--){const n=o[t];for(;s.length>=2&&l(s[s.length-2],s[s.length-1],n)<=0;)s.pop();s.push(n)}const e=a.slice(0,-1).concat(s.slice(0,-1));M.beginPath(),e.forEach((t,o)=>o?M.lineTo(t[0],t[1]):M.moveTo(t[0],t[1])),M.closePath(),M.fillStyle=n,M.fill()},d.node=(t,o,l)=>{if("fill"===d.pass)return;const n=w(t[0],t[1],t[2]);M.fillStyle=l||a,M.fillRect(n[0]-o,n[1]-o,2*o,2*o)},d.ringPts=(t,o,l)=>{const n=[];l=l||36;for(let a=0;a<l;a++){const s=a/l*c;n.push([Math.cos(s)*o,t,Math.sin(s)*o])}return n},d.circ=(t,o,l,n,a,s,e)=>{const h=[];for(let a=0;a<=72;a++){const s=a/72*c;h.push([t+Math.cos(s)*n,o,l+Math.sin(s)*n])}e&&d.face(h),a&&d.ln(h,a,s)},d.ring=(t,o,l,n)=>d.circ(t[0],t[1],t[2],o,l,n,!1),d.mbox=(o,l,n,a,s,e,c)=>{const h=[[o,l,n],[o+a,l,n],[o+a,l,n+e],[o,l,n+e],[o,l+s,n],[o+a,l+s,n],[o+a,l+s,n+e],[o,l+s,n+e]];[[0,1,2,3],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]].forEach(t=>d.face(t.map(t=>h[t]))),[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([o,l])=>d.ln([h[o],h[l]],t,c||1.6))},d.gridH=(t,o,n,a,s,e,c,h)=>{for(let c=1;c<e;c++)d.ln([[t+a*c/e,o,n],[t+a*c/e,o,n+s]],l,1);for(let e=1;e<c;e++)d.ln([[t,o,n+s*e/c],[t+a,o,n+s*e/c]],l,1);if(h)for(let l=1;l<e;l++)for(let h=1;h<c;h++)d.node([t+a*l/e,o,n+s*h/c],1.7)},d.sbox=(o,n,a,s,e,c,h)=>{h=h||{};const r=o+s,i=n+e,f=a+c,p=[[o,n,a],[r,n,a],[r,n,f],[o,n,f],[o,i,a],[r,i,a],[r,i,f],[o,i,f]];d.hull(p);const M=h.n||0,g=h.m||0;if(M){for(let t=1;t<M;t++){const c=o+s*t/M;d.ln([[c,i,a],[c,i,f]],l,1),e>.05&&d.ln([[c,i,f],[c,n,f]],l,.9)}for(let t=1;t<g;t++){const s=a+c*t/g;d.ln([[o,i,s],[r,i,s]],l,1),e>.05&&d.ln([[o,i,s],[o,n,s]],l,.9)}if(h.nodes)for(let t=1;t<M;t++)for(let l=1;l<g;l++)d.node([o+s*t/M,i,a+c*l/g],1.5)}[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(o=>{const l=1===o[0]||1===o[1];d.ln([p[o[0]],p[o[1]]],l?"rgba(210,74,47,0.3)":t,l?1:h.lw||1.5)})},d.agent=(l,n,a,s,e,c)=>{const i=M.globalAlpha;M.globalAlpha=i*(null==c?1:c);const f=h.map(t=>{const o=function(t,o,l){let n,a=t[0],s=t[1],e=t[2];return n=s*Math.cos(o)-e*Math.sin(o),e=s*Math.sin(o)+e*Math.cos(o),s=n,n=a*Math.cos(l)+e*Math.sin(l),e=-a*Math.sin(l)+e*Math.cos(l),a=n,[a,s,e]}(t,a,s);return[l[0]+o[0]*n,l[1]+o[1]*n,l[2]+o[2]*n]});e&&d.hull(f),r.forEach(l=>d.ln([f[l[0]],f[l[1]]],e?t:o,e?1.5:1.3)),M.globalAlpha=i},d}const u=(t,o)=>[2.4*t+1.3*o,1.7*t+.7*o],d={ep:{cy:.58,two:!1,still:1.7,draw(n,a){n.yaw=e;const s=n.ctx,c=-.3,h=-.22,r=-1.3,i=-.2,f=-.48,p=.22,g=[-.28,0,.28],b=.55,u=.5,d=[];for(let t=Math.floor(a/b)-4;t<=Math.floor(a/b);t++){const o=a-t*b;if(o<0)continue;const l=g[(t%3+3)%3],n=(t%5+5)%5==3;if(o>u+(n?.75:.8))continue;let s,e=1;if(o<u)s=M(i,p,o/u);else if(n)s=.2;else{const t=(o-u)/.8;s=M(p,1.3,t),e=1-t*t}d.push({x:s,z:l,al:e,bl:n,age:o})}const w=-.27,x=(o,l)=>g.forEach(a=>n.ln([[o,w,a],[l,w,a]],t,1.3));x(p,1.3),g.forEach(o=>n.node([1.3,w,o],1.6,t)),d.filter(t=>t.x>p).forEach(t=>{s.globalAlpha=t.al,n.ln([[Math.max(p,t.x-.22),w,t.z],[t.x,w,t.z]],o,2),n.node([t.x,w,t.z],2.7,o),s.globalAlpha=1}),n.sbox(p,c-.04,-.5,.04,.46,1,{lw:1.3});const m=[c-.04,.12];[-.14,.14].forEach(t=>n.ln([[p,m[0],t],[p,m[1],t]],l,1)),n.ln([[p,c+.19,-.5],[p,c+.19,.5]],l,1),d.filter(t=>t.bl&&t.age>u).forEach(t=>{const l=(t.age-u)/.75,a=l<.6?1:1-(l-.6)/.4,e=[[p,m[0],t.z-.14],[p,m[1],t.z-.14],[p,m[1],t.z+.14],[p,m[0],t.z+.14]];s.globalAlpha=a,n.poly(e,!0),s.fillStyle="rgba(210,74,47,0.5)",s.fill(),n.ln(e.concat([e[0]]),o,2.2),n.node([p,w,t.z],3.2,o),s.globalAlpha=1}),x(i,p),d.filter(t=>t.x<=p&&!(t.bl&&t.age>u)).forEach(t=>{n.ln([[Math.max(i,t.x-.22),w,t.z],[t.x,w,t.z]],o,2),n.node([t.x,w,t.z],2.7,o)});const y=.78,A=.2,E=[[r,h,f],[i,h,f],[i,.56,f-A],[r,.56,f-A]];n.face(E);for(let t=1;t<8;t++){const o=t/8;n.ln([[M(r,i,o),h,f],[M(r,i,o),.56,f-A]],l,.9)}for(let t=1;t<5;t++){const o=t/5;n.ln([[r,h+y*o,f-A*o],[i,h+y*o,f-A*o]],l,.9)}n.ln(E.concat([E[0]]),t,1.5),n.sbox(r,c,f,1.1,h-c,.96,{n:9,m:6,nodes:!0})}},es:{cy:.56,two:!0,still:2.2,draw(n,s){n.yaw=e;const h=1.42,r=.58,f=-.22,g=.12,b=(t,o)=>[Math.cos(o)*h*Math.cos(t),f+r*Math.sin(t),Math.sin(o)*h*Math.cos(t)],u=n.ringPts(f-g,h,48);for(let t=0;t<24;t++)for(let o=0;o<=8;o++)u.push(b(o/8*Math.PI/2,t/24*c));n.hull(u),n.circ(0,f-g,0,h,t,1.4,!0);for(let t=0;t<32;t++){const o=t/32*c;n.ln([[Math.cos(o)*h,f-g,Math.sin(o)*h],[Math.cos(o)*h,f,Math.sin(o)*h]],"rgba(210,74,47,0.7)",1)}n.circ(0,f,0,h,t,1.6);for(let t=1;t<6;t++){const o=t/6*Math.PI/2;n.circ(0,f+r*Math.sin(o),0,h*Math.cos(o),"rgba(210,74,47,0.5)",1)}for(let t=0;t<16;t++){const o=t/16*c,l=[];for(let t=0;t<=12;t++)l.push(b(t/12*Math.PI/2,o));n.ln(l,"rgba(210,74,47,0.45)",1)}const d=s%5.2,w=d<3?p(d/3):1,x=M(-1.47,1.47,w),m=d>4.5?1-i((d-4.5)/.5):1,y=n.ctx;for(let t=0;t<16;t++)for(let l=1;l<6;l+=2){const s=b(l/6*Math.PI/2,t/16*c+(l%4?.2:0)),e=s[0]-x,h=d<3.05&&Math.abs(e)<.11,r=e<0;t%2&&!r&&!h||(h?n.node(s,2.6,o):r&&"line"===n.pass?(y.globalAlpha=m,n.node(s,1.9,o),y.globalAlpha=1):n.node(s,1.6,a))}if("line"===n.pass&&(n.node([0,.36,0],2.4,x>0&&d<4.5?o:a),d<3.3)){const t=d>3?1-(d-3)/.3:Math.min(1,d/.25),a=.56,s=f-g;y.globalAlpha=t;const e=Math.sqrt(Math.max(0,h*h-x*x))+.14;if(n.ln([[x,s,-e],[x,s,e],[x,a,e],[x,a,-e],[x,s,-e]],o,1.3),[.33,.66].forEach(t=>n.ln([[x,s+(a-s)*t,-e],[x,s+(a-s)*t,e]],l,.8)),Math.abs(x)<h){const t=Math.sqrt(h*h-x*x),l=[];for(let o=0;o<=30;o++){const n=2*t*o/30-t;l.push([x,f+r*Math.sqrt(Math.max(0,1-(x*x+n*n)/(h*h))),n])}n.ln(l,o,2.2),n.ln([[x,s,-t],[x,f,-t]],o,2),n.ln([[x,s,t],[x,f,t]],o,2),n.ln([[x,s,-t],[x,s,t]],o,1.6)}y.globalAlpha=1}}},dr:{cy:.5,two:!1,still:2,draw(o,l){const n=o.ctx,a=o.W,s=o.H,e=a/136,c=(o,l,a)=>{n.lineCap="round",n.lineJoin="round",n.strokeStyle=t,r.forEach(t=>{const s=(o[t[0]][2]+o[t[1]][2])/2;n.globalAlpha=l*(.78+.22*(s+1)/2),n.lineWidth=a*(1.6+.6*(s+1)/2)*e,n.beginPath(),n.moveTo(o[t[0]][0],o[t[0]][1]),n.lineTo(o[t[1]][0],o[t[1]][1]),n.stroke()}),n.globalAlpha=1},i=(x=l,(x%=9)<.3?0:x<3.3?f((x-.3)/3):x<7?1:x<8.6?1-p((x-7)/1.6):0),M=.9+.55*l,g=.9*l,b=.4+.3*l,u=.21*a,d=.5*a+.15*a*i,w=.5*s+.1*s*i;var x;const m=(t,o,l)=>h.map(n=>{const a=((t,o,l,n)=>{let a,s=t[0],e=t[1],c=t[2];return a=e*Math.cos(o)-c*Math.sin(o),c=e*Math.sin(o)+c*Math.cos(o),e=a,a=s*Math.cos(l)+c*Math.sin(l),c=-s*Math.sin(l)+c*Math.cos(l),s=a,a=s*Math.cos(n)-e*Math.sin(n),e=s*Math.sin(n)+e*Math.cos(n),s=a,[s,e,c]})(n,M-.6*l,g-l,b),s=2.6/(2.6-a[2]);return[t+a[0]*u*s,o-a[1]*u*s,a[2]]}),y=m(.5*a-.15*a*i,.5*s-.1*s*i,.35*i),A=m(d,w,0);c(y,.3*Math.min(1,3*i),.7),n.strokeStyle=t,n.lineWidth=.9*e,n.setLineDash([1.5*e,1.5*e]),n.globalAlpha=.5*Math.min(1,2.5*i);for(let t=0;t<4;t++)n.beginPath(),n.moveTo(y[t][0],y[t][1]),n.lineTo(A[t][0],A[t][1]),n.stroke();n.setLineDash([]),n.globalAlpha=1,c(A,1,1)}},rk:{cy:.56,two:!1,still:7.2,draw(l,n){const a=n%8.6,s=a>7.9?1-(a-7.9)/.7:1,e=l.ctx;l.sbox(-1.1,-.24,-.8,2.2,.24,1.6,{n:8,m:6});const h=[];for(let t=0;t<3;t++)for(let o=0;o<3;o++)h.push({p:[.66*t-.66,0,.5*o-.5],k:h.length});const r=[4,0,8,2,6,1,7,3,5];e.globalAlpha=s,h.sort((t,o)=>l.depth(t.p)-l.depth(o.p)).forEach(n=>{const s=.7+.62*r.indexOf(n.k),h=.22;if(a<s-1.2)return;const i=f((a-(s-1.2))/1.2),g=p((a-s)/.35),b=2.1*n.k,d=[n.p[0]+.55*Math.cos(b),1.22,n.p[2]+.55*Math.sin(b)],w=[M(d[0],n.p[0],i),M(d[1],h,i),M(d[2],n.p[2],i)];let[x,m]=u(a,n.k);if(x%=c,m%=c,x=M(x,x>Math.PI?c:0,g),m=M(m,m>Math.PI?c+.35:.35,g),a>=s){l.ln([[n.p[0],h-.05,n.p[2]],[n.p[0],0,n.p[2]]],t,1,[2,2]),l.node(n.p,2.3,o);const c=(a-s)/.8;if(c<1){const t=e.globalAlpha;e.globalAlpha=t*(1-c),l.ring(n.p,.08+.2*c,o,1.2),e.globalAlpha=t}}l.agent(w,.15,x,m,g>.5,Math.min(1,2*i))}),e.globalAlpha=1}},co:{cy:.56,two:!1,still:6.2,draw(l,n){const a=n%9,s=.004,e=l.ctx,c=.05,h=(c+1.35)/2.7,r=[0,.9,1.8,2.7,3.6,4.75,5.65],f=t=>r[t]+2.8*h,b=f(4),d=a>8.3;let w=0;for(let t=0;t<5;t++)a>=f(t)&&w++;const x=d?1-i((a-8.3)/.5):1,m=a>=b&&!d?p((a-b)/.3):d?1-i((a-8.3)/.4):0;l.sbox(-1.3,-.22,-.85,2.6,.22,1.7,{n:10,m:7}),l.ln([[-1.3,s,-.1],[1.3,s,-.1]],t,1.5);const y=a>=b&&!d;l.ln([[-.75,s,-.1],[-.4,s,.5],[1.3,s,.5]],y?t:"rgba(210,74,47,0.5)",y?1.6:1,y?null:[3,3]),e.globalAlpha=x;for(let t=0;t<w;t++)l.sbox(.22,.01+.075*t,-.78,.24,.06,.24,{lw:1.2});e.globalAlpha=1;const A=.395;l.ln([[.18,A,-.82],[.5,A,-.82],[.5,A,-.5],[.18,A,-.5]],o,1.6),l.sbox(c-.03,0,-.4,.06,.5,.06,{lw:1.3}),l.sbox(c-.03,.5,-.4,.06,.06,.62,{lw:1.3});const E=M(.44,.1,m),P=[];r.forEach((t,o)=>{const l=a-t;if(l<0||l>=2.8)return;const n=l/2.8,s=o<5?[[-1.35,.2,-.1],[1.35,.2,-.1]]:[[-1.35,.2,-.1],[-.75,.2,-.1],[-.4,.2,.5],[1.35,.2,.5]];P.push({p:g(s,n),u:n,k:o})}),P.sort((t,o)=>l.depth(t.p)-l.depth(o.p)).forEach(t=>{const[o,n]=u(a,t.k);l.agent(t.p,.13,o,n,!1,Math.min(1,8*t.u,8*(1-t.u)))}),l.sbox(c-.03,E,-.4,.06,.05,.62,{lw:1.4}),l.sbox(c-.03,0,.16,.06,.5,.06,{lw:1.3})}}},w=matchMedia("(prefers-reduced-motion: reduce)").matches,x=new URLSearchParams(location.search).get("pk-t"),m=[].map.call(document.querySelectorAll("canvas.spk"),t=>{const o=d[t.dataset.pk];return o?{c:t,sc:o,g:b(t,o.cy,o.sc),vis:!0}:null}).filter(Boolean);if(!m.length)return;function y(t,o){const l=t.g;l.ctx.setTransform(1,0,0,1,0,0),l.ctx.clearRect(0,0,l.W,l.H),l.ctx.globalAlpha=1;try{t.sc.two?(l.pass="fill",t.sc.draw(l,o),l.pass="line",t.sc.draw(l,o)):(l.pass="all",t.sc.draw(l,o))}catch(t){}}if(w||null!=x)return void m.forEach(t=>y(t,null!=x?+x:t.sc.still));if("IntersectionObserver"in window){const t=new IntersectionObserver(t=>t.forEach(t=>{const o=m.find(o=>o.c===t.target);o&&(o.vis=t.isIntersecting)}));m.forEach(o=>t.observe(o.c))}const A=performance.now();!function t(o){const l=(o-A)/1e3;m.forEach(t=>{t.vis&&y(t,l)}),requestAnimationFrame(t)}(A)}();

;
/* proto L20006 */
/* assets/product-overview/shadow-pocket.js?v=110924113c */
/* Shadow agents pocket for the Explore strip (2026-10-26): drawn like the live Agent drift pocket (a lone spinning wireframe
   tetrahedron in perspective, depth-shaded orange edges), but as the dashed shadow agent, with no trail or ghost copy.
   It stays almost in place, spinning, with only a slight sway.
   Markup: <canvas class="po-shadow-pk" aria-hidden="true"></canvas>, sized by CSS (square). Pauses off screen; one still frame under reduced motion. */
(function () {
  var cs = [].slice.call(document.querySelectorAll('canvas.po-shadow-pk')); if (!cs.length) return;
  var OR = '#D24A2F', TV = [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]], TE = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rot(v, a, b, c) { var x = v[0], y = v[1], z = v[2], t;
    t = y * Math.cos(a) - z * Math.sin(a); z = y * Math.sin(a) + z * Math.cos(a); y = t;
    t = x * Math.cos(b) + z * Math.sin(b); z = -x * Math.sin(b) + z * Math.cos(b); x = t;
    t = x * Math.cos(c) - y * Math.sin(c); y = x * Math.sin(c) + y * Math.cos(c); x = t; return [x, y, z]; }
  function draw(cv, t) {
    var r = cv.getBoundingClientRect(); if (!r.width) return; var px = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(r.width * px), H = Math.round(r.height * px);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    var c = cv.getContext('2d'), e = W / 136, u = 0.3 * W; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    var cx = W / 2 + 0.025 * W * Math.sin(t * 0.7), cy = H / 2 + 0.02 * H * Math.sin(t * 0.9 + 1.1); /* a slight sway, nothing more */
    var P = TV.map(function (v) { var q = rot(v, 0.9 + 0.55 * t, 0.9 * t, 0.4 + 0.3 * t), s = 2.6 / (2.6 - q[2]); return [cx + q[0] * u * s, cy - q[1] * u * s, q[2]]; });
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = OR; c.setLineDash([3 * e, 3 * e]); /* the shadow agent: dashed */
    TE.forEach(function (ed) { var d = (P[ed[0]][2] + P[ed[1]][2]) / 2; c.globalAlpha = 0.78 + 0.22 * (d + 1) / 2; c.lineWidth = (1.6 + 0.6 * (d + 1) / 2) * e;
      c.beginPath(); c.moveTo(P[ed[0]][0], P[ed[0]][1]); c.lineTo(P[ed[1]][0], P[ed[1]][1]); c.stroke(); });
    c.globalAlpha = 1; c.setLineDash([]);
  }
  var vis = cs.map(function () { return true; });
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (en) { var i = cs.indexOf(en.target); if (i > -1) vis[i] = en.isIntersecting; }); }); cs.forEach(function (cv) { io.observe(cv); }); }
  if (reduce) { cs.forEach(function (cv) { draw(cv, 2); }); return; }
  var t0 = performance.now();
  (function loop(now) { var t = (now - t0) / 1000; cs.forEach(function (cv, i) { if (vis[i]) draw(cv, t); }); requestAnimationFrame(loop); })(t0);
})();

;
/* proto L20036 */
/* assets/product-overview/product-cards.js?v=110924113c */
/* Prototype C (2026-10-20): the product family as one card per product instead of the cube cage.
   Each card's graphic is the platform explorer drawing that one product's contents without its glass case (focus + noCase); Helix's card is the cage alone; Orion and Andromeda show their marks.
   A prototype-only tab bar at the foot of the screen switches between the current section and the cards.
   #cards in the link opens straight into the cards (the artifact viewer passes a bare #anchor through). */
(function () {
  var tabs = document.querySelectorAll('[data-proto-tab]'), prods = document.querySelector('[data-po="prods"]'), explorer = document.querySelector('.po-explorer');
  if (!tabs.length || !prods || !explorer) return;
  var mounted = false;

  function icon(id) { // the product mark, as inline SVG (strokes plus its little square nodes)
    var I = window.PRODUCT_ICONS && PRODUCT_ICONS[id]; if (!I) return ''; if (I.svg) return I.svg; /* a Volume mark (volume-icons.js) */
    var rot = I.rot ? ' transform="rotate(' + I.rot + ' 16 16)"' : '';
    return '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="' + (I.sharp ? 'butt' : 'round') + '" stroke-linejoin="' + (I.sharp ? 'miter' : 'round') + '" aria-hidden="true" width="100%" height="100%"><g' + rot + '>' +
      (I.s || []).map(function (d) { return '<path d="' + d + '"/>'; }).join('') +
      (I.q || []).map(function (q) { return '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[2] + '" fill="currentColor" stroke="none"/>'; }).join('') +
      (I.f || []).map(function (f) { return '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="1.4" fill="currentColor" stroke="none"/>'; }).join('') + '</g></svg>';
  }
  function mount() {
    if (mounted || !window.PlatformExplorer) return; mounted = true;
    prods.querySelectorAll('[data-prod-icon]').forEach(function (s) { s.innerHTML = icon(s.getAttribute('data-prod-icon')); });
    prods.querySelectorAll('[data-prod-art]').forEach(function (art) {
      var id = art.getAttribute('data-prod-art');
      if (id === 'orion' || id === 'andromeda') { art.innerHTML = '<div class="po-prod_mark">' + icon(id) + '</div>'; return; } /* nothing built yet: just the product's mark */
      var api = PlatformExplorer.mount(art, id === 'helix' ? { option: 'split', cageOnly: true, styleLab: true, signalsOnHover: true, fitScale: 0.66 } /* styleLab: the Helix card's fill and orange struts */ : { option: 'split', focus: id, noCase: true }); /* no cubes: the product's own graphic on its own */
      if (id === 'helix') api.select('helix'); /* Helix's own card: the cage lit, no signals (2026-10-22: hovering a card only zooms its graphic) */
    });
  }
  function set(mode) {
    var cards = mode === 'cards';
    explorer.classList.toggle('is-cards', cards); prods.hidden = !cards;
    tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-proto-tab') === mode)); });
    try { history.replaceState(null, '', cards ? '#cards' : location.pathname + location.search); } catch (e) {}
    try { sessionStorage.setItem('po-proto-tab', mode); } catch (e) {} /* coming back from the Aquila page lands on the same tab */
    if (cards) requestAnimationFrame(mount);
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { set(t.getAttribute('data-proto-tab')); }); });
  /* Aquila's "View product": the same hand-off as the current tab's card (fade out, then the Aquila prototype page) */
  var aq = prods.querySelector('[data-prod="aquila"] a[href="/platform/aquila"]');
  if (aq) aq.addEventListener('click', function (e) {
    e.preventDefault(); e.stopPropagation();
    document.documentElement.classList.add('po-diving');
    try { sessionStorage.setItem('po-dive', '1'); sessionStorage.setItem('po-proto-tab', 'cards'); } catch (x) {}
    setTimeout(function () { location.href = 'aquila.html?from=overview'; }, 520);
  }, true);
  var back = false; try { back = /from=aquila/.test(location.search) && sessionStorage.getItem('po-proto-tab') === 'cards'; } catch (e) {}
  set(location.hash === '#current' && !back ? 'current' : 'cards'); /* the product cards by default since 2026-10-21; #current opens the cube view */
  if (back) setTimeout(function () { prods.scrollIntoView({ block: 'start' }); }, 300); /* back from Aquila: return to the cards */
})();

/* 2026-10-22: the live site style is the page; the Current / Live site switch was removed */
document.documentElement.setAttribute('data-po-style', 'live');


/* Prototype (2026-10-26): a Sections panel in the prototype bar shows or hides each part of the page. The choice is kept in this browser. */
(function () {
  var btn = document.querySelector('[data-sections-btn]'); if (!btn) return;
  var PARTS = [
    ['hero', 'Hero', 'section[data-handoff-name="Hero"]'],
    ['stack', 'Your agentic stack', '#tech-stack'],
    ['products', 'Products built with purpose', '.po-prods, .po-explorer_stage'],
    ['cta-mid', 'Watch Alterion govern your agents (CTA)', 'section[data-handoff-name="Mid-page CTA"]'],
    ['deploy', 'Deployment & data trust', 'section[data-handoff-name="Deployment and data trust"]'],
    ['works', 'Works with your stack', 'section[data-handoff-name="Works with your stack"]'],
    ['explore', 'Explore: Security, Solutions, Pricing', 'section[data-handoff-name="Explore"]'],
    ['cta-end', 'Closing CTA', 'section[data-handoff-name="Closing CTA"]']
  ];
  var off = {}; try { off = JSON.parse(localStorage.getItem('po-sections-off') || '{}') || {}; } catch (e) { off = {}; }
  var panel = document.createElement('div'); panel.className = 'po-sections'; panel.id = 'po-sections'; panel.hidden = true;
  panel.innerHTML = '<p class="po-sections_title">Show sections</p>' + PARTS.map(function (p) { return '<label><input type="checkbox" data-sec="' + p[0] + '"' + (off[p[0]] ? '' : ' checked') + '>' + p[1] + '</label>'; }).join('') + '<button type="button" class="po-sections_all" data-sec-all>Show all</button>';
  document.body.appendChild(panel);
  function apply() {
    PARTS.forEach(function (p) { document.querySelectorAll(p[2]).forEach(function (el) { el.classList.toggle('po-hide', !!off[p[0]]); }); });
    try { localStorage.setItem('po-sections-off', JSON.stringify(off)); } catch (e) {}
    window.dispatchEvent(new Event('resize')); /* canvases re-measure */
  }
  panel.addEventListener('change', function (e) { var k = e.target.getAttribute('data-sec'); if (!k) return; off[k] = !e.target.checked; apply(); });
  panel.querySelector('[data-sec-all]').addEventListener('click', function () { off = {}; panel.querySelectorAll('[data-sec]').forEach(function (c) { c.checked = true; }); apply(); });
  btn.addEventListener('click', function (e) { e.stopPropagation(); panel.hidden = !panel.hidden; btn.setAttribute('aria-expanded', String(!panel.hidden)); });
  document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && e.target !== btn) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  apply();
})();




;
/* proto L20121 */
/* assets/product-overview/explorer-page.js?v=110924113c */
/* Product overview page: wires the layer list, the detail card and the Option A / B review toggle
   to the PlatformExplorer canvas. Copy for Draco, Aquila and Helix is from the live /platform page;
   Orion and Andromeda are placeholders until their copy exists. */
(function () {
  var LAYERS = {
    platform: { eyebrow: 'Our products', title: 'Alterion AI', tagline: 'Products built with purpose. Intelligence that grows with you.',
      body: 'Alterion sits between your agents and your infrastructure, observing, understanding and governing what every agent does, across every environment, in real time.',
      cta: 'See the platform', href: '/platform' },
    draco: { eyebrow: 'Control plane', title: 'Draco', tagline: 'Discover, govern & secure every agent.',
      body: 'The platform that lets you discover, secure, and govern every agent and AI workload in real time, in one place.',
      cta: 'View product', href: '/platform/draco' },
    aquila: { eyebrow: 'Endpoint control', title: 'Aquila', tagline: 'Govern AI on every employee device.',
      body: 'The enforcement arm that governs all agentic and AI traffic on employee endpoint devices.',
      cta: 'View product', href: '/platform/aquila' },
    orion: { eyebrow: 'Coming soon', title: 'Orion', tagline: 'Now in development for the Alterion platform.',
      body: 'Placeholder: Orion’s product copy and page are still being written.',
      cta: 'View product', href: '/platform/orion' },
    andromeda: { eyebrow: 'Coming soon', title: 'Andromeda', tagline: 'Joining the Alterion platform soon.',
      body: 'Placeholder: Andromeda’s product copy and page are still being written.',
      cta: 'View product', href: '/platform/andromeda' },
    helix: { eyebrow: 'Runtime intelligence', title: 'Helix', tagline: 'Learn & adapt to your environment.',
      body: 'A self-improving graph neural network deployed in your environment to observe, remember and reason about every agent. The “brain” that powers Draco.',
      cta: 'View product', href: '/platform/helix' }
  };

  var current = 'platform';
  var ORIG_STYLE = ['a', 'e', 'split']; // options laid out like the Original: card for every layer, no tags
  var SPLIT = ['split']; // Option C: the card in a left column (45%) beside the illustration (55%); top header as in Option A
  function init() {
    var root = document.querySelector('[data-embed="platform-explorer"]');
    var card = document.querySelector('[data-po="card"]');
    if (!root || !window.PlatformExplorer) return;
    var q = new URLSearchParams(location.search), URLKEY = { a: 'split', b: 'e', c: 'b', original: 'a' }, KEYURL = { split: 'a', e: 'b', b: 'c', a: 'original' }; /* labels: A = split (default), B = glass cases full-width, C = tags + Aquila unfold */
    var option = (function (o) { o = URLKEY[o] || o; return 'split'; })(q.get('option')); /* one layout now: Option A (card + illustration 45/55). The other options were removed from the page 2026-10-08; their engine code remains */ // Option A (internal 'split': card + illustration 45/55) is the default
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-layer]'));
    var toggles = Array.prototype.slice.call(root.querySelectorAll('[data-option]'));
    var spotEl = document.querySelector('[data-po="spot"]');
    /* overlay copy per product (Aquila's features are the original ones; Draco's come from its live tagline) */
    var FEATS = {
      aquila: null,
      draco: [['M16 4a12 12 0 1 0 0 24a12 12 0 1 0 0-24ZM16 10v6l4 3', 'Discover Every Agent'], ['M6 9h20M6 16h20M6 23h12', 'Govern in Real Time'], ['M16 4L26 8v7c0 6-4.5 10.5-10 13C10.5 25.5 6 21 6 15V8Z', 'Secure AI Workloads']]
    };
    var aquilaFeats = null;
    function fillSpot(id) {
      var L = LAYERS[id], soon = id === 'orion' || id === 'andromeda';
      spotEl.dataset.id = id;
      spotEl.querySelector('[data-po="spot-body"]').textContent = soon ? 'We are building the next layer of the platform. Details to come.' : L.body;
      spotEl.querySelector('[data-po="spot-soon"]').style.display = soon ? '' : 'none';
      spotEl.querySelector('[data-po="spot-btn"]').style.display = soon ? 'none' : '';
      var link = spotEl.querySelector('[data-po="spot-link"]'); if (link) link.setAttribute('href', L.href);
      var feats = spotEl.querySelector('[data-po="spot-feats"]');
      if (!aquilaFeats) aquilaFeats = feats.innerHTML;
      feats.style.display = soon ? 'none' : '';
      feats.innerHTML = id === 'aquila' ? aquilaFeats : (FEATS[id] || []).map(function (f) {
        return '<div class="po-explorer_stat"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="po-explorer_feat-icon"><path d="' + f[0] + '"/></svg><div class="po-explorer_feat-label">' + f[1] + '</div></div>';
      }).join('');
    }
    var ex = PlatformExplorer.mount(root, { option: option, card: card, onSpot: function (sp) {
      if (!spotEl) return;
      if (!sp || ORIG_STYLE.indexOf(option) > -1 || sp.a < 0.02) { spotEl.style.display = 'none'; return; }
      if (spotEl.dataset.id !== sp.id) fillSpot(sp.id); // (Option C has no copy under the tiles)
      if (spotEl.parentElement !== root) root.appendChild(spotEl); // share the canvas's box, so canvas coordinates map 1:1
      spotEl.style.display = ''; spotEl.style.opacity = sp.a;
      if (window.__poExRef) window.__poExRef.setSpotHeight(spotEl.offsetHeight);
      spotEl.style.left = (sp.x - spotEl.offsetWidth / 2) + 'px'; spotEl.style.top = (sp.y + 16) + 'px';
    }, onSelect: function (id) {
      if (id === 'aquila' && current === 'aquila') return; // clicking the unfolded tiles again does nothing; only the More Details button opens the product page
      setLayer(id, true); } });

    /* Option C: extra detail in the wider card. Platform: the five products as rows (click to select). Products: what they cover and what they do */
    var IC = function (d, cls) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="' + (cls || 'po-explorer_row-icon') + '">' + d.split('|').map(function (p) { return '<path d="' + p + '"/>'; }).join('') + '</svg>'; };
    var TILE = { code: 'M12 22L6 16L12 10|M20 22L26 16L20 10|M18.5 8.5L13.5 23.5', browser: 'M6.6 16a9.4 9.4 0 1 0 18.8 0a9.4 9.4 0 1 0 -18.8 0|M12.1 16a3.9 9.4 0 1 0 7.8 0a3.9 9.4 0 1 0 -7.8 0|M6.6 16H25.4', gateway: 'M4.5 22.5H7.5L11 21.6L13.8 19.2L16.6 17.1L18.4 16.3L20 16H28.5|M4.5 9.5H7.5L11 10.4L13.8 12.8L16.6 14.9L18.4 15.7L20 16H27|M24.5 12L28.5 16L24.5 20', tray: 'M5 13L16 8L27 13L16 18Z|M5 13V15.5L16 20.5L27 15.5V13', explore: 'M6 14a8 8 0 1 0 16 0a8 8 0 1 0 -16 0|M19.8 19.8L26 26', protect: 'M16 4L26 8v7c0 6-4.5 10.5-10 13C10.5 25.5 6 21 6 15V8Z|M11.5 16l3.5 3.5 6-7', comply: 'M8 4H20L25 9V28H8Z|M20 4V9H25|M12 18.5l3 3 6-6', eye: 'M4 16C7 10.5 11 8 16 8S25 10.5 28 16C25 21.5 21 24 16 24S7 21.5 4 16Z|M12.5 16a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0', graph: 'M8 8L16 14L24 9|M16 14L12 24|M16 14L23 22|M6.5 8a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0|M22.5 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0|M10.5 24a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0|M21.5 22a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0', loop: 'M25 13A9.5 9.5 0 0 0 8 10|M7 19A9.5 9.5 0 0 0 24 22|M8 5V10H13|M24 27V22H19' };
    var MORE = {
      draco: [['The filter', [['explore', 'Explore', 'Discover every agent in your environment'], ['protect', 'Protect', 'Govern what each agent can do, in real time'], ['comply', 'Comply', 'Secure AI workloads and keep the record']]]],
      aquila: [['Where it governs', [['code', 'Code', 'Agents and AI in the IDE and terminal'], ['browser', 'Browser', 'Prompts, pastes and uploads in the tab'], ['gateway', 'Gateway', 'Agent traffic leaving the device']]]],
      helix: [['What it does', [['eye', 'Observe', 'Watches every agent in your environment'], ['graph', 'Remember', 'Builds a graph of agents, tools and data'], ['loop', 'Reason', 'Learns and adapts; the brain behind Draco']]]],
      orion: [['Status', [['loop', 'In progress', 'Details to come']]]],
      andromeda: [['Status', [['loop', 'In progress', 'Details to come']]]]
    };
    function fillMore(id) {
      var more = card.querySelector('[data-po="more"]'); if (!more) return;
      var on = SPLIT.indexOf(option) > -1; more.style.display = on ? '' : 'none'; if (!on) return;
      var h = '';
      if (id === 'platform') {
        h = '<div class="po-explorer_more-group is-products"><p class="po-explorer_more-label">Products</p>' + ['draco', 'aquila', 'helix'].map(function (p) { /* only products you can open now; Orion and Andromeda stay in the illustration */
          var src = document.querySelector('[data-layer="' + p + '"] svg'), ic = src ? src.outerHTML.replace('class="po-explorer_icon"', 'class="po-explorer_row-icon"') : '';
          var soon = p === 'orion' || p === 'andromeda';
          return '<button type="button" class="po-explorer_row" data-goto="' + p + '">' + ic + '<span class="po-explorer_row-name">' + LAYERS[p].title + '</span><span class="po-explorer_row-text">' + (soon ? '<span class="po-explorer_row-soon">Coming soon</span>' : LAYERS[p].tagline) + '</span><span class="po-explorer_row-go" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8L6 12.5"/></svg></span></button>'; /* the badge sits in the text column, lined up with the taglines; a chevron marks the row as a link */
        }).join('') + '</div>';
      } else (MORE[id] || []).forEach(function (g) {
        h += '<div class="po-explorer_more-group"><p class="po-explorer_more-label">' + g[0] + '</p>' + g[1].map(function (r) {
          return '<div class="po-explorer_row">' + IC(TILE[r[0]]) + '<span class="po-explorer_row-name">' + r[1] + '</span><span class="po-explorer_row-text">' + r[2] + '</span></div>'; }).join('') + '</div>';
      });
      more.innerHTML = h;
      more.querySelectorAll('[data-goto]').forEach(function (b) { b.addEventListener('click', function () { setLayer(b.getAttribute('data-goto')); });
        b.addEventListener('mouseenter', function () { ex.hover(b.getAttribute('data-goto')); }); b.addEventListener('mouseleave', function () { ex.hover(null); }); }); /* a row lights its product in the illustration */
    }
    function text(sel, v) { var el = card.querySelector('[data-po="' + sel + '"]'); if (el) el.textContent = v; }
    /* which layers get the card: A = all; B = The Platform only; Alt B = none (the illustration carries tags) */
    function cardRules(id) {
      var show = ORIG_STYLE.indexOf(option) > -1; // B and Alt B: no card (the illustration carries tags)
      card.style.display = show ? '' : 'none';
    }
    function setLayer(id, fromCanvas) {
      var L = LAYERS[id] || LAYERS.platform;
      items.forEach(function (b) {
        var on = b.getAttribute('data-layer') === id;
        b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      var ic = card.querySelector('[data-po="icon"]'), src = document.querySelector('[data-layer="' + id + '"] svg');
      if (ic && src) ic.innerHTML = src.outerHTML.replace(' class="po-explorer_icon"', '');
      text('eyebrow', L.eyebrow); text('title', L.title); text('tagline', L.tagline); var tg = card.querySelector('[data-po="tagline"]'); if (tg && tg.parentElement) tg.parentElement.style.display = id === 'platform' ? 'none' : ''; /* the Our products card has no tagline line */ text('body', L.body);
      card.querySelectorAll('[data-po="cta-text"]').forEach(function (el) { el.textContent = L.cta; });
      var a = card.querySelector('[data-po="cta-link"]'); if (a) a.setAttribute('href', L.href);
      card.setAttribute('data-layer-shown', id);
      var btn = card.querySelector('[data-component="Button"]'); if (btn) btn.style.display = id === 'platform' || id === 'orion' || id === 'andromeda' ? 'none' : ''; // no button on the platform card, nor for products that don't exist yet
      cardRules(id); fillMore(id);
      var back = card.querySelector('[data-po="back"]'); if (back) back.style.display = id === 'platform' ? 'none' : ''; // a way back to the whole platform from any product
      if (!fromCanvas) ex.select(id);
    }
    items.forEach(function (b) { b.addEventListener('click', function () { setLayer(b.getAttribute('data-layer')); }); });
    var backBtn = card.querySelector('[data-po="back"]'); if (backBtn) backBtn.addEventListener('click', function () { setLayer('platform'); });
    function setOption(o) {
      option = o; ex.setOption(o); setLayer(current);
      // Alt B header: no eyebrow, no divider, a new line under the headline
      // B / Alt B: the top header (and its divider) gives way to a centred headline just above the illustration
      var hero = document.querySelector('[data-handoff-name="Hero"]'), head = document.querySelector('[data-po="head"]'), split = SPLIT.indexOf(o) > -1, alt = ORIG_STYLE.indexOf(o) < 0;
      if (hero) hero.style.display = alt ? 'none' : ''; /* Option C keeps the top header; only the card and illustration split */
      /* Option C: a left column (headline + card) beside the illustration */
      var exw = document.querySelector('.po-explorer'), inner = document.querySelector('.po-explorer_stage > div'), side = document.querySelector('.po-explorer_side');
      if (split && !side) { side = document.createElement('div'); side.className = 'po-explorer_side'; inner.insertBefore(side, inner.firstChild); }
      exw.classList.toggle('is-split', split);
      if (split) { side.appendChild(card); if (head) head.style.display = 'none'; }
      else if (side && side.contains(card)) inner.appendChild(card);
      if (head && !split) { head.style.display = alt ? '' : 'none'; head.classList.toggle('is-snug', alt && o !== 'b2');
        var secx = document.querySelector('[data-handoff-name="Platform explorer"]'); if (secx && o !== 'b2') secx.classList.toggle('is-snug-top', alt);
        var ex2 = document.querySelector('.po-explorer'), below = o === 'b2'; // B2: headline under the animation
        if (below) ex2.parentNode.insertBefore(head, ex2.nextSibling); else ex2.parentNode.insertBefore(head, ex2);
        head.classList.toggle('is-below', below); }
      // B2: smaller animation, no tabs, section pulled up under the nav
      var stage = document.querySelector('.po-explorer_stage'), nav = document.querySelector('.po-explorer_nav'), sec = document.querySelector('[data-handoff-name="Platform explorer"]');
      if (stage) stage.classList.toggle('is-compact', o === 'b2');
      if (nav) nav.classList.toggle('is-hidden', o === 'b2');
      if (sec) sec.classList.toggle('is-tight-top', o === 'b2');
      ex.redraw(); // re-apply the card rules for this option
      toggles.forEach(function (t) { var on = t.getAttribute('data-option') === o; t.classList.toggle('is-active', on); t.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      var u = new URL(location.href); u.searchParams.set('option', KEYURL[o] || o); history.replaceState(null, '', u);
    }
    toggles.forEach(function (t) { t.addEventListener('click', function () { setOption(t.getAttribute('data-option')); }); });
    /* "View product" on Aquila: dive into its tiles, then hand off to the Aquila page, which keeps zooming */
    var cta = card.querySelector('[data-po="cta-link"]');
    items.forEach(function (b) { b.addEventListener('click', function () { current = b.getAttribute('data-layer'); }); });
    var origSet = setLayer; setLayer = function (id, fc) { current = id; origSet(id, fc); };
    cta.addEventListener('click', function (e) {
      if (current !== 'aquila') return;
      e.preventDefault(); dive();
    });
    function dive() {
      var cv = root.querySelector('canvas'), c = ex.centre('aquila') || [cv.clientWidth / 2, cv.clientHeight / 2];
      document.documentElement.classList.add('po-diving');
      try { sessionStorage.setItem('po-dive', '1'); } catch (x) {} // lets the Aquila page come back with the browser's back step
      cv.style.transformOrigin = c[0] + 'px ' + c[1] + 'px';
      requestAnimationFrame(function () { cv.style.transform = 'scale(1.15)'; }); // a small push in, while the page fades to black
      setTimeout(function () { location.href = 'aquila.html?from=overview'; }, 520);
    }
    /* view tabs: Products / How We Fit In Your Tech Stack (the second view is still a placeholder) */
    card.classList.add('is-rows-c'); /* product tiles (chosen 2026-10-12 over chevron rows and outlined buttons) */
    /* the tech stack view: three layers, each a button; the panel on the left explains the whole stack or the chosen layer (draft copy) */
    var STACK = {
      agents: { listLabel: 'How we connect and monitor', short: [['Containerized agents', 'SDK + eBPF'], ['Serverless agents', 'Cloud platform integrations'], ['SaaS & third-party agents', 'App and API integrations'], ['Shadow agents', 'Discovery sensors'], ['Endpoint agents', 'CrowdStrike + Aquila Code']], cols: ['Agent type', 'How we connect'], eyebrow: 'Where it connects', title: 'Your agent estate', panelTitle: 'Full visibility of all your agents.', panelAccent: 'all your agents', /* 2026-10-26 comment: point at the agent estate */ /* the window under the illustration names the layer; the panel carries its headline */ body: 'Alterion connects to agents wherever they run: in containers, on serverless platforms, inside SaaS tools, as unregistered shadow agents and on employee devices. Every one lands in a single inventory, so your team sees the activity and risk of the whole estate in one view.', bodyShort: 'Alterion connects to agents wherever they run, from containers and SaaS tools to employee devices, and puts every one in a single inventory.' /* half length, for the stack iterate view (2026-11-02) */,
        rows: [['Containerized agents', 'An SDK and an eBPF sensor'], ['Serverless agents', 'Integrations with cloud agent platforms'], ['SaaS & third-party agents', 'Connectors to the AI tools teams use'], ['Shadow agents', 'Sensors that find unregistered agents'], ['Endpoint agents', 'CrowdStrike and Aquila Code on devices']] },
      plane: { panelTitle: 'Three products secure runtime control.', panelAccent: 'runtime control.', listLabel: 'How the control plane works', lead: 'Every agent action is checked before it runs.', /* plainer than the round-trip line (2026-10-21 comment) */ short: [['Gateway', 'Takes in every agent action', '1', 'gateway'], ['Threat Engine', 'Scans it for risky behavior', '2', 'threat'], ['Policy Engine', 'Checks it against your rules', '3', 'policy'], ['Governance', 'Enforces the verdict', '4', 'governance'], ['Eval Engine', 'Tests agents before they ship', '↺', 'eval', true]], cols: ['Part', 'What it does'], eyebrow: 'Where it decides', title: 'Alterion control plane', headline: 'One place to see, decide and enforce.' /* draft */, body: 'Every agent action passes through one control plane. The gateway brings traffic in, governance applies your rules and enforces them, and three engines decide in real time.',
        rows: [['Gateway', 'One entry point for agent traffic'], ['Governance', 'Compliance, policy and enforcement'], ['Threat Engine', 'Small language models flag risky behavior'], ['Policy Engine', 'Checks every action against your policies'], ['Eval Engine', 'Tests agents before and after they ship']] },
      systems: { listLabel: 'What they get', short: [['SIEM & SOAR', 'Alerts + response'], ['GRC System', 'Audit evidence'], ['CI/CD Pipeline', 'Pre-release checks']], cols: ['System', 'What it gets'], eyebrow: 'Where it reports', title: 'Your existing tools', panelTitle: 'Data back to your existing tools.', panelAccent: 'your existing tools.', headline: 'Everything lands in the tools you already use.' /* draft */, body: 'What Alterion sees and decides flows into the tools your teams already use, and back again. Security gets alerts with full context, compliance gets audit-ready evidence for every agent action, and engineering gets the same checks before release.', bodyShort: 'What Alterion sees and decides flows into the tools teams already use: alerts for security, evidence for compliance, checks for engineering.' /* half length, for the stack iterate view (2026-11-02) */, /* expanded 2026-10-21 */
        rows: [['SIEM & SOAR', 'Alerts and automated response'], ['GRC System', 'Evidence for audits and compliance'], ['CI/CD Pipeline', 'Checks agents before they ship']] }
    };
    /* one line per agent type: where it runs, and why it's a risk (draft copy) */
    var AGENT_RISK = [['Shadow agents', 'Run without being registered, so they have no owner and no rules.', 'shadow'], ['Containerized agents', 'Change behavior as their models, prompts and tools change.', 'containers'], ['Serverless agents', 'Reach data and tools through cloud platforms, often without a clear owner.', 'serverless'], ['SaaS & third-party agents', 'Act inside your business tools with access granted somewhere else.', 'saas'], ['Endpoint agents', 'Coding agents and browser AI act on employee devices, unseen by security.', 'endpoints']];
    /* the control plane's five steps: [number, name, summary, detail, part id] (draft copy) */
    var PLANE_ACC = [['1', 'Gateway', 'Takes in every agent action', 'The single entry point for agent traffic. Every prompt, tool call and response passes through here before it reaches a tool, a model or your data.', 'gateway'],
      ['2', 'Threat Engine', 'Scans it for risky behavior', 'Small language models trained to spot risky agent behavior as it happens, in milliseconds.', 'threat'],
      ['3', 'Policy Engine', 'Checks it against your rules', 'Checks every agent action against your policies and decides: allow, notify, ask or block.', 'policy'],
      ['4', 'Governance', 'Enforces the verdict', 'Applies your rules to every agent, enforces the verdict before the action runs and records what was decided and why.', 'governance'],
      ['5', 'Eval Engine', 'Tests agents before they ship', 'Runs on its own loop: tests agents before and after they ship and catches drift from what they were built to do.', 'eval']];
    /* each tool: [name, headline, detail, part id] (draft copy) */
    var TOOL_ACC = [['SIEM & SOAR', 'Alerts and automated response', 'Alerts with full context flow to your SIEM, and automated responses run through your SOAR, so your team investigates agent activity where it already works.', 'siem'],
      ['GRC System', 'Audit-ready evidence', 'Evidence for SOC 2, ISO 42001, NIST AI RMF and the EU AI Act, with every decision recorded: what was decided and why.', 'grc'],
      ['CI/CD Pipeline', 'Checks before agents ship', 'The same checks run in your pipeline before an agent ships, so risky changes stop there instead of reaching production.', 'cicd']];
    /* a line icon per tool (house style: 32 grid, 1.4 stroke, no strokes crossing shapes) */
    var TOOL_ICON = {
      siem: '<rect x="4" y="5" width="24" height="17" rx="1"/><path d="M12 27h8M16 22v5"/><path d="M8 14h4l2-4 3 7 2-3h5"/>', /* a monitor with an alert pulse */
      grc: '<path d="M8 4h11l5 5v19H8z"/><path d="M19 4v5h5"/><path d="M12 14h8M12 18h8"/><path d="M12 23l2 2 4-4"/>', /* a document with a check: audit evidence */
      cicd: '<circle cx="6.5" cy="16" r="2.5"/><circle cx="16" cy="16" r="2.5"/><path d="M9 16h4.5M18.5 16h7"/><path d="M22.5 12.5l3.5 3.5-3.5 3.5"/>' /* a pipeline: stages, then onward */ };
    var toolIcon = function (id) { return '<span class="po-acc_icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + (TOOL_ICON[id] || '') + '</svg></span>'; };
    var caret = '<span class="po-acc_caret" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg></span>';
    /* 2026-10-21 prototype: five ways to show the agent types, all built from design-system parts (switch: ?agents=a..e) */
    var AUI = (/[?&]agents=([a-e])/.exec(location.search) || [0, 'r'])[1]; /* 2026-11-05: 'r' rotates the agent types one at a time (was 'a', the dropdown) */
    document.querySelectorAll('[data-aui]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.aui === AUI);
      b.addEventListener('click', function () { AUI = b.dataset.aui; document.querySelectorAll('[data-aui]').forEach(function (x) { x.classList.toggle('is-on', x === b); }); setStackRow('agents'); }); });
    /* 2026-10-21 prototype: four layouts for the agent-type list under "Explore agent types" (switch: List 1-4) */
    var LEG = (/[?&]list=([1-4])/.exec(location.search) || [0, '2'])[1]; /* 2 chosen 2026-10-21: icon column, type and line beside it */
    document.querySelectorAll('[data-leg]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.leg === LEG);
      b.addEventListener('click', function () { LEG = b.dataset.leg; document.querySelectorAll('[data-leg]').forEach(function (x) { x.classList.toggle('is-on', x === b); });
        if (AUI !== 'a') { AUI = 'a'; document.querySelectorAll('[data-aui]').forEach(function (x) { x.classList.toggle('is-on', x.dataset.aui === 'a'); }); }
        setStackRow('agents'); setTimeout(function () { var t = stackPanel && stackPanel.querySelector('.po-dd_trigger'); if (t) t.click(); }, 0); /* after the click-outside handler */ }); });
    var ARROW = '<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 17 16" fill="currentColor" class="svg-icon"><path d="M16.5596 6.39648L16.998 6.69434V9.30566L16.5596 9.60254L9.39844 14.4648L8.83691 13.6367L8.27539 12.8096L13.8877 9H0V7H13.8887L8.27539 3.18945L9.39844 1.53516L16.5596 6.39648Z" fill="currentColor"></path></svg>';
    var PLUS = '<div class="svg-plus"><svg xmlns="http://www.w3.org/2000/svg" width="1.125em" height="1.125em" viewBox="0 0 1024 1024"><path d="M0 0h1024v1024H0z" fill="none"/><path fill="currentColor" d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8"/><path fill="currentColor" d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8Z"/></svg></div>';
    var SHORTN = { containers: 'Containerized', serverless: 'Serverless', saas: 'SaaS & third-party', shadow: 'Shadow', endpoints: 'Endpoint' };
    /* five ways to present the agent types and their risks (2026-10-21, round two): none adds a new accordion style */
    var ARISK_SHORT = ['Unregistered, with no owner or rules.', 'Behavior shifts as models change.', 'Cloud-built, often without an owner.', 'Borrowed access inside your apps.', 'On devices, unseen by security.']; /* same order as AGENT_RISK: shadow first (2026-11-04) */ /* halved 2026-10-21 */
    var AUI_STEP = 0;
    var ZONE_IC = {containers: '<path d="M10 2.5l6.5 3.75v7.5L10 17.5l-6.5-3.75v-7.5Z"/><circle cx="10" cy="10" r="2.2"/><path d="M10 2.5v5.3M10 12.2v5.3M3.5 6.25l4.6 2.65M11.9 11.1l4.6 2.65"/>', serverless: '<path d="M3 6.5l4-2.3 4 2.3v4.6l-4 2.3-4-2.3Z"/><path d="M9 11.5l4-2.3 4 2.3v4.6l-4 2.3-4-2.3Z"/>', saas: '<rect x="2.5" y="4" width="15" height="12" rx="1"/><path d="M2.5 7.5h15"/><path d="M5.5 11h6M5.5 13.5h4"/>', shadow: '<path d="M10 3.5l5.5 12h-11Z" stroke-dasharray="2 2"/><path d="M10 3.5v12" stroke-dasharray="2 2"/>', endpoints: '<rect x="4" y="4" width="12" height="8.5" rx="1"/><path d="M2 15.5h16l-1.5-3h-13Z"/>'};
    /* 2026-10-22: the agent type icons follow the agents picked for the agent estate layer (review/agent-estate-lab):
       containers nested, serverless on demand, SaaS in an app window, shadow ghosted, endpoints on a device. Every agent is the same tetrahedron. */
    function tetIc(x, y, s, o) { o = o || {}; var P = function (a, b) { return (x + a * s).toFixed(2) + ' ' + (y + b * s).toFixed(2); };
      var A = P(0, -1), B = P(-0.92, 0.5), C = P(0.92, 0.42), D = P(0.08, 0.95), dash = o.dash ? ' stroke-dasharray="1.6 1.4"' : '', op = o.op == null ? 1 : o.op;
      return '<g opacity="' + op + '"><path d="M' + A + 'L' + B + 'L' + D + 'L' + C + 'Z" fill="#050505" stroke="none"/>' + /* masks whatever sits behind it */
        '<path d="M' + A + 'L' + B + 'L' + D + 'Z" fill="currentColor" fill-opacity="' + (o.dash ? 0.12 : 0.38) + '" stroke="none"/><path d="M' + A + 'L' + D + 'L' + C + 'Z" fill="currentColor" fill-opacity="' + (o.dash ? 0.06 : 0.18) + '" stroke="none"/>' +
        '<path d="M' + A + 'L' + B + 'L' + D + 'L' + C + 'Z M' + A + 'L' + D + '"' + dash + '/></g>'; }
    /* 2026-11-04 (comment): the icons redrawn from the agent estate layer's own glyphs, in the same 3D: near-black faces, orange edges,
       containerized inside a see-through cube, serverless with two fading echoes, SaaS in front of an app window, shadow grey and dotted, endpoint on a plinth */
    var IC_YAW = 25 * Math.PI / 180, IC_CY = Math.cos(IC_YAW), IC_SY = Math.sin(IC_YAW);
    function icP(o) { return function (x, y, z) { var xr = x * IC_CY - y * IC_SY, yr = x * IC_SY + y * IC_CY; return [o[0] + (xr - yr) * 0.866, o[1] + (xr + yr) * 0.5 - z]; }; }
    function icD(P, pts, close) { return 'M' + pts.map(function (p) { var q = P(p[0], p[1], p[2]); return q[0].toFixed(2) + ' ' + q[1].toFixed(2); }).join('L') + (close ? 'Z' : ''); }
    function icDepth(p) { return p[0] * IC_SY + p[1] * IC_CY; }
    function icTet(P, x, y, z, r, sp, o) { o = o || {}; var h = r * 1.6, A = [x, y, z + h], B = [0, 1, 2].map(function (k) { var t = sp + k * Math.PI * 2 / 3; return [x + r * Math.cos(t), y + r * Math.sin(t), z]; });
      var st = o.ghost ? ' stroke-dasharray="0.01 1.5" stroke-width="1.1"' : '', /* 2026-11-04: the shadow icon in the icon orange too, still dotted */ fill = o.ghost ? '#050505' : '#0C0C0C', op = o.op == null ? 1 : o.op;
      var faces = [[B[0], B[1], A], [B[1], B[2], A], [B[2], B[0], A]].map(function (f) { return { f: f, d: icDepth([(f[0][0] + f[1][0]) / 2, (f[0][1] + f[1][1]) / 2]) }; }).sort(function (a, b) { return a.d - b.d; });
      return '<g opacity="' + op + '"' + st + '><path d="' + icD(P, B, true) + '" fill="' + fill + '"/>' + faces.map(function (q) { return '<path d="' + icD(P, q.f, true) + '" fill="' + fill + '"/>'; }).join('') + '</g>'; }
    var AGENT_IC = (function () {
      var out = {}, P;
      /* containerized: the agent inside its container, a see-through cube (dashed hidden edges, a dot on each corner) */
      P = icP([10, 13.6]); var s = 4.4, zt = 8.2, x0 = -s, x1 = s, y0 = -s, y1 = s, C = [];
      [x0, x1].forEach(function (x) { [y0, y1].forEach(function (y) { [0, zt].forEach(function (z) { C.push([x, y, z]); }); }); });
      var back = [x0, y0]; /* the far corner for this yaw */
      out.containers = '<path d="' + icD(P, [[x0, y0, 0], [x1, y0, 0]]) + icD(P, [[x0, y0, 0], [x0, y1, 0]]) + icD(P, [[x0, y0, 0], [x0, y0, zt]]) + '" stroke-dasharray="1.2 1.2" stroke-width="0.8"/>' +
        icTet(P, 0, 0, 0.2, 2.7, 1.25) +
        '<path d="' + icD(P, [[x1, y0, 0], [x1, y1, 0], [x0, y1, 0]]) + icD(P, [[x1, y0, 0], [x1, y0, zt]]) + icD(P, [[x1, y1, 0], [x1, y1, zt]]) + icD(P, [[x0, y1, 0], [x0, y1, zt]]) + icD(P, [[x0, y0, zt], [x1, y0, zt], [x1, y1, zt], [x0, y1, zt]], true) + '" stroke-width="0.8"/>' +
        C.map(function (c) { var q = P(c[0], c[1], c[2]); return '<circle cx="' + q[0].toFixed(2) + '" cy="' + q[1].toFixed(2) + '" r="0.75" fill="currentColor" stroke="none"/>'; }).join('');
      /* serverless: the agent with two fading echoes behind it */
      P = icP([11.6, 14.2]); var r = 3.4;
      out.serverless = icTet(P, -r * 1.25, r * 1.25, 0, r * 0.8, 1.25, { op: 0.3 }) + icTet(P, -r * 0.62, r * 0.62, 0, r * 0.8, 1.25, { op: 0.6 }) + icTet(P, 0, 0, 0, r, 1.25);
      /* SaaS: an app window with a title bar, the agent standing in front of it */
      P = icP([9.6, 14.6]); var w = 6.4, hh = 8, wx = -2.6;
      out.saas = '<path d="' + icD(P, [[wx, -w / 2, 0.6], [wx, w / 2, 0.6], [wx, w / 2, 0.6 + hh], [wx, -w / 2, 0.6 + hh]], true) + '" fill="#0C0C0C"/><path d="' + icD(P, [[wx, -w / 2, hh - 1.2], [wx, w / 2, hh - 1.2]]) + '"/>' + icTet(P, 1.2, 0.6, 0, 2.9, 1.25);
      /* shadow: the same agent, grey and dotted */
      P = icP([10, 15.6]); out.shadow = icTet(P, 0, 0, 0, 4.4, 1.25, { ghost: true });
      /* endpoint: the agent on a device, a low plinth */
      P = icP([10, 13.4]); var pw = 4.6, ph = 1.6, top = [[-pw, -pw, ph], [pw, -pw, ph], [pw, pw, ph], [-pw, pw, ph]];
      out.endpoints = '<path d="' + icD(P, [[pw, -pw, 0], [pw, pw, 0], [pw, pw, ph], [pw, -pw, ph]], true) + '" fill="#0C0C0C"/><path d="' + icD(P, [[pw, pw, 0], [-pw, pw, 0], [-pw, pw, ph], [pw, pw, ph]], true) + '" fill="#0C0C0C"/><path d="' + icD(P, top, true) + '" fill="#0C0C0C"/>' + icTet(P, 0, 0, ph, 3.4, 1.25);
      return out;
    })();
    function agentIcon(id) { return '<span class="po-legend_icon is-agent" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">' + (AGENT_IC[id] || ZONE_IC[id] || '') + '</svg></span>'; }
    window.__poAgentIcon = function (id) { return AGENT_IC[id] ? '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">' + AGENT_IC[id] + '</svg>' : ''; }; /* platform-v3: shared with the stack panel */
    function legendHTML() {
      if (LEG === '3') /* 3 · icon tabs in one row; the picked type's line shows underneath */
        return '<div class="po-legend is-l3"><div class="po-ltabs">' + AGENT_RISK.map(function (r, i) { return '<button type="button" class="po-ltab' + (i ? '' : ' is-on') + '" data-ltab="' + i + '" data-item="' + r[2] + '">' + agentIcon(r[2]) + '<span class="po-legend_name">' + esc(SHORTN[r[2]]) + '</span></button>'; }).join('') + '</div><p class="po-ldesc" aria-live="polite">' + esc(ARISK_SHORT[0]) + '</p></div>';
      return '<div class="po-legend is-l' + LEG + '">' + AGENT_RISK.map(function (r, i) {
        if (LEG === '2') /* 2 · icon in its own column, type and line stacked beside it */
          return '<div class="po-legend_row" data-item="' + r[2] + '">' + agentIcon(r[2]) + '<div class="po-legend_text"><span class="po-legend_name">' + esc(SHORTN[r[2]]) + '</span><span class="po-legend_risk">' + esc(ARISK_SHORT[i]) + '</span></div></div>';
        if (LEG === '4') /* 4 · icon and type share one line, the line runs full width below */
          return '<div class="po-legend_row" data-item="' + r[2] + '"><div class="po-legend_head">' + agentIcon(r[2]) + '<span class="po-legend_name">' + esc(SHORTN[r[2]]) + '</span></div><span class="po-legend_risk">' + esc(ARISK_SHORT[i]) + '</span></div>';
        /* 1 · icon, type, line, top to bottom */
        return '<div class="po-legend_row" data-item="' + r[2] + '">' + agentIcon(r[2]) + '<span class="po-legend_name">' + esc(SHORTN[r[2]]) + '</span><span class="po-legend_risk">' + esc(ARISK_SHORT[i]) + '</span></div>'; }).join('') + '</div>';
    }
    function agentTypesHTML() {
      if (AUI === 'r') /* R · rotator (2026-11-05): one agent type at a time, crossfading every 2 seconds; pauses on hover */
        return '<div class="po-legend is-l2 po-rot" aria-live="polite">' + AGENT_RISK.map(function (r, i) { return '<div class="po-legend_row po-rot_item' + (i === 0 ? ' is-on' : '') + '" data-item="' + r[2] + '"' + (i ? ' aria-hidden="true"' : '') + '>' + agentIcon(r[2]) + '<div class="po-legend_text"><span class="po-legend_name">' + esc(SHORTN[r[2]]) + '</span><span class="po-legend_risk">' + esc(ARISK_SHORT[i]) + '</span></div></div>'; }).join('') + '</div>';
      var ddTrigger = '<button type="button" class="po-dd_trigger" aria-expanded="false"><span class="btn-text">Explore agent types</span><span class="po-dd_icon" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg></span></button>';
      if (AUI === 'a') /* A · Legend under the same orange trigger as D: one tight line per type, hover lights its zone (2026-10-21: folded into an accordion) */
        return '<div class="po-dd"' + '>' + ddTrigger + '<div class="po-dd_menu po-dd_menu-legend" hidden>' + legendHTML() + '</div></div>';
      if (AUI === 'b') /* B · Stepper: one type at a time, the panel's own flip arrows, the zone lights as you step */
        return '<div class="po-step" data-item="' + AGENT_RISK[AUI_STEP][2] + '"><div class="po-step_bar"><span class="po-stack_link-eyebrow">Agent types</span><div class="po-stack_flip"><button type="button" class="po-stack_flip-btn" data-astep="-1" aria-label="Previous type"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5L5.5 8L10 12.5"/></svg></button><span class="po-stack_flip-count">' + (AUI_STEP + 1) + ' / 5</span><button type="button" class="po-stack_flip-btn" data-astep="1" aria-label="Next type"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5"/></svg></button></div></div><p class="po-step_name">' + esc(AGENT_RISK[AUI_STEP][0]) + '</p><p class="po-step_risk">' + esc(AGENT_RISK[AUI_STEP][1]) + '</p></div>';
      if (AUI === 'c') /* C · Chips swap the body copy: the paragraph is the "all" state; a chip replaces it with that type's risk, the panel never grows */
        return '<div class="po-chips">' + [['All agents', null, null]].concat(AGENT_RISK.map(function (r, i) { return [SHORTN[r[2]], i, r[2]]; })).map(function (c, k) { return '<button type="button" class="po-chip tag-component-wrap w-variant-5d356c20-6435-692e-9919-e0400ef8dda2' + (k === 0 ? ' is-on' : '') + '" data-chip="' + (c[1] == null ? '' : c[1]) + '"' + (c[2] ? ' data-item="' + c[2] + '"' : '') + '><span class="tag-component"><span class="tag-text w-variant-5d356c20-6435-692e-9919-e0400ef8dda2">' + esc(c[0]) + '</span></span></button>'; }).join('') + '</div>';
      if (AUI === 'd') /* D · Dropdown: the site's Dropdown component (nav style) opens over the page, name + risk per item, nothing pushed down */
        return '<div class="po-dd"><button type="button" class="po-dd_trigger" aria-expanded="false"><span class="btn-text">Explore agent types</span><span class="po-dd_icon" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg></span></button><div class="platform-dropdown w-variant-93d43273-8314-c7a1-5bf6-2fc3289a61d5 po-dd_menu" hidden>' + AGENT_RISK.map(function (r) { return '<div class="small-devices-dropdown w-variant-93d43273-8314-c7a1-5bf6-2fc3289a61d5 po-dd_item" data-item="' + r[2] + '"><div class="dropdown-main-text w-variant-93d43273-8314-c7a1-5bf6-2fc3289a61d5">' + esc(r[0]) + '</div><div class="dropdown-subtext w-variant-93d43273-8314-c7a1-5bf6-2fc3289a61d5">' + esc(r[1]) + '</div></div>'; }).join('') + '</div></div>';
      /* E · In the prose: the body paragraph itself names the five types as terms; hovering one lights its zone and shows its risk on one line below. No extra UI at all */
      return '<p class="po-terms_risk" data-terms-risk>Hover a type to see its risk.</p>';
    }
    /* E: the paragraph with each type as a term */
    var TERMS = [['containers', 'containers', 0], ['serverless platforms', 'serverless', 1], ['SaaS tools', 'saas', 2], ['shadow agents', 'shadow', 3], ['employee devices', 'endpoints', 4]];
    function termsBody() { var t = function (i) { return '<span class="po-term" data-item="' + TERMS[i][1] + '" data-risk="' + TERMS[i][2] + '">' + esc(TERMS[i][0]) + '</span>'; };
      return 'Alterion connects to agents wherever they run: in ' + t(0) + ', on ' + t(1) + ', inside ' + t(2) + ', as unregistered ' + t(3) + ' and on ' + t(4) + '.'; }
    function riskHTML() { return '<div class="po-risks">' + AGENT_RISK.map(function (r) { return '<div class="po-risk" data-item="' + r[2] + '"><span class="po-risk_name">' + esc(r[0]) + '</span><span class="po-risk_line">' + esc(r[1]) + '</span></div>'; }).join('') + '</div>'; }
    /* an accordion: steps (numbered, detail hidden) or tools (detail shown truncated under the headline); one open at a time */
    function accHTML(list, steps) { return '<div class="po-acc' + (steps ? ' is-steps' : ' is-tools') + '">' + list.map(function (r, i) {
        return steps
          ? '<div class="po-acc_item" data-item="' + r[4] + '"><button type="button" class="po-acc_head" aria-expanded="false"><span class="po-acc_num">' + r[0] + '</span><span class="po-acc_name">' + esc(r[1]) + '</span><span class="po-acc_sum">' + esc(r[2]) + '</span>' + caret + '</button><div class="po-acc_body"><p>' + esc(r[3]) + '</p></div></div>'
          : '<div class="po-acc_item" data-item="' + r[3] + '"><button type="button" class="po-acc_head" aria-expanded="false">' + toolIcon(r[3]) + '<span class="po-acc_name">' + esc(r[0]) + '</span>' + caret + '</button><div class="po-acc_body"><p>' + esc(r[2]) + '</p></div></div>'; }).join('') + '</div>'; }
    var stackPanel = document.querySelector('[data-po="stack-panel"]'), stackArt = document.querySelector('[data-embed="stack-explorer"]');
    var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    var chev = '<span class="po-explorer_row-go" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5L10.5 8L6 12.5"/></svg></span>';
    /* hover a zone or block on the layer in view: a small window with what it is (draft copy) */
    var TIPS = {
      containers: ['Where it runs', 'Containerized agents', 'Agents running in Kubernetes and other container platforms.'], /* how we connect left out 2026-10-19 */
      serverless: ['Where it runs', 'Serverless agents', 'Agents built on cloud agent platforms such as AWS AgentCore, GCP Vertex and Azure Foundry.'], /* how we connect left out 2026-10-19 */
      saas: ['Where it runs', 'SaaS & third-party agents', 'Agents inside the tools your teams already use, from data platforms to CRMs and assistants.'], /* how we connect left out 2026-10-19 */
      shadow: ['Where it runs', 'Shadow agents', 'Agents nobody registered, found across your environment so every one has an owner.'], /* how we connect left out 2026-10-19 */
      endpoints: ['Where it runs', 'Endpoint agents', 'Agents and AI on employee laptops and desktops.'], /* how we connect left out 2026-10-19 */
      gateway: ['Where it decides', 'Gateway', 'The single entry point for agent traffic. Every request passes through here before it reaches a tool, a model or your data.'],
      governance: ['Where it decides', 'Governance', 'Your rules, applied to every agent and enforced the moment an action breaks them.'],
      threat: ['Where it decides', 'Threat Engine (SLMs)', 'Small language models trained to spot risky agent behavior as it happens.'],
      policy: ['Where it decides', 'Policy Engine', 'Checks every agent action against your policies and decides: allow, notify, ask or block.'],
      eval: ['Where it decides', 'Eval Engine', 'Tests agents before and after they ship, and catches drift from what they were built to do.'],
      siem: ['Where it reports', 'SIEM & SOAR', 'Alerts with full context flow to your SIEM, and automated responses run through your SOAR.'],
      grc: ['Where it reports', 'GRC System', 'Audit-ready evidence for SOC 2, ISO 42001, NIST AI RMF and the EU AI Act.'],
      cicd: ['Where it reports', 'CI/CD Pipeline', 'Checks agents before they ship, so risky changes stop in the pipeline.']
    };
    var tipEl = document.querySelector('[data-po="stack-tip"]');
    function showTip(id, r) {
      if (!tipEl) return;
      if (!id || !TIPS[id]) { tipEl.classList.remove('is-on'); var ld = tipEl.parentNode && tipEl.parentNode.querySelector('.po-stack_leader'); if (ld) ld.classList.remove('is-on'); return; }
      var t = TIPS[id];
      tipEl.querySelector('.po-stack_tip-eyebrow').textContent = t[0]; tipEl.querySelector('.po-stack_tip-title').textContent = t[1]; tipEl.querySelector('.po-stack_tip-body').textContent = t[2];
      var tw = tipEl.offsetWidth || 280, th = tipEl.offsetHeight || 140, gap = 14;
      var lead = tipEl.parentNode.querySelector('.po-stack_leader'); if (lead) lead.classList.remove('is-on');
      if (r.agent) { /* 2026-11-12: every agent's window sits in the same place, the empty top-left of the stage, with an elbow leader down to the (lifted) agent */
        var ax = 0, acx = (r.left + r.right) / 2, atop = r.top - (r.lift || 0) - 4, ay = acx > tw + 16 ? 0 : Math.max(-64, Math.min(0, atop - 28 - th)), d; /* nudged up (at most 64px) when the agent sits right under the window, so the leader always shows */
        if (!lead) { lead = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lead.setAttribute('class', 'po-stack_leader'); lead.setAttribute('aria-hidden', 'true'); lead.innerHTML = '<path fill="none" stroke="rgba(237,237,234,0.5)" stroke-width="1"/><circle r="2.5" fill="#EDEDEA"/>'; tipEl.parentNode.insertBefore(lead, tipEl); }
        if (acx > ax + tw + 16) { var my = ay + th / 2; d = 'M' + (ax + tw) + ' ' + my + ' H' + acx + ' V' + atop; } /* out from the window's right edge, across, then down (or up) to the agent */
        else { var bx = Math.max(ax + 16, Math.min(ax + tw - 16, acx)); d = 'M' + bx + ' ' + (ay + th) + ' V' + (atop - 10) + ' L' + acx + ' ' + atop; } /* the agent is under the window: straight down from its bottom edge */
        lead.querySelector('path').setAttribute('d', d); var c = lead.querySelector('circle'); c.setAttribute('cx', acx); c.setAttribute('cy', atop); lead.classList.add('is-on');
        tipEl.style.left = ax + 'px'; tipEl.style.top = ay + 'px'; tipEl.classList.add('is-on'); return; }
      var x = r.right + gap, side = true; if (x + tw > r.width - 8) x = r.left - gap - tw; if (x < 8) { side = false; x = Math.max(8, Math.min(r.width - tw - 8, (r.left + r.right) / 2 - tw / 2)); }
      var y = side ? Math.max(8, Math.min(r.height - th - 8, (r.top + r.bottom) / 2 - th / 2)) : (r.bottom + gap + th <= r.height - 8 ? r.bottom + gap : Math.max(8, r.top - gap - th)); /* 2026-11-12: no room at either side: below the part (or above), never on top of it */
      tipEl.style.left = x + 'px'; tipEl.style.top = y + 'px'; tipEl.classList.add('is-on');
    }
    /* prototype: compare camera angles for the tech stack (45 = corner toward you, 0 = flat edge toward you) */
    var yawQ = /[?&]angle=(\d+p?)/.exec(location.search), STACK_VIEW = yawQ ? yawQ[1] : '25', STACK_YAW = parseFloat(STACK_VIEW), STACK_PERSP = /p$/.test(STACK_VIEW);
    /* prototype: where the layer tag stands (plane units, 0-100), how high it floats, and how its box sits on the stem (0 = box to the right, 1 = to the left) */
    var TAG = { x: 49, y: 0, rise: 28, align: 0.5, drop: 0 }; // chosen 2026-10-13 // chosen 2026-10-13: on the layer's back edge
    var STACK_STYLE = 'lattice';
    /* 2026-10-22: if any hero layer label would cross the content frame's right edge, hide all three together */
    function heroLabelsFit() {
      var box = document.querySelector('.po-hero-maplabels'), hero = box && box.closest('.po-hero'); if (!hero) return;
      var hr = hero.getBoundingClientRect(), edge = hr.right - Math.max(16, (hr.width - 1200) / 2), over = false;
      box.querySelectorAll('.po-hero-maplabel.is-placed').forEach(function (l) { if (l.getBoundingClientRect().right > edge - 8) over = true; });
      box.classList.toggle('is-clipped', over);
    }
    var hlT; window.addEventListener('resize', function () { clearTimeout(hlT); hlT = setTimeout(heroLabelsFit, 200); });
    /* 2026-10-21 prototype: three heroes (switch top right of the hero; #hero-b / #hero-c in the link). A: statement + a row naming the three layers;
       B: copy beside a still picture of the full stack; C: copy over a large lit close-up of the control plane */
    var heroEl = document.querySelector('.po-hero'), heroArt = document.querySelector('[data-hero-art]'), HERO_MODE = 'c', HERO_INTRO = (function () { try { var v = sessionStorage.getItem('po-hero-intro3'); return v === 'build' ? v : 'warm'; } catch (e) { return 'warm'; } })(); /* Warm by default since 2026-10-26 */ /* hero C only since 2026-10-26 */
    function heroPicture(mode) { if (!heroArt || !window.StackExplorerLattice) return; var old = heroArt.querySelector('canvas'); if (old) old.remove(); var cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); heroArt.insertBefore(cv, heroArt.firstChild); if (mode === 'a') return;
      var o = { still: true, noTags: true, yaw: 25, tagCfg: { x: 49, y: 0, rise: 28, align: 0.5, drop: 0 } };
      if (mode === 'b' || mode === 'd') { o.all = true; o.allGap = 1.2; } else o = { only: 'plane', start: 'plane', still: true /* no data dots moving (2026-10-27) */, noTags: true, yaw: 25, grey: true /* 2026-11-04 comment: unlit, no orange */ }; /* C: the About page hero animation (2026-10-26): the control plane alone, packets running, same mount options as the About pocket */
      if (mode === 'd') o.onAnchors = function (an) { heroArt.querySelectorAll('.po-hero-maplabel').forEach(function (l) { var p = an[l.getAttribute('data-anchor')]; if (!p) return; l.style.right = 'auto'; l.style.left = (p[0] + 8) + 'px'; l.style.top = p[1] + 'px'; l.classList.add('is-placed'); });
        /* 2026-10-22: if any label would cross the content frame's right edge, hide all three together */
        requestAnimationFrame(heroLabelsFit); }; /* pin each label's line to its layer's right corner */
      try { StackExplorerLattice.mount(heroArt, o); } catch (e) {} }
    function setHero(mode) { HERO_MODE = mode; if (heroEl) heroEl.setAttribute('data-hero-mode', mode); document.body.setAttribute('data-hero', mode); document.querySelectorAll('[data-hero]').forEach(function (x) { x.classList.toggle('is-on', x.dataset.hero === mode); }); heroPicture(mode); }
    var heroReplay = document.querySelector('[data-hero-replay]'); if (heroReplay) heroReplay.addEventListener('click', function () { heroPicture('c'); }); /* replays the hero build */
    /* 2026-10-26: hero C only; the Intro switch (Warm / Build) replays the hero with that load animation */
    document.querySelectorAll('[data-hero-intro]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.heroIntro === HERO_INTRO);
      b.addEventListener('click', function () { HERO_INTRO = b.dataset.heroIntro; try { sessionStorage.setItem('po-hero-intro3', HERO_INTRO); } catch (e) {} document.querySelectorAll('[data-hero-intro]').forEach(function (x) { x.classList.toggle('is-on', x === b); }); heroPicture('c'); }); });
    document.querySelectorAll('[data-hero-intro]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.heroIntro === HERO_INTRO);
      b.addEventListener('click', function () { HERO_INTRO = b.dataset.heroIntro; try { sessionStorage.setItem('po-hero-intro2', HERO_INTRO); } catch (e) {}
        document.querySelectorAll('[data-hero-intro]').forEach(function (x) { x.classList.toggle('is-on', x === b); }); heroPicture('c'); }); });
    /* 2026-10-21 prototype: the control plane cubes with their objects, or empty (switch above the stack; #empty in the link opens empty) */
    var CUBES_EMPTY = true; /* 2026-11-04: the cubes stay empty (no inner blocks) */ /* the cubes keep their objects; the With objects / Empty switch was removed (2026-10-22) */
    /* 2026-10-21 prototype: how a picked solution is shown, exploded stack or flat flow diagram (#flow in the link opens Flow) */
    var SOL_VIEW = /flow/.test(location.hash) ? 'flow' : 'explode';
    document.querySelectorAll('[data-solview]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.solview === SOL_VIEW);
      b.addEventListener('click', function () { SOL_VIEW = b.dataset.solview; document.querySelectorAll('[data-solview]').forEach(function (x) { x.classList.toggle('is-on', x === b); }); if (stackLat && stackLat.solView) stackLat.solView(SOL_VIEW); }); });
    document.querySelectorAll('[data-cubes]').forEach(function (b) { b.classList.toggle('is-on', (b.dataset.cubes === 'empty') === CUBES_EMPTY);
      b.addEventListener('click', function () { CUBES_EMPTY = b.dataset.cubes === 'empty'; document.querySelectorAll('[data-cubes]').forEach(function (x) { x.classList.toggle('is-on', x === b); }); if (stackLat && stackLat.cubesEmpty) stackLat.cubesEmpty(CUBES_EMPTY); }); });
/* Lattice only (2026-10-21): the Current and Exploded styles are off while we work on it */ // Lattice is the primary style (2026-10-13) // prototype: the exploded-stack look as an alternative
    var stackEx = stackArt && window.StackExplorer ? StackExplorer.mount(stackArt, { start: 'agents', xray: STACK_STYLE === 'exploded', tagCfg: TAG, layerNames: { agents: STACK.agents.title.replace(/^Your /, ''), plane: STACK.plane.title, systems: STACK.systems.title.replace(/^Your /, '') } /* enterprise voice: no "your" on the graphic */, yaw: STACK_YAW, persp: STACK_PERSP, onItem: function (id, r) { if (stackEx === stackMain) showTip(id, r); }, onIntro: function () { if (stackEx === stackMain) stackArt.classList.add('is-ready'); }, onReset: function () { if (stackEx !== stackMain) return; stackArt.classList.remove('is-ready'); showTip(null); setStackRow('agents', true); }, onSelect: function (id) { if (stackEx === stackMain) setStackRow(id, true); } }) : null;
    /* prototype: the "Lattice" style is the v170 engine (lattice tops and sides, dashed zones), mounted on its own canvas over the same stage */
    var stackMain = stackEx, stackLatRoot = document.querySelector('[data-embed="stack-lattice"]'), stackLat = null, stackHome = null;
    function useStackStyle(st) {
      if (st === 'lattice' && stackLatRoot && window.StackExplorerLattice) {
        stackLatRoot.hidden = false; stackArt.classList.add('is-lattice');
        if (!stackLat) { var live = function () { return stackEx === stackLat; }; /* only the style on screen may drive the page */ stackLat = StackExplorerLattice.mount(stackLatRoot, { drawIn: false /* 2026-11-11: draw-in turned off at the user's request (was true: draws into existence, as on Draco, 2026-11-10) */, still: true /* no data moving (2026-10-21) */, grey: true /* 2026-11-04: the control plane cubes stay grey, never warm to orange */, cubesEmpty: CUBES_EMPTY, solView: SOL_VIEW, start: 'agents', tagCfg: TAG, layerNames: { agents: STACK.agents.title.replace(/^Your /, ''), plane: STACK.plane.title, systems: STACK.systems.title.replace(/^Your /, '') } /* enterprise voice: no "your" on the graphic */, stackNames: { agents: 'Agent estate', plane: 'Alterion\ncontrol plane', systems: 'Existing\ntools' }, stack: window.__poPlaneMode === 'stack', yaw: 25, onAgentPick: function (id) { if (window.__poPickAgent) window.__poPickAgent(id, true); }, onItem: function (id, r) { if (live()) showTip(id, r); }, onIntro: function () { if (live()) stackArt.classList.add('is-ready'); }, onReset: function () { if (!live()) return; stackArt.classList.remove('is-ready'); showTip(null); setStackRow('agents', true); }, onSelect: function (id) { if (live()) setStackRow(id, true); } }); }
        stackEx = stackLat; window.__poStackLat = stackLat; /* the slab tuner reaches the engine here */ if (stackLat.stack && (window.__poPlaneMode === 'stack' || window.__poPlaneMode === 'stack3')) stackLat.stack(true, window.__poPlaneMode === 'stack3'); /* the View pick can land after the mount */
        if (!stackHome && window.StackHome) { var shRoot = document.createElement('div'); shRoot.className = 'po-stackhome'; shRoot.hidden = true; stackArt.appendChild(shRoot); stackHome = StackHome.mount(shRoot, { onItem: function (id, r) { showTip(id, r); } }); } /* the View tab's Stack (homepage): the alterion.ai stack drawn over the graphic */
        if (stackHome) { stackHome.show(window.__poPlaneMode === 'stack2'); stackArt.classList.toggle('is-home', window.__poPlaneMode === 'stack2'); stackHome.focus(STACK_ROW); }
      } else {
        if (stackLatRoot) stackLatRoot.hidden = true; stackArt.classList.remove('is-lattice'); stackEx = stackMain;
        if (stackMain && stackMain.style) stackMain.style(st === 'exploded');
      }
      if (stackEx) { stackEx.select(STACK_ROW); if (stackEx.settle && stackArt.classList.contains('is-ready')) stackEx.settle(); }
      if (stackArt) stackArt.__stack = stackEx;
    }
    /* one layer at a time (starts on the control plane): the panel explains it and lists the three layers to move between */
    /* prototype: layouts for the control plane's "how it works" list (A rows, B timeline, C pipeline, D sentence) */
    var FLOW = 'b'; // the timeline (chosen 2026-10-13; the other layouts are kept in flowHTML for now)
    /* the control plane row by product (2026-11-03 comment); mapping per the IA notes: Draco = gateway, governance, policy + eval feeding it; Aquila = endpoint agents through gateway and policy; Helix = the threat engine reading every agent */
    var PROD_SET = { draco: ['gateway', 'governance', 'policy'] /* 2026-11-09: Threat Engine (scanning) no longer credited to Draco */, aquila: ['gateway', 'policy'], helix: ['gateway', 'governance', 'threat', 'policy', 'eval'] /* 2026-11-10: Helix touches every cube, Threat Engine (SLMs) included */ }, PROD_ON = null;
    var PROD_MORE = { /* 2026-11-16: [value line, how it works: short and solution-led, with the live site's own numbers: 100% OWASP Agentic Top 10 (Draco page), <100 ms verdicts and 97.5% accuracy (Solutions pages), milliseconds locally (Aquila page)] */
      draco: ['Draco is the runtime control plane. It finds every agent and enforces what each one may do, with no code changes.', 'Every agent action passes through the Gateway, and Governance checks it against that agent\u2019s rules. The Policy Engine returns a verdict in under 100 milliseconds, blocking off-policy actions before they reach enterprise systems.'],
      aquila: ['Aquila checks each agent action on employee devices before it happens, including coding agents and browser AI.', 'Aquila runs a local Gateway on the endpoint, above encryption, with no TLS termination. The Policy Engine\u2019s rules, set once in Draco, are enforced there in milliseconds.'],
      helix: ['Helix is the intelligence layer: specialized small language models that judge each agent\u2019s intent and risk inside the environment, and learn with the enterprise.', 'Helix reads each call at the Gateway and scores it in the Threat Engine in under 100 milliseconds. Those scores inform Governance, the Policy Engine and the Eval Engine.'] };
    window.__poProd = { more: function () { return PROD_MORE; }, how: function (p) { return howHTML(p); }, mark: function (p) { return markSVG(p); } }; /* 2026-11-16: shared with the Heavy Compact control plane view */
    var howHTML = function (pid) { var d = PROD_MORE[pid] || ['', '']; return '<div data-component="Eyebrow" data-wf--eyebrow--eyebrow-color="red" class="eyebrow-component table-1"><div remove-margin="true" class="eyebrow">How it works</div></div><p class="po-pdetail_text is-detail">' + esc(d[1]) + '</p>'; }; /* Zoom version: the longer line under the product tags (2026-11-09, brand-voice checked) */
    var FEAT_IC = { radar: '<path d="M4.5 15.5a7.8 7.8 0 1 1 11 0"/><path d="M7.2 12.8a4 4 0 1 1 5.6 0"/><circle cx="10" cy="10" r="1.2"/>', shield: '<path d="M10 2.8l6 2.4v4.4c0 3.8-2.6 6.4-6 7.6-3.4-1.2-6-3.8-6-7.6V5.2z"/><path d="M7.3 10l1.9 1.9 3.6-3.8"/>', doc: '<rect x="4.5" y="2.8" width="11" height="14.4" rx="1"/><path d="M7.3 7h5.4M7.3 10h5.4M7.3 13h3.2"/>',
      code: '<path d="M7.5 6.5L4 10l3.5 3.5M12.5 6.5L16 10l-3.5 3.5"/>', browser: '<rect x="2.8" y="4" width="14.4" height="12" rx="1"/><path d="M2.8 7.4h14.4"/><circle cx="5.2" cy="5.7" r=".5"/>', device: '<rect x="4" y="4.5" width="12" height="8.5" rx="1"/><path d="M2.5 15.5h15"/>',
      models: '<circle cx="5.5" cy="10" r="2.2"/><circle cx="14.5" cy="5.5" r="2.2"/><circle cx="14.5" cy="14.5" r="2.2"/>', graph: '<circle cx="5" cy="10" r="2"/><circle cx="15" cy="5" r="2"/><circle cx="15" cy="15" r="2"/><path d="M6.8 9.1l6.4-3.2M6.8 10.9l6.4 3.2M15 7v6"/>', lock: '<rect x="4.5" y="9" width="11" height="8" rx="1"/><path d="M7 9V6.6a3 3 0 0 1 6 0V9"/>' };
    var PROD_FEAT = { /* Zoom version: three selling points per product, from each product page (2026-11-09, brand-voice checked) */
      draco: [['radar', 'Discover', 'Every agent, sanctioned or shadow, with no code changes or SDKs.'], ['shield', 'Protect', 'Real-time guardrails on every prompt, action and response.'], ['doc', 'Comply', 'Audit-ready evidence for SOC 2, ISO 42001 and NIST AI RMF.']],
      aquila: [['code', 'Code', 'Checks prompts, tool calls and commits before they run.'], ['browser', 'Browser', 'Stops sensitive data in AI apps before it leaves the tab.'], ['device', 'Local gateway', 'Sees desktop assistants, CLI agents and local models.']],
      helix: [['models', 'Specialized models', 'Dedicated models for intent, identity, data, tools, security and policy.'], ['graph', 'Collective reasoning', 'Signals across every domain inform each other in real time.'], ['lock', 'Sovereign by design', 'Prompts and telemetry stay inside the enterprise.']] };
    function featHTML(pid) { return (PROD_FEAT[pid] || []).map(function (f) { return '<div class="po-pfeat_row"><span class="po-pfeat_icon" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' + FEAT_IC[f[0]] + '</svg></span><span class="po-pfeat_text"><span class="po-pfeat_name">' + esc(f[1]) + '</span><span class="po-pfeat_line">' + esc(f[2]) + '</span></span></div>'; }).join(''); }
    var PROD_TAGS = { draco: ['gateway', 'governance', 'policy'] /* 2026-11-09: Threat Engine (scanning) no longer credited to Draco */, aquila: ['gateway', 'policy'], helix: ['gateway', 'governance', 'threat', 'policy', 'eval'] }; /* the parts each tile names; Helix names every cube and runs its wires (2026-11-10) */ /* on the control plane layer only, no zoom (2026-11-03) */
    var PROD_SAY = [['draco', 'Draco', 'The runtime core of the control plane, finding every agent and governing and securing each action as it happens.'], ['aquila', 'Aquila', 'Extends the control plane to employee devices, deciding on every agent action before it runs.'], ['helix', 'Helix', 'Supplies the intelligence, reading intent, behavior and risk so each decision across the control plane is informed.']]; /* tied to the cubes each one lights (2026-11-04 comment; brand-voice checked) */
    function prodFlowHTML() {
      return '<div class="po-explorer_more"><div class="po-flow is-prod po-ptiles">' + PROD_SAY.map(function (r, i) { /* 2026-11-05: one tile per product, mark + name on top, the line below */
        var mk = document.querySelector('[data-product-mark="' + r[0] + '"] svg'); return '<div class="po-flow_step po-ptile" data-cpp="' + r[0] + '"><a class="po-ptile_link" href="/platform/' + r[0] + '">View product</a><h4 class="po-flow_part po-ptile_head">' + (mk ? '<span class="po-pmark">' + mk.outerHTML + '</span>' : '') + esc(r[1]) + '</h4><p class="po-flow_line po-ptile_body">' + esc(r[2]).replace(/\[([^\]|]+)\|(\w+)\]/g, function (m, w, id) { return '<button type="button" class="po-cube-term" data-show="' + id + '">' + w + '</button>'; }) + '</p></div>'; }).join('') + '</div>' + prodChipsHTML() + '</div>'; } /* cube names open their info window on hover (2026-11-04 comment) */
    function prodChipsHTML() { /* Zoom version (2026-11-09): the products as clickable tags with their marks; the picked one shows a longer line and a link to its page */
      return '<div class="po-pchips_wrap"><div class="po-pchips" role="tablist" aria-label="Products">' + PROD_SAY.map(function (r, i) { var mk = document.querySelector('[data-product-mark="' + r[0] + '"] svg');
        return '<button type="button" class="po-pchip" role="tab" data-pchip="' + r[0] + '" aria-selected="' + (i ? 'false' : 'true') + '">' + (mk ? '<span class="po-pmark">' + mk.outerHTML + '</span>' : '') + '<span>' + esc(r[1]) + '</span></button>'; }).join('') + '</div>'
        + '<div class="po-pdetail" role="tabpanel"><p class="po-pdetail_text">' + esc(PROD_MORE.draco[0]) + '</p><div class="po-phow">' + howHTML('draco') + '</div><a class="po-pdetail_link" href="/platform/draco"><span class="po-pmark po-pdetail_mark">' + markSVG('draco') + '</span><span>View full product details</span></a></div></div>'; }
    function markSVG(pid) { var mk = document.querySelector('[data-product-mark="' + pid + '"] svg'); return mk ? mk.outerHTML : ''; } /* the picked product's mark sits beside its link (2026-11-09) */
    function prodLeave() { if (!PROD_ON) return; PROD_ON = null; if (stackEx && stackEx.product) stackEx.product(null); }
    function flowHTML(L) {
      var main = L.short.filter(function (r) { return !r[4]; }), loop = L.short.filter(function (r) { return r[4]; })[0];
      var h = '<div class="po-explorer_more">' + (L.lead ? '<p class="po-stack_lead">' + esc(L.lead) + '</p>' : '<p class="po-stack_link-eyebrow">' + esc(L.listLabel) + '</p>'); /* 2/3 leads with one line of body text instead of the eyebrow (2026-10-21) */
      var loopHTML = loop ? '<div class="po-flow_loop" data-item="' + loop[3] + '"><span class="po-flow_loop-mark" aria-hidden="true">\u21ba</span><span><span class="po-flow_name">' + esc(loop[0]) + '</span> <span class="po-flow_text">' + esc(loop[1]) + ', on its own loop</span></span></div>' : '';
      if (FLOW === 'b') { /* a vertical timeline: the action travels down through each part, one line each, the part named in orange */
        var SAY = { gateway: ['', 'Gateway', ' takes in every agent action.'], threat: ['', 'Threat Engine', ' scans it for risky behavior.'], policy: ['', 'Policy Engine', ' checks it against your rules.'], governance: ['', 'Governance', ' enforces the verdict.'], evalx: ['', 'Eval Engine', ' tests agents before they ship, on its own loop.'] };
        var line = function (k) { var s = SAY[k]; return esc(s[0]) + '<button type="button" class="po-flow_part" data-show="' + (k === 'evalx' ? 'eval' : k) + '">' + esc(s[1]) + '</button>' + esc(s[2]); };
        h += '<div class="po-flow is-timeline">' + main.map(function (r) {
          return '<div class="po-flow_step" data-item="' + r[3] + '"><span class="po-flow_dot">' + esc(r[2]) + '</span><p class="po-flow_line">' + line(r[3]) + '</p></div>'; }).join('') + '</div>';
        if (loop) h += '<div class="po-flow_loop" data-item="' + loop[3] + '"><span class="po-flow_loop-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 3.5v4h4"/></svg></span><p class="po-flow_line">' + line('evalx') + '</p></div>';
      } else if (FLOW === 'c') { /* a pipeline of chips; the hovered one explains itself underneath */
        h += '<div class="po-flow is-pipe">' + main.map(function (r, i) {
          return (i ? '<span class="po-flow_pipe-arrow" aria-hidden="true">\u2192</span>' : '') + '<button type="button" class="po-flow_chip' + (i ? '' : ' is-on') + '" data-item="' + r[3] + '" data-say="' + esc(r[1]) + '"><span class="po-flow_dot">' + esc(r[2]) + '</span>' + esc(r[0].replace(' engine', '')) + '</button>'; }).join('') + '</div>';
        h += '<p class="po-flow_say" data-flow-say><span class="po-flow_name">' + esc(main[0][0]) + '</span> ' + esc(main[0][1]) + '</p>' + loopHTML;
      } else { /* one sentence that walks the action through, each part named in white */
        h += '<p class="po-flow_sentence">Every action enters the <span class="po-flow_term" data-item="gateway">Gateway</span>, is scanned by the <span class="po-flow_term" data-item="threat">Threat Engine</span>, checked by the <span class="po-flow_term" data-item="policy">Policy Engine</span>, and the verdict is enforced by <span class="po-flow_term" data-item="governance">Governance</span>.</p>' + loopHTML;
      }
      return h + '</div>';
    }
    /* prototype: layouts for the agent estate's "How we plug in" list (A rows, B chips, C icons + chips) */
    var SHOW_PLUG = false /* how we connect left out 2026-10-19 (feedback) */, PLUG = 'c'; // icons + arrows (chosen 2026-10-13; chips and plain-text treatments dropped)
    var PLUGS = [ // [agent type, zone id on the illustration, [method, built by Alterion?]...]
      ['Containerized agents', 'containers', [['SDK', 1], ['eBPF sensor', 1]]],
      ['Serverless agents', 'serverless', [['Cloud platform integrations', 1]]],
      ['SaaS & third-party agents', 'saas', [['App & API integrations', 1]]],
      ['Shadow agents', 'shadow', [['Discovery sensors', 1]]],
      ['Endpoint agents', 'endpoints', [['Aquila Code', 1], ['CrowdStrike', 0]]]];
    function plugHTML(L) { /* agent type (with its icon) -> how we plug in; the methods read in plain white */
      var arrow = '<span class="po-stack_link-arrow"%s><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10"/><path d="M9 4l4 4-4 4"/></svg></span>';
      var h = '<div class="po-explorer_more"><p class="po-stack_link-eyebrow">' + esc(L.listLabel) + '</p><div class="po-stack_links">';
      PLUGS.forEach(function (r) {
        var at = ' data-item="' + r[1] + '" data-zone="' + r[1] + '"';
        h += '<span class="po-stack_link-a"' + at + '>' + esc(r[0]) + '</span>';
        h += arrow.replace('%s', at) + '<span class="po-stack_link-b"' + at + '>' + esc(r[2].map(function (m) { return m[0]; }).join(' + ')) + '</span>';
      });
      return h + '</div></div>';
    }
    /* prototype: layouts for the existing tools list (A tiles, B hub, C cards, D sentence) */
    var TOOL = 'c'; // cards (chosen 2026-10-13)
    var TOOLS = [['SIEM & SOAR', 'Alerts + response', 'siem', 'alerts and automated response'], ['GRC System', 'Audit evidence', 'grc', 'audit-ready evidence'], ['CI/CD Pipeline', 'Pre-release checks', 'cicd', 'pre-release checks']];
    function toolsHTML(L) {
      var h = '<div class="po-explorer_more"><p class="po-stack_link-eyebrow">' + esc(L.listLabel) + '</p>';
      if (TOOL === 'a') h += '<div class="po-tiles">' + TOOLS.map(function (r) { return '<div class="po-tile" data-item="' + r[2] + '" data-zone="' + r[2] + '"><p class="po-tile_name">' + esc(r[0]) + '</p><p class="po-tile_text">' + esc(r[1]) + '</p></div>'; }).join('') + '</div>';
      else if (TOOL === 'b') { /* a trunk on the left with a branch out to each tool */
        h += '<div class="po-hub"><div class="po-hub_branches">' + TOOLS.map(function (r) { return '<div class="po-hub_branch" data-item="' + r[2] + '" data-zone="' + r[2] + '"><span class="po-hub_line" aria-hidden="true"></span><div class="po-hub_card"><p class="po-tile_name">' + esc(r[0]) + '</p><p class="po-tile_text">' + esc(r[1]) + '</p></div></div>'; }).join('') + '</div></div>';
      } else if (TOOL === 'c') { /* full-width cards with an orange bar, name left, what it gets right */
        h += '<div class="po-cards">' + TOOLS.map(function (r) { return '<div class="po-card" data-item="' + r[2] + '" data-zone="' + r[2] + '"><p class="po-tile_name">' + esc(r[0]) + '</p><p class="po-tile_text">' + esc(r[1]) + '</p></div>'; }).join('') + '</div>';
      } else { /* one sentence, each tool named in orange */
        h += '<p class="po-flow_sentence">Alterion sends ' + TOOLS.map(function (r, i) { return (i === TOOLS.length - 1 ? 'and ' : '') + esc(r[3]) + ' to your <span class="po-flow_term" data-item="' + r[2] + '" data-zone="' + r[2] + '">' + esc(r[0]) + '</span>'; }).join(', ') + ', and takes their response back.</p>';
      }
      return h + '</div>';
    }
    var STACK_ROW = 'agents', PLANE_SEQ_DONE = false, EVAL_T = null;
    /* hero links: scroll to the stack and open the named layer */
    document.querySelectorAll('[data-hero-go]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var id = a.getAttribute('data-hero-go'), st = document.getElementById('tech-stack');
      if (st) st.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(function () { setStackRow(id); if (stackEx && stackEx.select) stackEx.select(id); }, 650); }); });
    if (heroEl) heroEl.setAttribute('data-hero-mode', HERO_MODE); document.body.setAttribute('data-hero', HERO_MODE);
    requestAnimationFrame(function () { requestAnimationFrame(function () { setHero(HERO_MODE); }); }); /* after the first layout, so the hero picture can measure itself */ /* the control plane's step-by-step reveal runs once */
    /* 2026-10-21: the Solutions chips drive the stack. A chip pulls the camera back to all three layers, lights the parts that
       solution uses (in the order the data travels) and swaps the panel for that solution. Copy and mapping from the lo-fi
       review/overview-v2-sketch.html (SOL + FLOW); the mapping is still a first guess for the team to confirm. */
    var ALL5 = ['containers', 'serverless', 'saas', 'shadow', 'endpoints'];
    var SOLS = [
      { id: 'shadow', name: 'Shadow agents', href: '/solutions/shadow-agents', title: 'Find and control shadow agents.', accent: 'shadow agents.', cta: 'Explore the shadow agents solution',
        text: 'Traffic from every agent type enters the **Gateway**, registered or not. The **Threat Engine** flags risky behavior, and **Governance** ties each agent to an owner and enforces your rules. Findings reach your **SIEM & SOAR** with full context, so your team responds where it already works.',
        steps: [ALL5, ['gateway'], ['threat'], ['governance'], ['siem']] },
      { id: 'endpoint', name: 'Endpoint security', href: '/solutions/endpoint-security', title: 'Secure agents on every endpoint.', accent: 'every endpoint.', cta: 'Explore the endpoint security solution',
        text: 'Prompts and tool calls from **Endpoint agents** pass the **Gateway** before they run. The **Threat Engine** catches risky behavior, and the **Policy Engine** blocks what breaks your rules, including sensitive data leaving AI browser apps. Every alert reaches your **SIEM & SOAR**.',
        steps: [['endpoints'], ['gateway'], ['threat'], ['policy'], ['siem']] },
      { id: 'estate', name: 'Agent estate', href: '/solutions/agent-estate', title: 'Control your entire agent estate.', accent: 'entire agent estate.', cta: 'Explore the agent estate solution',
        text: 'Every agent type passes one **Gateway**, so you see the whole estate in one place. **Governance** applies one policy everywhere instead of one per silo. Your **GRC System** gets a single, current record of every agent and its controls.',
        steps: [ALL5, ['gateway'], ['governance'], ['grc']] },
      { id: 'drift', name: 'Agent drift', href: '/solutions/agent-drift', title: 'Stop agent drift.', accent: 'agent drift.', cta: 'Explore the agent drift solution',
        text: 'The **Policy Engine** checks what **Containerized**, **Serverless** and **SaaS & third-party** agents actually do against what they were configured to do, in under 100ms. The **Eval Engine** tests for drift, and the same checks run in your **CI/CD Pipeline**, so drift is caught before it reaches production.',
        steps: [['containers', 'serverless', 'saas'], ['policy'], ['eval'], ['cicd']] },
      { id: 'risk', name: 'Risk & compliance', href: '/solutions/risk-and-compliance', title: 'Evaluate agent risk and ensure compliance.', accent: 'ensure compliance.', cta: 'Explore the risk & compliance solution',
        text: 'The **Eval Engine** tests every agent, so you know which ones are dangerous. The **Policy Engine** enforces SOC 2, ISO 42001, NIST AI RMF and EU AI Act controls on every action. **Governance** records each decision, and your **GRC System** gets audit-ready evidence.',
        steps: [ALL5, ['eval'], ['policy'], ['governance'], ['grc']] },
      { id: 'cost', name: 'Agent cost', href: '/solutions/agent-cost', title: 'Optimize agent cost.', accent: 'agent cost.', cta: 'Explore the agent cost solution',
        text: 'Every call from every agent type passes the **Gateway**, which gives agent spend a meter by team and agent. The **Policy Engine** routes each task to the best-value model.',
        steps: [ALL5, ['gateway'], ['policy']] }];
    var SOL_TERM = { 'Gateway': 'gateway', 'Threat Engine': 'threat', 'Governance': 'governance', 'Policy Engine': 'policy', 'Eval Engine': 'eval', 'SIEM & SOAR': 'siem', 'GRC System': 'grc', 'CI/CD Pipeline': 'cicd', 'Endpoint agents': 'endpoints', 'Containerized': 'containers', 'Serverless': 'serverless', 'SaaS & third-party': 'saas' };
    var SOL_ON = null;
    function solTermsHTML(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, function (m, w) { var id = SOL_TERM[w.replace(/&amp;/g, '&')]; return '<span class="po-sol-term"' + (id ? ' data-item="' + id + '"' : '') + '>' + w + '</span>'; }); }
    function solChips() { document.querySelectorAll('[data-sol]').forEach(function (c) { var on = c.getAttribute('data-sol') === SOL_ON; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); }); }
    function leaveSolution() { if (!SOL_ON) return; SOL_ON = null; solChips(); if (stackEx && stackEx.solution) stackEx.solution(null); }
    function setSolution(id) {
      var S = null; SOLS.forEach(function (x) { if (x.id === id) S = x; });
      if (!S || SOL_ON === id) { leaveSolution(); setStackRow(STACK_ROW); if (stackEx && stackEx.select) stackEx.select(STACK_ROW); return; } /* the chip again: back to the layer */
      SOL_ON = id; solChips(); if (stackEx && stackEx.solution) stackEx.solution(S.steps);
      var title = S.title.split(S.accent).map(esc).join('<span class="po-stack_accent">' + esc(S.accent) + '</span>');
      var h = '<div class="po-sol-view">';
      h += '<button type="button" class="po-sol-back" data-sol-back><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5L5.5 8L10 12.5"/></svg><span>Your tech stack</span></button>';
      h += '<p class="po-sol-view_eyebrow">Solution</p>';
      h += '<div class="heading-component_wrap"><div class="heading-component"><h2 class="heading-text w-variant-70c6f07f-bb2a-4ede-3aeb-15ccf0589766">' + title + '</h2></div></div>';
      h += '<div data-component="Rich Text" data-wf--rich-text--settings-content-paragraph-size="inherit" class="rich-text-component"><div class="rich-text w-richtext"><p>' + solTermsHTML(S.text) + '</p></div></div>';
      h += '<p class="stat-sources-link po-sol-link"><a href="' + S.href + '" class="link">' + esc(S.cta) + '<svg class="po-sol-link_arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square" aria-hidden="true"><path d="M2.5 8h10M9 4.5L12.5 8 9 11.5"/></svg></a></p>'; /* a plain right arrow: goes to another page in this tab (2026-10-22) */ /* the homepage's sources-link style (2026-10-21) */
      h += '</div>';
      stackPanel.innerHTML = h;
      var solBox = document.querySelector('[data-po="sol-panel"]'), ctaBox = document.querySelector('[data-po="cta-panel"]');
      if (solBox) solBox.hidden = false; if (ctaBox) ctaBox.hidden = true; /* keep the chips in reach to switch solutions */
      var back = stackPanel.querySelector('[data-sol-back]'); if (back) back.addEventListener('click', function () { leaveSolution(); setStackRow(STACK_ROW); if (stackEx && stackEx.select) stackEx.select(STACK_ROW); });
      stackPanel.querySelectorAll('.po-sol-term[data-item]').forEach(function (t) { var id2 = t.getAttribute('data-item');
        t.addEventListener('mouseenter', function () { if (stackEx && stackEx.light) stackEx.light(id2); }); t.addEventListener('mouseleave', function () { if (stackEx && stackEx.light) stackEx.light(null); }); });
    }
    document.querySelectorAll('[data-sol]').forEach(function (c) { c.addEventListener('click', function () { setSolution(c.getAttribute('data-sol')); }); });
    function setStackRow(id, fromArt) {
      leaveSolution(); prodLeave(); /* paging, the illustration or a reset: back to the layer view */
      STACK_ROW = (STACK[id] && id !== 'overview') ? id : 'agents'; if (stackHome) stackHome.focus(STACK_ROW);
      if (!STACK[id] || id === 'overview') id = 'agents'; /* the top layer first */
      var L = STACK[id];
      var ORD3 = ['agents', 'plane', 'systems'], at3 = ORD3.indexOf(id), chv = function (left) { return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (left ? 'M10 3.5L5.5 8L10 12.5' : 'M6 3.5L10.5 8L6 12.5') + '"/></svg>'; };
      var h = '<div class="po-stack_flip"><button type="button" class="po-stack_flip-btn" data-flip="-1"' + (at3 === 0 ? ' disabled' : '') + ' aria-label="Previous layer">' + chv(true) + '</button><span class="po-stack_flip-count">' + (at3 + 1) + ' / 3</span><button type="button" class="po-stack_flip-btn" data-flip="1"' + (at3 === 2 ? ' disabled' : '') + ' aria-label="Next layer">' + chv(false) + '</button></div>';
      /* no eyebrow (Where it connects / decides / reports) above the headline: removed 2026-10-13 */
      h += '<div class="heading-component_wrap"><div class="heading-component"><h2 class="heading-text w-variant-70c6f07f-bb2a-4ede-3aeb-15ccf0589766">' + (L.panelAccent ? (L.panelTitle || L.title).split(L.panelAccent).map(esc).join('<span class="po-stack_accent">' + esc(L.panelAccent) + '</span>') : esc(L.panelTitle || L.title)) + '</h2></div></div>';
      if (id !== 'plane') h += '<div data-component="Rich Text" data-wf--rich-text--settings-content-paragraph-size="inherit" class="rich-text-component"><div class="rich-text w-richtext"><p data-po="stack-body">' + ((id === 'agents' && AUI === 'e') ? termsBody() : (L.bodyShort ? '<span class="po-body-long">' + esc(L.body) + '</span><span class="po-body-short">' + esc(L.bodyShort) + '</span>' : esc(L.body))) + '</p></div></div>'; /* 2/3 has no body text: the steps say it (2026-10-21) */
      /* an orange eyebrow, then one line per part: name -> how it connects (or what it does), as short as possible */
      var arw = '<span class="po-stack_link-arrow"><svg viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h13"/><path d="M13 2l3 3-3 3"/><path d="M17 11H4"/><path d="M7 8l-3 3 3 3"/></svg></span>'; /* two opposite arrows: a two-way connection */
      /* 2026-10-21: 1/3 lists each agent type with its risk in one line; 2/3 one accordion holding all the step details; 3/3 each tool with a truncated detail that opens */
      if (window.__poRotT) { clearInterval(window.__poRotT); window.__poRotT = null; }
      if (id === 'agents') h += agentTypesHTML(); /* the agent types and their risks: five ways to present them (prototype switch above the panel) */
      else if (id === 'plane' && (window.__poPlaneMode || 'prod') !== 'steps') h += prodFlowHTML(); /* the Stack view keeps the products copy */ /* 2026-11-03 comment: inside the control plane row, 1 2 3 are the products; each lights its parts */
      else if (id === 'plane') h += (FLOW !== 'a' ? flowHTML(L) : ''); /* the steps, open, no accordion (2026-10-21) */
      else if (id === 'systems') /* 3/3 (2026-11-05): the tools rotate one at a time like the agent types, icon + name + short line */
        h += '<div class="po-legend is-l2 po-rot" aria-live="polite">' + TOOL_ACC.map(function (r, i) { return '<div class="po-legend_row po-rot_item' + (i === 0 ? ' is-on' : '') + '" data-item="' + r[3] + '"' + (i ? ' aria-hidden="true"' : '') + '>' + toolIcon(r[3]).replace('po-acc_icon', 'po-legend_icon') + '<div class="po-legend_text"><span class="po-legend_name">' + esc(r[0]) + '</span><span class="po-legend_risk">' + esc(r[1]) + '</span></div></div>'; }).join('') + '</div>';
      else h += '<div class="po-explorer_more"><p class="po-stack_link-eyebrow">' + esc(L.listLabel) + '</p><div class="po-stack_links">' + L.short.map(function (r) {
        /* r: [name, what, step?, part id on the illustration?, apart?] */
        var at = (r[3] ? ' data-item="' + r[3] + '"' : '') + (r[4] ? ' data-apart' : ''), cls = r[4] ? ' is-apart' : '';
        return '<span class="po-stack_link-a' + cls + '"' + at + '>' + (r[2] ? '<span class="po-stack_link-step">' + esc(r[2]) + '</span>' : '') + esc(r[0]) + '</span>' + arw.replace('class="po-stack_link-arrow"', 'class="po-stack_link-arrow' + cls + '"' + at) + '<span class="po-stack_link-b' + cls + '"' + at + '>' + esc(r[1]) + '</span>'; }).join('') + '</div>';
      h += '</div>'; /* no layer list here: the arrows on the illustration move between layers */
      stackPanel.innerHTML = h;
      stackPanel.querySelectorAll('.po-ptile[data-cpp]').forEach(function (t) { var ids = PROD_TAGS[t.getAttribute('data-cpp')]; /* 2026-11-09: hovering a product tile turns its parts' tags orange on the graphic */
        var hx = t.getAttribute('data-cpp') === 'helix'; /* Helix: wires through the gaps between the cubes (2026-11-09) */
        t.addEventListener('mouseenter', function () { if (window.__poProp) { prodAct(t.getAttribute('data-cpp'), true); return; } if (stackEx && stackEx.tagHot) stackEx.tagHot(ids); if (hx && stackEx && stackEx.helixWires) stackEx.helixWires(true); }); t.addEventListener('mouseleave', function () { if (window.__poProp) { prodAct(null); return; } if (stackEx && stackEx.tagHot) stackEx.tagHot(null); if (stackEx && stackEx.helixWires) stackEx.helixWires(false); }); });
      /* proposed (2026-11-09): opening the control plane walks the products. Draco lights with only its parts' tags, then Aquila 2s later, then Helix (its wires and every tag);
         the other tiles drop almost out of sight. After Helix everything returns to rest. Hovering a tile shows that product the same way and ends the walk. */
      if (window.__poSeqT) { window.__poSeqT.forEach(clearTimeout); window.__poSeqT = null; }
      function prodPick(pid) { var cw = stackPanel.querySelector('.po-pchips_wrap'); if (!cw || !pid) return; cw.querySelectorAll('[data-pchip]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.pchip === pid)); });
        var tx = cw.querySelector('.po-pdetail_text'), ln = cw.querySelector('.po-pdetail_link'); if (tx) tx.textContent = (PROD_MORE[pid] || [''])[0]; var hw = cw.querySelector('.po-phow'); if (hw) hw.innerHTML = howHTML(pid); if (ln) { ln.setAttribute('href', '/platform/' + pid); var lm = ln.querySelector('.po-pdetail_mark'); if (lm) lm.innerHTML = markSVG(pid); } } /* selling points tried and removed (2026-11-09) */
      stackPanel.querySelectorAll('[data-pchip]').forEach(function (b) { b.addEventListener('click', function () { prodAct(b.dataset.pchip, true); }); });
      function prodAct(pid, byHover) { prodPick(pid); var tl = stackPanel.querySelector('.po-ptiles'); if (byHover && window.__poSeqT) { window.__poSeqT.forEach(clearTimeout); window.__poSeqT = null; }
        if (tl) { tl.classList.toggle('is-seq', !!pid); tl.querySelectorAll('.po-ptile').forEach(function (x) { x.classList.toggle('is-act', x.getAttribute('data-cpp') === pid); }); }
        if (stackEx && stackEx.tagHot) stackEx.tagHot(pid ? (PROD_TAGS[pid] || []) : null, !!pid); if (stackEx && stackEx.helixWires) stackEx.helixWires(pid === 'helix'); }
      if (id === 'plane' && document.documentElement.classList.contains('po-zoom')) prodAct('draco'); /* Zoom version: no auto walk-through; Draco is picked until another tag is clicked (2026-11-09) */
      else if (id === 'plane' && window.__poProp && stackPanel.querySelector('.po-ptiles')) { var seq = ['draco', 'aquila', 'helix']; window.__poSeqT = seq.map(function (p, i) { return setTimeout(function () { prodAct(p); }, 600 + i * 2000); }).concat([setTimeout(function () { if (document.documentElement.classList.contains('po-zoom')) prodAct('draco'); else prodAct(null); window.__poSeqT = null; }, 600 + seq.length * 2000)]); }
      else if (stackEx && stackEx.tagHot) { stackEx.tagHot(null); if (stackEx.helixWires) stackEx.helixWires(false); }
      stackPanel.querySelectorAll('[data-cpp-go]').forEach(function (b) { b.addEventListener('click', function () { var pid = b.getAttribute('data-cpp-go'), again = PROD_ON === pid;
        stackPanel.querySelectorAll('[data-cpp]').forEach(function (r) { var on = !again && r.getAttribute('data-cpp') === pid; r.classList.toggle('is-picked', on); r.classList.toggle('is-dim', !again && !on); r.querySelector('[data-cpp-go]').setAttribute('aria-pressed', String(on)); });
        if (again) { PROD_ON = null; if (stackEx && stackEx.product) stackEx.product(null); }
        else { PROD_ON = pid; if (stackEx && stackEx.product) stackEx.product(pid, PROD_SET[pid]); } }); });
      window.dispatchEvent(new CustomEvent('po-stack-row', { detail: id })); /* the stack iterate view's tiles follow the layer (2026-11-02) */
      /* 2026-10-21: the first time the control plane is shown, its steps go from dim to active one per second, starting with Gateway,
         and each cube lights in the same beat; on later visits everything is active at once */
      clearTimeout(EVAL_T); EVAL_T = null; if (stackEx && stackEx.evalPulse) stackEx.evalPulse(null);
      if (id === 'plane') {
        var seqRows = Array.prototype.slice.call(stackPanel.querySelectorAll('.po-flow_step[data-item], .po-flow_loop')), pulseAt = performance.now();
        if (!PLANE_SEQ_DONE && seqRows.length && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
          PLANE_SEQ_DONE = true; var START = 650, GAP = 1000, t0 = performance.now() + START;
          var flow = stackPanel.querySelector('.po-flow.is-timeline'), dots = flow ? Array.prototype.slice.call(flow.querySelectorAll('.po-flow_dot')) : [];
          var grow = function (k) { if (!flow || !dots.length) return; var f = flow.getBoundingClientRect(), d0 = dots[0].getBoundingClientRect(), dn = dots[dots.length - 1].getBoundingClientRect(), dk = dots[Math.min(k, dots.length - 1)].getBoundingClientRect();
            var span = (dn.top + dn.height / 2) - (d0.top + d0.height / 2); flow.style.setProperty('--po-grow', span > 0 ? Math.max(0, Math.min(1, ((dk.top + dk.height / 2) - (d0.top + d0.height / 2)) / span)).toFixed(3) : '1'); };
          if (flow && dots.length) { var f0 = flow.getBoundingClientRect(), a0 = dots[0].getBoundingClientRect(), an = dots[dots.length - 1].getBoundingClientRect(); flow.style.setProperty('--po-line-top', (a0.top + a0.height / 2 - f0.top).toFixed(1) + 'px'); flow.style.setProperty('--po-line-bottom', (f0.bottom - an.top - an.height / 2).toFixed(1) + 'px'); }
          if (flow) flow.style.setProperty('--po-grow', '0'); /* the path builds from step to step as each one lights (2026-10-22) */
          seqRows.forEach(function (r, k) { r.classList.add('is-dim'); setTimeout(function () { r.classList.remove('is-dim'); if (k < dots.length) grow(k); }, START + GAP * k); });
          pulseAt += START + GAP * seqRows.length; /* the Eval loop starts once every step is lit */
          if (stackEx && stackEx.sequence) stackEx.sequence(seqRows.map(function (r) { return r.getAttribute('data-item'); }), t0, GAP);
        } else if (stackEx && stackEx.sequence) stackEx.sequence(null);
        /* the Eval Engine's every-3s fade loop was tried and turned off (2026-10-22): it read as something breaking */
      }
      /* the box under the panel: the Solutions chips on 1/3 and 2/3, a CTA on the last slide (2026-10-21) */
      var solBox = document.querySelector('[data-po="sol-panel"]'), ctaBox = document.querySelector('[data-po="cta-panel"]');
      if (solBox) solBox.hidden = id === 'systems'; if (ctaBox) ctaBox.hidden = id !== 'systems';
      /* agent types, the five options */
      stackPanel.querySelectorAll('[data-ltab]').forEach(function (t) { var pick = function () { stackPanel.querySelectorAll('[data-ltab]').forEach(function (x) { x.classList.toggle('is-on', x === t); }); var d = stackPanel.querySelector('.po-ldesc'); if (d) d.textContent = ARISK_SHORT[+t.dataset.ltab]; }; t.addEventListener('mouseenter', pick); t.addEventListener('click', pick); t.addEventListener('focus', pick); });
      stackPanel.querySelectorAll('[data-astep]').forEach(function (b) { b.addEventListener('click', function () { AUI_STEP = (AUI_STEP + 5 + (+b.dataset.astep)) % 5; setStackRow('agents'); if (stackEx && stackEx.light) stackEx.light(AGENT_RISK[AUI_STEP][2]); }); });
      var bodyP = stackPanel.querySelector('[data-po="stack-body"]');
      stackPanel.querySelectorAll('.po-chip').forEach(function (c) { c.addEventListener('click', function () {
        stackPanel.querySelectorAll('.po-chip').forEach(function (x) { x.classList.toggle('is-on', x === c); });
        var i = c.dataset.chip; if (bodyP) bodyP.innerHTML = i === '' ? esc(L.body) : '<strong>' + esc(AGENT_RISK[+i][0]) + '.</strong> ' + esc(AGENT_RISK[+i][1]);
        if (stackEx && stackEx.light) stackEx.light(i === '' ? null : AGENT_RISK[+i][2]); }); });
      var dd = stackPanel.querySelector('.po-dd'); if (dd) { var trig = dd.querySelector('.po-dd_trigger'), menu = dd.querySelector('.po-dd_menu');
        trig.addEventListener('click', function (e) { e.stopPropagation(); var open = menu.hidden; menu.hidden = !open; trig.setAttribute('aria-expanded', String(open)); dd.classList.toggle('is-open', open); });
        document.addEventListener('click', function (e) { if (!dd.contains(e.target)) { menu.hidden = true; trig.setAttribute('aria-expanded', 'false'); dd.classList.remove('is-open'); } }); }
      var riskLine = stackPanel.querySelector('[data-terms-risk]');
      stackPanel.querySelectorAll('.po-term').forEach(function (t) {
        t.addEventListener('mouseenter', function () { if (riskLine) { riskLine.textContent = AGENT_RISK[+t.dataset.risk][1]; riskLine.classList.add('is-on'); } });
        t.addEventListener('mouseleave', function () { if (riskLine) riskLine.classList.remove('is-on'); }); });
      /* accordions: open one, the others close; changing slide re-renders the panel, so everything starts closed */
      stackPanel.querySelectorAll('.po-acc_head').forEach(function (b) { b.addEventListener('click', function () {
        var it = b.parentElement, open = !it.classList.contains('is-open');
        stackPanel.querySelectorAll('.po-acc_item.is-open').forEach(function (x) { x.classList.remove('is-open'); x.querySelector('.po-acc_head').setAttribute('aria-expanded', 'false'); });
        if (open) { it.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); } }); });
      /* hovering a step lights its block on the illustration */
      stackPanel.querySelectorAll('[data-item]').forEach(function (c) { if (c.classList.contains('po-rot_item')) return; /* 2026-11-09: the agent / tool rotator rows aren't clickable, so no hover state */
        var id = c.getAttribute('data-item'), cells = stackPanel.querySelectorAll('[data-item="' + id + '"]');
        c.addEventListener('mouseenter', function () { cells.forEach(function (x) { x.classList.add('is-hot'); }); if (stackEx && stackEx.light) stackEx.light(id);
          var say = stackPanel.querySelector('[data-flow-say]'); if (say && c.dataset.say) { say.innerHTML = '<span class="po-flow_name">' + esc(c.textContent.replace(/^\d/, '')) + '</span> ' + esc(c.dataset.say); stackPanel.querySelectorAll('.po-flow_chip').forEach(function (x) { x.classList.toggle('is-on', x === c); }); } });
        c.addEventListener('mouseleave', function () { cells.forEach(function (x) { x.classList.remove('is-hot'); }); if (stackEx && stackEx.light) stackEx.light(null); });
      });
      /* a part's name in the timeline: click it to open that part's info window on the illustration; it stays open until another part is clicked or hovered */
      stackPanel.querySelectorAll('[data-zone]').forEach(function (r) { r.addEventListener('mouseenter', function () { if (stackEx && stackEx.showItem) stackEx.showItem(r.getAttribute('data-zone')); }); r.addEventListener('mouseleave', function () { if (stackEx && stackEx.showItem) stackEx.showItem(null); }); });
      stackPanel.querySelectorAll('[data-show]').forEach(function (b) {
        var id = b.getAttribute('data-show');
        b.addEventListener('click', function () { if (stackEx && stackEx.showItem) stackEx.showItem(id); });
        b.addEventListener('mouseenter', function () { if (stackEx && stackEx.showItem) stackEx.showItem(id); }); // hovering opens it too
        b.addEventListener('mouseleave', function () { if (stackEx && stackEx.showItem) stackEx.showItem(null); }); /* 2026-11-04: closes when the pointer leaves, so it never sticks on the graphic */
      });
      (function () { var rot = stackPanel.querySelector('.po-rot'); if (!rot) return; var its = rot.querySelectorAll('.po-rot_item'), at = 0, hold = false;
        rot.addEventListener('mouseenter', function () { hold = true; }); rot.addEventListener('mouseleave', function () { hold = false; });
        var DUR = 2000, el = 0, last = performance.now(), dots = document.createElement('div'); dots.className = 'po-rot_dots'; dots.setAttribute('role', 'tablist'); dots.setAttribute('aria-label', 'Items'); /* 2026-11-09: carousel dots under the rotator, one per item; click one to jump (2s each) */
        dots.innerHTML = Array.prototype.map.call(its, function (it, i) { return '<button type="button" class="po-rot_dot' + (i ? '' : ' is-on') + '" data-dot="' + i + '" aria-label="Show item ' + (i + 1) + '"></button>'; }).join(''); rot.parentNode.insertBefore(dots, rot.nextSibling);
        function show(n) { its[at].classList.remove('is-on'); its[at].setAttribute('aria-hidden', 'true'); at = n; its[at].classList.add('is-on'); its[at].removeAttribute('aria-hidden'); dots.querySelectorAll('.po-rot_dot').forEach(function (d, i) { d.classList.toggle('is-on', i === at); }); el = 0; }
        dots.addEventListener('click', function (e) { var d = e.target.closest('[data-dot]'); if (d) show(+d.dataset.dot); });
        window.__poRotT = setInterval(function () { var now = performance.now(), dt = now - last; last = now; if (hold || its.length < 2) return; el += dt;
          if (el >= DUR) show((at + 1) % its.length); }, 50); /* about 3s on screen plus the fade (2026-11-05: slowed from 2.4s); pauses while hovered */
      })();
      stackPanel.querySelectorAll('[data-flip]').forEach(function (b) { b.addEventListener('click', function () { var n = ORD3[at3 + (+b.dataset.flip)]; if (n) setStackRow(n); }); }); /* small arrows in the panel: previous / next layer */
      stackPanel.querySelectorAll('[data-goto-row]').forEach(function (b) { b.addEventListener('click', function () { setStackRow(b.dataset.gotoRow); }); });
      if (stackEx && !fromArt) stackEx.select(id);
      /* the window under the illustration: the layer's name and headline, then the way to the next (and previous) layer */
      var ORD = ['agents', 'plane', 'systems'], at = ORD.indexOf(id), now = document.querySelector('[data-po="stack-now"]');
      if (now) {
        var nm = document.querySelector('[data-po="stack-name"]'); if (nm) nm.textContent = L.title;
        var cn = document.querySelector('[data-po="stack-count"]'); if (cn) cn.textContent = 'Layer ' + (at + 1) + ' of 3';
        [['up', ORD[at - 1], 'Previous:'], ['down', ORD[at + 1], 'Next:']].forEach(function (d) {
          var b = now.querySelector('[data-stack-dir="' + d[0] + '"]'); if (!b) return;
          b.hidden = !d[1]; if (!d[1]) return;
          b.dataset.gotoRow = d[1]; b.setAttribute('aria-label', d[2] + ' ' + STACK[d[1]].title);
          b.title = d[2] + ' ' + STACK[d[1]].title;
        });
      }
    }
    document.querySelectorAll('[data-stack-dir]').forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.gotoRow) setStackRow(b.dataset.gotoRow); }); });
    window.__poStackGo = function (id) { setStackRow(id); };
    window.__poPlaneRefresh = function () { if (stackLat && stackLat.stack) stackLat.stack(window.__poPlaneMode === 'stack' || window.__poPlaneMode === 'stack3', window.__poPlaneMode === 'stack3'); if (stackHome) { stackHome.show(window.__poPlaneMode === 'stack2'); stackArt.classList.toggle('is-home', window.__poPlaneMode === 'stack2'); showTip(null); } if (STACK_ROW === 'plane') setStackRow('plane'); }; /* 2026-11-04: the Stack view swaps the graphic's motion to the homepage stack's */ /* the View switch re-renders the open control plane row */ /* the stack iterate view's tiles */
    if (stackPanel) setStackRow('agents');
    if (stackArt) stackArt.__stack = stackEx;
    /* prototype: compare where the layer's title sits (A top center, B top left, C with the arrows, D pinned to the layer) */
    var placeQ = /[?&]place=([abcde])/.exec(location.search), placeBtns = document.querySelectorAll('[data-place]');
    function setPlace(v) { if (stackArt) stackArt.setAttribute('data-place', v); placeBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-place') === v); }); }
    setPlace(placeQ ? placeQ[1] : 'e');
    /* A: put the layer's name on the same line as "How we fit in your tech stack" */
    function alignName() { var hd = document.querySelector('.po-stack_head-title'); if (!hd || !stackArt) return; stackArt.style.setProperty('--name-top', Math.round(hd.getBoundingClientRect().top - stackArt.getBoundingClientRect().top) + 'px'); }
    alignName(); addEventListener('resize', alignName); addEventListener('load', alignName); if (document.fonts && document.fonts.ready) document.fonts.ready.then(alignName);
    placeBtns.forEach(function (b) { b.addEventListener('click', function () { setPlace(b.getAttribute('data-place')); }); });
    document.querySelectorAll('[data-tag]').forEach(function (inp) {
      var k = inp.getAttribute('data-tag'), out = document.querySelector('[data-tag-out="' + k + '"]');
      inp.value = TAG[k]; if (out) out.textContent = TAG[k];
      inp.addEventListener('input', function () { TAG[k] = parseFloat(inp.value); if (out) out.textContent = inp.value; if (stackEx) stackEx.redraw(); });
    });
    document.querySelectorAll('[data-flow]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-flow') === FLOW);
      b.addEventListener('click', function () { FLOW = b.getAttribute('data-flow'); document.querySelectorAll('[data-flow]').forEach(function (x) { x.classList.toggle('is-active', x === b); }); setStackRow('plane'); });
    });
    document.querySelectorAll('[data-plug]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-plug') === PLUG);
      b.addEventListener('click', function () { PLUG = b.getAttribute('data-plug'); document.querySelectorAll('[data-plug]').forEach(function (x) { x.classList.toggle('is-active', x === b); }); setStackRow('agents'); });
    });
    document.querySelectorAll('[data-toolv]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-toolv') === TOOL);
      b.addEventListener('click', function () { TOOL = b.getAttribute('data-toolv'); document.querySelectorAll('[data-toolv]').forEach(function (x) { x.classList.toggle('is-active', x === b); }); setStackRow('systems'); });
    });
    if (STACK_STYLE === 'lattice') useStackStyle('lattice');
    document.querySelectorAll('[data-stack-style]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-stack-style') === STACK_STYLE);
      b.addEventListener('click', function () { STACK_STYLE = b.getAttribute('data-stack-style'); document.querySelectorAll('[data-stack-style]').forEach(function (x) { x.classList.toggle('is-active', x === b); }); showTip(null); useStackStyle(STACK_STYLE); });
    });
    var viewBtns = document.querySelectorAll('.po-stack_view-btn[data-yaw]'); /* prototype: angle switcher */
    function markYaw(v) { viewBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-yaw') === v); }); }
    markYaw(STACK_VIEW);
    viewBtns.forEach(function (b) { b.addEventListener('click', function () { var v = b.getAttribute('data-yaw'); markYaw(v); showTip(null); if (stackEx) stackEx.yaw(parseFloat(v), /p$/.test(v)); }); });
    var replayBtn = document.querySelector('[data-stack-replay]'); if (replayBtn) replayBtn.addEventListener('click', function (ev) { var ovr = document.querySelector('[data-nv-go="overview"]'); if (document.documentElement.classList.contains('po-zoom') && ovr) { window.__poOvwFresh = true; ovr.click(); return; } /* Zoom version: replay returns to the Overview and plays its opening (2026-11-09) */ stackArt.classList.remove('is-ready'); PLANE_SEQ_DONE = false; /* the control plane's 1-5 reveal runs again on its next visit (2026-10-22) */ if (stackEx && stackEx.sequence) stackEx.sequence(null); setStackRow('agents', true); if (stackEx) stackEx.replay(); });
    window.addEventListener('pageshow', function (e) { if (!e.persisted) return; document.documentElement.classList.remove('po-diving'); var cv = root.querySelector('canvas'); if (cv) cv.style.transform = ''; }); // back from Aquila via the browser's cache: undo the dive
    /* use cases: one at a time, chosen from the list */
    document.querySelectorAll('[data-uc]').forEach(function (b) { b.addEventListener('click', function () {
      var id = b.dataset.uc;
      document.querySelectorAll('[data-uc]').forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
      document.querySelectorAll('[data-uc-panel]').forEach(function (pn) { pn.hidden = pn.dataset.ucPanel !== id; });
    }); });
    window.__poExRef = ex; // lets the copy block report its height back to the drawing
    var spotLink = document.querySelector('[data-po="spot-link"]');
    if (spotLink) spotLink.addEventListener('click', function (e) { if (current === 'aquila') { e.preventDefault(); dive(); } }); // Aquila fades into its page; Draco follows its link
    setOption(option); setLayer(LAYERS[q.get('layer')] ? q.get('layer') : 'platform');
    /* coming back from the Aquila page: land on Aquila, zoomed in, and settle out */
    if (q.get('from') === 'aquila') {
      var cv2 = root.querySelector('canvas');
      document.documentElement.classList.add('po-return');
      setLayer('aquila');
      document.querySelector('.po-explorer').scrollIntoView({ block: 'center' });
      requestAnimationFrame(function () {
        var c = ex.centre('aquila') || [cv2.clientWidth / 2, cv2.clientHeight / 2];
        cv2.style.transition = 'none'; cv2.style.transformOrigin = c[0] + 'px ' + c[1] + 'px'; cv2.style.transform = 'scale(1.06)'; cv2.style.opacity = '0';
        requestAnimationFrame(function () { requestAnimationFrame(function () { cv2.style.transition = ''; cv2.style.transform = 'scale(1)'; cv2.style.opacity = '1'; }); });
        var u = new URL(location.href); u.searchParams.delete('from'); history.replaceState(null, '', u);
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L20835 */
/* preview only: ?card=free shows the products panel without its window */ if (new URLSearchParams(location.search).get('card') === 'free') document.querySelectorAll('.po-explorer').forEach(function (el) { el.classList.add('is-free-card'); });
;
/* proto L20836 */

(function () { /* Layout tabs on Products and solutions + Deployment (2026-11-04 comment): Current or the ruled grid, both sections together; kept in this browser */
  function init() { var ps = document.querySelector('.po-ps-sec'), dep = document.querySelector('.po-dep'), btns = document.querySelectorAll('[data-rg-lay]'); if (!ps || !dep || !btns.length) return;
    function set(m) { ps.setAttribute('data-ps', m === 'ruled' ? 'r' : 'b'); dep.setAttribute('data-dep', m === 'ruled' ? 'r' : 'a'); btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.rgLay === m)); }); try { localStorage.setItem('po-rg-lay', m); } catch (e) {} window.dispatchEvent(new Event('resize')); }
    btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.rgLay); }); });
    var m0 = 'current'; try { m0 = localStorage.getItem('po-rg-lay') || 'current'; } catch (e) {} setTimeout(function () { set('current'); }, 0); } /* fixed on Current; the switch is hidden (2026-11-04) */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L20844 */

(function () { /* What we do (ruled grid): 2 x 2 or In depth (2026-11-04 comment); kept in this browser */
  function init() { var sec = document.querySelector('.po-wdr'), btns = document.querySelectorAll('[data-wdr-lay]'); if (!sec || !btns.length) return;
    function set(m) { sec.setAttribute('data-wdr', m); btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.wdrLay === m)); }); try { localStorage.setItem('po-wdr-lay', m); } catch (e) {} window.dispatchEvent(new Event('resize')); if (window.ScrollTrigger) setTimeout(function () { window.ScrollTrigger.refresh(); }, 50); }
    btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.wdrLay); }); });
    var saved = null; try { saved = localStorage.getItem('po-wdr-lay'); } catch (e) {} set('grid'); /* 2026-11-11: pocket + tabs removed (Animation Exploration artifact); 2026-11-10: layout B (pocket above the headline) chosen; the A/C/D/E CSS stays in code, their tabs are gone */ }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

;
/* proto L20852 */

(function () { /* What we do pocket options 1-4 (2026-11-10); kept in this browser */
  var sec = document.querySelector('.po-wdr'); if (!sec) return; var btns = sec.querySelectorAll('[data-pk-go]'), ids = ['sweep', 'gate', 'skyline', 'orbit', 'tide', 'field', 'crystal', 'tide2', 'field2', 'crystal2'];
  function set(id) { sec.setAttribute('data-pk', id); btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.pkGo === id)); }); try { localStorage.setItem('po-wwd-pk2', id); } catch (e) {} }
  btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.pkGo); }); });
  var saved = null; try { saved = localStorage.getItem('po-wwd-pk2'); } catch (e) {} set(ids.indexOf(saved) > -1 ? saved : 'skyline'); /* Skyline is the default (2026-11-11) */
})();

;
/* proto L20859 */

(function () { /* jump links (Skip to solutions): smooth scroll under the nav (2026-11-04) */
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-jump]'); if (!a) return; var t = document.getElementById(a.getAttribute('data-jump')); if (!t) return; e.preventDefault();
    var y = t.getBoundingClientRect().top + window.scrollY - 90; if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(y); else window.scrollTo({ top: y, behavior: 'smooth' }); });
})();

;
/* proto L20864 */

(function () { /* What we do (ruled grid): headline options 1-4 (2026-11-04 comment); kept in this browser */
  var sec = document.querySelector('.po-wdr'); if (!sec) return; var btns = sec.querySelectorAll('[data-hopt-go]');
  function set(n) { sec.setAttribute('data-hopt', n); btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.hoptGo === n)); }); try { localStorage.setItem('po-wd-hopt', n); } catch (e) {} }
  btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.hoptGo); }); });
  set('1'); /* headline 1 chosen (2026-11-04); options 2-4 stay in code */
})();

;
/* proto L20871 */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(!h||h.charAt(0)!=='/'||h.indexOf('//')===0||h==='/platform/aquila')return;e.preventDefault();e.stopPropagation();window.open('https://www.alterion.ai'+h,'_blank','noopener');},true);
;
/* proto L20871 */
/* 2026-11-12: agent types in the Overview panel. A tab (or the agent in the graphic) picks an agent; the tile shows its threat level, how Alterion handles it, and the solution pages. Threat levels follow the agreed risk order (shadow highest, SaaS lowest) and are illustrative. */
(function () {
  var ICON = {"shadow": "<svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"0.1 2.4\" aria-hidden=\"true\"><path d=\"M3.5 15L10 3l6.5 12-5.5 2.2zM10 3l1 14.2\"/></svg>", "containers": "<svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"2.5\" width=\"15\" height=\"15\"/><path d=\"M6 14.5L10 6l4 8.5-3.4 1.4zM10 6l.6 9.9\"/></svg>", "serverless": "<svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 15.5l3.5-7 3.5 7\" opacity=\".35\"/><path d=\"M5 15.5l3.5-7 3.5 7\" opacity=\".6\"/><path d=\"M9 15.5L13 5.5l4 10-3.2 1.4zM13 5.5l.8 11.4\"/></svg>", "saas": "<svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5.6 15.5h9.3a3.1 3.1 0 0 0 .3-6.2 4.5 4.5 0 0 0-8.7-1A3.6 3.6 0 0 0 5.6 15.5z\"/><path d=\"M8.6 13.8L10.4 10l1.8 3.8-1.5.6zM10.4 10l.3 4.4\"/></svg>", "endpoints": "<svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"3\" width=\"15\" height=\"10\"/><path d=\"M10 13v3M6.5 16.5h7\"/><path d=\"M7.9 11.3L10 6.7l2.1 4.6-1.8.7zM10 6.7l.3 5.3\"/></svg>"};
  var AG = { /* 2026-11-16: first line = the value to a new customer, in one sentence, agent name first (user); facts from the live Solutions pages */
    shadow: { name: 'Shadow agents', threat: 0.75, solve: [['Shadow agents', ', or unauthorized agents, are detected through Alterion\u2019s multi-sensor fabric from the first day it runs, and default guardrails limit their actions as rules are created.'], ['draco', 'governs them at the Gateway and enforces policy.'], ['helix', 'screens each request they send and detects malicious behavior that static rules miss.'], ['SIEM &amp; SOAR', 'receive the alerts.']], sols: [['Shadow agents', 'shadow-agents'], ['Agent estate', 'agent-estate']] },
    containers: { name: 'Containerized agents', threat: 0.55, solve: [['Containerized agents', ', built by the enterprise and intended to be safe, are detected and monitored simply by their activity, no code changes or SDKs required.'], ['draco', 'applies governance and policy to each action at the Alterion control plane gateway.'], ['helix', 'screens each request they send and detects malicious behavior that static rules miss.'], ['The Eval Engine', 'checks the behavior before every release.'], ['The CI/CD pipeline', 'gets the results.']], sols: [['Agent drift', 'agent-drift'], ['Agent estate', 'agent-estate']] },
    serverless: { name: 'Serverless agents', threat: 0.55, solve: [['Serverless agents', ', or agents that run as cloud functions, are logged the first time they run and tied to the team that owns them.'], ['draco', 'governs their calls at the Gateway and enforces policy.'], ['helix', 'screens each request they send and detects malicious behavior that static rules miss.'], ['SIEM &amp; SOAR', 'receive the alerts.']], sols: [['Agent estate', 'agent-estate'], ['Agent cost', 'agent-cost']] },
    saas: { name: 'SaaS & third-party agents', threat: 0.5 /* medium (user, 2026-11-12) */, solve: [['SaaS and third-party agents', 'that are built into vendor tools are each tied to a person or team through the accounts and credentials they use.'], ['draco', 'governs them at the Gateway and applies policy to everything they reach.'], ['helix', 'screens each request they send and detects malicious behavior that static rules miss.'], ['GRC system', 'gets audit evidence for each action.']], sols: [['Risk and compliance', 'risk-and-compliance'], ['Agent estate', 'agent-estate']] },
    endpoints: { name: 'Endpoint agents', threat: 0.55, solve: [['Endpoint agents', 'that run on employee devices, such as coding agents and browser AI, are checked on the device before data leaves.'], ['aquila', 'detects above encryption, with no TLS termination.'], ['draco', 'sets the policy Aquila enforces.'], ['helix', 'screens each request they send and detects malicious behavior that static rules miss.'], ['SIEM &amp; SOAR', 'receive the alerts.']], sols: [['Endpoint security', 'endpoint-security'], ['Agent estate', 'agent-estate']] }
  };
  var PRODS = { draco: 'Draco', helix: 'Helix', aquila: 'Aquila' }, cur = null;
  var ARW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>';
  function mark(id) { var m = document.querySelector('[data-product-mark="' + id + '"] svg'); return m ? '<span class="po-pmark">' + m.outerHTML + '</span>' : ''; }
  function tileHTML(id) { var a = AG[id];
    return '<button type="button" class="po-agback" data-agent-back><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M13 8H3.5M7.5 4L3.5 8l4 4"/></svg>Go back</button><div class="po-agtile_head"><span class="po-agtile_icon"><canvas data-agent-kind="' + id + '" role="img" aria-label="' + a.name + '"></canvas></span><p class="po-agtile_name">' + a.name + '</p></div>'
      + '<div class="po-agtile_threat"><p class="po-agtile_eb">Threat level</p><div class="po-agtile_bar" aria-hidden="true"><i data-w="' + Math.round(a.threat * 100) + '%"></i></div><span class="po-agtile_lvl">' + (a.threat >= 0.7 ? 'High' : a.threat >= 0.5 ? 'Medium' : 'Low') + '</span></div>'
      + (function () { var line = function (r) { var lead = PRODS[r[0]] ? '<a class="po-agprod" href="/platform/' + r[0] + '">' + mark(r[0]) + PRODS[r[0]].toUpperCase() + '</a>' : '<span class="po-agtile_lead">' + r[0] + '</span>'; return lead + (r[1].charAt(0) === ',' ? '' : ' ') + r[1]; };
        return '<div class="po-agtile_solve"><p class="po-agtile_text">' + line(a.solve[0]) + '</p><p class="po-agtile_text is-prods">' + a.solve.slice(1).map(line).join(' ') + '</p></div>'; })() /* 2026-11-16: the agent sentence, then the products in their own block underneath (user) */
      + '<div class="po-agtile_solve is-sols"><div class="po-agtile_sols">' + a.sols.map(function (s2) { return '<a class="po-agsol" href="/solutions/' + s2[1] + '">' + s2[0] + ARW + '</a>'; }).join('') + '</div></div>'
      + '<div class="po-agsolx"><p class="po-agtile_eb">Full solution details</p><div class="po-agsolx_list">' + a.sols.map(function (s2) { return '<a class="po-agsolx_link" href="/solutions/' + s2[1] + '">' + (SOLPAGE[s2[1]] || s2[0]) + ARW + '</a>'; }).join('') + '</div></div>'; } /* 2026-11-13 Iteration: plain links with the full page names under a small grey label */
  var SOLPAGE = { 'shadow-agents': 'Find & Control Shadow Agents', 'agent-estate': 'Control the Entire Agent Estate', 'agent-drift': 'Stop Agent Drift', 'agent-cost': 'Optimize Agent Cost', 'endpoint-security': 'Secure Agents on Every Endpoint', 'risk-and-compliance': 'Quantify Agent Risk & Prove Compliance' }; /* page titles as published */
  function pick(id, fromArt) { cur = AG[id] ? id : null;
    [].forEach.call(document.querySelectorAll('[data-agent-tab]'), function (b) { b.setAttribute('aria-selected', b.dataset.agentTab === cur ? 'true' : 'false'); });
    [].forEach.call(document.querySelectorAll('.po-agtile'), function (t) { var pnl = t.closest('.po-ovw_panel'); if (pnl) pnl.classList.toggle('is-agent', !!cur); /* 2026-11-12: back arrow removed for now (user); clicking the picked agent in the graphic, or the replay button, returns to the Overview */ if (!cur) { t.hidden = true; t.innerHTML = ''; return; } t.innerHTML = tileHTML(cur); t.hidden = false; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''; var bar = t.querySelector('.po-agtile_bar i'); if (bar) requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.width = bar.dataset.w; }); }); });
    if (!fromArt && window.__poStackLat && window.__poStackLat.selectAgent) window.__poStackLat.selectAgent(cur); }
  /* 2026-11-12: data path styles to compare (review switcher on the graphic, shown while an agent is picked) */
  var LS = [['signal', 'Current'], ['burst', 'Burst']], lsEl = null; /* 2026-11-16: Burst = rarer, faster data runs (user), to compare with the current Signal */
  function laneSwitch(on) { var art = document.querySelector('.po-stack_art'); if (!art) return;
    if (!lsEl) { lsEl = document.createElement('div'); lsEl.className = 'po-lanesw'; lsEl.setAttribute('role', 'group'); lsEl.setAttribute('aria-label', 'Data path style'); var cur0 = 'signal';
      lsEl.innerHTML = '<span class="po-lanesw_l">Data flow</span>' + LS.map(function (o) { return '<button type="button" data-lane="' + o[0] + '" aria-pressed="' + (o[0] === cur0) + '">' + o[1] + '</button>'; }).join('');
      lsEl.addEventListener('click', function (e) { var b = e.target.closest('[data-lane]'); if (!b) return; [].forEach.call(lsEl.querySelectorAll('[data-lane]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); if (window.__poStackLat && window.__poStackLat.laneStyle) window.__poStackLat.laneStyle(b.dataset.lane); });
      art.appendChild(lsEl); }
    lsEl.hidden = !on; }
  window.__poPickAgent = function (id, fromArt) { pick(id, fromArt); laneSwitch(!!(AG[id])); };
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-agent-back]')) { window.__poPickAgent(null, false); return; } var b = e.target.closest && e.target.closest('[data-agent-tab]'); if (!b) return; window.__poPickAgent(cur === b.dataset.agentTab ? null : b.dataset.agentTab, false); });
})();
;
/* proto L20906 */
/* 2026-11-12: the agent tile's icon: the same agent as in the graphic (faces #0C0C0C, edges rgb(74,72,69), shadow agents dotted), floating and turning */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, YC = Math.cos(25 * Math.PI / 180), YS = Math.sin(25 * Math.PI / 180), t0 = performance.now(), EDGE = 'rgb(74,72,69)', FACE = '#0C0C0C';
  function draw(cv, now) {
    var r = cv.getBoundingClientRect(), px = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(r.width * px), H = Math.round(r.height * px); if (!W || !H) return;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    var c = cv.getContext('2d'), kind = cv.dataset.agentKind, t = reduce ? 0.8 : (now - t0) / 1000, k = Math.min(W, H) / 30, ox = W / 2, oy = H * 0.74, fl = reduce ? 1.2 : 1.2 + Math.sin(t * 1.5) * 1.2, sp = t * 0.8;
    var P = function (x, y, z) { return [ox + (x * YC - y * YS) * 1.2247 * k, oy + ((x * YS + y * YC) * 0.5 - z) * k]; };
    var path = function (pts, close) { c.beginPath(); pts.forEach(function (p, i) { var q = P(p[0], p[1], p[2]); if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); if (close) c.closePath(); };
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round';
    function tetra(x, y, zb, R, a, ghost, alpha) { var h = R * 1.6, B = [0, 1, 2].map(function (q) { var an = sp + a + q * Math.PI * 2 / 3; return [x + R * Math.cos(an), y + R * Math.sin(an), zb]; }), A = [x, y, zb + h];
      var faces = [[B[0], B[1], A], [B[1], B[2], A], [B[2], B[0], A]].map(function (f) { return { f: f, d: (f[0][0] + f[1][0]) / 2 * YS + (f[0][1] + f[1][1]) / 2 * YC }; }).sort(function (p1, p2) { return p1.d - p2.d; });
      c.save(); c.globalAlpha = alpha == null ? 1 : alpha; c.setLineDash(ghost ? [0.01, 3.2 * px] : []); c.lineWidth = (ghost ? 1.8 : 1.5) * px; c.strokeStyle = EDGE;
      path(B, true); c.fillStyle = ghost ? 'rgba(74,72,69,0.05)' : FACE; c.fill(); c.stroke();
      faces.forEach(function (q, i) { path(q.f, true); c.fillStyle = ghost ? 'rgba(74,72,69,' + (0.1 + 0.05 * i) + ')' : FACE; c.fill(); c.stroke(); }); c.restore(); }
    var R = 6.5;
    if (kind === 'containers') { var sz = R * 1.3, z1 = R * 2.6; c.save(); c.strokeStyle = EDGE; c.lineWidth = px; c.setLineDash([2 * px, 2 * px]); path([[-sz, -sz, 0], [sz, -sz, 0]]); c.stroke(); path([[-sz, -sz, 0], [-sz, sz, 0]]); c.stroke(); path([[-sz, -sz, 0], [-sz, -sz, z1]]); c.stroke(); c.restore();
      tetra(0, 0, 0.6 + fl * 0.5, R * 0.75, 0); c.save(); c.strokeStyle = EDGE; c.lineWidth = px; [[[sz, -sz, 0], [sz, sz, 0]], [[sz, sz, 0], [-sz, sz, 0]], [[sz, -sz, 0], [sz, -sz, z1]], [[sz, sz, 0], [sz, sz, z1]], [[-sz, sz, 0], [-sz, sz, z1]]].forEach(function (l) { path(l); c.stroke(); }); path([[-sz, -sz, z1], [sz, -sz, z1], [sz, sz, z1], [-sz, sz, z1]], true); c.stroke(); c.restore(); }
    else if (kind === 'serverless') { tetra(-R * 0.9, R * 0.9, fl, R * 0.85, 0, false, 0.25); tetra(-R * 0.45, R * 0.45, fl, R * 0.85, 0, false, 0.5); tetra(0, 0, fl, R * 0.9, 0); }
    else if (kind === 'saas') { var y02 = -R * 0.9, cp = (window.__poCloudOL = window.__poCloudOL || (function (R) { /* cloud outline (2026-11-12 v2): a flat-bottomed capsule with round ends, three bumps on top; [u, h] pairs */ var rE = 0.42 * R, a = 1.03 * R, U = a + rE, CS = [[-a, rE, rE], [a, rE, rE], [-0.5 * R, 0.78 * R, 0.52 * R], [0.12 * R, 1.02 * R, 0.72 * R], [0.72 * R, 0.74 * R, 0.46 * R]], o = [], q, k;
      for (q = 0; q <= 56; q++) { var u = -U + 2 * U * q / 56, v = Math.abs(u) <= a ? 2 * rE : 0; CS.forEach(function (c) { var d = u - c[0]; if (Math.abs(d) <= c[2]) v = Math.max(v, c[1] + Math.sqrt(c[2] * c[2] - d * d)); }); o.push([u, v]); }
      for (k = 1; k <= 8; k++) { var t1 = -Math.PI / 2 * k / 8; o.push([a + rE * Math.cos(t1), rE + rE * Math.sin(t1)]); }
      for (k = 0; k < 8; k++) { var t2 = -Math.PI / 2 - Math.PI / 2 * k / 8; o.push([-a + rE * Math.cos(t2), rE + rE * Math.sin(t2)]); } return o; }))(R).map(function (p) { return [p[0], y02, 0.3 + p[1]]; });
      c.save(); path(cp, true); c.fillStyle = FACE; c.fill(); c.strokeStyle = EDGE; c.lineWidth = px; c.lineJoin = 'round'; c.stroke(); c.restore(); tetra(0, R * 0.25, fl, R * 0.8, 0); }
    else if (kind === 'endpoints') { var w3 = R * 2.4, hh3 = R * 1.55, sh3 = R * 0.75, y03 = -R * 0.9; c.save(); c.strokeStyle = EDGE; c.fillStyle = FACE; c.lineWidth = px; path([[-R * 0.55, y03 - R * 0.28, 0], [R * 0.55, y03 - R * 0.28, 0], [R * 0.55, y03 + R * 0.28, 0], [-R * 0.55, y03 + R * 0.28, 0]], true); c.fill(); c.stroke(); path([[0, y03, 0], [0, y03, sh3]]); c.stroke();
      path([[-w3 / 2, y03, sh3], [w3 / 2, y03, sh3], [w3 / 2, y03, sh3 + hh3], [-w3 / 2, y03, sh3 + hh3]], true); c.fill(); c.stroke(); c.restore(); tetra(0, R * 0.25, fl, R * 0.8, 0); }
    else tetra(0, 0, fl, R, 0, kind === 'shadow');
  }
  function frame(now) { [].forEach.call(document.querySelectorAll('canvas[data-agent-kind]'), function (cv) { if (cv.offsetParent) draw(cv, now); }); if (!reduce) requestAnimationFrame(frame); else setTimeout(function () { requestAnimationFrame(frame); }, 400); }
  requestAnimationFrame(frame);
})();
;
/* proto L20936 */
(function () { /* 2026-11-13: Original / Iteration tabs for the Overview panel (user) */
  var cur = 'iteration'; try { cur = localStorage.getItem('po-ver') || 'iteration'; } catch (e) {}
  var bar = document.createElement('div'); bar.className = 'po-verbar'; bar.setAttribute('role', 'tablist'); bar.setAttribute('aria-label', 'Version');
  bar.innerHTML = [['original', 'Original'], ['iteration', 'Iteration'], ['trace', 'Trace']].map(function (o) { return '<button type="button" role="tab" data-ver="' + o[0] + '">' + o[1] + '</button>'; }).join('');
  function set(v) { cur = v; document.documentElement.classList.toggle('po-iter', v === 'iteration' || v === 'trace'); document.documentElement.classList.toggle('po-trace', v === 'trace'); if (window.__poPickAgent) window.__poPickAgent(null, false); [].forEach.call(bar.querySelectorAll('[data-ver]'), function (b) { b.setAttribute('aria-selected', String(b.dataset.ver === v)); }); try { localStorage.setItem('po-ver', v); } catch (e) {} }
  bar.addEventListener('click', function (e) { var b = e.target.closest('[data-ver]'); if (b) set(b.dataset.ver); });
  set('iteration'); /* 2026-11-16: Iteration chosen; Original / Iteration / Trace bar removed (user) */ })();
;
/* proto L20942 */
(function () { /* 2026-11-13 Iteration: agent links under the subheader; the picked agent's tile opens right under its link (no takeover, no Go back) */
  var tries = 0; (function setup() { var pn = document.querySelector('.po-ovw_panel'); if (!pn || !pn.querySelector('.po-agsub') || !window.__poPickAgent) { if (tries++ < 100) setTimeout(setup, 100); return; } /* the panel is built by the stack script after load */
  var NAMES = { shadow: 'Shadow', containers: 'Containerized', serverless: 'Serverless', saas: 'SaaS', endpoints: 'Endpoint' };
  var panel = document.querySelector('.po-ovw_panel'), tabs = panel && panel.querySelector('.po-agtabs'), sub = panel && panel.querySelector('.po-agsub'); if (!panel || !tabs || !sub) return;
  var box = document.createElement('div'); box.className = 'po-aglinks'; box.setAttribute('role', 'tablist'); box.setAttribute('aria-label', 'Agent types');
  box.innerHTML = [].map.call(tabs.querySelectorAll('[data-agent-tab]'), function (t) { var id = t.dataset.agentTab, mk = t.querySelector('.po-pmark'); return '<button type="button" class="po-aglink" role="tab" data-agent-tab="' + id + '" aria-selected="false">' + (NAMES[id] || id) + '</button>'; }).join('<span class="po-agdot" aria-hidden="true">\u00B7</span>');
  sub.insertAdjacentElement('afterend', box);
  function place() { var tile = panel.querySelector('.po-agtile'); if (!tile) return; var on = document.documentElement.classList.contains('po-iter'), act = box.querySelector('[aria-selected="true"]');
    var anc = panel.querySelector(':scope > .po-hc_agent') || tabs; if (anc.nextElementSibling !== tile) anc.insertAdjacentElement('afterend', tile); /* the Heavy Compact header sits right above the tile */ }
  function reveal(tile, mode) { /* 2026-11-13: the panel opens like an accordion, then its parts fade in, one after another; the first (automatic) pick runs slowly so the link between graphic and panel reads */
    try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    var D = mode === 'slow' ? { h: 1000, d0: 700, st: 220, f: 700 } : mode === 'open' ? { h: 450, d0: 250, st: 90, f: 350 } : { h: 0, d0: 0, st: 60, f: 300 };
    var parts = [].slice.call(tile.querySelectorAll('.po-agcur, .po-agtile_text, .po-agsolx'));
    parts.forEach(function (q) { q.style.transition = 'none'; q.style.opacity = '0'; q.style.transform = 'translateY(8px)'; });
    if (D.h) { var H = tile.scrollHeight; tile.style.transition = 'none'; tile.style.overflow = 'hidden'; tile.style.height = '0px'; void tile.offsetHeight; tile.style.transition = 'height ' + D.h + 'ms cubic-bezier(.65,0,.35,1)'; tile.style.height = H + 'px';
      clearTimeout(tile.__rv); tile.__rv = setTimeout(function () { tile.style.height = ''; tile.style.overflow = ''; tile.style.transition = ''; }, D.h + 60); }
    void tile.offsetHeight;
    parts.forEach(function (q, i) { q.style.transition = 'opacity ' + D.f + 'ms ease, transform ' + D.f + 'ms cubic-bezier(.2,.7,.2,1)'; q.style.transitionDelay = (D.d0 + i * D.st) + 'ms'; q.style.opacity = ''; q.style.transform = ''; }); }
  var orig = window.__poPickAgent; window.__poPickAgent = function (id, fromArt) { var t0 = panel.querySelector('.po-agtile'), wasOpen = !!(t0 && !t0.hidden); orig(id, fromArt); place(); var tile = panel.querySelector('.po-agtile'), tb = id && tabs.querySelector('[data-agent-tab="' + id + '"]'); var sv = tile && tile.querySelector('.po-agtile_solve:not(.is-sols)'); if (sv && tb && !tile.hidden && !sv.querySelector('.po-agcur')) sv.insertAdjacentHTML('afterbegin', '<span class="po-pchip po-agcur">' + tb.innerHTML + '</span>'); if (id && tile && !tile.hidden && document.documentElement.classList.contains('po-iter')) reveal(tile, wasOpen ? 'swap' : (window.__poAutoPick ? 'slow' : 'open')); }; /* the picked agent as a tag above the paragraph (not a control) */
  new MutationObserver(place).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); })(); })();
;
/* proto L20961 */
(function () { /* 2026-11-13 Iteration: HTML buttons on the agent tags; Shadow picked once the Overview opens (show first, then hand over) */
  var H2 = document.documentElement, NM = { shadow: 'Shadow agents', containers: 'Containerized agents', serverless: 'Serverless agents', saas: 'SaaS & third-party agents', endpoints: 'Endpoint agents' }, layer = document.createElement('div'), B = {}, auto = false, openT = 0, cur = null;
  layer.className = 'po-agbtns'; document.body.appendChild(layer);
  function btn(id) { if (B[id]) return B[id]; var b = document.createElement('button'); b.type = 'button'; b.className = 'po-agbtn'; b.setAttribute('aria-label', NM[id] || id); b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { auto = true; if (window.__poPickAgent) window.__poPickAgent(cur === id ? null : id, false); }); layer.appendChild(b); return (B[id] = b); }
  var op = null; function hook() { if (op || !window.__poPickAgent) return; op = window.__poPickAgent; window.__poPickAgent = function (id, fromArt) { cur = id || null; if (fromArt) auto = true; op(id, fromArt); }; }
  function tick() { hook(); var on = document.documentElement.classList.contains('po-iter'), T = window.__poAgTags, L = window.__poStackLat, st = L && L.ovState ? L.ovState() : null, now = performance.now(), live = on && T && now - T.t < 400 && st && st.open;
    var seen = {}; if (live) { var r = T.c.getBoundingClientRect(); T.r.forEach(function (q) { var b = btn(q.id); seen[q.id] = 1; b.hidden = false; b.style.left = (r.left + scrollX + q.x - 0.5) + 'px'; b.style.top = (r.top + scrollY + q.y - 0.5) + 'px'; b.style.width = (q.w + 1) + 'px'; b.style.height = (q.h + 1) + 'px'; b.setAttribute('aria-pressed', String(cur === q.id)); }); }
    Object.keys(B).forEach(function (k) { if (!seen[k]) B[k].hidden = true; });
    var sub = document.querySelector('.po-agsub'); if (sub && !sub.__hv) { sub.__hv = 1; sub.addEventListener('mouseenter', function () { layer.classList.add('is-glow'); }); sub.addEventListener('mouseleave', function () { layer.classList.remove('is-glow'); }); }
    if (st && sub) { if (st.open && !tick.wasOpen && on) { sub.classList.remove('is-nudge'); void sub.offsetWidth; sub.classList.add('is-nudge'); } tick.wasOpen = st.open; }
    if (st) { cur = st.sel; if (!st.open) { auto = false; openT = 0; } else if (on && !auto && (window.__poAutoShadow || (H2.classList.contains('po-v2') && !H2.classList.contains('po-v2k')))) { if (!openT) openT = now; /* 2026-11-16: the New tabs skip the empty precursor state: Shadow is picked as soon as the stack is open (user) */ /* 2026-11-13: auto-pick off (user wants to try the arrow alone); set window.__poAutoShadow = true to bring it back */ if (now - openT > (H2.classList.contains('po-v2') ? 150 : 700)) { auto = true; if (!st.sel && window.__poPickAgent) { window.__poAutoPick = true; try { window.__poPickAgent('shadow', false); } finally { window.__poAutoPick = false; } } } } }
    requestAnimationFrame(tick); }
  requestAnimationFrame(tick); })();
;
/* proto L20974 */
(function () { /* 2026-11-13 Trace tab: each pick plays one illustrative action through the stack; the log fills in as each part answers, ending in a verdict */
  var PART = { gateway: 'Gateway holds the call in the path.', governance: 'Governance checks it against the agent’s guardrails.', threat: 'Helix scores the request as high risk.', policy: 'Policy Engine finds no rule that allows it.', eval: 'Eval Engine compares it with the last approved release.', cicd: 'CI/CD pipeline gets the results.', siem: 'SIEM & SOAR receive the alert.', grc: 'GRC system stores the evidence.' };
  var TR = {
    shadow: { intro: 'An unregistered agent calls the CRM API with a credential that traces to no owner.', sense: 'Sensors add it to the inventory and map it to a human owner.', parts: { governance: 'Governance applies default guardrails until someone takes ownership.' }, tag: 'BLOCKED', verdict: 'Blocked at the Gateway' },
    containers: { intro: 'A new release of a containerized agent starts calling a payments tool it never used before.', sense: 'Runtime sensors pick up the change from container activity.', parts: { policy: 'Policy Engine flags a tool outside its approved set.' }, tag: 'OWNER NOTIFIED', verdict: 'Owner notified, release flagged' },
    serverless: { intro: 'A serverless agent starts on demand and sends customer records to an outside model.', sense: 'Cloud sensors log it the first time it acts.', parts: {}, tag: 'BLOCKED', verdict: 'Blocked at the Gateway' },
    saas: { intro: 'A CRM copilot starts pulling a full contact list through a third-party connector.', sense: 'Sensors trace it through the connector’s account to its owner.', parts: { policy: 'Policy Engine requires approval for bulk exports.' }, tag: 'OWNER ASKED', verdict: 'Paused until the owner signs off' },
    endpoints: { intro: 'A coding agent on a laptop tries to upload a file containing secrets.', sense: 'Aquila sees it on the device, above encryption.', parts: { threat: 'Helix flags credentials inside the upload.' }, tag: 'BLOCKED', verdict: 'Blocked on the laptop, before the data leaves' } };
  window.__poTraceVerdict = {}; Object.keys(TR).forEach(function (k) { window.__poTraceVerdict[k] = TR[k].tag; });
  var OFF = 1.0, GAP = 0.8, LT = 0.7, built = null;
  function fmt(t) { return (t < 10 ? '0' : '') + t.toFixed(1) + 's'; }
  function build(info) { var tile = document.querySelector('.po-ovw_panel .po-agtile'), sv = tile && tile.querySelector('.po-agtile_solve:not(.is-sols)'), d = TR[info.sel]; if (!sv || !d) return null;
    var old = sv.querySelector('.po-trlog'); if (old) old.remove(); var oldR = sv.querySelector('.po-trlog_replay'); if (oldR) oldR.remove();
    var rows = [{ t: 0.0, txt: d.intro, cls: 'is-intro' }, { t: 0.5, txt: d.sense }];
    var nb = info.ids.filter(function (q) { return ['gateway', 'governance', 'threat', 'policy', 'eval'].indexOf(q) > -1; }).length, tv = OFF + (nb - 1) * GAP + LT + 0.3;
    info.ids.forEach(function (id, i) { var at = OFF + i * GAP + LT; rows.push({ t: at > tv && i >= nb ? at + 0.4 : at, txt: (d.parts[id] || PART[id]) }); if (i === nb - 1) rows.push({ t: tv, txt: d.verdict, cls: 'is-verdict' }); });
    rows.sort(function (a, b) { return a.t - b.t; });
    var ul = document.createElement('ol'); ul.className = 'po-trlog'; ul.setAttribute('aria-live', 'polite');
    ul.innerHTML = rows.map(function (r) { return '<li class="' + (r.cls || '') + '" data-t="' + r.t + '"><span class="po-trlog_t">' + fmt(r.t) + '</span><span>' + r.txt.replace(/&/g, '&amp;') + '</span></li>'; }).join('');
    var chip = sv.querySelector('.po-agcur'); if (chip) chip.insertAdjacentElement('afterend', ul); else sv.insertAdjacentElement('afterbegin', ul);
    var rp = document.createElement('button'); rp.type = 'button'; rp.className = 'po-trlog_replay'; rp.textContent = 'Replay'; rp.addEventListener('click', function () { var id = info.sel; window.__poPickAgent(null, false); setTimeout(function () { window.__poPickAgent(id, false); }, 60); }); ul.insertAdjacentElement('afterend', rp);
    return { key: info.sel + ':' + info.t0, ul: ul }; }
  function tick() { var I = window.__poTraceInfo, on = document.documentElement.classList.contains('po-trace'), st = window.__poStackLat && window.__poStackLat.ovState && window.__poStackLat.ovState();
    if (on && I && st && st.sel && st.sel === I.sel) { var key = I.sel + ':' + I.t0; if (!built || built.key !== key || !document.body.contains(built.ul)) built = build(I);
      if (built) { var tb = (performance.now() - I.t0) / 1000; [].forEach.call(built.ul.children, function (li) { li.classList.toggle('is-on', tb >= +li.dataset.t); }); } }
    requestAnimationFrame(tick); }
  requestAnimationFrame(tick); })();
;
/* proto L21000 */
(function () { /* 2026-11-16: Current / New version bar (bottom). Current = the page as of hub v171; New = the next iteration of the stack section */
  var cur = 'extracted'; try { cur = localStorage.getItem('po-ver3') || 'extracted'; } catch (e) {} if (cur === 'closed' || cur === 'open' || cur === 'look' || cur === 'looks' || cur === 'compact') cur = 'extracted'; /* 2026-11-20 (user): Heavy Compact hidden for now; Extracted is the default */ /* 2026-11-16: Stack Closed + Stack Open tabs removed (user); Heavy Compact is the default */ /* 2026-11-16: tabs New - Stack Closed (default) / New - Stack Open / v3 (the page as of hub v171) */
  var bar = document.createElement('div'); bar.className = 'po-verbar'; bar.setAttribute('role', 'tablist'); bar.setAttribute('aria-label', 'Version');
  bar.innerHTML = [['extracted', 'New \u2013 Extracted'], ['intro', 'Intro'], ['iters', 'Cube iterations'], ['v3', 'v3']].map(function (o) { return '<button type="button" role="tab" data-v2="' + o[0] + '">' + o[1] + '</button>'; }).join('');
  function set(v) { document.documentElement.classList.toggle('po-v2c', v === 'closed'); var K = v === 'compact' || v === 'extracted' || v === 'intro' || v === 'iters'; document.documentElement.classList.toggle('po-v2o', v === 'iters'); /* 2026-11-17 Cube iterations tab (replaced Closed looks) */ document.documentElement.classList.toggle('po-v2i', v === 'intro'); /* 2026-11-17 Intro (Decode) tab */ document.documentElement.classList.toggle('po-v2', v !== 'v3'); document.documentElement.classList.toggle('po-v2k', K); document.documentElement.classList.toggle('po-v2x', v === 'extracted'); document.documentElement.classList.toggle('po-v2h', v === 'compact'); window.__poGapK = K ? 0.92 : 1; /* 2026-11-17 (user): more spacing at rest, was 0.72 */ /* 2026-11-17: a bit more space between the layers at rest (was 0.5); a picked agent or the control plane still opens it fully (1) (user) */ /* 2026-11-16: Extracted reuses the Heavy Compact stack with its own left panel (user) */ (function sh(n) { var L = window.__poStackLat; if (L && L.sysShift) L.sysShift(K ? 20 : 0); else if (n < 60) setTimeout(function () { sh(n + 1); }, 100); })(0); window.__poNoCubes = false; /* 2026-11-16: cubes back in Heavy Compact (user); the switch stays for later */ /* 2026-11-16: Heavy Compact: no cubes on the control plane and tools layers, layers closer (user) */ window.__poNoHint = K; [].forEach.call(bar.querySelectorAll('[data-v2]'), function (b) { b.setAttribute('aria-selected', String(b.dataset.v2 === v)); }); try { localStorage.setItem('po-ver3', v); } catch (e) {} if (window.__poIntro) window.__poIntro(v === 'intro'); if (window.__poLooks) window.__poLooks(v === 'iters');
    if (v !== 'v3') { var ov = document.querySelector('[data-nv-go="overview"]'), row = document.querySelector('.po-nvd_row[data-nvd="overview"]'); if (ov && row && !row.classList.contains('is-on')) ov.click(); } }
  bar.addEventListener('click', function (e) { var b = e.target.closest('[data-v2]'); if (b) set(b.dataset.v2); });
  var fab = document.createElement('button'); fab.type = 'button'; fab.className = 'po-verbar_fab'; fab.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg>'; bar.insertBefore(fab, bar.firstChild);
  var col = true; try { col = localStorage.getItem('po-verbar-open') !== '1'; } catch (e) {} function fold(c) { col = c; bar.classList.toggle('is-collapsed', c); fab.setAttribute('aria-expanded', String(!c)); fab.setAttribute('aria-label', c ? 'Show version controls' : 'Hide version controls'); try { localStorage.setItem('po-verbar-open', c ? '0' : '1'); } catch (e) {} } fold(col); fab.addEventListener('click', function () { fold(!col); }); /* 2026-11-20 (user): folded into a small circle, lower right */
  document.body.appendChild(bar); var tries = 0; (function go() { if (document.querySelector('[data-nv-go="overview"]') || tries++ > 50) set(cur); else setTimeout(go, 100); })(); })();
;
/* proto L21009 */
(function () { /* 2026-11-16 New iteration: cube first. Packed stack centered under the headline, panel hidden; click → it opens and slides right, panel fades in. Replay folds it back to the cube */
  var H = document.documentElement;
  function els() { return { st: document.querySelector('.po-stack'), art: document.querySelector('.po-stack_art'), side: document.querySelector('.po-stack_side') }; }
  function measure() { var e = els(); if (!e.st || !e.art) return; var prev = H.classList.contains('po-cube'); H.classList.remove('po-cube'); var a = e.art.getBoundingClientRect(), r = e.st.getBoundingClientRect(); if (prev) H.classList.add('po-cube'); H.style.setProperty('--po-cube-dx', Math.round((r.left + r.width / 2) - (a.left + a.width / 2)) + 'px'); }
  function toCube() { if (!H.classList.contains('po-v2c')) return; window.__poCubeHold = true; H.classList.remove('po-cube-anim'); measure(); H.classList.add('po-cube'); if (window.__poPickAgent) window.__poPickAgent(null, false); var L = window.__poStackLat; if (L && L.overview) L.overview(true, true); }
  function open() { if (!H.classList.contains('po-cube')) return; H.classList.add('po-cube-anim'); window.__poCubeHold = false; void document.body.offsetWidth; H.classList.remove('po-cube'); setTimeout(function () { H.classList.remove('po-cube-anim'); }, 1900); }
  document.addEventListener('click', function (e) { var art = e.target.closest && e.target.closest('.po-stack_art'); if (art && H.classList.contains('po-cube')) { e.preventDefault(); e.stopPropagation(); open(); return; }
    var rp = e.target.closest && e.target.closest('.po-stack_replay'); if (rp && H.classList.contains('po-v2c')) { e.preventDefault(); e.stopPropagation(); toCube(); } }, true);
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && H.classList.contains('po-cube') && document.activeElement && document.activeElement.closest && document.activeElement.closest('.po-stack_art')) { e.preventDefault(); open(); } });
  addEventListener('resize', function () { if (H.classList.contains('po-cube')) measure(); });
  new MutationObserver(function () { var v2 = H.classList.contains('po-v2c'); if (v2 && !H.__cubeArmed) { H.__cubeArmed = true; toCube(); } else if (!v2 && H.__cubeArmed) { H.__cubeArmed = false; window.__poCubeHold = false; H.classList.remove('po-cube', 'po-cube-anim'); var L = window.__poStackLat; if (L && L.overview) L.overview(true, true); } }).observe(H, { attributes: true, attributeFilter: ['class'] });
  var tries = 0; (function arm() { if (window.__poStackLat && document.querySelector('.po-stack_art')) { var art = document.querySelector('.po-stack_art'); art.setAttribute('tabindex', '0'); art.setAttribute('aria-label', 'Open the agentic stack'); if (H.classList.contains('po-v2c') && !H.__cubeArmed) { H.__cubeArmed = true; toCube(); } } else if (tries++ < 100) setTimeout(arm, 100); })(); })();
;
/* proto L21020 */
(function () { /* 2026-11-16: Heavy Compact panel block (preview only) */
  var SOLS = ['Shadow agents', 'Endpoint security', 'Agent estate', 'Agent drift', 'Agent cost', 'Risk & compliance']; /* 2026-11-16: short names, easier to scan (user); each links to its Solutions page */
  var ARW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>';
  var tries = 0; (function put() { var pn = document.querySelector('.po-ovw_panel'), hd = pn && pn.querySelector(':scope > .heading-component_wrap'); if (!hd) { if (tries++ < 100) setTimeout(put, 100); return; } if (pn.querySelector('.po-hc')) return;
    var d = document.createElement('div'); d.className = 'po-hc';
    d.innerHTML = '<p class="po-hc_text">Alterion sits between every agent and the systems it reaches. Each agent is found and tied to an owner, and each action gets a verdict in under 100 milliseconds. Live in under a week, with zero data egress and no code changes.</p>'
      + '<div class="po-hc_sols"><div data-component="Eyebrow" data-wf--eyebrow--eyebrow-color="red" class="eyebrow-component table-1"><div remove-margin="true" class="eyebrow">Solutions</div></div><div class="po-hc_list">' + SOLS.map(function (t) { return '<span class="po-hc_link">' + t.replace(/&/g, '&amp;') + ARW + '</span>'; }).join('') + '</div></div>';
    hd.insertAdjacentElement('afterend', d); })(); })();
;
/* proto L21027 */
(function () { /* 2026-11-16 Heavy Compact: hover-only hints. Layer names turn Warm 500 under the pointer; agents get the orange square (engine hover); every click on the graphic is swallowed (preview only) */
  var H = document.documentElement;
  ['click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup'].forEach(function (t) { document.addEventListener(t, function (e) { if (!H.classList.contains('po-v2k')) return; if (H.classList.contains('po-v2x')) return; /* 2026-11-30: Extracted lets clicks through; the engine itself only reacts to agents there */ if (e.target.closest && e.target.closest('.po-stack_art')) { e.stopPropagation(); e.preventDefault();
    if (t === 'click' && !H.classList.contains('po-v2x')) { var L = window.__poStackLat, st = L && L.ovState ? L.ovState() : null; /* Extracted: nothing wired yet */ if (st && st.open && st.hov === 'shadow' && st.sel !== 'shadow' && window.__poPickAgent) window.__poPickAgent('shadow', false); else if (st && st.open && window.__poLblHot === 'plane' && window.__poPlaneView) window.__poPlaneView(true); } } }, true); }); /* 2026-11-16: only Shadow opens its view for now (user); everything else stays a hover preview */
  document.addEventListener('mousemove', function (e) { if (!H.classList.contains('po-v2k') || H.classList.contains('po-v2x')) { if (window.__poLblHot) window.__poLblHot = null; return; } /* 2026-11-30 (user): no layer hover highlight on New - Extracted */ var L = window.__poLayerLbl || {}, hot = null;
    Object.keys(L).forEach(function (id) { var q = L[id]; if (!q || !q.c || !document.body.contains(q.c)) return; var r = q.c.getBoundingClientRect(), sc = r.width / (q.c.offsetWidth || r.width), x = (e.clientX - r.left) / sc, y = (e.clientY - r.top) / sc; if (x >= q.x0 && x <= q.x1 && y >= q.y0 && y <= q.y1) hot = id; });
    if (!hot) { var SP = window.__poSlabPoly || {}; ['agents', 'plane', 'systems'].forEach(function (id) { var q = SP[id]; if (hot || !q || !q.c || !document.body.contains(q.c)) return; var r = q.c.getBoundingClientRect(), sc = r.width / (q.c.offsetWidth || r.width), x = (e.clientX - r.left) / sc, y = (e.clientY - r.top) / sc, ins = false, P2 = q.pts; for (var i = 0, j = P2.length - 1; i < P2.length; j = i++) { if (((P2[i][1] > y) !== (P2[j][1] > y)) && (x < (P2[j][0] - P2[i][0]) * (y - P2[i][1]) / ((P2[j][1] - P2[i][1]) || 1e-9) + P2[i][0])) ins = !ins; } if (ins) hot = id; }); } /* the slab itself counts too (top layer first) */
    window.__poLblHot = hot; var art = document.querySelector('.po-stack_art'); if (art) art.style.cursor = hot ? 'pointer' : ''; }, { passive: true }); })();
;
/* proto L21034 */
(function () { /* 2026-11-16: section headline for all New tabs (user): "Built for full coverage at agent speed." v3 keeps the old one */
  var H = document.documentElement, NEWH = 'Trust every agent <span class="po-stack_accent">before it acts.</span>' /* 2026-11-20 (user): option 6, one line; avoids repeating "coverage" from the section below */, h2 = null, old = null;
  function sync() { if (!h2) { var pn = document.querySelector('.po-ovw_panel'); h2 = pn && pn.querySelector(':scope > .heading-component_wrap h2'); if (!h2) return; old = h2.innerHTML; } var want = H.classList.contains('po-v2') ? NEWH : old; if (h2.innerHTML !== want) h2.innerHTML = want; }
  new MutationObserver(sync).observe(H, { attributes: true, attributeFilter: ['class'] }); var tries = 0; (function t() { sync(); if (!h2 && tries++ < 100) setTimeout(t, 100); })(); })();
;
/* proto L21037 */
(function () { /* 2026-11-16 Heavy Compact: the agent view's header (back button + title) */
  var NM = { shadow: 'Shadow agents', containers: 'Containerized agents', serverless: 'Serverless agents', saas: 'SaaS & third-party agents', endpoints: 'Endpoint agents' };
  var tries = 0; (function put() { var pn = document.querySelector('.po-ovw_panel'), tile = pn && pn.querySelector(':scope > .po-agtile'); if (!tile || !window.__poPickAgent) { if (tries++ < 100) setTimeout(put, 100); return; } if (pn.querySelector('.po-hc_agent')) return;
    var hd = document.createElement('div'); hd.className = 'po-hc_agent';
    hd.innerHTML = '<button type="button" class="po-hc_back"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3.5M7.5 4L3.5 8l4 4"/></svg>Back to the overview</button><div class="heading-component_wrap"><div class="heading-component"><h2 class="heading-text w-variant-70c6f07f-bb2a-4ede-3aeb-15ccf0589766 po-hc_title"></h2></div></div>';
    tile.insertAdjacentElement('beforebegin', hd); if (hd.nextElementSibling !== tile) hd.insertAdjacentElement('afterend', tile);
    hd.querySelector('.po-hc_back').addEventListener('click', function () { window.__poPickAgent(null, false); });
    var op = window.__poPickAgent; window.__poPickAgent = function (id, fromArt) { var t = hd.querySelector('.po-hc_title'); if (t && id && NM[id]) t.textContent = NM[id]; op(id, fromArt); if (document.documentElement.classList.contains('po-v2k')) window.__poGapK = id ? 1 : 0.92; }; /* 2026-11-16: the stack opens wider while an agent is shown (user) */ })(); })();
;
/* proto L21044 */
(function () { /* 2026-11-16 Heavy Compact: the control plane view */
  var H = document.documentElement, SETS = { draco: ['gateway', 'governance', 'policy'], aquila: ['gateway', 'policy'], helix: ['gateway', 'governance', 'threat', 'policy', 'eval'] }, NAMES = { draco: 'Draco', aquila: 'Aquila', helix: 'Helix' }, cur = 'draco', box = null, pn = null;
  var BACK = '<button type="button" class="po-hc_back"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3.5M7.5 4L3.5 8l4 4"/></svg>Back to the overview</button>';
  function fill() { var P = window.__poProd; if (!P || !box) return; var M = P.more(), d = M[cur] || ['', ''];
    box.querySelectorAll('[data-hcp]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.hcp === cur)); });
    box.querySelector('.po-pdetail_text').textContent = d[0]; box.querySelector('.po-phow').innerHTML = P.how(cur);
    var ln = box.querySelector('.po-hc_link'); ln.querySelector('.po-pmark').innerHTML = P.mark(cur);
    var L = window.__poStackLat; if (L) { if (L.product) L.product(cur, SETS[cur]); if (L.tagHot) L.tagHot(SETS[cur], true); if (L.helixWires) L.helixWires(cur === 'helix'); } } /* only the chosen product's part tags show, as in v3 */
  function build() { pn = document.querySelector('.po-ovw_panel'); var P = window.__poProd; if (!pn || !P) return false; if (box) return true;
    box = document.createElement('div'); box.className = 'po-hc_plane';
    box.innerHTML = BACK + '<div class="heading-component_wrap"><div class="heading-component"><h2 class="heading-text w-variant-70c6f07f-bb2a-4ede-3aeb-15ccf0589766">Alterion control plane</h2></div></div>'
      + '<div class="po-hc_chips" role="tablist" aria-label="Products">' + ['draco', 'aquila', 'helix'].map(function (p) { return '<button type="button" class="po-pchip" role="tab" data-hcp="' + p + '"><span class="po-pmark">' + P.mark(p) + '</span><span>' + NAMES[p] + '</span></button>'; }).join('') + '</div>'
      + '<p class="po-pdetail_text"></p><div class="po-phow"></div><span class="po-hc_link"><span class="po-pmark"></span><span>View full product details</span><span aria-hidden="true">→</span></span>';
    var hc = pn.querySelector(':scope > .po-hc'); (hc || pn.firstChild).insertAdjacentElement(hc ? 'afterend' : 'beforebegin', box);
    box.querySelector('.po-hc_back').addEventListener('click', function () { view(false); });
    box.querySelectorAll('[data-hcp]').forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.hcp; fill(); }); }); return true; }
  function zoomOrigin() { var q = (window.__poSlabPoly || {}).plane, art = document.querySelector('.po-stack_art'); if (!q || !art) return; var r = q.c.getBoundingClientRect(), a = art.getBoundingClientRect(), cx = 0, cy = 0; q.pts.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx = cx / q.pts.length + r.left - a.left; cy = cy / q.pts.length + r.top - a.top; H.style.setProperty('--po-pz-o', Math.round(cx) + 'px ' + Math.round(cy) + 'px'); }
  function view(on) { if (on && !build()) return; if (!pn) return; var L = window.__poStackLat;
    if (on) { if (window.__poPickAgent && L && L.ovState && L.ovState().sel) window.__poPickAgent(null, false); cur = 'draco'; fill(); pn.classList.add('is-plane'); window.__poGapK = 1; } /* 2026-11-16: no zoom; the stack opens to its full v3 width (user) */
    else { var was = pn.classList.contains('is-plane'); pn.classList.remove('is-plane'); if (L) { if (L.product) L.product(null); if (L.tagHot) L.tagHot(null); if (L.helixWires) L.helixWires(false); } if (was && H.classList.contains('po-v2k')) window.__poGapK = 0.92; } }
  window.__poPlaneView = view;
  var op = null; (function hook(n) { if (window.__poPickAgent && !op) { op = window.__poPickAgent; window.__poPickAgent = function (id, fromArt) { if (id && pn && pn.classList.contains('is-plane')) view(false); op(id, fromArt); }; } else if (!op && n < 100) setTimeout(function () { hook(n + 1); }, 100); })(0);
  new MutationObserver(function () { if (!H.classList.contains('po-v2k') && pn && pn.classList.contains('is-plane')) view(false); }).observe(H, { attributes: true, attributeFilter: ['class'] }); })();
;
/* proto L21066 */
(function () { /* 2026-11-16 New - Extracted: the left panel (preview; tags not wired yet) */
  var AG = [['shadow', 'Shadow'], ['containers', 'Containerized'], ['serverless', 'Serverless'], ['saas', 'SaaS'], ['endpoints', 'Endpoint']], PR = [['draco', 'Draco'], ['aquila', 'Aquila'], ['helix', 'Helix']];
  var tries = 0; (function put() { var pn = document.querySelector('.po-ovw_panel'), hd = pn && pn.querySelector(':scope > .heading-component_wrap'), tabs = pn && pn.querySelector('.po-agtabs'), P = window.__poProd; if (!hd || !tabs || !P) { if (tries++ < 100) setTimeout(put, 100); return; } if (pn.querySelector('.po-hx')) return;
    var icon = function (id) { var b = tabs.querySelector('[data-agent-tab="' + id + '"] .po-pmark'); return b ? b.outerHTML : ''; };
    var d = document.createElement('div'); d.className = 'po-hx';
    d.innerHTML = '<p class="po-hx_text">Alterion is the runtime control plane for AI agents at the enterprise level. It discovers each one, enforces policy on every action and runs entirely inside the enterprise, live in under a week.</p>'
      + '<div class="po-hx_sec"><h3 class="po-hx_sub">Full Agent Coverage</h3><p class="po-hx_line">Learn more about the 5 agent types and how we secure them at enterprise scale.</p><div class="po-hx_tags po-hc_list">' + AG.map(function (a) { return '<button type="button" class="po-hc_link" data-hx-agent="' + a[0] + '">' + a[1] + '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>' + '</button>'; }).join('') + '</div></div>'
      + '<div class="po-hx_sec"><h3 class="po-hx_sub">Products Creating Our Control Plane</h3><p class="po-hx_line">These products work together to fully secure all agent types.</p><div class="po-hx_tags po-hc_list">' + PR.map(function (p) { return '<button type="button" class="po-hc_link" data-hx-prod="' + p[0] + '"><span class="po-pmark">' + P.mark(p[0]) + '</span>' + p[1] + '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>' + '</button>'; }).join('') + '</div></div>';
    hd.insertAdjacentElement('afterend', d); })(); })();
;
/* proto L21074 */
(function () { /* 2026-11-16 New - Extracted: Shadow and Draco open inline, inside their own section, and light the stack. The opened section glides to the top (FLIP). Other links not wired yet */
  var H = document.documentElement, SETS = { draco: ['gateway', 'governance', 'policy'], aquila: ['gateway', 'policy'], helix: ['threat'] }, open = null; /* 2026-11-20 (user): Aquila and Helix open inline too */
  var EXT = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5L7.5 8.5M11.5 9.5v4h-9v-9h4"/></svg>'; /* 2026-11-16: external-link icon for solution links (user) */
  var SOLN = { 'shadow-agents': 'Shadow Agent Control', 'agent-estate': 'Agent Estate Control', 'agent-drift': 'Agent Drift Control', 'endpoint-security': 'Endpoint Security', 'risk-and-compliance': 'Risk & Compliance', 'agent-cost': 'Agent Cost Control' }, ARW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>';
  function L() { return window.__poStackLat; }
  function panel() { return document.querySelector('.po-ovw_panel'); }
  function flip(mutate) { var hx = document.querySelector('.po-hx'); if (!hx) { mutate(); return; } var secs = [].slice.call(hx.querySelectorAll(':scope > .po-hx_sec')), f = secs.map(function (x) { return x.getBoundingClientRect().top; });
    mutate(); var moved = [];
    secs.forEach(function (x, i) { var dy = f[i] - x.getBoundingClientRect().top; if (Math.abs(dy) < 1) return; x.style.transition = 'none'; x.style.transform = 'translateY(' + dy + 'px)'; moved.push(x); });
    if (!moved.length) return; void hx.offsetHeight;
    moved.forEach(function (x) { x.style.transition = 'transform .6s cubic-bezier(.65, 0, .35, 1)'; x.style.transform = ''; setTimeout(function () { x.style.transition = ''; }, 650); }); }
  function stackOff() { var l = L(); if (open && open.t === 'agent' && window.__poPickAgent) window.__poPickAgent(null, false); if (open && open.t === 'prod' && l) { if (l.product) l.product(null); if (l.tagHot) l.tagHot(null); if (l.helixWires) l.helixWires(false); window.__poGapK = 0.92; } open = null; }
  function strip() { var pn = panel(); if (!pn) return; pn.querySelectorAll('.po-hx_detail').forEach(function (d) { d.remove(); }); pn.querySelectorAll('.po-hx [aria-pressed]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); }
  function clearAll() { flip(strip); stackOff(); }
  var ORD = null; function order0() { var hx = document.querySelector('.po-hx'); if (hx && !ORD) ORD = [].slice.call(hx.querySelectorAll(':scope > .po-hx_sec')); return hx; } setTimeout(order0, 0);
  window.__poHxClear = function () { strip(); stackOff(); var pn = panel(); if (pn) pn.classList.remove('po-ovcol', 'is-agent'); var hx = order0(); if (hx && ORD) ORD.forEach(function (x) { hx.appendChild(x); x.style.transition = ''; x.style.transform = ''; }); }; /* the intro closes any open agent or product first; 2026-11-17 (user): it also reopens the Overview, puts the sections back in order and clears any half-run glide, so the left column always comes back whole */
  function show(btn, html, extra) { flip(function () { strip(); var pnc = panel(); if (pnc) pnc.classList.add('po-ovcol'); /* 2026-11-17 (user): opening something collapses the Overview; its content moves up into that space */ var sec = btn.closest('.po-hx_sec'), hx = sec.parentElement, top = hx.querySelector(':scope > .po-hx_sec'); if (top !== sec) hx.insertBefore(sec, top);
      var d = document.createElement('div'); d.className = 'po-hx_detail'; d.innerHTML = html; sec.appendChild(d); if (extra) { var d2 = document.createElement('div'); d2.className = 'po-hx_detail is-sols'; d2.innerHTML = extra; sec.appendChild(d2); requestAnimationFrame(function () { requestAnimationFrame(function () { d2.classList.add('is-in'); }); }); } /* 2026-11-16: solutions in their own block below, grey rail (user) */ btn.setAttribute('aria-pressed', 'true');
      d.querySelectorAll('[style]').forEach(function (e) { if (!e.matches('.po-agtile_bar i')) e.removeAttribute('style'); }); requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('is-in'); }); }); }); }
  function agent(btn, id) { stackOff(); window.__poPickAgent(id, false); open = { t: 'agent', id: id };
    setTimeout(function () { var tile = panel().querySelector(':scope > .po-agtile'); if (!tile || !open || open.id !== id) return; var html = (window.__poAgHead ? window.__poAgHead(id) : '');
      var th = tile.querySelector('.po-agtile_threat'); if (th) html += th.outerHTML;
      tile.querySelectorAll('.po-agtile_solve:not(.is-sols) .po-agtile_text').forEach(function (t) { html += t.outerHTML; }); var SL = [].slice.call(tile.querySelectorAll('.po-agsolx_link')); if (SL.length) html += '<div class="po-hx_sols po-hc_list">' + SL.map(function (l) { return '<a class="po-hc_link po-hx_ext" href="' + (l.getAttribute('href') || '') + '" target="_blank" rel="noopener">' + l.textContent.trim() + EXT + '<span class="u-sr-only"> (opens in a new tab)</span></a>'; }).join('') + '</div>'; /* 2026-11-16: full solution names, inside the same block, no label (user) */ /* 2026-11-16: the agent's solutions at the bottom, short concept names (user) */ show(btn, html); }, 60); }
  function prod(btn, id) { stackOff(); var P = window.__poProd, l = L(); if (!P) return; var M = P.more(), v = (M[id] || [''])[0];
    var FOCUS = { draco: 'Draco is the runtime control plane. It finds every agent and blocks off-policy actions in under 100 milliseconds.', aquila: 'Aquila checks each agent action on employee devices before it happens, including coding agents and browser AI.', helix: 'Helix is the intelligence layer: small language models that judge each agent\u2019s intent and risk inside the environment.' }; /* 2026-11-20 (user): three lines at most, no divider, more focused */
    show(btn, (window.__poPV && window.__poPV(id) ? window.__poPV(id) : '<p class="po-hx_dtext">' + (FOCUS[id] || v) + '</p>') + (FOCUS[id] ? '' : '<div class="po-phow">' + P.how(id) + '</div>') + '<a class="po-hc_link po-hx_more" href="/platform/' + id + '">View full product details<span aria-hidden="true">→</span></a>');
    if (l) { if (l.product) l.product(id, SETS[id]); if (l.tagHot) l.tagHot(SETS[id], true); if (l.helixWires) l.helixWires(id === 'helix'); } window.__poGapK = 1; open = { t: 'prod', id: id }; }
  document.addEventListener('click', function (e) { if (!H.classList.contains('po-v2x')) return; var oh = e.target.closest && e.target.closest('.po-ovw_row .po-nvd_head'); if (!oh) return; e.preventDefault(); e.stopPropagation(); var pnc = panel(); if (pnc && (pnc.classList.contains('po-ovcol') || open || pnc.querySelector('.po-hx_detail'))) flip(function () { window.__poHxClear(); }); }, true); /* 2026-11-20 (user): reopening the Overview resets the whole left column: any open agent or product detail collapses and the sections go back in order */ /* the Overview label reopens it (the caret shows when it is collapsed); it never closes the whole row on Extracted */
  document.addEventListener('click', function (e) { if (!H.classList.contains('po-v2x')) return; var b = e.target.closest && e.target.closest('.po-hx [data-hx-agent], .po-hx [data-hx-prod]'); if (!b) return; e.preventDefault();
    if (b.getAttribute('aria-pressed') === 'true') { clearAll(); return; }
    if (b.dataset.hxAgent) agent(b, b.dataset.hxAgent); else prod(b, b.dataset.hxProd); });
  new MutationObserver(function () { if (!H.classList.contains('po-v2x') && open) clearAll(); }).observe(H, { attributes: true, attributeFilter: ['class'] });
  var tries = 0; (function mark() { var bs = document.querySelectorAll('.po-hx [data-hx-agent], .po-hx [data-hx-prod]'); if (!bs.length) { if (tries++ < 100) setTimeout(mark, 100); return; } bs.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); b.classList.add('is-live'); }); })(); })();
;
/* proto L21106 */
(function () { /* Heavy Compact + Extracted intro controller. 2026-11-17 (user): the intro from the Intro tab moved in: cube iteration 04 holds closed and centered under the headline, the Light slab burns it away (settings from the Light slab controls), then the stack opens as it slides right while the panel fades in. Replay restarts it; it plays only from the replay button */
  var H = document.documentElement, run = 0;
  window.__poTitleCard = function (art, sc, r, t, SC) { /* 2026-11-17 (user): the headline starts where it ends, at the top left; the closed cube sits to its right at the stack's own spot, level with the headline; then the cube opens downward and the content fills in below the headline */
    var hd = document.querySelector('.po-stack_head'), ti = hd && hd.querySelector('.po-stack_head-title'), bx = window.__poCubeBox; if (!hd) return;
    H.style.setProperty('--po-hc-dx', '0px'); H.style.setProperty('--po-intro-dx', '0px'); H.style.setProperty('--po-head-dy', '0px');
    if (ti) [].forEach.call(ti.querySelectorAll('.po-tl'), function (ln) { ln.style.setProperty('--tl', '0px'); });
    if (!ti || !bx) return; var ty = 0; try { ty = new DOMMatrix(getComputedStyle(art).transform).m42 || 0; } catch (e) {}
    var Hh = r.height / sc, T0 = r.top - ty - (1 - sc) * 0.12 * Hh, cubeTop = T0 + (1 - SC) * 0.12 * Hh + SC * bx.top, ch = SC * (bx.bottom - bx.top);
    var xt0 = parseFloat(H.style.getPropertyValue('--po-head-xt')) || 0, tr = ti.getBoundingClientRect(), tc = (tr.top + tr.bottom) / 2 - xt0, secTop = t.top, xt = Math.max(0, Math.round(ch / 2 + 88 - (tc - secTop))); /* 2026-11-17 (user): headline and closed cube start centered on each other; the headline gets extra room above so the cube fits */
    H.style.setProperty('--po-head-xt', xt + 'px'); var xb = Math.max(0, Math.round(ch / 2 + 88 - ((tr.bottom - xt0) - tc) - 12)); H.style.setProperty('--po-head-xb', xb + 'px'); /* room under the headline so the divider sits below the cube */ H.style.setProperty('--po-cube-dy', Math.round(tc + xt - ch / 2 - cubeTop) + 'px'); }; /* 2026-11-17 (user): the closed cube sits close under the headline (40px gap) */
  function active() { return H.classList.contains('po-v2h') || H.classList.contains('po-v2x'); }
  function center(n) { n = n || 0; if (!H.classList.contains('po-hcintro')) return; var st = document.querySelector('.po-stack'), q = (window.__poSlabPoly || {}).plane; if (!st || !q || !q.pts || !q.pts.length) { if (n < 40) setTimeout(function () { center(n + 1); }, 100); return; } var art = q.c.closest('.po-stack_art'), M9 = null; try { M9 = new DOMMatrix(getComputedStyle(art).transform); } catch (e) {} var sc = M9 && M9.a ? M9.a : 1, tx = M9 ? M9.m41 : 0, r = q.c.getBoundingClientRect(), Wd = r.width / sc, L0 = r.left - tx - (1 - sc) * Wd / 2, av = 0; q.pts.forEach(function (p) { av += p[0]; }); av /= q.pts.length; var t = st.getBoundingClientRect(), SC = 0.86; H.style.setProperty('--po-hc-dx', Math.round(t.left + t.width / 2 - L0 - Wd / 2 - SC * (av - Wd / 2)) + 'px'); if (window.__poTitleCard) window.__poTitleCard(art, sc, r, t, SC); } /* the closed cube is drawn at 86% (CSS scale about the art's center), so the offset allows for that */ /* centers the cube itself under the headline; reads the art's live offset, since it can be mid-transition */
  function cfg(k, d) { var c = window.__poSlabCfg || {}, v = +c[k]; return c[k] == null || isNaN(v) ? d : v; }
  function start(now) { if (!active()) return; var my = ++run, L = window.__poStackLat, IT = (window.__poCubeIters || []).filter(function (x) { return x.id === '04'; })[0]; if (!L || !L.overview || !IT || !window.__poIntroRelax) { setTimeout(function () { if (my === run && active()) start(now); }, 150); return; }
    if (window.__poHxClear) window.__poHxClear(); if (window.__poPickAgent && L.ovState && L.ovState().sel) window.__poPickAgent(null, false); if (window.__poPlaneView) window.__poPlaneView(false); if (L.product) L.product(null); if (L.tagHot) L.tagHot(null); if (L.helixWires) L.helixWires(false); /* 2026-11-17: an open Draco/agent view must not carry into the closed cube (user) */
    H.classList.remove('po-hcanim', 'po-hcgone', 'po-headgone'); var hd8 = document.querySelector('.po-stack_head'); if (hd8) hd8.style.maxHeight = ''; H.style.setProperty('--po-hc-dx', '0px'); H.classList.add('po-hcintro', 'po-hcside', 'po-hctitle');
    window.__poIntroClearLook(); window.__poDecStyle = 'svg'; window.__poDecSvg = { th: 23, H: 97 }; window.__poClosedLook = IT.draw; window.__poYaw = 45; window.__poPL = Object.assign({}, window.__poPLdef || {}, { th: 23 }); window.__poPackGap = 0.261; window.__poCubeDrop = 12;
    window.__poBurnMode = 'slab'; window.__poSlab = null; window.__poWall = 1; window.__poFrameOff = 0; window.__poCubeSnap = 1; var AV9 = window.__poAlignV; if (AV9 && H.classList.contains('po-v2x')) { if (AV9.closed) window.__poClosedLook = AV9.closed; if (AV9.burn) window.__poBurnMode = AV9.burn; } /* 2026-11-17 Aligned variants on New – Extracted */ window.__poBurnT0 = null; window.__poCubeHold = true; L.overview(true, true); setTimeout(center, 60); setTimeout(center, 400); setTimeout(center, 900); /* closed, packed and centered */
    var seen0 = 0; (function wait() { if (my !== run || !active()) return; var hdW = document.querySelector('.po-stack_head'), rr = hdW && hdW.getBoundingClientRect(), vh = window.innerHeight || document.documentElement.clientHeight, vis = rr && rr.bottom > 0 && rr.top < vh; if (vis) { if (!seen0) seen0 = performance.now(); } else seen0 = 0; var go = now || !rr || rr.top <= vh * 0.8 || rr.bottom < vh * 0.9 || (seen0 && performance.now() - seen0 > 600); if (!go) { setTimeout(wait, 50); return; } /* platform-v5 (user, 2026-12-10): starts as soon as the strip is 20% into the screen, not at mid-screen */ /* fallbacks (2026-11-17): also starts once the whole strip is on screen, or after 1.5 s in view, so the panel can never stay hidden */ /* 2026-11-17 (user): the whole animation starts when the headline-and-cube strip reaches the middle of the screen (replay starts right away) */
      setTimeout(function () { if (my !== run) return; window.__poBurnT0 = performance.now(); /* the Light slab burns the cube away where it sits */
        setTimeout(function () { if (my !== run) return; window.__poCubeHold = false; window.__poFrameOff = 1; window.__poIntroRelax(); var gd9 = document.querySelector('.po-stack_grid'); if (gd9 && gd9.scrollHeight > 100) H.style.setProperty('--po-grid-h', (gd9.scrollHeight + 160) + 'px'); var hd9 = document.querySelector('.po-stack_head'); if (hd9 && window.__poHeadFade && H.classList.contains('po-v2x')) { hd9.style.maxHeight = hd9.offsetHeight + 'px'; void hd9.offsetHeight; H.classList.add('po-headgone'); } /* 2026-11-20 (user option): the headline fades away as the cube opens and the content moves up */ H.classList.add('po-hcanim'); void document.body.offsetWidth; H.classList.remove('po-hcintro', 'po-hctitle', 'po-hcside'); /* 2026-11-17 (user): the cube opens downward and the content fills in downward below the headline, together */ /* 2026-11-17 (user): the headline stays and moves left, left-aligned, at the same speed as the cube moves right */ /* 2026-11-17 (user): the headline fades out where it sits and is removed; the content slides up into its space as the stack slides right */ /* the stack opens as it slides right; the panel fades in */
          setTimeout(function () { if (my === run) { window.__poWall = 0; H.classList.remove('po-hcanim'); } }, 1200); /* then tags and names */ }, Math.max(100, cfg('dur', 0.83) * 1000 - 75)); }, Math.max(0, cfg('hold', 0.15) * 1000)); })(); } /* platform-v5: hold 0.45 -> 0.15 s */
  function stop() { run++; H.classList.remove('po-hcintro', 'po-hcside', 'po-hcanim', 'po-headgone'); if (!H.classList.contains('po-v2i')) H.classList.remove('po-hctitle', 'po-hcgone'); if (H.classList.contains('po-v2i') || H.classList.contains('po-v2o')) return; /* 2026-11-17: leaving for Intro or Cube iterations keeps their closed cube */ window.__poWall = 0; window.__poFrameOff = 0; window.__poBurnT0 = null; window.__poCubeHold = false; window.__poBurnMode = null; if (window.__poIntroClearLook) window.__poIntroClearLook(); }
  document.addEventListener('click', function (e) { var rp = e.target.closest && e.target.closest('.po-stack_replay'); if (rp && active()) { e.preventDefault(); e.stopPropagation(); start(true); } }, true);
  addEventListener('resize', function () { if (H.classList.contains('po-hcintro')) center(); });
  var was = false; new MutationObserver(function () { var on = active(); if (!on && was) stop(); if (on && !was) setTimeout(function () { if (active()) start(false); }, 50); was = on; }).observe(H, { attributes: true, attributeFilter: ['class'] }); /* 2026-11-16: the intro plays only from the replay button (user) */
  var tries = 0; (function arm() { if (window.__poStackLat && document.querySelector('.po-stack_art')) { if (active()) { was = true; start(false); } } else if (tries++ < 100) setTimeout(arm, 100); })(); })();
;
/* proto L21132 */
(function () { /* 2026-11-17 Intro (Decode) tab: the closed cube holds under the headline, the Decode burn reads it away, then the real stack opens. Replay restarts it */
  var H = document.documentElement, on = false, run = 0, held = false, mode = 'slab', tog = null; try { var sm = localStorage.getItem('po-intro-mode'); if (sm === 'decode' || sm === 'etch') mode = sm; } catch (e) {} /* 2026-11-17: Light slab is the default reveal; Decode is the other option (user) */
  function toggle() { if (tog) return; tog = document.createElement('div'); tog.className = 'po-introtog'; tog.setAttribute('role', 'group'); tog.setAttribute('aria-label', 'Reveal animation'); tog.innerHTML = '<span>Reveal</span><button type="button" data-im="slab">Light slab</button><button type="button" data-im="etch">Laser etch</button><button type="button" data-im="decode">Decode</button>'; document.body.appendChild(tog);
    var paint = function () { [].forEach.call(tog.querySelectorAll('[data-im]'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.im === mode)); }); H.classList.toggle('po-slabon', mode === 'slab'); if (mode === 'slab') spanel(); }; paint();
    tog.addEventListener('click', function (e) { var b = e.target.closest('[data-im]'); if (!b) return; mode = b.dataset.im; try { localStorage.setItem('po-intro-mode', mode); } catch (er) {} paint(); if (on) play(); }); }

  /* 2026-11-17 Light slab controls (user): how the burn works, not its colors. Values live in window.__poSlabCfg, which the engine reads every frame */
  var SC = [
    ['grp', 'Timing'],
    ['dur', 'Burn length (seconds)', 0.2, 4, 0.01, 0.83],
    ['hold', 'Hold on the closed cube (seconds)', 0, 3, 0.05, 0.45] /* platform-v2 (2026-12-01, user): half the delay before the cube opens */,
    ['ease', 'Motion', [['inout', 'Ease in and out'], ['linear', 'Constant speed'], ['in', 'Speeds up'], ['out', 'Slows down']], 'inout'],
    ['grp', 'Where it burns from'],
    ['from', 'Start side', 'presets', [['Top', 45, 90], ['Front left', 90, 20], ['Front right', 0, 20], ['Back left', 180, 20], ['Back right', 270, 20], ['Bottom', 45, -90]]],
    ['az', 'Around the cube (degrees)', 0, 360, 5, 225],
    ['el', 'Tilt: bottom to top (degrees)', -90, 90, 5, 10],
    ['grp', 'Burn edge'],
    ['shape', 'Edge shape', [['straight', 'Straight line'], ['wavy', 'Wavy'], ['jagged', 'Jagged']], 'straight'],
    ['amt', 'Wave size', 1, 24, 1, 8],
    ['wlen', 'Wave length', 10, 120, 2, 40],
    ['grp', 'Slab'],
    ['thick', 'Hot band thickness', 2, 40, 1, 19],
    ['ghost', 'Ghost trail length', 0, 60, 2, 24],
    ['grp', 'Debris'],
    ['sparks', 'Sparks', 0, 3, 0.1, 0.3],
    ['flakes', 'Wall flakes', 0, 3, 0.1, 0.5]];
  var SV = {}, SD = {}, sp = null, rpT = 0; SC.forEach(function (c) { if (c[0] !== 'grp' && c[2] !== 'presets') SD[c[0]] = c[c.length - 1]; });
  try { SV = JSON.parse(localStorage.getItem('po-slab-cfg3') || '{}') || {}; } catch (e) { SV = {}; }
  function sval(k) { return SV[k] !== undefined ? SV[k] : SD[k]; }
  function cfgv(k, d) { var v = +sval(k); return isNaN(v) ? d : v; }
  function sapply() { var o = {}; Object.keys(SD).forEach(function (k) { o[k] = sval(k); }); o.wave = o.shape === 'straight' ? 0 : +o.amt; window.__poSlabCfg = o; if (sp) { var ch = {}; Object.keys(SD).forEach(function (k) { if (SV[k] !== undefined && SV[k] !== SD[k]) ch[k] = SV[k]; }); sp.querySelector('.po-slabcfg_out').value = JSON.stringify(ch); [].forEach.call(sp.querySelectorAll('[data-wave]'), function (r) { r.hidden = o.shape === 'straight'; }); } }
  function sfmt(v) { return typeof v === 'number' ? String(Math.round(v * 100) / 100) : String(v); }
  function spanel() { if (sp) return; sp = document.createElement('div'); sp.className = 'po-slabcfg'; sp.setAttribute('aria-label', 'Light slab controls');
    var h = '<div class="po-slabcfg_head"><span>Light slab controls</span><button type="button" data-sc="replay">Replay</button></div><div class="po-slabcfg_body">';
    SC.forEach(function (c) { var id = c[0], lid = 'psc-' + id; if (id === 'grp') { h += '<div class="po-slabcfg_grp">' + c[1] + '</div>'; return; }
      if (c[2] === 'presets') { h += '<div class="po-slabcfg_row"><span class="po-slabcfg_lbl">' + c[1] + '</span><div class="po-slabcfg_pre">' + c[3].map(function (q) { return '<button type="button" data-az="' + q[1] + '" data-el="' + q[2] + '">' + q[0] + '</button>'; }).join('') + '</div></div>'; return; }
      var v = sval(id), wave = id === 'amt' || id === 'wlen' ? ' data-wave' : '';
      if (Array.isArray(c[2])) h += '<div class="po-slabcfg_row"' + wave + '><label for="' + lid + '">' + c[1] + '</label><select id="' + lid + '" data-k="' + id + '">' + c[2].map(function (q) { return '<option value="' + q[0] + '"' + (q[0] === v ? ' selected' : '') + '>' + q[1] + '</option>'; }).join('') + '</select></div>';
      else h += '<div class="po-slabcfg_row is-range"' + wave + '><label for="' + lid + '">' + c[1] + '</label><output>' + sfmt(+v) + '</output><input type="range" id="' + lid + '" data-k="' + id + '" min="' + c[2] + '" max="' + c[3] + '" step="' + c[4] + '" value="' + v + '"></div>'; });
    h += '<textarea class="po-slabcfg_out" readonly aria-label="Changed values"></textarea></div><div class="po-slabcfg_foot"><button type="button" data-sc="copy">Copy values</button><button type="button" data-sc="reset">Reset</button></div>';
    sp.innerHTML = h; document.body.appendChild(sp);
    var later = function () { clearTimeout(rpT); rpT = setTimeout(function () { if (on && mode === 'slab') play(); }, 350); };
    var setk = function (k, v) { SV[k] = v; try { localStorage.setItem('po-slab-cfg3', JSON.stringify(SV)); } catch (e) {} var el = sp.querySelector('[data-k="' + k + '"]'); if (el && el.type === 'range') { el.value = v; el.parentNode.querySelector('output').textContent = sfmt(+v); } sapply(); };
    sp.addEventListener('input', function (e) { var el = e.target, k = el.dataset.k; if (!k) return; setk(k, el.type === 'range' ? +el.value : el.value); later(); });
    sp.addEventListener('click', function (e) { var pb = e.target.closest('[data-az]'), b = e.target.closest('[data-sc]');
      if (pb) { setk('az', +pb.dataset.az); setk('el', +pb.dataset.el); later(); return; } if (!b) return;
      if (b.dataset.sc === 'replay') { if (on) play(); }
      else if (b.dataset.sc === 'reset') { SV = {}; try { localStorage.removeItem('po-slab-cfg3'); } catch (er) {} sp.remove(); sp = null; spanel(); sapply(); if (on) play(); }
      else { var out = sp.querySelector('.po-slabcfg_out'), txt = out.value; try { navigator.clipboard.writeText(txt).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy values'; }, 1200); }, function () { out.focus(); out.select(); }); } catch (er) { out.focus(); out.select(); } } });
    sapply(); }
  sapply();
  function center(n) { n = n || 0; var st = document.querySelector('.po-stack'), q = (window.__poSlabPoly || {}).plane; if (!on || !held) return; if (!st || !q || !q.pts || !q.pts.length) { if (n < 40) setTimeout(function () { center(n + 1); }, 100); return; } var art = q.c.closest('.po-stack_art'), M9 = null; try { M9 = new DOMMatrix(getComputedStyle(art).transform); } catch (e) {} var sc = M9 && M9.a ? M9.a : 1, tx = M9 ? M9.m41 : 0, r = q.c.getBoundingClientRect(), Wd = r.width / sc, L0 = r.left - tx - (1 - sc) * Wd / 2, av = 0; q.pts.forEach(function (p) { av += p[0]; }); av /= q.pts.length; var t = st.getBoundingClientRect(), SC = 0.86; H.style.setProperty('--po-intro-dx', Math.round(t.left + t.width / 2 - L0 - Wd / 2 - SC * (av - Wd / 2)) + 'px'); if (window.__poTitleCard) window.__poTitleCard(art, sc, r, t, SC); }
  var ez = 0;
  function clearLook() { ez++; window.__poDecStyle = null; window.__poDecSvg = null; window.__poClosedLook = null; window.__poYaw = null; window.__poPL = null; window.__poPackGap = null; window.__poCubeDrop = 0; }
  function reset() { window.__poBurnMode = null; window.__poWall = 0; window.__poFrameOff = 0; window.__poBurnT0 = null; window.__poCubeHold = false; clearLook(); }
  window.__poIntroClearLook = clearLook; window.__poIntroRelax = function () { relax(); }; /* shared with the Heavy Compact + Extracted intro */
  function relax() { var my = ++ez, t0 = performance.now(), D = 825, def = (window.__poPLdef || {}).th || 12; /* 2026-11-17: as the stack opens, the thick layers ease back to normal, the packed spacing relaxes and the camera turns from true isometric to the stack's usual 25 degrees */
    (function step() { if (my !== ez) return; var u = Math.min(1, (performance.now() - t0) / D), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      window.__poPL = Object.assign({}, window.__poPLdef || {}, { th: 23 + (def - 23) * e }); window.__poPackGap = 0.261 + (0.24 - 0.261) * e; window.__poYaw = 45 + (25 - 45) * e;
      if (u < 1) requestAnimationFrame(step); else { window.__poPL = null; window.__poPackGap = null; window.__poYaw = null; window.__poClosedLook = null; window.__poCubeDrop = 0; } })(); }
  function play() { var my = ++run, L = window.__poStackLat, IT = (window.__poCubeIters || []).filter(function (x) { return x.id === '04'; })[0]; if (!L || !L.overview || !IT) { setTimeout(function () { if (on && my === run) play(); }, 150); return; }
    if (window.__poHxClear) window.__poHxClear(); if (window.__poPickAgent && L.ovState && L.ovState().sel) window.__poPickAgent(null, false); if (L.product) L.product(null); if (L.tagHot) L.tagHot(null); if (L.helixWires) L.helixWires(false);
    ez++; window.__poDecStyle = 'svg'; window.__poDecSvg = { th: 23, H: 97 }; window.__poClosedLook = IT.draw; window.__poYaw = 45; window.__poPL = Object.assign({}, window.__poPLdef || {}, { th: 23 }); window.__poPackGap = 0.261; window.__poCubeDrop = 12; /* the closed cube is iteration 04: straight net, full layers */
    held = true; H.classList.remove('po-introslide', 'po-hcgone'); H.classList.add('po-introheld', 'po-hctitle'); window.__poBurnMode = mode; window.__poSlab = null; window.__poWall = 1; window.__poFrameOff = 0; window.__poCubeSnap = 1; window.__poBurnT0 = null; window.__poCubeHold = true; L.overview(true, true); setTimeout(center, 60); /* closed, packed and centered */
    (function wait() { if (my !== run || !on) return; var st = document.querySelector('.po-stack'), rr = st && st.getBoundingClientRect(); if (!rr || rr.top > innerHeight * 0.7 || rr.bottom < 0) { setTimeout(wait, 150); return; }
      setTimeout(function () { if (my !== run || !on) return; window.__poBurnT0 = performance.now(); /* hold 1.2 s, then the reveal (Light slab 1.1 s, Laser etch 1.6 s, Decode 2.4 s) */
        setTimeout(function () { if (my !== run || !on) return; window.__poCubeHold = false; window.__poFrameOff = 1; held = false; relax(); H.classList.add('po-introslide'); void document.body.offsetWidth; H.classList.remove('po-introheld', 'po-hctitle'); void document.body.offsetWidth; H.style.setProperty('--po-intro-dx', '0px'); /* the stack opens as it slides right */
          setTimeout(function () { if (my === run && on) window.__poWall = 0; }, 1200); /* then layer names fade up */ }, mode === 'slab' ? Math.max(100, cfgv('dur', 0.83) * 1000 - 75) : mode === 'etch' ? 1500 : 2450); }, Math.max(0, cfgv('hold', 0.9) * 1000)); })(); }
  window.__poIntro = function (state) { var was = on; on = !!state; if (on) { var st = document.querySelector('.po-stack'); if (st) st.scrollIntoView({ block: 'start' }); toggle(); play(); setTimeout(center, 400); setTimeout(center, 900); } else if (was) { run++; held = false; reset(); H.classList.remove('po-introslide', 'po-introheld', 'po-hctitle', 'po-hcgone'); H.style.removeProperty('--po-intro-dx'); } };
  document.addEventListener('click', function (e) { var rp = e.target.closest && e.target.closest('.po-stack_replay'); if (rp && on) { e.preventDefault(); e.stopPropagation(); play(); } }, true);
  addEventListener('resize', function () { if (on) center(); });
  if (H.classList.contains('po-v2i')) window.__poIntro(true); })();
;
/* proto L21203 */
window.__poSvgCube = function (api, o) { o = o || {}; var LBL = o.labels !== false;
    var c = api.ctx, P = api.P, m = api.cube.m, M = api.cube.M, zb = api.cube.zb, zt = api.cube.zt + 8, b0 = api.band.b0, b1 = api.band.b1, L = api.layers, T = 6; if (o.th) { zb = L.tools + T - o.th - 3; zt = zb + (o.H || 97); b0 = L.plane + T - o.th - 1; b1 = Math.min(b1, L.agents + T - o.th - 0.5); } /* 2026-11-17 (user): thicker layers fill a cube that stays the size of iteration 03 (97 units tall); the orange box wraps the thick control-plane slab */
    var W5 = function (a) { return 'rgba(210,74,47,' + a + ')'; }, G = function (a) { return 'rgba(120,124,122,' + a + ')'; };
    var ln = function (a, b) { api.line(a, b); }, fill = function (pts, st) { api.poly(pts); c.fillStyle = st; c.fill(); };
    /* 1. back (hidden) edges of the glass */
    c.setLineDash([]); c.lineWidth = 1; c.strokeStyle = G(0.22); ln([m, m, zb], [M, m, zb]); ln([m, m, zb], [m, M, zb]); ln([m, m, zb], [m, m, zt]);
    /* 2. the inset control-plane box: translucent orange walls, bright edges; its front corner is the bend seen through the glass */
    var i0 = 0, i1 = 100;
    c.strokeStyle = W5(0.35); c.lineWidth = 1; ln([i0, i0, b0], [i1, i0, b0]); ln([i0, i0, b0], [i0, i1, b0]); ln([i0, i0, b0], [i0, i0, b1]); ln([i0, i0, b1], [i1, i0, b1]); ln([i0, i0, b1], [i0, i1, b1]);
    var gx = c.createLinearGradient(0, P(i1, i1, b1)[1], 0, P(i1, i1, b0)[1]); gx.addColorStop(0, W5(0.42)); gx.addColorStop(1, W5(0.74));
    fill([[i1, i0, b0], [i1, i1, b0], [i1, i1, b1], [i1, i0, b1]], gx); fill([[i0, i1, b0], [i1, i1, b0], [i1, i1, b1], [i0, i1, b1]], gx);
    c.strokeStyle = W5(0.95); c.lineWidth = 1.3; ln([i1, i0, b1], [i1, i1, b1]); ln([i1, i1, b1], [i0, i1, b1]); ln([i1, i0, b0], [i1, i1, b0]); ln([i1, i1, b0], [i0, i1, b0]); ln([i1, i1, b0], [i1, i1, b1]); ln([i1, i0, b0], [i1, i0, b1]); ln([i0, i1, b0], [i0, i1, b1]);
    /* 3. see-through glass: walls dark but open enough to show the platform stacked inside */
    var fX = [[M, m, zb], [M, M, zb], [M, M, zt], [M, m, zt]], fY = [[m, M, zb], [M, M, zb], [M, M, zt], [m, M, zt]], fT = [[m, m, zt], [M, m, zt], [M, M, zt], [m, M, zt]];
    fill(fT, 'rgba(8,9,8,0.34)'); fill(fX, 'rgba(8,9,8,0.24)'); fill(fY, 'rgba(8,9,8,0.24)');
    /* 4. dashed, slightly bowed policy lattice with dots at the crossings */
    var B = o.bulge == null ? 2.6 : o.bulge, cx = (m + M) / 2, hx = (M - m) / 2, cz = (zb + zt) / 2, hz = (zt - zb) / 2;
    var bp = function (q, f) { var u, v, w; if (f === 0) { u = (q[0] - cx) / hx; v = (q[1] - cx) / hx; w = B * (1 - u * u) * (1 - v * v); return [q[0], q[1], q[2] + w]; } if (f === 1) { u = (q[1] - cx) / hx; v = (q[2] - cz) / hz; w = B * (1 - u * u) * (1 - v * v); return [q[0] + w, q[1], q[2]]; } u = (q[0] - cx) / hx; v = (q[2] - cz) / hz; w = B * (1 - u * u) * (1 - v * v); return [q[0], q[1] + w, q[2]]; };
    var cl = function (a, b, f) { c.beginPath(); for (var k = 0; k <= 14; k++) { var t = k / 14, qq = bp([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], f), sp = P(qq[0], qq[1], qq[2]); if (k) c.lineTo(sp[0], sp[1]); else c.moveTo(sp[0], sp[1]); } c.stroke(); };
    var n = 5, st = (M - m) / n, rows = [], i, j, k; for (i = 1; i < 5; i++) rows.push(zb + (zt - zb) * i / 5);
    c.setLineDash([2.4, 2.4]); c.strokeStyle = W5(0.92); c.lineWidth = 0.9;
    for (i = 1; i < n; i++) { k = m + i * st; cl([k, m, zt], [k, M, zt], 0); cl([m, k, zt], [M, k, zt], 0); cl([M, k, zb], [M, k, zt], 1); cl([k, M, zb], [k, M, zt], 2); }
    rows.forEach(function (z) { cl([M, m, z], [M, M, z], 1); cl([m, M, z], [M, M, z], 2); });
    c.setLineDash([]); c.fillStyle = W5(0.95);
    var dot = function (q, f) { var qq = bp(q, f), sp = P(qq[0], qq[1], qq[2]); c.beginPath(); c.arc(sp[0], sp[1], 2, 0, 7); c.fill(); };
    for (i = 1; i < n; i++) for (j = 1; j < n; j++) dot([m + i * st, m + j * st, zt], 0);
    for (i = 1; i < n; i++) rows.forEach(function (z) { dot([M, m + i * st, z], 1); dot([m + i * st, M, z], 2); });
    if (o.edgeDots) { for (i = 1; i < n; i++) { dot([M, m + i * st, zt], 0); dot([m + i * st, M, zt], 0); } rows.forEach(function (z) { dot([M, M, z], 1); }); } /* the net carries over the edges: dots where it crosses them */
    /* 5. the glass edges, grey and crisp */
    c.strokeStyle = G(0.85); c.lineWidth = 1.6; api.poly(fT); c.stroke(); ln([M, m, zb], [M, m, zt]); ln([M, M, zb], [M, M, zt]); ln([m, M, zb], [m, M, zt]); ln([M, m, zb], [M, M, zb]); ln([M, M, zb], [m, M, zb]);
    /* 6. layer names on the right-hand wall, the control plane in bold on a dark plate */
    var right = P(M, m, cz)[0] > P(m, M, cz)[0] ? 1 : 2, at = function (s, z) { return right === 1 ? [M, M - s, z] : [M - s, M, z]; };
    var fam = '"IBM Plex Mono", ui-monospace, Menlo, monospace';
    var label = function (txt, z, bold) { var o = P.apply(null, at(9, z)), pu = P.apply(null, at(10, z)), pv = P.apply(null, at(9, z - 1)); var ux = pu[0] - o[0], uy = pu[1] - o[1], vx = pv[0] - o[0], vy = pv[1] - o[1], ul = Math.hypot(ux, uy), vl = Math.hypot(vx, vy);
      c.save(); c.transform(ux / ul, uy / ul, vx / vl, vy / vl, o[0], o[1]); c.font = (bold ? '600 ' : '500 ') + '10.5px ' + fam; c.textBaseline = 'middle'; c.textAlign = 'left';
      var tw = c.measureText(txt).width; if (bold) { c.fillStyle = 'rgba(8,9,8,0.92)'; c.fillRect(-6, -9, tw + 12, 18); c.fillStyle = 'rgba(255,255,255,0.92)'; } else c.fillStyle = 'rgba(200,203,204,0.78)';
      if ('letterSpacing' in c) c.letterSpacing = '1px'; c.fillText(txt, 0, 0.5); c.restore(); };
    var ty9 = P(m, m, zt)[1], d9 = +window.__poCubeDrop || 0, ppu9 = Math.abs(P(m, m, zt - 1)[1] - ty9) || 2; if (!window.__poFrameOff && (ty9 < 14 || ty9 > 38)) { d9 += (26 - ty9) / ppu9; window.__poCubeSnap = 1; } window.__poCubeDrop = Math.max(0, Math.min(90, d9)); /* one step, then still: no slow drift while the cube is held */ window.__poCubeBox = { top: ty9, bottom: P(M, M, zb)[1] }; /* canvas px; the intro places the headline under the cube */ /* 2026-11-17: keeps the lid's back corner just inside the canvas, whatever the cube's height */
    if (LBL) { label('AGENT ESTATE', (L.agents + T + zt) / 2 - 4, false); label('ALTERION CONTROL PLANE', (b0 + b1) / 2, true); label('EXISTING TOOLS', (zb + b0) / 2, false); }
};
;
/* proto L21242 */
(function () { /* 2026-11-20 (user): try the headline fading away as the cube opens; switch in the floating bar (New – Extracted) */
  (function addT(n) { var hd = document.querySelector('.po-stack_head'); if (!hd) { if (n < 80) setTimeout(function () { addT(n + 1); }, 100); return; } if (document.querySelector('.po-stack_ovtitle')) return; var t = document.createElement('h2'); t.className = 'po-stack_ovtitle'; t.innerHTML = 'Alterion <span class="po-stack_ovtitle-acc">Platform</span>'; /* 2026-11-23 (user): "Alterion Platform" instead of "Platform Overview" */ hd.insertAdjacentElement('afterend', t); })(0); /* 2026-11-23 (user): as the stack opens, a centered "Platform Overview" headline fades in at the top */
  var on = true; try { var v = localStorage.getItem('po-headfade'); if (v != null) on = v === '1'; } catch (e) {} window.__poHeadFade = on;
  function paint(g) { [].forEach.call(g.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String((b.dataset.hf === '1') === window.__poHeadFade)); }); }
  (function wb(n) { var vb = document.querySelector('.po-verbar'); if (!vb) { if (n < 80) setTimeout(function () { wb(n + 1); }, 100); return; }
    var g = document.createElement('div'); g.className = 'po-aligntog po-headtog'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Headline'); g.innerHTML = '<span>Headline</span><button type="button" data-hf="0" title="The headline stays at the top after the cube opens">Stays</button><button type="button" data-hf="1" title="The headline fades away as the cube opens and the content moves up">Fades</button>'; vb.appendChild(g); paint(g);
    g.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; window.__poHeadFade = b.dataset.hf === '1'; try { localStorage.setItem('po-headfade', b.dataset.hf); } catch (e2) {} paint(g); var rp = document.querySelector('.po-stack_replay'); if (rp) rp.click(); }); })(0); })();
;
/* proto L21248 */
/* 2026-11-17 Aligned variants (New – Extracted): the open stack and the closed cube were drawn in two styles. S1–S5 restyle the open stack like the closed cube (iteration 04); C1–C5 restyle the closed cube like the open stack. */
(function () {
  var W5 = function (a) { return 'rgba(210,74,47,' + a + ')'; }, G = function (a) { return 'rgba(120,124,122,' + a + ')'; }, GL = function (a) { return 'rgba(142,139,134,' + a + ')'; };
  function fill(k, pts, st) { k.poly(pts); k.ctx.fillStyle = st; k.ctx.fill(); }
  function faces(m, M, zb, zt) { return { T: [[m, m, zt], [M, m, zt], [M, M, zt], [m, M, zt]], X: [[M, m, zb], [M, M, zb], [M, M, zt], [M, m, zt]], Y: [[m, M, zb], [M, M, zb], [M, M, zt], [m, M, zt]] }; }
  function dot(k, q, r, col) { var p = k.P(q[0], q[1], q[2]); k.ctx.fillStyle = col; k.ctx.beginPath(); k.ctx.arc(p[0], p[1], r, 0, 7); k.ctx.fill(); }
  /* the cube's dashed net (5 columns), dots at crossings; top face and / or sides */
  function net(k, m, M, zb, zt, col, dcol, o) { o = o || {}; var c = k.ctx, n = 5, st = (M - m) / n, i, j, rows = o.rows || [];
    c.setLineDash([2.4, 2.4]); c.strokeStyle = col; c.lineWidth = 0.9;
    for (i = 1; i < n; i++) { var x = m + i * st; if (o.top !== false) { k.line([x, m, zt], [x, M, zt]); k.line([m, x, zt], [M, x, zt]); } if (o.sides) { k.line([M, x, zb], [M, x, zt]); k.line([x, M, zb], [x, M, zt]); } }
    if (o.sides) rows.forEach(function (z) { k.line([M, m, z], [M, M, z]); k.line([m, M, z], [M, M, z]); });
    c.setLineDash([]);
    if (o.top !== false) for (i = 1; i < n; i++) for (j = 1; j < n; j++) dot(k, [m + i * st, m + j * st, zt], 1.8, dcol);
    for (i = 1; i < n; i++) { dot(k, [M, m + i * st, zt], 1.8, dcol); dot(k, [m + i * st, M, zt], 1.8, dcol); if (o.sides) rows.forEach(function (z) { dot(k, [M, m + i * st, z], 1.8, dcol); dot(k, [m + i * st, M, z], 1.8, dcol); }); }
  }
  function glassEdges(k, m, M, zb, zt, a, w) { var c = k.ctx, f = faces(m, M, zb, zt); c.setLineDash([]); c.strokeStyle = G(0.22); c.lineWidth = 1; k.line([m, m, zb], [M, m, zb]); k.line([m, m, zb], [m, M, zb]); k.line([m, m, zb], [m, m, zt]);
    c.strokeStyle = G(a); c.lineWidth = w; k.poly(f.T); c.stroke(); k.line([M, m, zb], [M, m, zt]); k.line([M, M, zb], [M, M, zt]); k.line([m, M, zb], [m, M, zt]); k.line([M, m, zb], [M, M, zb]); k.line([M, M, zb], [m, M, zb]); }
  function orangeBox(k, b0, b1) { var c = k.ctx, i0 = 0, i1 = k.S;
    c.strokeStyle = W5(0.35); c.lineWidth = 1; k.line([i0, i0, b0], [i1, i0, b0]); k.line([i0, i0, b0], [i0, i1, b0]); k.line([i0, i0, b0], [i0, i0, b1]); k.line([i0, i0, b1], [i1, i0, b1]); k.line([i0, i0, b1], [i0, i1, b1]);
    var gx = c.createLinearGradient(0, k.P(i1, i1, b1)[1], 0, k.P(i1, i1, b0)[1]); gx.addColorStop(0, W5(0.30)); gx.addColorStop(1, W5(0.62));
    fill(k, [[i1, i0, b0], [i1, i1, b0], [i1, i1, b1], [i1, i0, b1]], gx); fill(k, [[i0, i1, b0], [i1, i1, b0], [i1, i1, b1], [i0, i1, b1]], gx);
    c.strokeStyle = W5(0.95); c.lineWidth = 1.3; k.line([i1, i0, b1], [i1, i1, b1]); k.line([i1, i1, b1], [i0, i1, b1]); k.line([i1, i0, b0], [i1, i1, b0]); k.line([i1, i1, b0], [i0, i1, b0]); k.line([i1, i1, b0], [i1, i1, b1]); k.line([i1, i0, b0], [i1, i0, b1]); k.line([i0, i1, b0], [i0, i1, b1]); }
  /* --- S: the open stack takes the closed cube's look --- */
  var slabNet = function (k) { var pl = k.id === 'plane'; net(k, 0, k.S, k.zb, k.zt, pl ? W5(0.9) : G(0.55), pl ? W5(0.95) : G(0.8), { sides: true, rows: [(k.zb + k.zt) / 2] }); };
  var slabGlass = function (k) { var f = faces(0, k.S, k.zb, k.zt); fill(k, f.X, 'rgba(8,9,8,0.30)'); fill(k, f.Y, 'rgba(8,9,8,0.30)'); glassEdges(k, 0, k.S, k.zb, k.zt, 0.85, 1.4); var n = 5, st = k.S / n, col = k.id === 'plane' ? W5(0.95) : G(0.85); for (var i = 1; i < n; i++) { dot(k, [k.S, i * st, k.zt], 1.8, col); dot(k, [i * st, k.S, k.zt], 1.8, col); dot(k, [k.S, i * st, k.zb], 1.5, col); dot(k, [i * st, k.S, k.zb], 1.5, col); } };
  var slabBox = function (k) { if (k.id === 'plane') orangeBox(k, k.zb - 1, k.zt + 5); }; /* 2026-11-20 (user): orange top reverted, it looked worse; back to the original box */
  var shell = function (k, full) { var c = k.ctx, m = -3, M = k.S + 3, zb = k.zS + k.T - k.th - 3, zt = k.zA + k.T + 30; c.globalAlpha *= 0.55;
    c.setLineDash([3, 3]); c.strokeStyle = G(0.7); c.lineWidth = 1; [[M, m], [M, M], [m, M]].forEach(function (q) { k.line([q[0], q[1], zb], [q[0], q[1], zt]); }); c.strokeStyle = G(0.3); k.line([m, m, zb], [m, m, zt]); c.setLineDash([]);
    c.strokeStyle = G(0.85); c.lineWidth = 1.3; k.poly(faces(m, M, zb, zt).T); c.stroke(); k.line([M, m, zb], [M, M, zb]); k.line([M, M, zb], [m, M, zb]);
    var n = 5, st = (M - m) / n; for (var i = 1; i < n; i++) { dot(k, [M, m + i * st, zt], 1.8, W5(0.9)); dot(k, [m + i * st, M, zt], 1.8, W5(0.9)); dot(k, [m + i * st, m, zt], 1.6, W5(0.5)); dot(k, [m, m + i * st, zt], 1.6, W5(0.5)); }
    [[M, m], [M, M], [m, M], [m, m]].forEach(function (q) { dot(k, [q[0], q[1], zt], 2.2, W5(0.95)); dot(k, [q[0], q[1], zb], 2, G(0.9)); }); };
  /* --- C: the closed cube takes the open stack's look --- */
  function geo(api) { var L = api.layers, T = api.T || 6, th = 23, m = -3, M = api.S + 3, zb = L.tools + T - th - 3, zt = zb + 97; return { m: m, M: M, zb: zb, zt: zt, b0: L.plane + T - th, b1: L.plane + T, a0: L.agents + T - th, t1: L.tools + T }; }
  function frame(api, g) { var P = api.P, ty9 = P(g.m, g.m, g.zt)[1], d9 = +window.__poCubeDrop || 0, ppu9 = Math.abs(P(g.m, g.m, g.zt - 1)[1] - ty9) || 2; if (!window.__poFrameOff && (ty9 < 14 || ty9 > 38)) { d9 += (26 - ty9) / ppu9; window.__poCubeSnap = 1; } window.__poCubeDrop = Math.max(0, Math.min(90, d9)); window.__poCubeBox = { top: ty9, bottom: P(g.M, g.M, g.zb)[1] }; }
  function gridFace(api, pts, n, col, w) { var c = api.ctx, a = pts[0], b = pts[1], d = pts[3], i; c.strokeStyle = col; c.lineWidth = w || 0.6; c.setLineDash([]);
    for (i = 1; i < n; i++) { var t = i / n; api.line([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], [d[0] + (b[0] - a[0]) * t, d[1] + (b[1] - a[1]) * t, d[2] + (b[2] - a[2]) * t]); api.line([a[0] + (d[0] - a[0]) * t, a[1] + (d[1] - a[1]) * t, a[2] + (d[2] - a[2]) * t], [b[0] + (d[0] - a[0]) * t, b[1] + (d[1] - a[1]) * t, b[2] + (d[2] - a[2]) * t]); } }
  function slabCase(api, g, o) { var c = api.ctx, f = faces(g.m, g.M, g.zb, g.zt); o = o || {};
    fill(api, f.T, o.glass ? 'rgba(9,10,9,0.55)' : '#111211'); fill(api, f.X, o.glass ? 'rgba(9,10,9,0.45)' : '#0B0C0B'); fill(api, f.Y, o.glass ? 'rgba(9,10,9,0.45)' : '#090A09');
    gridFace(api, f.T, 12, 'rgba(74,76,72,' + (o.glass ? 0.6 : 0.9) + ')'); if (!o.glass) { var vx = Math.round((g.zt - g.zb) / ((g.M - g.m) / 12)); gridFace(api, [f.X[0], f.X[1], f.X[2], f.X[3]], 12, 'rgba(74,76,72,0.55)'); gridFace(api, [f.Y[0], f.Y[1], f.Y[2], f.Y[3]], 12, 'rgba(74,76,72,0.55)'); }
    if (o.glass) { c.setLineDash([2, 3]); c.strokeStyle = GL(0.35); c.lineWidth = 1; api.line([g.m, g.m, g.zb], [g.M, g.m, g.zb]); api.line([g.m, g.m, g.zb], [g.m, g.M, g.zb]); api.line([g.m, g.m, g.zb], [g.m, g.m, g.zt]); c.setLineDash([]); }
    c.strokeStyle = GL(o.glass ? 0.8 : 0.7); c.lineWidth = 1; api.line([g.M, g.m, g.zb], [g.M, g.m, g.zt]); api.line([g.M, g.M, g.zb], [g.M, g.M, g.zt]); api.line([g.m, g.M, g.zb], [g.m, g.M, g.zt]); api.line([g.M, g.m, g.zb], [g.M, g.M, g.zb]); api.line([g.M, g.M, g.zb], [g.m, g.M, g.zb]);
    c.strokeStyle = W5(1); c.lineWidth = 1.2; api.poly(f.T); c.stroke(); }
  function seams(api, g, zs, col, w) { var c = api.ctx; c.strokeStyle = col; c.lineWidth = w; zs.forEach(function (z) { api.line([g.M, g.m, z], [g.M, g.M, z]); api.line([g.m, g.M, z], [g.M, g.M, z]); }); }
  var C = {
    C1: function (api) { var g = geo(api), c = api.ctx, k = { P: api.P }; c.strokeStyle = W5(1); c.lineWidth = 1.2; var zt = api.layers.agents + (api.T || 6); api.poly([[0, 0, zt], [api.S, 0, zt], [api.S, api.S, zt], [0, api.S, zt]]); c.stroke(); frame(api, { m: 0, M: api.S, zb: g.zb + 3, zt: zt }); },
    C2: function (api) { var g = geo(api); slabCase(api, g); frame(api, g); },
    C3: function (api) { var g = geo(api), c = api.ctx; slabCase(api, g); var f = function (z0, z1) { return [[[g.M, g.m, z0], [g.M, g.M, z0], [g.M, g.M, z1], [g.M, g.m, z1]], [[g.m, g.M, z0], [g.M, g.M, z0], [g.M, g.M, z1], [g.m, g.M, z1]]]; };
      f(g.b0, g.b1).forEach(function (q, i) { fill(api, q, i ? '#2D100B' : '#3A140E'); gridFace(api, q, 12, W5(0.35)); }); seams(api, g, [g.t1, g.b0, g.b1, g.a0], 'rgba(5,5,5,1)', 2.4); seams(api, g, [g.b0, g.b1], W5(0.95), 1.1); seams(api, g, [g.t1, g.a0], GL(0.75), 1); frame(api, g); },
    C4: function (api) { var g = geo(api); slabCase(api, g, { glass: true }); frame(api, g); },
    C5: function (api) { var g = geo(api), c = api.ctx, f = faces(g.m, g.M, g.zb, g.zt); fill(api, f.T, 'rgba(8,9,8,0.4)'); fill(api, f.X, 'rgba(8,9,8,0.3)'); fill(api, f.Y, 'rgba(8,9,8,0.3)');
      var rows = [1, 2, 3, 4].map(function (i) { return g.zb + (g.zt - g.zb) * i / 5; }); net(api, g.m, g.M, g.zb, g.zt, GL(0.55), GL(0.8), { sides: true, rows: rows }); glassEdges(api, g.m, g.M, g.zb, g.zt, 0.85, 1.4); seams(api, g, [g.b0, g.b1], W5(0.95), 1.2); frame(api, g); }
  };

  /* 2026-11-18 more "stack like cube" options (S6–S15) */
  var colOf = function (k, a) { return k.id === 'plane' ? W5(a) : G(a); };
  var sideNet = function (k) { net(k, 0, k.S, k.zb, k.zt, colOf(k, 0.85), colOf(k, 0.95), { top: false, sides: true, rows: [(k.zb + k.zt) / 2] }); };
  var edgeDots = function (k) { glassEdges(k, 0, k.S, k.zb, k.zt, 0.75, 1.2); var n = 5, st = k.S / n, c = colOf(k, 0.95); for (var i = 1; i < n; i++) [[k.S, i * st], [i * st, k.S]].forEach(function (q) { dot(k, [q[0], q[1], k.zt], 1.9, c); dot(k, [q[0], q[1], k.zb], 1.6, c); }); [[k.S, 0], [k.S, k.S], [0, k.S]].forEach(function (q) { dot(k, [q[0], q[1], k.zt], 2.2, c); }); };
  var posts = function (k) { var c = k.ctx, S = k.S, n = 5, st = S / n, zb = k.zS + k.T - k.th, zt = k.zA + k.T; c.setLineDash([2.4, 2.4]); c.lineWidth = 0.9; c.strokeStyle = G(0.55); for (var i = 0; i <= n; i++) { k.line([S, i * st, zb], [S, i * st, zt]); k.line([i * st, S, zb], [i * st, S, zt]); } c.setLineDash([]); };
  var walls = function (k) { var c = k.ctx, m = -3, M = k.S + 3, zb = k.zS + k.T - k.th - 3, zt = k.zA + k.T + 6, f = faces(m, M, zb, zt); fill(k, f.X, 'rgba(8,9,8,0.16)'); fill(k, f.Y, 'rgba(8,9,8,0.16)'); var rows = [1, 2, 3, 4, 5, 6, 7].map(function (i) { return zb + (zt - zb) * i / 8; }); net(k, m, M, zb, zt, W5(0.45), W5(0.7), { top: false, sides: true, rows: rows }); c.strokeStyle = G(0.7); c.lineWidth = 1.2; k.line([M, m, zb], [M, m, zt]); k.line([M, M, zb], [M, M, zt]); k.line([m, M, zb], [m, M, zt]); k.line([M, m, zb], [M, M, zb]); k.line([M, M, zb], [m, M, zb]); };
  var lid = function (k) { var c = k.ctx, m = -3, M = k.S + 3, zt = k.zA + k.T + 30; c.globalAlpha *= 0.7; fill(k, faces(m, M, zt, zt).T, 'rgba(8,9,8,0.28)'); net(k, m, M, zt, zt, W5(0.75), W5(0.9), {}); c.strokeStyle = G(0.85); c.lineWidth = 1.4; k.poly(faces(m, M, zt, zt).T); c.stroke(); };
  var ring = function (k) { if (k.id !== 'plane') { glassEdges(k, 0, k.S, k.zb, k.zt, 0.8, 1.3); return; } var c = k.ctx, b0 = k.zb - 1, b1 = k.zt + 5, S = k.S, f = faces(0, S, b0, b1); fill(k, f.X, W5(0.14)); fill(k, f.Y, W5(0.14)); c.strokeStyle = W5(1); c.lineWidth = 1.6; k.poly(faces(0, S, b1, b1).T); c.stroke(); k.line([S, 0, b0], [S, S, b0]); k.line([S, S, b0], [0, S, b0]); k.line([S, 0, b0], [S, 0, b1]); k.line([S, S, b0], [S, S, b1]); k.line([0, S, b0], [0, S, b1]); };
  var blueprint = function (k) { var c = k.ctx, S = k.S, x = -10, zs = [[k.zS + k.T - k.th, k.zS + k.T], [k.zP + k.T - k.th, k.zP + k.T], [k.zA + k.T - k.th, k.zA + k.T]]; c.lineWidth = 0.9; c.strokeStyle = G(0.75); c.setLineDash([]); k.line([x, S, zs[0][0]], [x, S, zs[2][1]]); zs.forEach(function (z, i) { [z[0], z[1]].forEach(function (zz) { k.line([x - 2, S, zz], [x + 2, S, zz]); c.setLineDash([1.5, 2.5]); k.line([x + 2, S, zz], [0, S, zz]); c.setLineDash([]); }); dot(k, [x, S, (z[0] + z[1]) / 2], 1.8, i === 1 ? W5(0.95) : G(0.9)); });
    [[0, 0], [S, 0], [S, S], [0, S]].forEach(function (q) { [k.zA + k.T].forEach(function (zz) { var dx = q[0] ? -6 : 6, dy = q[1] ? -6 : 6; c.strokeStyle = W5(0.9); c.lineWidth = 1.1; k.line([q[0], q[1], zz], [q[0] + dx, q[1], zz]); k.line([q[0], q[1], zz], [q[0], q[1] + dy, zz]); }); }); };
  var planeEdges = function (k) { if (k.id !== 'plane') { slabGlass(k); return; } var c = k.ctx, f = faces(0, k.S, k.zb, k.zt); fill(k, f.X, W5(0.10)); fill(k, f.Y, W5(0.10)); c.strokeStyle = W5(0.95); c.lineWidth = 1.4; k.poly(f.T); c.stroke(); k.line([k.S, 0, k.zb], [k.S, 0, k.zt]); k.line([k.S, k.S, k.zb], [k.S, k.S, k.zt]); k.line([0, k.S, k.zb], [0, k.S, k.zt]); k.line([k.S, 0, k.zb], [k.S, k.S, k.zb]); k.line([k.S, k.S, k.zb], [0, k.S, k.zb]); var n = 5, st = k.S / n; for (var i = 1; i < n; i++) { dot(k, [k.S, i * st, k.zt], 2, W5(1)); dot(k, [i * st, k.S, k.zt], 2, W5(1)); dot(k, [k.S, i * st, k.zb], 1.7, W5(1)); dot(k, [i * st, k.S, k.zb], 1.7, W5(1)); } };
  var V = [
    { id: 'off', name: 'Current', blurb: 'New – Extracted as it is: cube 04 closed, today’s open stack.' },
    { id: 'S1', grp: 'S', name: 'Glass shell stays', blurb: 'The cube’s glass outline stays around the open stack as a faint frame (dashed corner posts, lid edge with the net’s dots), so the cube opens instead of vanishing.', stack: function (k) { shell(k); } },
    { id: 'S2', grp: 'S', name: 'Net on the slabs', blurb: 'Each slab carries the cube’s dashed net with dots: orange on the control plane (the policy surface), grey on the agent estate and existing tools.', slab: slabNet },
    { id: 'S3', grp: 'S', name: 'Orange box carries over', blurb: 'The control plane keeps the cube’s translucent orange box around its slab once the stack opens.', slab: slabBox },
    { id: 'S4', grp: 'S', name: 'Glass slabs', blurb: 'Every slab is drawn as the cube’s glass: see-through sides, crisp grey edges, dots where the net meets the edges.', slab: slabGlass },
    { id: 'S5', grp: 'S', name: 'Full match', blurb: 'S1 to S4 together: glass slabs, the net, the orange box and the faint shell.', slab: function (k) { slabGlass(k); slabNet(k); slabBox(k); }, stack: function (k) { shell(k); } },
    { id: 'S6', grp: 'S', name: 'Net on the sides', blurb: 'The cube’s dashed wall net on each slab’s sides only (orange on the control plane, grey elsewhere); the tops stay clean for the agents and cubes.', slab: sideNet },
    { id: 'S7', grp: 'S', name: 'Edge dots', blurb: 'The lightest touch: crisp grey glass edges and the net’s dots along each slab’s edges, orange on the control plane.', slab: edgeDots },
    { id: 'S8', grp: 'S', name: 'Glass + orange box', blurb: 'S4’s glass slabs with S3’s translucent orange box on the control plane.', slab: function (k) { slabGlass(k); slabBox(k); } },
    { id: 'S9', grp: 'S', name: 'Net posts', blurb: 'The cube’s net columns carry on as dashed grey posts up the two front faces, linking the layers like the walls the cube used to have.', slab: edgeDots, stack: posts },
    { id: 'S10', grp: 'S', name: 'Glass walls stretch', blurb: 'The cube’s two front walls stay, faint and see-through, and stretch to the open stack’s height; the net runs on them.', stack: walls },
    { id: 'S11', grp: 'S', name: 'Floating lid', blurb: 'Only the cube’s lid stays: its glass top with the orange net and dots floats above the agent estate.', slab: edgeDots, stack: lid },
    { id: 'S12', grp: 'S', name: 'Orange ring', blurb: 'The control plane keeps the box as a bright orange outline with a faint tint; the other slabs get grey glass edges.', slab: ring },
    { id: 'S13', grp: 'S', name: 'Blueprint marks', blurb: 'Technical-drawing marks: a dimension line with ticks at each layer on the left, orange corner brackets on the agent estate, glass edges and edge dots.', slab: edgeDots, stack: blueprint },
    { id: 'S14', grp: 'S', name: 'Plane as the box', blurb: 'The control plane slab itself is drawn as the cube’s orange box (bright edges, dots, faint tint); the other slabs are glass.', slab: planeEdges },
    { id: 'S15', grp: 'S', name: 'Shell + box', blurb: 'S1’s faint shell around the stack with S3’s orange box on the control plane.', slab: slabBox, stack: function (k) { shell(k); } },
    { id: 'C1', grp: 'C', name: 'Packed stack', blurb: 'No box at all: the closed state is the real stack packed tight, with the agent estate’s orange outline on top. Opening just spreads it.', closed: C.C1, burn: 'cut' },
    { id: 'C2', grp: 'C', name: 'Slab case', blurb: 'The box is made of the stack’s own slab material: dark grey, fine grey grid, grey edges, orange outline around the lid.', closed: C.C2, burn: 'cut' },
    { id: 'C3', grp: 'C', name: 'Three slabs, seams', blurb: 'The slab case with seams where the layers meet; the control plane’s band uses the open stack’s plane colors.', closed: C.C3, burn: 'cut' },
    { id: 'C4', grp: 'C', name: 'Wire box', blurb: 'A see-through box drawn like the cubes inside the stack: thin grey wire edges, dashed hidden edges, grey grid on the lid.', closed: C.C4, burn: 'cut' },
    { id: 'C5', grp: 'C', name: 'Grey net', blurb: 'Cube 04’s shape and net, in the stack’s greys; orange only as the control plane’s edge line.', closed: C.C5, burn: 'cut' }
  ];
  var KEEP = ['off', 'S2', 'S3']; /* 2026-11-18 (user): picker trimmed to Current, S2 and S3; the other looks stay defined here but hidden */ var KEY = 'po-align-v2', cur = 'off'; try { cur = localStorage.getItem(KEY) || 'off'; } catch (e) {} if (KEEP.indexOf(cur) < 0) cur = 'off'; /* 2026-11-30 (user): back to Current, the grey slab */ /* 2026-11-20 (user): working on 3 · Box, so it is the default */
  function apply(id) { var v = V.filter(function (x) { return x.id === id; })[0] || V[0], on = document.documentElement.classList.contains('po-v2x'); cur = v.id;
    window.__poAlignV = v.id === 'off' ? null : v; window.__poSlabSkin = on && v.slab ? v.slab : null; window.__poStackSkin = on && v.stack ? v.stack : null; window.__poSkinErr = 0; paint(); }
  var bar;
  function paint() { if (!bar) return; [].forEach.call(bar.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.dataset.al === cur ? 'true' : 'false'); }); var v = V.filter(function (x) { return x.id === cur; })[0] || V[0]; bar.querySelector('.po-aligntog_note').textContent = v.name + ': ' + v.blurb; }
  function build() { if (bar) return; bar = document.createElement('div'); bar.className = 'po-aligntog'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Aligned variants');
    var b = function (x) { return '<button type="button" data-al="' + x.id + '" title="' + x.name + ': ' + x.blurb.replace(/"/g, '&quot;') + '">' + (x.id === 'off' ? 'Current' : x.id.slice(1) + ' \u00b7 ' + ({ S2: 'Net', S3: 'Box' }[x.id] || x.name)) + '</button>'; };
    bar.innerHTML = '<span>Stack</span>' + V.filter(function (x) { return KEEP.indexOf(x.id) > -1; }).map(b).join('') + '<div class="po-aligntog_note"></div>';
    var vb = document.querySelector('.po-verbar'); if (vb) vb.appendChild(bar); else document.body.appendChild(bar); /* 2026-11-20 (user): the stack look switch is tucked into the floating bar */
    bar.addEventListener('click', function (e) { var t = e.target.closest('button'); if (!t) return; apply(t.dataset.al); try { localStorage.setItem(KEY, cur); } catch (e2) {} var rp = document.querySelector('.po-stack_replay'); if (rp) rp.click(); });
    paint(); }
  (function wb(n) { if (document.querySelector('.po-verbar') || n > 60) { build(); apply(cur); } else setTimeout(function () { wb(n + 1); }, 100); })(0);
  new MutationObserver(function () { apply(cur); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  window.__poAlignVariants = V;
})();
;
/* proto L21351 */
window.__poCubeIters = [ /* 2026-11-17 Cube iterations: the user's iterations on the existing closed cube. Each: { id, name, blurb, look (stackCube params, null = today's defaults) or draw(api) } */
  { id: '01', name: 'Current closed cube', blurb: 'Today’s closed cube as tuned on 2026-11-16: dense lattice, dots, taller runtime band.', look: null },
  { id: '02', name: 'Exploded-stack match', drop: 32, blurb: 'Matched to the closed cube in the exploded-stack SVG: true isometric, see-through grey glass, an inset orange control-plane box, a dashed bowed lattice and layer names on the wall.', yaw: 45, draw: function (api) { window.__poSvgCube(api, { labels: true, bulge: 2.6 }); } },
  { id: '03', name: 'SVG match, straight net', drop: 32, blurb: 'Iteration 02 without the wall labels; the lattice is a straight dashed net that runs over the edges (no pillow bow), with dots at every crossing.', yaw: 45, draw: function (api) { window.__poSvgCube(api, { labels: false, bulge: 0, edgeDots: true }); } },
  { id: '04', name: 'Straight net, full layers', drop: 12, blurb: 'Iteration 03 at the same cube size; the layers inside are about twice as thick and fill the space under the lid.', yaw: 45, pl: { th: 23 }, packGap: 0.261, draw: function (api) { window.__poSvgCube(api, { labels: false, bulge: 0, edgeDots: true, th: 23, H: 97 }); } }
];
;
/* proto L21357 */
(function () { /* 2026-11-17 Closed looks tab: 24 looks for the closed cube from 8 agents (3 each, creativity 0–100%), drawn on the real stack. Static: no animation yet */
  var H = document.documentElement, on = false, ui = null, KEY = 'po-iters1', cur = null;
  function list() { return (window.__poCubeIters || []).slice(); }
  try { cur = localStorage.getItem(KEY); } catch (e) {} var qid = (location.search.match(/[?&]cl=([A-Za-z0-9]+)/) || [])[1]; if (qid) cur = qid;
  function center(n) { n = n || 0; var st = document.querySelector('.po-stack'), q = (window.__poSlabPoly || {}).plane; if (!on) return; if (!st || !q || !q.pts || !q.pts.length) { if (n < 40) setTimeout(function () { center(n + 1); }, 100); return; } var c0 = parseFloat(H.style.getPropertyValue('--po-looks-dx')) || 0, r = q.c.getBoundingClientRect(), cx = 0; q.pts.forEach(function (p) { cx += p[0]; }); cx = cx / q.pts.length + r.left - c0; var t = st.getBoundingClientRect(); H.style.setProperty('--po-looks-dx', Math.round(t.left + t.width / 2 - cx) + 'px'); }
  function pick(id) { var L = list(), o = L.filter(function (x) { return x.id === id; })[0] || L[0]; if (!o) { window.__poClosedLook = null; return; } cur = o.id; try { localStorage.setItem(KEY, cur); } catch (e) {} window.__poCLerr = 0; window.__poClosedLook = on && o.draw ? o.draw : null; window.__poCubeLook = on && o.look ? o.look : null; window.__poYaw = on && o.yaw != null ? o.yaw : null; window.__poCubeDrop = on && o.drop ? o.drop : 0; window.__poPL = on && o.pl ? Object.assign({}, window.__poPLdef || {}, o.pl) : null; window.__poPackGap = on && o.packGap ? o.packGap : null; if (ui) [].forEach.call(ui.querySelectorAll('[data-lk]'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.lk === cur)); }); }
  function build() { if (ui) return; var L = list(); ui = document.createElement('div'); ui.className = 'po-looks'; ui.setAttribute('aria-label', 'Cube iterations');
    ui.innerHTML = '<div class="po-looks_head">Cube iterations · ' + L.length + '</div><div class="po-looks_list">' + (L.length ? L.map(function (o) { return '<button type="button" data-lk="' + o.id + '" aria-pressed="false"><b>' + o.id + '</b><span>' + o.name + '</span><small>' + (o.blurb || '') + '</small></button>'; }).join('') : '<p class="po-looks_empty">Looks are on the way.</p>') + '</div>';
    document.body.appendChild(ui); ui.addEventListener('click', function (e) { var b = e.target.closest('[data-lk]'); if (b) pick(b.dataset.lk); }); }
  function hold() { window.__poBurnMode = null; window.__poWall = 1; window.__poCubeSnap = 1; window.__poBurnT0 = null; window.__poCubeHold = true; var S = window.__poStackLat; if (S && S.overview) S.overview(true, true); else if (on) setTimeout(hold, 150); }
  window.__poLooks = function (state) { var was = on; on = !!state; if (on) { var st = document.querySelector('.po-stack'); if (st) st.scrollIntoView({ block: 'start' }); build(); hold(); pick(cur); setTimeout(center, 400); } else if (was) { window.__poClosedLook = null; window.__poCubeLook = null; window.__poYaw = null; window.__poCubeDrop = 0; window.__poPL = null; window.__poPackGap = null; window.__poWall = 0; window.__poCubeHold = false; H.style.removeProperty('--po-looks-dx'); } };
  addEventListener('keydown', function (e) { if (!on || !/^Arrow(Up|Down)$/.test(e.key) || (e.target && /input|textarea|select/i.test(e.target.tagName))) return; e.preventDefault(); var L = list(), i = L.findIndex(function (x) { return x.id === cur; }); i = Math.max(0, Math.min(L.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))); if (L[i]) pick(L[i].id); });
  addEventListener('resize', function () { if (on) center(); });
  if (qid) { try { localStorage.setItem('po-ver3', 'iters'); } catch (e) {} }
  if (H.classList.contains('po-v2o')) window.__poLooks(true); })();
;
/* proto L21371 */
(function () { /* 2026-11-17: the stack headline's two lines become blocks so each can slide from centered to left-aligned during the intro */
  var tries = 0; (function go() { var t = document.querySelector('.po-stack_head-title .po-prop-only'); if (!t) { if (tries++ < 50) setTimeout(go, 100); return; } if (t.querySelector('.po-tl')) return;
    var acc = t.querySelector('.po-h-acc'), first = document.createElement('span'); first.className = 'po-tl'; while (t.firstChild && t.firstChild !== acc && t.firstChild.nodeName !== 'BR') first.appendChild(t.firstChild); t.insertBefore(first, t.firstChild); if (acc) acc.classList.add('po-tl'); })();
  function inset() { var H = document.documentElement, st = document.querySelector('.po-stack'), nm = document.querySelector('.po-ovw_row .po-nvd_name'), hd0 = document.querySelector('.po-stack_head'); var gd0 = document.querySelector('.po-stack_grid'); if (gd0 && H.classList.contains('po-v2k') && !H.classList.contains('po-hctitle') && !H.classList.contains('po-hcanim')) { var gh0 = gd0.getBoundingClientRect().height; if (gh0 > 100) H.style.setProperty('--po-grid-h', Math.ceil(gh0) + 'px'); } if (hd0 && H.classList.contains('po-v2k') && !H.classList.contains('po-hctitle')) { var pt = parseFloat(getComputedStyle(hd0).paddingTop); if (pt > 0 && pt < 200) H.style.setProperty('--po-head-pt0', pt + 'px'); } if (!st || !nm || !H.classList.contains('po-v2k') || !nm.offsetWidth) return; var v = Math.round(nm.getBoundingClientRect().left - st.getBoundingClientRect().left); if (v >= 0 && v < 200) H.style.setProperty('--po-head-pl', v + 'px'); } /* 2026-11-17 (user): the headline lines up with the Overview label below it */
  new MutationObserver(function () { setTimeout(inset, 60); setTimeout(inset, 400); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); addEventListener('resize', inset); setTimeout(inset, 800); setTimeout(inset, 2000); })();
;
/* proto L21435 */
(function () { /* 2026-11-23 (user): "Enabling these solutions" section under the stack, New – Extracted only. Layouts: split (50/50 with the real Solutions hero animations), grid, explore. Switch in the floating bar */
  var SOL = [
    { slug: 'shadow-agents', hero: 'hero-shadow', name: 'Shadow Agent Control', body: 'Every shadow agent across endpoints, SaaS and cloud is found and tied to an owner, with policy enforced in the path.' },
    { slug: 'agent-estate', hero: 'hero-estate', name: 'Agent Estate Control', body: 'One policy and one view across every agent, cloud and control in use, deployed in the customer VPC.' },
    { slug: 'agent-drift', hero: 'hero-drift', name: 'Agent Drift Control', body: 'Each agent stays in line with its intended purpose. Drift is caught before it executes.' },
    { slug: 'endpoint-security', hero: 'hero-endpoints', name: 'Endpoint Security', body: 'Coding agents and browser AI are governed on every employee device. Each prompt, tool call and upload is checked on-device.' },
    { slug: 'risk-and-compliance', hero: 'hero-risk', name: 'Risk & Compliance', body: 'A live, explainable risk score for every agent, with audit-ready evidence generated straight from the runtime.' },
    { slug: 'agent-cost', hero: 'hero-cost', name: 'Agent Cost Control', body: 'Every token is tracked by team and agent, each task goes to the best-value model, and runaway spend is capped.' }
  ];
  var CLEAR = true; try { CLEAR = localStorage.getItem('po-solx-bg') !== 'panel'; } catch (e) {} function heroSrc(h) { return (window.__poSolFrameUrl || (window.__poSolFrameUrl = URL.createObjectURL(new Blob(["<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Solution hero</title>\n<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@300..800&family=IBM+Plex+Mono:wght@400;500;600&display=swap\">\n<style>\n:root { --_color---neutral--900: #0C0D0C; color-scheme: dark; }\nhtml, body { margin: 0; height: 100%; background: #0C0D0C; overflow: hidden; font-family: \"Host Grotesk\", Arial, sans-serif; }\n.sa-hero { position: absolute; inset: 0; overflow: hidden; background: #0C0D0C; }\n</style></head><body>\n<div data-embed=\"shadow-hero\" class=\"sa-hero\"></div>\n<script>window.__SOLBASE=\"https://cdn.jsdelivr.net/gh/cwg8891/alterion-aquila-web@platform-v1/platform/sol/\";<\/script>\n<script>\n/* 2026-11-23: one Solutions hero engine per frame (each engine mounts into [data-embed=\"shadow-hero\"]); the file comes from the hash, e.g. #hero-drift */\n(function () { var h = (location.hash || '#hero-shadow').slice(1), clear = /_clear$/.test(h), f = h.replace(/_clear$/, '').replace(/[^a-z-]/g, ''); if (clear) { var st = document.createElement('style'); st.textContent = 'html,body,.sa-hero{background:transparent!important}'; document.head.appendChild(st);\n    var W = innerWidth, H = innerHeight, sweep = function () { [].forEach.call(document.querySelectorAll('.sa-hero *'), function (e) { if (e.tagName === 'CANVAS') return; var r = e.getBoundingClientRect(); if (r.width >= W * 0.9 && r.height >= H * 0.9 && getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)') e.style.setProperty('background', 'transparent', 'important'); }); }; [300, 900, 2000, 4000].forEach(function (t) { setTimeout(sweep, t); }); addEventListener('resize', function () { W = innerWidth; H = innerHeight; sweep(); }); } /* full-frame backdrops inside the engines (e.g. the Shadow hero's fill) go clear too */ /* 2026-11-23 (user): _clear = no panel black behind the animation, so the page black shows through */ if (clear) { var cs = document.createElement('style'); cs.textContent = ':root{color-scheme:normal!important}'; document.head.appendChild(cs); } /* 2026-11-24 (user): every _clear frame fully see-through (was Shadow only). A dark color-scheme inside a frame whose page is not dark makes the browser paint an opaque graphite backdrop behind the frame */ var s = document.createElement('script'); s.src = window.__SOLBASE + f + '.min.js'; /* 2026-11-30 (user): engines patched to draw no stars; query busts the cached copies */ document.body.appendChild(s); })();\n<\/script>\n</body></html>\n"], { type: 'text/html' })))) + '#' + h + (CLEAR ? '_clear' : ''); /* platform-v1: the frame page is built here; engines load from jsDelivr */ } /* 2026-11-23 (user): animations without their own black panel, so the page black shows through */
  var ARW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>';
  function esc(t) { return t.replace(/&/g, '&amp;'); }
  function link(s) { return '<div class="po-solx_link po-solx_btn"><div data-component="Button" data-wf--button--button-style="secondary" class="button w-variant-052759b4-b398-e98d-c28c-099b380d4426"><div class="button_bg w-variant-052759b4-b398-e98d-c28c-099b380d4426"></div><div aria-hidden="true" class="btn-text">Learn more</div><a href="/solutions/' + s.slug + '" class="u-link-cover w-inline-block"><div class="u-sr-only">Learn more about ' + s.name + '</div></a></div></div>'; }
  function num(i) { return '<span class="po-solx_num">' + (i < 9 ? '0' : '') + (i + 1) + '</span>'; }
  var split = SOL.map(function (s, i) { return '<div class="po-solx_row"><div class="po-solx_copy">' + num(i) + '<h3 class="po-solx_name">' + esc(s.name) + '</h3><p class="po-solx_body">' + s.body + '</p>' + link(s) + '</div><div class="po-solx_media"><iframe data-src="' + heroSrc(s.hero) + '" title="' + esc(s.name) + ' animation" loading="lazy"></iframe></div></div>'; }).join('');
  var grid = SOL.map(function (s, i) { return '<div class="po-solx_cell">' + num(i) + '<h3 class="po-solx_name">' + esc(s.name) + '</h3><p class="po-solx_body">' + s.body + '</p>' + link(s) + '</div>'; }).join('');
  var list = SOL.map(function (s, i) { return '<div class="po-solx_item' + (i ? '' : ' is-on') + '" role="button" tabindex="0" data-i="' + i + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + num(i) + '<h3 class="po-solx_name">' + esc(s.name) + '</h3><p class="po-solx_body">' + s.body + '</p>' + link(s) + '</div>'; }).join('');
  var sec = document.createElement('section'); sec.className = 'main-section po-solx' + (CLEAR ? ' is-clear' : ''); sec.id = 'solutions';
  sec.innerHTML = '<div class="po-solx_in"><div class="po-solx_head"><div data-component="Eyebrow" data-wf--eyebrow--eyebrow-color="red" class="eyebrow-component table-1"><div class="eyebrow is-primary">Solutions</div></div><h2 class="po-solx_title">Enabling these <span>solutions.</span></h2><p class="po-solx_lede">The same control plane runs every Alterion solution, each built for one problem enterprises face with agents.</p></div>'
    + '<div class="po-solx_view is-split">' + split + '</div><div class="po-solx_view is-grid"><div class="po-solx_grid">' + grid + '</div></div><div class="po-solx_view is-explore"><div class="po-solx_ex"><div class="po-solx_list">' + list + '</div><div class="po-solx_stage"><iframe data-src="' + heroSrc(SOL[0].hero) + '" title="Solution animation"></iframe></div></div></div></div>';
  var KEY = 'po-solx-v2', V = 'explore'; try { V = localStorage.getItem(KEY) || 'explore'; } catch (e) {} /* 2026-11-23 (user): Explore is the pick */
  function load(ifr) { if (ifr.dataset.src && ifr.getAttribute('src') !== ifr.dataset.src) ifr.setAttribute('src', ifr.dataset.src); }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { load(en.target); io.unobserve(en.target); } }); }, { rootMargin: '300px 0px' }) : null; /* animations start only when they come near the screen */
  function arm() { [].forEach.call(sec.querySelectorAll('.po-solx_view'), function (v) { var on = v.classList.contains('is-' + V); [].forEach.call(v.querySelectorAll('iframe'), function (f) { if (!on) return; if (io) io.observe(f); else load(f); }); }); }
  function setV(v) { V = v; sec.setAttribute('data-v', v); try { localStorage.setItem(KEY, v); } catch (e) {} arm(); paint(); }
  sec.addEventListener('click', function (e) { var it = e.target.closest('.po-solx_item'); if (!it || e.target.closest('a')) return; pick(it); });
  sec.addEventListener('keydown', function (e) { var it = e.target.closest('.po-solx_item'); if (it && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(it); } });
  function pick(it) { [].forEach.call(sec.querySelectorAll('.po-solx_item'), function (x) { var on = x === it; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); }); var f = sec.querySelector('.po-solx_stage iframe'), s = SOL[+it.dataset.i]; f.dataset.src = heroSrc(s.hero); f.setAttribute('src', 'about:blank'); setTimeout(function () { f.setAttribute('src', f.dataset.src); }, 30); f.title = s.name + ' animation'; }
  var bar;
  function paint() { if (!bar) return; [].forEach.call(bar.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.sv ? b.dataset.sv === V : (b.dataset.bg === 'page') === CLEAR)); }); }
  (function place(n) { var st = document.querySelector('.po-stack'), s0 = st && st.closest('section'), vb = document.querySelector('.po-verbar'); if (!s0 || !vb) { if (n < 100) setTimeout(function () { place(n + 1); }, 100); return; }
    s0.insertAdjacentElement('afterend', sec); setV(V); setInterval(function () { var s1 = document.querySelector('.po-stack'); s1 = s1 && s1.closest('section'); if (s1 && s1.nextElementSibling !== sec) s1.insertAdjacentElement('afterend', sec); }, 500); /* the page reorders its sections after load; keep this one right under the stack */
    bar = document.createElement('div'); bar.className = 'po-aligntog po-solxtog'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Solutions layout'); bar.innerHTML = '<span>Solutions</span><button type="button" data-sv="split" title="50/50 rows with each solution’s hero animation">50/50</button><button type="button" data-sv="grid" title="A ruled 3 by 2 grid, no animation">Grid</button><button type="button" data-sv="explore" title="A list on the left, one live animation on the right">Explore</button><span>Anim bg</span><button type="button" data-bg="page" title="No panel behind the animations; the page black shows through">Page</button><button type="button" data-bg="panel" title="The animations keep their own dark panel, as on the Solutions pages">Panel</button>'; vb.appendChild(bar); paint();
    bar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.sv) setV(b.dataset.sv); else if (b.dataset.bg) { CLEAR = b.dataset.bg === 'page'; try { localStorage.setItem('po-solx-bg', CLEAR ? 'page' : 'panel'); } catch (e2) {} sec.classList.toggle('is-clear', CLEAR); [].forEach.call(sec.querySelectorAll('iframe'), function (f) { f.dataset.src = f.dataset.src.replace(/_clear$/, '') + (CLEAR ? '_clear' : ''); if (f.getAttribute('src')) { f.setAttribute('src', 'about:blank'); (function (fr) { setTimeout(function () { fr.setAttribute('src', fr.dataset.src); }, 30); })(f); } }); paint(); } }); })(0); /* only the hash changes, so blank first to make the frame reload */
})();
;
/* proto L21482 */
(function () { /* 2026-11-24 (user): "text content is not showing again". On New - Extracted the left column lives inside the Overview row, which shows only while that row is the current stack step; a step change (scroll or key) could close it and leave just the grey "Overview" label. Keep it open on Extracted */
  var H = document.documentElement;
  function keep() { if (!H.classList.contains('po-v2x')) return; var r = document.querySelector('.po-nvd_row.po-ovw_row[data-nvd="overview"]'); if (!r || r.classList.contains('is-on')) return; r.classList.add('is-on'); var h = r.querySelector('.po-nvd_head'); if (h) h.setAttribute('aria-expanded', 'true'); }
  var mo = new MutationObserver(keep), tries = 0;
  (function arm() { var r = document.querySelector('.po-nvd_row.po-ovw_row[data-nvd="overview"]'); if (!r) { if (tries++ < 200) setTimeout(arm, 100); return; } mo.observe(r, { attributes: true, attributeFilter: ['class'] }); keep(); })();
  new MutationObserver(keep).observe(H, { attributes: true, attributeFilter: ['class'] });
})();
;
/* proto L21509 */
(function () { /* 2026-11-24 (user): product preview content + the product names inside the agent tiles open that preview instead of the product page */
  var H = document.documentElement;
  var PV = {
    draco: { how: 'On the control plane, Draco runs the Gateway, which takes in every agent action, the Policy Engine, which checks it against the enterprise\u2019s rules, and Governance, which enforces the verdict.', name: 'Draco', tag: 'Control AI workloads and agents whenever they act.', role: 'Runtime control plane', text: 'Draco is the runtime control plane. It finds every agent, ties each one to an owner and blocks off-policy actions in under 100 milliseconds.', pts: ['Every agent discovered', 'Verdicts in under 100 ms', 'No code changes or SDKs', 'Zero data egress'] },
    helix: { how: 'On the control plane, Helix runs the Threat Engine, where its models scan each action for risky behavior.', name: 'Helix', tag: 'Intelligence that lives where enterprise data lives.', role: 'Intelligence layer', text: 'Helix is the intelligence layer. Small language models judge each agent’s intent and risk on every request, inside the environment.', pts: ['Runs inside the environment', 'Intent and risk on every request', 'Catches malicious behavior static rules miss', 'Reasons on compliance'] },
    aquila: { how: 'On the control plane, Aquila uses the Gateway to take in each action from the device and the Policy Engine to check it against the policy Draco sets.', name: 'Aquila', tag: 'AI risk begins on the device. Aquila watches every move.', role: 'Endpoint enforcement', text: 'Aquila enforces policy on employee devices. It checks each agent action before it happens, including coding agents and browser AI.', pts: ['Checks before data leaves the device', 'Coding agents and browser AI', 'Above encryption, no TLS termination', 'Policy set in Draco'] }
  };
  window.__poPV = function (id) { var p = PV[id]; if (!p) return ''; var mk = document.querySelector('[data-product-mark="' + id + '"] svg'); return '<div class="po-pv"><div class="po-pv_hd"><p class="po-pv_role">' + p.role + '</p><p class="po-pv_name">' + (mk ? '<span class="po-pv_mark">' + mk.outerHTML + '</span>' : '') + p.name + '</p><p class="po-pv_tag">' + p.tag + '</p></div><p class="po-pv_text">' + p.text + '</p>' + (p.how ? '<p class="po-pv_text is-how">' + p.how + '</p>' : '') + '<div class="po-pv_btn"><div data-component="Button" data-wf--button--button-style="secondary" class="button w-variant-052759b4-b398-e98d-c28c-099b380d4426"><div class="button_bg w-variant-052759b4-b398-e98d-c28c-099b380d4426"></div><div aria-hidden="true" class="btn-text">View product</div><a href="/platform/' + id + '" class="u-link-cover w-inline-block"><div class="u-sr-only">View ' + p.name + '</div></a></div></div><ul class="po-pv_pts">' + p.pts.map(function (t, i) { return '<li data-n="0' + (i + 1) + '">' + t + '</li>'; }).join('') + '</ul></div>'; };
  var V = 'd'; try { V = localStorage.getItem('po-pv') || 'd'; } catch (e) {} H.setAttribute('data-pv', V); /* 2026-11-24 (user): Tags is the pick for now */
  /* product names inside an open agent tile: open the product preview, not the page (capture on window, ahead of the hub's link router) */
  window.addEventListener('click', function (e) { if (!H.classList.contains('po-v2x')) return; var a = e.target.closest && e.target.closest('.po-hx a.po-agprod'); if (!a) return; var m = (a.dataset.siteRoute && a.dataset.siteRoute !== 'ext') ? a.dataset.siteRoute : ((a.getAttribute('href') || '').match(/(draco|helix|aquila)/) || [])[1]; var b = m && document.querySelector('.po-hx [data-hx-prod="' + m + '"]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); if (b.getAttribute('aria-pressed') !== 'true') b.click(); }, true);
  var bar; function paint() { if (bar) [].forEach.call(bar.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.pv === V)); }); }
  (function place(n) { var vb = document.querySelector('.po-verbar'); if (!vb) { if (n < 100) setTimeout(function () { place(n + 1); }, 100); return; }
    bar = document.createElement('div'); bar.className = 'po-aligntog po-pvtog'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Product preview'); bar.innerHTML = '<span>Product</span><button type="button" data-pv="a" title="Points in one row, split by dots">Dots</button><button type="button" data-pv="b" title="Stacked points with hairlines">List</button><button type="button" data-pv="c" title="Role kicker and a ruled 2 by 2 grid">Grid</button><button type="button" data-pv="d" title="Points as outlined tags, like the product strip">Tags</button><button type="button" data-pv="e" title="Numbered rows 01 to 04 with hairlines">Numbered</button><button type="button" data-pv="f" title="Everything in one ruled card: header strip, copy, points footer">Card</button>'; vb.appendChild(bar); paint();
    bar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; V = b.dataset.pv; try { localStorage.setItem('po-pv', V); } catch (e2) {} H.setAttribute('data-pv', V); paint(); }); })(0);
})();
;
/* proto L21567 */
(function () {
  var AGH = {
    shadow: ['Shadow agents', 'Every unapproved agent, found and contained.'],
    containers: ['Containerized agents', 'Agents the enterprise builds, governed at runtime.'],
    serverless: ['Serverless agents', 'Short-lived agents, logged from their first run.'],
    saas: ['SaaS and third-party agents', 'Agents inside vendor tools, each tied to an owner.'],
    endpoints: ['Endpoint agents', 'Agent actions checked on every employee device.']
  };
  window.__poAgHead = function (id) { var a = AGH[id]; if (!a) return ''; return '<div class="po-pv_hd"><p class="po-pv_role">Agent type</p><p class="po-pv_name"><span class="po-pv_mark is-agent"><canvas data-agent-kind="' + id + '" role="img" aria-label="' + a[0] + '"></canvas></span>' + a[0] + '</p><p class="po-pv_tag">' + a[1] + '</p></div>'; };
})();
;
/* proto L21583 */
(function () { /* 2026-11-30 (user): clicking an agent on the cube opens that agent's info in the left column (same as its link) */
  var H = document.documentElement, busy = false;
  (function hook(n) { var op = window.__poPickAgent; if (!op || !document.querySelector('.po-hx')) { if (n < 200) setTimeout(function () { hook(n + 1); }, 100); return; }
    window.__poPickAgent = function (id, fromArt) { if (busy || !fromArt || !H.classList.contains('po-v2x')) return op(id, fromArt);
      busy = true; try { var open = document.querySelector('.po-hx [data-hx-agent][aria-pressed="true"]');
        if (id) { var b = document.querySelector('.po-hx [data-hx-agent="' + id + '"]'); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); else if (!b) op(id, fromArt); }
        else if (open) open.click(); else op(id, fromArt); } finally { busy = false; } };
  })(0);
})();
;
/* proto L21595 */
(function () { /* 2026-11-30 (user): control plane block tags on New - Extracted, placed in clear space near each block. They show only for the parts an agent calls out while that agent is selected (user); "Block tags: All" in the floating bar still shows all five for review */
  window.__poTagPosX = { 'Gateway': { t: [-44, 17.99], e: [-16.12, 3.6] }, 'Governance': { t: [46.18, 21.99], e: [11.91, 0] }, 'Threat Engine (SLMs)': { t: [-42.91, 53.32], e: [-9.11, 21.64] }, 'Policy Engine': { t: [26.99, 69.76], e: [-9.95, 22.77] }, 'Eval Engine': { t: [47.71, 4.81], e: [2.71, -1.87] } }; /* 2026-11-30: placed by the user in Figma (Desktop/control-plane-tags 1.svg), converted to engine offsets */
  var ALL = ['gateway', 'governance', 'threat', 'policy', 'eval'];
  var LIT = { shadow: ['gateway', 'threat', 'policy', 'governance'], containers: ['gateway', 'threat', 'policy', 'governance', 'eval'], serverless: ['gateway', 'threat', 'policy', 'governance'], saas: ['gateway', 'threat', 'policy', 'governance'], endpoints: ['gateway', 'threat', 'policy'] }; /* the parts each agent's description names */
  var V = 'auto', AGT = null; try { V = localStorage.getItem('po-blocktags2') || 'auto'; } catch (e) {}
  function apply() { if (document.documentElement.classList.contains('po-mob')) return; window.__poTagShow = V === 'all' ? ALL.slice() : (AGT && LIT[AGT] ? LIT[AGT].slice() : null); }
  apply(); var bar;
  (function hook(n) { var op = window.__poPickAgent; if (!op) { if (n < 200) setTimeout(function () { hook(n + 1); }, 100); return; } window.__poPickAgent = function (id, fromArt) { AGT = id && LIT[id] ? id : null; apply(); return op(id, fromArt); }; })(0);
  function paint() { if (bar) [].forEach.call(bar.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.bt === V)); }); }
  (function place(n) { var vb = document.querySelector('.po-verbar'); if (!vb) { if (n < 100) setTimeout(function () { place(n + 1); }, 100); return; }
    bar = document.createElement('div'); bar.className = 'po-aligntog po-bttog'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Block tags'); bar.innerHTML = '<span>Block tags</span><button type="button" data-bt="auto" title="Only the parts the selected agent calls out">With agent</button><button type="button" data-bt="all" title="All five, for review">All</button>'; vb.appendChild(bar); paint();
    bar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; V = b.dataset.bt; try { localStorage.setItem('po-blocktags2', V); } catch (e2) {} apply(); paint(); }); })(0);
})();
;
/* proto L21609 */
(function () { /* 2026-11-30 (user): phone layout of this page (option E, hi-fi). The stacks are this page's own StackExplorerLattice engine, mounted with the desktop options; nothing redrawn. On at <= 600px wide, or #mobile */
  var H = document.documentElement;
  var want = false; try { want = matchMedia('(max-width: 600px)').matches || /mobile/.test(location.hash); } catch (e) {}
  if (!want) return;
  H.classList.add('po-mob');
  var st = document.createElement('style'); st.textContent = "html.po-mob .po-mob {\n  color-scheme: dark;\n  --bg: #050505; --panel: #0a0a0a; --line: #292d29; --line2: #3a3d3a; --stem: #6e6b66;\n  --fg: #fff4eb; --mute: #aaaeb0; --accent: #d24a2f;\n  --sans: 'Host Grotesk', Arial, sans-serif; --mono: 'IBM Plex Mono', ui-monospace, Menlo, monospace;\n}\nhtml.po-mob .po-mob * { box-sizing: border-box; }\nhtml.po-mob .po-mob { margin: 0; background: var(--bg); color: var(--fg); font-family: var(--sans); -webkit-font-smoothing: antialiased; -webkit-tap-highlight-color: transparent; }\nhtml.po-mob .po-mob .app { max-width: 430px; margin: 0 auto; min-height: 100vh; border-inline: 1px solid var(--line); padding-bottom: env(safe-area-inset-bottom, 0px); }\n@media (max-width: 460px) {html.po-mob .po-mob .app { border-inline: 0; }\n}\nhtml.po-mob .po-mob .nav { position: sticky; top: 0; z-index: 5; display: flex; align-items: center; justify-content: space-between; height: 56px; padding: env(safe-area-inset-top, 0px) 20px 0; background: rgba(5, 5, 5, .92); border-bottom: 1px solid var(--line); backdrop-filter: blur(8px); }\nhtml.po-mob .po-mob .brand { display: flex; align-items: center; gap: 8px; font-family: var(--mono); font-size: 13px; letter-spacing: .14em; }\nhtml.po-mob .po-mob .brand i { width: 14px; height: 14px; display: inline-block; border: 1.5px solid var(--accent); transform: rotate(45deg) scale(.8); }\nhtml.po-mob .po-mob .burger { width: 22px; height: 12px; border-top: 1.5px solid var(--fg); border-bottom: 1.5px solid var(--fg); position: relative; }\nhtml.po-mob .po-mob .burger::after { content: \"\"; position: absolute; left: 0; right: 0; top: 4px; border-top: 1.5px solid var(--fg); }\nhtml.po-mob .po-mob .sec { padding: 72px 20px; border-bottom: 1px solid var(--line); }\nhtml.po-mob .po-mob .sec.hero { padding-top: 72px; }\nhtml.po-mob .po-mob h1, html.po-mob .po-mob h2, html.po-mob .po-mob h3 { margin: 0; font-weight: 300; text-wrap: balance; }\nhtml.po-mob .po-mob h1 { font-size: 32px; line-height: 1.2; letter-spacing: -0.3px; }\nhtml.po-mob .po-mob h1 span, html.po-mob .po-mob .acc { color: var(--accent); }\nhtml.po-mob .po-mob .eyebrow { margin: 32px 0 10px; font-size: 20px; font-weight: 300; color: var(--accent); }\nhtml.po-mob .po-mob h2 { font-size: 24px; line-height: 1.3; }\nhtml.po-mob .po-mob p { margin: 12px 0 0; font-size: 16px; line-height: 1.55; font-weight: 300; color: var(--fg); }\nhtml.po-mob .po-mob .art { margin: 24px -20px 8px; }\nhtml.po-mob .po-mob .art svg { display: block; width: 100%; height: auto; overflow: visible; }\nhtml.po-mob .po-mob .links { display: flex; flex-wrap: wrap; gap: 14px 22px; margin-top: 8px; }\nhtml.po-mob .po-mob .lk { all: unset; box-sizing: border-box; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 300; color: var(--mute); padding: 6px 0; }\nhtml.po-mob .po-mob .lk img { width: 22px; height: 22px; }\nhtml.po-mob .po-mob .lk svg { width: 10px; height: 10px; color: var(--accent); transition: transform .25s; }\nhtml.po-mob .po-mob .lk[aria-pressed=\"true\"] { color: var(--fg); }\nhtml.po-mob .po-mob .lk[aria-pressed=\"true\"] svg { transform: rotate(90deg); }\nhtml.po-mob .po-mob .lk:focus-visible, html.po-mob .po-mob .btn:focus-visible { outline: 1px solid var(--accent); outline-offset: 3px; }\nhtml.po-mob .po-mob .detail { margin: 8px 0 24px; padding: 4px 0 4px 18px; border-left: 1px solid var(--accent); animation: pomrise .35s cubic-bezier(.2, .7, .2, 1); }\nhtml.po-mob .po-mob .detail.under { margin: 24px 0 0; }\n@keyframes pomrise{ from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }\n@media (prefers-reduced-motion: reduce) {html.po-mob .po-mob .detail { animation: none; }\n}\nhtml.po-mob .po-mob .role { margin: 0; font-family: var(--mono); font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--accent); }\nhtml.po-mob .po-mob .name { display: flex; align-items: center; gap: 10px; margin: 10px 0 0; font-size: 24px; font-weight: 300; }\nhtml.po-mob .po-mob .name img, html.po-mob .po-mob .name svg { width: 28px; height: 28px; flex: none; }\nhtml.po-mob .po-mob .tag { margin: 8px 0 0; font-size: 18px; line-height: 1.4; font-weight: 300; }\nhtml.po-mob .po-mob .detail p { margin-top: 14px; }\nhtml.po-mob .po-mob .pl { font-family: var(--mono); font-size: 13px; font-weight: 500; letter-spacing: .08em; color: var(--accent); white-space: nowrap; }\nhtml.po-mob .po-mob .pl img { width: 16px; height: 16px; vertical-align: -3px; margin-right: 6px; }\nhtml.po-mob .po-mob .sols { display: flex; flex-direction: column; gap: 10px; margin-top: 18px; }\nhtml.po-mob .po-mob .sols a { display: inline-flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 300; color: var(--mute); text-decoration: none; }\nhtml.po-mob .po-mob .sols a svg { width: 12px; height: 12px; color: var(--accent); }\nhtml.po-mob .po-mob .btn { all: unset; box-sizing: border-box; text-decoration: none; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; height: 46px; padding: 0 22px; margin-top: 20px; border: 1px solid var(--line2); font-size: 16px; font-weight: 300; color: var(--fg); }\nhtml.po-mob .po-mob .next { padding: 28px 20px 48px; color: var(--mute); font-size: 16px; font-weight: 300; }\nhtml.po-mob .po-mob .next span { font-family: var(--mono); font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--accent); display: block; margin-bottom: 8px; }\nhtml.po-mob .po-mob .hit { fill: transparent; cursor: pointer; }\nhtml.po-mob .po-mob .sec.hero h1 { font-size: 34px; }\nhtml.po-mob .po-mob .eb { margin: 0 0 12px; font-family: var(--mono); font-size: 13px; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: var(--accent); }\nhtml.po-mob .po-mob .h2b { font-size: 32px; line-height: 1.2; letter-spacing: -0.3px; }\nhtml.po-mob .po-mob .lede { font-size: 17px; }\nhtml.po-mob .po-mob .btns { display: flex; flex-direction: column; gap: 10px; margin-top: 28px; }\nhtml.po-mob .po-mob .btn.primary { background: var(--accent); border-color: var(--accent); color: #fff; }\nhtml.po-mob .po-mob .btn.full { display: flex; width: 100%; }\nhtml.po-mob .po-mob .cards { margin: 32px -20px 0; border-top: 1px solid var(--line); }\nhtml.po-mob .po-mob .card { padding: 28px 20px; border-bottom: 1px solid var(--line); }\nhtml.po-mob .po-mob .card:last-child { border-bottom: 0; }\nhtml.po-mob .po-mob .card h3 { margin: 6px 0 0; font-size: 22px; line-height: 1.3; font-weight: 300; }\nhtml.po-mob .po-mob .card p { margin-top: 10px; }\nhtml.po-mob .po-mob .card .ic { display: block; width: 30px; height: 30px; margin-bottom: 18px; }\nhtml.po-mob .po-mob .solist { margin: 32px -20px 0; border-top: 1px solid var(--line); }\nhtml.po-mob .po-mob .solrow { display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 16px; padding: 28px 20px; border-bottom: 1px solid var(--line); text-decoration: none; color: var(--fg); }\nhtml.po-mob .po-mob .solrow:last-child { border-bottom: 0; }\nhtml.po-mob .po-mob .solrow h3 { margin: 0; font-size: 20px; line-height: 1.3; font-weight: 300; max-width: 15em; }\nhtml.po-mob .po-mob .solrow span.sub { display: block; margin-top: 18px; font-size: 15px; font-weight: 300; color: var(--mute); }\nhtml.po-mob .po-mob .solrow svg { width: 12px; height: 12px; color: var(--fg); margin-bottom: 4px; }\nhtml.po-mob .po-mob .solrow:active { background: #111211; }\nhtml.po-mob .po-mob .ptag { display: inline-block; padding: 6px 12px; border: 1px solid var(--accent); font-family: var(--mono); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--accent); }\nhtml.po-mob .po-mob .pname { display: flex; align-items: center; gap: 10px; margin: 20px 0 0; font-size: 26px; font-weight: 300; }\nhtml.po-mob .po-mob .pname img { width: 30px; height: 30px; }\nhtml.po-mob .po-mob .facts { margin: 32px 0 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }\nhtml.po-mob .po-mob .facts li { padding: 18px 0; border-bottom: 1px solid var(--line); }\nhtml.po-mob .po-mob .facts b { display: block; font-size: 18px; font-weight: 400; }\nhtml.po-mob .po-mob .facts span { display: block; margin-top: 4px; font-size: 16px; font-weight: 300; }\nhtml.po-mob .po-mob .ints { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }\nhtml.po-mob .po-mob .ints span { padding: 6px 12px; border: 1px solid var(--line2); font-family: var(--mono); font-size: 12px; letter-spacing: .08em; color: var(--fg); }\nhtml.po-mob .po-mob .cta { padding: 64px 20px; border-bottom: 1px solid var(--line); }\nhtml.po-mob .po-mob .foot { padding: 40px 20px 56px; }\nhtml.po-mob .po-mob .foot .brand { margin-bottom: 28px; }\nhtml.po-mob .po-mob .fcols { display: grid; grid-template-columns: 1fr 1fr; gap: 28px 16px; }\nhtml.po-mob .po-mob .fcols h4 { margin: 0 0 12px; font-family: var(--mono); font-size: 12px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; color: var(--mute); }\nhtml.po-mob .po-mob .fcols a { display: block; padding: 5px 0; font-size: 15px; font-weight: 300; color: var(--fg); text-decoration: none; }\nhtml.po-mob .po-mob .legal { margin-top: 36px; font-size: 13px; color: var(--mute); }\n\nhtml.po-mob body { background: #050505 !important; overflow-x: hidden; }\nhtml.po-mob [data-handoff-name=\"Agentic stack\"] > :not(.po-mob), html.po-mob .po-solx > :not(.po-mob) { display: none !important; } /* platform-v1: only the stack and Solutions switch to the phone build; every other section stays native */ html.po-mob [data-handoff-name=\"Agentic stack\"], html.po-mob .po-solx { padding-left: 0 !important; padding-right: 0 !important; } /* dividers run full width, as in the phone prototype */ html.po-mob .po-mob p:not(.eb):not(.role) { color: #fff; } /* body text pure white (site rule) */\nhtml.po-mob .po-mob { display: block; font-family: 'Host Grotesk', 'Host Grotesk Variable', Arial, sans-serif; background: #050505; color: #fff4eb; }\nhtml.po-mob .po-mob .mart { position: relative; overflow: hidden; height: 320px; margin: 28px -20px 8px; transition: height .45s cubic-bezier(.2,.7,.2,1); }\nhtml.po-mob .po-mob .mstage { position: absolute; left: 0; right: 0; top: 0; height: 760px; transition: transform .45s cubic-bezier(.2,.7,.2,1); }\nhtml.po-mob .po-mob .mstage canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }\nhtml.po-mob .po-mob .ovgrid { display: grid; grid-template-columns: 1fr; gap: 8px; }\nhtml.po-mob .po-mob .ovgrid .mart { margin: 0 -20px; }\nhtml.po-mob .po-mob .key { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px 12px; margin-top: 8px; }\nhtml.po-mob .po-mob .key h4 { margin: 0 0 8px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; color: #d24a2f; }\nhtml.po-mob .po-mob .key ol { margin: 0; padding: 0; list-style: none; counter-reset: k; }\nhtml.po-mob .po-mob .key li { counter-increment: k; display: flex; gap: 6px; font-size: 13px; line-height: 1.35; font-weight: 300; padding: 3px 0; }\nhtml.po-mob .po-mob .key li::before { content: counter(k); flex: none; width: 16px; height: 16px; border: 1px solid #3a3d3a; font-family: 'IBM Plex Mono', monospace; font-size: 10px; line-height: 14px; text-align: center; color: #fff4eb; }\nhtml.po-mob .po-mob .sec.ov2 { padding-top: 40px; }\n"; document.head.appendChild(st); var st2 = document.createElement('style'); st2.textContent = 'html.po-mob .po-mob .cards, html.po-mob .po-mob .solist { margin-top: 72px; } html.po-mob .po-mob .mreset { display: none !important; } /* 2026-11-30 (user): no reset buttons on the phone layout */ html.po-mob .po-mob .app { border-inline: 0 !important; } /* 2026-11-30 (user): no side border lines; the live site has none */ html.po-mob .po-mob .magi { position: relative; width: 32px; height: 32px; flex: none; } html.po-mob .po-mob .magi canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; } html.po-mob .po-mob .facts { margin: 0 -20px; } html.po-mob .po-mob .facts li { padding: 24px 20px; } html.po-mob .po-mob .facts li:last-child { border-bottom: 0; } html.po-mob .po-mob .sec:has(> .facts:last-child) { padding-bottom: 0; } /* 2026-11-30 (user): fact dividers run full width, like the tiles */ html.po-mob .po-mob .ovgrid { display: none !important; } html.po-mob .po-mob .sec.ov2 .eyebrow { margin-top: 0; } html.po-mob .po-mob #artO .mstage { right: auto; width: 60%; } html.po-mob .po-mob .okeys { position: absolute; inset: 0; pointer-events: none; } html.po-mob .po-mob .okey { position: absolute; left: 60%; right: 16px; } html.po-mob .po-mob .okey h4 { margin: 0 0 6px; font-family: \"Host Grotesk\", \"Host Grotesk Variable\", Arial, sans-serif; font-size: 16px; font-weight: 400; letter-spacing: 0; text-transform: none; color: #fff4eb; } html.po-mob .po-mob .okey ol { margin: 0; padding: 0; list-style: none; counter-reset: k; } html.po-mob .po-mob .okey li { counter-increment: k; display: flex; gap: 6px; font-size: 13px; line-height: 1.3; font-weight: 300; padding: 2px 0; color: #fff4eb; } html.po-mob .po-mob .okey li::before { content: counter(k); flex: none; width: 15px; height: 15px; border: 1px solid #3a3d3a; font-family: \"IBM Plex Mono\", monospace; font-size: 10px; line-height: 13px; text-align: center; } /* 2026-11-30 (user): the stack left, each layer key beside it (the old mobile B2 layout) */ html.po-mob .po-mob .sec:has(> .cards:last-child), html.po-mob .po-mob .sec:has(> .solist:last-child) { padding-bottom: 0; } /* 2026-11-30 (user): heading blocks get equal room above and below their divider */'; document.head.appendChild(st2);
  var wrap = document.createElement('div'); wrap.className = 'po-mob'; wrap.innerHTML = "<div class=\"app po-mob-app\">\n  <div class=\"nav\"><div class=\"brand\"><svg viewBox=\"0 0 30 32\" fill=\"none\" aria-hidden=\"true\" style=\"width:16px;height:17px;color:#d24a2f\"><path d=\"M14.7679 0.000667398C14.7718 0.000797139 14.7758 0.00117889 14.7798 0.00132702C14.8103 0.00238132 14.8408 0.00393783 14.8711 0.00627418C14.8768 0.00673344 14.8826 0.00742021 14.8883 0.00792323C15.6386 0.0717188 16.3347 0.524561 16.6742 1.25659L29.2021 28.2674C29.7059 29.354 29.2336 30.6437 28.147 31.1477C27.0604 31.6516 25.7708 31.1791 25.2668 30.0926L14.7019 7.31389L4.1371 30.0926C3.63311 31.1792 2.34347 31.6515 1.25686 31.1477C0.170237 30.6437 -0.302127 29.3541 0.2018 28.2674L12.7297 1.25659C13.0691 0.524645 13.7651 0.0718001 14.5153 0.00792323C14.521 0.00741744 14.5267 0.00673264 14.5324 0.00627418C14.5628 0.00393393 14.5933 0.00238541 14.6238 0.00132702C14.6277 0.0011754 14.6317 0.000794472 14.6356 0.000667398C14.6577 2.52322e-05 14.6798 -2.59271e-05 14.7019 7.77687e-06C14.7239 -2.56834e-05 14.746 3.06334e-05 14.7679 0.000667398ZM14.7019 20.3543C16.7982 20.3543 18.4974 22.0538 18.4974 24.1501C18.4973 26.2462 16.7981 27.9455 14.7019 27.9455C12.6057 27.9455 10.9062 26.2463 10.9061 24.1501C10.9061 22.0538 12.6057 20.3543 14.7019 20.3543Z\" fill=\"currentColor\"/></svg>ALTERION</div><div class=\"burger\" aria-hidden=\"true\"></div></div>\n  <section class=\"sec hero\">\n    <p class=\"eb\">Platform overview</p>\n    <h1>The most complete <span>AI control plane for enterprises.</span></h1>\n    <p class=\"lede\">Alterion finds every agent, sanctioned or shadow, maps each one to its owner and permissions, and stops off-policy actions before they run. It deploys on-prem, in a VPC or air-gapped, with no code changes.</p>\n    <div class=\"btns\"><a class=\"btn primary full\" href=\"/pricing#quote\">Talk to the team</a></div>\n  </section>\n  <section class=\"sec\">\n    <p class=\"eb\">What we do</p>\n    <h2 class=\"h2b\">Every agent, <span class=\"acc\">under control.</span></h2>\n    <p class=\"lede\">Alterion finds each agent the enterprise runs, ties it to an owner and rules on every action before it executes.</p>\n    <div class=\"btns\"><a class=\"btn full\" href=\"/solutions\">View our solutions</a></div>\n    <div class=\"cards\">\n      <div class=\"card\"><img class=\"ic\" src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22%23D24A2F%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M5%2022a11%2011%200%200%201%2022%200%22%2F%3E%3Cpath%20d%3D%22M10%2022a6%206%200%200%201%2012%200%22%2F%3E%3Cpath%20d%3D%22M4%2026h24%22%2F%3E%3Cpath%20d%3D%22M22.5%206l3%205.2h-6Z%22%20stroke-dasharray%3D%221.6%201.8%22%2F%3E%3C%2Fsvg%3E\" alt=\"\"><p class=\"eb\">Discover</p><h3>Control shadow agents</h3><p>An unregistered agent is found, mapped to an owner and brought under policy while it acts.</p></div>\n      <div class=\"card\"><img class=\"ic\" src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22%23D24A2F%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M7.5%205l3%205h-6Z%22%2F%3E%3Cpath%20d%3D%22M14%208h13%22%2F%3E%3Cpath%20d%3D%22M7.5%2013.5l3%205h-6Z%22%2F%3E%3Cpath%20d%3D%22M14%2016.5h13%22%2F%3E%3Cpath%20d%3D%22M7.5%2022l3%205h-6Z%22%20stroke-dasharray%3D%221.6%201.8%22%2F%3E%3Cpath%20d%3D%22M14%2025h9%22%2F%3E%3C%2Fsvg%3E\" alt=\"\"><p class=\"eb\">Coverage</p><h3>The full agent estate</h3><p>Sanctioned, third-party and never registered, in one inventory with permissions and blast radius.</p></div>\n      <div class=\"card\"><img class=\"ic\" src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22%23D24A2F%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M16%203.5l10%203.8v7.4c0%206.6-4.3%2011.4-10%2013.8C10.3%2026.1%206%2021.3%206%2014.7V7.3Z%22%2F%3E%3Cpath%20d%3D%22M11.5%2016l3%203%206-6.5%22%2F%3E%3C%2Fsvg%3E\" alt=\"\"><p class=\"eb\">Enforce</p><h3>Enforced at runtime</h3><p>Each action is evaluated as it begins and gets a verdict: allow, escalate or block.</p></div>\n      <div class=\"card\"><img class=\"ic\" src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22%23D24A2F%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%2222%22%20height%3D%227%22%20rx%3D%221%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%2215%22%20width%3D%2222%22%20height%3D%227%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22M9%208.5h.01M9%2018.5h.01%22%2F%3E%3Cpath%20d%3D%22M12%2027h8M16%2022v5%22%2F%3E%3C%2Fsvg%3E\" alt=\"\"><p class=\"eb\">Deploy</p><h3>Sovereign by design</h3><p>Payloads, logs and risk signals stay inside the enterprise and leave only with its consent.</p></div>\n    </div>\n  </section>\n  <section class=\"sec\">\n    <h2 class=\"h2b\">How Alterion secures <span class=\"acc\">the agentic stack.</span></h2>\n  </section>\n  <section class=\"sec ov2\">\n    <div class=\"ovgrid\"><div class=\"mart\" id=\"artO\"><div class=\"mstage\"><canvas class=\"po-stack_canvas\"></canvas></div><div class=\"okeys\"><div class=\"okey\" data-l=\"agents\"><h4>Agents</h4><ol><li>Containerized</li><li>Serverless</li><li>SaaS &amp; third-party</li><li>Shadow</li><li>Endpoint</li></ol></div><div class=\"okey\" data-l=\"plane\"><h4>Control plane</h4><ol><li>Gateway</li><li>Governance</li><li>Threat engine</li><li>Policy engine</li><li>Eval engine</li></ol></div><div class=\"okey\" data-l=\"systems\"><h4>Tools</h4><ol><li>SIEM &amp; SOAR</li><li>GRC system</li><li>CI/CD pipeline</li></ol></div></div></div>\n      </div>\n    <div class=\"eyebrow\">Overview</div>\n    <h2>Trust every agent <span class=\"acc\">before it acts.</span></h2>\n    <p>Alterion is the runtime control plane for AI agents at the enterprise level. It discovers each one, enforces policy on every action and runs entirely inside the enterprise, live in under a week.</p>\n  </section>\n  <section class=\"sec\" id=\"agents\">\n    <h2>Full Agent Coverage</h2>\n    <p>Learn more about the 5 agent types and how we secure them at enterprise scale.</p>\n    <div class=\"mart\" id=\"artA\"><div class=\"mstage\"><canvas class=\"po-stack_canvas\"></canvas></div></div>\n    <div id=\"detA\"></div>\n    <div class=\"links\" id=\"lnA\"></div>\n  </section>\n  <section class=\"sec\" id=\"products\">\n    <h2>Products Creating Our Control Plane</h2>\n    <p>These products work together to fully secure all agent types.</p>\n    <div class=\"mart\" id=\"artP\"><div class=\"mstage\"><canvas class=\"po-stack_canvas\"></canvas></div></div>\n    <div class=\"links\" id=\"lnP\"></div>\n    <div id=\"detP\"></div>\n  </section>\n  <section class=\"sec\">\n    <p class=\"eb\">Solutions</p>\n    <h2 class=\"h2b\">Enabling these <span class=\"acc\">solutions.</span></h2>\n    <p class=\"lede\">The same control plane runs every Alterion solution, each built for one problem enterprises face with agents.</p>\n    <div class=\"solist\"><a class=\"solrow\" href=\"/solutions/shadow-agents\"><div><h3>Find &amp; Control Shadow Agents</h3><span class=\"sub\">Multi Sensor Fabric</span></div><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M3 8h10M9 4l4 4-4 4\"/></svg></a><a class=\"solrow\" href=\"/solutions/endpoint-security\"><div><h3>Secure Agents on Every Endpoint</h3><span class=\"sub\">On Device Enforcement</span></div><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M3 8h10M9 4l4 4-4 4\"/></svg></a><a class=\"solrow\" href=\"/solutions/agent-estate\"><div><h3>Control the Entire Agent Estate</h3><span class=\"sub\">Federated Policy</span></div><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M3 8h10M9 4l4 4-4 4\"/></svg></a><a class=\"solrow\" href=\"/solutions/agent-drift\"><div><h3>Stop Agent Drift</h3><span class=\"sub\">SLM Driven Intelligence</span></div><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M3 8h10M9 4l4 4-4 4\"/></svg></a><a class=\"solrow\" href=\"/solutions/risk-and-compliance\"><div><h3>Quantify Agent Risk &amp; Prove Compliance</h3><span class=\"sub\">Runtime Risk Scoring</span></div><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M3 8h10M9 4l4 4-4 4\"/></svg></a><a class=\"solrow\" href=\"/solutions/agent-cost\"><div><h3>Optimize Agent Cost</h3><span class=\"sub\">Token Optimization</span></div><svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M3 8h10M9 4l4 4-4 4\"/></svg></a></div>\n  </section>\n  <section class=\"sec\">\n    <p class=\"eb\">The platform</p>\n    <h2 class=\"h2b\">Powered by these <span class=\"acc\">products.</span></h2>\n    <div class=\"cards\">\n      <div class=\"card\"><span class=\"ptag\">Runtime control plane</span><p class=\"pname\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii03Ny4yIC03NS42IDE1NC40IDE1NC40IiB3aWR0aD0iNjQiIGhlaWdodD0iNjQiPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0QyNEEyRiIgc3Ryb2tlLXdpZHRoPSIzLjM3NyIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTS04LjYyLC0xNi45OCBMNzAuMTgsMTkuMjEgTDguNjIsNjUuNTIgTC03MC4xOCwyOS4zNFoiLz48cGF0aCBkPSJNLTguNjIsLTE2Ljk4IEw3MC4xOCwxOS4yMSBMOC42Miw2NS41MiBMLTcwLjE4LDI5LjM0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjEwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTguNjIsLTE2Ljk4IEw3MC4xOCwxOS4yMSBMOC42Miw2NS41MiBMLTcwLjE4LDI5LjM0WiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0tOC42MiwtMTYuOTggTDcwLjE4LDE5LjIxIEw4LjYyLDY1LjUyIEwtNzAuMTgsMjkuMzQgTC04LjYyLC0xNi45OCIvPjxwYXRoIGQ9Ik0zMC43OCwxLjExIEwtMzAuNzgsNDcuNDMiLz48cGF0aCBkPSJNLTM5LjQwLDYuMTggTDM5LjQwLDQyLjM2Ii8+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTTcwLjE4LC01LjA3IEw4LjYyLDQxLjI1IEw4LjYyLDIwLjIyIEw3MC4xOCwtMjYuMTBaIi8+PHBhdGggZD0iTTcwLjE4LC01LjA3IEw4LjYyLDQxLjI1IEw4LjYyLDIwLjIyIEw3MC4xOCwtMjYuMTBaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMDkiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik03MC4xOCwtNS4wNyBMOC42Miw0MS4yNSBMOC42MiwyMC4yMiBMNzAuMTgsLTI2LjEwWiIgZmlsbD0ibm9uZSIvPjxwYXRoIGZpbGw9IiMwNTA1MDUiIGQ9Ik04LjYyLDQxLjI1IEwtNzAuMTgsNS4wNyBMLTcwLjE4LC0xNS45NyBMOC42MiwyMC4yMloiLz48cGF0aCBkPSJNOC42Miw0MS4yNSBMLTcwLjE4LDUuMDcgTC03MC4xOCwtMTUuOTcgTDguNjIsMjAuMjJaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMTgiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik04LjYyLDQxLjI1IEwtNzAuMTgsNS4wNyBMLTcwLjE4LC0xNS45NyBMOC42MiwyMC4yMloiIGZpbGw9Im5vbmUiLz48cGF0aCBmaWxsPSIjMDUwNTA1IiBkPSJNLTguNjIsLTYyLjI5IEw3MC4xOCwtMjYuMTAgTDguNjIsMjAuMjIgTC03MC4xOCwtMTUuOTdaIi8+PHBhdGggZD0iTS04LjYyLC02Mi4yOSBMNzAuMTgsLTI2LjEwIEw4LjYyLDIwLjIyIEwtNzAuMTgsLTE1Ljk3WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjMwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTguNjIsLTYyLjI5IEw3MC4xOCwtMjYuMTAgTDguNjIsMjAuMjIgTC03MC4xOCwtMTUuOTdaIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTMwLjc4LC00NC4xOSBMLTMwLjc4LDIuMTIiLz48cGF0aCBkPSJNLTM5LjQwLC0zOS4xMyBMMzkuNDAsLTIuOTQiLz48L2c+PC9zdmc+\" alt=\"\">Draco</p><p>Finds, governs and secures every agent and AI workload in real time.</p><a class=\"btn\" href=\"/platform/draco\">View Product</a></div>\n      <div class=\"card\"><span class=\"ptag\">Intelligence layer</span><p class=\"pname\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii05My45IC05My45IDE4Ny45IDE4Ny45IiB3aWR0aD0iNjQiIGhlaWdodD0iNjQiPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0QyNEEyRiIgc3Ryb2tlLXdpZHRoPSI0LjExMCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTS05LjEzLC0yLjA2IEw3NC4zOSwzNi4zMCBMMzkuNDAsLTI5LjY0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjAzIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTc0LjM5LDQ3LjAzIEwtOS4xMywtMi4wNiBMLTUwLjQzLC0yMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS05LjEzLC0yLjA2IEwzOS40MCwtMjkuNjQgTC05LjEzLC04NS4zOSBMLTUwLjQzLC0yMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS03NC4zOSw0Ny4wMyBMOS4xMyw4NS4zOSBMNzQuMzksMzYuMzAgTC05LjEzLC0yLjA2WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjAzIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNNzQuMzksLTQ3LjAzIEwtOS4xMywtODUuMzkgTDM5LjQwLC0yOS42NFoiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS05LjEzLC04NS4zOSBMLTc0LjM5LC0zNi4zMCBMLTUwLjQzLC0yMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTc0LjM5LDM2LjMwIEw1MC40MywyMy4xNiBMNzQuMzksLTQ3LjAzIEwzOS40MCwtMjkuNjRaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMTEiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik0tNzQuMzksNDcuMDMgTC01MC40MywtMjMuMTYgTC03NC4zOSwtMzYuMzAgTC0zOS40MCwyOS42NFoiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTc0LjM5LDM2LjMwIEw5LjEzLDg1LjM5IEw1MC40MywyMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wOSIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTkuMTMsODUuMzkgTC03NC4zOSw0Ny4wMyBMLTM5LjQwLDI5LjY0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjE0IiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTkuMTMsLTg1LjM5IEw3NC4zOSwtNDcuMDMgTDkuMTMsMi4wNiBMLTc0LjM5LC0zNi4zMFoiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4yNyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTkuMTMsODUuMzkgTC0zOS40MCwyOS42NCBMOS4xMywyLjA2IEw1MC40MywyMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4yMCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTkuMTMsMi4wNiBMNzQuMzksLTQ3LjAzIEw1MC40MywyMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4xOCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS03NC4zOSwtMzYuMzAgTDkuMTMsMi4wNiBMLTM5LjQwLDI5LjY0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjIzIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTkuMTMsLTIuMDYgTDc0LjM5LDM2LjMwIi8+PHBhdGggZD0iTS05LjEzLC04NS4zOSBMNzQuMzksLTQ3LjAzIi8+PHBhdGggZD0iTS05LjEzLC0yLjA2IEwzOS40MCwtMjkuNjQiLz48cGF0aCBkPSJNMzkuNDAsLTI5LjY0IEw3NC4zOSwtNDcuMDMiLz48cGF0aCBkPSJNLTkuMTMsLTg1LjM5IEwzOS40MCwtMjkuNjQiLz48cGF0aCBkPSJNMzkuNDAsLTI5LjY0IEw3NC4zOSwzNi4zMCIvPjxwYXRoIGQ9Ik03NC4zOSwzNi4zMCBMOS4xMyw4NS4zOSIvPjxwYXRoIGQ9Ik03NC4zOSwtNDcuMDMgTDUwLjQzLDIzLjE2Ii8+PHBhdGggZD0iTTUwLjQzLDIzLjE2IEw5LjEzLDg1LjM5Ii8+PHBhdGggZD0iTTkuMTMsODUuMzkgTC03NC4zOSw0Ny4wMyIvPjxwYXRoIGQ9Ik05LjEzLDg1LjM5IEwtMzkuNDAsMjkuNjQiLz48cGF0aCBkPSJNLTM5LjQwLDI5LjY0IEwtNzQuMzksLTM2LjMwIi8+PHBhdGggZD0iTS03NC4zOSw0Ny4wMyBMLTkuMTMsLTIuMDYiLz48cGF0aCBkPSJNLTc0LjM5LC0zNi4zMCBMLTkuMTMsLTg1LjM5Ii8+PHBhdGggZD0iTS03NC4zOSw0Ny4wMyBMLTUwLjQzLC0yMy4xNiIvPjxwYXRoIGQ9Ik0tNTAuNDMsLTIzLjE2IEwtOS4xMywtODUuMzkiLz48cGF0aCBkPSJNLTc0LjM5LC0zNi4zMCBMLTUwLjQzLC0yMy4xNiIvPjxwYXRoIGQ9Ik0tNTAuNDMsLTIzLjE2IEwtOS4xMywtMi4wNiIvPjwvZz48L3N2Zz4=\" alt=\"\">Helix</p><p>Observes, remembers and reasons about every agent. The intelligence behind Draco.</p><a class=\"btn\" href=\"/platform/helix\">View Product</a></div>\n      <div class=\"card\"><span class=\"ptag\">Endpoint enforcement</span><p class=\"pname\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yNS43IC0zMi4zIDUxLjQgNTEuNCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNEMjRBMkYiIHN0cm9rZS13aWR0aD0iMS4xMjQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGZpbGw9IiMwNTA1MDUiIGQ9Ik0wLjAwLDEwLjU1IEwtMjMuMzgsLTUuMjcgTDIzLjM4LC01LjI3WiIvPjxwYXRoIGQ9Ik0wLjAwLDEwLjU1IEwtMjMuMzgsLTUuMjcgTDIzLjM4LC01LjI3WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjA2MCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTS0yMy4zOCwtNS4yNyBMMjMuMzgsLTUuMjcgTDIzLjM4LC0yMy42OCBMLTIzLjM4LC0yMy42OFoiLz48cGF0aCBkPSJNLTIzLjM4LC01LjI3IEwyMy4zOCwtNS4yNyBMMjMuMzgsLTIzLjY4IEwtMjMuMzgsLTIzLjY4WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjIwMCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTIzLjM4LC01LjI3IEwyMy4zOCwtMjMuNjggTTIzLjM4LC0yMy42OCBMLTIzLjM4LC0yMy42OCBNLTIzLjM4LC0yMy42OCBMLTIzLjM4LC01LjI3IiBmaWxsPSJub25lIi8+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTTAuMDAsLTIyLjA5IEwtMTIuOTksLTIuOTMgTDEyLjk5LC0yLjkzWiIvPjxwYXRoIGQ9Ik0wLjAwLC0yMi4wOSBMLTEyLjk5LC0yLjkzIEwxMi45OSwtMi45M1oiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4xODUiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik0wLjAwLC0yMi4wOSBMLTEyLjk5LC0yLjkzIEwxMi45OSwtMi45M1oiIGZpbGw9Im5vbmUiLz48cGF0aCBmaWxsPSIjMDUwNTA1IiBkPSJNMC4wMCwtMjIuMDkgTDAuMDAsNS44NiBMLTEyLjk5LC0yLjkzWiIvPjxwYXRoIGQ9Ik0wLjAwLC0yMi4wOSBMMC4wMCw1Ljg2IEwtMTIuOTksLTIuOTNaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMzM2IiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNMC4wMCwtMjIuMDkgTDAuMDAsNS44NiBMLTEyLjk5LC0yLjkzWiIgZmlsbD0ibm9uZSIvPjxwYXRoIGZpbGw9IiMwNTA1MDUiIGQ9Ik0wLjAwLC0yMi4wOSBMMTIuOTksLTIuOTMgTDAuMDAsNS44NloiLz48cGF0aCBkPSJNMC4wMCwtMjIuMDkgTDEyLjk5LC0yLjkzIEwwLjAwLDUuODZaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuNTYwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNMC4wMCwtMjIuMDkgTDEyLjk5LC0yLjkzIEwwLjAwLDUuODZaIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAuMDAsMTAuNTUgTC0yMy4zOCwtNS4yNyBMLTIzLjM4LC0yMy42OCBMMC4wMCwtNy44NloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4xNTAiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik0wLjAwLDEwLjU1IEwtMjMuMzgsLTUuMjcgTC0yMy4zOCwtMjMuNjggTDAuMDAsLTcuODZaIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTIzLjM4LC01LjI3IEwwLjAwLDEwLjU1IEwwLjAwLC03Ljg2IEwyMy4zOCwtMjMuNjhaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMTUwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNMjMuMzgsLTUuMjcgTDAuMDAsMTAuNTUgTDAuMDAsLTcuODYgTDIzLjM4LC0yMy42OFoiIGZpbGw9Im5vbmUiLz48L2c+PC9zdmc+\" alt=\"\">Aquila</p><p>Allows, notifies, asks or blocks every agent action on employee devices, before it runs.</p><a class=\"btn\" href=\"/platform/aquila\">View Product</a></div>\n    </div>\n  </section>\n  <section class=\"sec\">\n    <p class=\"eb\">Sovereignty</p>\n    <h2 class=\"h2b\">Deployed inside the <span class=\"acc\">enterprise.</span></h2>\n    <div class=\"cards\">\n      <div class=\"card\"><img class=\"ic\" src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22%23D24A2F%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M9%2024h14a5%205%200%200%200%20.6-10A7%207%200%200%200%2010%2013.5%205.3%205.3%200%200%200%209%2024Z%22%2F%3E%3C%2Fsvg%3E\" alt=\"\"><p class=\"eb\">Cloud</p><h3>Enterprise VPC</h3><p>In an AWS, Azure or Google Cloud account the enterprise controls.</p></div>\n      <div class=\"card\"><img class=\"ic\" src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22%23D24A2F%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%2222%22%20height%3D%227%22%20rx%3D%221%22%2F%3E%3Crect%20x%3D%225%22%20y%3D%2215%22%20width%3D%2222%22%20height%3D%227%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22M9%208.5h.01M9%2018.5h.01%22%2F%3E%3Cpath%20d%3D%22M12%2027h8M16%2022v5%22%2F%3E%3C%2Fsvg%3E\" alt=\"\"><p class=\"eb\">Self-hosted</p><h3>On-premises</h3><p>On Kubernetes in the enterprise\u2019s own data center.</p></div>\n      <div class=\"card\"><img class=\"ic\" src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%20fill%3D%22none%22%20stroke%3D%22%23D24A2F%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2216%22%20r%3D%2211%22%2F%3E%3Cpath%20d%3D%22M8%208l3%203M24%208l-3%203M8%2024l3-3M24%2024l-3-3%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2214%22%20width%3D%228%22%20height%3D%227%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22M13.5%2014v-2a2.5%202.5%200%200%201%205%200v2%22%2F%3E%3C%2Fsvg%3E\" alt=\"\"><p class=\"eb\">Disconnected</p><h3>Air-gapped</h3><p>Fully offline, for regulated and sovereign networks.</p></div>\n    </div>\n    <ul class=\"facts\">\n      <li><b>Kubernetes-native</b><span>Ships like any other service on the cluster.</span></li>\n      <li><b>No code changes or SDKs</b><span>Agents keep working as they were built.</span></li>\n      <li><b>No callbacks to Alterion</b><span>Health telemetry is optional and off by default.</span></li>\n      <li><b>Vendor-neutral</b><span>Any model, any agent framework, any hosting.</span></li>\n    </ul>\n  </section>\n  <section class=\"cta\">\n    <h2 class=\"h2b\">Connects to what is already in place</h2>\n    <div class=\"ints\"><span>SIEM</span><span>SOAR</span><span>IDENTITY PROVIDER</span><span>AUDIT LOG STREAMING</span></div>\n    <div class=\"btns\"><a class=\"btn primary full\" href=\"/pricing#quote\">Talk to the team</a></div>\n  </section>\n  <footer class=\"foot\">\n    <div class=\"brand\"><svg viewBox=\"0 0 30 32\" fill=\"none\" aria-hidden=\"true\" style=\"width:16px;height:17px;color:#d24a2f\"><path d=\"M14.7679 0.000667398C14.7718 0.000797139 14.7758 0.00117889 14.7798 0.00132702C14.8103 0.00238132 14.8408 0.00393783 14.8711 0.00627418C14.8768 0.00673344 14.8826 0.00742021 14.8883 0.00792323C15.6386 0.0717188 16.3347 0.524561 16.6742 1.25659L29.2021 28.2674C29.7059 29.354 29.2336 30.6437 28.147 31.1477C27.0604 31.6516 25.7708 31.1791 25.2668 30.0926L14.7019 7.31389L4.1371 30.0926C3.63311 31.1792 2.34347 31.6515 1.25686 31.1477C0.170237 30.6437 -0.302127 29.3541 0.2018 28.2674L12.7297 1.25659C13.0691 0.524645 13.7651 0.0718001 14.5153 0.00792323C14.521 0.00741744 14.5267 0.00673264 14.5324 0.00627418C14.5628 0.00393393 14.5933 0.00238541 14.6238 0.00132702C14.6277 0.0011754 14.6317 0.000794472 14.6356 0.000667398C14.6577 2.52322e-05 14.6798 -2.59271e-05 14.7019 7.77687e-06C14.7239 -2.56834e-05 14.746 3.06334e-05 14.7679 0.000667398ZM14.7019 20.3543C16.7982 20.3543 18.4974 22.0538 18.4974 24.1501C18.4973 26.2462 16.7981 27.9455 14.7019 27.9455C12.6057 27.9455 10.9062 26.2463 10.9061 24.1501C10.9061 22.0538 12.6057 20.3543 14.7019 20.3543Z\" fill=\"currentColor\"/></svg>ALTERION</div>\n    <div class=\"fcols\">\n      <div><h4>Platform</h4><a href=\"#\">Overview</a><a href=\"#\">Draco</a><a href=\"#\">Helix</a><a href=\"#\">Aquila</a></div>\n      <div><h4>Solutions</h4><a href=\"#\">Shadow agents</a><a href=\"#\">Endpoint security</a><a href=\"#\">Agent estate</a><a href=\"#\">Agent drift</a><a href=\"#\">Risk &amp; compliance</a><a href=\"#\">Agent cost</a></div>\n      <div><h4>Company</h4><a href=\"#\">About</a><a href=\"#\">Careers</a><a href=\"#\">Press</a><a href=\"#\">Resources &amp; Research</a><a href=\"#\">Security</a><a href=\"#\">Contact Us</a></div>\n      <div><h4>Get started</h4><a href=\"#\">Pricing</a><a href=\"#\">Talk to the team</a></div>\n    </div>\n    <p class=\"legal\">\u00a9 2026 Alterion. Prototype for review.</p>\n  </footer>\n</div>\n\n"; (function () { /* platform-v1: mount only the phone stack (heading, overview, agents, products) and the phone Solutions list, each inside its own section */ var secs = [].slice.call(wrap.querySelector('.app').children).filter(function (e) { return e.tagName === 'SECTION'; }); function mk(list, host) { var w = document.createElement('div'); w.className = 'po-mob'; var a = document.createElement('div'); a.className = 'app po-mob-app'; list.forEach(function (s) { a.appendChild(s); }); w.appendChild(a); host.appendChild(w); } var hold = document.createElement('div'); hold.hidden = true; document.body.appendChild(hold); mk(secs.slice(2, 6), hold); mk([secs[6]], hold); var parts = hold.querySelectorAll('.po-mob'); function place() { var st = document.querySelector('[data-handoff-name="Agentic stack"]'), sx = document.querySelector('.po-solx'); if (st && !parts[0].parentNode.isSameNode(st)) st.appendChild(parts[0]); if (sx && !parts[1].parentNode.isSameNode(sx)) sx.appendChild(parts[1]); return st && sx; } if (!place()) { var n = 0, iv = setInterval(function () { if (place() || ++n > 100) clearInterval(iv); }, 50); } })();
  var ICON = {"draco": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii03Ny4yIC03NS42IDE1NC40IDE1NC40IiB3aWR0aD0iNjQiIGhlaWdodD0iNjQiPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0QyNEEyRiIgc3Ryb2tlLXdpZHRoPSIzLjM3NyIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTS04LjYyLC0xNi45OCBMNzAuMTgsMTkuMjEgTDguNjIsNjUuNTIgTC03MC4xOCwyOS4zNFoiLz48cGF0aCBkPSJNLTguNjIsLTE2Ljk4IEw3MC4xOCwxOS4yMSBMOC42Miw2NS41MiBMLTcwLjE4LDI5LjM0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjEwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTguNjIsLTE2Ljk4IEw3MC4xOCwxOS4yMSBMOC42Miw2NS41MiBMLTcwLjE4LDI5LjM0WiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0tOC42MiwtMTYuOTggTDcwLjE4LDE5LjIxIEw4LjYyLDY1LjUyIEwtNzAuMTgsMjkuMzQgTC04LjYyLC0xNi45OCIvPjxwYXRoIGQ9Ik0zMC43OCwxLjExIEwtMzAuNzgsNDcuNDMiLz48cGF0aCBkPSJNLTM5LjQwLDYuMTggTDM5LjQwLDQyLjM2Ii8+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTTcwLjE4LC01LjA3IEw4LjYyLDQxLjI1IEw4LjYyLDIwLjIyIEw3MC4xOCwtMjYuMTBaIi8+PHBhdGggZD0iTTcwLjE4LC01LjA3IEw4LjYyLDQxLjI1IEw4LjYyLDIwLjIyIEw3MC4xOCwtMjYuMTBaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMDkiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik03MC4xOCwtNS4wNyBMOC42Miw0MS4yNSBMOC42MiwyMC4yMiBMNzAuMTgsLTI2LjEwWiIgZmlsbD0ibm9uZSIvPjxwYXRoIGZpbGw9IiMwNTA1MDUiIGQ9Ik04LjYyLDQxLjI1IEwtNzAuMTgsNS4wNyBMLTcwLjE4LC0xNS45NyBMOC42MiwyMC4yMloiLz48cGF0aCBkPSJNOC42Miw0MS4yNSBMLTcwLjE4LDUuMDcgTC03MC4xOCwtMTUuOTcgTDguNjIsMjAuMjJaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMTgiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik04LjYyLDQxLjI1IEwtNzAuMTgsNS4wNyBMLTcwLjE4LC0xNS45NyBMOC42MiwyMC4yMloiIGZpbGw9Im5vbmUiLz48cGF0aCBmaWxsPSIjMDUwNTA1IiBkPSJNLTguNjIsLTYyLjI5IEw3MC4xOCwtMjYuMTAgTDguNjIsMjAuMjIgTC03MC4xOCwtMTUuOTdaIi8+PHBhdGggZD0iTS04LjYyLC02Mi4yOSBMNzAuMTgsLTI2LjEwIEw4LjYyLDIwLjIyIEwtNzAuMTgsLTE1Ljk3WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjMwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTguNjIsLTYyLjI5IEw3MC4xOCwtMjYuMTAgTDguNjIsMjAuMjIgTC03MC4xOCwtMTUuOTdaIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTMwLjc4LC00NC4xOSBMLTMwLjc4LDIuMTIiLz48cGF0aCBkPSJNLTM5LjQwLC0zOS4xMyBMMzkuNDAsLTIuOTQiLz48L2c+PC9zdmc+", "aquila": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yNS43IC0zMi4zIDUxLjQgNTEuNCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNEMjRBMkYiIHN0cm9rZS13aWR0aD0iMS4xMjQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGZpbGw9IiMwNTA1MDUiIGQ9Ik0wLjAwLDEwLjU1IEwtMjMuMzgsLTUuMjcgTDIzLjM4LC01LjI3WiIvPjxwYXRoIGQ9Ik0wLjAwLDEwLjU1IEwtMjMuMzgsLTUuMjcgTDIzLjM4LC01LjI3WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjA2MCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTS0yMy4zOCwtNS4yNyBMMjMuMzgsLTUuMjcgTDIzLjM4LC0yMy42OCBMLTIzLjM4LC0yMy42OFoiLz48cGF0aCBkPSJNLTIzLjM4LC01LjI3IEwyMy4zOCwtNS4yNyBMMjMuMzgsLTIzLjY4IEwtMjMuMzgsLTIzLjY4WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjIwMCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTIzLjM4LC01LjI3IEwyMy4zOCwtMjMuNjggTTIzLjM4LC0yMy42OCBMLTIzLjM4LC0yMy42OCBNLTIzLjM4LC0yMy42OCBMLTIzLjM4LC01LjI3IiBmaWxsPSJub25lIi8+PHBhdGggZmlsbD0iIzA1MDUwNSIgZD0iTTAuMDAsLTIyLjA5IEwtMTIuOTksLTIuOTMgTDEyLjk5LC0yLjkzWiIvPjxwYXRoIGQ9Ik0wLjAwLC0yMi4wOSBMLTEyLjk5LC0yLjkzIEwxMi45OSwtMi45M1oiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4xODUiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik0wLjAwLC0yMi4wOSBMLTEyLjk5LC0yLjkzIEwxMi45OSwtMi45M1oiIGZpbGw9Im5vbmUiLz48cGF0aCBmaWxsPSIjMDUwNTA1IiBkPSJNMC4wMCwtMjIuMDkgTDAuMDAsNS44NiBMLTEyLjk5LC0yLjkzWiIvPjxwYXRoIGQ9Ik0wLjAwLC0yMi4wOSBMMC4wMCw1Ljg2IEwtMTIuOTksLTIuOTNaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMzM2IiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNMC4wMCwtMjIuMDkgTDAuMDAsNS44NiBMLTEyLjk5LC0yLjkzWiIgZmlsbD0ibm9uZSIvPjxwYXRoIGZpbGw9IiMwNTA1MDUiIGQ9Ik0wLjAwLC0yMi4wOSBMMTIuOTksLTIuOTMgTDAuMDAsNS44NloiLz48cGF0aCBkPSJNMC4wMCwtMjIuMDkgTDEyLjk5LC0yLjkzIEwwLjAwLDUuODZaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuNTYwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNMC4wMCwtMjIuMDkgTDEyLjk5LC0yLjkzIEwwLjAwLDUuODZaIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAuMDAsMTAuNTUgTC0yMy4zOCwtNS4yNyBMLTIzLjM4LC0yMy42OCBMMC4wMCwtNy44NloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4xNTAiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik0wLjAwLDEwLjU1IEwtMjMuMzgsLTUuMjcgTC0yMy4zOCwtMjMuNjggTDAuMDAsLTcuODZaIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTIzLjM4LC01LjI3IEwwLjAwLDEwLjU1IEwwLjAwLC03Ljg2IEwyMy4zOCwtMjMuNjhaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMTUwIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNMjMuMzgsLTUuMjcgTDAuMDAsMTAuNTUgTDAuMDAsLTcuODYgTDIzLjM4LC0yMy42OFoiIGZpbGw9Im5vbmUiLz48L2c+PC9zdmc+", "helix": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii05My45IC05My45IDE4Ny45IDE4Ny45IiB3aWR0aD0iNjQiIGhlaWdodD0iNjQiPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0QyNEEyRiIgc3Ryb2tlLXdpZHRoPSI0LjExMCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTS05LjEzLC0yLjA2IEw3NC4zOSwzNi4zMCBMMzkuNDAsLTI5LjY0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjAzIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTc0LjM5LDQ3LjAzIEwtOS4xMywtMi4wNiBMLTUwLjQzLC0yMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS05LjEzLC0yLjA2IEwzOS40MCwtMjkuNjQgTC05LjEzLC04NS4zOSBMLTUwLjQzLC0yMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS03NC4zOSw0Ny4wMyBMOS4xMyw4NS4zOSBMNzQuMzksMzYuMzAgTC05LjEzLC0yLjA2WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjAzIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNNzQuMzksLTQ3LjAzIEwtOS4xMywtODUuMzkgTDM5LjQwLC0yOS42NFoiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS05LjEzLC04NS4zOSBMLTc0LjM5LC0zNi4zMCBMLTUwLjQzLC0yMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTc0LjM5LDM2LjMwIEw1MC40MywyMy4xNiBMNzQuMzksLTQ3LjAzIEwzOS40MCwtMjkuNjRaIiBmaWxsPSIjRDI0QTJGIiBmaWxsLW9wYWNpdHk9IjAuMTEiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik0tNzQuMzksNDcuMDMgTC01MC40MywtMjMuMTYgTC03NC4zOSwtMzYuMzAgTC0zOS40MCwyOS42NFoiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wMyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTc0LjM5LDM2LjMwIEw5LjEzLDg1LjM5IEw1MC40MywyMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4wOSIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTkuMTMsODUuMzkgTC03NC4zOSw0Ny4wMyBMLTM5LjQwLDI5LjY0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjE0IiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTkuMTMsLTg1LjM5IEw3NC4zOSwtNDcuMDMgTDkuMTMsMi4wNiBMLTc0LjM5LC0zNi4zMFoiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4yNyIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTkuMTMsODUuMzkgTC0zOS40MCwyOS42NCBMOS4xMywyLjA2IEw1MC40MywyMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4yMCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTkuMTMsMi4wNiBMNzQuMzksLTQ3LjAzIEw1MC40MywyMy4xNloiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4xOCIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTS03NC4zOSwtMzYuMzAgTDkuMTMsMi4wNiBMLTM5LjQwLDI5LjY0WiIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjIzIiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNLTkuMTMsLTIuMDYgTDc0LjM5LDM2LjMwIi8+PHBhdGggZD0iTS05LjEzLC04NS4zOSBMNzQuMzksLTQ3LjAzIi8+PHBhdGggZD0iTS05LjEzLC0yLjA2IEwzOS40MCwtMjkuNjQiLz48cGF0aCBkPSJNMzkuNDAsLTI5LjY0IEw3NC4zOSwtNDcuMDMiLz48cGF0aCBkPSJNLTkuMTMsLTg1LjM5IEwzOS40MCwtMjkuNjQiLz48cGF0aCBkPSJNMzkuNDAsLTI5LjY0IEw3NC4zOSwzNi4zMCIvPjxwYXRoIGQ9Ik03NC4zOSwzNi4zMCBMOS4xMyw4NS4zOSIvPjxwYXRoIGQ9Ik03NC4zOSwtNDcuMDMgTDUwLjQzLDIzLjE2Ii8+PHBhdGggZD0iTTUwLjQzLDIzLjE2IEw5LjEzLDg1LjM5Ii8+PHBhdGggZD0iTTkuMTMsODUuMzkgTC03NC4zOSw0Ny4wMyIvPjxwYXRoIGQ9Ik05LjEzLDg1LjM5IEwtMzkuNDAsMjkuNjQiLz48cGF0aCBkPSJNLTM5LjQwLDI5LjY0IEwtNzQuMzksLTM2LjMwIi8+PHBhdGggZD0iTS03NC4zOSw0Ny4wMyBMLTkuMTMsLTIuMDYiLz48cGF0aCBkPSJNLTc0LjM5LC0zNi4zMCBMLTkuMTMsLTg1LjM5Ii8+PHBhdGggZD0iTS03NC4zOSw0Ny4wMyBMLTUwLjQzLC0yMy4xNiIvPjxwYXRoIGQ9Ik0tNTAuNDMsLTIzLjE2IEwtOS4xMywtODUuMzkiLz48cGF0aCBkPSJNLTc0LjM5LC0zNi4zMCBMLTUwLjQzLC0yMy4xNiIvPjxwYXRoIGQ9Ik0tNTAuNDMsLTIzLjE2IEwtOS4xMywtMi4wNiIvPjwvZz48L3N2Zz4="};
  var ARW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>';
  var EXT = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 3h4v4M13 3L7 9M11 9v4H3V5h4"/></svg>';
  var AG = {
    shadow: { link: 'Shadow', tag: 'SHADOW', name: 'Shadow agents', line: 'Every unapproved agent, found and contained.',
      body: '<b style="font-weight:400">Shadow agents</b>, or unauthorized agents, are detected through Alterion’s multi-sensor fabric from the first day it runs, and default guardrails limit their actions as rules are created.',
      prods: [['draco', 'governs them at the Gateway and enforces policy.'], ['helix', 'screens each request they send and detects malicious behavior that static rules miss.'], [null, '<b style="font-weight:400">SIEM &amp; SOAR</b> receive the alerts.']],
      sols: ['Find & Control Shadow Agents', 'Control the Entire Agent Estate'], lit: ['gateway', 'threat', 'policy', 'governance'] },
    containers: { link: 'Containerized', tag: 'CONTAINERIZED', name: 'Containerized agents', line: 'Agents the enterprise builds, governed at runtime.',
      body: '<b style="font-weight:400">Containerized agents</b>, built by the enterprise and intended to be safe, are detected and monitored simply by their activity, no code changes or SDKs required.',
      prods: [['draco', 'applies governance and policy to each action at the Alterion control plane gateway.'], ['helix', 'screens each request they send and detects malicious behavior that static rules miss.'], [null, 'The <b style="font-weight:400">Eval Engine</b> checks the behavior before every release. The <b style="font-weight:400">CI/CD pipeline</b> gets the results.']],
      sols: ['Stop Agent Drift', 'Control the Entire Agent Estate'], lit: ['gateway', 'threat', 'policy', 'governance', 'eval'] },
    serverless: { link: 'Serverless', tag: 'SERVERLESS', name: 'Serverless agents', line: 'Short-lived agents, logged from their first run.',
      body: '<b style="font-weight:400">Serverless agents</b>, or agents that run as cloud functions, are logged the first time they run and tied to the team that owns them.',
      prods: [['draco', 'governs their calls at the Gateway and enforces policy.'], ['helix', 'screens each request they send and detects malicious behavior that static rules miss.'], [null, '<b style="font-weight:400">SIEM &amp; SOAR</b> receive the alerts.']],
      sols: ['Control the Entire Agent Estate', 'Optimize Agent Cost'], lit: ['gateway', 'threat', 'policy', 'governance'] },
    saas: { link: 'SaaS', tag: 'SAAS', name: 'SaaS and third-party agents', line: 'Agents inside vendor tools, each tied to an owner.',
      body: '<b style="font-weight:400">SaaS and third-party agents</b> that are built into vendor tools are each tied to a person or team through the accounts and credentials they use.',
      prods: [['draco', 'governs them at the Gateway and applies policy to everything they reach.'], ['helix', 'screens each request they send and detects malicious behavior that static rules miss.'], [null, '<b style="font-weight:400">GRC system</b> gets audit evidence for each action.']],
      sols: ['Quantify Agent Risk & Prove Compliance', 'Control the Entire Agent Estate'], lit: ['gateway', 'threat', 'policy', 'governance'] },
    endpoints: { link: 'Endpoint', tag: 'ENDPOINT', name: 'Endpoint agents', line: 'Agent actions checked on every employee device.',
      body: '<b style="font-weight:400">Endpoint agents</b> that run on employee devices, such as coding agents and browser AI, are checked on the device before data leaves.',
      prods: [['aquila', 'detects above encryption, with no TLS termination.'], ['draco', 'sets the policy Aquila enforces.'], ['helix', 'screens each request they send and detects malicious behavior that static rules miss.'], [null, '<b style="font-weight:400">SIEM &amp; SOAR</b> receive the alerts.']],
      sols: ['Secure Agents on Every Endpoint', 'Control the Entire Agent Estate'], lit: ['gateway', 'threat', 'policy'] }
  };
  var AORDER = ['shadow', 'containers', 'serverless', 'saas', 'endpoints'];
  var PR = {
    draco: { link: 'Draco', role: 'Runtime control plane', line: 'Control AI workloads and agents whenever they act.',
      body: 'Draco is the runtime control plane. It finds every agent, ties each one to an owner and blocks off-policy actions in under 100 milliseconds.',
      how: 'On the control plane, Draco runs the Gateway, which takes in every agent action, the Policy Engine, which checks it against the enterprise’s rules, and Governance, which enforces the verdict.', lit: ['gateway', 'governance', 'policy'] },
    aquila: { link: 'Aquila', role: 'Endpoint enforcement', line: 'AI risk begins on the device. Aquila watches every move.',
      body: 'Aquila enforces policy on employee devices. It checks each agent action before it happens, including coding agents and browser AI.',
      how: 'On the control plane, Aquila uses the Gateway to take in each action from the device and the Policy Engine to check it against the policy Draco sets.', lit: ['gateway', 'policy'] },
    helix: { link: 'Helix', role: 'Intelligence layer', line: 'Intelligence that lives where enterprise data lives.',
      body: 'Helix is the intelligence layer. Small language models judge each agent’s intent and risk on every request, inside the environment.',
      how: 'On the control plane, Helix runs the Threat Engine, where its models scan each action for risky behavior.', lit: ['threat'] }
  };
  var PORDER = ['draco', 'aquila', 'helix'];
  var SETS = { draco: ['gateway', 'governance', 'policy'], aquila: ['gateway', 'policy'], helix: ['threat'] }; /* same sets as the desktop product preview */
  /* 2026-12-09 (user): phone copy and content match the desktop stack panel */
  var BODY = {
    shadow: 'Alterion detects unauthorized agents from the first day they run. Default guardrails limit what they can do until rules are set.',
    containers: 'Agents the enterprise builds are detected by their activity, with no code changes or SDKs. Draco applies policy to every action they take.',
    serverless: 'Agents that run as cloud functions are logged the first time they run. Each one is tied to the team that owns it.',
    saas: 'Agents built into vendor tools are tied to a person or team through the accounts they use. Draco applies policy to everything they reach.',
    endpoints: 'Coding agents and browser AI on employee devices are checked before data leaves. Aquila enforces policy on the device, with no TLS termination.',
    draco: 'Draco finds every agent and governs it at the Gateway. Off-policy actions are blocked in under 100 milliseconds.',
    aquila: 'Aquila checks each agent action on employee devices before it happens. It covers coding agents and browser AI, with no TLS termination.',
    helix: 'Helix uses small language models to judge each agent\u2019s intent and risk. It runs inside the environment and learns the estate over time.',
    andromeda: 'Andromeda runs evaluations on production traffic across the agent estate. Draco governs every agent it tests and holds the policy controls.'
  };
  var SOLS = { shadow: [['Shadow Agent Control', 'shadow-agents'], ['Agent Estate Control', 'agent-estate']], containers: [['Agent Drift Control', 'agent-drift'], ['Agent Estate Control', 'agent-estate']], serverless: [['Agent Estate Control', 'agent-estate'], ['Agent Cost Control', 'agent-cost']], saas: [['Risk & Compliance', 'risk-and-compliance'], ['Agent Estate Control', 'agent-estate']], endpoints: [['Endpoint Security', 'endpoint-security'], ['Agent Estate Control', 'agent-estate']] };
  AORDER.forEach(function (id) { AG[id].body = BODY[id]; AG[id].prods = []; AG[id].solx = SOLS[id]; });
  ['draco', 'aquila', 'helix'].forEach(function (id) { PR[id].body = BODY[id]; PR[id].how = ''; });
  PR.andromeda = { link: 'Andromeda', role: 'Autonomous evaluation', line: 'Evaluates and improves the entire agent estate, at scale.', body: BODY.andromeda, how: '', lit: ['eval'] };
  PORDER = ['draco', 'aquila', 'helix', 'andromeda']; SETS.andromeda = ['eval']; ICON.andromeda = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yLjkwIC00LjkwIDYzLjgwIDYzLjgwIiB3aWR0aD0iNjQiIGhlaWdodD0iNjQiPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0QyNEEyRiIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48cGF0aCBkPSJNMTQuMjYsMTEuNTIgTDIxLjgzLDExLjUyIi8+PHBhdGggZD0iTTM1LjYyLDExLjUyIEw0My40NiwxMS41MiIvPjxwYXRoIGQ9Ik0xMC43OCwxNS41MSBMMTQuOTAsMjUuMjkiLz48cGF0aCBkPSJNMzEuNzMsMTUuOTIgTDM1Ljc5LDI2LjA1Ii8+PHBhdGggZD0iTTM3LjE5LDM1LjQ2IEwzMy44NCw0Mi4xNiIvPjxwYXRoIGQ9Ik03LjM2LDMuMjdMMTIuNzYsMTEuNTJMNy4zNiwxNy4wMkwxLjk2LDExLjUyWiIgc3Ryb2tlLXdpZHRoPSIxLjIyMzM4Ii8+PHBhdGggZD0iTTcuMzYsMy4yN0w3LjM2LDE3LjAyIiBzdHJva2Utd2lkdGg9IjEuMjIzMzgiLz48cGF0aCBkPSJNMjguNzIsMy4yN0wzNC4xMiwxMS41MkwyOC43MiwxNy4wMkwyMy4zMywxMS41MloiIHN0cm9rZS13aWR0aD0iMS4yMjMzOCIgZmlsbD0iI0QyNEEyRiIgZmlsbC1vcGFjaXR5PSIwLjMiLz48cGF0aCBkPSJNMjguNzIsMy4yN0wyOC43MiwxNy4wMiIgc3Ryb2tlLXdpZHRoPSIxLjIyMzM4Ii8+PHBhdGggZD0iTTUwLjM2LDMuMjdMNTUuNzYsMTEuNTJMNTAuMzYsMTcuMDJMNDQuOTYsMTEuNTJaIiBzdHJva2Utd2lkdGg9IjEuMjIzMzgiLz48cGF0aCBkPSJNNTAuMzYsMy4yN0w1MC4zNiwxNy4wMiIgc3Ryb2tlLXdpZHRoPSIxLjIyMzM4Ii8+PHBhdGggZD0iTTE4LjM2LDIyLjI3TDIzLjc2LDMwLjUyTDE4LjM2LDM2LjAyTDEyLjk2LDMwLjUyWiIgc3Ryb2tlLXdpZHRoPSIxLjIyMzM4Ii8+PHBhdGggZD0iTTE4LjM2LDIyLjI3TDE4LjM2LDM2LjAyIiBzdHJva2Utd2lkdGg9IjEuMjIzMzgiLz48cGF0aCBkPSJNMzkuNzIsMjIuMjdMNDUuMTIsMzAuNTJMMzkuNzIsMzYuMDJMMzQuMzMsMzAuNTJaIiBzdHJva2Utd2lkdGg9IjEuMjIzMzgiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTM5LjcyLDIyLjI3TDM5LjcyLDM2LjAyIiBzdHJva2Utd2lkdGg9IjEuMjIzMzgiLz48cGF0aCBkPSJNMjkuMzYsMzcuNjhMMzQuNzYsNDUuOTNMMjkuMzYsNTEuNDNMMjMuOTYsNDUuOTNaIiBzdHJva2Utd2lkdGg9IjEuMjIzMzgiIGZpbGw9IiNEMjRBMkYiIGZpbGwtb3BhY2l0eT0iMC4zIi8+PHBhdGggZD0iTTI5LjM2LDM3LjY4TDI5LjM2LDUxLjQzIiBzdHJva2Utd2lkdGg9IjEuMjIzMzgiLz48L2c+PC9zdmc+";
  var ALLB = ['gateway', 'governance', 'threat', 'policy', 'eval'];
  function agIc(id) { return window.__poAgentIcon ? window.__poAgentIcon(id) : ''; }
  function fitAll(root) { [].forEach.call(root.querySelectorAll('.mag svg'), function (svg) { if (svg.__fit) return; try { var b = svg.getBBox(); if (!b.width) return; var z = Math.max(b.width, b.height) + 1.6; svg.setAttribute('viewBox', (b.x + b.width / 2 - z / 2).toFixed(2) + ' ' + (b.y + b.height / 2 - z / 2).toFixed(2) + ' ' + z.toFixed(2) + ' ' + z.toFixed(2)); svg.__fit = 1; } catch (e) {} }); }
  var ST = { a: null, p: null }, E = {};
  function q(s) { return wrap.querySelector(s) || document.querySelector('div.po-mob ' + s); } /* platform-v1: the phone blocks live inside their sections */
  /* the stack's resting (open) look: the desktop intro ends by clearing these */
  function relax() { window.__poPL = null; window.__poPackGap = null; window.__poYaw = null; window.__poClosedLook = null; window.__poCubeDrop = 0; window.__poCubeHold = false; window.__poBurnMode = null; window.__poBurnT0 = null; window.__poDecStyle = null; window.__poDecSvg = null; window.__poWall = 0; window.__poTagShow = ST.a && AG[ST.a] ? AG[ST.a].lit.slice() : null; window.__poGapK = ST.a ? 1 : 1.9; } /* tags only for the selected agent's parts (as on desktop); at rest a wide gap so only the agent layer sits in its crop */ /* layer gap as the desktop sets it when the stack opens (wider while an agent is shown) */
  relax(); setInterval(relax, 500);
  /* numbered overview: the same tags, numbers in place of names */
  var NUM = { 'CONTAINERIZED': '1', 'CONTAINERIZED AGENTS': '1', 'SERVERLESS': '2', 'SERVERLESS AGENTS': '2', 'SAAS & THIRD-PARTY': '3', 'SAAS & THIRD-PARTY AGENTS': '3', 'SAAS': '3', 'SHADOW': '4', 'SHADOW AGENTS': '4', 'ENDPOINT': '5', 'ENDPOINT AGENTS': '5',
    'GATEWAY': '1', 'GOVERNANCE': '2', 'THREAT ENGINE (SLMS)': '3', 'THREAT ENGINE': '3', 'POLICY ENGINE': '4', 'EVAL ENGINE': '5', 'SIEM & SOAR': '1', 'GRC SYSTEM': '2', 'CI/CD PIPELINE': '3' };
  (function numbered() { var cx = q('#artO canvas').getContext('2d'), mt = cx.measureText.bind(cx), ft = cx.fillText.bind(cx); cx.measureText = function (t) { return mt(NUM[t] || t); }; cx.fillText = function (t, a, b, m) { return m == null ? ft(NUM[t] || t, a, b) : ft(NUM[t] || t, a, b, m); }; })();
  var base = { desk: true, noStackNames: true, noOpen: true, drawIn: false, still: true, grey: true, start: 'agents', yaw: 25, layerNames: null, stackNames: null }; /* no layer labels on a phone; null also keeps the desktop review skins (Stack: 2 Net / 3 Box) off these copies */
  function crop(id, top, bot, box) { var m = q('#' + id), s = m.querySelector('.mstage'); top = Math.max(0, Math.round(top)); m.style.height = Math.max(120, Math.round(bot - top)) + 'px'; var dx = box ? Math.round(m.clientWidth / 2 - (box[0] + box[2]) / 2) : 0; s.style.transform = 'translate(' + dx + 'px,' + (-top) + 'px)'; } /* centred on the layer it shows */
  function frame() { try {
      var o = E.O && E.O.layerBox('agents'), os = E.O && E.O.layerBox('systems'); if (o && os) { var oTop = Math.max(0, Math.round(o[1] - 60)); crop('artO', o[1] - 60, Math.max(os[3] + 16, os[1] + 150)); var kb = 0; ['agents', 'plane', 'systems'].forEach(function (id) { var b = E.O.layerBox(id), k = q('.okey[data-l="' + id + '"]'); if (b && k) { var ty = Math.max(Math.round(b[1] + (b[3] - b[1]) * 0.18 - oTop), kb + 10); k.style.top = ty + 'px'; kb = ty + k.offsetHeight; } }); q('#artO').style.minHeight = (kb + 12) + 'px'; /* keys follow their layer but never overlap */ }
      var a = E.A && E.A.layerBox('agents'), ap = E.A && E.A.layerBox('plane'); if (a && ap) crop('artA', a[1] - 80, ST.a ? ap[3] + 60 : a[3] + 14, a);
      var p = E.P && E.P.layerBox('plane'); if (p) crop('artP', p[1] - 70, p[3] + 70, p);
    } catch (e) {} requestAnimationFrame(frame); }
  function mountAll(n) { if (!window.StackExplorerLattice) { if ((n || 0) < 200) setTimeout(function () { mountAll((n || 0) + 1); }, 100); return; }
    /* 2026-11-30 (user): numbered overview stack removed for now; not mounted */
    try { (function () { var SHORT = { 'CONTAINERIZED AGENTS': 'CONTAINERIZED', 'SERVERLESS AGENTS': 'SERVERLESS', 'SAAS & THIRD-PARTY AGENTS': 'SAAS', 'SHADOW AGENTS': 'SHADOW', 'ENDPOINT AGENTS': 'ENDPOINT', 'THREAT ENGINE (SLMS)': 'THREAT ENGINE' }; [q('#artA canvas'), q('#artP canvas')].forEach(function (cv) { var cx = cv.getContext('2d'), mt = cx.measureText.bind(cx), ft = cx.fillText.bind(cx); cx.measureText = function (t) { return mt(SHORT[t] || t); }; cx.fillText = function (t, a, b, m) { return m == null ? ft(SHORT[t] || t, a, b) : ft(SHORT[t] || t, a, b, m); }; }); })(); /* the short tag names the desktop stack shows */
    E.A = StackExplorerLattice.mount(q('#artA .mstage'), Object.assign({}, base, { hideSys: function () { return true; }, onAgentPick: function (id) { setAgent(id); } })); E.A.overview(true, true); E.A.settle(); } catch (e) { console.warn('mob A', e); }
    try { E.P = StackExplorerLattice.mount(q('#artP .mstage'), Object.assign({}, base, { gapK: 1.9, tagShow: ['gateway', 'governance', 'threat', 'policy', 'eval'] })); /* own fixed gap; all five block tags at the desktop positions */ E.P.overview(true, true); E.P.settle(); } catch (e) { console.warn('mob P', e); }
    requestAnimationFrame(frame); }
  function kindIcon(id) { return '<span class="magi"><canvas data-agent-kind="' + id + '" role="img" aria-label="' + (AG[id] ? AG[id].name : id) + '"></canvas></span>'; } /* the same animated agent icon the desktop draws (canvas[data-agent-kind]) */
  function drawA() { var a = ST.a ? AG[ST.a] : null;
    q('#detA').innerHTML = a ? '<div class="detail"><p class="role">Agent type</p><p class="name"><span class="mag" aria-hidden="true">' + agIc(ST.a) + '</span>' + a.name + '</p><p class="tag">' + a.line + '</p><p>' + a.body + '</p><p class="role msolh">Solutions</p><div class="sols is-row">' + a.solx.map(function (s) { return '<a href="/solutions/' + s[1] + '">' + s[0].replace('&', '&amp;') + EXT + '</a>'; }).join('') + '</div></div>' : '';
    q('#lnA').innerHTML = AORDER.map(function (id) { return '<button type="button" class="lk" data-mk="a" data-id="' + id + '" aria-pressed="' + (ST.a === id) + '"><span class="mag" aria-hidden="true">' + agIc(id) + '</span>' + AG[id].link + ARW + '</button>'; }).join('');
    fitAll(wrap); }
  function drawP() { var p = ST.p ? PR[ST.p] : null;
    q('#lnP').innerHTML = PORDER.map(function (id) { return '<button type="button" class="lk" data-mk="p" data-id="' + id + '" aria-pressed="' + (ST.p === id) + '"><img src="' + ICON[id] + '" alt="">' + PR[id].link + ARW + '</button>'; }).join('');
    q('#detP').innerHTML = p ? '<div class="detail under"><p class="role">' + p.role + '</p><p class="name"><img src="' + ICON[ST.p] + '" alt="">' + p.link + '</p><p class="tag">' + p.line + '</p><p>' + p.body + '</p><a class="btn primary" href="/platform/' + ST.p + '">View product</a></div>' : ''; }
  function setAgent(id) { ST.a = id && AG[id] ? id : null; window.__poGapK = ST.a ? 1 : 0.92; if (E.A && E.A.selectAgent) E.A.selectAgent(ST.a); drawA(); }
  function setProd(id) { ST.p = id && PR[id] ? id : null; var hx = ST.p === 'helix'; if (E.P) { E.P.product(hx ? 'helix-all' : ST.p, ST.p ? (hx ? ALLB : SETS[ST.p]) : null); if (E.P.tagHot) E.P.tagHot(ST.p ? (hx ? [] : SETS[ST.p]) : null, !!ST.p); if (E.P.helixWires) E.P.helixWires(false); } drawP(); } /* Helix lights every cube outline, no tags or wires, as on desktop */
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('div.po-mob [data-mk]'); /* platform-v1: blocks moved out of wrap */ if (!b) return; if (b.dataset.mk === 'a') setAgent(ST.a === b.dataset.id ? null : b.dataset.id); else setProd(ST.p === b.dataset.id ? null : b.dataset.id); });
  drawA(); drawP(); mountAll(0);
  (function icons(n) { if (window.__poAgentIcon) { drawA(); return; } if (n < 100) setTimeout(function () { icons(n + 1); }, 100); })(0);
  new MutationObserver(function () { fitAll(wrap); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  /* 2026-11-30 (user): reset button on each phone stack, styled like the desktop replay: clears the pick and replays the stack opening */
  var RS = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8a4.5 4.5 0 1 0 1.4-3.3"/><path d="M3.2 2.6v2.6h2.6"/></svg>';
  [['artA', 'a'], ['artP', 'p']].forEach(function (x) { var m = q('#' + x[0]); if (!m) return; var b = document.createElement('button'); b.type = 'button'; b.className = 'mreset'; b.setAttribute('aria-label', 'Reset'); b.innerHTML = RS; m.appendChild(b);
    b.addEventListener('click', function (e) { e.stopPropagation(); if (x[1] === 'a') { setAgent(null); if (E.A) E.A.overview(true, true); } else { setProd(null); if (E.P) E.P.overview(true, true); } /* same call as the desktop replay: repack, then play the opening again */ }); });
  var rs = document.createElement('style'); rs.textContent = 'html.po-mob .po-mob .btn.primary { background: var(--_color---warm--700, #a83018); border-color: var(--_color---warm--700, #a83018); } html.po-mob .po-mob .mag { width: 24px; height: 24px; flex: none; display: inline-flex; color: #4A4845; } html.po-mob .po-mob .mag svg, html.po-mob .po-mob .lk .mag svg, html.po-mob .po-mob .lk[aria-pressed="true"] .mag svg { width: 100%; height: 100%; display: block; color: #4A4845; transform: none; } html.po-mob .po-mob .name .mag { width: 30px; height: 30px; } html.po-mob .po-mob .name { font-size: 28px; } html.po-mob .po-mob .msolh { margin-top: 22px; } html.po-mob .po-mob .sols.is-row { flex-direction: row; flex-wrap: wrap; column-gap: 22px; row-gap: 8px; margin-top: 10px; } html.po-mob .po-mob .sols.is-row a { color: var(--fg); white-space: nowrap; } html.po-mob .po-mob .detail .btn { display: inline-flex; margin-top: 20px; } html.po-mob .po-mob .mtagsw { margin-top: 24px; } html.po-mob .po-mob .mtagsl { margin: 0 0 12px; font: 400 12px/1 "IBM Plex Mono", monospace; letter-spacing: .1em; text-transform: uppercase; color: var(--accent); } html.po-mob .po-mob .mtags { display: flex; flex-wrap: wrap; gap: 8px; } html.po-mob .po-mob .mtags a { font: 400 12px/1 "IBM Plex Mono", monospace; letter-spacing: .08em; text-transform: uppercase; color: var(--accent); border: 1px solid var(--accent); background: rgba(210,74,47,.08); padding: 8px 12px; text-decoration: none; } html.po-mob .po-mob .mreset { all: unset; box-sizing: border-box; position: absolute; top: 8px; right: 16px; z-index: 3; width: 36px; height: 36px; border: 1px solid #292d29; border-radius: 50%; display: grid; place-items: center; color: #aaaeb0; background: rgba(5,5,5,.7); cursor: pointer; } html.po-mob .po-mob .mreset svg { width: 15px; height: 15px; } html.po-mob .po-mob .mreset:focus-visible { outline: 1px solid #d24a2f; outline-offset: 2px; }'; document.head.appendChild(rs);
  window.__poMob = { E: E, step: function () { for (var k in E) { try { E[k].redraw(); } catch (e) {} } try { var a = E.A.layerBox('agents'), ap = E.A.layerBox('plane'); crop('artA', a[1] - 80, ST.a ? ap[3] + 60 : a[3] + 14, a); var pp = E.P.layerBox('plane'); crop('artP', pp[1] - 70, pp[3] + 70, pp); } catch (e) {} } }; /* debug handle */
})();
/* ===== platform-v3 add-ons (2026-12-10) ===== */

/* 2026-12-07 (user): Helix lights the outline of every control plane cube, with no part tags and no wiring.
   Wraps the stack engine's product calls, so every panel (and the toggle's Original) gets the same Helix view. */
(function hook(n) {
  var L = window.__poStackLat;
  if (!L || !L.product) { if (n < 300) setTimeout(function () { hook(n + 1); }, 100); return; }
  if (L.__hxAll) return; L.__hxAll = true;
  var ALL = ['gateway', 'governance', 'threat', 'policy', 'eval'], hx = false;
  var p = L.product, th = L.tagHot, hw = L.helixWires;
  L.product = function (id, set) { hx = id === 'helix'; return hx ? p.call(L, 'helix-all', ALL) : p.call(L, id, set); }; /* any id but 'helix' keeps the wiring off */
  if (th) L.tagHot = function (ids, solo) { return hx && ids ? th.call(L, [], true) : th.call(L, ids, solo); }; /* solo with no ids = no part tags */
  if (hw) L.helixWires = function () { return hw.call(L, false); };
})(0);

/* platform-v3 (2026-12-02, staging feedback): a calmer left column for the agentic stack.
   Feedback: product names too small; text jumped between sections on click; too much text; too little white space.
   The original panel (.po-nv.is-d) stays in the DOM, hidden, and keeps driving the graphic: these buttons click its
   buttons, and its aria-pressed state (also set when an agent is picked on the cube) drives what this panel shows.
   Fixed layout: two rows of large tabs that never move, then one detail area of fixed height that swaps in place. */
(function () {
  var H = document.documentElement;
  var DEF = { title: 'Trust every agent before it acts.', body: 'Alterion is the runtime control plane for AI agents at the enterprise level.', hint: 'Select an agent type or a product to see how Alterion handles it.' };
  /* 2026-12-07 (user): Andromeda joins the stack. It is the eval product (alterion.ai/platform/andromeda), so it lights the Eval Engine cube.
     It has no button in the original panel, so this panel drives the engine directly for it. */
  var AND = { id: 'andromeda', set: ['eval'], role: 'Autonomous evaluation', name: 'Andromeda', tag: 'Evaluates and improves the entire agent estate, at scale.', mark: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-2.90 -4.90 63.80 63.80\" width=\"100%\" height=\"100%\"><g fill=\"none\" stroke=\"#D24A2F\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M14.26,11.52 L21.83,11.52\"/><path d=\"M35.62,11.52 L43.46,11.52\"/><path d=\"M10.78,15.51 L14.90,25.29\"/><path d=\"M31.73,15.92 L35.79,26.05\"/><path d=\"M37.19,35.46 L33.84,42.16\"/><path d=\"M7.36,3.27L12.76,11.52L7.36,17.02L1.96,11.52Z\" stroke-width=\"1.22338\"/><path d=\"M7.36,3.27L7.36,17.02\" stroke-width=\"1.22338\"/><path d=\"M28.72,3.27L34.12,11.52L28.72,17.02L23.33,11.52Z\" stroke-width=\"1.22338\" fill=\"#D24A2F\" fill-opacity=\"0.3\"/><path d=\"M28.72,3.27L28.72,17.02\" stroke-width=\"1.22338\"/><path d=\"M50.36,3.27L55.76,11.52L50.36,17.02L44.96,11.52Z\" stroke-width=\"1.22338\"/><path d=\"M50.36,3.27L50.36,17.02\" stroke-width=\"1.22338\"/><path d=\"M18.36,22.27L23.76,30.52L18.36,36.02L12.96,30.52Z\" stroke-width=\"1.22338\"/><path d=\"M18.36,22.27L18.36,36.02\" stroke-width=\"1.22338\"/><path d=\"M39.72,22.27L45.12,30.52L39.72,36.02L34.33,30.52Z\" stroke-width=\"1.22338\" fill=\"#D24A2F\" fill-opacity=\"0.3\"/><path d=\"M39.72,22.27L39.72,36.02\" stroke-width=\"1.22338\"/><path d=\"M29.36,37.68L34.76,45.93L29.36,51.43L23.96,45.93Z\" stroke-width=\"1.22338\" fill=\"#D24A2F\" fill-opacity=\"0.3\"/><path d=\"M29.36,37.68L29.36,51.43\" stroke-width=\"1.22338\"/></g></svg>" }, andOn = false;
  /* 2026-12-09 (user): two short sentences under each agent type and each product (facts from the live site and the original panel copy) */
  var BODY = {
    shadow: 'Alterion detects unauthorized agents from the first day they run. Default guardrails limit what they can do until rules are set.',
    containers: 'Agents the enterprise builds are detected by their activity, with no code changes or SDKs. Draco applies policy to every action they take.',
    serverless: 'Agents that run as cloud functions are logged the first time they run. Each one is tied to the team that owns it.',
    saas: 'Agents built into vendor tools are tied to a person or team through the accounts they use. Draco applies policy to everything they reach.',
    endpoints: 'Coding agents and browser AI on employee devices are checked before data leaves. Aquila enforces policy on the device, with no TLS termination.',
    draco: 'Draco finds every agent and governs it at the Gateway. Off-policy actions are blocked in under 100 milliseconds.',
    aquila: 'Aquila checks each agent action on employee devices before it happens. It covers coding agents and browser AI, with no TLS termination.',
    helix: 'Helix uses small language models to judge each agent\u2019s intent and risk. It runs inside the environment and learns the estate over time.',
    andromeda: 'Andromeda runs evaluations on production traffic across the agent estate. Draco governs every agent it tests and holds the policy controls.'
  };
  /* 2026-12-09 (user): short solution names so an agent's links sit on one line */
  var SHORT = { 'shadow-agents': 'Shadow Agent Control', 'agent-estate': 'Agent Estate Control', 'agent-drift': 'Agent Drift Control', 'agent-cost': 'Agent Cost Control', 'risk-and-compliance': 'Risk & Compliance', 'endpoint-security': 'Endpoint Security' }; /* same names as the page's Solutions list */
  function shortSol(s) { var m = (s.h || '').match(/([a-z-]+)\/?(?:[?#].*)?$/); return (m && SHORT[m[1]]) || s.t; }
  /* platform-v4: built-in product marks (Webflow product cards use image assets, so the page has no inline marks to copy) */
  var PM_BUILTIN = {"draco": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-77.2 -75.6 154.4 154.4\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"#D24A2F\" stroke-width=\"3.377\" stroke-linejoin=\"round\"><path fill=\"#050505\" d=\"M-8.62,-16.98 L70.18,19.21 L8.62,65.52 L-70.18,29.34Z\"></path><path d=\"M-8.62,-16.98 L70.18,19.21 L8.62,65.52 L-70.18,29.34Z\" fill=\"#D24A2F\" fill-opacity=\"0.10\" stroke=\"none\"></path><path d=\"M-8.62,-16.98 L70.18,19.21 L8.62,65.52 L-70.18,29.34Z\" fill=\"none\"></path><path d=\"M-8.62,-16.98 L70.18,19.21 L8.62,65.52 L-70.18,29.34 L-8.62,-16.98\"></path><path d=\"M30.78,1.11 L-30.78,47.43\"></path><path d=\"M-39.40,6.18 L39.40,42.36\"></path><path fill=\"#050505\" d=\"M70.18,-5.07 L8.62,41.25 L8.62,20.22 L70.18,-26.10Z\"></path><path d=\"M70.18,-5.07 L8.62,41.25 L8.62,20.22 L70.18,-26.10Z\" fill=\"#D24A2F\" fill-opacity=\"0.09\" stroke=\"none\"></path><path d=\"M70.18,-5.07 L8.62,41.25 L8.62,20.22 L70.18,-26.10Z\" fill=\"none\"></path><path fill=\"#050505\" d=\"M8.62,41.25 L-70.18,5.07 L-70.18,-15.97 L8.62,20.22Z\"></path><path d=\"M8.62,41.25 L-70.18,5.07 L-70.18,-15.97 L8.62,20.22Z\" fill=\"#D24A2F\" fill-opacity=\"0.18\" stroke=\"none\"></path><path d=\"M8.62,41.25 L-70.18,5.07 L-70.18,-15.97 L8.62,20.22Z\" fill=\"none\"></path><path fill=\"#050505\" d=\"M-8.62,-62.29 L70.18,-26.10 L8.62,20.22 L-70.18,-15.97Z\"></path><path d=\"M-8.62,-62.29 L70.18,-26.10 L8.62,20.22 L-70.18,-15.97Z\" fill=\"#D24A2F\" fill-opacity=\"0.30\" stroke=\"none\"></path><path d=\"M-8.62,-62.29 L70.18,-26.10 L8.62,20.22 L-70.18,-15.97Z\" fill=\"none\"></path><path d=\"M30.78,-44.19 L-30.78,2.12\"></path><path d=\"M-39.40,-39.13 L39.40,-2.94\"></path></g></svg>", "helix": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-93.9 -93.9 187.9 187.9\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"#D24A2F\" stroke-width=\"4.110\" stroke-linejoin=\"round\"><path d=\"M-9.13,-2.06 L74.39,36.30 L39.40,-29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"></path><path d=\"M-74.39,47.03 L-9.13,-2.06 L-50.43,-23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"></path><path d=\"M-9.13,-2.06 L39.40,-29.64 L-9.13,-85.39 L-50.43,-23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"></path><path d=\"M-74.39,47.03 L9.13,85.39 L74.39,36.30 L-9.13,-2.06Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"></path><path d=\"M74.39,-47.03 L-9.13,-85.39 L39.40,-29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"></path><path d=\"M-9.13,-85.39 L-74.39,-36.30 L-50.43,-23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"></path><path d=\"M74.39,36.30 L50.43,23.16 L74.39,-47.03 L39.40,-29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.11\" stroke=\"none\"></path><path d=\"M-74.39,47.03 L-50.43,-23.16 L-74.39,-36.30 L-39.40,29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.03\" stroke=\"none\"></path><path d=\"M74.39,36.30 L9.13,85.39 L50.43,23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.09\" stroke=\"none\"></path><path d=\"M9.13,85.39 L-74.39,47.03 L-39.40,29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.14\" stroke=\"none\"></path><path d=\"M-9.13,-85.39 L74.39,-47.03 L9.13,2.06 L-74.39,-36.30Z\" fill=\"#D24A2F\" fill-opacity=\"0.27\" stroke=\"none\"></path><path d=\"M9.13,85.39 L-39.40,29.64 L9.13,2.06 L50.43,23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.20\" stroke=\"none\"></path><path d=\"M9.13,2.06 L74.39,-47.03 L50.43,23.16Z\" fill=\"#D24A2F\" fill-opacity=\"0.18\" stroke=\"none\"></path><path d=\"M-74.39,-36.30 L9.13,2.06 L-39.40,29.64Z\" fill=\"#D24A2F\" fill-opacity=\"0.23\" stroke=\"none\"></path><path d=\"M-9.13,-2.06 L74.39,36.30\"></path><path d=\"M-9.13,-85.39 L74.39,-47.03\"></path><path d=\"M-9.13,-2.06 L39.40,-29.64\"></path><path d=\"M39.40,-29.64 L74.39,-47.03\"></path><path d=\"M-9.13,-85.39 L39.40,-29.64\"></path><path d=\"M39.40,-29.64 L74.39,36.30\"></path><path d=\"M74.39,36.30 L9.13,85.39\"></path><path d=\"M74.39,-47.03 L50.43,23.16\"></path><path d=\"M50.43,23.16 L9.13,85.39\"></path><path d=\"M9.13,85.39 L-74.39,47.03\"></path><path d=\"M9.13,85.39 L-39.40,29.64\"></path><path d=\"M-39.40,29.64 L-74.39,-36.30\"></path><path d=\"M-74.39,47.03 L-9.13,-2.06\"></path><path d=\"M-74.39,-36.30 L-9.13,-85.39\"></path><path d=\"M-74.39,47.03 L-50.43,-23.16\"></path><path d=\"M-50.43,-23.16 L-9.13,-85.39\"></path><path d=\"M-74.39,-36.30 L-50.43,-23.16\"></path><path d=\"M-50.43,-23.16 L-9.13,-2.06\"></path></g></svg>", "aquila": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-25.7 -32.3 51.4 51.4\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"#D24A2F\" stroke-width=\"1.124\" stroke-linejoin=\"round\"><path fill=\"#050505\" d=\"M0.00,10.55 L-23.38,-5.27 L23.38,-5.27Z\"></path><path d=\"M0.00,10.55 L-23.38,-5.27 L23.38,-5.27Z\" fill=\"#D24A2F\" fill-opacity=\"0.060\" stroke=\"none\"></path><path fill=\"#050505\" d=\"M-23.38,-5.27 L23.38,-5.27 L23.38,-23.68 L-23.38,-23.68Z\"></path><path d=\"M-23.38,-5.27 L23.38,-5.27 L23.38,-23.68 L-23.38,-23.68Z\" fill=\"#D24A2F\" fill-opacity=\"0.200\" stroke=\"none\"></path><path d=\"M23.38,-5.27 L23.38,-23.68 M23.38,-23.68 L-23.38,-23.68 M-23.38,-23.68 L-23.38,-5.27\" fill=\"none\"></path><path fill=\"#050505\" d=\"M0.00,-22.09 L-12.99,-2.93 L12.99,-2.93Z\"></path><path d=\"M0.00,-22.09 L-12.99,-2.93 L12.99,-2.93Z\" fill=\"#D24A2F\" fill-opacity=\"0.185\" stroke=\"none\"></path><path d=\"M0.00,-22.09 L-12.99,-2.93 L12.99,-2.93Z\" fill=\"none\"></path><path fill=\"#050505\" d=\"M0.00,-22.09 L0.00,5.86 L-12.99,-2.93Z\"></path><path d=\"M0.00,-22.09 L0.00,5.86 L-12.99,-2.93Z\" fill=\"#D24A2F\" fill-opacity=\"0.336\" stroke=\"none\"></path><path d=\"M0.00,-22.09 L0.00,5.86 L-12.99,-2.93Z\" fill=\"none\"></path><path fill=\"#050505\" d=\"M0.00,-22.09 L12.99,-2.93 L0.00,5.86Z\"></path><path d=\"M0.00,-22.09 L12.99,-2.93 L0.00,5.86Z\" fill=\"#D24A2F\" fill-opacity=\"0.560\" stroke=\"none\"></path><path d=\"M0.00,-22.09 L12.99,-2.93 L0.00,5.86Z\" fill=\"none\"></path><path d=\"M0.00,10.55 L-23.38,-5.27 L-23.38,-23.68 L0.00,-7.86Z\" fill=\"#D24A2F\" fill-opacity=\"0.150\" stroke=\"none\"></path><path d=\"M0.00,10.55 L-23.38,-5.27 L-23.38,-23.68 L0.00,-7.86Z\" fill=\"none\"></path><path d=\"M23.38,-5.27 L0.00,10.55 L0.00,-7.86 L23.38,-23.68Z\" fill=\"#D24A2F\" fill-opacity=\"0.150\" stroke=\"none\"></path><path d=\"M23.38,-5.27 L0.00,10.55 L0.00,-7.86 L23.38,-23.68Z\" fill=\"none\"></path></g></svg>"};
  var PMARK = {};
  /* 2026-12-09 (user): center each agent icon on its own drawing (the shadow glyph sat low in its box) */
  function fit(svg) { if (!svg || svg.__fit) return; try { var b = svg.getBBox(); if (!b.width) return; var s = Math.max(b.width, b.height) + 1.6, cx = b.x + b.width / 2, cy = b.y + b.height / 2; svg.setAttribute('viewBox', (cx - s / 2).toFixed(2) + ' ' + (cy - s / 2).toFixed(2) + ' ' + s.toFixed(2) + ' ' + s.toFixed(2)); svg.__fit = 1; } catch (e) {} }
  /* 2026-12-09 (user): a larger title with its icon beside it (product mark or agent icon) */
  function titleRow(name, icon, kind) { return '<p class="po-calm_title is-lg">' + (icon ? '<span class="po-calm_ticon is-' + kind + '" aria-hidden="true">' + icon + '</span>' : '') + '<span>' + esc(name) + '</span></p>'; }
  function eng() { return window.__poStackLat; }
  function andSet(on) { var L = eng(); andOn = !!on; if (!L) return; if (on) { if (L.product) L.product(AND.id, AND.set); if (L.tagHot) L.tagHot(AND.set, true); if (L.helixWires) L.helixWires(false); window.__poGapK = 1; } else { if (L.product) L.product(null); if (L.tagHot) L.tagHot(null); window.__poGapK = 0.92; } }
  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t || ''; return d.innerHTML; }
  function txt(html, sel) { var d = document.createElement('div'); d.innerHTML = html || ''; var e = d.querySelector(sel); return e ? e.textContent.trim() : ''; }

  function build() {
    var side = q('.po-stack_side'), old = side && q('.po-nv.is-d', side);
    if (!side || !old || q('.po-calm', side)) return !!q('.po-calm', side || document);
    var agents = qa('[data-hx-agent]', old), prods = qa('[data-hx-prod]', old);
    prods.forEach(function (b) { var mk = q('.po-pmark svg', b); if (mk) PMARK[b.getAttribute('data-hx-prod')] = mk.outerHTML; }); PMARK[AND.id] = AND.mark; Object.keys(PM_BUILTIN).forEach(function (k) { if (!PMARK[k]) PMARK[k] = PM_BUILTIN[k]; });
    if (!agents.length || !prods.length) return false;

    var el = document.createElement('div');
    el.className = 'po-calm';
    el.innerHTML =
      '<div class="po-calm_detail" aria-live="polite"><div class="po-calm_card"></div></div>' + /* 2026-12-02 (user): the detail sits at the top and starts on the overview text */
      '<div class="po-calm_group"><p class="po-calm_label">Agent types</p><div class="po-calm_tabs" role="group" aria-label="Agent types">' +
      agents.map(function (b) { return '<button type="button" class="po-calm_tab is-agent" data-calm-agent="' + b.getAttribute('data-hx-agent') + '" aria-pressed="false"><span class="po-calm_mark is-agent" aria-hidden="true"></span>' + esc(b.textContent.trim()) + '</button>'; }).join('') + /* 2026-12-09 (user): agent icons beside the names */
      '</div></div>' +
      '<div class="po-calm_group"><p class="po-calm_label">Products</p><div class="po-calm_tabs is-prods" role="group" aria-label="Products">' +
      prods.map(function (b) { var mk = q('.po-pmark svg', b) || (function () { var d = document.createElement('div'); d.innerHTML = PM_BUILTIN[b.getAttribute('data-hx-prod')] || ''; return d.firstChild; })(); return '<button type="button" class="po-calm_tab is-prod" data-calm-prod="' + b.getAttribute('data-hx-prod') + '" aria-pressed="false">' + (mk ? '<span class="po-calm_mark" aria-hidden="true">' + mk.outerHTML + '</span>' : '') + esc(b.textContent.trim()) + '</button>'; }).join('') +
      '<button type="button" class="po-calm_tab is-prod" data-calm-prod="andromeda" aria-pressed="false"><span class="po-calm_mark" aria-hidden="true">' + AND.mark + '</span>Andromeda</button>' +
      '</div></div>';
    el.setAttribute('data-seg', 'agents');
    var l0 = H.getAttribute('data-calm-l'); el.setAttribute('data-l', l0 === 'a' ? 'a' : 'b');
    side.insertBefore(el, old);
    (function agIcons(n) { if (!window.__poAgentIcon) { if (n < 100) setTimeout(function () { agIcons(n + 1); }, 100); return; }
      qa('.po-calm_mark.is-agent', el).forEach(function (m) { m.innerHTML = window.__poAgentIcon(m.parentNode.getAttribute('data-calm-agent')); fit(m.querySelector('svg')); }); })(0);
    old.classList.add('po-calm-src');

    el.addEventListener('click', function (e) {
      var lab = e.target.closest && e.target.closest('.po-calm_label');
      if (lab && el.getAttribute('data-l') === 'c') { el.setAttribute('data-seg', lab.parentNode.querySelector('.is-prods') ? 'prods' : 'agents'); return; } /* layout C: the labels switch which row shows */
      var b = e.target.closest && e.target.closest('[data-calm-agent],[data-calm-prod]');
      if (!b) return;
      var a = b.getAttribute('data-calm-agent'), p = b.getAttribute('data-calm-prod');
      var y = window.scrollY;
      if (p === AND.id) { /* Andromeda: clear any original-panel pick, then light the Eval Engine */
        var was = andOn, cur = q('[data-hx-agent][aria-pressed="true"],[data-hx-prod][aria-pressed="true"]', old);
        if (cur) cur.click();
        andSet(!was);
        if (window.scrollY !== y) window.scrollTo(0, y);
        setTimeout(sync, 30); return;
      }
      var src = a ? q('[data-hx-agent="' + a + '"]', old) : q('[data-hx-prod="' + p + '"]', old);
      if (!src) return;
      if (andOn) andSet(false);
      src.click();
      if (window.scrollY !== y) window.scrollTo(0, y); /* the panel never moves the page */
      setTimeout(sync, 30);
    });
    new MutationObserver(function () { if (andOn && q('[data-hx-agent][aria-pressed="true"],[data-hx-prod][aria-pressed="true"]', old)) { andOn = false; var L = eng(); if (L && L.product && !q('[data-hx-prod][aria-pressed="true"]', old)) L.product(null); } clearTimeout(el.__t); el.__t = setTimeout(sync, 40); })
      .observe(old, { attributes: true, subtree: true, attributeFilter: ['aria-pressed'] });
    sync();
    return true;
  }

  var shown = null;
  function sync() {
    var el = q('.po-calm'), old = q('.po-calm-src'); if (!el || !old) return;
    var on = q('[data-hx-agent][aria-pressed="true"],[data-hx-prod][aria-pressed="true"]', old);
    var key = on ? (on.hasAttribute('data-hx-agent') ? 'a:' + on.getAttribute('data-hx-agent') : 'p:' + on.getAttribute('data-hx-prod')) : 'none';
    if (andOn) key = 'p:' + AND.id;
    qa('.po-calm_tab', el).forEach(function (t) {
      var k = t.hasAttribute('data-calm-agent') ? 'a:' + t.getAttribute('data-calm-agent') : 'p:' + t.getAttribute('data-calm-prod');
      t.setAttribute('aria-pressed', k === key ? 'true' : 'false');
    });
    if (key !== 'none') el.setAttribute('data-seg', key.charAt(0) === 'a' ? 'agents' : 'prods');
    if (key === shown) return;
    shown = key;
    var card = q('.po-calm_card', el), html;
    if (key === 'none') {
      html = '<p class="po-calm_kicker">Overview</p><p class="po-calm_title is-lg"><span>' + esc(DEF.title.replace(/before it acts\.$/, '')) + '<span class="po-calm_acc">before it acts.</span></span></p><p class="po-calm_body">' + esc(DEF.body) + '</p><p class="po-calm_hint">' + esc(DEF.hint) + '</p>';
    } else if (key.charAt(0) === 'a') {
      var id = key.slice(2), hd = window.__poAgHead ? window.__poAgHead(id) : '';
      var name = txt(hd, '.po-pv_name') || on.textContent.trim(), tag = txt(hd, '.po-pv_tag');
      var by = qa('.po-agprod', old).filter(function (x) { return x.offsetParent !== null || x.closest('[aria-hidden="false"]'); }).map(function (x) { return x.textContent.trim(); });
      by = by.filter(function (v, i) { return by.indexOf(v) === i; });
      var howEl = qa('.po-agtile_text', old).filter(function (x) { return x.offsetParent !== null && !x.classList.contains('is-prods'); })[0];
      var how = BODY[id] || (howEl ? howEl.textContent.replace(/\s+/g, ' ').trim() : '');
      var sols = qa('.po-hx_ext', old).filter(function (x) { return x.offsetParent !== null; }).map(function (x) { return { t: x.textContent.replace(/\(opens in a new tab\)/i, '').trim(), h: x.getAttribute('href') }; }); /* 2026-12-02 (user): the agent's solution links, just below the body text */
      html = '<p class="po-calm_kicker">Agent type</p>' + titleRow(name, window.__poAgentIcon ? window.__poAgentIcon(id) : '', 'agent') + (tag ? '<p class="po-calm_body">' + esc(tag) + '</p>' : '') +
        (how ? '<p class="po-calm_body is-how">' + esc(how) + '</p>' : '') + /* 2026-12-07 (user): no Secured by tags; two or three sentences on how Alterion handles the agent type */
        (sols.length ? '<div class="po-calm_solwrap"><p class="po-calm_kicker">Solutions</p><ul class="po-calm_sols">' + sols.map(function (s) { return '<li><a href="' + esc(s.h) + '" class="po-calm_sol">' + esc(shortSol(s)) + '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5"/></svg></a></li>'; }).join('') + '</ul></div>' : ''); /* 2026-12-02 (user): Secured by first, then a SOLUTIONS eyebrow over the links */
    } else {
      var pid = key.slice(2), pv = pid !== AND.id && window.__poPV ? window.__poPV(pid) : '';
      var pname = pid === AND.id ? AND.name : (txt(pv, '.po-pv_name') || on.textContent.trim()), ptag = pid === AND.id ? AND.tag : txt(pv, '.po-pv_tag'), prole = pid === AND.id ? AND.role : txt(pv, '.po-pv_role');
      html = '<p class="po-calm_kicker">' + esc(prole || 'Product') + '</p>' + titleRow(pname, PMARK[pid], 'prod') + (ptag ? '<p class="po-calm_body">' + esc(ptag) + '</p>' : '') + (BODY[pid] ? '<p class="po-calm_body is-how">' + esc(BODY[pid]) + '</p>' : '') +
        '<div class="po-calm_btn"><div data-component="Button" data-wf--button--button-style="primary" class="button"><div class="button_bg"></div><div aria-hidden="true" class="btn-text">View product</div><a href="/platform/' + pid + '" class="u-link-cover w-inline-block"><div class="u-sr-only">View ' + esc(pname) + '</div></a></div></div>';
    }
    card.classList.remove('is-in');
    setTimeout(function () { card.innerHTML = html; fit(card.querySelector('.po-calm_ticon.is-agent svg')); void card.offsetWidth; card.classList.add('is-in'); }, card.innerHTML ? 140 : 0);
  }


  /* review toggle (prototype only, not for Webflow): layouts A-D of this panel, or the original panel */
  (function fab() {
    if (document.querySelector('.po-calmfab')) return;
    var f = document.createElement('div'); f.className = 'po-calmfab'; f.setAttribute('role', 'group'); f.setAttribute('aria-label', 'Stack panel version');
    f.innerHTML = '<span>Stack panel</span>' + [['b', 'Lists'], ['a', 'Tabs']] /* 2026-12-09 (user): keep Lists (default) and Tabs only */.map(function (x) { return '<button type="button" data-calm-v="' + x[0] + '">' + x[1] + '</button>'; }).join('');
    /* platform-v3: no review bar */
    function set(v) {
      H.classList.toggle('po-calm-off', v === 'old');
      H.setAttribute('data-calm-l', v);
      var p = document.querySelector('.po-calm'); if (p && v !== 'old') p.setAttribute('data-l', v);
      [].forEach.call(f.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-calm-v') === v ? 'true' : 'false'); });
      try { sessionStorage.setItem('po-calm-v2', v); } catch (e) {}
    }
    var v0 = 'b'; /* platform-v3: Lists only */
    set(v0);
    f.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) set(b.getAttribute('data-calm-v')); });
  })();
  (function wait(n) { if (build()) return; if (n < 200) setTimeout(function () { wait(n + 1); }, 100); })(0);
})();


(function () {
  var H = document.documentElement, NS = 'http://www.w3.org/2000/svg', svg = null, host = null, cv = null, mode = 'cross', raf = 0, uid = 0;
  try { mode = 'g1'; /* platform-v3: the icon cage */ } catch (e) {}
  function slabs() { var S = window.__poSlabPoly; return S && S.agents && S.plane && S.systems ? S : null; }
  /* top and bottom faces of a slab from its hexagon outline: back, right, front, left */
  function faces(s) { var p = s.pts, t = p[2][1] - p[1][1], top = [p[0], p[1], [p[3][0], p[3][1] - t], p[5]];
    return { top: top, bot: top.map(function (q) { return [q[0], q[1] + t]; }), hex: p }; }
  function at(q, u, v) { return [0, 1].map(function (k) { return q[0][k] * (1 - u) * (1 - v) + q[1][k] * u * (1 - v) + q[2][k] * u * v + q[3][k] * (1 - u) * v; }); }
  /* columns along the two front edges of the gap (the part that is visible) */
  function cols(n) { var c = [], i; for (i = 0; i < n; i++) c.push([0.08 + 0.84 * i / (n - 1), 0.93]); for (i = n - 2; i >= 0; i--) c.push([0.93, 0.08 + 0.84 * i / (n - 1)]); return c; }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'); }
  function gap(lower, upper, down) { /* lower = slab below (its top face), upper = slab above (its bottom face) */
    var out = [], C, i, k;
    if (mode === 'cross') { C = cols(5); for (i = 0; i < C.length - 1; i++) { out.push(['M' + pts([at(lower.top, C[i][0], C[i][1]), at(upper.bot, C[i + 1][0], C[i + 1][1])]), 1.1, 0.9]); out.push(['M' + pts([at(lower.top, C[i + 1][0], C[i + 1][1]), at(upper.bot, C[i][0], C[i][1])]), 1.1, 0.9]); } }
    else if (mode === 'lattice') { C = cols(7); for (i = 0; i < C.length; i++) { out.push(['M' + pts([at(lower.top, C[i][0], C[i][1]), at(upper.bot, C[i][0], C[i][1])]), 0.8, 0.45]);
        for (k = 1; k <= 2; k++) { if (i + k < C.length) { out.push(['M' + pts([at(lower.top, C[i][0], C[i][1]), at(upper.bot, C[i + k][0], C[i + k][1])]), 0.9, k === 1 ? 0.85 : 0.5]); out.push(['M' + pts([at(lower.top, C[i + k][0], C[i + k][1]), at(upper.bot, C[i][0], C[i][1])]), 0.9, k === 1 ? 0.85 : 0.5]); } } } }
    else if (mode === 'helix') { C = [[0.2, 0.93], [0.6, 0.93], [0.93, 0.93], [0.93, 0.5], [0.93, 0.15]];
      C.forEach(function (c, j) { var a = at(lower.top, c[0], c[1]), b = at(upper.bot, c[0], c[1]), len = a[1] - b[1], r = Math.min(14, Math.abs(len) * 0.09), turns = 1.5, N = 40;
        [0, Math.PI].forEach(function (ph) { var d = []; for (var s = 0; s <= N; s++) { var f = s / N, th = f * turns * Math.PI * 2 + ph + j; d.push([a[0] + r * Math.sin(th), a[1] - len * f + r * 0.35 * Math.cos(th)]); } out.push(['M' + pts(d), 1.1, 0.95]); });
        for (var s = 1; s < 6; s++) { var f = s / 6, th = f * turns * Math.PI * 2 + j; out.push(['M' + pts([[a[0] + r * Math.sin(th), a[1] - len * f + r * 0.35 * Math.cos(th)], [a[0] - r * Math.sin(th), a[1] - len * f - r * 0.35 * Math.cos(th)]]), 0.7, 0.45]); } }); }
    else if (mode === 'flow') { C = cols(6); for (i = 0; i < C.length; i++) { var a2 = at(lower.top, C[i][0], C[i][1]), b2 = at(upper.bot, C[i][0], C[i][1]); out.push(['M' + pts([a2, b2]), 1.2, 0.9, 'is-flow' + (i % 2 ? ' is-down' : '')]); } }
    return out;
  }
  /* swipe-deck designs, drawn in the capture's canvas pixels (review/go/2026-12-09-helix-strands); fitted to the live stack each frame */
  var GD = {"g1": "<g fill=\"none\" stroke-linejoin=\"miter\"> <defs><mask id=\"g1-mS\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"1214\" height=\"1440\"><rect width=\"1214\" height=\"1440\" fill=\"#fff\"/><polygon points=\"600.5,72.0 1125.3,213.3 1125.3,270.0 880.6,573.0 355.8,431.7 355.8,375.0\" fill=\"#000\"/><polygon points=\"600.5,476.3 1125.3,617.6 1125.3,674.3 880.6,977.3 355.8,836.0 355.8,779.3\" fill=\"#000\"/></mask><mask id=\"g1-mD\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"1214\" height=\"1440\"><rect width=\"1214\" height=\"1440\" fill=\"#fff\"/><polygon points=\"422.0,664.9 617.5,422.8 722.4,451.0 722.4,546.0 526.9,788.1 422.0,759.9\" fill=\"#474747\"/><polygon points=\"701.3,579.5 764.7,501.0 1058.0,580.0 1058.0,636.0 994.7,714.5 701.3,635.5\" fill=\"#474747\"/><polygon points=\"569.2,719.9 662.7,604.1 746.6,626.7 746.6,706.7 653.2,822.5 569.2,799.9\" fill=\"#474747\"/><polygon points=\"674.1,747.4 767.1,632.2 851.1,654.8 851.1,734.8 758.1,850.0 674.1,827.4\" fill=\"#474747\"/><polygon points=\"779.0,774.9 871.8,660.1 955.8,682.7 955.8,762.7 863.0,877.5 779.0,854.9\" fill=\"#474747\"/><polygon points=\"422.3,1079.3 520.1,958.1 646.1,992.0 646.1,1077.2 548.2,1198.4 422.3,1164.5\" fill=\"#474747\"/><polygon points=\"579.4,1122.0 677.6,1000.5 803.5,1034.4 803.5,1119.6 705.4,1241.1 579.4,1207.2\" fill=\"#474747\"/><polygon points=\"737.4,1163.8 835.0,1042.9 961.0,1076.8 961.0,1162.0 863.3,1282.9 737.4,1249.0\" fill=\"#474747\"/><polygon points=\"600.5,72.0 1125.3,213.3 1125.3,270.0 880.6,573.0 355.8,431.7 355.8,375.0\" fill=\"#000\"/><polygon points=\"600.5,476.3 1125.3,617.6 1125.3,674.3 880.6,977.3 355.8,836.0 355.8,779.3\" fill=\"#000\"/></mask><mask id=\"g1-mC\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"1214\" height=\"1440\"><rect width=\"1214\" height=\"1440\" fill=\"#fff\"/><polygon points=\"600.5,72.0 1125.3,213.3 1125.3,270.0 880.6,573.0 355.8,431.7 355.8,375.0\" fill=\"#000\"/><polygon points=\"600.5,476.3 1125.3,617.6 1125.3,674.3 880.6,977.3 355.8,836.0 355.8,779.3\" fill=\"#000\"/><polygon points=\"422.0,664.9 617.5,422.8 722.4,451.0 722.4,546.0 526.9,788.1 422.0,759.9\" fill=\"#000\"/><polygon points=\"701.3,579.5 764.7,501.0 1058.0,580.0 1058.0,636.0 994.7,714.5 701.3,635.5\" fill=\"#000\"/><polygon points=\"569.2,719.9 662.7,604.1 746.6,626.7 746.6,706.7 653.2,822.5 569.2,799.9\" fill=\"#000\"/><polygon points=\"674.1,747.4 767.1,632.2 851.1,654.8 851.1,734.8 758.1,850.0 674.1,827.4\" fill=\"#000\"/><polygon points=\"779.0,774.9 871.8,660.1 955.8,682.7 955.8,762.7 863.0,877.5 779.0,854.9\" fill=\"#000\"/><polygon points=\"422.3,1079.3 520.1,958.1 646.1,992.0 646.1,1077.2 548.2,1198.4 422.3,1164.5\" fill=\"#000\"/><polygon points=\"579.4,1122.0 677.6,1000.5 803.5,1034.4 803.5,1119.6 705.4,1241.1 579.4,1207.2\" fill=\"#000\"/><polygon points=\"737.4,1163.8 835.0,1042.9 961.0,1076.8 961.0,1162.0 863.3,1282.9 737.4,1249.0\" fill=\"#000\"/></mask></defs> <polygon points=\"611.7,146.5 1094.5,276.5 892.2,429.9\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"386.6,425.2 611.7,146.5 469.2,540.5\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"611.7,146.5 892.2,429.9 611.7,494.1 469.2,540.5\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mC)\"/> <polygon points=\"1094.5,624.1 611.7,494.1 892.2,429.9\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mC)\"/> <polygon points=\"611.7,494.1 386.6,772.8 469.2,540.5\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mC)\"/> <polygon points=\"1094.5,276.5 1011.9,508.8 1094.5,624.1 892.2,429.9\" fill=\"#D24A2F\" fill-opacity=\"0.042\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"386.6,425.2 469.2,540.5 386.6,772.8 588.9,619.3\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"1094.5,276.5 869.4,555.2 1011.9,508.8\" fill=\"#D24A2F\" fill-opacity=\"0.034\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"869.4,555.2 386.6,425.2 588.9,619.3\" fill=\"#D24A2F\" fill-opacity=\"0.053\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"869.4,555.2 588.9,619.3 869.4,902.8 1011.9,508.8\" fill=\"#D24A2F\" fill-opacity=\"0.076\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"869.4,902.8 1094.5,624.1 1011.9,508.8\" fill=\"#D24A2F\" fill-opacity=\"0.068\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"386.6,772.8 869.4,902.8 588.9,619.3\" fill=\"#D24A2F\" fill-opacity=\"0.087\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <line x1=\"1058.0\" y1=\"614.2\" x2=\"1094.5\" y2=\"624.1\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"950.8\" y1=\"486.1\" x2=\"1045.0\" y2=\"576.5\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"1058.0\" y1=\"589.0\" x2=\"1094.5\" y2=\"624.1\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"1094.5\" y1=\"624.1\" x2=\"1011.9\" y2=\"508.8\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"1011.9\" y1=\"508.8\" x2=\"913.7\" y2=\"540.8\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"913.7\" y1=\"540.8\" x2=\"904.1\" y2=\"543.9\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.28\"/> <line x1=\"839.7\" y1=\"562.0\" x2=\"700.6\" y2=\"593.8\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.28\"/> <line x1=\"700.6\" y1=\"593.8\" x2=\"681.0\" y2=\"598.2\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"681.0\" y1=\"598.2\" x2=\"588.9\" y2=\"619.3\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.28\"/> <line x1=\"588.9\" y1=\"619.3\" x2=\"421.9\" y2=\"746.0\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.28\"/> <line x1=\"421.9\" y1=\"746.0\" x2=\"386.6\" y2=\"772.8\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"386.6\" y1=\"772.8\" x2=\"422.0\" y2=\"729.0\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"399.7\" y1=\"443.5\" x2=\"469.2\" y2=\"540.5\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"469.2\" y1=\"540.5\" x2=\"541.4\" y2=\"517.0\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"386.6\" y1=\"772.8\" x2=\"422.0\" y2=\"673.3\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"427.3\" y1=\"658.2\" x2=\"469.2\" y2=\"540.5\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"469.2\" y1=\"540.5\" x2=\"495.0\" y2=\"469.2\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <rect x=\"1008.7\" y=\"505.6\" width=\"6.4\" height=\"6.4\" fill=\"#050505\" stroke=\"#D24A2F\" stroke-width=\"1.2\" stroke-opacity=\"1\" transform=\"rotate(45 1011.9 508.8)\"/> <rect x=\"585.7\" y=\"616.1\" width=\"6.4\" height=\"6.4\" fill=\"#050505\" stroke=\"#D24A2F\" stroke-width=\"1.2\" stroke-opacity=\"1\" transform=\"rotate(45 588.9 619.3)\"/> <rect x=\"466.0\" y=\"537.3\" width=\"6.4\" height=\"6.4\" fill=\"#050505\" stroke=\"#D24A2F\" stroke-width=\"1.2\" stroke-opacity=\"1\" transform=\"rotate(45 469.2 540.5)\"/> <polygon points=\"611.7,550.8 1094.5,680.8 892.2,834.1\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mC)\"/> <polygon points=\"386.6,829.5 611.7,550.8 469.2,944.8\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mC)\"/> <polygon points=\"611.7,550.8 892.2,834.1 611.7,898.3 469.2,944.8\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mC)\"/> <polygon points=\"1094.5,1028.3 611.7,898.3 892.2,834.1\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mC)\"/> <polygon points=\"611.7,898.3 386.6,1177.0 469.2,944.8\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mC)\"/> <polygon points=\"1094.5,680.8 1011.9,913.0 1094.5,1028.3 892.2,834.1\" fill=\"#D24A2F\" fill-opacity=\"0.042\" stroke=\"none\" mask=\"url(#g1-mC)\"/> <polygon points=\"386.6,829.5 469.2,944.8 386.6,1177.0 588.9,1023.5\" fill=\"#D24A2F\" fill-opacity=\"0.011\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"1094.5,680.8 869.4,959.5 1011.9,913.0\" fill=\"#D24A2F\" fill-opacity=\"0.034\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"869.4,959.5 386.6,829.5 588.9,1023.5\" fill=\"#D24A2F\" fill-opacity=\"0.053\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"869.4,959.5 588.9,1023.5 869.4,1307.0 1011.9,913.0\" fill=\"#D24A2F\" fill-opacity=\"0.076\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"869.4,1307.0 1094.5,1028.3 1011.9,913.0\" fill=\"#D24A2F\" fill-opacity=\"0.068\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <polygon points=\"386.6,1177.0 869.4,1307.0 588.9,1023.5\" fill=\"#D24A2F\" fill-opacity=\"0.087\" stroke=\"none\" mask=\"url(#g1-mD)\"/> <line x1=\"885.0\" y1=\"971.9\" x2=\"1094.5\" y2=\"1028.3\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"950.8\" y1=\"890.3\" x2=\"1094.5\" y2=\"1028.3\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"1094.5\" y1=\"1028.3\" x2=\"1011.9\" y2=\"913.0\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"1011.9\" y1=\"913.0\" x2=\"904.1\" y2=\"948.2\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"839.7\" y1=\"966.3\" x2=\"682.9\" y2=\"1002.1\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"682.9\" y1=\"1002.1\" x2=\"675.1\" y2=\"1003.9\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.28\"/> <line x1=\"675.1\" y1=\"1003.9\" x2=\"645.7\" y2=\"1010.6\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"645.7\" y1=\"1010.6\" x2=\"588.9\" y2=\"1023.5\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.28\"/> <line x1=\"588.9\" y1=\"1023.5\" x2=\"421.9\" y2=\"1150.2\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.28\"/> <line x1=\"421.9\" y1=\"1150.2\" x2=\"386.6\" y2=\"1177.0\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"386.6\" y1=\"1177.0\" x2=\"422.3\" y2=\"1132.9\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"555.7\" y1=\"967.7\" x2=\"607.3\" y2=\"903.7\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"399.7\" y1=\"847.8\" x2=\"469.2\" y2=\"944.8\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"469.2\" y1=\"944.8\" x2=\"600.6\" y2=\"901.9\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"386.6\" y1=\"1177.0\" x2=\"469.2\" y2=\"944.8\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <line x1=\"469.2\" y1=\"944.8\" x2=\"495.0\" y2=\"873.5\" stroke=\"#D24A2F\" stroke-width=\"1.5\" stroke-opacity=\"0.95\"/> <rect x=\"1008.7\" y=\"909.8\" width=\"6.4\" height=\"6.4\" fill=\"#050505\" stroke=\"#D24A2F\" stroke-width=\"1.2\" stroke-opacity=\"1\" transform=\"rotate(45 1011.9 913.0)\"/> <rect x=\"585.7\" y=\"1020.3\" width=\"6.4\" height=\"6.4\" fill=\"#050505\" stroke=\"#D24A2F\" stroke-width=\"1.2\" stroke-opacity=\"1\" transform=\"rotate(45 588.9 1023.5)\"/> <rect x=\"466.0\" y=\"941.6\" width=\"6.4\" height=\"6.4\" fill=\"#050505\" stroke=\"#D24A2F\" stroke-width=\"1.2\" stroke-opacity=\"1\" transform=\"rotate(45 469.2 944.8)\"/> </g>"}, CAP = {"agents": [[600.5, 72], [1125.3, 213.3], [1125.3, 270], [880.6, 573], [355.8, 431.7], [355.8, 375]], "plane": [[600.5, 476.3], [1125.3, 617.6], [1125.3, 674.3], [880.6, 977.3], [355.8, 836], [355.8, 779.3]], "systems": [[600.5, 880.5], [1125.3, 1021.8], [1125.3, 1078.6], [880.6, 1381.6], [355.8, 1240.3], [355.8, 1183.5]]};
  function fit3(a, b) { /* affine from 3 capture points a[] to 3 live points b[] */
    var x1 = a[0][0], y1 = a[0][1], x2 = a[1][0], y2 = a[1][1], x3 = a[2][0], y3 = a[2][1], d = x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2);
    function solve(v1, v2, v3) { return [(v1 * (y2 - y3) + v2 * (y3 - y1) + v3 * (y1 - y2)) / d, (v1 * (x3 - x2) + v2 * (x1 - x3) + v3 * (x2 - x1)) / d, (v1 * (x2 * y3 - x3 * y2) + v2 * (x3 * y1 - x1 * y3) + v3 * (x1 * y2 - x2 * y1)) / d]; }
    var X = solve(b[0][0], b[1][0], b[2][0]), Y = solve(b[0][1], b[1][1], b[2][1]); return [X[0], Y[0], X[1], Y[1], X[2], Y[2]]; }
  function ensure() {
    if (svg && svg.isConnected) return true;
    cv = document.querySelector('.po-stack_alt canvas'); if (!cv) return false; host = cv.parentNode;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'po-hxs'); svg.setAttribute('aria-hidden', 'true'); host.appendChild(svg); return true;
  }
  function on() { var b = document.querySelector('[data-calm-prod="helix"][aria-pressed="true"]') || document.querySelector('.po-calm-src [data-hx-prod="helix"][aria-pressed="true"]'); return !!b && mode !== 'off'; }
  var last = '';
  function draw() {
    raf = requestAnimationFrame(draw);
    if (!ensure()) return; var S = slabs(), act = on(); svg.classList.toggle('is-on', act && !!S); if (!S) return;
    var r = cv.getBoundingClientRect(), hr = host.getBoundingClientRect();
    var key = mode + JSON.stringify(S.plane.pts[0]) + JSON.stringify(S.agents.pts[0]) + JSON.stringify(S.systems.pts[0]) + Math.round(r.width) + Math.round(r.left - hr.left) + Math.round(r.top - hr.top);
    if (key === last) return; last = key;
    svg.style.left = (r.left - hr.left) + 'px'; svg.style.top = (r.top - hr.top) + 'px'; svg.style.width = r.width + 'px'; svg.style.height = r.height + 'px'; svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
    if (GD[mode]) { /* each gap fitted on its own: the upper copy maps agents slab + plane top, the lower copy plane + systems slab */
      var mU = fit3([CAP.agents[0], CAP.plane[1], CAP.plane[5]], [S.agents.pts[0], S.plane.pts[1], S.plane.pts[5]]),
          mL = fit3([CAP.plane[0], CAP.systems[1], CAP.systems[5]], [S.plane.pts[0], S.systems.pts[1], S.systems.pts[5]]);
      function M(m) { return 'matrix(' + m.map(function (v) { return v.toFixed(5); }).join(' ') + ')'; }
      var cid = 'po-hxs-c' + (++uid);
      svg.innerHTML = '<defs><clipPath id="' + cid + 'u" clipPathUnits="userSpaceOnUse"><polygon points="-50,-50 1264,-50 1264,674.3 1125.3,674.3 880.6,977.3 355.8,836 -50,836"/></clipPath>' +
        '<clipPath id="' + cid + 'l" clipPathUnits="userSpaceOnUse"><polygon points="-50,836 355.8,836 880.6,977.3 1125.3,674.3 1264,674.3 1264,1500 -50,1500"/></clipPath></defs>' +
        '<g transform="' + M(mU) + '"><g clip-path="url(#' + cid + 'u)">' + GD[mode] + '</g></g>' +
        '<g transform="' + M(mL) + '"><g clip-path="url(#' + cid + 'l)">' + GD[mode] + '</g></g>'; return; }
    var A = faces(S.agents), P = faces(S.plane), Y = faces(S.systems), id = 'po-hxs-m' + (++uid);
    /* each gap is hidden where the slab above covers it, so strands pass behind that slab */
    var html = '<defs><mask id="' + id + 'a" maskUnits="userSpaceOnUse"><rect x="-50" y="-50" width="' + (r.width + 100) + '" height="' + (r.height + 100) + '" fill="#fff"/><path d="M' + pts(A.hex) + 'Z" fill="#000"/></mask>' +
      '<mask id="' + id + 'b" maskUnits="userSpaceOnUse"><rect x="-50" y="-50" width="' + (r.width + 100) + '" height="' + (r.height + 100) + '" fill="#fff"/><path d="M' + pts(P.hex) + 'Z" fill="#000"/></mask></defs>';
    function g(list, m) { return '<g mask="url(#' + m + ')">' + list.map(function (l) { return '<path d="' + l[0] + '" stroke-width="' + l[1] + '" stroke-opacity="' + l[2] + '"' + (l[3] ? ' class="' + l[3] + '"' : '') + '/>'; }).join('') + '</g>'; }
    svg.innerHTML = html + g(gap(P, A), id + 'a') + g(gap(Y, P, true), id + 'b');
  }
  function fab() {
    var f = document.querySelector('.po-calmfab'); if (!f) return false; if (f.querySelector('[data-hxs-v]')) return true;
    f.insertAdjacentHTML('beforeend', '<span class="sep" aria-hidden="true"></span><span>Helix strands</span>' + [['g1', '#1 · Icon cage'], ['g15', '#15 · Grid traces']] /* 2026-12-09 (user): swipe-deck picks #1 and #15 on the real page; A-D retired */.map(function (x) { return '<button type="button" data-hxs-v="' + x[0] + '">' + x[1] + '</button>'; }).join(''));
    function set(v, pick) { mode = v; last = ''; [].forEach.call(f.querySelectorAll('[data-hxs-v]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-hxs-v') === v ? 'true' : 'false'); }); try { sessionStorage.setItem('po-hxs-v', v); } catch (e) {}
      if (pick) { var hb = document.querySelector('[data-calm-prod="helix"]'); if (hb && hb.getAttribute('aria-pressed') !== 'true') hb.click(); } }
    set(mode, false);
    f.addEventListener('click', function (e) { var b = e.target.closest('[data-hxs-v]'); if (b) { e.stopPropagation(); set(b.getAttribute('data-hxs-v'), true); } });
    return true;
  }
  (function wait(n) { if (true) { draw(); return; } if (n < 200) setTimeout(function () { wait(n + 1); }, 100); })(0);
})();


/* platform-v3: What we do agent tags open that agent in the stack */
document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-wwd-agent]'); if (!a) return; e.preventDefault();
  var st = document.querySelector('#tech-stack'); if (st) st.scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(function () { var b = document.querySelector('[data-calm-agent="' + a.getAttribute('data-wwd-agent') + '"]'); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); }, 700); });
