/* Alterion control plane pocket (About hero). The platform overview's lattice engine (stack-explorer-lattice.js), control plane layer only, packet running.
   Usage: <div style="position:absolute;inset:0"><canvas data-cp-pocket aria-hidden="true" style="display:block;width:100%;height:100%"></canvas></div> inside a positioned frame, then load this file. */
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
  var BLOCKS = [[8, 10, 20, 80, 20, 'Gateway'], [36, 10, 56, 26, 12, 'Governance'], [36, 52, 16, 38, 17, 'Threat Engine (SLMs)'], [56, 52, 16, 38, 17, 'Policy Engine'], [76, 52, 16, 38, 17, 'Eval Engine']]; /* taller since 2026-10-21: each block hosts a scene */ // names as in the source diagram
  var SYS = [[8, 30, 24, 40, 18, 'SIEM & SOAR'], [38, 30, 24, 40, 18, 'GRC System'], [68, 30, 24, 40, 18, 'CI/CD Pipeline']];
  var BLOCK_IDS = ['gateway', 'governance', 'threat', 'policy', 'eval'], SYS_IDS = ['siem', 'grc', 'cicd'];
  var WHITE = '#EDEDEA', SIG = '#FF7A4A', SIGH = '#FFB08A';

  function mix(a, b, t) {
    var pa = [1, 3, 5].map(function (i) { return parseInt(a.slice(i, i + 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b.slice(i, i + 2), 16); });
    return '#' + pa.map(function (v, i) { var x = Math.round(v + (pb[i] - v) * t).toString(16); return x.length < 2 ? '0' + x : x; }).join('');
  }
  function mount(root, opts) {
    opts = opts || {};
    var canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
    var ALL = !!opts.all || !!opts.only; var ONLY = opts.only || null; /* only: one layer by itself, for review figures (2026-10-21) */ /* print/figure mode: every layer lit, pulled apart, every tag up, no motion */
    var reduce = ALL || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var hoverItem = null, pinned = null, items = []; /* hoverable parts of the layer in view: zones, blocks */
    var focus = opts.start || 'agents', hover = null, W = 0, H = 0, dpr = 1, F = null, clock = 0, hits = [];
    var cur = { fz: Z[focus] }, tgt = {}, cur_sl = {};
    /* intro: the whole stack, compact and lit, until the section is first seen; then the lower layers sink and the camera settles on the focused one */
    var ov = reduce ? 0 : 1, introT0 = null, INTRO = 1900;
    /* solution view (2026-10-21): a Solutions chip pulls the camera back to the whole stack, lights the parts that solution uses
       in the order the data travels and dims the rest. sol = { partId: delay in s } or null; sv eases 0 (layer view) to 1 (solution view) */
    var sol = null, sv = 0, solT0 = 0, PARTS = ZONES.map(function (z) { return z[5]; }).concat(BLOCK_IDS, SYS_IDS);
    PARTS.forEach(function (id) { cur_sl[id] = 0; });
    function inSol(id) { return !!sol && sol[id] != null; }
    function slOf(id) { return cur_sl[id] || 0; }
    function dimOf(id) { return sol && !inSol(id) ? 1 - 0.72 * sv : 1; } /* parts the solution doesn't use fade back */
    function layerLit(id) { var list = id === 'agents' ? ZONES.map(function (z) { return z[5]; }) : id === 'plane' ? BLOCK_IDS : SYS_IDS; return list.some(inSol); }
    /* camera: yaw turns the stack about its center (45 = a corner toward you, 0 = an edge toward you). The "flat 3D" view adds
       light perspective (the far edge narrows) and looks down a little more steeply, so a face-on stack still reads as a floor going away from you */
    var YC, YS, DEP = 0.7071, ZH = 1, PK = 0, EL0 = 35.264 * Math.PI / 180;
    var SV_MODE = opts.solView || 'explode', F3 = 1, SLABA = 1, LASTSOL = null; /* solution view (2026-10-21): 'explode' spreads the stack and fades the slabs, 'flow' crossfades to a flat three-row diagram */
    function setYaw(deg, persp) { var a = (deg == null ? 45 : deg) * Math.PI / 180, el = (persp ? 44 : 35.264) * Math.PI / 180; EL0 = el; YC = Math.cos(a); YS = Math.sin(a); DEP = 1.2247 * Math.sin(el); ZH = 1.2247 * Math.cos(el); PK = persp ? 0.0042 : 0; }
    setYaw(opts.yaw, opts.persp);
    function gap() { if (ALL) return opts.allGap || 1.55; var g = 0.42 + 0.58 * (1 - ov); return g + ((SV_MODE === 'explode' ? 1.02 : 0.64) - g) * sv * (1 - ov); } /* the solution view keeps the layers a little apart so every part reads */ // how far apart the layers sit (1 = the explored stack)
    function zOf(z) { return Z.agents - (Z.agents - z) * gap(); }
    IDS.forEach(function (id) { cur['on_' + id] = id === focus ? 1 : 0; cur['hov_' + id] = 0; cur['pop_' + id] = 0; });

    function fit() {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
      if (!PK) { var elv = EL0 - (SV_MODE === 'explode' ? 0.17 * sv : 0); DEP = 1.2247 * Math.sin(elv); ZH = 1.2247 * Math.cos(elv); } /* exploded: the camera drops a little so the gaps read */
      F3 = SV_MODE === 'flow' ? 1 - sv : 1; SLABA = SV_MODE === 'explode' ? 1 - 0.85 * sv : 1;
      var spread = Math.abs(YC) + Math.abs(YS), wU = S * 1.2247 * spread, hP = S * DEP * spread; // the plane's width and depth on screen at this angle
      var kF = Math.min((W - 24) / wU, (H * 0.8) / (hP + 20)) * (opts.focusScale || 0.84); // one plane fills most of the stage, with room left on each side so it never runs into the panel (2026-10-21)
      var hAll = hP + (Z.agents - Z.systems) * gap() * ZH + 40, kA = Math.min((W - 24) / wU, (H * 0.9) / hAll); // the whole stack fits
      var V = Math.max(ov, sv), k = kF + (kA - kF) * V, zF = zOf(cur.fz), zMid = (zOf(Z.agents) + zOf(Z.systems)) / 2 + 14, zc = zF + (zMid - zF) * V, yc0 = 0.47 + ((opts.tagCfg && opts.tagCfg.drop) || 0) / 100, yc = yc0 + (0.5 - yc0) * ov + (0.515 - yc0) * Math.max(0, V - ov); /* V: the intro or the solution view, both show the whole stack */ // drop: lowers the focused layer in the frame, to give its tag room above
      if (ALL) { k = Math.min((W - 24) / wU, (H * 0.94) / (hAll + 30)); zc = zMid; yc = 0.54; }
      if (ONLY) { k = Math.min((W - 40) / wU, (H * 0.86) / (hP + 34)); zc = zOf(Z[ONLY]); yc = 0.56; } /* one layer fills the frame */ /* all layers: fit the whole pulled-apart stack, with room above for the top layer's tags */
      if (PK) k *= 0.9; // room for the near edge, which perspective widens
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
      if (dots) { ctx.fillStyle = '#E8543A'; for (var a = 0; a <= n; a++) for (var b = 0; b <= n; b++) { if ((a === 0 || a === n) && (b === 0 || b === n)) continue; var q = P(S * a / n, S * b / n, z); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1.3, 0.42 * F.k) * DOTK, 0, 7); ctx.fill(); } } // dots on every crossing, edges too, not the corners
      ctx.restore();
    }
    function sideLattice(z, n, col, alpha, thk) { var T = thk || T0; // the two visible sides: a post at every grid line, a rail through the middle
      ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = 0.9;
      var sx = !PK ? S : null, k; // the right side faces the camera at the angled views (with perspective the sides are near edge-on)
      for (k = 1; k < n; k++) line([S * k / n, S, z], [S * k / n, S, z + T]); // front side
      line([0, S, z + T / 2], [S, S, z + T / 2]);
      if (sx != null) { for (k = 1; k < n; k++) line([S, S * k / n, z], [S, S * k / n, z + T]); line([S, 0, z + T / 2], [S, S, z + T / 2]); } // right side
      ctx.restore();
    }
    /* your existing tools, tunable from the review page (2026-10-21): block height, fill, orange tint, edge brightness, plate brightness, plate lattice */
    var SYSS = { h: 18, fill: 1, tint: 0, edge: 0.33, plate: 0, lat: 0.9 }; if (opts.sys) for (var sk in opts.sys) SYSS[sk] = opts.sys[sk];
    function hexA(hex, a) { return 'rgba(' + [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16); }).join(',') + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')'; }
    /* the control plane, tunable from the review page (2026-10-21): the slab the cubes sit on (tone, fill, lattice, density, dots, side weave, edge, thickness) and the cubes (height, edge) */
    var PL = { tone: 0.11, fill: 1, lat: 0.31, n: 12, dot: 0, side: 1, edge: 0, th: 12, hs: 1, cedge: 0.8 }; /* picked on the review page, 2026-10-21 */ if (opts.plane) for (var pk2 in opts.plane) PL[pk2] = opts.plane[pk2];
    var DOTK = 1, TOOL_CASES = opts.toolCases !== false /* your existing tools in the control plane's unlit style (2026-10-21) */, AGENT_CASES = opts.agentCases !== false; var AGENT_FORMS = opts.agentForms || { containers: 'nested', serverless: 'echo', saas: 'window', shadow: 'ghost', endpoints: 'plinth' }; /* picked 2026-10-22 */ /* agent zones as orange cases with an object inside (2026-10-21) */
    /* the control plane starts in dark greys and warms to its orange the first time it is shown (2026-10-21); figures (all/only) are always warm */
    var BWARM = {}, BRISE = {}, SEQ = null, EP = null; /* EP: the Eval engine's own loop, it dips to inactive and back every few seconds (2026-10-22) */ /* each control plane cube warms on its own: on the first visit one after another, in step with the panel (2026-10-21) */
    var WARM = (ALL || opts.warm) ? 1 : 0, revealed = WARM === 1, offC = document.createElement('canvas'), offX = offC.getContext('2d');
    function greyLayer(fn) { /* the slab the cubes sit on: always the deep grey of the unlit plane, never warmed (2026-10-21) */
      if (!('filter' in ctx)) { fn(); return; }
      if (offC.width !== canvas.width || offC.height !== canvas.height) { offC.width = canvas.width; offC.height = canvas.height; }
      var main = ctx; offX.setTransform(1, 0, 0, 1, 0, 0); offX.clearRect(0, 0, offC.width, offC.height); offX.setTransform(dpr, 0, 0, dpr, 0, 0); offX.globalAlpha = 1; offX.filter = 'none';
      ctx = offX; try { fn(); } finally { ctx = main; }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = F3; ctx.filter = 'grayscale(1) brightness(0.4)'; ctx.drawImage(offC, 0, 0); ctx.restore();
    }
    BLOCK_IDS.forEach(function (id) { BWARM[id] = WARM; BRISE[id] = false; });
    function warmLayer(fn, W0, rising) { if (W0 == null) W0 = WARM; if (rising == null) rising = revealed;
      if (W0 >= 0.999 || !('filter' in ctx)) { fn(); return; } /* no canvas filters (older Safari): draw it in colour */
      if (offC.width !== canvas.width || offC.height !== canvas.height) { offC.width = canvas.width; offC.height = canvas.height; }
      var main = ctx; offX.setTransform(1, 0, 0, 1, 0, 0); offX.clearRect(0, 0, offC.width, offC.height); offX.setTransform(dpr, 0, 0, dpr, 0, 0); offX.globalAlpha = 1; offX.filter = 'none';
      ctx = offX; try { fn(); } finally { ctx = main; }
      var w = W0 < 0.5 ? 4 * W0 * W0 * W0 : 1 - Math.pow(-2 * W0 + 2, 3) / 2, bump = rising ? Math.sin(Math.PI * w) * w : 0; /* eased, with a flare near the end of the warm-up */
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = F3;
      ctx.filter = 'grayscale(' + (1 - w).toFixed(3) + ') brightness(' + (0.4 + 0.6 * w + 0.55 * bump).toFixed(3) + ') saturate(' + (1 + 0.5 * bump).toFixed(3) + ')' + (bump > 0.02 ? ' drop-shadow(0 0 ' + (22 * bump * dpr).toFixed(1) + 'px rgba(232,84,58,' + (0.75 * bump).toFixed(3) + '))' : '');
      ctx.drawImage(offC, 0, 0); ctx.restore();
    }
    function plate(id, z, on) {
      if (id === 'plane' || (id === 'agents' && AGENT_CASES) || (id === 'systems' && TOOL_CASES)) { var hvP = cur['hov_' + id], /* the agent estate shares the control plane's slab (2026-10-21) */ litP = Math.max(on, hvP), th = PL.th, zb = z + T - th, fP = PL.fill, tP = PL.tone, nP = Math.max(2, Math.round(PL.n));
        box(0, 0, S, S, zb, th, hexA(mix('#4A1A12', '#C33A24', tP), fP), hexA(mix('#3A140E', '#A83018', tP), fP), hexA(mix('#2D100B', '#8A2614', tP), fP), mix('#7A2412', '#FF7A4A', PL.edge * (0.45 + 0.55 * litP)));
        DOTK = PL.dot; lattice(z + T, nP, '#D24A2F', PL.lat, PL.dot > 0.01); DOTK = 1; sideLattice(zb, nP, '#D24A2F', PL.lat * PL.side, th); return; }
      if (id === 'systems') { var hvS = cur['hov_' + id], eS = mix('#2E302E', '#8E8B86', Math.max(on * 0.5, hvS)), pb = SYSS.plate;
        box(0, 0, S, S, z, T, mix('#111211', '#3A3D3A', pb), mix('#0B0C0B', '#2A2C2A', pb), mix('#090A09', '#222422', pb), eS);
        lattice(z + T, 12, '#4A4C48', SYSS.lat, false); sideLattice(z, 12, '#4A4C48', SYSS.lat * 0.8); return; }
      var orange = id === 'plane', hv = cur['hov_' + id];
      var edge = orange ? mix('#7A2412', '#E8543A', 0.35 + 0.65 * Math.max(on, hv)) : mix('#2E302E', '#8E8B86', Math.max(on * 0.5, hv));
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


    /* ---- control plane pockets (2026-10-21) ----
       Each block is a case: an opaque dark floor and back walls (the plane's lattice never shows through), a small scene inside,
       and tinted front glass. One packet runs a fixed route on a shared clock: down from an agent zone into the Gateway,
       through its gates, across to the Threat engine (scanned), the Policy engine (allowed, or stopped at the wall), and on to
       Governance, where it lands as a record. The Eval engine runs its own test loop. */
    var MOTION = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), CYC = 5.2, STILL = !!opts.still; /* still: the objects at rest, no data moving (review figures) */
    var PK_ = { hot: '#FF7A4A', glow: '#FFB08A', dim: 'rgba(232,84,58,0.55)', wall: '#0E0E0D', wall2: '#0B0B0A', floor: '#080808' }; /* near-black cases, like the product cards' ground */
    function lerp3(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
    function along(pts, u) { var n = pts.length - 1, f = Math.max(0, Math.min(0.9999, u)) * n, i = Math.floor(f); return lerp3(pts[i], pts[i + 1], f - i); }
    function seg(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
    function pclock() { return STILL ? 0.95 : MOTION ? clock : 2.3; } /* 0.95 s into the cycle: between packets, every block at rest */ /* reduced motion: one still frame, the packet inside the Threat engine */
    function hero(zTop) { /* the packet between blocks: down a lane into the Gateway, then the short hops from port to port */
      var c = pclock(), n = Math.floor(c / CYC), t = c - n * CYC, zone = n % 5, flag = n % 3 === 2;
      if (t < 0.8) return { at: 'lane', u: t / 0.8, zone: zone, n: n, flag: flag };
      if (t >= 1.4 && t < 1.6) return { at: 'hop', p: lerp3([28, 71, zTop + 5], [36, 71, zTop + 4.5], seg(t, 1.4, 1.6)), n: n, flag: false };
      if (t >= 2.6 && t < 2.75) return { at: 'hop', p: lerp3([52, 71, zTop + 4.5], [56, 71, zTop + 4], seg(t, 2.6, 2.75)), n: n, flag: flag };
      if (!flag && t >= 3.85 && t < 3.95) return { at: 'hop', p: lerp3([64, 52, zTop + 4], [64, 36, zTop + 3], seg(t, 3.85, 3.95)), n: n, flag: false };
      return { at: 'rest', n: n, flag: flag };
    }
    function packet(p, flag, a) { var q = P(p[0], p[1], p[2]), r = Math.max(2.6, 1.05 * F.k); ctx.save(); ctx.globalAlpha *= (a == null ? 1 : a);
      ctx.fillStyle = flag ? '#FF4A2A' : PK_.hot; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill();
      ctx.strokeStyle = PK_.glow; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(q[0], q[1], r * (flag ? 2.2 : 1.7), 0, 7); ctx.globalAlpha *= 0.6; ctx.stroke(); ctx.restore(); }
    var WALL_A = opts.wallAlpha == null ? 0.34 : opts.wallAlpha; /* picked 2026-10-21 */ /* the cases' wall and floor opacity (review slider) */
    function caseBlock(b, z0, hv, on, inner) { /* orange walls and floor, the object inside, open top */
      var x = b[0], y = b[1], w = b[2], d = b[3], h = b[4], X = x + w, Y = y + d, Z = z0 + h, edge = hv ? '#FF7A4A' : mix('#7A2412', '#FF7A4A', PL.cedge), wall = 'rgba(195,58,36,' + WALL_A.toFixed(3) + ')';
      ctx.lineWidth = 1; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(232,84,58,0.28)';
      poly([[x, y, z0], [X, y, z0], [X, Y, z0], [x, Y, z0]]); ctx.fillStyle = wall; ctx.fill();
      poly([[x, y, z0], [X, y, z0], [X, y, Z], [x, y, Z]]); ctx.fillStyle = wall; ctx.fill(); ctx.stroke();
      poly([[x, y, z0], [x, Y, z0], [x, Y, Z], [x, y, Z]]); ctx.fill(); ctx.stroke(); /* back walls */
      ctx.save(); ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; inner(x, y, w, d, z0, h); ctx.restore(); /* the scene draws a little heavier than the case */
      ctx.strokeStyle = edge; ctx.lineWidth = 1;
      poly([[x, Y, z0], [X, Y, z0], [X, Y, Z], [x, Y, Z]]); ctx.fillStyle = wall; ctx.fill(); ctx.stroke();
      if (!PK) { poly([[X, y, z0], [X, Y, z0], [X, Y, Z], [X, y, Z]]); ctx.fillStyle = wall; ctx.fill(); ctx.stroke(); } /* front walls */
      poly([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]); ctx.stroke(); /* the top stays open */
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
    function fa(a) { return 'rgba(232,84,58,' + Math.max(0, a).toFixed(3) + ')'; }
    function hot(a) { return 'rgba(255,122,74,' + Math.max(0, a).toFixed(3) + ')'; }
    function gbox(x, y, w, d, z0, h, o) { /* glass volume in the product-card style */
      o = o || {}; var a = o.a == null ? 0.2 : o.a, X = x + w, Y = y + d, Z = z0 + h, ed = o.edge || '#E8543A';
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = o.lw || 1.2; if (o.dash) ctx.setLineDash(o.dash);
      ctx.strokeStyle = 'rgba(232,84,58,0.35)';
      poly([[x, y, z0], [X, y, z0], [X, Y, z0], [x, Y, z0]]); ctx.fillStyle = fa(a * 0.5); ctx.fill();
      poly([[x, y, z0], [X, y, z0], [X, y, Z], [x, y, Z]]); ctx.fillStyle = fa(a * 0.55); ctx.fill(); ctx.stroke();
      poly([[x, y, z0], [x, Y, z0], [x, Y, Z], [x, y, Z]]); ctx.fillStyle = fa(a * 0.55); ctx.fill(); ctx.stroke();
      var fy = [[x, Y, z0], [X, Y, z0], [X, Y, Z], [x, Y, Z]], fx = [[X, y, z0], [X, Y, z0], [X, Y, Z], [X, y, Z]], tp = [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]];
      poly(tp); ctx.fillStyle = o.top || fa(a * 0.8); ctx.fill(); poly(fy); ctx.fillStyle = fa(a * 1.25); ctx.fill(); poly(fx); ctx.fillStyle = fa(a * 1.6); ctx.fill();
      if (o.grid) { var n = o.grid, i; ctx.setLineDash([]); ctx.strokeStyle = 'rgba(210,74,47,0.7)'; ctx.lineWidth = 0.8;
        for (i = 1; i < n[0]; i++) { var gx = x + w * i / n[0]; line([gx, y, Z], [gx, Y, Z]); line([gx, Y, z0], [gx, Y, Z]); }
        for (i = 1; i < n[1]; i++) { var gy = y + d * i / n[1]; line([x, gy, Z], [X, gy, Z]); line([X, gy, z0], [X, gy, Z]); }
        for (i = 1; i < (n[2] || 1); i++) { var gz = z0 + h * i / n[2]; line([x, Y, gz], [X, Y, gz]); line([X, y, gz], [X, Y, gz]); }
        if (o.dots) { ctx.fillStyle = '#E8543A'; for (var u = 1; u < n[0]; u++) for (var v = 1; v < n[1]; v++) { var q = P2(x + w * u / n[0], y + d * v / n[1], Z); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1, 0.2 * KK), 0, 7); ctx.fill(); } }
        if (o.dash) ctx.setLineDash(o.dash); }
      if (o.inset) { var t = o.inset; ctx.strokeStyle = 'rgba(232,84,58,0.85)'; ctx.lineWidth = 1; poly([[x + t, y + t, Z], [X - t, y + t, Z], [X - t, Y - t, Z], [x + t, Y - t, Z]]); ctx.stroke(); }
      ctx.lineWidth = o.lw || 1.2; ctx.strokeStyle = ed; [tp, fy, fx].forEach(function (f) { poly(f); ctx.stroke(); }); ctx.restore();
    }
    function packet(p, o) { o = o || {}; var q = P2(p[0], p[1], p[2]), r = Math.max(2.2, (o.r || 0.32) * KK); ctx.save(); ctx.globalAlpha *= (o.a == null ? 1 : o.a);
      ctx.fillStyle = o.risky ? '#FF3B22' : '#FF7A4A'; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill(); ctx.strokeStyle = o.risky ? '#E8543A' : '#E8543A'; ctx.globalAlpha *= 0.55; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(q[0], q[1], r * 1.9, 0, 7); ctx.stroke(); ctx.restore(); }
    function trail(pts, u, len, a) { var n = 10; ctx.save(); ctx.lineCap = 'round'; for (var i = 0; i < n; i++) { var u0 = u - len * i / n, u1 = u - len * (i + 1) / n; if (u1 < 0) break; var A = P2.apply(0, along(pts, u0)), Bq = P2.apply(0, along(pts, u1)); ctx.strokeStyle = hot((a || 1) * (1 - i / n) * 0.8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); } ctx.restore(); }
    function tet(x, y, z, r, spin, col, a) { var c = P2(x, y, z), rr = r * KK * 0.5, V = [[0, -1.7], [1.1 * Math.cos(spin), 0.4], [-1.1 * Math.cos(spin), 0.4], [0.5 * Math.sin(spin), 0.05]].map(function (v) { return [c[0] + v[0] * rr, c[1] + v[1] * rr]; });
      ctx.save(); ctx.globalAlpha *= (a == null ? 1 : a); ctx.strokeStyle = col || '#E8543A'; ctx.lineWidth = 1.4; ctx.lineJoin = 'round'; ctx.beginPath(); [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]].forEach(function (e) { ctx.moveTo(V[e[0]][0], V[e[0]][1]); ctx.lineTo(V[e[1]][0], V[e[1]][1]); }); ctx.stroke();
      ctx.fillStyle = fa(0.35); ctx.beginPath(); ctx.moveTo(V[0][0], V[0][1]); ctx.lineTo(V[1][0], V[1][1]); ctx.lineTo(V[2][0], V[2][1]); ctx.closePath(); ctx.fill(); ctx.restore(); }
    function ellipse(cx, cy, z, rx, ry, a0, a1) { var pts = [], n = 48; for (var i = 0; i <= n; i++) { var t = a0 + (a1 - a0) * i / n; pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t), z]); } path(pts); }

      var packet0 = packet, trail0 = trail; packet = function (p, o) { if (!idle && !STILL) packet0(p, o); }; trail = function (a, b, c, d) { if (!idle && !STILL) trail0(a, b, c, d); };
      function cyc(T) { var r = cycFn(T); idle = !!r.idle; return r; }
    var D = {
      gateway: { a: function () {
        var Z = [5.5, 10.5, 15.5], holes = [[10, 25, 40, 55, 70], [17, 47, 70], [32, 61]], ENTRY = [10, 25, 40, 55, 70], EXIT = [BW, 61, 5], lit = {};
        var routes = ENTRY.map(function (ye, i) { var h1 = holes[1][Math.min(2, Math.round(i * 2 / 4))], h2 = holes[2][i < 3 ? 0 : 1];
          return [[10, ye, BH + 4], [10, ye, Z[2] + 0.6], [10, ye, Z[2] - 0.2], [10, h1, Z[1] + 0.6], [10, h1, Z[1] - 0.2], [10, h2, Z[0] + 0.6], [10, h2, Z[0] - 0.2], [10, h2, 1.5], [10, 61, 1.5], EXIT]; });
        var t = reduce ? 1.3 : clock, Pk = STILL ? [] : [0, 1, 2, 3, 4].map(function (i) { return { i: i, u: (t / 4.2 + i * 0.2 + (i % 2) * 0.07) % 1 }; });
        Pk.forEach(function (p) { var pos = along(routes[p.i], ease(p.u)); Z.forEach(function (z, L) { if (Math.abs(pos[2] - z) < 1.6) lit[L + ':' + Math.round(pos[1])] = 1; }); });
        gbox(4, 2, 12, BD - 4, 0, 1, { a: 0.14, grid: [3, 16, 1], dots: true }); gbox(7.5, 4, 5, 57, 1, 1, { a: 0.3, grid: [1, 8, 1] }); gbox(7.5, 59, 12.5, 4, 1, 1, { a: 0.4, grid: [3, 1, 1] });
        Z.forEach(function (z, L) { gbox(2.5, 2.5, BW - 5, BD - 5, z - 0.6, 1.2, { a: 0.16 + 0.04 * L, grid: [4, 14, 1], dots: L === 2 });
          holes[2 - L].forEach(function (hy) { var on = Object.keys(lit).some(function (key) { var s = key.split(':'); return +s[0] === L && Math.abs(+s[1] - hy) < 3; });
            ctx.save(); ctx.strokeStyle = on ? '#E8543A' : '#E8543A'; ctx.lineWidth = on ? 2 : 1.2; poly([[7, hy - 3, z + 0.6], [13, hy - 3, z + 0.6], [13, hy + 3, z + 0.6], [7, hy + 3, z + 0.6]]); ctx.fillStyle = on ? hot(0.45) : 'rgba(232,84,58,0.14)'; ctx.fill(); ctx.stroke(); ctx.restore(); }); });
        Pk.forEach(function (p) { var e = ease(p.u); trail(routes[p.i], e, 0.06); packet(along(routes[p.i], e), { a: p.u > 0.94 ? (1 - p.u) / 0.06 : 1 }); });
      } },

      threat: {
        a: function () { /* sensor sheets */
          var C = cyc(3), route = [[-3, 19, 4], [BW + 3, 19, 4]], pos = along(route, C.u), sy = 2 + (BD - 4) * ((reduce ? 0.5 : clock * 0.35) % 1), caged = C.risky && C.u > 0.5;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.12, grid: [4, 10, 1], dots: true });
          [6.5, 9.5, 12.5, 15].forEach(function (z, L) { gbox(2, 2, BW - 4, BD - 4, z - 0.4, 0.8, { a: 0.12 + 0.03 * L, grid: [4, 10, 1] });
            var col = pos[0] > 0.5 && pos[0] < BW - 0.5 ? Math.max(0, 1 - Math.abs(pos[0] - BW / 2) / (BW / 2 + 3)) : 0; if (col > 0.02) { /* only inside the block */ poly([[pos[0] - 2, 17, z + 0.4], [pos[0] + 2, 17, z + 0.4], [pos[0] + 2, 21, z + 0.4], [pos[0] - 2, 21, z + 0.4]]); ctx.fillStyle = (caged ? 'rgba(255,59,34,' : 'rgba(255,122,74,') + (0.25 + 0.5 * col).toFixed(3) + ')'; ctx.fill(); } });
          poly([[1.5, sy, 0.8], [BW - 1.5, sy, 0.8], [BW - 1.5, sy, 16], [1.5, sy, 16]]); ctx.fillStyle = hot(0.1); ctx.fill(); ctx.save(); ctx.setLineDash([3, 2]); ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 1.1; ctx.stroke(); ctx.restore();
          trail(route, C.u, 0.18); packet(pos, { risky: caged });
          if (caged) gbox(pos[0] - 2.4, 16.6, 4.8, 4.8, 1.6, 4.8, { a: 0.06, edge: '#FF3B22', dash: [2, 2], lw: 1.3 });
        },
        b: function () { /* prism */
          var C = cyc(3.2), cx = BW / 2, cy = 19, inP = [[-3, cy, 4], [cx - 3.5, cy, 4]], outP = [[cx + 3.5, cy, 4], [BW + 3, cy, 4]];
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.12, grid: [4, 10, 1], dots: true });
          gbox(cx - 4.5, cy - 9, 9, 18, 0.8, 14, { a: 0.07, grid: [3, 5, 5] }); gbox(cx - 2.5, cy - 5, 5, 10, 2.5, 10, { a: 0.14, grid: [2, 3, 4], inset: 0.8 });
          if (C.u < 0.25) { var e = ease(C.u / 0.25); trail(inP, e, 0.4); packet(along(inP, e)); }
          else if (C.u < 0.75) { var s = (C.u - 0.25) / 0.5;
            for (var i = 0; i < 6; i++) { var ang = i / 6 * Math.PI * 2, lift = Math.sin(Math.PI * s), px = cx - 3.5 + 7 * s, py = cy + Math.sin(ang) * 3.6 * lift, pz = 4 + (5 + 4 * Math.cos(ang)) * lift, risky = C.risky && i === 2 && s > 0.35;
              ctx.save(); ctx.strokeStyle = risky ? 'rgba(255,59,34,0.6)' : 'rgba(232,84,58,0.4)'; ctx.lineWidth = 1; line([cx - 3.5, cy, 4], [px, py, pz]); ctx.restore(); packet([px, py, pz], { r: 0.2, risky: risky }); } }
          else { var e2 = ease((C.u - 0.75) / 0.25); trail(outP, e2, 0.4); packet(along(outP, e2), { risky: C.risky }); }
        },
        c: function () { /* heat wall */
          var C = cyc(3), route = [[-3, 19, 4.5], [BW + 3, 19, 4.5]], pos = along(route, C.u), wx = BW / 2;
          if (!this.heat) this.heat = {}; var H_ = this.heat, now = reduce ? 1 : clock;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.12, grid: [4, 10, 1], dots: true });
          if (Math.abs(pos[0] - wx) < 1) for (var r = 0; r < 4; r++) for (var c = 0; c < 7; c++) { var cyy = 5 + c * 4.3 + 2.15, cz = 1.5 + r * 3.4 + 1.7, dd = Math.hypot(cyy - 19, cz - 4.5); if (dd < 6) H_[r + ':' + c] = { t: now, risky: C.risky && dd < 2.5 }; }
          for (var r2 = 0; r2 < 4; r2++) for (var c2 = 0; c2 < 7; c2++) { var h0 = H_[r2 + ':' + c2], heat = h0 ? Math.max(h0.risky ? 0.55 : 0, 1 - (now - h0.t) / (h0.risky ? 6 : 1.6)) : 0, y0 = 5 + c2 * 4.3, z0 = 1.5 + r2 * 3.4;
            poly([[wx, y0 + 0.3, z0 + 0.3], [wx, y0 + 4, z0 + 0.3], [wx, y0 + 4, z0 + 3.1], [wx, y0 + 0.3, z0 + 3.1]]); ctx.fillStyle = h0 && h0.risky && heat > 0.5 ? 'rgba(255,59,34,' + (0.2 + 0.6 * heat).toFixed(3) + ')' : hot(0.06 + 0.6 * heat); ctx.fill(); ctx.strokeStyle = heat > 0.3 ? '#E8543A' : 'rgba(232,84,58,0.6)'; ctx.lineWidth = 0.9; ctx.stroke(); }
          gbox(wx - 0.3, 5, 0.6, 30.1, 1.5, 13.6, { a: 0.05, edge: '#E8543A' });
          trail(route, C.u, 0.18); packet(pos, { risky: C.risky && C.u > 0.5 });
        }
      },

      policy: {
        a: function () { /* switchyard */
          var C = cyc(3.4), pv = [8, 19, 1.2], ang0 = C.risky ? Math.PI / 2 : -Math.PI / 2, sw = ease(seg(C.u, 0.15, 0.35)), cur = -0.0 + (ang0) * sw;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.1, grid: [4, 10, 1] });
          gbox(0.5, 17.5, 6.5, 3, 0.8, 0.6, { a: 0.3, grid: [3, 1, 1] }); gbox(6.5, 1, 3, 11, 0.8, 0.6, { a: 0.3, grid: [1, 4, 1] }); gbox(6.5, 26, 3, 7, 0.8, 0.6, { a: 0.3, grid: [1, 3, 1] }); /* tracks */
          gbox(5.5, 33, 5, 2.5, 0.8, 6, { a: 0.32, grid: [2, 1, 3], edge: C.risky && C.u > 0.6 ? '#E8543A' : '#E8543A' }); /* the dead end */
          ctx.save(); ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 1.2; ellipse(8, 19, 1.4, 3.6, 3.6, 0, Math.PI * 2); ctx.fillStyle = fa(0.2); ctx.fill(); ctx.stroke(); ctx.restore();
          var tip = [8 + 3.4 * Math.cos(Math.PI + 0) * 0 + 3.4 * Math.sin(-cur) * 0, 19 + 3.4 * Math.sin(cur), 1.5]; ctx.save(); ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 2.4; line([8, 19, 1.6], [8 + 0, 19 + 3.4 * (C.risky ? sw : -sw), 1.6]); ctx.restore(); /* the switch arm */
          var routeOK = [[-3, 19, 2.6], [8, 19, 2.6], [8, 1, 2.6], [8, -3, 2.6]], routeNo = [[-3, 19, 2.6], [8, 19, 2.6], [8, 32, 2.6]], r = C.risky ? routeNo : routeOK, u = ease(seg(C.u, 0.0, 0.85));
          trail(r, u, 0.12); packet(along(r, u), { risky: C.risky && C.u > 0.35, a: !C.risky && C.u > 0.9 ? (1 - C.u) / 0.1 : 1 });
        },
        b: function () { /* rule plates */
          var C = cyc(3.4), Y = 19, plates = [3.5, 8, 12.5], closed = C.risky ? ease(seg(C.u, 0.45, 0.6)) : 0;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.1, grid: [4, 10, 1] });
          var routeOK = [[-3, Y, 5], [8, Y, 5], [8, Y, 5], [8, 1, 5], [8, -3, 5]], routeNo = [[-3, Y, 5], [11.5, Y, 5]], r = C.risky ? routeNo : [[-3, Y, 5], [14, Y, 5], [14, 1, 5], [14, -3, 5]], u = ease(seg(C.u, 0, 0.85));
          var pos = along(r, u);
          plates.forEach(function (px, i) { var near = Math.max(0, 1 - Math.abs(pos[0] - px) / 2.5) * (Math.abs(pos[1] - Y) < 2 ? 1 : 0), shut = i === 2 ? closed : 0;
            gbox(px - 0.5, Y - 7, 1, 14, 0.8, 11, { a: 0.24 + 0.25 * near, grid: [1, 4, 4], edge: near > 0.4 ? '#E8543A' : '#E8543A' });
            poly([[px + 0.6, Y - 2.4, 2.6], [px + 0.6, Y + 2.4, 2.6], [px + 0.6, Y + 2.4, 7.4], [px + 0.6, Y - 2.4, 7.4]]); ctx.fillStyle = shut > 0 ? 'rgba(255,59,34,' + (0.15 + 0.5 * shut).toFixed(3) + ')' : 'rgba(232,84,58,0.14)'; ctx.fill(); ctx.strokeStyle = shut > 0.5 ? '#E8543A' : '#E8543A'; ctx.lineWidth = 1.2; ctx.stroke(); });
          trail(r, u, 0.12); packet(pos, { risky: C.risky && C.u > 0.4, a: !C.risky && C.u > 0.9 ? (1 - C.u) / 0.1 : 1 });
        },
        c: function () { /* decision cube */
          var C = cyc(3.6), cc = [8, 21], hold = seg(C.u, 0.3, 0.55), go = ease(seg(C.u, 0.55, 0.85)), pulse = hold > 0 && hold < 1 ? 0.5 + 0.5 * Math.sin(clock * 10) : 0;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.8, { a: 0.1, grid: [4, 10, 1] });
          var okC = [8, 6], noC = [8, 33];
          gbox(okC[0] - 3, okC[1] - 3, 6, 6, 0.8, 6, { a: !C.risky && go > 0.6 ? 0.45 : 0.18, grid: [2, 2, 2], edge: !C.risky && go > 0.6 ? '#E8543A' : '#E8543A' });
          gbox(cc[0] - 4.5, cc[1] - 4.5, 9, 9, 0.8, 9, { a: 0.1 + 0.15 * pulse, grid: [3, 3, 3], dots: true }); gbox(cc[0] - 2.2, cc[1] - 2.2, 4.4, 4.4, 3, 4.4, { a: 0.3 + 0.35 * pulse, inset: 0.6, edge: pulse > 0.5 ? '#E8543A' : '#E8543A' });
          gbox(noC[0] - 2.5, noC[1] - 2.5, 5, 5, 0.8, 5, { a: C.risky && go > 0.6 ? 0.5 : 0.16, grid: [2, 2, 2], edge: C.risky && go > 0.6 ? '#E8543A' : '#E8543A' });
          var inR = [[-3, 19, 4], [cc[0], cc[1], 5.2]], outR = C.risky ? [[cc[0], cc[1], 5.2], [noC[0], noC[1], 3]] : [[cc[0], cc[1], 5.2], [okC[0], okC[1], 4], [8, -3, 4]];
          if (C.u < 0.3) { var e = ease(C.u / 0.3); trail(inR, e, 0.3); packet(along(inR, e)); } else if (C.u < 0.55) packet([cc[0], cc[1], 5.2], { r: 0.26 }); else { trail(outR, go, 0.25); packet(along(outR, go), { risky: C.risky, a: !C.risky && go > 0.95 ? 0.4 : 1 }); }
        }
      },

      governance: {
        a: function () { /* ledger stacks */
          var C = cyc(3), base = [2, 3, 1, 2, 3, 2, 1, 2, 3, 1, 2, 2], col = C.n % 12, land = ease(seg(C.u, 0.35, 0.8));
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.6, { a: 0.1, grid: [8, 4, 1] });
          var drop = [[28, BD + 3, 3], [28, BD - 3, 3]];
          for (var r = 1; r >= 0; r--) for (var c = 0; c < 6; c++) { var kk = r * 6 + c, px = 4 + c * 8.4, py = 3 + r * 11.5, n = base[kk] + Math.floor(C.n / 12);
            for (var lv = 0; lv < n; lv++) gbox(px, py, 6, 8.5, 0.6 + lv * 1.4, 1, { a: 0.2 + 0.04 * lv, grid: [2, 2, 1] });
            if (kk === col && C.u > 0.35) { var zl = 0.6 + n * 1.4 + (1 - land) * 7; gbox(px, py, 6, 8.5, zl, 1, { a: 0.5, grid: [2, 2, 1], edge: '#E8543A' }); if (land < 1) packet([px + 3, py + 4.2, zl + 1.5], { a: 1 - land }); } }
          if (C.u < 0.35) { var e = ease(C.u / 0.35); trail(drop, e, 0.5); packet(along(drop, e)); }
        },
        b: function () { /* audit rail */
          var C = cyc(2.6), step = ease(seg(C.u, 0.5, 0.85)), n = 9;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.6, { a: 0.1, grid: [8, 4, 1] });
          gbox(3, 9.5, BW - 6, 7, 0.6, 1.2, { a: 0.26, grid: [12, 2, 1], dots: true }); /* the rail */
          for (var i = 0; i < n; i++) { var x = 5 + (i - step) * 5.6; if (x < 3.5) continue; var newest = i === n - 1; gbox(x, 10.5, 4, 5, 1.8, 4, { a: newest ? 0.45 : 0.22, grid: [2, 2, 2], edge: newest ? '#E8543A' : '#E8543A' }); }
          var r = [[28, BD + 3, 3.5], [28, 13, 3.5], [5 + (n - 1 - step) * 5.6 + 2, 13, 4]]; if (C.u < 0.5) { var e = ease(C.u / 0.5); trail(r, e, 0.3); packet(along(r, e)); }
        },
        c: function () { /* vault grid */
          var C = cyc(2.8), slot = C.n % 24, seal = ease(seg(C.u, 0.55, 0.9));
          gbox(2, 2, BW - 4, BD - 4, 0, 2.2, { a: 0.14, grid: [8, 3, 1] }); /* the slab */
          for (var k2 = 0; k2 < 24; k2++) { var c = k2 % 8, r = Math.floor(k2 / 8), x = 2.6 + c * 6.35, y = 2.6 + r * 6.95, filled = k2 < slot || (k2 === slot && C.u > 0.55);
            poly([[x, y, 2.25], [x + 5.2, y, 2.25], [x + 5.2, y + 5.8, 2.25], [x, y + 5.8, 2.25]]); ctx.fillStyle = filled ? fa(k2 === slot ? 0.3 + 0.4 * seal : 0.38) : 'rgba(232,84,58,0.1)'; ctx.fill(); ctx.strokeStyle = filled ? '#E8543A' : 'rgba(232,84,58,0.45)'; ctx.lineWidth = 0.9; ctx.stroke();
            if (filled) { ctx.save(); ctx.strokeStyle = k2 === slot ? '#E8543A' : 'rgba(232,84,58,0.7)'; poly([[x + 1, y + 1, 2.3], [x + 4.2, y + 1, 2.3], [x + 4.2, y + 4.8, 2.3], [x + 1, y + 4.8, 2.3]]); ctx.stroke(); ctx.restore(); } }
          var sc = slot % 8, sr = Math.floor(slot / 8), tx = 2.6 + sc * 6.35 + 2.6, ty = 2.6 + sr * 6.95 + 2.9, r2 = [[28, BD + 3, 3], [28, BD - 2, 3], [tx, ty, 7], [tx, ty, 2.4]];
          if (C.u < 0.6) { var e = ease(C.u / 0.6); trail(r2, e, 0.25); packet(along(r2, e)); }
          if (C.u > 0.55 && C.u < 0.95) { ctx.save(); ctx.strokeStyle = 'rgba(232,84,58,' + (1 - seal).toFixed(3) + ')'; ctx.lineWidth = 1.4; ellipse(tx, ty, 2.4, 2 + 6 * seal, 2 + 6 * seal, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
        }
      },

      eval: {
        a: function () { /* test loop */
          var c = reduce ? 1 : clock, cx = BW / 2, cy = 22, R = 4.6, a = c * 1.5, laps = Math.floor((a + Math.PI / 2) / (Math.PI * 2));
          gbox(2, 9, BW - 4, BD - 11, 0, 0.8, { a: 0.16, grid: [3, 6, 1], dots: true });
          ctx.save(); ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 1.6; ellipse(cx, cy, 1, R, R * 2, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
          [0, 1, 2].forEach(function (k2) { var hh = 2 + ((laps + k2 * 2) % 5) * 1.6; gbox(3 + k2 * 4, 3, 3, 3, 0, hh, { a: 0.3, grid: [1, 1, Math.max(1, Math.round(hh / 1.6))] }); });
          var hit = Math.max(0, Math.cos(a)) > 0.96; gbox(cx + R + 1.4, cy - 1.2, 2.4, 2.4, 0.8, 5, { a: hit ? 0.7 : 0.25, edge: hit ? '#E8543A' : '#E8543A' });
          gbox(2, 9, BW - 4, BD - 11, 0, BH - 4, { a: 0.03, dash: [2, 3], edge: 'rgba(232,84,58,0.7)', lw: 1 });
          tet(cx + R * Math.cos(a), cy + R * 2 * Math.sin(a), 1, 3, a * 2, '#E8543A', 1);
        },
        b: function () { /* nested sandboxes */
          var C = cyc(2.4), cx = BW / 2, cy = 19, fl = C.u > 0.7 ? (C.u - 0.7) / 0.3 : -1, c = reduce ? 1 : clock;
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.6, { a: 0.1, grid: [4, 10, 1] });
          [[6.8, 15, 14], [4.8, 10.5, 10], [2.8, 6, 6]].forEach(function (s, i) { var lit = fl >= 0 ? Math.max(0, 1 - Math.abs(fl * 3 - (2 - i)) ) : 0;
            gbox(cx - s[0], cy - s[1], s[0] * 2, s[1] * 2, 0.6 + i * 1.5, s[2], { a: 0.05 + 0.06 * i + 0.3 * lit, grid: i === 0 ? [3, 6, 3] : [2, 3, 2], dash: i === 0 ? [3, 3] : null, edge: lit > 0.4 ? '#E8543A' : '#E8543A', lw: i === 2 ? 1.4 : 1 }); });
          tet(cx + 1.6 * Math.sin(c * 2.1), cy + 3.4 * Math.sin(c * 1.3), 3.6 + Math.abs(Math.sin(c * 3)) * 1.5, 2.6, c * 2, '#E8543A', 1);
        },
        c: function () { /* replay lanes */
          var c = reduce ? 1 : clock, lanes = [4, 8, 12], speeds = [0.42, 0.31, 0.55];
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, 0.6, { a: 0.1, grid: [4, 10, 1] });
          lanes.forEach(function (lx, i) { gbox(lx - 1.2, 3, 2.4, 30, 0.6, 0.6, { a: 0.24, grid: [1, 8, 1] });
            var u = (c * speeds[i] + i * 0.3) % 1, done = Math.floor(c * speeds[i] + i * 0.3), at = u > 0.9;
            gbox(lx - 1.6, 32, 3.2, 1, 0.6, 6, { a: at ? 0.6 : 0.2, edge: at ? '#E8543A' : '#E8543A' }); /* the gate */
            var stack = done % 5; for (var s2 = 0; s2 < stack; s2++) gbox(lx - 1.4, 34, 2.8, 2.6, 0.6 + s2 * 1.2, 0.9, { a: 0.35, grid: [1, 1, 1] }); /* results */
            var rr = [[lx, 4, 2], [lx, 31, 2]]; trail(rr, u, 0.2); packet(along(rr, u), { r: 0.26 }); });
          gbox(1.5, 1.5, BW - 3, BD - 3, 0, BH - 3, { a: 0.02, dash: [2, 3], edge: 'rgba(232,84,58,0.6)', lw: 1 });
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
            ctx.save(); ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 1.2; poly([at(u - hl, c - hw, z + 0.6), at(u + hl, c - hw, z + 0.6), at(u + hl, c + hw, z + 0.6), at(u - hl, c + hw, z + 0.6)]); ctx.fillStyle = 'rgba(232,84,58,0.14)'; ctx.fill(); ctx.stroke(); ctx.restore(); } /* its openings */
        });
      };
      /* the agent estate's objects (2026-10-21): one per agent type, in the control plane's volume style; a small agent rides on each */
      /* each agent type gets its own small variation on the tetrahedron, picked in review/agent-estate-lab (2026-10-22) */
      D.agentTop = function (kind) {
        var form = (AGENT_FORMS && AGENT_FORMS[kind]) || (kind === 'shadow' ? 'ghost' : 'tet');
        var cx = BW / 2, cy = BD / 2, R = Math.min(BW, BD) * 0.4, z0 = BH + (D.lift == null ? 6 : D.lift), spin = { containers: 0.2, serverless: 0.9, saas: 1.6, shadow: 0.5, endpoints: 1.2 }[kind] || 0;
        function tetra(x, y, zb, r, sp, o) { o = o || {}; var h = r * 1.6, inv = !!o.inv, zBase = inv ? zb + h : zb, zTip = inv ? zb : zb + h;
          var B = [0, 1, 2].map(function (k2) { var t = sp + k2 * Math.PI * 2 / 3; return [x + r * Math.cos(t), y + r * Math.sin(t), zBase]; }), A = [x, y, zTip];
          var faces = [[B[0], B[1], A], [B[1], B[2], A], [B[2], B[0], A]].map(function (f) { var m = (f[0][0] + f[1][0]) / 2 * YS + (f[0][1] + f[1][1]) / 2 * YC; return { f: f, d: m }; }).sort(function (a, b) { return a.d - b.d; });
          var g = o.ghost, k = o.k == null ? 1 : o.k; ctx.save(); ctx.lineJoin = 'round'; if (g) ctx.setLineDash([2.5, 2]);
          if (!inv) { poly(B); ctx.fillStyle = fa((g ? 0.05 : 0.18) * k); ctx.fill(); ctx.strokeStyle = fa(g ? 0.5 : 0.7); ctx.lineWidth = 1; ctx.stroke(); }
          faces.forEach(function (q, k2) { poly(q.f); ctx.fillStyle = fa((g ? 0.1 + 0.05 * k2 : 0.2 + 0.12 * k2) * k); ctx.fill(); ctx.strokeStyle = o.edge || '#E8543A'; ctx.lineWidth = o.lw || (g ? 1.4 : 1.5); ctx.stroke(); });
          if (inv) { poly(B); ctx.fillStyle = fa(0.3 * k); ctx.fill(); ctx.strokeStyle = '#E8543A'; ctx.lineWidth = o.lw || 1.5; ctx.stroke(); }
          ctx.restore(); return { B: B, A: A, h: h }; }
        function tether(x, y, zt) { if (zt - BH > 1) { ctx.save(); ctx.strokeStyle = fa(0.45); ctx.lineWidth = 1; ctx.setLineDash([1.5, 2.5]); line([x, y, BH], [x, y, zt]); ctx.restore(); } }
        function ring(x, y, zr, rr, dash) { ctx.save(); ctx.strokeStyle = fa(0.75); ctx.lineWidth = 1.1; if (dash) ctx.setLineDash(dash); var pts = []; for (var a = 0; a <= 40; a++) { var t = a / 40 * Math.PI * 2; pts.push([x + rr * Math.cos(t), y + rr * Math.sin(t), zr]); } path(pts); ctx.stroke(); ctx.restore(); }
        var F = {
          tet: function () { tether(cx, cy, z0); tetra(cx, cy, z0, R, spin); },
          ghost: function () { tether(cx, cy, z0); tetra(cx, cy, z0, R, spin, { ghost: true }); },
          ghostring: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R * 0.85, spin, { ghost: true }); ring(cx, cy, BH + 0.3, R * 1.35, [2, 3]); },
          ghostpair: function () { tetra(cx + R * 0.55, cy - R * 0.45, z0, R * 0.7, spin + 0.5, { ghost: true, k: 0.6, edge: fa(0.55), lw: 1.1 }); tether(cx, cy, z0); tetra(cx - R * 0.2, cy + R * 0.25, z0, R * 0.85, spin, { ghost: true }); },
          cluster: function () { var rr = R * 0.55; [[-0.55, 0.45], [0.55, 0.45], [0, -0.5]].map(function (d) { return [cx + d[0] * R * 1.15, cy + d[1] * R * 1.15]; }).sort(function (a, b) { return (a[0] * YS + a[1] * YC) - (b[0] * YS + b[1] * YC); }).forEach(function (p, i) { tetra(p[0], p[1], z0, rr, spin + i * 0.7); }); },
          nested: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R, spin, { k: 0.55 }); ctx.save(); ctx.globalAlpha *= 0.95; tetra(cx, cy, z0 + t.h * 0.12, R * 0.45, spin + 0.6, { k: 1.6, lw: 1.2 }); ctx.restore(); },
          echo: function () { ctx.save(); [0.22, 0.45].forEach(function (a, i) { ctx.globalAlpha = a; tetra(cx - R * (0.9 - i * 0.45), cy + R * (0.9 - i * 0.45), z0, R * 0.8, spin, { ghost: false, k: 0.5, lw: 1 }); }); ctx.restore(); tether(cx, cy, z0); tetra(cx, cy, z0, R * 0.9, spin); },
          stacked: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R * 0.9, spin); tetra(cx, cy, z0 + t.h + 1.2, R * 0.5, spin + 1.0, { k: 1.2, lw: 1.2 }); },
          plinth: function () { var w = R * 1.7; gbox(cx - w / 2, cy - w / 2, w, w, BH + 0.2, 1.8, { a: 0.28, lw: 1 }); tetra(cx, cy, BH + 2.2, R * 0.82, spin); },
          window: function () { var w = R * 2.1, hh = R * 2.0, y0 = cy - R * 0.85; ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = fa(0.6); poly([[cx - w / 2, y0, z0], [cx + w / 2, y0, z0], [cx + w / 2, y0, z0 + hh], [cx - w / 2, y0, z0 + hh]]); ctx.fillStyle = fa(0.08); ctx.fill(); ctx.stroke(); line([cx - w / 2, y0, z0 + hh - 1.6], [cx + w / 2, y0, z0 + hh - 1.6]); ctx.restore(); tether(cx, cy + R * 0.2, z0); tetra(cx, cy + R * 0.2, z0, R * 0.8, spin); },
          ring: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R * 0.85, spin); ring(cx, cy, z0 + t.h * 0.35, R * 1.25); },
          orbit: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R * 0.85, spin); ring(cx, cy, z0 + t.h * 0.35, R * 1.25, [1.5, 3]); [0.4, 2.5, 4.4].forEach(function (a) { var p = [cx + R * 1.25 * Math.cos(a), cy + R * 1.25 * Math.sin(a), z0 + t.h * 0.35]; gbox(p[0] - 0.7, p[1] - 0.7, 1.4, 1.4, p[2] - 0.7, 1.4, { a: 0.9, lw: 0.8 }); }); },
          inverted: function () { tetra(cx, cy, z0 + 1, R, spin, { inv: true, ghost: kind === 'shadow' }); tether(cx, cy, z0 + 1); },
          octa: function () { tether(cx, cy, z0); var h = R * 1.1, zm = z0 + h, B = [0, 1, 2, 3].map(function (k2) { var t = spin + k2 * Math.PI / 2; return [cx + R * Math.cos(t), cy + R * Math.sin(t), zm]; }), T2 = [cx, cy, zm + h], Bo = [cx, cy, z0];
            var faces = []; for (var k2 = 0; k2 < 4; k2++) { faces.push([B[k2], B[(k2 + 1) % 4], Bo]); faces.push([B[k2], B[(k2 + 1) % 4], T2]); }
            faces.map(function (f) { var m = (f[0][0] + f[1][0] + f[2][0]) / 3 * YS + (f[0][1] + f[1][1] + f[2][1]) / 3 * YC + (f[2][2] > zm ? 0.01 : 0); return { f: f, d: m }; }).sort(function (a, b) { return a.d - b.d; }).forEach(function (q, i) { poly(q.f); ctx.fillStyle = fa(0.15 + 0.04 * i); ctx.fill(); ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 1.4; ctx.lineJoin = 'round'; ctx.stroke(); }); },
          split: function () { tether(cx, cy, z0); var t = tetra(cx, cy, z0, R, spin, { k: 0.8 }); var u = 0.45, cut = t.B.map(function (b) { return lerp3(b, t.A, u); }); ctx.save(); poly(cut); ctx.fillStyle = fa(0.35); ctx.fill(); ctx.strokeStyle = '#FF7A4A'; ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore(); }
        };
        (F[form] || F.tet)();
      };
      D.agent = {
        containers: function () { gbox(3, 3, 17, 17, 0, 1, { a: 0.14, grid: [4, 4, 1], dots: true });
          gbox(4, 5, 7, 13, 1, 4.5, { a: 0.28, grid: [2, 4, 2] }); gbox(12.5, 5, 7, 13, 1, 4.5, { a: 0.28, grid: [2, 4, 2] }); gbox(8, 6, 7, 11, 5.5, 4.5, { a: 0.36, grid: [2, 3, 2], inset: 0.8 }); },
        serverless: function () { gbox(3, 3, 17, 17, 0, 0.8, { a: 0.12, grid: [4, 4, 1], dots: true });
          var c = [[6.5, 15.5, 1.5], [11.5, 8.5, 4.5], [16.5, 15.5, 7]]; ctx.save(); ctx.setLineDash([2, 2]); ctx.strokeStyle = fa(0.7); ctx.lineWidth = 1; line([c[0][0], c[0][1], c[0][2] + 2.5], [c[1][0], c[1][1], c[1][2] + 2.5]); line([c[1][0], c[1][1], c[1][2] + 2.5], [c[2][0], c[2][1], c[2][2] + 2.5]); ctx.restore();
          c.forEach(function (q, i) { gbox(q[0] - 2.5, q[1] - 2.5, 5, 5, q[2], 5, { a: 0.3 + 0.05 * i, grid: [2, 2, 2], inset: i === 2 ? 0.6 : 0 }); }); },
        saas: function () { gbox(3, 3, 17, 17, 0, 0.8, { a: 0.12, grid: [4, 4, 1], dots: true });
          gbox(6, 13, 13, 1.2, 0.8, 8, { a: 0.22, grid: [3, 1, 3] }); gbox(4, 7, 15, 1.2, 0.8, 10, { a: 0.3, grid: [4, 1, 4] });
          ctx.save(); ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 1.2; line([4.6, 8.25, 8.6], [18.4, 8.25, 8.6]); [[6, 6.8, 12], [6, 5.2, 10], [6, 3.6, 13]].forEach(function (l) { line([l[0], 8.25, l[1]], [l[2], 8.25, l[1]]); }); ctx.restore(); /* a title bar and lines of an app */ },
        shadow: function () { gbox(3, 3, 17, 17, 0, 0.8, { a: 0.1, grid: [4, 4, 1] });
          gbox(5, 5, 13, 13, 0.8, 10, { a: 0.04, dash: [2, 2], grid: [3, 3, 3], lw: 1 }); /* unregistered: a dashed ghost of a case */
            },
        endpoints: function () { gbox(3, 3, 17, 17, 0, 0.8, { a: 0.12, grid: [4, 4, 1], dots: true });
          gbox(5, 8, 13, 9, 0.8, 1, { a: 0.34, grid: [4, 3, 1] }); /* the laptop's base */
          gbox(5, 6.8, 13, 1.2, 1.8, 8.5, { a: 0.3, grid: [4, 1, 3] }); /* its screen */
          ctx.save(); ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 1.1; poly([[6.2, 8.05, 3], [16.8, 8.05, 3], [16.8, 8.05, 9.2], [6.2, 8.05, 9.2]]); ctx.stroke(); ctx.restore(); }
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
      SCENE[id] = function (x, y, w, d, z0, h) { if (EMPTY) return; var DD = labD(x, y, z0, w, d, h, blockCycle(id)); ctx.save(); ctx.lineWidth = 1.2; if (UNIFORM) DD.layered(); else DD[id][PICK[id]].call(LAB_SELF[id]); ctx.restore(); };
    });
    function layer(id, fn) { // draw a layer at its own opacity: full when focused, faint as context
      if (ONLY && id !== ONLY) return;
      var on = ALL ? 1 : Math.max(cur['on_' + id] * (1 - sv), ov, sv * (layerLit(id) ? 1 : 0.4)), a = 0.14 + 0.86 * on + 0.15 * cur['hov_' + id] * (1 - on); /* solution view: a layer the solution doesn't touch stays faint */ /* during the intro every layer is fully lit */
      ctx.save(); ctx.globalAlpha = Math.min(1, a) * F3; fn(on); ctx.restore();
    }
    /* titles: once a layer is settled in focus, each part's title pops up into the air on a thin stem and turns to face you */
    var tags = [];
    function popOf(id, i) { if (ALL) return 1; return Math.max(0, Math.min(1, cur['pop_' + id] * 1.3 - i * 0.06)); } // a gentle ripple across the parts
    function smooth(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; } // ease in and out, no overshoot
    function tag(text, x, y, z, p, rise, hv) { if (opts.noTags) return; /* hero pictures: no labels */ if (p > 0.01) tags.push([text, x, y, z, p, rise, hv]); }
    function drawTags() {
      tags.forEach(function (t) {
        var p = t[4], A = P(t[1], t[2], t[3]), top = A[1] - t[5] * F.k * smooth(p);
        var sc = ALL ? F.k / 4.5 : 1, fs = ALL ? 12 * sc : Math.max(9, Math.min(12, 3.3 * F.k)), label = t[0].toUpperCase(); /* figure mode: the tags scale with the drawing, as they look on the site */
        ctx.save(); ctx.globalAlpha = smooth(p) * F3;
        ctx.font = '500 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.06em';
        var w = ctx.measureText(label).width + 14 * sc, h = fs + 9 * sc, x0 = Math.round(A[0] - w / 2) + 0.5, y0 = Math.round(top - h) + 0.5;
        ctx.strokeStyle = t[6] ? '#E8543A' : '#6E6B66'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(A[0], y0 + h); ctx.stroke(); // stem
        ctx.fillStyle = '#E8543A'; ctx.beginPath(); ctx.arc(A[0], A[1], 1.7, 0, 7); ctx.fill(); // where it stands
        ctx.fillStyle = '#0A0A0A'; ctx.fillRect(x0, y0, w, h); ctx.strokeStyle = t[6] ? '#E8543A' : '#3A3D3A'; ctx.strokeRect(x0, y0, w, h);
        var mt = ctx.measureText(label); ctx.fillStyle = WHITE; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(label, A[0], y0 + (h + mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2);
        ctx.restore();
      });
    }
    /* the layer's own name: a larger orange tag that rises off the layer's left corner on a stem and points down at it */
    function layerTag(zTop, stemOnly, id) {
      if (opts.noTags) return; id = id || focus; var p = ALL ? 1 : smooth(cur['pop_' + id] || 0) * (1 - sv); /* the solution view names the lit parts instead of the layers */ if (p < 0.01 || !opts.layerNames || !opts.layerNames[id] || (root.getAttribute('data-place') || 'e') !== 'e') return; // only in the tag placement (prototype switcher)
      var tc = opts.tagCfg || { x: 49, y: 0, rise: 28, align: 0.5 }, A = P(tc.x, tc.y, zTop); // where the tag stands on the layer (plane units, 0-100), tunable from the page // just along the far-left edge from the back corner: the highest point of the layer, so the tag floats above everything on it
      var sc = ALL ? F.k / 4.5 : 1, fs = ALL ? 17 * sc : Math.max(13, Math.min(17, 4.4 * F.k)), label = opts.layerNames[id].toUpperCase();
      ctx.save(); ctx.globalAlpha = p * F3; ctx.font = '500 ' + fs + 'px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.08em';
      var w = ctx.measureText(label).width + 28 * sc, h = fs + 18 * sc, nib = 7 * sc, tip = A[1] - (tc.rise + (opts.agentCubes && id === 'agents' ? 30 : 0)) * F.k * p, /* cubes stand tall: lift the estate's tag clear of their tags */ x0 = Math.round(Math.max(6, Math.min(W - w - 6, A[0] - w * tc.align))) + 0.5, y0 = Math.round(Math.max(6, tip - nib - h)) + 0.5; tip = Math.max(tip, y0 + h + nib); // never past the top of the frame
      if (stemOnly) { ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(A[0], tip); ctx.stroke(); ctx.fillStyle = '#E8543A'; ctx.beginPath(); ctx.arc(A[0], A[1], 2.6, 0, 7); ctx.fill(); ctx.restore(); return; } // the stem is drawn first, so the layer's blocks pass in front of it
      ctx.fillStyle = '#A83018'; ctx.strokeStyle = '#A83018'; ctx.lineWidth = 1; // the solid orange of the site's CTA buttons (Get a Demo)
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.lineTo(x0 + w, y0 + h); ctx.lineTo(A[0] + nib, y0 + h); ctx.lineTo(A[0], tip); ctx.lineTo(A[0] - nib, y0 + h); ctx.lineTo(x0, y0 + h); ctx.closePath(); ctx.fill(); ctx.stroke(); // the tag, with a point aimed down at the layer
      var mt = ctx.measureText(label); ctx.fillStyle = WHITE; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(label, x0 + 14 * sc, y0 + (h + mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2); // caps centered by their real height
      ctx.restore();
    }
    function flat(p, fn) { } // names are no longer printed on the surfaces: the floating tags are the only labels
    function draw() {
      if (!canvas.clientWidth) return; fit();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); hits = []; items = []; tags = [];
      var settled = ov < 0.05 && sv < 0.05, act = function (id) { return settled && focus === id && cur['on_' + id] > 0.9; };
      var zS = zOf(Z.systems) + 4 * cur.hov_systems, zP = zOf(Z.plane) + 4 * cur.hov_plane, zA = zOf(Z.agents) + 4 * cur.hov_agents;
      var gw = BLOCKS[0], gwTop = function (i) { return [gw[0] + gw[2] / 2, gw[1] + 10 + i * 15, zP + T + gw[4]]; };
      var eng = BLOCKS.slice(2), sysTop = function (s) { return [s[0] + s[2] / 2, s[1] + s[3] / 2, zS + T + (TOOL_CASES ? s[4] * PL.hs : SYSS.h)]; };
      var laneA = function (x, y) { if (ONLY) return 0; if (ALL) return 0.9; return (Math.max(cur['on_' + x], cur['on_' + y]) * 0.85 + 0.1) * (1 - sv) + 0.9 * sv; };
      var laneP = function (a, b) { return sol ? (inSol(a) && inSol(b) ? Math.min(slOf(a), slOf(b)) : 0.25 * (1 - sv)) + (1 - sv) * 0.75 : 1; }; /* solution view: a lane shows when both its ends are lit */

      var ZT = { agents: zA, plane: zP, systems: zS }, zFoc = ZT[focus] + T; if (ALL) IDS.forEach(function (id) { if (!ONLY || id === ONLY) layerTag(ZT[id] + T, true, id); }); else layerTag(zFoc, true);
      if (TOOL_CASES) {
        var toolCase = function (s, i, on) { var hv = hoverItem === SYS_IDS[i] || slOf(SYS_IDS[i]) > 0.5, cb = [s[0], s[1], s[2], s[3], s[4] * PL.hs, s[5]]; ctx.save(); ctx.globalAlpha *= dimOf(SYS_IDS[i]);
          caseBlock(cb, zS + T, hv, on, function () {});
          if (act('systems')) items.push({ id: SYS_IDS[i], poly: boxPoly(cb[0], cb[1], cb[2], cb[3], zS + T, cb[4]) });
          tag(s[5], cb[0] + cb[2] / 2, cb[1] + cb[3] / 2, zS + T + cb[4], Math.max(popOf('systems', i), slOf(SYS_IDS[i])), 12, hv); ctx.restore(); };
        greyLayer(function () { layer('systems', function (on) { /* the control plane's slab and cases, held in its unlit grey */
          ctx.save(); ctx.globalAlpha *= SLABA; plate('systems', zS, on); ctx.restore();
          SYS.forEach(function (s, i) { if (!(sol && inSol(SYS_IDS[i]) && slOf(SYS_IDS[i]) > 0.01)) toolCase(s, i, on); });
        }); });
        SYS.forEach(function (s, i) { var l = slOf(SYS_IDS[i]); if (sol && inSol(SYS_IDS[i]) && l > 0.01) warmLayer(function () { layer('systems', function (on) { toolCase(s, i, on); }); }, l, true); }); /* a tool the picked solution uses warms to orange */
      }
      else layer('systems', function (on) {
        plate('systems', zS, on);
        SYS.forEach(function (s, i) { var hv = hoverItem === SYS_IDS[i] || slOf(SYS_IDS[i]) > 0.5; ctx.save(); ctx.globalAlpha *= dimOf(SYS_IDS[i]); var sh = SYSS.h, tn = SYSS.tint, fl = SYSS.fill, se = mix(mix('#2A2C2A', '#EDEDEA', SYSS.edge * (0.6 + 0.4 * on)), '#E8543A', tn);
          box(s[0], s[1], s[2], s[3], zS + T, sh, hexA(mix(hv ? '#161716' : '#0A0A0A', '#5A2219', tn), fl), hexA(mix('#070707', '#45180F', tn), fl), hexA(mix('#050505', '#36130C', tn), fl), hv ? '#E8543A' : se); if (act('systems')) items.push({ id: SYS_IDS[i], poly: boxPoly(s[0], s[1], s[2], s[3], zS + T, sh) }); var pp = popOf('systems', i); flat(pp, function () { onTop(s[5], s[0] + 2, s[1] + s[3] / 2, zS + T + sh, 3.3, mix('#6E6B66', WHITE, on)); }); /* small enough that SIEM & SOAR fits its block */ tag(s[5], s[0] + s[2] / 2, s[1] + s[3] / 2, zS + T + sh, Math.max(pp, slOf(SYS_IDS[i])), 12, hv); ctx.restore(); });
      });
      hits.push({ id: 'systems', poly: hull(zS, 22) });
      ctx.save(); ctx.globalAlpha = laneA('plane', 'systems') * F3;
      eng.forEach(function (e, i) { var a = [e[0] + e[2] / 2, e[1] + e[3] / 2, zP], b = sysTop(SYS[i]), lp = laneP(BLOCK_IDS[i + 2], SYS_IDS[i]); if (lp < 0.02) return; ctx.save(); ctx.globalAlpha *= lp; lane(a, b);
        if (!reduce && !STILL) { streak(a, b, i * 0.7, 2.4, SIG, SIGH, 0.95); streak(b, a, 1.2 + i * 0.5, 2.9, '#8E8B86', '#C9C6C0', 0.7); } ctx.restore(); });
      ctx.restore();

      greyLayer(function () { layer('plane', function (on) { ctx.globalAlpha *= SLABA; plate('plane', zP, on); }); });
      var drawBlock = function (b0, i, on) { var b = [b0[0], b0[1], b0[2], b0[3], b0[4] * PL.hs, b0[5]];
          var hv = hoverItem === BLOCK_IDS[i] || slOf(BLOCK_IDS[i]) > 0.5; ctx.save(); ctx.globalAlpha *= dimOf(BLOCK_IDS[i]);
          caseBlock(b, zP + T, hv, on, function (x, y, w, d, z0, h) { SCENE[BLOCK_IDS[i]](x, y, w, d, z0, h); }); /* a solid case with its pocket inside */
          if (act('plane')) items.push({ id: BLOCK_IDS[i], poly: boxPoly(b[0], b[1], b[2], b[3], zP + T, b[4]) });
          var lz = zP + T + b[4];
          var pp = popOf('plane', i);
          flat(pp, function () { if (i === 0) onTop('Gateway', b[0] + 3, b[1] + b[3] - 5, lz, 4.4, WHITE); else if (i === 1) onTop('Governance', b[0] + 3, b[1] + b[3] / 2, lz, 4.4, WHITE); else onTop(b[5], b[0] + 2, b[1] + b[3] / 2, lz, 3.8, WHITE); });
          tag(b[5], b[0] + b[2] / 2, b[1] + b[3] / 2, lz, Math.max(pp, slOf(BLOCK_IDS[i])), [11, 22, 8, 25, 8][i], hv); ctx.restore(); // engine tags alternate heights so the full names don't overlap
      };
      var sameW = BLOCK_IDS.every(function (id) { return Math.abs(BWARM[id] - BWARM[BLOCK_IDS[0]]) < 0.002 && BRISE[id] === BRISE[BLOCK_IDS[0]]; });
      if (sameW) warmLayer(function () { layer('plane', function (on) { BLOCKS.forEach(function (b0, i) { drawBlock(b0, i, on); }); }); }, BWARM[BLOCK_IDS[0]], BRISE[BLOCK_IDS[0]]);
      else BLOCKS.forEach(function (b0, i) { warmLayer(function () { layer('plane', function (on) { drawBlock(b0, i, on); }); }, BWARM[BLOCK_IDS[i]], BRISE[BLOCK_IDS[i]]); }); /* mid-sequence: a pass per cube */
      warmLayer(function () { layer('plane', function () { var H = hero(zP + T); if (!STILL && H.at === 'hop') packet(H.p, H.flag); }); /* the packet crossing between cases */ });
      hits.push({ id: 'plane', poly: hull(zP, 20) });
      ctx.save(); ctx.globalAlpha = laneA('agents', 'plane') * F3;
      (function () { var H = hero(zP + T); if (STILL || H.at !== 'lane') return; var zn = ZONES[H.zone], a = [zn[0] + zn[2] / 2, zn[1] + zn[3], zA], b = gwTop(H.zone); packet(lerp3(a, b, H.u < 0.5 ? 4 * H.u * H.u * H.u : 1 - Math.pow(-2 * H.u + 2, 3) / 2), false); })(); /* the traced packet, on its way down */
      ZONES.forEach(function (zn, i) { var a = [zn[0] + zn[2] / 2, zn[1] + zn[3], zA], b = gwTop(Math.min(i, 4)), lp = sol ? laneP(zn[5], zn[5]) : 1; if (lp < 0.02) return; ctx.save(); ctx.globalAlpha *= lp; lane(a, b); if (!reduce && !STILL) streak(a, b, i * 0.53, 2.2 + (i % 3) * 0.3, SIG, SIGH, 0.95); ctx.restore(); }); /* agents always enter through the gateway */
      ctx.restore();

      if (AGENT_CASES) greyLayer(function () { layer('agents', function (on) { ctx.globalAlpha *= SLABA; plate('agents', zA, on); }); });
      layer('agents', function (on) {
        if (!AGENT_CASES) plate('agents', zA, on); var z = zA + T, ink = mix('#6E6B66', WHITE, 0.25 + 0.75 * on);
        ZONES.forEach(function (zn, i) {
          var hv = hoverItem === zn[5] || slOf(zn[5]) > 0.5; ctx.save(); ctx.globalAlpha *= dimOf(zn[5]);
          if (AGENT_CASES) { /* 2026-10-21: the agent estate is just the agents, one tetrahedron per type standing on the grey slab; no cases, objects or connector blocks */
            var ts = 12, tx = zn[0] + (zn[2] - ts) / 2, ty = zn[1] + (zn[3] - ts) / 2, KT = labD(tx, ty, z, ts, ts, 0, function () { return { u: 0, n: 0, idle: true }; }); KT.lift = 0.6; KT.agentTop(zn[5]);
            if (hv) { ctx.save(); ctx.strokeStyle = '#FF7A4A'; ctx.lineWidth = 1.2; ctx.setLineDash([2, 3]); poly([[zn[0] + 2, zn[1] + 2, z], [zn[0] + zn[2] - 2, zn[1] + 2, z], [zn[0] + zn[2] - 2, zn[1] + zn[3] - 2, z], [zn[0] + 2, zn[1] + zn[3] - 2, z]]); ctx.stroke(); ctx.restore(); } /* hover: the section outlined */
            if (act('agents')) items.push({ id: zn[5], poly: boxPoly(tx, ty, ts, ts, z, ts * 0.4 * 1.6 + 1) });
            var ppa = Math.max(popOf('agents', i), slOf(zn[5])); tag(zn[4], zn[0] + zn[2] / 2, zn[1] + zn[3] / 2, z + 0.6 + ts * 0.4 * 1.6, ppa, zn[1] > 30 ? 3 : 8, hv);
            ctx.restore(); return; }
          if (opts.agentCubes) { /* prototype: each zone is a glass cube holding one object that stands for it */
            var cw = 19, cx0 = zn[0] + (zn[2] - cw) / 2, cy0 = zn[1] + (zn[3] - cw) / 2 - 1, ccx = cx0 + cw / 2, ccy = cy0 + cw / 2, edgeC = hv ? '#E8543A' : mix('#3A3D3A', '#8E8B86', on);
            ctx.save(); ctx.strokeStyle = edgeC; ctx.globalAlpha *= 0.45; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); /* the three hidden edges, dotted */
            line([cx0, cy0, z], [cx0 + cw, cy0, z]); line([cx0, cy0, z], [cx0, cy0 + cw, z]); line([cx0, cy0, z], [cx0, cy0, z + cw]); ctx.restore();
            var oz = z + cw * 0.28, big = 1.9;
            if (zn[5] === 'containers') glyph('wheel', ccx, ccy, oz, big, ink);
            else if (zn[5] === 'serverless') glyph('cloud', ccx, ccy, oz, big, ink);
            else if (zn[5] === 'saas') glyph('window', ccx, ccy, oz, big, ink);
            else if (zn[5] === 'endpoints') glyph('laptop', ccx, ccy, oz, big, ink);
            else { ctx.save(); ctx.setLineDash([2, 2]); tet(ccx, ccy, oz + 4, 4.2, clock * 0.25 + 0.6, ink, 0.6); ctx.restore(); } /* shadow agents: one ghosted agent */
            box(cx0, cy0, cw, cw, z, cw, hv ? 'rgba(232,84,58,0.10)' : 'rgba(142,139,134,0.07)', hv ? 'rgba(232,84,58,0.14)' : 'rgba(142,139,134,0.12)', hv ? 'rgba(232,84,58,0.18)' : 'rgba(142,139,134,0.17)', edgeC);
            if (act('agents')) items.push({ id: zn[5], poly: boxPoly(cx0, cy0, cw, cw, z, cw) });
            var ppc = popOf('agents', i); tag(zn[4], ccx, cy0, z + cw, ppc, zn[1] > 30 ? 4 : 10, hv);
            box(ccx - 2, cy0 + cw + 0.5, 4, 4, z, 2.5, '#E8543A', '#A83018', '#7A2412', '#E8543A'); // the Alterion connector, just in front of the cube
            ctx.restore(); return;
          }
          ctx.save(); poly([[zn[0], zn[1], z], [zn[0] + zn[2], zn[1], z], [zn[0] + zn[2], zn[1] + zn[3], z], [zn[0], zn[1] + zn[3], z]]);
          if (hv) { ctx.fillStyle = 'rgba(232,84,58,0.08)'; ctx.fill(); }
          ctx.strokeStyle = hv ? '#E8543A' : mix('#3A3D3A', '#8E8B86', on); ctx.setLineDash(hv ? [] : [2, 3]); ctx.lineWidth = hv ? 1.4 : 1; ctx.stroke(); ctx.restore();
          if (act('agents')) items.push({ id: zn[5], poly: rectPoly(zn[0], zn[1], zn[2], zn[3], z) });
          var pp = Math.max(popOf('agents', i), slOf(zn[5])); flat(pp, function () { onTop(zn[4], zn[0] + 1.5, zn[1] + 3.5, z, 3.4, ink, 500, zn[2] - 3); }); tag(zn[4], zn[0] + zn[2] / 2, zn[1], z, pp, zn[1] > 30 ? 1.5 : 12, hv); /* front-row tags sit low, in the gap between the rows, so they clear the back row's drawings */ // stands on the zone's back edge, clear of its drawings
          var cx = zn[0] + zn[2] / 2, cy = zn[1] + zn[3] / 2 + 2;
          if (zn[5] === 'containers') [-8, 0, 8].forEach(function (d) { glyph('wheel', cx + d, cy + 3, z, 1, ink); });
          else if (zn[5] === 'serverless') [-8, 0, 8].forEach(function (d) { glyph('cloud', cx + d, cy + 3, z, 1, ink); });
          else if (zn[5] === 'saas') { [-6, 6].forEach(function (d) { glyph('window', cx + d, cy, z, 1, ink); glyph('window', cx + d, cy + 9, z, 1, ink); }); }
          else if (zn[5] === 'endpoints') { glyph('laptop', cx - 6, cy + 3, z, 1, ink); glyph('monitor', cx + 6, cy + 3, z, 1, ink); }
          else for (var r = 0; r < 3; r++) for (var q = 0; q < 4; q++) tet(zn[0] + 6 + q * 5.2, zn[1] + 9 + r * 5.5, z, 1.7, clock * 0.25 + r + q, ink, 0.35); // shadow agents: a ghosted crowd
          if (zn[5] !== 'shadow' && zn[5] !== 'endpoints') for (var k = 0; k < 3; k++) tet(zn[0] + 6 + k * 7, zn[1] + 8.5 + 0.8 * Math.sin(clock * 0.4 + i + k), z, 1.9, clock * 0.3 + i + k, ink, 0.85); // agents
          box(zn[0] + zn[2] / 2 - 2, zn[1] + zn[3] - 2, 4, 4, z, 2.5, '#E8543A', '#A83018', '#7A2412', '#E8543A'); // the Alterion connector
          ctx.restore();
        });
      });
      hits.push({ id: 'agents', poly: hull(zA, 24) });
      if (sv > 0.02 && SV_MODE === 'explode' && sol) solPath(zA, zP, zS);
      drawTags();
      if (sv > 0.01 && SV_MODE === 'flow' && (sol || LASTSOL)) flow2D();
      var zF = ({ agents: zA, plane: zP, systems: zS })[focus] + T, cs = [P(0, 0, zF), P(S, 0, zF), P(S, S, zF), P(0, S, zF)], back = cs.reduce(function (m, c) { return c[1] < m[1] ? c : m; });
      if (ALL) IDS.forEach(function (id) { if (!ONLY || id === ONLY) layerTag(({ agents: zA, plane: zP, systems: zS })[id] + T, false, id); }); else layerTag(zF);
      if (opts.onAnchors) { var an = {}, key = ''; [['agents', zA], ['plane', zP], ['systems', zS]].forEach(function (L) { var zz = L[1] + T, cs2 = [P(0, 0, zz), P(S, 0, zz), P(S, S, zz), P(0, S, zz)], lm = cs2.reduce(function (m, c) { return c[0] > m[0] ? c : m; }); /* the layer's right corner */ an[L[0]] = [Math.round(lm[0]), Math.round(lm[1])]; key += an[L[0]].join(','); });
        if (key !== draw.__anKey) { draw.__anKey = key; opts.onAnchors(an); } } /* the page pins its layer labels here (hero D) */
      root.style.setProperty('--layer-x', back[0].toFixed(1) + 'px'); root.style.setProperty('--layer-y', back[1].toFixed(1) + 'px'); // the focused layer's far corner, for a title pinned to it

    }

    /* ---- solution view helpers ---- */
    var SHORTN = { containers: 'Containerized', serverless: 'Serverless', saas: 'SaaS & third-party', shadow: 'Shadow', endpoints: 'Endpoint', gateway: 'Gateway', threat: 'Threat engine', policy: 'Policy engine', governance: 'Governance', eval: 'Eval engine', siem: 'SIEM & SOAR', grc: 'GRC system', cicd: 'CI/CD pipeline' };
    function solGroups() { var src = sol, out = [], byD = {}; if (!src) return out; Object.keys(src).forEach(function (id) { var d = src[id].toFixed(2); (byD[d] = byD[d] || []).push(id); }); Object.keys(byD).sort(function (a, b) { return a - b; }).forEach(function (d) { out.push(byD[d]); }); return out; }
    function solPath(zA, zP, zS) { /* exploded: one still orange path through the lit parts, in flow order */
      var at = function (id) { var zi = ZONES.map(function (z) { return z[5]; }).indexOf(id); if (zi > -1) { var zn = ZONES[zi]; return [zn[0] + zn[2] / 2, zn[1] + zn[3] / 2, zA + T + 4]; }
        var bi = BLOCK_IDS.indexOf(id); if (bi > -1) { var b = BLOCKS[bi]; return [b[0] + b[2] / 2, b[1] + b[3] / 2, zP + T + b[4] * PL.hs]; }
        var si = SYS_IDS.indexOf(id); if (si > -1) { var s2 = SYS[si]; return [s2[0] + s2[2] / 2, s2[1] + s2[3] / 2, zS + T + s2[4] * PL.hs]; } return null; };
      var G = solGroups(); ctx.save(); ctx.globalAlpha = Math.min(1, sv * 1.4); ctx.lineCap = 'round';
      for (var g = 0; g + 1 < G.length; g++) G[g].forEach(function (a) { G[g + 1].forEach(function (b) { var A = at(a), Bp = at(b), pr = slOf(b); if (!A || !Bp || pr < 0.02) return;
        var E = [A[0] + (Bp[0] - A[0]) * pr, A[1] + (Bp[1] - A[1]) * pr, A[2] + (Bp[2] - A[2]) * pr], p1 = P(A[0], A[1], A[2]), p2 = P(E[0], E[1], E[2]);
        ctx.strokeStyle = 'rgba(232,84,58,0.35)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); /* a soft glow under the line */
        ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); }); });
      G.forEach(function (grp) { grp.forEach(function (id) { var A = at(id), l = slOf(id); if (!A || l < 0.05) return; var q = P(A[0], A[1], A[2]); ctx.fillStyle = '#E8543A'; ctx.globalAlpha = Math.min(1, sv * 1.4) * l; ctx.beginPath(); ctx.arc(q[0], q[1], 3.2, 0, 7); ctx.fill(); }); });
      ctx.restore();
    }
    function flow2D() { /* flow: the solution as a flat three-row diagram, the stack faded out behind it */
      var rows = [['Your agent estate', ZONES.map(function (z) { return z[5]; }), 'tri'], ['Alterion control plane', BLOCK_IDS.slice(0, 1).concat(['threat', 'policy', 'governance', 'eval']), 'box'], ['Your existing tools', SYS_IDS, 'box']];
      var pad = 28, ys = [H * 0.24, H * 0.53, H * 0.82], pos = {}, bh = 38;
      ctx.save(); ctx.globalAlpha = sv; ctx.font = '500 11px "IBM Plex Mono", ui-monospace, Menlo, monospace'; if ('letterSpacing' in ctx) ctx.letterSpacing = '0.08em'; ctx.textBaseline = 'middle';
      rows.forEach(function (r, ri) { var n = r[1].length, cw = (W - pad * 2) / n, y = ys[ri];
        ctx.fillStyle = ri === 1 ? '#E8543A' : '#8E8B86'; ctx.textAlign = 'left'; ctx.fillText(r[0].toUpperCase(), pad, y - 46);
        ctx.strokeStyle = 'rgba(142,139,134,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pad, y - 34.5); ctx.lineTo(W - pad, y - 34.5); ctx.stroke();
        r[1].forEach(function (id, i) { var cx = pad + cw * (i + 0.5), l = slOf(id), bw = Math.min(cw - 14, 150), edge = mix('#3A3D3A', '#E8543A', l), ink = mix('#6E6B66', '#EDEDEA', l);
          if (r[2] === 'tri') { var s2 = 11; ctx.beginPath(); ctx.moveTo(cx, y - s2 - 6); ctx.lineTo(cx + s2, y + s2 * 0.7 - 6); ctx.lineTo(cx - s2, y + s2 * 0.7 - 6); ctx.closePath(); ctx.fillStyle = 'rgba(232,84,58,' + (0.06 + 0.3 * l).toFixed(3) + ')'; ctx.fill(); ctx.strokeStyle = edge; ctx.lineWidth = 1.4; ctx.setLineDash(id === 'shadow' ? [3, 2] : []); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.fillText(SHORTN[id].toUpperCase(), cx, y + 18); pos[id] = { x: cx, top: y - 18, bot: y + 28, y: y, l: cx - 14, r: cx + 14, row: ri, i: i }; }
          else { ctx.fillStyle = 'rgba(232,84,58,' + (0.04 + 0.22 * l).toFixed(3) + ')'; ctx.fillRect(cx - bw / 2, y - bh / 2, bw, bh); ctx.strokeStyle = edge; ctx.lineWidth = 1.2; ctx.strokeRect(Math.round(cx - bw / 2) + 0.5, Math.round(y - bh / 2) + 0.5, Math.round(bw), bh);
            ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.fillText(SHORTN[id].toUpperCase(), cx, y + 1); pos[id] = { x: cx, top: y - bh / 2, bot: y + bh / 2, y: y, l: cx - bw / 2, r: cx + bw / 2, row: ri, i: i }; } }); });
      var G = solGroups(); if (!G.length && LASTSOL) { G = LASTSOL; }
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (var g = 0; g + 1 < G.length; g++) G[g].forEach(function (a) { G[g + 1].forEach(function (b) { var A = pos[a], B2 = pos[b]; if (!A || !B2) return; var pr = slOf(b); if (pr < 0.02) return;
        ctx.globalAlpha = sv * pr; ctx.strokeStyle = '#E8543A'; ctx.lineWidth = 1.6; ctx.beginPath(); var end;
        if (A.row !== B2.row) { var mid = (A.bot + B2.top) / 2; ctx.moveTo(A.x, A.bot); ctx.lineTo(A.x, mid); ctx.lineTo(B2.x, mid); ctx.lineTo(B2.x, B2.top); end = [B2.x, B2.top, Math.PI / 2]; }
        else if (Math.abs(A.i - B2.i) === 1) { var dir = B2.x > A.x ? 1 : -1; ctx.moveTo(dir > 0 ? A.r : A.l, A.y); ctx.lineTo(dir > 0 ? B2.l : B2.r, B2.y); end = [dir > 0 ? B2.l : B2.r, B2.y, dir > 0 ? 0 : Math.PI]; }
        else { var lo = A.bot + 14; ctx.moveTo(A.x, A.bot); ctx.lineTo(A.x, lo); ctx.lineTo(B2.x, lo); ctx.lineTo(B2.x, B2.bot); end = [B2.x, B2.bot, -Math.PI / 2]; } /* not neighbours: route under the row */
        ctx.stroke(); var t = end[2]; ctx.beginPath(); ctx.moveTo(end[0] - 6 * Math.cos(t - 0.45), end[1] - 6 * Math.sin(t - 0.45)); ctx.lineTo(end[0], end[1]); ctx.lineTo(end[0] - 6 * Math.cos(t + 0.45), end[1] - 6 * Math.sin(t + 0.45)); ctx.stroke(); }); });
      ctx.restore();
    }
    function targets() { IDS.forEach(function (id) { tgt['on_' + id] = id === focus ? 1 : 0; tgt['hov_' + id] = hover === id && id !== focus ? 1 : 0; }); tgt.fz = Z[focus]; }
    targets();
    var visible = true, last = performance.now();
    function loop(now) {
      var dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (introT0 != null && ov > 0) { var iu = Math.max(0, Math.min(1, (now - introT0) / INTRO)); ov = 1 - (iu < 0.5 ? 4 * iu * iu * iu : 1 - Math.pow(-2 * iu + 2, 3) / 2); if (iu >= 1) { ov = 0; if (opts.onIntro) opts.onIntro(); } }
      IDS.forEach(function (id) { var g = id === focus && ov < 0.05 && !sol && sv < 0.3 ? 1 : 0; cur['pop_' + id] += Math.sign(g - cur['pop_' + id]) * Math.min(Math.abs(g - cur['pop_' + id]), reduce ? 1 : dt / 0.9); }); // titles rise over about 0.9s
      if (!(ALL || opts.warm)) { revealed = (focus === 'plane' && (ov < 0.05 || !!SEQ) && !sol) || (!!sol && layerLit('plane') && sv > 0.5); /* orange only while the plane is the layer in view */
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
        if (!e.isIntersecting && !reduce && (introT0 != null || ov < 1)) { // scrolled fully away: set the intro up again (whole stack, top layer next)
          ov = 1; introT0 = null; focus = opts.start || 'agents'; hoverItem = null; pinned = null; targets(); cur.fz = Z[focus]; IDS.forEach(function (id) { cur['on_' + id] = tgt['on_' + id]; cur['pop_' + id] = 0; });
          sol = null; sv = 0; if (!ALL && !opts.warm) { revealed = false; WARM = 0; } /* the intro replays: grey */ if (opts.onReset) opts.onReset();
        }
        if (introT0 == null && ov > 0 && e.intersectionRatio >= 0.4) introT0 = performance.now() + 450; // well in view: a beat, then settle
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
      var p = local(e), it = itemAt(p[0], p[1]); if (it) pinned = null; if (it || !pinned) setItem(it); // a window opened from the panel stays until another part is hovered
      var id = it ? focus : hitTest(p[0], p[1]); canvas.style.cursor = (id && (id !== focus || sol)) || it ? 'pointer' : 'default'; if (id !== hover) { hover = id; targets(); }
    });
    canvas.addEventListener('pointerleave', function () { hover = null; if (!pinned) setItem(null); targets(); canvas.style.cursor = 'default'; });
    canvas.addEventListener('click', function (e) { var p = local(e), id = hitTest(p[0], p[1]); if (!id || (id === focus && !sol)) return; if (sol) { sol = null; } focus = id; pinned = null; setItem(null); targets(); if (opts.onSelect) opts.onSelect(id); });
    return {
      select: function (id) { if (IDS.indexOf(id) > -1) { focus = id; pinned = null; setItem(null); targets(); } },
      replay: function () { if (reduce) return; pinned = null; setItem(null); focus = opts.start || 'agents'; targets(); cur.fz = Z[focus]; IDS.forEach(function (id) { cur['on_' + id] = tgt['on_' + id]; cur['pop_' + id] = 0; }); ov = 1; introT0 = performance.now() + 350; }, // show the whole stack again, then settle
      solution: function (steps) { /* steps: [[part ids], ...] in the order the data travels, or null to go back to the layer view */
        pinned = null; setItem(null); hoverItem = null;
        if (!steps) { sol = null; return; }
        LASTSOL = steps;
        if (ov > 0) { ov = 0; introT0 = introT0 || 0; } /* skip the rest of the intro */
        sol = {}; steps.forEach(function (ids, i) { ids.forEach(function (id) { if (sol[id] == null) sol[id] = 0.35 + i * 0.4; }); }); solT0 = performance.now();
        PARTS.forEach(function (id) { if (!inSol(id)) cur_sl[id] = Math.min(cur_sl[id], 0.4); else cur_sl[id] = 0; });
      },
      evalPulse: function (t0, period, dim) { EP = t0 == null ? null : { t0: t0, period: period || 3600, dim: dim || 300 }; }, /* from t0: active for period - dim ms, then dim ms inactive, repeating */
      sequence: function (order, t0, gap) { SEQ = order ? { order: order, t0: t0, gap: gap || 1000 } : null; }, /* light the cubes one by one from t0 (performance.now time), gap ms apart; null: together */
      solView: function (v) { SV_MODE = v === 'flow' ? 'flow' : 'explode'; },
      cubesEmpty: function (v) { EMPTY = !!v; draw(); },
      planeStyle: function (o) { for (var k3 in o) PL[k3] = +o[k3]; draw(); },
      sysStyle: function (o) { for (var k2 in o) SYSS[k2] = +o[k2]; draw(); },
      wallAlpha: function (v) { WALL_A = Math.max(0, Math.min(1, +v)); draw(); },
      light: function (id) { hoverItem = id || pinned; }, // highlight a part from outside (the panel's steps)
      showItem: function (id) { var it = null; items.forEach(function (x) { if (x.id === id) it = x; }); pinned = it ? id : null; hoverItem = '\u0000'; setItem(it); }, // open a part's info window from outside (the panel's steps); null closes it
      yaw: function (deg, persp) { setYaw(deg, persp); setItem(null); },
      settle: function () { ov = 0; introT0 = introT0 || 0; targets(); cur.fz = Z[focus]; IDS.forEach(function (id) { cur['on_' + id] = tgt['on_' + id]; cur['pop_' + id] = id === focus ? 1 : 0; }); draw(); }, // for review renders: jump to the settled view
      redraw: draw
    };
  }
  window.StackExplorerLattice = { mount: mount }; // v170 engine, kept as the "Lattice" style
})();

(function () {
  function init() {
    if (!window.StackExplorerLattice) return;
    document.querySelectorAll('canvas[data-cp-pocket]').forEach(function (cv) {
      if (cv.__cpPocket) return; cv.__cpPocket = true;
      try { StackExplorerLattice.mount(cv.parentElement, { only: 'plane', start: 'plane', noTags: true, yaw: 25 }); } catch (e) {}
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
