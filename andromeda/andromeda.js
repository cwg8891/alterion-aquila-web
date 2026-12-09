/* Andromeda product page animation, andromeda-v4. Built by review/andromeda/staging/build.py */
window.SHOTS = window.SHOTS || {};
/* Shared engine for the /goswipe camera round (2026-12-03), from review/andromeda/anim/andromeda-hero-d.js.
   Every design is only a camera path: window.SHOTS[id] = function (t, S) -> {pos, tgt, roll, f, far, up?}.
   (Original header:) Same story as andromeda-hero-c.js: each row is a fresh
   set of agents; under every agent an evaluation row appears (two candidates on 90-degree elbows, one chosen in
   Warm 500, nobody disappears); then the next row of new agents. Rows grow 1, 2, 4 ... 256. The rows float in 3D
   space (no planes, no floors, no edge fades) and a free camera flies through them:
     'crane' - starts at eye level beside the first agent, rises and pulls back as rows pour in, ends high above
               rows running to the horizon.
     'orbit' - circles the growing evaluation, climbing and widening as it grows.
     'fly'   - skims low between the agents, banking as new rows appear ahead, then pulls up hard to reveal it all.
   API: ANDRO.mount(container, mode), ANDRO.setBeat(n). Test: ?t=seconds. */
(function () {
  var OR = '210,74,47', GL = '142,139,134', GR = '71,213,83', HDG = '58,61,58', HGM = '110,107,102', HG1 = '83,88,85';   // Helix greys: #3A3D3A wires, #6E6B66 secondary
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T0 = 0.6, GT = 1.6, G = 9, END = T0 + (G - 1) * GT, HOLD = 3.2, FADE = 0.8, CYC = END + HOLD + FADE;
  var SP = 4.8, R = 0.9, CD = 1.25, E = 4.6, K = 4.2, DZ = E + K;   // world layout: spacing, radius, candidate offset, gaps
  var TV = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], TE = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
  function rotT(r, rot) {
    var ax = rot[0], ay = rot[1], az = rot[2];
    return TV.map(function (v) {
      var x = v[0], y = v[1], z = v[2], y2, z2, x2;
      y2 = y * Math.cos(ax) - z * Math.sin(ax); z2 = y * Math.sin(ax) + z * Math.cos(ax); y = y2; z = z2;
      x2 = x * Math.cos(ay) + z * Math.sin(ay); z2 = -x * Math.sin(ay) + z * Math.cos(ay); x = x2; z = z2;
      x2 = x * Math.cos(az) - y * Math.sin(az); y2 = x * Math.sin(az) + y * Math.cos(az); x = x2; y = y2;
      return [x * r, y * r];
    });
  }
  function hash(a, b) { var h = (a * 374761393 + (b % 1000003) * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function pick(g, i) { return hash(g + 5, i) < 0.5 ? 0 : 1; }
  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function eoc(u) { u = cl(u); return 1 - Math.pow(1 - u, 3); }
  function eio(u) { u = cl(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function lerp3(a, b, u) { return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }
  function rowN(g) { return A.grow ? (g === 0 ? 1 : Math.max(g + 1, Math.round(A.base * Math.pow(A.grow, g)))) : Math.max(1 << g, A.minRow || 0); }   // grow: a flat-topped wedge, each row ~grow x wider        // a shot may fill every row out to a minimum width
  function ax(g, i) { return (i - (rowN(g) - 1) / 2) * SP; }
  function groupState(g, t) {
    var tg = g === 0 ? 0 : T0 + (g - 1) * GT, lt = t - tg;
    return { on: t >= tg, row: eoc(lt / 0.5), ln: eoc((lt - 0.45) / 0.5), cand: eoc((lt - 0.75) / 0.45), pk: lt - 1.15 };
  }

  var A = { el: null, cv: null, ctx: null, w: 0, h: 0, dpr: 1, t0: 0, freeze: null, mode: 'crane', opts: {} };
  function resize() {
    var r = A.el.getBoundingClientRect(); A.dpr = Math.min(2, window.devicePixelRatio || 1);
    A.w = Math.max(1, r.width); A.h = Math.max(1, r.height);
    A.cv.width = Math.round(A.w * A.dpr); A.cv.height = Math.round(A.h * A.dpr);
  }

  /* camera: position, look-at target, roll, focal length -> projector */
  function camera(pos, tgt, roll, f, upHint) {
    var fw = [tgt[0] - pos[0], tgt[1] - pos[1], tgt[2] - pos[2]], fl = Math.hypot(fw[0], fw[1], fw[2]); fw = fw.map(function (v) { return v / fl; });
    var u0 = upHint || [0, 1, 0], rt = [fw[1] * u0[2] - fw[2] * u0[1], fw[2] * u0[0] - fw[0] * u0[2], fw[0] * u0[1] - fw[1] * u0[0]];   // right = forward x up
    var rl = Math.hypot(rt[0], rt[1], rt[2]); if (rl < 1e-6) { rt = [1, 0, 0]; rl = 1; } rt = [rt[0] / rl, rt[1] / rl, rt[2] / rl];
    var up = [rt[1] * fw[2] - rt[2] * fw[1], rt[2] * fw[0] - rt[0] * fw[2], rt[0] * fw[1] - rt[1] * fw[0]];
    var cr = Math.cos(roll), sr = Math.sin(roll);
    return function (p) {
      var d = [p[0] - pos[0], p[1] - pos[1], p[2] - pos[2]];
      var z = d[0] * fw[0] + d[1] * fw[1] + d[2] * fw[2]; if (z < 0.6) return null;
      var x = d[0] * rt[0] + d[1] * rt[1] + d[2] * rt[2], y = d[0] * up[0] + d[1] * up[1] + d[2] * up[2];
      var X = f * x / z, Y = f * y / z, x2 = X * cr - Y * sr, y2 = X * sr + Y * cr;
      return { x: A.w / 2 + x2, y: A.h / 2 - y2, s: f / z, z: z };
    };
  }

  function agent(ctx, x, y, r, al, hot, glow, seed, t, hc, cc) {
    var HC = hc || OR, CC = cc || GL;
    if (al < 0.01 || r < 0.35 || x < -r - 4 || x > A.w + r + 4 || y < -r - 4 || y > A.h + r + 4) return;
    if (r < 1.6) { ctx.globalAlpha = al; ctx.fillStyle = 'rgb(' + (hot ? HC : CC) + ')'; ctx.fillRect(x - 0.9, y - 0.9, 1.8, 1.8); ctx.globalAlpha = 1; return; }
    var rr = r * (1 + 0.2 * glow), V = rotT(rr / 1.6, [t * 0.30 + seed * 1.7, t * 0.24 + seed * 2.3, t * 0.18 + seed * 0.9]).map(function (p) { return [x + p[0], y + p[1]]; });
    if (hot) {
      ctx.beginPath(); ctx.moveTo(V[0][0], V[0][1]); for (var k = 1; k < 4; k++) ctx.lineTo(V[k][0], V[k][1]); ctx.closePath();
      ctx.globalAlpha = al * (0.12 + 0.35 * glow); ctx.fillStyle = 'rgb(' + HC + ')'; ctx.fill();
    }
    ctx.globalAlpha = Math.min(1, al * (hot ? 0.95 : 0.8)); ctx.strokeStyle = 'rgb(' + (hot ? HC : CC) + ')';
    ctx.lineWidth = Math.max(0.6, Math.min(2.2, r * 0.09)) * (1 + 0.7 * glow); ctx.lineJoin = 'round';
    ctx.beginPath(); TE.forEach(function (e) { ctx.moveTo(V[e[0]][0], V[e[0]][1]); ctx.lineTo(V[e[1]][0], V[e[1]][1]); }); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  function polyK(ctx, P, k, col, al, lw) {
    if (k <= 0 || al < 0.01) return;
    var L = [], tot = 0, i;
    for (i = 1; i < P.length; i++) { var d = Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y); L.push(d); tot += d; }
    var rem = tot * k; ctx.globalAlpha = al; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'miter'; ctx.beginPath(); ctx.moveTo(P[0].x, P[0].y);
    for (i = 1; i < P.length && rem > 0; i++) { var f = Math.min(1, rem / (L[i - 1] || 1)); ctx.lineTo(P[i - 1].x + (P[i].x - P[i - 1].x) * f, P[i - 1].y + (P[i].y - P[i - 1].y) * f); rem -= L[i - 1]; }
    ctx.stroke(); ctx.globalAlpha = 1;
  }

  /* after the first wave: a thunderstorm. Every ~1.8s a storm cell strikes one patch of the fleet; the strike spreads out
     from its center, most winners in the patch get a pulse and glow, then the next cell hits somewhere else (two cells overlap). */
  var FINt = 1e9, WSP = 0.85, WGAP = 1.0;                           // finale: two fast waves (start, crossing time, gap between them)
  function wave(it, t) { return -1;   // (2026-12-04) final waves removed at the user's request; storm settles, then still
    var b = FINt + it.g / Math.max(1, G - 1) * WSP, w2 = t - b - WGAP; return w2 >= 0 ? w2 : t - b; }
  function spor(it, pkL, t) {
    if (pkL < 1.2) return -1;
    var late = t > FINt;                                               // after the build settles: keeps pulsing forever, smaller and more sporadic
    for (var o = 0; o < (late ? 1 : 2); o++) {
      var per = late ? 2.6 : 1.8, tt = t + o * per / 2, k = Math.floor(tt / per), lc = tt - k * per;
      var gc = 2 + hash(k * 7 + o, 991) * (G - 2), xc = (hash(k * 13 + o, 577) - 0.5) * 110;
      var dg = (it.g - gc) / (late ? 1.8 : 3), dx = (it.x0 - xc) / (late ? 20 : 38), d2 = dg * dg + dx * dx; if (d2 > 1) continue;   // bigger patches (2026-12-04); smaller once settled
      if (hash(it.g * 31 + k, it.i) > (late ? 0.7 - 0.35 * d2 : 0.98 - 0.3 * d2)) continue;
      var c = lc - Math.sqrt(d2) * 0.6 - hash(it.i + k * 3, it.g) * 0.12;      // spreads out from the strike point
      if (c < 0) continue; if (c < 0.4) return c / 0.4; if (c < 1.1) return 1 + (c - 0.4);
    }
    return -1;
  }
  function polySeg(ctx, P, a, b, col, al, lw) {
    var L = [], tot = 0, i; for (i = 1; i < P.length; i++) { var d = Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y); L.push(d); tot += d; }
    function at(s) { for (var j = 0; j < L.length; j++) { if (s <= L[j]) { var f = s / (L[j] || 1); return [P[j].x + (P[j + 1].x - P[j].x) * f, P[j].y + (P[j + 1].y - P[j].y) * f]; } s -= L[j]; } return [P[P.length - 1].x, P[P.length - 1].y]; }
    var s0 = cl(a) * tot, s1 = cl(b) * tot; if (s1 - s0 < 0.5) return; var p0 = at(s0), acc = 0;
    ctx.globalAlpha = al; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]);
    for (i = 0; i < L.length; i++) { acc += L[i]; if (acc > s0 && acc < s1) ctx.lineTo(P[i + 1].x, P[i + 1].y); }
    var p1 = at(s1); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); ctx.lineCap = 'butt'; ctx.globalAlpha = 1;
  }
  /* on-screen gap to the next row: rows packed closer than ~10px fade out (no bright band at the horizon) */
  function rowGap(Pj, it) { var pn = Pj([it.x0, 0, it.za + DZ]); return pn ? cl((Math.abs(pn.y - it.pa.y) - 3) / 9) : 0; }
  /* the scene: every group's agents and evaluations, far to near so near ones draw on top */
  function scene(ctx, Pj, t, T, master, far, dim, gw, tp) {
    if (tp == null) tp = t;
    var items = [];
    for (var g = 0; g < G; g++) {
      var st = groupState(g, t); if (!st.on) break;
      var n = rowN(g), za = g * DZ, zc = za + E;
      for (var i = 0; i < n; i++) {
        var x0 = ax(g, i), pa = Pj([x0, 0, za]); if (!pa || pa.z > far || pa.z < 2.5) continue;
        if (pa.x < -300 || pa.x > A.w + 300 || pa.y < -300 || pa.y > A.h + 300) continue;
        items.push({ z: pa.z, g: g, i: i, st: st, pa: pa, x0: x0, za: za, zc: zc });
      }
    }
    items.sort(function (a, b) { return b.z - a.z; });
    items.forEach(function (it) {
      var st = it.st, pa = it.pa, fog = cl(1.25 - it.z / far) * (dim ? cl(pa.s * SP / 9) * rowGap(Pj, it) : 1), al = master * fog,   /* dim: crowded far rows fade instead of piling into a bright band */ ra = R * pa.s, pk = pick(it.g, it.i), pkL = gw ? st.pk - hash(it.g + 17, it.i) * 0.8 : st.pk;   /* gw: green winners, picks staggered per agent so activity ripples */
      for (var c = 0; c < 2; c++) {
        var xc = it.x0 + (c ? CD : -CD), chosen = c === pk;
        var P = [Pj([it.x0, -R, it.za]), Pj([it.x0, -R, it.za + E / 2]), Pj([xc, -R, it.za + E / 2]), Pj([xc, -R, it.zc])];
        var lw = Math.max(0.6, Math.min(1.6, ra * 0.08));
        if (P[0] && P[1] && P[2] && P[3]) {
          if (!gw) polyK(ctx, P, st.ln, 'rgb(' + (chosen ? OR : GL) + ')', al * (chosen ? 0.85 : 0.5), lw);
          else { polyK(ctx, P, st.ln, 'rgb(' + HDG + ')', al * 0.95, lw);                     // lines stay grey; data runs down to the winner
            if (!A.opts.noPulse && chosen && pkL > -0.55 && pkL < 0.05) { var u = (pkL + 0.55) / 0.55; polySeg(ctx, P, u - 0.35, u, 'rgb(' + GR + ')', al * 0.95, lw * 1.6); }
            var wv = chosen ? wave(it, t) : -1;
            if (wv >= 0 && wv < 0.45) { polyK(ctx, P, 1, 'rgb(' + GR + ')', al * 0.85, lw * 2); polySeg(ctx, P, wv / 0.45 - 0.6, wv / 0.45, 'rgb(' + GR + ')', al, lw * 4.2); }
            var sp = chosen && !A.opts.noPulse ? spor(it, pkL + (tp - t), tp) : -1; if (sp >= 0 && sp < 1) { polyK(ctx, P, 1, 'rgb(' + GR + ')', al * 0.6 * (1 - sp), lw * 1.6); polySeg(ctx, P, sp - 0.5, sp, 'rgb(' + GR + ')', al, lw * 3.4); } }
        }
        var pc = Pj([xc, 0, it.zc]);
        if (pc) { var rc = R * 0.85 * pc.s, glow = chosen && pkL > 0 && !A.opts.noPulse ? Math.exp(-Math.pow((pkL - 0.2) / 0.18, 2)) : 0; if (gw && chosen && !A.opts.noPulse) { var wq = wave(it, t); if (wq >= 0.45 && wq < 1.35) glow = Math.max(glow, 2.4 * Math.sin((wq - 0.45) / 0.9 * Math.PI)); var sq = spor(it, pkL + (tp - t), tp); if (sq >= 1 && sq < 1.7) glow = Math.max(glow, 1.8 * Math.sin((sq - 1) / 0.7 * Math.PI)); }
          agent(ctx, pc.x, pc.y, rc * (0.6 + 0.4 * st.cand), st.cand * al, chosen && pkL > 0, glow, 500 + it.g * 211 + (it.i % 997) * 2 + c, T, gw ? GR : OR, gw ? HGM : GL);
          if (gw && chosen && A.opts.rings && pkL > 0.25) {        // beat 03: each winner gets its loop (grey ring + a green tracker running round)
            var rr = rc * 1.75, ka = eoc((pkL - 0.25) / 0.5);
            if (rr > 2.2) { ctx.globalAlpha = al * 0.9 * ka; ctx.strokeStyle = 'rgb(' + HG1 + ')'; ctx.lineWidth = Math.max(0.6, rc * 0.07); ctx.beginPath(); ctx.arc(pc.x, pc.y, rr, 0, 6.283 * ka); ctx.stroke();
              var ma = (tp * 1.7 + hash(it.g + 91, it.i) * 6.283) % 6.283; ctx.strokeStyle = 'rgb(' + GR + ')'; ctx.lineWidth = Math.max(1, rc * 0.14); ctx.beginPath(); ctx.arc(pc.x, pc.y, rr, ma, ma + 0.9); ctx.stroke(); ctx.globalAlpha = 1; }
          } }
      }
      agent(ctx, pa.x, pa.y, ra * (0.6 + 0.4 * st.row), st.row * al, false, 0, it.g * 131 + (it.i % 997), T);
    });
  }


  /* helpers handed to every shot function */
  var S = { T0: T0, GT: GT, G: G, END: END, HOLD: HOLD, CYC: CYC, SP: SP, DZ: DZ, E: E, R: R,
    cl: cl, eoc: eoc, eio: eio, lerp: lerp, lerp3: lerp3,
    grown: function (t) { return t < T0 ? 0 : Math.min(G - 1, (t - T0) / GT + 1); },          // rows started (float, 0..G-1)
    zRow: function (g) { return g * DZ; },                                                         // depth of row g
    rowHalfWidth: function (g) { return ((1 << g) - 1) / 2 * SP; } };
  window.SHOTS = window.SHOTS || {};
  function frame(now) {
    if (!A.ctx) return;
    var T = A.freeze != null ? A.freeze : (now - A.t0) / 1000; if (RM) T = END; var RK = A.opts.restartKey || 'HERO_RESTART'; if (window[RK]) { A.t0 = now; window[RK] = 0; T = 0; A.endDrawn = 0; }
    if (A.opts.onKey && !window[A.opts.onKey]) { if (A.freeze == null && !RM) requestAnimationFrame(frame); return; }   // hidden instance: don't draw   // option tabs restart the hero
    if (window.HERO_T != null && !A.opts.restartKey) T = window.HERO_T;   // tuner time scrubber
    var s0 = A.start || 0, t = s0 + T % (CYC - s0), ctx = A.ctx, tLive = t;
    if (A.finale) {                                                   // finale: build, storm, one final wave, then stand still (no fade, no loop)
      FINt = END + 4.0; var TEND = FINt + 0.6; var tLive = s0 + T; t = Math.min(tLive, TEND);   // build + camera hold at TEND; pulses keep a live clock
    }
    ctx.setTransform(A.dpr, 0, 0, A.dpr, 0, 0); ctx.clearRect(0, 0, A.w, A.h);
    var fin = s0 ? 0.9 : 0.4;                                        // a shot that starts mid-way fades in what is already there
    var master = t - s0 < fin ? (t - s0) / fin : !A.finale && t > END + HOLD ? 1 - cl((t - END - HOLD) / FADE) : 1;
    var fn = window.SHOTS[A.mode]; if (!fn) return;
    var sv = window.HERO_TUNE; if (A.opts.ignoreTune) window.HERO_TUNE = null;   // beat 03 keeps the default camera whatever hero tab is picked
    var s = fn(t, S, A.w, A.h); window.HERO_TUNE = sv; var Pj = camera(s.pos, s.tgt, s.roll || 0, (s.f || 0.95) * A.w, s.up);
    if (s.bend) {                                                    // curl: rows bend along an arc toward the camera's side as they recede
      var P0 = Pj, bnd = s.bend, Rb = 1 / bnd, bdir = s.pos[1] < 0 ? -1 : 1;
      Pj = function (p) { if (p[2] <= 0) return P0(p); var th = p[2] * bnd, c = Math.cos(th), sn = Math.sin(th);
        return P0([p[0], bdir * Rb * (1 - c) + p[1] * c, Rb * sn - bdir * p[1] * sn]); };
    }
    scene(ctx, Pj, t, T, master, s.far || 420, s.dim, s.greenWin, A.finale ? tLive : t);
    if (A.freeze == null && !RM) requestAnimationFrame(frame);
  }
  window.ANDRO = {
    mount: function (el, mode, opts) {
      A.opts = opts || {};
      var fn0 = window.SHOTS[mode];                                 // a shot may set its own row count and row interval
      if (fn0 && (fn0.rows || fn0.gt)) { G = fn0.rows || G; GT = fn0.gt || GT; END = T0 + (G - 1) * GT; CYC = END + HOLD + FADE;
        S.G = G; S.GT = GT; S.END = END; S.CYC = CYC; }
      A.start = fn0 && fn0.start || 0;
      A.minRow = fn0 && fn0.minRow || 0; A.grow = fn0 && fn0.grow || 0; A.finale = !!(fn0 && fn0.finale); A.base = fn0 && fn0.base || 8;                              // optional: begin the loop this many seconds in
      A.el = el; A.mode = mode; A.cv = document.createElement('canvas'); A.cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
      el.appendChild(A.cv); A.ctx = A.cv.getContext('2d');
      var q = new URLSearchParams(location.search); if (q.get('t') != null) A.freeze = +q.get('t');
      resize(); addEventListener('resize', function () { resize(); A.endDrawn = 0; if (A.freeze != null || RM) frame(0); });
      A.t0 = performance.now(); requestAnimationFrame(frame);
    }
  };
})();

window.ANDRO_HERO = window.ANDRO;
/* agent 2 shots */

/* a2-21 Long side slide: the Crane's opening, then a much longer lateral truck. The camera rises and slides far out to the
   left while still looking back across the rows, so every new row lands as a longer diagonal stripe running off the frame. */
SHOTS['a2-21'] = function (t, S) {
  var gr = S.grown(t), zN = Math.max(0, gr - 1) * S.DZ, v = S.eio(S.cl(t / (S.END + 1.6))), w = S.eio(S.cl((t - 0.8) / (S.END + 0.8)));
  var drift = S.cl((t - S.END) / (S.HOLD + 0.8)) * 6;
  var pos = [S.lerp(4, -78, w) - drift, S.lerp(3.2, 46, Math.pow(v, 0.8)), S.lerp(-10.5, zN - 34, v)];
  var tgt = [S.lerp(0.3, -6, v), S.lerp(0, 0, v), S.lerp(2.2, zN * 0.5 + 4, v)];
  return { pos: pos, tgt: tgt, roll: 0.06 * (1 - v) - 0.05 * Math.sin(Math.PI * w), f: 0.95, far: 800 };
};

/* a2-29 Swing over the top: starts at eye level like the Crane, pulls to the side as it rises (side-on mid-run), then keeps
   swinging around and over to a near top-down from behind: the one agent sits at the top of the frame, rows pour downward. */
SHOTS['a2-29'] = function (t, S) {
  var u = S.eio(S.cl((t - 0.9) / (S.END + 0.6))), phi = Math.PI * u;
  var zc = S.lerp(2.2, 37, S.eio(S.cl((t - 0.9) / (S.END - 0.4)))), h = S.lerp(3.2, 132, Math.pow(u, 1.15)), rh = 11 + 46 * Math.sin(Math.PI * Math.pow(u, 0.9));
  var hold = S.cl((t - S.END) / (S.HOLD + 0.8));
  h += hold * 6;
  return { pos: [4 * (1 - u) - Math.sin(phi) * rh, h, zc - Math.cos(phi) * rh], tgt: [0, 0, zc], roll: 0.05 * (1 - u), f: 0.95, far: 800 };
};

/* a2-36 Down the rails: a side pull that keeps going until the camera is far out over the long rows, looking back along
   them, so the nine rows turn into parallel rails of agents running to a vanishing point. */
SHOTS['a2-36'] = function (t, S) {
  var gr = S.grown(t), zN = Math.max(0, gr - 1) * S.DZ, v = S.eio(S.cl((t - 0.8) / (S.END + 0.8)));
  var pos = [S.lerp(5, 120, v), S.lerp(3.2, 58, Math.pow(v, 0.75)), S.lerp(-10, zN * 0.4 - 6, v)];
  var yaw = S.lerp(-0.1, -Math.PI * 0.4, v), dx = Math.sin(yaw), dz = Math.cos(yaw);
  var far = [pos[0] + dx * 120, pos[1] - S.lerp(3, 62, v), pos[2] + dz * 120];
  var mid = S.lerp3([0.4, 0, 2.2], [pos[0] * 0.35, 0, zN * 0.55 + 3], S.eio(S.cl((t - 1.4) / 3.5)));
  var tgt = S.lerp3(mid, far, S.eio(S.cl((t - 4.5) / (S.END - 4.5))));
  return { pos: pos, tgt: tgt, roll: 0.05 * (1 - v) + 0.06 * v, f: 0.95, far: 900 };
};

/* per your note: the multiplication kept going for two more rows (11 rows, up to 1,024 agents in the last one) */
SHOTS['a2-36'].rows = 12;   // more rows at the end: up to 2,048 agents in the last row
SHOTS['a2-36'].gt = 0.8;     // faster still: rows 0.8s apart (was 1.6s, then 1.1s)
SHOTS['a2-36'].start = 2.5;  // begins about 2.5s in; what is on screen there fades in

/* Rising rails (2026-12-04): the camera sits below the rows and looks slightly up, so the first agent is near the top
   of the frame and each new row lands further down, receding to a horizon low in the frame (infinity, no brightness).
   It pulls back and down as the rows multiply, so the root, its pair and the chosen one stay readable. */
SHOTS['rails-up'] = function (t, S) {
  /* orbit camera with a start and an end keyframe (0 / 1 suffix). e = elevation (deg, - below the rows, + above),
     a = azimuth (deg), d = distance from the target, td / th / tx = target depth / height / side, lp / ly = look offset
     pitch / yaw (deg, aims away from the target), r = roll (deg), f = lens. The tuner overrides any of these live. */
  /* defaults = 6 Telephoto wall (user's pick 2026-12-04); the earlier rising-rails values were e -35, d 7.3 → 31.7, lp -12, f 1.2 */
  var P = Object.assign({ e0: 40, e1: 40, a0: 0, a1: 0, d0: 330, d1: 300, td0: 45, td1: 45, th0: 0, th1: 0, tx0: 0, tx1: 0,
    c0: 0, c1: 0, lp0: 0.6, lp1: 0.6, ly0: 0, ly1: 0, r0: 0, r1: 0, f0: 3.2, f1: 3.2,   /* (2026-12-04) steeper + closer: fills ~70% of the height; the 16-row gradual taper was tried and reverted */ moveStart: 0.4, moveLen: 1 }, window.HERO_TUNE || {});
  var u0 = S.cl((t - P.moveStart) / Math.max(0.2, (S.END + 0.6) * P.moveLen)), v = P.ease === 'lin' ? (u0 < 0.8 ? u0 : 0.8 + 0.2 * S.eoc((u0 - 0.8) / 0.2)) : S.eio(u0), D = Math.PI / 180;   // 'lin': a steady, continuous move that settles at the end
  function k(n) { return S.lerp(+P[n + '0'], +P[n + '1'], v); }
  var e = Math.max(-89.5, Math.min(89.5, k('e'))) * D, a = k('a') * D, d = Math.max(0.5, k('d'));
  var T = [k('tx'), k('th'), k('td')], pos = [T[0] + Math.sin(a) * Math.cos(e) * d, T[1] + Math.sin(e) * d, T[2] - Math.cos(a) * Math.cos(e) * d];
  var bx = T[0] - pos[0], by = T[1] - pos[1], bz = T[2] - pos[2], bl = Math.hypot(bx, by, bz) || 1;
  var pit = Math.asin(by / bl) + k('lp') * D, yaw = Math.atan2(bx, bz) + k('ly') * D; pit = Math.max(-1.56, Math.min(1.56, pit));
  var tgt = [pos[0] + Math.sin(yaw) * Math.cos(pit) * 20, pos[1] + Math.sin(pit) * 20, pos[2] + Math.cos(yaw) * Math.cos(pit) * 20];
  var cu = k('c'); return { greenWin: 1, bend: Math.abs(cu) > 0.05 ? cu * D / 100 : 0, pos: pos, tgt: tgt, roll: k('r') * D, f: k('f'), far: 900, dim: P.dim === 0 ? 0 : 1, up: [Math.sin(yaw) * -Math.sin(pit), Math.cos(pit), Math.cos(yaw) * -Math.sin(pit)] };
};
SHOTS['rails-up'].rows = 12; SHOTS['rails-up'].gt = 0.2; SHOTS['rails-up'].start = 0.5;   // (2026-12-04) faster still: rows 0.2s apart, whole fleet on screen ~2.3s in
SHOTS['rails-up'].finale = true;   // (2026-12-04) ends on one strong data wave from the bottom row to the top, then stands still
(function () { var T = window.HERO_TUNE || {}; if (T.rows) SHOTS['rails-up'].rows = T.rows; if (T.gt) SHOTS['rails-up'].gt = T.gt; if (T.start != null) SHOTS['rails-up'].start = T.start; if (T.minRow != null) SHOTS['rails-up'].minRow = T.minRow; if (T.grow != null) SHOTS['rails-up'].grow = T.grow; if (T.base != null) SHOTS['rails-up'].base = T.base; })();   // HERO_ROWS: tuner overrides

/* Andromeda product page v2, final story beats (picked 2026-12-04 from the rating page):
   01 Real traffic = Replay ledger (beat 01 /goswipe a1-7), 02 + 03 = The loop, literally (beats 02+03 /goswipe a2-36).
   Engine = the alt beats engine with the design registries; designs inlined below. Each beat crossfades into the next. */
window.ALT_V1 = {}; window.ALT_V2 = {}; window.ALT_V3 = {};
/* Andromeda v2, alternative story beats 01-03 (2026-12-03). Used after the hero on product page v2 when ?beats=alt.
   01 Real traffic: a laptop at left center streams real conversations on its screen; a line runs up and right to a
      larger Andromeda replay window that processes them and streams them down (90-degree elbows) to two agents:
      BASELINE and CANDIDATE.
   02 Continuous improvement: the candidate (lower right) wins; a check in a ring appears beside it and fades. The camera
      zooms onto it while the rest fades. Three small-language-model agents above watch it through data lines. The left
      one flashes DRIFT DETECTED (orange) as the agent degrades; the right two point RECOMMENDING IMPROVEMENTS (green)
      down at it, and it snaps back to an improved version of itself. Repeats.
   03 Whole estate: the same loop for nine agents in three rows of three. Each gets its data from a small window above,
      is watched by three tiny agents, and cycles through DRIFT DETECTED and IMPROVING at its own offset.
   Agents: grey #8E8B86 wireframe tetrahedrons tumbling slowly, Warm 500 #D24A2F when active. Panels in the Aquila style
   (#131211 fill, #4A4845 stroke, IBM Plex Mono). No planes, no floors, no edge fades.
   API: ANDRO.mount(container), ANDRO.setBeat(n) (0 = idle/hidden, 1-3 = beats). Test: ?abeat=n&at=seconds freezes a beat. */
(function () {
  var OR = '#D24A2F', GL = '#8E8B86', GREEN = '#47D553', TXT = '#B9B5AE', DIM = '#6E6B66', PF = '#131211', PS = '#4A4845', SIG = '#FF7A4A', SIGH = '#FFB08A';
  var MONO = "'IBM Plex Mono', ui-monospace, Menlo, monospace";
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function eoc(u) { u = cl(u); return 1 - Math.pow(1 - u, 3); }
  function eio(u) { u = cl(u); return u * u * (3 - 2 * u); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function appr(c, t, rate, dt) { return c + (t - c) * (1 - Math.exp(-rate * dt)); }

  /* world layout (a 1000-unit square for beats 01-02; the estate grid sits below at y ~1500) */
  var LAP = { x: 230, y: 560, w: 250, h: 160 }, WIN = { x: 650, y: 330, w: 300, h: 170 };
  var AG_L = { x: 555, y: 735 }, AG_R = { x: 775, y: 735 }, AGR = 44;
  var SLM = [{ x: 690, y: 585 }, { x: 775, y: 585 }, { x: 860, y: 585 }], SLR = 15;
  var CELLS = []; for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) CELLS.push({ x: 300 + c * 200, y: 1330 + r * 200, k: r * 3 + c });
  var CAM = { 1: { x: 520, y: 535, f: 860 }, 2: { x: 775, y: 640, f: 470 }, 3: { x: 500, y: 1520, f: 760 } };

  var STREAM = [['conv 3306 · billing', DIM], ['user: reset vpn access for the new hire', TXT], ['agent: done. confirmation sent', TXT], ['task pass · 0.9s · $0.002', '#EDEDEA'],
    ['conv 1187 · it desk', DIM], ['user: why was claim 88231 denied', TXT], ['agent: form 7 is missing. link sent', TXT], ['task pass · 1.2s · $0.003', '#EDEDEA'],
    ['conv 0412 · claims', DIM], ['user: move the meeting to friday 10:00', TXT], ['agent: moved. invites updated', TXT], ['task fail · 2.8s · $0.006', OR],
    ['conv 2041 · support', DIM], ['user: summarize the open incidents', TXT], ['agent: three open. one sev 2', TXT], ['task pass · 1.6s · $0.004', '#EDEDEA']];

  var TV = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], TE = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
  function rotT(r, rot) {
    var ax = rot[0], ay = rot[1], az = rot[2];
    return TV.map(function (v) {
      var x = v[0], y = v[1], z = v[2], y2, z2, x2;
      y2 = y * Math.cos(ax) - z * Math.sin(ax); z2 = y * Math.sin(ax) + z * Math.cos(ax); y = y2; z = z2;
      x2 = x * Math.cos(ay) + z * Math.sin(ay); z2 = -x * Math.sin(ay) + z * Math.cos(ay); x = x2; z = z2;
      x2 = x * Math.cos(az) - y * Math.sin(az); y2 = x * Math.sin(az) + y * Math.cos(az); x = x2; y = y2;
      return [x * r, y * r];
    });
  }

  var A = { el: null, cv: null, ctx: null, w: 1, h: 1, dpr: 1, beat: 0, tb: 0, t: 0, prev: 0, cam: { x: 520, y: 560, f: 1000 },
    al: { a: 0, win: 0, b: 0, c: 0, all: 0 }, chk: -1, freeze: null, last: 0, visible: true };
  function resize() { var r = A.el.getBoundingClientRect(); A.dpr = Math.min(2, window.devicePixelRatio || 1); A.w = Math.max(1, r.width); A.h = Math.max(1, r.height); A.cv.width = Math.round(A.w * A.dpr); A.cv.height = Math.round(A.h * A.dpr); }
  function S() { return Math.min(A.w, A.h) / A.cam.f; }                                  // px per world unit
  function P(x, y) { var s = S(); return [A.w / 2 + (x - A.cam.x) * s, A.h / 2 + (y - A.cam.y) * s]; }

  /* ---------- drawing helpers (screen space) ---------- */
  function agent(ctx, x, y, r, al, o) {
    o = o || {}; if (al < 0.01) return;
    var t = A.t, sd = o.seed || 0, sag = o.sag || 0, glow = o.glow || 0, hot = o.hot || 0, HC = o.col || OR, CC = o.cold || GL;
    var V = rotT(r / 1.6 * (1 + 0.15 * glow), [t * 0.30 + sd * 1.7, t * 0.24 + sd * 2.3, t * 0.18 + sd * 0.9]).map(function (p, i) { return [x + p[0], y + p[1] + (i === 0 ? sag * r * 0.5 : 0)]; });
    if (hot > 0.02) { ctx.beginPath(); ctx.moveTo(V[0][0], V[0][1]); for (var k = 1; k < 4; k++) ctx.lineTo(V[k][0], V[k][1]); ctx.closePath(); ctx.globalAlpha = al * (0.08 + 0.3 * glow) * hot; ctx.fillStyle = HC; ctx.fill(); }
    ctx.globalAlpha = al * (o.dashed ? 0.55 : 0.85); ctx.strokeStyle = hot > 0.5 ? HC : CC; ctx.lineWidth = Math.max(0.8, Math.min(2.2, r * 0.06)) * (1 + 0.6 * glow); ctx.lineJoin = 'round';
    ctx.setLineDash(o.dashed ? [Math.max(2, r * 0.12), Math.max(2, r * 0.12)] : []);
    var ex = o.explode || 0, cx0 = (V[0][0] + V[1][0] + V[2][0] + V[3][0]) / 4, cy0 = (V[0][1] + V[1][1] + V[2][1] + V[3][1]) / 4;
    ctx.beginPath(); TE.forEach(function (e) { var mx = (V[e[0]][0] + V[e[1]][0]) / 2 - cx0, my = (V[e[0]][1] + V[e[1]][1]) / 2 - cy0, dx = mx * ex, dy = my * ex;
      ctx.moveTo(V[e[0]][0] + dx, V[e[0]][1] + dy); ctx.lineTo(V[e[1]][0] + dx, V[e[1]][1] + dy); }); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  }
  function track(ctx, pts, k, al, col) {                                                 // a data line, drawn in up to fraction k
    if (k <= 0 || al < 0.01) return; var L = [], tot = 0, i;
    for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    var rem = tot * cl(k); ctx.globalAlpha = 0.85 * al; ctx.strokeStyle = col || OR; ctx.lineWidth = 1.4; ctx.lineJoin = 'miter'; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (i = 1; i < pts.length && rem > 0; i++) { var f = Math.min(1, rem / (L[i - 1] || 1)); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); rem -= L[i - 1]; }
    ctx.stroke(); ctx.globalAlpha = 1;
  }
  function signal(ctx, pts, t, al, period, seed, col) {                                        // a short streak running along a line, toward its end
    if (al < 0.01 || t < 0) return; var Pd = period || 1.4, D = 0.75, cc = (t + (seed || 0) * 0.37) % Pd; if (cc > D) return;
    var L = [], tot = 0, i; for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    function at(s) { s = Math.max(0, Math.min(tot, s)); for (var j = 0; j < L.length; j++) { if (s <= L[j]) { var f = s / (L[j] || 1); return [lerp(pts[j][0], pts[j + 1][0], f), lerp(pts[j][1], pts[j + 1][1], f)]; } s -= L[j]; } return pts[pts.length - 1]; }
    var u = cc / D, h = u * tot, tl = Math.max(0, h - 0.14 * tot), a0 = Math.pow(Math.sin(Math.PI * u), 0.6) * al, p0 = at(tl), ph = at(h);
    ctx.globalAlpha = 0.95 * a0; ctx.strokeStyle = col || SIG; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]);
    var acc = 0; for (i = 0; i < L.length; i++) { acc += L[i]; if (acc > tl && acc < h) ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); } ctx.lineTo(ph[0], ph[1]); ctx.stroke();
    ctx.fillStyle = col ? col : SIGH; ctx.globalAlpha = a0; ctx.beginPath(); ctx.arc(ph[0], ph[1], 1.8, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1; ctx.lineCap = 'butt';
  }
  function label(ctx, txt, x, y, col, al, size, align) {
    if (al < 0.01) return; ctx.globalAlpha = al; ctx.fillStyle = col; ctx.font = '500 ' + (size || 10) + 'px ' + MONO; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1.5px'; ctx.fillText(txt, x, y); if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; ctx.globalAlpha = 1;
  }
  function panel(ctx, x, y, w, h, al, title) {                                            // Aquila-style window: header with dots + title
    if (al < 0.01) return; ctx.globalAlpha = al * 0.92; ctx.fillStyle = PF; ctx.fillRect(x, y, w, h); ctx.globalAlpha = al; ctx.strokeStyle = PS; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    var hb = Math.max(12, Math.min(18, h * 0.14)); ctx.beginPath(); ctx.moveTo(x, y + hb); ctx.lineTo(x + w, y + hb); ctx.stroke();
    ctx.fillStyle = DIM; for (var i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x + 8 + i * 6, y + hb / 2, 1.6, 0, 6.283); ctx.fill(); }
    if (title) label(ctx, title, x + 30, y + hb / 2 + 0.5, GL, al, Math.max(7, Math.min(9, hb * 0.55)), 'left'); ctx.globalAlpha = 1; return hb;
  }
  function rows(ctx, list, x, y, w, h, lineH, scroll, al, size) {                         // streaming text rows, clipped to the panel body
    if (al < 0.01) return; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    var n = Math.ceil(h / lineH) + 2, off = (scroll % 1) * lineH, base = Math.floor(scroll);
    ctx.font = (size || 9) + 'px ' + MONO; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    for (var i = 0; i < n; i++) { var it = list[(base + i) % list.length], yy = y + h - (i + 0.5) * lineH + off;
      var s = it[0]; while (s.length > 4 && ctx.measureText(s).width > w - 12) s = s.slice(0, -2); if (s !== it[0]) s = s.slice(0, -1) + '…';
      ctx.globalAlpha = al * (i === 0 ? 0.9 : 0.75); ctx.fillStyle = it[1]; ctx.fillText(s, x + 7, yy); }
    ctx.restore(); ctx.globalAlpha = 1;
  }
  function check(ctx, x, y, r, al) {
    if (al < 0.01) return; ctx.globalAlpha = al; ctx.strokeStyle = OR; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.stroke();
    ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r * 0.42, y + r * 0.02); ctx.lineTo(x - r * 0.1, y + r * 0.34); ctx.lineTo(x + r * 0.45, y - r * 0.3); ctx.stroke(); ctx.lineCap = 'butt'; ctx.globalAlpha = 1;
  }

  /* ---------- beat 01: laptop -> replay window -> two agents ---------- */
  function drawA(ctx, ta, alA, alWin) {
    var s = S(), L0 = P(LAP.x - LAP.w / 2, LAP.y - LAP.h / 2), L1 = P(LAP.x + LAP.w / 2, LAP.y + LAP.h / 2), lw = L1[0] - L0[0], lh = L1[1] - L0[1];
    if (alA > 0.01) {
      // laptop: screen panel, then the base
      var g = eoc(ta / 0.6) * alA, hb = panel(ctx, L0[0], L0[1], lw, lh, g, 'LIVE TRAFFIC');
      rows(ctx, STREAM, L0[0], L0[1] + hb + 2, lw, lh - hb - 4, Math.max(9, 15 * s), A.t * 1.6, g, Math.max(6, Math.min(9, 10 * s)));
      ctx.globalAlpha = g; ctx.strokeStyle = PS; ctx.lineWidth = 1; ctx.beginPath();
      ctx.moveTo(L0[0] - lw * 0.08, L1[1] + lh * 0.11); ctx.lineTo(L1[0] + lw * 0.08, L1[1] + lh * 0.11); ctx.lineTo(L1[0], L1[1] + 1); ctx.lineTo(L0[0], L1[1] + 1); ctx.closePath();
      ctx.fillStyle = PF; ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1;
      label(ctx, 'REAL CONVERSATIONS', (L0[0] + L1[0]) / 2, L1[1] + lh * 0.24, DIM, g * 0.9, Math.max(7, Math.min(9, 10 * s)));
    }
    var W0 = P(WIN.x - WIN.w / 2, WIN.y - WIN.h / 2), W1 = P(WIN.x + WIN.w / 2, WIN.y + WIN.h / 2), ww = W1[0] - W0[0], wh = W1[1] - W0[1];
    // laptop -> window: up and to the right
    var up = [[L1[0] - lw * 0.08, L0[1]], [W0[0], W1[1] - wh * 0.22]], ku = eoc((ta - 0.5) / 0.6);
    track(ctx, up, ku, alA); if (ku >= 1) { signal(ctx, up, ta, alA, 1.1, 0); signal(ctx, up, ta + 0.55, alA, 1.1, 1); }
    if (alWin > 0.01) {
      var gw = eoc((ta - 0.9) / 0.5) * alWin, hw = panel(ctx, W0[0], W0[1], ww, wh, gw, 'ANDROMEDA · REPLAY');
      var fs = Math.max(6, Math.min(9, 10 * s)), lh2 = Math.max(10, 17 * s), bx = W0[0] + 8, by = W0[1] + hw + lh2 * 0.8;
      var n = Math.min(12480, Math.floor(8200 + ((A.t * 380) % 4280)));
      label(ctx, 'sampled 12,480 real conversations', bx, by, TXT, gw * 0.85, fs, 'left');
      label(ctx, 'baseline   agent v14', bx, by + lh2, DIM, gw * 0.85, fs, 'left');
      label(ctx, 'candidate  v15 · prompt change', bx, by + lh2 * 2, DIM, gw * 0.85, fs, 'left');
      var pbY = by + lh2 * 3, pbW = ww - 16;
      ctx.globalAlpha = gw; ctx.strokeStyle = PS; ctx.strokeRect(bx + 0.5, pbY - 3.5, pbW, 7); ctx.fillStyle = OR; ctx.globalAlpha = gw * 0.8; ctx.fillRect(bx + 1, pbY - 2.5, (pbW - 2) * n / 12480, 5); ctx.globalAlpha = 1;
      label(ctx, 'replayed ' + n.toLocaleString('en-US') + ' / 12,480', bx, pbY + lh2 * 0.95, '#EDEDEA', gw, fs, 'left');
      label(ctx, 'scoring: task · latency · cost', bx, pbY + lh2 * 1.9, DIM, gw * 0.85, fs, 'left');
    }
    // window -> both agents: 90-degree elbows down
    var aL = P(AG_L.x, AG_L.y), aR = P(AG_R.x, AG_R.y), r = AGR * s, yb = W1[1], ym = lerp(yb, aL[1] - r, 0.5);
    [[aL, 0.36], [aR, 0.64]].forEach(function (q, i) {
      var sx = W0[0] + ww * q[1], pts = [[sx, yb], [sx, ym], [q[0][0], ym], [q[0][0], q[0][1] - r * 1.05]], k = eoc((ta - 1.3 - i * 0.1) / 0.6);
      track(ctx, pts, k, i === 0 ? alA : Math.max(alA, 0), OR); if (k >= 1) signal(ctx, pts, ta, i === 0 ? alA : alA, 1.5, 3);
    });
    label(ctx, 'BASELINE', aL[0], aL[1] + r * 1.35, GL, alA * eoc((ta - 1.2) / 0.5), Math.max(7, Math.min(10, 11 * s)));
  }

  /* ---------- beat 02: the candidate wins, then three small models watch it ---------- */
  function cycleB(tc) {                                                                 // drift -> recommend -> improved, every 6.4s
    var p = ((tc % 6.4) + 6.4) % 6.4;
    return { p: p, drift: p > 0.5 && p < 2.4 ? 1 : 0, deg: p > 0.6 && p < 3.7 ? 1 : 0, rec: p > 2.4 && p < 4.4 ? 1 : 0, snap: p > 3.7 && p < 4.6 ? 1 - (p - 3.7) / 0.9 : 0 };
  }
  function drawB(ctx, tbB, al, skipIntro) {
    if (al < 0.01) return; var s = S(), a = P(AG_R.x, AG_R.y), r = AGR * s, t0 = skipIntro ? 0 : 2.2, tc = tbB - t0 - 0.6;
    var gs = eoc((tbB - t0) / 0.6) * al, cy = tc >= 0 ? cycleB(tc) : { p: 0, drift: 0, deg: 0, rec: 0, snap: 0 };
    SLM.forEach(function (m, i) {
      var q = P(m.x, m.y), rs = SLR * s, act = (i === 0 && cy.drift) || (i > 0 && cy.rec);
      var pts = [[q[0], q[1] + rs * 1.1], [lerp(q[0], a[0], 0.85), a[1] - r * 1.2]];
      track(ctx, pts, eoc((tbB - t0 - 0.2 - i * 0.1) / 0.5), gs * (act ? 1 : 0.55), act && i > 0 ? GREEN : OR);
      if (tc > 0) signal(ctx, pts, tc + i * 0.4, gs * 0.8, 1.6, i);
      agent(ctx, q[0], q[1], rs, gs, { seed: 40 + i, hot: act ? 1 : 0, glow: act ? 0.5 + 0.5 * Math.sin(A.t * 8) : 0 });
    });
    // DRIFT DETECTED flashes just above the left watcher; RECOMMENDING IMPROVEMENTS points down at the right two
    var q0 = P(SLM[0].x, SLM[0].y), fsz = Math.max(8, Math.min(10, 9 * s / 0.75)), blink = cy.drift ? (Math.sin(A.t * 9) > -0.2 ? 1 : 0.25) : 0;
    label(ctx, 'DRIFT DETECTED', q0[0], q0[1] - SLR * s * 2.4, OR, gs * blink, fsz);
    if (cy.rec) {
      var q1 = P(SLM[1].x, SLM[1].y), q2 = P(SLM[2].x, SLM[2].y), ly = q1[1] - SLR * s * 3.2, lx = (q1[0] + q2[0]) / 2, ga = gs * eoc((cy.p - 2.4) / 0.3);
      label(ctx, 'RECOMMENDING IMPROVEMENTS', lx, ly, GREEN, ga, fsz);
      ctx.globalAlpha = ga * 0.8; ctx.strokeStyle = GREEN; ctx.lineWidth = 1; ctx.beginPath();
      [q1, q2].forEach(function (q) { ctx.moveTo(q[0], ly + 7); ctx.lineTo(q[0], q[1] - SLR * s * 1.4); }); ctx.stroke(); ctx.globalAlpha = 1;
    }
    return cy;
  }

  /* ---------- beat 03: the same loop, nine agents ---------- */
  function drawC(ctx, tcB, al) {
    if (al < 0.01) return; var s = S();
    CELLS.forEach(function (cc, i) {
      var g = eoc((tcB - 0.6 - i * 0.08) / 0.6) * al; if (g < 0.01) return;
      var off = i * 0.71, p = (((tcB - 1.2 + off) % 6) + 6) % 6, drift = p > 1.6 && p < 3.0, rec = p > 3.0 && p < 4.4, deg = p > 1.7 && p < 3.9;
      var a = P(cc.x, cc.y + 22), r = 17 * s, w0 = P(cc.x - 36, cc.y - 92), w1 = P(cc.x + 36, cc.y - 68);
      var hb = panel(ctx, w0[0], w0[1], w1[0] - w0[0], w1[1] - w0[1], g, null);
      rows(ctx, STREAM, w0[0], w0[1] + hb, w1[0] - w0[0], w1[1] - w0[1] - hb, Math.max(4, 5.5 * s), A.t * 2 + i, g * 0.8, Math.max(3, 4.5 * s));
      var feed = [[(w0[0] + w1[0]) / 2, w1[1]], [a[0], a[1] - r * 1.15]];
      track(ctx, feed, 1, g * 0.7, OR); if (p < 1.6) signal(ctx, feed, p, g, 0.8, i);
      [-1, 0, 1].forEach(function (d, j) { var q = P(cc.x + d * 26, cc.y - 22), act = (j === 0 && drift) || (j > 0 && rec);
        if (j !== 1) track(ctx, [[q[0], q[1] + 4 * s], [lerp(q[0], a[0], 0.7), a[1] - r * 1.1]], 1, g * (act ? 0.9 : 0.35), act && j > 0 ? GREEN : OR);
        agent(ctx, q[0], q[1], 5.5 * s, g, { seed: 90 + i * 3 + j, hot: act ? 1 : 0 }); });
      agent(ctx, a[0], a[1], r, g, { seed: 70 + i, dashed: deg, sag: deg ? 0.35 : 0, hot: rec || (!deg && p > 3.9 && p < 4.8) ? 1 : 0, glow: !deg && p > 3.9 && p < 4.6 ? 1 - (p - 3.9) / 0.7 : 0 });
      var ls = Math.max(6, Math.min(8, 7.5 * s / 0.72));
      if (drift) label(ctx, 'DRIFT DETECTED', a[0], a[1] + r * 1.7, OR, g * (Math.sin(A.t * 9) > -0.2 ? 1 : 0.3), ls);
      else if (rec) label(ctx, 'IMPROVING', a[0], a[1] + r * 1.7, GREEN, g, ls);
    });
  }


  /* ================= beat 02 variants (?b2=a|b|c); each draws its own main agent ================= */
  function hashf(a, b) { var h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function introT(skip) { return skip ? 0 : 2.2; }
  var VB = {};
  /* A · Halo watch: six watchers orbit the agent; drift lights part of the ring and fractures the agent; green pulses
     come in and it reassembles sharper, leaving an echo of the old version */
  VB.a = function (ctx, tb, al, skip) {
    var s = S(), c = P(AG_R.x, AG_R.y - 85), r = AGR * s * 1.0, t0 = introT(skip), tc = tb - t0 - 0.6, g = eoc((tb - t0) / 0.7) * al;
    var cy = tc >= 0 ? cycleB(tc) : { p: 0, drift: 0, deg: 0, rec: 0, snap: 0 }, R = r * 2.9, rot = A.t * 0.22, fs = 10;
    ctx.globalAlpha = g * 0.35; ctx.strokeStyle = PS; ctx.lineWidth = 1; ctx.setLineDash([2, 5]); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, 6.283); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    var drifters = [0, 1], recs = [3, 4, 5];
    for (var i = 0; i < 6; i++) {
      var ang = rot + i * Math.PI / 3, q = [c[0] + Math.cos(ang) * R, c[1] + Math.sin(ang) * R * 0.78], dr = drifters.indexOf(i) >= 0 && cy.drift, rc = recs.indexOf(i) >= 0 && cy.rec;
      var a0 = [lerp(q[0], c[0], 0.16), lerp(q[1], c[1], 0.16)], a1 = [lerp(q[0], c[0], 0.66), lerp(q[1], c[1], 0.66)];
      track(ctx, [a0, a1], 1, g * (dr || rc ? 0.95 : 0.35), rc ? GREEN : OR);
      if (rc) signal(ctx, [a0, a1], tc + i * 0.3, g, 0.9, i, GREEN); else if (tc > 0 && !dr) signal(ctx, [a0, a1], tc + i * 0.5, g * 0.5, 2.2, i);
      agent(ctx, q[0], q[1], r * 0.32, g, { seed: 30 + i, hot: dr || rc ? 1 : 0, glow: dr ? 0.5 + 0.5 * Math.sin(A.t * 9) : 0 });
    }
    if (cy.drift) { var qa = rot + 0.5 * Math.PI / 3; label(ctx, 'DRIFT DETECTED', Math.max(70, Math.min(A.w - 70, c[0] + Math.cos(qa) * R * 1.42)), Math.max(20, Math.min(A.h - 20, c[1] + Math.sin(qa) * R * 1.1)), OR, g * (Math.sin(A.t * 9) > -0.2 ? 1 : 0.3), fs); }
    if (cy.rec) label(ctx, 'RECOMMENDING IMPROVEMENTS', c[0], c[1] + R * 0.78 + 30, GREEN, g * eoc((cy.p - 2.4) / 0.3), fs);
    var crack = cy.deg ? eio((cy.p - 0.6) / 0.8) * 0.55 : 0;
    if (cy.snap > 0) { var e = 1 - cy.snap; agent(ctx, c[0], c[1], r * (1 + e * 1.4), g * cy.snap * 0.6, { seed: 12, dashed: true }); }
    agent(ctx, c[0], c[1], r * (cy.snap > 0 ? 1 + 0.08 * cy.snap : 1), g, { seed: 12, explode: crack, dashed: cy.deg, hot: cy.deg ? 0 : 1, glow: cy.snap });
    var ver = cy.p > 3.7 || cy.p < 0.5 ? 'v16' : 'v15';
    label(ctx, cy.deg ? 'AGENT ' + ver + ' · DEGRADING' : 'AGENT ' + ver + ' · IN PRODUCTION', c[0], c[1] + r * 1.6, cy.deg ? GL : TXT, g, 10);
    return cy;
  };
  /* B · Health trace: a live quality chart streams beside the agent; drift dips under the threshold, the fix climbs above */
  VB.b = function (ctx, tb, al, skip) {
    var s = S(), a = P(AG_R.x + 95, AG_R.y + 10), r = AGR * s * 0.85, t0 = introT(skip), tc = tb - t0 - 0.6, g = eoc((tb - t0) / 0.7) * al;
    var cy = tc >= 0 ? cycleB(tc) : { p: 0, drift: 0, deg: 0, rec: 0, snap: 0 };
    var W0 = P(AG_R.x - 205, AG_R.y - 120), W1 = P(AG_R.x + 30, AG_R.y + 95), ww = W1[0] - W0[0], wh = W1[1] - W0[1];
    var hb = panel(ctx, W0[0], W0[1], ww, wh, g, 'QUALITY · LIVE');
    var x0 = W0[0] + 8, x1 = W1[0] - 8, y0 = W0[1] + hb + 10, y1 = W1[1] - 18, span = 9;
    function val(tt) { if (tt < 0) return 0.72; var p = ((tt % 6.4) + 6.4) % 6.4, base = 0.72 + 0.02 * Math.sin(tt * 3.1) + 0.015 * Math.sin(tt * 7.3);
      var cyc = Math.floor(tt / 6.4), lift = Math.min(0.16, cyc * 0.03);
      if (p > 0.6 && p < 3.7) base -= 0.26 * eio((p - 0.6) / 1.0); if (p >= 3.7) base += 0.1 * eio((p - 3.7) / 0.8) - 0.26 * (1 - eio((p - 3.7) / 0.5));
      return Math.max(0.2, Math.min(0.97, base + lift * 0.3)); }
    function Y(v) { return lerp(y1, y0, v); }
    var thr = 0.6; ctx.globalAlpha = g * 0.6; ctx.strokeStyle = GL; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(x0, Y(thr)); ctx.lineTo(x1, Y(thr)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    label(ctx, 'THRESHOLD', x1, Y(thr) - 8, DIM, g, 8, 'right');
    ctx.globalAlpha = g; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; var N = 90, prev = null;
    for (var i = 0; i <= N; i++) { var tt = tc - span + span * i / N, v = val(tt), px = lerp(x0, x1, i / N), py = Y(v);
      if (prev) { ctx.strokeStyle = v < thr ? OR : (tt > 0 && ((tt % 6.4) + 6.4) % 6.4 > 3.7 ? GREEN : GL); ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(px, py); ctx.stroke(); } prev = [px, py]; }
    ctx.globalAlpha = g; ctx.fillStyle = val(tc) < thr ? OR : TXT; ctx.beginPath(); ctx.arc(prev[0], prev[1], 3, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1;
    track(ctx, [[x1 + 8, prev[1]], [a[0] - r * 1.2, a[1]]], 1, g * 0.6, val(tc) < thr ? OR : GL);
    if (cy.drift) label(ctx, 'DRIFT DETECTED', lerp(x0, x1, 0.62), Y(0.32), OR, g * (Math.sin(A.t * 9) > -0.2 ? 1 : 0.3), 10);
    if (cy.rec) label(ctx, 'RECOMMENDING IMPROVEMENTS', lerp(x0, x1, 0.5), y0 + 4, GREEN, g * eoc((cy.p - 2.4) / 0.3), 9);
    SLM.forEach(function (m, j) { var q = [a[0] + (j - 1) * r * 1.3, a[1] - r * 2.6], act = (j === 0 && cy.drift) || (j > 0 && cy.rec);
      track(ctx, [[q[0], q[1] + r * 0.4], [lerp(q[0], a[0], 0.7), a[1] - r * 1.15]], 1, g * (act ? 0.9 : 0.4), act && j > 0 ? GREEN : OR);
      agent(ctx, q[0], q[1], r * 0.32, g, { seed: 40 + j, hot: act ? 1 : 0 }); });
    agent(ctx, a[0], a[1], r, g, { seed: 12, dashed: cy.deg, sag: cy.deg ? 0.4 : 0, hot: cy.deg ? 0 : 1, glow: cy.snap });
    label(ctx, (cy.p > 3.7 || cy.p < 0.5 ? 'v16' : 'v15') + (cy.deg ? ' · DEGRADING' : ' · IN PRODUCTION'), a[0], a[1] + r * 1.55, cy.deg ? GL : TXT, g, 10);
    return cy;
  };
  /* C · Version stack: earlier versions recede behind the agent; watchers scan it; the new version slides forward */
  VB.c = function (ctx, tb, al, skip) {
    var s = S(), c = P(AG_R.x - 10, AG_R.y - 5), r = AGR * s * 1.1, t0 = introT(skip), tc = tb - t0 - 0.6, g = eoc((tb - t0) / 0.7) * al;
    var cy = tc >= 0 ? cycleB(tc) : { p: 0, drift: 0, deg: 0, rec: 0, snap: 0 }, cyc = tc >= 0 ? Math.floor(tc / 6.4) : 0;
    var u = cy.p > 3.7 ? eio((cy.p - 3.7) / 0.9) : 0, vNow = 15 + cyc;
    for (var k = 4; k >= 1; k--) {                                                   // the stack, receding up and to the right
      var kk = k - u, sc = Math.pow(0.8, kk), q = [c[0] + kk * r * 0.95, c[1] - kk * r * 0.62], fa = g * Math.max(0, 0.55 - kk * 0.11);
      agent(ctx, q[0], q[1], r * sc, fa, { seed: 12 + k * 3, dashed: true });
      label(ctx, 'v' + (vNow - k + (u > 0.5 ? 1 : 0)), q[0] + r * sc * 0.9, q[1] - r * sc * 0.95, DIM, fa * 1.4, 8, 'left');
    }
    var ys = c[1] - r * 1.1 + ((A.t * 0.8) % 1) * r * 2.2, scol = cy.drift ? OR : cy.rec ? GREEN : GL;   // scan line across the agent
    ctx.globalAlpha = g * (cy.drift || cy.rec ? 0.9 : 0.35); ctx.strokeStyle = scol; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(c[0] - r * 1.4, ys); ctx.lineTo(c[0] + r * 1.4, ys); ctx.stroke(); ctx.globalAlpha = 1;
    SLM.forEach(function (m, j) { var q = [c[0] + (j - 1) * r * 1.6, c[1] - r * 3.0], act = (j === 0 && cy.drift) || (j > 0 && cy.rec);
      track(ctx, [[q[0], q[1] + r * 0.45], [lerp(q[0], c[0], 0.7), c[1] - r * 1.2]], 1, g * (act ? 0.9 : 0.4), act && j > 0 ? GREEN : OR);
      if (act) signal(ctx, [[q[0], q[1] + r * 0.45], [lerp(q[0], c[0], 0.7), c[1] - r * 1.2]], tc + j * 0.3, g, 0.9, j, act && j > 0 ? GREEN : null);
      agent(ctx, q[0], q[1], r * 0.32, g, { seed: 40 + j, hot: act ? 1 : 0 }); });
    if (cy.drift) label(ctx, 'DRIFT DETECTED', c[0] - r * 1.6, c[1] - r * 3.75, OR, g * (Math.sin(A.t * 9) > -0.2 ? 1 : 0.3), 10);
    if (cy.rec) label(ctx, 'RECOMMENDING IMPROVEMENTS', c[0] + r * 0.8, c[1] - r * 3.75, GREEN, g * eoc((cy.p - 2.4) / 0.3), 9);
    if (u > 0) agent(ctx, lerp(c[0], c[0] + r * 0.95, u), lerp(c[1], c[1] - r * 0.62, u), r * lerp(1, 0.8, u), g * (1 - u * 0.5), { seed: 12, dashed: true });
    agent(ctx, c[0], c[1], r * (u > 0 ? lerp(0.5, 1, u) : 1), g * (u > 0 ? u : 1), { seed: 12, dashed: cy.deg, sag: cy.deg ? 0.4 : 0, hot: cy.deg ? 0 : 1, glow: cy.snap });
    label(ctx, 'AGENT v' + (vNow + (u > 0.5 ? 1 : 0)) + (cy.deg ? ' · DEGRADING' : ' · IN PRODUCTION'), c[0], c[1] + r * 1.55, cy.deg ? GL : TXT, g, 10);
    return cy;
  };

  /* ================= beat 03 variants (?b3=a|b|c); screen-space, own camera ================= */
  function rigState(tt, i) { var p = (((tt + i * 0.71 + hashf(i, 7) * 2) % 6) + 6) % 6; return { p: p, drift: p > 1.6 && p < 3.0, rec: p > 3.0 && p < 4.4, deg: p > 1.7 && p < 3.9, glow: p > 3.9 && p < 4.6 ? 1 - (p - 3.9) / 0.7 : 0 }; }
  function miniRig(ctx, x, y, u, al, tt, i, withText) {                                // one watched agent at scale u (px per rig unit)
    var st = rigState(tt, i), r = u * 0.16;
    if (u > 26) {
      var w = u * 0.6, h = u * 0.2, wy = y - u * 0.78;
      var hb = panel(ctx, x - w / 2, wy, w, h, al, null); if (u > 60) rows(ctx, STREAM, x - w / 2, wy + hb, w, h - hb, Math.max(4, u * 0.045), A.t * 2 + i, al * 0.8, Math.max(3, u * 0.035));
      var feed = [[x, wy + h], [x, y - r * 1.2]]; track(ctx, feed, 1, al * 0.6, OR); if (st.p < 1.6) signal(ctx, feed, st.p, al, 0.8, i);
      [-1, 1].forEach(function (d, j) { var q = [x + d * u * 0.24, y - u * 0.36], act = (d < 0 && st.drift) || (d > 0 && st.rec);
        track(ctx, [[q[0], q[1] + r * 0.4], [lerp(q[0], x, 0.65), y - r * 1.1]], 1, al * (act ? 0.9 : 0.35), act && d > 0 ? GREEN : OR);
        agent(ctx, q[0], q[1], r * 0.36, al, { seed: 90 + i * 3 + j, hot: act ? 1 : 0 }); });
    }
    if (r > 1.6) agent(ctx, x, y, r, al, { seed: 70 + i, dashed: st.deg, sag: st.deg ? 0.35 : 0, hot: st.rec || st.glow > 0 ? 1 : 0, glow: st.glow });
    else { ctx.globalAlpha = al; ctx.fillStyle = st.drift ? OR : st.rec ? GREEN : GL; var d0 = Math.max(1.2, r * 1.6); ctx.fillRect(x - d0 / 2, y - d0 / 2, d0, d0); ctx.globalAlpha = 1; }
    if (withText && u > 70) { if (st.drift) label(ctx, 'DRIFT DETECTED', x, y + r * 1.8, OR, al * (Math.sin(A.t * 9) > -0.2 ? 1 : 0.3), Math.min(9, u * 0.07)); else if (st.rec) label(ctx, 'IMPROVING', x, y + r * 1.8, GREEN, al, Math.min(9, u * 0.07)); }
    else if (u > 18 && u <= 70) { ctx.globalAlpha = al; ctx.fillStyle = st.drift ? OR : st.rec ? GREEN : PS; ctx.fillRect(x - u * 0.12, y + r * 1.5, u * 0.24, 2); ctx.globalAlpha = 1; }
  }
  var VC = {};
  /* A · Estate wall: a big grid; drift and improvement ripple across in waves; counters; a slow pull-back */
  VC.a = function (ctx, tt, al) {
    if (al < 0.01) return; var m = Math.min(A.w, A.h), cx = A.w / 2, cyy = A.h * 0.6, z = lerp(1, 0.55, eio(tt / 12)), u = m * 0.2 * z, N = 15;
    for (var gy = 0; gy < N; gy++) for (var gx = 0; gx < N; gx++) {
      var x = cx + (gx - (N - 1) / 2) * u, y = cyy + (gy - (N - 1) / 2) * u * 0.95; if (x < -u || x > A.w + u || y < -u || y > A.h + u) continue;
      var d = Math.hypot(gx - 4, gy - 5), i = gy * N + gx, g = al * eoc((tt - 0.3 - d * 0.06) / 0.5);
      var st = rigState(tt * 1.0 - d * 0.35, 0), r = u * 0.2;
      agent(ctx, x, y, r, g, { seed: 70 + i, dashed: st.deg, sag: st.deg ? 0.35 : 0, hot: st.rec || st.glow > 0 ? 1 : 0, glow: st.glow });
      ctx.globalAlpha = g; ctx.fillStyle = st.drift ? OR : st.rec ? GREEN : PS; ctx.fillRect(x - u * 0.16, y + r * 1.55, u * 0.32, 2); ctx.globalAlpha = 1;
    }
    var n = Math.floor(tt * 23), ga = al * eoc((tt - 0.4) / 0.6);
    ctx.globalAlpha = ga; ctx.fillStyle = '#050505'; ctx.fillRect(0, 0, A.w, 84); ctx.globalAlpha = 1; panel(ctx, A.w / 2 - 170, 18, 340, 46, ga, 'ANDROMEDA · ESTATE');
    label(ctx, 'WATCHING ' + (N * N) + ' AGENTS · DRIFT CAUGHT ' + n + ' · IMPROVED ' + Math.max(0, n - 7), A.w / 2, 50, TXT, ga, 9);
  };
  /* B · Carousel of loops: nine watched agents on a turning ring in perspective */
  VC.b = function (ctx, tt, al) {
    if (al < 0.01) return; var m = Math.min(A.w, A.h), cx = A.w / 2, cyy = A.h * 0.5, Rx = m * 0.37, Ry = m * 0.2, rot = tt * 0.18, items = [];
    for (var i = 0; i < 9; i++) { var a = rot + i * Math.PI * 2 / 9, z = Math.sin(a); items.push({ i: i, x: cx + Math.cos(a) * Rx, y: cyy + z * Ry, z: z }); }
    ctx.globalAlpha = al * 0.3; ctx.strokeStyle = PS; ctx.setLineDash([2, 6]); ctx.beginPath(); ctx.ellipse(cx, cyy + m * 0.05, Rx, Ry, 0, 0, 6.283); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    items.sort(function (p, q) { return p.z - q.z; }).forEach(function (it) { var sc = lerp(0.62, 1.15, (it.z + 1) / 2), g = al * eoc((tt - 0.3 - it.i * 0.1) / 0.5) * lerp(0.45, 1, (it.z + 1) / 2);
      miniRig(ctx, it.x, it.y, m * 0.19 * sc, g, tt, it.i, it.z > 0.2); });
  };
  /* C · Recursive pull-back: one watched agent, then it is one of 9, then one of 81, all running the loop */
  VC.c = function (ctx, tt, al) {
    if (al < 0.01) return; var m = Math.min(A.w, A.h), cx = A.w / 2, cyy = A.h * 0.5;
    var z = Math.exp(Math.log(1) * (1 - eio((tt - 1.0) / 9)) + Math.log(1 / 11) * eio((tt - 1.0) / 9)), U = m * 0.62 * z;   // px per rig unit
    var G1 = 1.25, G2 = 3 * G1 + 0.9;
    for (var a = 0; a < 9; a++) for (var b = 0; b < 9; b++) {
      var ax = (a % 3) - 1, ay = Math.floor(a / 3) - 1, bx = (b % 3) - 1, by = Math.floor(b / 3) - 1;
      var wx = ax * G2 + bx * G1, wy = ay * G2 + by * G1, x = cx + wx * U, y = cyy + wy * U * 0.95;
      if (x < -U || x > A.w + U || y < -U || y > A.h + U) continue;
      var k = a * 9 + b, isMain = a === 4 && b === 4, g = al * (isMain ? 1 : eoc((tt - 1.4 - Math.hypot(wx, wy) * 0.12) / 0.6));
      miniRig(ctx, x, y, U, g, tt, k, isMain || U > 140);
    }
    var lvl = U > 200 ? '1 AGENT' : U > 60 ? '9 AGENTS' : '81 AGENTS';
    label(ctx, lvl + ' · SAME LOOP', A.w / 2, A.h - 26, GL, al * eoc((tt - 0.6) / 0.6), 9);
  };

  /* kit for design files: window.ALT_V2[id] = function (ctx, tb, al, skipIntro) {...}; window.ALT_V3[id] = function (ctx, tt, al) {...} */
  window.ALTKIT = { drawA: drawA, A: A, S: S, P: P, agent: agent, track: track, signal: signal, label: label, panel: panel, rows: rows, check: check,
    cycleB: cycleB, rigState: rigState, miniRig: miniRig, hashf: hashf, introT: introT, cl: cl, eoc: eoc, eio: eio, lerp: lerp,
    OR: OR, GL: GL, GREEN: GREEN, TXT: TXT, DIM: DIM, PF: PF, PS: PS, MONO: MONO, STREAM: STREAM, AG_R: AG_R, AGR: AGR, SLM: SLM };
  function step(dt) {
    A.t += dt; A.tb += dt; var b = A.beat;
    var tgt = CAM[b] || CAM[1];
    if (b === 2 && A.chk >= 0 && A.tb < 1.0) tgt = CAM[1];                                // hold wide while the check shows, then zoom
    var rate = b === 2 ? 1.9 : 2.4; A.cam.x = appr(A.cam.x, tgt.x, rate, dt); A.cam.y = appr(A.cam.y, tgt.y, rate, dt); A.cam.f = appr(A.cam.f, tgt.f, rate, dt);
    var T = { a: b === 1 || (b === 2 && A.chk >= 0 && A.tb < 1.3) ? 1 : 0, win: b === 1 || (b === 2 && A.chk >= 0 && A.tb < 1.3) ? 1 : 0, b: b === 2 ? 1 : 0, c: b === 3 ? 1 : 0, all: b > 0 ? 1 : 0 };
    T.v1 = b === 1 ? 1 : 0; A.t1 = (A.t1 || 0) + dt;
    for (var k in T) A.al[k] = appr(A.al[k] || 0, T[k], k === 'v1' ? 2.2 : 3.2, dt);
  }
  function draw() {
    var ctx = A.ctx; ctx.setTransform(A.dpr, 0, 0, A.dpr, 0, 0); ctx.clearRect(0, 0, A.w, A.h); if (A.al.all < 0.01) return;
    var b = A.beat, s = S();
    var v1 = (window.ALT_V1 || {})[A.v1];
    if (v1) {                                                                            // final picks (2026-12-04): beat 01 = Replay ledger, crossfading with 02
      if (A.al.v1 > 0.01) v1(ctx, A.t1, A.al.v1);
      var vb1 = VB[A.v2] || (window.ALT_V2 || {})[A.v2]; if (A.al.b > 0.01) (vb1 || drawB)(ctx, A.tb, A.al.b, true);
      (VC[A.v3] || (window.ALT_V3 || {})[A.v3] || drawC)(ctx, b === 3 ? A.tb : 0, A.al.c);
      return;
    }
    drawA(ctx, b === 1 ? A.tb : 9, A.al.a, A.al.win);
    // the candidate agent is shared by beats 01 and 02 (it is what the camera zooms onto)
    var cyB = null, vb = VB[A.v2] || (window.ALT_V2 || {})[A.v2]; if (A.al.b > 0.01) cyB = (vb || drawB)(ctx, A.tb, A.al.b, A.chk < 0);
    var aR = P(AG_R.x, AG_R.y), r = AGR * s, alR = Math.max(A.al.a, A.al.b);
    var deg = cyB && cyB.deg && A.al.b > 0.5, snap = cyB ? cyB.snap : 0;
    agent(ctx, P(AG_L.x, AG_L.y)[0], P(AG_L.x, AG_L.y)[1], r, A.al.a * eoc(((b === 1 ? A.tb : 9) - 1.2) / 0.5), { seed: 11 });
    if (vb) { alR = A.al.a; deg = false; snap = 0; }
    agent(ctx, aR[0], aR[1], r, alR * (b === 1 ? eoc((A.tb - 1.2) / 0.5) : 1), { seed: 12, dashed: deg, sag: deg ? 0.4 : 0, hot: b === 2 ? (deg ? 0 : 1) : 0, glow: snap });
    if (!vb || b === 1) label(ctx, b === 2 && A.al.b > 0.5 ? (deg ? 'AGENT v15 · DEGRADING' : 'AGENT v15 · IN PRODUCTION') : 'CANDIDATE', aR[0], aR[1] + r * 1.35, b === 2 && !deg ? TXT : GL, alR * (b === 1 ? eoc((A.tb - 1.2) / 0.5) : 1), Math.max(7, Math.min(10, 11 * s)));
    if (b === 2 && A.chk >= 0) check(ctx, aR[0] + r * 1.45, aR[1] - r * 0.9, Math.max(7, 11 * s), eoc(A.tb / 0.3) * (1 - eoc((A.tb - 1.4) / 0.6)));
    (VC[A.v3] || (window.ALT_V3 || {})[A.v3] || drawC)(ctx, b === 3 ? A.tb : 0, A.al.c);
  }
  function loop(now) { var dt = Math.min(0.05, A.last ? (now - A.last) / 1000 : 0.016); A.last = now; if (A.visible && A.freeze == null) { step(RM ? dt * 4 : dt); draw(); } requestAnimationFrame(loop); }

  window.ANDRO = {
    mount: function (el) {
      A.el = el; A.cv = document.createElement('canvas'); A.cv.setAttribute('aria-hidden', 'true'); A.cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
      el.appendChild(A.cv); A.ctx = A.cv.getContext('2d'); resize(); addEventListener('resize', function () { resize(); if (A.freeze != null) draw(); });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { A.visible = es[0].isIntersecting; }).observe(el);
      try { if (document.fonts && document.fonts.load) document.fonts.load("500 10px 'IBM Plex Mono'"); } catch (e) {}
      var q = new URLSearchParams(location.search); A.v1 = q.get('v1') || 'a1-7'; A.v2 = q.get('b2') || 'path-a'; A.v3 = q.get('b3') || 'spiral-a';   // (2026-12-07, user) Better outcomes = route map; Always improving = rising helix (designs in review/andromeda/options-r2/)   // final picks: Replay ledger, The loop literally (02 + 03)
      if (q.get('abeat')) {                                                              // test: run straight to a beat and freeze
        var bb = +q.get('abeat'), at = +(q.get('at') || 6); for (var i = 1; i <= bb; i++) { this.setBeat(i, true); var n = (i < bb ? 2.5 : at) * 60; for (var f = 0; f < n; f++) step(1 / 60); }
        A.freeze = 1; draw();
      }
      requestAnimationFrame(loop);
    },
    setBeat: function (n, force) {
      if (A.freeze != null && !force) return; n = Math.max(0, Math.min(3, n | 0)); if (n === A.beat) return;
      A.chk = (n === 2 && A.beat === 1 && !(window.ALT_V1 || {})[A.v1]) ? 0 : -1;
      if (n === 1 && A.al.v1 < 0.05) A.t1 = 0;                                            // replay ledger starts fresh unless it is still on screen                                          // the win + zoom only plays when arriving from 01
      if (n === 1 && A.beat === 0) { A.cam.x = CAM[1].x; A.cam.y = CAM[1].y; A.cam.f = CAM[1].f; }
      A.prev = A.beat; A.beat = n; A.tb = 0;
    },
    snap: function () {                                                                    // mobile: jump straight to the current beat, no crossfade from the last one
      var b = A.beat, c = CAM[b] || CAM[1]; A.cam.x = c.x; A.cam.y = c.y; A.cam.f = c.f; A.chk = -1; A.tb = 0; if (b === 1) A.t1 = 0;
      A.al = { a: b === 1 ? 1 : 0, win: b === 1 ? 1 : 0, b: b === 2 ? 1 : 0, c: b === 3 ? 1 : 0, all: b > 0 ? 1 : 0, v1: b === 1 ? 1 : 0 };
    },
    state: A
  };
})();

/* /goswipe 2026-12-04, agent 1: beat 01 "Real traffic is the test" (a1-0, a1-7, a1-14). Screen space, 10s self-loop. */
(function () {
  var K = window.ALTKIT, T = 10;
  function frame() { var m = Math.min(K.A.w, K.A.h), u = m / 100, ox = (K.A.w - m) / 2, oy = (K.A.h - m) / 2;
    return { m: m, u: u, X: function (x) { return ox + x * u; }, Y: function (y) { return oy + y * u; }, fs: function (k) { return Math.max(6.5, m * 0.0205 * (k || 1)); } }; }
  function cyc(tb, al) { var p = ((tb % T) + T) % T; return { p: p, g: al * (1 - K.eio((p - 9.3) / 0.6)) }; }
  function line(ctx, pts, col, a, w, dash) { if (a < 0.01) return; ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 1; ctx.setLineDash(dash || []); ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
  function rect(ctx, x, y, w, h, col, a) { if (a < 0.01) return; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1; }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }

  /* ---------- a1-0 · Replay and verdict: live traffic -> replay window -> baseline vs candidate scorecards -> candidate ships ---------- */
  ALT_V1['a1-0'] = function (ctx, tb, al) {
    var F = frame(), X = F.X, Y = F.Y, u = F.u, c = cyc(tb, al), p = c.p, g = c.g, fs = F.fs();
    // live traffic panel, top left
    var gT = g * K.eoc(p / 0.6), tx = X(4), ty = Y(6), tw = 50 * u, th = 30 * u, hb = K.panel(ctx, tx, ty, tw, th, gT, 'LIVE TRAFFIC');
    K.rows(ctx, K.STREAM, tx, ty + hb + 2, tw, th - hb - 4, Math.max(10, 3.4 * u), K.A.t * 1.6, gT, fs * 0.95);
    // elbow over to the replay window
    var up = [[tx + tw, Y(21)], [X(74), Y(21)], [X(74), Y(40)]], ku = K.eoc((p - 0.5) / 0.6);
    K.track(ctx, up, ku, g); if (ku >= 1 && p < 5.6) { K.signal(ctx, up, p, g, 1.1, 0); K.signal(ctx, up, p + 0.55, g, 1.1, 1); }
    // replay window
    var gw = g * K.eoc((p - 0.9) / 0.5), wx = X(42), wy = Y(40), ww = 55 * u, wh = 25 * u, hw = K.panel(ctx, wx, wy, ww, wh, gw, 'ANDROMEDA · REPLAY');
    var lh = 4.2 * u, bx = wx + 2.2 * u, by = wy + hw + lh * 0.85, prog = K.eio((p - 1.6) / 3.6), n = 12480 * prog;
    K.label(ctx, 'sampled 12,480 real conversations', bx, by, K.TXT, gw * 0.9, fs * 0.92, 'left');
    K.label(ctx, 'baseline v14 · candidate v15', bx, by + lh, K.DIM, gw * 0.9, fs, 'left');
    var pbY = by + lh * 2.05, pbW = ww - 4.4 * u;
    ctx.globalAlpha = gw; ctx.strokeStyle = K.PS; ctx.lineWidth = 1; ctx.strokeRect(bx + 0.5, pbY - 3.5, pbW, 7); ctx.globalAlpha = 1; rect(ctx, bx + 1, pbY - 2.5, (pbW - 2) * prog, 5, K.OR, gw * 0.85);
    K.label(ctx, (prog < 1 ? 'replayed ' : 'done · ') + fmt(n) + ' / 12,480', bx, pbY + lh * 0.95, '#EDEDEA', gw, fs, 'left');
    // window -> both agents
    var aL = [X(26), Y(80)], aR = [X(74), Y(80)], r = 7.5 * u, yb = wy + wh;
    [[aL, wx + ww * 0.25], [aR, wx + ww * 0.75]].forEach(function (q, i) {
      var pts = q[0][0] < wx ? [[q[1], yb], [q[1], Y(69)], [q[0][0], Y(69)], [q[0][0], q[0][1] - r * 1.15]] : [[q[0][0], yb], [q[0][0], q[0][1] - r * 1.15]];
      var k = K.eoc((p - 1.3 - i * 0.1) / 0.6); K.track(ctx, pts, k, g * (i === 0 && p > 5.6 ? 0.45 : 1));
      if (k >= 1 && p < 5.4) K.signal(ctx, pts, p + i * 0.4, g, 1.2, 3 + i);
    });
    var ga = g * K.eoc((p - 1.4) / 0.5), win = K.eio((p - 5.6) / 0.5);
    K.agent(ctx, aL[0], aL[1], r, ga * (1 - 0.45 * win), { seed: 11 });
    K.agent(ctx, aR[0], aR[1], r * (1 + 0.12 * win), ga, { seed: 12, hot: win, glow: win * 0.6 * (1 - K.eio((p - 6.4) / 1)) });
    // scorecards under each agent, counting up with the replay
    var sk = K.eio((p - 1.8) / 3.4);
    function card(x, name, task, lat, cost, a, hot) {
      K.label(ctx, name, x, Y(89.5), hot ? K.OR : K.GL, a, fs * 1.05);
      K.label(ctx, 'TASK ' + (task * sk).toFixed(1) + '%  ' + (lat * Math.min(1, sk * 3)).toFixed(1) + 'S  $' + (cost * Math.min(1, sk * 3)).toFixed(3), x, Y(94.5), hot ? '#EDEDEA' : K.TXT, a * (sk > 0 ? 1 : 0), fs * 0.92);
    }
    card(aL[0], 'BASELINE v14', 88.4, 1.6, 0.004, ga * (1 - 0.4 * win), false);
    card(aR[0], win > 0.5 ? 'CANDIDATE v15 · SHIPS' : 'CANDIDATE v15', 93.1, 1.2, 0.003, ga, win > 0.5);
    K.check(ctx, aR[0] + r * 1.75, aR[1] - r * 0.9, Math.max(7, 2.6 * u), g * K.eoc((p - 5.8) / 0.3));
  };

  /* ---------- a1-7 · Replay ledger: each real conversation is replayed through both versions and stamped pass/fail; the fuller row ships ---------- */
  var FAILB = {}, FAILC = {}; [3, 9, 14, 20, 27, 33, 38, 44].forEach(function (i) { FAILB[i] = 1; }); [14, 31, 44].forEach(function (i) { FAILC[i] = 1; });
  /* color styles for Replay ledger (2026-12-04): same layout and motion, colors only. ?ls=a|b|c|d, default a (as picked) */
  var LS = {
    a: { pass: '#8E8B86', passWin: '#D9D6D0', passA: 0.8, fail: K.OR, failFill: 1, empty: K.PS, cur: K.OR, curLab: K.OR, feed: K.OR, name: K.GL, nameWin: K.OR, pct: '#EDEDEA', pctWin: K.OR, rowWin: 0 },
    b: { sig: '#EDEDEA', pass: '#535855', passWin: '#8E8B86', passA: 0.9, fail: K.OR, failFill: 1, empty: '#2A2928', cur: '#EDEDEA', curLab: '#B9B5AE', feed: '#8E8B86', name: '#8E8B86', nameWin: '#EDEDEA', pct: '#EDEDEA', pctWin: '#EDEDEA', rowWin: 0 },
    c: { sig: '#B9B5AE', pass: '#3A3D3A', passWin: K.OR, passA: 0.95, fail: K.OR, failFill: 0, empty: '#2A2928', cur: '#B9B5AE', curLab: '#8E8B86', feed: '#535855', name: '#8E8B86', nameWin: K.OR, pct: '#B9B5AE', pctWin: K.OR, rowWin: 1 },
    e: { sig: '#B9B5AE', pass: K.GREEN, passWin: K.GREEN, passA: 0.4, fail: '#3A3D3A', failFill: 1, empty: '#2A2928', cur: '#B9B5AE', curLab: '#8E8B86', feed: '#535855', name: '#8E8B86', nameWin: K.GREEN, pct: '#B9B5AE', pctWin: K.GREEN, rowWin: 1, ship: K.GREEN, green: 1 },
    d: { sig: K.OR, pass: '#8E8B86', passWin: '#8E8B86', passA: 0.35, fail: K.OR, failFill: 1, empty: '#232120', cur: K.OR, curLab: K.OR, feed: K.OR, name: '#6E6B66', nameWin: K.OR, pct: '#8E8B86', pctWin: K.OR, rowWin: 0 } };
  var LSK = (function () { try { var v = new URLSearchParams(location.search).get('ls'); return LS[v] ? v : 'e'; } catch (e) { return 'e'; } })();   // default e: user's pick (C, green)
  /* head-to-head (2026-12-04, user): the conversations the baseline wins; the candidate wins every other one (34 of 48) */
  var BWIN = {}; [2, 5, 9, 12, 16, 19, 22].forEach(function (i) { BWIN[i] = 1; });
  var LW = (function () { try { return new URLSearchParams(location.search).get('lw') || 'a'; } catch (e) { return 'a'; } })(), LWG = LW === 'a' || LW === 'c' || LW === 'd';   // (2026-12-07) winner corner: user picked A (green agent, no ring, check clear of it); ?lw=cur|b|c|d for the others
  ALT_V1['a1-7'] = function (ctx, tb, al) {
    var C = LS[LSK], F = frame(), X = F.X, Y = F.Y, u = F.u, c = cyc(tb, al), p = c.p, g = c.g, fs = F.fs();
    var cols = 24, cx0 = X(4), cw = 2.45 * u, gap = 0.25 * u, rowsY = [Y(54), Y(70)], ch = 3.4 * u, sweep = K.cl((p - 1.4) / 4.6), done = sweep * cols;
    // live traffic panel feeding the cursor
    var gT = g * K.eoc(p / 0.6), tx = X(4), ty = Y(5), tw = 52 * u, th = 28 * u;   // (2026-12-07, user) the LIVE TRAFFIC box is removed
    var curX = cx0 + Math.min(cols - 0.001, done) * (cw + gap) + cw / 2, gC = g * K.eoc((p - 0.9) / 0.5) * (1 - K.eio((p - 6.0) / 0.4));
    var feed = [[tx + tw * 0.5, ty + th], [tx + tw * 0.5, Y(40)], [curX, Y(40)], [curX, rowsY[1] + ch + 1.5 * u]];
    /* the feed from the traffic box went with it */
    line(ctx, [[curX, Y(40)], [curX, rowsY[1] + ch + 1.5 * u]], C.cur, gC * 0.9, 1.4);
    
    var convN = 412 + Math.floor(done) * 7;
    K.label(ctx, 'REPLAY · CONV ' + ('0000' + convN).slice(-4), curX + (curX > X(60) ? -1.2 * u : 1.2 * u), Y(43.5), C.curLab, gC, fs * 0.92, curX > X(60) ? 'right' : 'left');
    // (2026-12-07, user) one row per agent: column i is one conversation, baseline box over candidate box
    var names = ['BASELINE v14', 'CANDIDATE v15'], fails = [FAILB, FAILC], win = K.eio((p - 6.3) / 0.5);
    for (var rI = 0; rI < 2; rI++) {
      var y0 = rowsY[rI], ga = g * K.eoc((p - 1.0 - rI * 0.15) / 0.5), lost = rI === 0 ? win : 0, passN = 0, seen = 0;
      K.label(ctx, names[rI], cx0, y0 - 2.6 * u, rI === 1 && win > 0.5 ? C.nameWin : C.name, ga * (1 - 0.4 * lost), fs, 'left');
      for (var col = 0; col < cols; col++) {
        var i = col, x = cx0 + col * (cw + gap), y = y0, on = col < done;
        if (!on) { ctx.globalAlpha = ga * 0.6; ctx.strokeStyle = C.empty; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, cw - 1, ch - 1); ctx.globalAlpha = 1; continue; }
        seen++; var f = C.green ? (rI === 0 ? !BWIN[i] : !!BWIN[i]) : fails[rI][i]; if (!f) passN++;   // green style: head-to-head, each conversation won by exactly one version
        if (f && !C.failFill) { ctx.globalAlpha = ga * 0.95 * (1 - 0.45 * lost); ctx.strokeStyle = C.fail; ctx.lineWidth = 1.2; ctx.strokeRect(x + 0.6, y + 0.6, cw - 1.2, ch - 1.2); ctx.globalAlpha = 1; }
        else rect(ctx, x, y, cw, ch, f ? C.fail : (rI === 1 && win > 0 ? (C.rowWin ? C.pass : C.passWin) : C.pass), ga * (f ? 0.95 : C.passA) * (1 - 0.45 * lost));
        if (!f && C.rowWin && rI === 1 && win > 0) rect(ctx, x, y, cw, ch, C.passWin, ga * win * 0.85);
      }
      // tally + agent at the row's end
      var ax = X(91), ay = y0 + ch * 0.5, rr = 5.4 * u, pct = seen ? 100 * passN / seen : 0;
      var lift = C.green && rI === 1 ? K.eio((p - 6.3) / 0.5) : 0;      // candidate at the verdict: the % goes, WINS rises into its place in green
      K.label(ctx, seen ? pct.toFixed(0) + '%' : '--', X(76.5), ay - 0.6 * u, rI === 1 && win > 0.5 && !C.green ? C.pctWin : C.pct, ga * (1 - 0.4 * lost) * (1 - lift), fs * 1.35, 'center');
      K.label(ctx, C.green ? 'WINS' : 'TASK PASS', X(76.5), ay + 3.4 * u - lift * 4.0 * u, lift > 0.5 ? K.GREEN : K.DIM, ga * (1 - 0.4 * lost), fs * (0.8 + 0.45 * lift), 'center');
      K.agent(ctx, ax, ay, rr * (rI === 1 ? 1 + 0.12 * win : 1), ga * (1 - 0.45 * lost), { seed: 11 + rI, col: LWG ? K.GREEN : undefined, hot: rI === 1 && (!C.green || LWG) ? win : 0, glow: rI === 1 ? win * 0.5 * (1 - K.eio((p - 7) / 1)) : 0 });
    }
    // the verdict: a dimension bracket between the two tallies, then the ship stamp
    var gv = g * K.eoc((p - 6.1) / 0.4), bxX = X(84.5), t1 = rowsY[0] + ch * 0.5, t2 = rowsY[1] + ch * 0.5;
    if (LW === 'cur' || LW === 'a') line(ctx, [[bxX - 0.8 * u, t1], [bxX, t1], [bxX, t2], [bxX - 0.8 * u, t2]], K.GL, gv * 0.8, 1);
    if (LW === 'd') { var bd = X(82); line(ctx, [[bd - 0.8 * u, t1 - ch * 0.5], [bd, t1 - ch * 0.5], [bd, t2 - ch * 0.5], [bd - 0.8 * u, t2 - ch * 0.5]], K.GL, gv * 0.6, 1); }
    K.label(ctx, C.green ? 'HEAD TO HEAD ON 12,480 REAL CONVERSATIONS' : '+10 PTS · SCORED ON 12,480 REAL CONVERSATIONS', cx0, Y(88), K.TXT, gv, fs * 0.92, 'left');
    K.label(ctx, 'EVIDENCE: SHIP CANDIDATE v15', cx0, Y(93.5), C.ship || K.OR, g * K.eoc((p - 6.6) / 0.4), fs * 1.05, 'left');
    var ck = g * K.eoc((p - 6.6) / 0.3);
    if (!C.green) K.check(ctx, X(91), rowsY[1] - 6.2 * u, Math.max(7, 2.5 * u), ck);
    else if (ck > 0.01 && LW !== 'cur') {                                                  // review variants
      var ax2 = X(91), ay2 = rowsY[1] + ch * 0.5, rr2 = 5.4 * u * 1.12, kr2 = Math.max(7, 2.3 * u);
      function ckc(x, y, r, ring) { ctx.globalAlpha = ck; ctx.strokeStyle = K.GREEN; if (ring) { ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.stroke(); }
        ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - r * 0.42, y + r * 0.02); ctx.lineTo(x - r * 0.1, y + r * 0.34); ctx.lineTo(x + r * 0.45, y - r * 0.3); ctx.stroke(); ctx.lineCap = 'butt'; ctx.globalAlpha = 1; }
      if (LW === 'a') ckc(ax2 + rr2 * 0.75, ay2 - rr2 * 1.45, kr2, true);                                  // green agent, check clear of it, no outer ring
      if (LW === 'b') { var R2 = 7.6 * u; ctx.globalAlpha = ck * 0.5; ctx.strokeStyle = K.GREEN; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(ax2, ay2, R2, 0, 6.283); ctx.stroke(); ctx.globalAlpha = 1;
        ckc(ax2, ay2 - R2 - kr2 - 4, kr2, true); }                 // ring kept, bracket gone, check outside the ring
      if (LW === 'c') ckc(X(84.5), (rowsY[0] + rowsY[1]) / 2 + ch * 0.5, kr2, true);                             // the check takes the bracket's place, between the two scores
      if (LW === 'd') ckc(ax2 + rr2 * 1.2, ay2 - rr2 * 1.25, kr2 * 1.5, false);                             // green agent, bare check, short bracket moved left
    }
    else if (ck > 0.01) {                                                                  // green check + green outline on the winning agent
      var kx = X(91), ky = rowsY[1] - 6.2 * u, kr = Math.max(7, 2.5 * u); ctx.globalAlpha = ck; ctx.strokeStyle = K.GREEN; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(kx, ky, kr, 0, 6.283); ctx.stroke(); ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
      ctx.moveTo(kx - kr * 0.42, ky + kr * 0.02); ctx.lineTo(kx - kr * 0.1, ky + kr * 0.34); ctx.lineTo(kx + kr * 0.45, ky - kr * 0.3); ctx.stroke(); ctx.lineCap = 'butt';
      ctx.lineWidth = 1.4; ctx.globalAlpha = ck * 0.5; ctx.beginPath(); ctx.arc(kx, rowsY[1] + 3.0 * u, 7.6 * u, 0, 6.283); ctx.stroke(); ctx.globalAlpha = 1;
    }
  };

  /* ---------- a1-14 · Evidence curve: as real traffic replays, both versions' running scores draw across a spec-sheet chart, agents riding the tips; the gap settles and the candidate ships ---------- */
  function score(x, tgt, seed) { var d = 1 / (1 + 14 * x); return tgt + d * (0.12 * Math.sin(x * 37 + seed) + 0.09 * Math.sin(x * 83 + seed * 2.3) + 0.05 * Math.sin(x * 151 + seed * 5.1)); }
  ALT_V1['a1-14'] = function (ctx, tb, al) {
    var F = frame(), X = F.X, Y = F.Y, u = F.u, c = cyc(tb, al), p = c.p, g = c.g, fs = F.fs();
    var x0 = X(12), x1 = X(72), y0 = Y(84), y1 = Y(38), ga = g * K.eoc((p - 0.3) / 0.6);
    function PX(v) { return K.lerp(x0, x1, v); } function PY(v) { return K.lerp(y0, y1, v); }
    // live traffic panel feeding the chart
    var gT = g * K.eoc(p / 0.6), tx = X(4), ty = Y(4), tw = 46 * u, th = 20 * u, hb = K.panel(ctx, tx, ty, tw, th, gT, 'LIVE TRAFFIC');
    K.rows(ctx, K.STREAM, tx, ty + hb + 2, tw, th - hb - 4, Math.max(10, 3.4 * u), K.A.t * 1.6, gT, fs * 0.95);
    // axes, technical-drawing style
    line(ctx, [[x0, y1 - 2 * u], [x0, y0], [x1 + 2 * u, y0]], K.GL, ga * 0.8, 1);
    for (var k = 0; k <= 10; k++) { var tx2 = PX(k / 10); line(ctx, [[tx2, y0], [tx2, y0 + (k % 5 ? 0.9 : 1.8) * u]], K.GL, ga * 0.7, 1); }
    for (k = 0; k <= 4; k++) { var ty2 = PY(k / 4); line(ctx, [[x0 - (k % 2 ? 0.9 : 1.8) * u, ty2], [x0, ty2]], K.GL, ga * 0.7, 1);
      K.label(ctx, (70 + k * 7.5).toFixed(0), x0 - 2.6 * u, ty2, K.DIM, ga, fs * 0.82, 'right'); if (k) line(ctx, [[x0, ty2], [x1, ty2]], K.PS, ga * 0.35, 1, [1, 4]); }
    K.label(ctx, 'TASK SUCCESS %', x0, y1 - 4.4 * u, K.DIM, ga, fs * 0.85, 'left');
    K.label(ctx, '0', x0, y0 + 4 * u, K.DIM, ga, fs * 0.82);
    K.label(ctx, '12,480', x1, y0 + 4 * u, K.DIM, ga, fs * 0.82);
    // traffic drops into the chart along the x axis, the head runs left to right
    var h = K.eio((p - 1.2) / 4.8), hx = PX(h), feed = [[tx + tw * 0.5, ty + th], [tx + tw * 0.5, Y(30)], [hx, Y(30)], [hx, y0]], gf = g * K.eoc((p - 0.8) / 0.5) * (1 - K.eio((p - 6.0) / 0.4));
    K.track(ctx, feed.slice(0, 2), K.eoc((p - 0.6) / 0.6), g * 0.85 * (1 - K.eio((p - 6.0) / 0.4))); line(ctx, [feed[1], feed[2]], K.OR, gf * 0.85, 1.4);
    line(ctx, [[hx, Y(30)], [hx, y0]], K.PS, gf, 1, [2, 3]);
    if (p > 1.2 && p < 6) K.signal(ctx, feed.slice(0, 3), p, g, 0.9, 0);
    K.label(ctx, 'REAL CONVERSATIONS REPLAYED · ' + fmt(12480 * h), PX(0.5), y0 + 8.4 * u, h >= 1 ? K.TXT : '#EDEDEA', ga, fs * 0.9);
    // the two running scores (normalized: 60..100 -> 0..1)
    var win = K.eio((p - 6.2) / 0.5), lines = [{ tgt: (86.1 - 70) / 30, seed: 1.3, col: K.GL, dash: [3, 3], name: 'BASELINE v14' }, { tgt: (93.4 - 70) / 30, seed: 4.1, col: win > 0.5 ? K.OR : '#EDEDEA', dash: [], name: 'CANDIDATE v15' }];
    var tips = [];
    lines.forEach(function (L, j) {
      if (h <= 0.002) { tips.push([PX(0), PY(score(0, L.tgt, L.seed))]); return; }
      var N = Math.max(2, Math.round(160 * h)), pts = [];
      for (var i = 0; i <= N; i++) { var x = h * i / N; pts.push([PX(x), PY(K.cl(score(x, L.tgt, L.seed)))]); }
      line(ctx, pts, L.col, ga * (j === 0 ? 0.85 * (1 - 0.35 * win) : 0.95), j === 1 ? 1.6 + win * 0.6 : 1.2, L.dash);
      tips.push(pts[pts.length - 1]);
    });
    // agents ride the tips
    var r = 4.6 * u, gA = ga * K.eoc((h - 0.04) / 0.08);
    K.agent(ctx, tips[0][0], tips[0][1], r, gA * (1 - 0.4 * win), { seed: 11 });
    K.agent(ctx, tips[1][0], tips[1][1], r * (1 + 0.15 * win), gA, { seed: 12, hot: win, glow: win * 0.5 * (1 - K.eio((p - 7) / 1)) });
    var lx = tips[1][0];
    K.label(ctx, lines[0].name, tips[0][0], tips[0][1] + r * 1.7, K.GL, gA * (1 - 0.4 * win), fs * 0.92, 'center');
    K.label(ctx, lines[1].name, lx, tips[1][1] - r * 1.7, win > 0.5 ? K.OR : '#EDEDEA', gA, fs * 0.92, 'center');
    // verdict: dimension line between the settled scores, then the ship call
    var gv = g * K.eoc((p - 6.1) / 0.4), dx = X(86), t1 = tips[0][1], t2 = tips[1][1];
    line(ctx, [[x1 + 1 * u, t1], [dx + 1 * u, t1]], K.PS, gv, 1); line(ctx, [[x1 + 1 * u, t2], [dx + 1 * u, t2]], K.PS, gv, 1);
    line(ctx, [[dx, t1], [dx, t2]], K.GL, gv, 1);
    line(ctx, [[dx - 1 * u, t2 + 1.4 * u], [dx, t2], [dx + 1 * u, t2 + 1.4 * u]], K.GL, gv, 1);
    K.label(ctx, '+7.3', dx, (t1 + t2) / 2 + 9 * u, K.OR, gv, fs * 1.1);
    K.label(ctx, 'PTS', dx, (t1 + t2) / 2 + 12.5 * u, K.DIM, gv, fs * 0.8);
    K.label(ctx, 'LATENCY −0.4S · COST −18%', x0, Y(98), K.TXT, gv, fs * 0.9, 'left');
    K.label(ctx, 'EVIDENCE: SHIP v15', X(96), Y(98), K.OR, g * K.eoc((p - 6.6) / 0.4), fs * 1.05, 'right');
  };
})();

/* agent 2 designs */
(function () {
  var K = window.ALTKIT, OR = K.OR, GL = K.GL, GREEN = K.GREEN, TXT = K.TXT, DIM = K.DIM, PS = K.PS;
  var cl = K.cl, eoc = K.eoc, eio = K.eio, lerp = K.lerp;
  function blink() { return Math.sin(K.A.t * 9) > -0.2 ? 1 : 0.3; }
  function line(ctx, x0, y0, x1, y1, col, al, lw) { if (al < 0.01) return; ctx.globalAlpha = al; ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.globalAlpha = 1; }
  // shared intro: the main agent leaves the zoomed spot at K.AG_R and settles at its own screen position
  function intro(tb, skip, tx, ty, tr) {
    var s = K.S(), a = K.P(K.AG_R.x, K.AG_R.y), t0 = K.introT(skip), u = eio((tb - t0) / 0.9);
    return { x: lerp(a[0], tx, u), y: lerp(a[1], ty, u), r: lerp(K.AGR * s, tr, u), t0: t0, u: u };
  }
  var NONE = { p: 0, drift: 0, deg: 0, rec: 0, snap: 0 };

  /* ============ a2-21 · Scan instrument ============
     02: the three watchers drive a scanning reticle over the agent (brackets, ruler, a sweeping scan line). Drift stops
         the scan on the fault and turns it orange while the agent cracks; green readings come down the beams and it
         re-forms as the next version. 03: the same instrument becomes a scan bar sweeping the estate grid, watchers
         riding on top; agents it passes drift, get fixed and light up behind it, pass after pass. */
  ALT_V2['a2-21'] = function (ctx, tb, al, skip) {
    if (al < 0.01) return; var W = K.A.w, H = K.A.h, m = Math.min(W, H);
    var I = intro(tb, skip, W / 2, H * 0.6, m * 0.1), cx = I.x, cy = I.y, r = I.r, tc = tb - I.t0 - 1.0;
    var g = eoc((tb - I.t0 - 0.2) / 0.7) * al, c = tc >= 0 ? K.cycleB(tc) : NONE, cyc = tc >= 0 ? Math.floor(tc / 6.4) : 0;
    var B = r * 1.75, col = c.drift ? OR : c.rec ? GREEN : GL;
    // reticle corner brackets
    var L = B * 0.32; ctx.globalAlpha = g * (c.drift || c.rec ? 1 : 0.7); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath();
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) { var x = cx + q[0] * B, y = cy + q[1] * B; ctx.moveTo(x - q[0] * L, y); ctx.lineTo(x, y); ctx.lineTo(x, y - q[1] * L); });
    ctx.stroke(); ctx.globalAlpha = 1;
    // ruler at the left
    var rx = cx - B - 12; for (var k = 0; k <= 20; k++) { var yy = cy - B + k * B / 10, big = k % 5 === 0; line(ctx, rx - (big ? 8 : 4), yy, rx, yy, GL, g * (big ? 0.7 : 0.4), 1); }
    // scan line: sweeps; during drift it locks onto the fault (agent center)
    var sw = (K.A.t / 1.7) % 2, tri = sw < 1 ? sw : 2 - sw, ys = cy - B + eio(tri) * 2 * B;
    if (c.drift) ys = cy + r * 0.15;
    line(ctx, cx - B, ys, cx + B, ys, col, g * (c.drift || c.rec ? 1 : 0.6), 1.5);
    ctx.globalAlpha = g; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(rx + 2, ys); ctx.lineTo(rx + 8, ys - 4); ctx.lineTo(rx + 8, ys + 4); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    // watchers and their beams down to the scan line
    var wy = H * 0.17, rw = m * 0.028;
    for (var j = 0; j < 3; j++) {
      var wx = W / 2 + (j - 1) * m * 0.17, act = (j === 0 && c.drift) || (j > 0 && c.rec), ex = lerp(cx - B, cx + B, j / 2);
      var pts = [[wx, wy + rw * 1.3], [ex, ys - 2]], bc = act ? (j > 0 ? GREEN : OR) : GL;
      K.track(ctx, pts, eoc((tb - I.t0 - 0.4 - j * 0.1) / 0.6), g * (act ? 0.95 : 0.35), bc);
      if (act && j > 0) K.signal(ctx, pts, tc + j * 0.33, g, 0.8, j, GREEN); else if (tc > 0 && !c.drift) K.signal(ctx, pts, tc + j * 0.5, g * 0.5, 2.0, j);
      K.agent(ctx, wx, wy, rw, g, { seed: 40 + j, hot: act ? 1 : 0, glow: act ? 0.5 + 0.5 * Math.sin(K.A.t * 8) : 0 });
    }
    label3(ctx, 'SMALL MODELS · WATCHING', W / 2, wy - rw * 2.4, DIM, g * 0.9, 9);
    // labels above the reticle
    var ly = cy - B - 22;
    if (c.drift) K.label(ctx, 'DRIFT DETECTED', cx, ly, OR, g * blink(), 12);
    if (c.rec) K.label(ctx, 'RECOMMENDING IMPROVEMENTS', cx, ly, GREEN, g * eoc((c.p - 2.4) / 0.3), 11);
    // the agent: cracks under drift, re-forms with a fading echo of the old version
    var crack = c.deg ? eio((c.p - 0.6) / 0.9) * 0.5 : 0;
    if (c.snap > 0) K.agent(ctx, cx, cy, r * (1 + (1 - c.snap) * 0.9), g * c.snap * 0.5, { seed: 12, dashed: true });
    K.agent(ctx, cx, cy, r, al * (skip ? 1 : cl((tb - 1.1) / 0.9)), { seed: 12, explode: crack, dashed: c.deg, sag: c.deg ? 0.3 : 0, hot: c.deg ? 0 : 1, glow: c.snap });
    var v = 15 + cyc + (c.p > 3.7 ? 1 : 0);
    K.label(ctx, 'AGENT v' + v + (c.deg ? ' · DEGRADING' : ' · IN PRODUCTION'), cx, cy + B + 20, c.deg ? GL : TXT, g, 10);
    return c;
  };
  function label3(ctx, t, x, y, c, a, s) { K.label(ctx, t, x, y, c, a, s); }
  ALT_V3['a2-21'] = function (ctx, tt, al) {
    if (al < 0.01) return; var W = K.A.w, H = K.A.h, m = Math.min(W, H), z = lerp(1.15, 0.9, eio(tt / 10));
    var C = 8, R = 6, u = m * 0.118 * z, r = u * 0.22, gx0 = W / 2 - (C - 1) / 2 * u + Math.sin(tt * 0.25) * 6, gy0 = H * 0.58 - (R - 1) / 2 * u * 0.92;
    var xL = gx0 - u * 0.8, xR = gx0 + (C - 1) * u + u * 0.8, Pd = 4.2, T0 = 0.9, tp = tt - T0, n = Math.floor(tp / Pd), fr = tp >= 0 ? (tp - n * Pd) / Pd : -1;
    var bx = fr >= 0 ? lerp(xL, xR, fr) : -999, nd = 0, ni = 0;
    for (var gy = 0; gy < R; gy++) for (var gx = 0; gx < C; gx++) {
      var i = gy * C + gx, x = gx0 + gx * u, y = gy0 + gy * u * 0.92, g = al * eoc((tt - 0.2 - (gx + gy) * 0.04) / 0.5);
      var st = 0, dt = 0;
      if (tp >= 0) { var f = (x - xL) / (xR - xL), pass = tp >= n * Pd + f * Pd ? n : n - 1; if (pass >= 0) { dt = tp - (pass * Pd + f * Pd); if (K.hashf(i, pass + 3) < 0.26) st = dt < 1.3 ? 1 : dt < 2.5 ? 2 : dt < 3.1 ? 3 : 0; } }
      if (st === 1) nd++; if (st === 2) ni++;
      K.agent(ctx, x, y, r, g, { seed: 70 + i, dashed: st === 1, sag: st === 1 ? 0.35 : 0, explode: st === 1 ? 0.25 : 0, hot: st >= 2 ? 1 : 0, glow: st === 3 ? 1 - (dt - 2.5) / 0.6 : 0 });
      ctx.globalAlpha = g; ctx.fillStyle = st === 1 ? OR : st === 2 ? GREEN : PS; ctx.fillRect(x - u * 0.15, y + r * 1.6, u * 0.3, 2); ctx.globalAlpha = 1;
    }
    // scan bar with the watchers riding on top
    if (bx > -900) {
      var yt = gy0 - u * 0.55, yb = gy0 + (R - 1) * u * 0.92 + u * 0.5, ga = al * eoc(fr * 10) * eoc((1 - fr) * 10);
      line(ctx, bx, yt, bx, yb, GL, ga * 0.85, 1.5);
      for (var gy2 = 0; gy2 < R; gy2++) line(ctx, bx - 5, gy0 + gy2 * u * 0.92, bx + 5, gy0 + gy2 * u * 0.92, GL, ga * 0.8, 1);
      for (var j = 0; j < 3; j++) { var q = [bx + (j - 1) * u * 0.32, yt - u * 0.28 - (j === 1 ? u * 0.08 : 0)]; line(ctx, q[0], q[1] + 6, bx, yt, GL, ga * 0.5, 1); K.agent(ctx, q[0], q[1], u * 0.08, ga, { seed: 40 + j }); }
    }
    var pa = al * eoc((tt - 0.4) / 0.6), pw = 300, px = W / 2 - pw / 2, hb = K.panel(ctx, px, 22, pw, 58, pa, 'ANDROMEDA · ESTATE SCAN · PASS ' + Math.max(1, n + 1));
    K.label(ctx, 'DRIFT DETECTED ' + nd, px + pw * 0.27, 22 + hb + 21, OR, pa, 10);
    K.label(ctx, 'IMPROVING ' + ni, px + pw * 0.74, 22 + hb + 21, GREEN, pa, 10);
  };

  /* ============ a2-29 · Before / after readout ============
     02: the agent sits left under its watchers, wired to a live readout. Drift drains its task, latency and cost bars
         below the last version's marks; the fix pushes them past the marks, the old version steps aside as a ghost
         and the version number ticks up. 03: the readout becomes the estate: an endless table of agents, each with its
         own quality trace dipping and recovering, rows shrinking as more of the estate comes into view. */
  function metricVal(c, cyc, base, drop, gain) {
    var b0 = Math.min(0.97, base + Math.min(5, cyc) * gain * 0.4), v = b0;
    if (c.p > 0.6 && c.p < 3.7) v = b0 - drop * eio((c.p - 0.6) / 1.1);
    if (c.p >= 3.7) v = b0 - drop * (1 - eio((c.p - 3.7) / 0.5)) + gain * eio((c.p - 3.7) / 0.8);
    var before = c.p >= 3.7 ? b0 : (cyc > 0 ? b0 : b0);
    return { v: Math.min(0.99, v), before: before };
  }
  ALT_V2['a2-29'] = function (ctx, tb, al, skip) {
    if (al < 0.01) return; var W = K.A.w, H = K.A.h, m = Math.min(W, H);
    var I = intro(tb, skip, W * 0.25, H * 0.62, m * 0.075), ax = I.x, ay = I.y, r = I.r, tc = tb - I.t0 - 1.0;
    var g = eoc((tb - I.t0 - 0.2) / 0.7) * al, c = tc >= 0 ? K.cycleB(tc) : NONE, cyc = tc >= 0 ? Math.floor(tc / 6.4) : 0, v = 15 + cyc + (c.p > 3.7 ? 1 : 0);
    // watchers above the agent
    var wy = H * 0.38, rw = m * 0.024;
    for (var j = 0; j < 3; j++) {
      var wx = W * 0.25 + (j - 1) * m * 0.09, act = (j === 0 && c.drift) || (j > 0 && c.rec), pts = [[wx, wy + rw * 1.3], [lerp(wx, ax, 0.75), ay - r * 1.25]];
      K.track(ctx, pts, eoc((tb - I.t0 - 0.4 - j * 0.1) / 0.6), g * (act ? 0.95 : 0.4), act && j > 0 ? GREEN : OR);
      if (act) K.signal(ctx, pts, tc + j * 0.3, g, 0.9, j, j > 0 ? GREEN : null); else if (tc > 0) K.signal(ctx, pts, tc + j * 0.5, g * 0.5, 2.0, j);
      K.agent(ctx, wx, wy, rw, g, { seed: 40 + j, hot: act ? 1 : 0, glow: act ? 0.5 + 0.5 * Math.sin(K.A.t * 8) : 0 });
    }
    if (c.drift) K.label(ctx, 'DRIFT DETECTED', W * 0.25, wy - rw * 3, OR, g * blink(), 11);
    if (c.rec) K.label(ctx, 'RECOMMENDING IMPROVEMENTS', W * 0.29, wy - rw * 3, GREEN, g * eoc((c.p - 2.4) / 0.3), 10);
    // readout panel
    var x0 = W * 0.5, y0 = H * 0.24, pw = W * 0.45, ph = H * 0.56, hb = K.panel(ctx, x0, y0, pw, ph, g, 'ANDROMEDA · READOUT');
    var bx = x0 + 14, bw = pw - 28;
    var vb = c.p >= 3.7 ? v - 1 : v, title = c.p >= 3.7 ? 'v' + vb + ' → v' + v : 'v' + v + (c.deg ? ' · LIVE' : ' · BASELINE');
    K.label(ctx, title, bx, y0 + hb + 26, c.p >= 3.7 ? GREEN : '#EDEDEA', g, 20, 'left');
    K.label(ctx, 'TESTED ON REAL DATA', bx, y0 + hb + 50, DIM, g, 8, 'left');
    var M = [['TASK SUCCESS', 0.80, 0.24, 0.05, function (q) { return (70 + q * 28).toFixed(1) + '%'; }],
      ['LATENCY', 0.70, 0.30, 0.06, function (q) { return (3.2 - q * 2.6).toFixed(1) + 's'; }],
      ['COST', 0.66, 0.22, 0.07, function (q) { return '$' + (0.009 - q * 0.007).toFixed(3); }]];
    M.forEach(function (mt, k) {
      var yy = y0 + hb + 92 + k * 66, q = metricVal(c, cyc, mt[1], mt[2], mt[3]), d = q.v - q.before;
      var colr = c.deg && d < -0.02 ? OR : (c.p >= 3.7 && d > 0.005 ? GREEN : GL);
      K.label(ctx, mt[0], bx, yy, TXT, g, 9, 'left'); K.label(ctx, mt[4](q.v), bx + bw, yy, colr === GL ? TXT : colr, g, 11, 'right');
      ctx.globalAlpha = g; ctx.strokeStyle = PS; ctx.lineWidth = 1; ctx.strokeRect(bx + 0.5, yy + 10.5, bw - 1, 9);
      ctx.fillStyle = colr; ctx.globalAlpha = g * 0.85; ctx.fillRect(bx + 2, yy + 12, (bw - 4) * q.v, 6);
      ctx.globalAlpha = g; ctx.fillStyle = '#EDEDEA'; var mx = bx + 2 + (bw - 4) * q.before; ctx.fillRect(mx - 0.75, yy + 7, 1.5, 15); ctx.globalAlpha = 1;
      if (Math.abs(d) > 0.01) K.label(ctx, (d > 0 ? '+' : '−') + (Math.abs(d) * 28).toFixed(1), mx, yy + 30, colr, g, 8, 'center');
    });
    K.label(ctx, '| = v' + vb + ' MARK', bx, y0 + ph - 14, DIM, g, 8, 'left');
    // data line agent -> readout
    var dl = [[ax + r * 1.3, ay], [x0, ay]];
    K.track(ctx, dl, eoc((tb - I.t0 - 0.6) / 0.6), g * 0.7, c.deg ? OR : c.rec ? GREEN : GL);
    if (tc > 0) K.signal(ctx, dl, tc, g * 0.8, 1.2, 2, c.rec ? GREEN : null);
    // the old version steps aside as a ghost
    var u = c.p > 3.7 ? eio((c.p - 3.7) / 0.9) : 0;
    if (u > 0 && c.p < 6.2) { var fa = g * (1 - eio((c.p - 4.8) / 1.2)) * 0.8, gx = ax - r * 1.5 * u, gy = ay + r * 1.6 * u;
      K.agent(ctx, gx, gy, r * lerp(1, 0.55, u), fa, { seed: 12, dashed: true }); K.label(ctx, 'v' + (v - 1), gx, gy + r * 0.95, DIM, fa, 9); }
    K.agent(ctx, ax, ay, r * (u > 0 ? lerp(0.6, 1, u) : 1), al * (skip ? 1 : cl((tb - 1.1) / 0.9)), { seed: 12, dashed: c.deg, sag: c.deg ? 0.4 : 0, hot: c.deg ? 0 : 1, glow: c.snap });
    K.label(ctx, 'AGENT v' + v, ax + r * 0.4, ay + r * 1.75, c.deg ? GL : TXT, g, 10);
    return c;
  };
  ALT_V3['a2-29'] = function (ctx, tt, al) {
    if (al < 0.01) return; var W = K.A.w, H = K.A.h;
    var px = 26, py = 28, pw = W - 52, ph = H - 56, ga = al * eoc((tt - 0.1) / 0.6), hb = K.panel(ctx, px, py, pw, ph, ga, 'ANDROMEDA · EVERY AGENT · LIVE');
    var cx0 = px + 14, sx0 = px + pw * 0.33, sx1 = px + pw * 0.66, stx = px + pw - 14, hy = py + hb + 14;
    K.label(ctx, 'AGENT', cx0, hy, DIM, ga, 8, 'left'); K.label(ctx, 'QUALITY · LAST 24H', sx0, hy, DIM, ga, 8, 'left'); K.label(ctx, 'STATUS', stx, hy, DIM, ga, 8, 'right');
    line(ctx, px, hy + 10, px + pw, hy + 10, PS, ga, 1);
    var top = hy + 11, bot = py + ph - 2, rh = lerp(74, 36, eio((tt - 0.6) / 6.5)), sc = tt * 0.45, i0 = Math.floor(sc);
    ctx.save(); ctx.beginPath(); ctx.rect(px + 1, top, pw - 2, bot - top); ctx.clip();
    for (var i = i0; i < i0 + Math.ceil((bot - top) / rh) + 2; i++) {
      var y = top + (i - sc + 0.5) * rh; if (y < top - rh || y > bot + rh) continue;
      var h = K.hashf(i, 5), ph0 = h * 6.4, sp = 0.8 + K.hashf(i, 9) * 0.5, g = ga * eoc((tt - 0.3 - (i - i0) * 0.07) / 0.5);
      function st(t) { return (((t * sp + ph0) % 6.4) + 6.4) % 6.4; }
      function val(t) { var p = st(t), b = 0.66 + 0.04 * Math.sin(t * 2.3 + i) + 0.02 * Math.sin(t * 5.1 + i * 2);
        if (p > 0.6) b -= 0.3 * eio((p - 0.6) / 1.0) * (1 - eio((p - 2.6) / 1.0)); if (p > 2.6) b += 0.12 * eio((p - 2.6) / 1.0); return b; }
      var p = st(tt), drift = p > 0.5 && p < 2.4, rec = p > 2.4 && p < 3.8, deg = p > 0.6 && p < 2.6, glow = p > 3.6 && p < 4.5 ? 1 - (p - 3.6) / 0.9 : 0;
      var ar = Math.min(16, rh * 0.26);
      K.agent(ctx, cx0 + ar + 2, y, ar, g, { seed: 70 + i, dashed: deg, sag: deg ? 0.35 : 0, hot: rec || glow > 0 ? 1 : 0, glow: glow });
      K.label(ctx, 'AGENT ' + String(1000 + Math.floor(h * 8999)), cx0 + ar * 2 + 12, y, TXT, g, rh > 50 ? 10 : 8, 'left');
      var shh = rh * 0.62, N = 70, span = 9, prev = null; ctx.lineWidth = rh > 50 ? 1.6 : 1.2; ctx.globalAlpha = g;
      for (var k = 0; k <= N; k++) { var t = tt - span + span * k / N, vv = val(t), xx = lerp(sx0, sx1 + pw * 0.08, k / N), yy = y + shh / 2 - (vv - 0.3) / 0.5 * shh, pp = st(t);
        if (prev) { ctx.strokeStyle = vv < 0.5 ? OR : (pp > 2.6 && pp < 6.0 ? GREEN : GL); ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(xx, yy); ctx.stroke(); } prev = [xx, yy]; }
      ctx.fillStyle = val(tt) < 0.5 ? OR : TXT; ctx.beginPath(); ctx.arc(prev[0], prev[1], 2.2, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1;
      var fz = rh > 50 ? 10 : 8;
      if (drift) K.label(ctx, 'DRIFT DETECTED', stx, y, OR, g * blink(), fz, 'right');
      else if (rec) K.label(ctx, 'IMPROVING', stx, y, GREEN, g, fz, 'right');
      else K.label(ctx, 'v' + (20 + Math.floor(K.hashf(i, 2) * 30) + (p > 3.7 ? 1 : 0)) + ' · LIVE', stx, y, DIM, g, fz, 'right');
      line(ctx, px + 1, y + rh / 2, px + pw - 1, y + rh / 2, PS, g * 0.5, 1);
    }
    ctx.restore();
  };

  /* ============ a2-36 · The loop, literally ============
     02: a closed track around the watchers. The agent laps it: watched along the top, DRIFT DETECTED on the far
         turn where it degrades and the track turns orange, RECOMMENDING IMPROVEMENTS on the way home in green, and it
         arrives back in its production slot as the next version. Every lap, a new version. 03: the camera pulls back
         and the track is one of a whole field of tracks, every agent lapping its own loop at its own pace. */
  function stad(cx, cy, Wd, Hd, u) {
    var R = Hd / 2, Ls = Wd - Hd, per = 2 * Ls + Math.PI * Hd, s = (((u % 1) + 1) % 1) * per, a;
    if (s < Ls) return [cx - Ls / 2 + s, cy - R]; s -= Ls;
    if (s < Math.PI * R) { a = -Math.PI / 2 + s / R; return [cx + Ls / 2 + Math.cos(a) * R, cy + Math.sin(a) * R]; } s -= Math.PI * R;
    if (s < Ls) return [cx + Ls / 2 - s, cy + R]; s -= Ls;
    a = Math.PI / 2 + s / R; return [cx - Ls / 2 + Math.cos(a) * R, cy + Math.sin(a) * R];
  }
  function u0of(Wd, Hd) { var Ls = Wd - Hd, per = 2 * Ls + Math.PI * Hd; return (1.5 * Ls + Math.PI * Hd / 2) / per; }   // bottom center
  function stadPts(cx, cy, Wd, Hd, a, b, n) { var o = [], u0 = u0of(Wd, Hd); for (var i = 0; i <= n; i++) o.push(stad(cx, cy, Wd, Hd, u0 + lerp(a, b, i / n))); return o; }
  function stroke(ctx, pts, col, al, lw) { if (al < 0.01) return; ctx.globalAlpha = al; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); ctx.globalAlpha = 1; }
  // phase of a lap v (0 at bottom center, clockwise via the left turn)
  var LAP = { dr0: 0.5, dr1: 0.74, rc0: 0.74, rc1: 0.97 };
  function lapState(v) { return { drift: v > LAP.dr0 && v < LAP.dr1, rec: v > LAP.rc0 && v < LAP.rc1, deg: v > LAP.dr0 + 0.02 && v < 0.985, snap: v > 0.985 ? 1 : v < 0.12 ? 1 - v / 0.12 : 0 }; }
  /* (2026-12-04, user) pit-stop version: the three small models stay still at the center of the loop. The agent laps;
     back at bottom center it drifts (DRIFT DETECTED), stops like a pit stop, the center agents lock on and send
     RECOMMENDING IMPROVEMENTS down in green, it snaps to the next version and drives off for the next lap. */
  var PIT = { drive: 4.4, drift: 0.9, lock: 0.35, rec: 1.3, snap: 0.35, hold: 0.5 };
  PIT.LT = PIT.drive + PIT.drift + PIT.lock + PIT.rec + PIT.snap + PIT.hold;
  function pitState(c) {                                     // c = seconds into the lap
    var P = PIT, t1 = P.drive, t2 = t1 + P.drift, t3 = t2 + P.lock, t4 = t3 + P.rec, t5 = t4 + P.snap;
    return { v: c < t1 ? eio(c / t1) : 1, stop: c >= t1, drift: c >= t1 && c < t3, deg: c >= t1 + 0.15 && c < t4 + P.snap * 0.5,
      wire: c < t2 - 0.15 ? 0 : c < t4 ? eoc((c - t2 + 0.15) / P.lock) : 1 - eoc((c - t4) / P.snap), rec: c >= t3 && c < t4,
      lockOn: c >= t2 - 0.15 && c < t3, snap: c >= t4 ? Math.max(0, 1 - (c - t4) / (P.snap + P.hold)) : 0, improved: c >= t4 + P.snap * 0.5 };
  }
  ALT_V2['a2-36'] = function (ctx, tb, al, skip) {
    if (al < 0.01) return; var W = K.A.w, H = K.A.h, m = Math.min(W, H), cx = W / 2, cy = H / 2 + 6, Wd = m * 0.76, Hd = m * 0.4;
    var home = stad(cx, cy, Wd, Hd, u0of(Wd, Hd)), I = intro(tb, skip, home[0], home[1], m * 0.045), t0 = I.t0, tc = tb - t0 - 1.2;
    var g = eoc((tb - t0 - 0.2) / 0.7) * al, lap = tc >= 0 ? Math.floor(tc / PIT.LT) : 0, c = tc >= 0 ? tc - lap * PIT.LT : 0;
    var S0 = tc >= 0 ? pitState(c) : { v: 0, drift: 0, deg: 0, wire: 0, rec: 0, lockOn: 0, snap: 0, improved: 0 }, kd = eoc((tb - t0 - 0.3) / 0.9);
    // the track, with the pit marked at bottom center
    K.track(ctx, stadPts(cx, cy, Wd, Hd, 0, 1, 120), kd, g * 0.75, PS);
    stroke(ctx, stadPts(cx, cy, Wd, Hd, 0.035, 0.965, 110), GREEN, g * kd * 0.55, 1.4);   // (user) the loop runs green: healthy everywhere but the pit
    var pitPts = stadPts(cx, cy, Wd, Hd, -0.035, 0.035, 10);
    stroke(ctx, pitPts, S0.drift ? OR : GREEN, g * (S0.drift || S0.rec ? 0.95 : 0.55), S0.drift || S0.rec ? 2.2 : 1.4);
    var pos = tc >= 0 && !S0.stop ? stad(cx, cy, Wd, Hd, u0of(Wd, Hd) + S0.v) : (tc >= 0 ? home : [I.x, I.y]);
    // the agent's trail while it laps
    if (tc >= 0 && !S0.stop && S0.v > 0.01) stroke(ctx, stadPts(cx, cy, Wd, Hd, Math.max(0, S0.v - 0.1), S0.v, 16), GREEN, g * 0.95, 2.2);
    // the three small models: still, side by side at the center; they lock on to the pit and send the fix down
    for (var j = 0; j < 3; j++) {
      var q = [cx + (j - 1) * m * 0.085, cy], act = S0.wire > 0.02, col = S0.rec ? GREEN : OR, dx = home[0] - q[0], dy = home[1] - q[1], dd = Math.hypot(dx, dy) || 1;
      var pts = [[q[0] + dx / dd * 16, q[1] + dy / dd * 16], [home[0] - dx / dd * I.r * 1.3, home[1] - dy / dd * I.r * 1.3]];
      if (act) { K.track(ctx, pts, S0.wire, g * 0.9, col); if (S0.rec) K.signal(ctx, pts, c + j * 0.25, g, 0.6, j, GREEN); }
      K.agent(ctx, q[0], q[1], m * 0.026, g, { seed: 40 + j, hot: act ? 1 : 0, glow: S0.lockOn || S0.rec ? 0.35 : 0 });
    }
    var ly = cy + Hd / 2 + 66;
    if (S0.drift) K.label(ctx, 'DRIFT DETECTED', cx, ly, OR, g * blink(), 13);
    if (S0.rec) K.label(ctx, 'RECOMMENDING IMPROVEMENTS', cx, ly, GREEN, g, 13);
    var ver = 15 + lap + (S0.improved ? 1 : 0);
    K.label(ctx, 'LOOP ' + String(lap + 1).padStart(2, '0') + ' · AGENT v' + (15 + lap) + ' → v' + (16 + lap), cx, cy - Hd / 2 - 52, TXT, g * eoc((tb - t0 - 0.8) / 0.6), 10);
    // the old version expands away as the improved one lands
    if (S0.improved && S0.snap > 0) K.agent(ctx, home[0], home[1], I.r * (1 + (1 - S0.snap) * 1.4), g * S0.snap * 0.6, { seed: 12, dashed: true });
    K.agent(ctx, pos[0], pos[1], I.r, al * (skip ? 1 : cl((tb - 1.1) / 0.9)), { seed: 12, dashed: !!S0.deg, sag: S0.drift ? 0.4 : 0, explode: S0.drift ? 0.2 : 0, hot: S0.deg ? 0 : 1, glow: S0.improved ? S0.snap : 0 });
    if (tc >= 0) K.label(ctx, 'v' + ver, pos[0] + I.r * 1.5, pos[1] - I.r * 1.1, S0.deg ? GL : TXT, g, 9, 'left');
    return { p: c, drift: S0.drift ? 1 : 0, deg: S0.deg ? 1 : 0, rec: S0.rec ? 1 : 0, snap: S0.snap };
  };
  ALT_V3['a2-36'] = function (ctx, tt, al) {
    if (al < 0.01) return; var W = K.A.w, H = K.A.h, m = Math.min(W, H);
    var z = Math.exp(lerp(Math.log(1.0), Math.log(0.13), eio((tt - 0.6) / 9))), U = m * z, ox = W / 2 + Math.sin(tt * 0.2) * U * 0.1, oy = H / 2 + 6;
    var Wd = U * 0.76, Hd = U * 0.4, sx = U * 0.95, sy = U * 0.62, N = 7, count = 0;
    for (var gy = -N; gy <= N; gy++) for (var gx = -N; gx <= N; gx++) {
      var cx = ox + gx * sx + (gy & 1 ? sx / 2 : 0), cy = oy + gy * sy; if (cx < -Wd || cx > W + Wd || cy < -Hd || cy > H + Hd) continue;
      var i = (gy + N) * 31 + gx + N, d = Math.hypot(gx, gy), main = gx === 0 && gy === 0, g = al * (main ? 1 : eoc((tt - 0.8 - d * 0.18) / 0.6)); if (g < 0.01) continue; count++;
      var LT = main ? 7.2 : 5.5 + K.hashf(i, 4) * 3.5, v = ((((tt + (main ? 0 : K.hashf(i, 8) * 9)) / LT) % 1) + 1) % 1, S0 = lapState(v);
      stroke(ctx, stadPts(cx, cy, Wd, Hd, 0, 1, 48), PS, g * 0.75, 1);
      if (S0.drift) stroke(ctx, stadPts(cx, cy, Wd, Hd, LAP.dr0, LAP.dr1, 14), OR, g * 0.9, 1.6);
      if (S0.rec) stroke(ctx, stadPts(cx, cy, Wd, Hd, LAP.rc0, LAP.rc1, 14), GREEN, g * 0.9, 1.6);
      var pos = stad(cx, cy, Wd, Hd, u0of(Wd, Hd) + v), r = Math.max(4, U * 0.05);
      if (U > 110) for (var j = 0; j < 3; j++) K.agent(ctx, cx + (j - 1) * U * 0.085, cy, Math.max(2.5, U * 0.022), g, { seed: 90 + i * 3 + j, hot: (j === 0 && S0.drift) || (j > 0 && S0.rec) ? 1 : 0 });
      else K.agent(ctx, cx, cy, Math.max(3, U * 0.04), g * 0.8, { seed: 90 + i, hot: S0.drift || S0.rec ? 1 : 0 });
      K.agent(ctx, pos[0], pos[1], r, g, { seed: 70 + i, dashed: S0.deg && !S0.rec, sag: S0.drift ? 0.35 : 0, hot: S0.rec || S0.snap > 0 || main ? 1 : 0, glow: S0.snap });
      if (U > 150 && Math.abs(gx) <= 1 && Math.abs(gy) <= 1) { var ls = Math.min(10, U * 0.03);
        if (S0.drift) K.label(ctx, 'DRIFT DETECTED', cx + Wd * 0.2, cy - Hd / 2 - ls * 1.4, OR, g * blink(), ls);
        else if (S0.rec) K.label(ctx, 'IMPROVING', cx + Wd * 0.2, cy + Hd / 2 + ls * 1.6, GREEN, g, ls); }
    }
    var pa = al * eoc((tt - 0.4) / 0.6), pw = 330, px = W / 2 - pw / 2, py = H - 64;
    ctx.globalAlpha = pa; ctx.fillStyle = '#050505'; ctx.fillRect(px - 6, py - 6, pw + 12, 56); ctx.globalAlpha = 1;
    var hb = K.panel(ctx, px, py, pw, 44, pa, 'ANDROMEDA · ESTATE');
    K.label(ctx, 'EVERY AGENT · ITS OWN LOOP · ' + count + ' IN VIEW', W / 2, py + hb + 14, TXT, pa, 9);
  };
})();

/* ============ evalloop (2026-12-04, user's storyboard) ============
   02: one agent at the top splits into two candidates; a green pulse picks the winner, which turns green. The camera
       zooms onto it inside a grey loop with live tracking and metrics. It slowly turns grey (degrading, metrics slide),
       then a few small agents arrive, send fixes down and bring it back to green, better than before. Repeats.
   03: the same eval + loop at scale: the camera pulls back from one loop to a field of them; evals ripple outward and
       every agent runs its own loop on its own clock. */
(function () {
  var K = window.ALTKIT, GREEN = K.GREEN, GL = K.GL, TXT = K.TXT, DIM = K.DIM, OR = K.OR, eio = K.eio, eoc = K.eoc, cl = K.cl, lerp = K.lerp;
  var DG = '#3A3D3A', G1 = '#535855', GM = '#6E6B66';
  function hsh(a, b) { var h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function line(ctx, pts, col, al, lw) { if (al < 0.01) return; ctx.globalAlpha = al; ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); ctx.globalAlpha = 1; }
  function elbow(a, b) { var ym = (a[1] + b[1]) / 2; return [a, [a[0], ym], [b[0], ym], b]; }
  function seg(pts, u0, u1) {                                   // part of a polyline between fractions u0..u1
    var L = [], tot = 0, i; for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    function at(s) { for (var j = 0; j < L.length; j++) { if (s <= L[j]) { var f = s / (L[j] || 1); return [lerp(pts[j][0], pts[j + 1][0], f), lerp(pts[j][1], pts[j + 1][1], f)]; } s -= L[j]; } return pts[pts.length - 1]; }
    var s0 = cl(u0) * tot, s1 = cl(u1) * tot, out = [at(s0)], acc = 0; for (i = 0; i < L.length; i++) { acc += L[i]; if (acc > s0 && acc < s1) out.push(pts[i + 1]); } out.push(at(s1)); return out;
  }
  /* an agent that blends between green (healthy) and grey (degraded) */
  function hAgent(ctx, x, y, r, al, h, seed, glow, drift) {           // (2026-12-07, user) degraded = solid grey line, never dotted; red while drifting
    if (h < 0.98) K.agent(ctx, x, y, r, al * (1 - h), drift ? { seed: seed, hot: 1, col: OR, sag: (1 - h) * 0.3 } : { seed: seed, sag: (1 - h) * 0.3 });
    if (h > 0.02) K.agent(ctx, x, y, r, al * h, { seed: seed, hot: 1, col: GREEN, glow: glow || 0 });
  }
  /* the loop: healthy, then degrading, then helpers revive it. c = seconds into the loop; returns state */
  var LP = 8.4;
  /* (2026-12-07, user) drift -> guardrails -> improvements. Drift: the agent goes red and metrics slide. Guardrails fix the
     drift: small agents connect on grey wires, the agent settles to solid grey and metrics recover. Improvements right after:
     the wires turn green and the agent turns green as the next version, better than before. */
  function loopState(c) {
    var lap = Math.floor(c / LP), u = c - lap * LP, h = 1, q = 1, drift = 0, help = 0, wire = 0, guard = 0, rec = 0, glow = 0;
    if (u > 2.4 && u < 3.9) { h = 1 - eio((u - 2.4) / 1.2); q = 1 - eio((u - 2.4) / 1.4); drift = u > 2.7 ? 1 : 0; }
    else if (u >= 3.9 && u < 6.2) { h = 0; q = u < 5.3 ? eio((u - 3.9) / 1.4) * 0.92 : 0.92; }
    else if (u >= 6.2 && u < 6.7) { h = eoc((u - 6.2) / 0.4); q = 0.92 + 0.08 * eoc((u - 6.2) / 0.4); glow = 1 - (u - 6.2) / 0.5; }
    if (u >= 3.9 && u < 7.2) help = u < 4.3 ? eoc((u - 3.9) / 0.4) : u < 6.7 ? 1 : 1 - eio((u - 6.7) / 0.5);
    if (u >= 4.2 && u < 6.7) wire = eoc((u - 4.2) / 0.35);
    if (u >= 4.2 && u < 5.3) guard = 1;
    if (u >= 5.3 && u < 6.7) rec = 1;
    return { lap: lap, u: u, h: h, q: q, drift: drift, help: help, wire: wire, guard: guard, rec: rec, glow: glow, ver: 15 + lap + (u >= 6.3 ? 1 : 0) };
  }
  function metric(c, good, bad, j, n) { if (c < 0) return good; var S = loopState(c); return lerp(bad, good + S.lap * j, S.q) + n * Math.sin(c * 3.1 + good) * 0.5 + n * Math.sin(c * 7.3) * 0.3; }

  /* ---------- beat 02 ---------- */
  ALT_V2['evalloop'] = function (ctx, tb, al) {
    // (2026-12-07, user) no eval opening: start on the loop, already zoomed in, fading in with the beat
    if (al < 0.01) return; tb += 4.0; var W = K.A.w, H = K.A.h, m = Math.min(W, H), cx = W / 2, cy = H / 2;
    var rc = [cx - 0.12 * m, cy + 0.02 * m], RR = 0.21 * m;                                   // where the loop sits after the zoom
    var T0 = [0, -0.27], C0 = [-0.15, 0.02], C1 = [0.15, 0.02], r0 = 0.05;               // the eval, in m units around the frame center
    var zk = eio((tb - 2.2) / 1.3), z = lerp(1, 2.1, zk), fx = lerp(0, C1[0], zk), fy = lerp(-0.1, C1[1], zk);
    var ox = lerp(cx, rc[0], zk), oy = lerp(cy, rc[1], zk);
    function P(p) { return [ox + (p[0] - fx) * z * m, oy + (p[1] - fy) * z * m]; }
    var pre = al * (1 - eio((tb - 2.4) / 0.9));                                             // the top agent, loser and wires fade as we zoom
    var pT = P(T0), pL = P(C0), pW = P(C1), rA = r0 * z * m;
    var e0 = elbow([pT[0], pT[1] + rA * 0.9], [pL[0], pL[1] - rA]), e1 = elbow([pT[0], pT[1] + rA * 0.9], [pW[0], pW[1] - rA]);
    var kl = eoc((tb - 0.55) / 0.5);
    if (kl > 0) { K.track(ctx, e0, kl, pre, DG); K.track(ctx, e1, kl, pre, DG); }
    K.agent(ctx, pT[0], pT[1], rA, pre * eoc(tb / 0.5), { seed: 3 });
    var gc = eoc((tb - 0.9) / 0.4);
    K.agent(ctx, pL[0], pL[1], rA * (0.6 + 0.4 * gc), pre * gc, { seed: 5, cold: GM });
    var pu = (tb - 1.35) / 0.5; if (pu > 0 && pu < 1) line(ctx, seg(e1, pu - 0.4, pu), GREEN, al, 2.6);  // the green pulse that picks the winner
    var win = eoc((tb - 1.8) / 0.35), live = tb > 3.5;
    var c = tb - 4.0, S = c >= 0 ? loopState(c) : { lap: 0, u: 0, h: 1, drift: 0, help: 0, wire: 0, rec: 0, glow: 0, ver: 15 };
    var hNow = live ? S.h : 1;
    // the loop around it: grey ring, ticks, a tracking marker running round
    var kr = eoc((tb - 3.0) / 0.8);
    if (kr > 0) {
      ctx.globalAlpha = al * 0.9; ctx.strokeStyle = G1; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(rc[0], rc[1], RR, -Math.PI / 2, -Math.PI / 2 + 6.283 * kr); ctx.stroke();
      ctx.strokeStyle = DG; ctx.lineWidth = 1; ctx.beginPath();
      for (var k = 0; k < 48 * kr; k++) { var a = -Math.PI / 2 + k / 48 * 6.283, l = k % 4 ? 5 : 10; ctx.moveTo(rc[0] + Math.cos(a) * (RR + 4), rc[1] + Math.sin(a) * (RR + 4)); ctx.lineTo(rc[0] + Math.cos(a) * (RR + 4 + l), rc[1] + Math.sin(a) * (RR + 4 + l)); }
      ctx.stroke(); ctx.globalAlpha = 1;
      if (live) {                                                                            // tracking marker + trail
        var ma = -Math.PI / 2 + (tb * 0.9) % 6.283, mc = hNow > 0.5 ? GREEN : GL;
        ctx.globalAlpha = al * 0.9; ctx.strokeStyle = mc; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(rc[0], rc[1], RR, ma - 0.5, ma); ctx.stroke();
        ctx.fillStyle = mc; ctx.beginPath(); ctx.arc(rc[0] + Math.cos(ma) * RR, rc[1] + Math.sin(ma) * RR, 3, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1;
      }
    }
    // the winner: green from the eval on, then the loop's health
    var pw = live ? rc : pW, rw = live ? 0.105 * m : rA;
    if (win > 0) hAgent(ctx, pw[0], pw[1], rw, al, live ? hNow : win, 12, live ? S.glow : (1 - win) * 0.6, live && S.drift);
    else K.agent(ctx, pw[0], pw[1], rA * (0.6 + 0.4 * gc), al * gc, { seed: 12 });
    // helpers: a few small agents arrive on the ring and send the fix down
    if (live && S.help > 0.01) for (var j = 0; j < 3; j++) {
      var ha = -Math.PI / 2 + (j - 1) * 0.75, hx = rc[0] + Math.cos(ha) * RR, hy = rc[1] + Math.sin(ha) * RR, hr = 0.035 * m * (0.6 + 0.4 * S.help);
      var w = [[hx - Math.cos(ha) * hr * 1.3, hy - Math.sin(ha) * hr * 1.3], [rc[0] + Math.cos(ha) * rw * 1.25, rc[1] + Math.sin(ha) * rw * 1.25]];
      if (S.wire > 0) { K.track(ctx, w, S.wire, al * S.help, S.rec ? GREEN : GL); if (S.rec || S.guard) K.signal(ctx, w, S.u + j * 0.27, al * S.help, 0.6, j, S.rec ? GREEN : TXT); }   // grey = guardrails, green = improvements
      K.agent(ctx, hx, hy, hr, al * S.help, { seed: 40 + j, hot: S.rec ? 1 : 0, col: GREEN, glow: S.rec ? 0.3 : 0 });
    }
    // metrics + tracking readouts, right of the loop
    var gm = al * eoc((tb - 3.4) / 0.6);
    if (gm > 0.01) {
      var mx = cx + 0.2 * m, my = cy - 0.2 * m, fs = Math.max(8, m * 0.019), rowH = 0.135 * m, sw = 0.24 * m, sh = 0.045 * m;
      var M = [['TASK SUCCESS', 95.1, 84.0, 0.6, 0.6, function (v) { return v.toFixed(1) + '%'; }],
               ['LATENCY', 1.1, 2.0, -0.05, 0.06, function (v) { return v.toFixed(2) + 's'; }],
               ['COST', 3.2, 5.0, -0.1, 0.12, function (v) { return '$0.00' + v.toFixed(1).replace('.', ''); }]];
      M.forEach(function (d, i) {
        var y0 = my + i * rowH, v = live ? metric(c, d[1], d[2], d[3], d[4]) : d[1], good = live ? S.h > 0.5 : true;
        K.label(ctx, d[0], mx, y0, DIM, gm, fs * 0.9, 'left');
        K.label(ctx, d[5](v), mx + sw, y0, good ? TXT : GL, gm, fs * 1.1, 'right');
        // sparkline: the last 5 seconds
        ctx.globalAlpha = gm * 0.6; ctx.strokeStyle = DG; ctx.lineWidth = 1; ctx.strokeRect(mx + 0.5, y0 + fs * 0.9, sw, sh); ctx.globalAlpha = gm;
        ctx.strokeStyle = good ? GREEN : GL; ctx.lineWidth = 1.4; ctx.beginPath();
        for (var q = 0; q <= 40; q++) { var tt = c - 5 + q / 40 * 5, vv = live ? metric(tt, d[1], d[2], d[3], d[4]) : d[1], f = cl((vv - d[2]) / ((d[1] - d[2]) || 1) * 0.8 + 0.1); if (d[3] < 0) f = cl(1 - (vv - d[1]) / ((d[2] - d[1]) || 1) * 0.8 - 0.1);
          var px = mx + q / 40 * sw, py = y0 + fs * 0.9 + sh - f * sh; q ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
        ctx.stroke(); ctx.globalAlpha = 1;
      });
      K.label(ctx, 'AGENT v' + S.ver + ' · IN PRODUCTION', rc[0], rc[1] - RR - 0.07 * m, TXT, gm, fs, 'center');
      var sy = rc[1] + RR + 0.075 * m;
      if (live && S.drift) K.label(ctx, 'DRIFT DETECTED', rc[0], sy, OR, gm * (Math.sin(K.A.t * 9) > -0.2 ? 1 : 0.35), fs * 1.15, 'center');
      else if (live && S.guard) K.label(ctx, 'APPLYING GUARDRAILS', rc[0], sy, TXT, gm, fs * 1.15, 'center');
      else if (live && S.rec) K.label(ctx, 'APPLYING IMPROVEMENTS', rc[0], sy, GREEN, gm, fs * 1.15, 'center');
      else K.label(ctx, live && S.h < 0.95 ? 'STABILIZING' : 'HEALTHY', rc[0], sy, live && S.h < 0.95 ? GL : DIM, gm, fs, 'center');
    }
  };

  /* ---------- beat 03: evals and loops at scale ---------- */
  ALT_V3['evalloop'] = function (ctx, tt, al) {
    if (al < 0.01) return; var W = K.A.w, H = K.A.h, m = Math.min(W, H), cx = W / 2 - 0.12 * m, cy = H / 2 + 0.02 * m;
    var z = Math.exp(lerp(0, Math.log(0.16), eio((tt - 0.3) / 7))), U = m * z, SP = 0.62;     // pull back from one loop to a field
    var N = 7, count = 0, ox = Math.sin(tt * 0.15) * 0.04 * U;
    for (var gy = -N; gy <= N; gy++) for (var gx = -N; gx <= N; gx++) {
      var x = cx + ox + gx * SP * U, y = cy + gy * SP * U; if (x < -U * 0.4 || x > W + U * 0.4 || y < -U * 0.4 || y > H + U * 0.4) continue;
      var d = Math.hypot(gx, gy), center = gx === 0 && gy === 0, st = center ? -10 : 0.5 + d * 0.55 + hsh(gx + 20, gy + 20) * 0.5, ct = tt - st;   // evals ripple outward
      if (ct < 0) continue; count++;
      var ph = center ? 4.0 + 3.6 : hsh(gx + 50, gy + 50) * LP, S = loopState(ct - 2.4 + ph), RR = 0.21 * U, r = 0.105 * U;
      var ev = center ? 1 : eio((ct - 1.6) / 0.8), ga = al * eoc(ct / 0.5);
      if (!center && ev < 1) {                                                           // the mini eval: top agent splits, winner drops into the loop
        var pT = [x, y - 0.27 * U], pL = [x - 0.15 * U, y], pa = 0.05 * U * 2.1 * 0.5, pre = ga * (1 - ev);
        if (pa > 1.2) { line(ctx, elbow(pT, pL), DG, pre, 1); line(ctx, elbow(pT, [x, y]), DG, pre, 1); }
        K.agent(ctx, pT[0], pT[1], pa, pre, { seed: gx * 7 + gy }); K.agent(ctx, pL[0], pL[1], pa, pre, { seed: gx * 5 - gy, cold: GM });
      }
      // ring + ticks (ticks only when large enough)
      ctx.globalAlpha = ga * ev * 0.9; ctx.strokeStyle = G1; ctx.lineWidth = Math.max(0.6, Math.min(1.2, U * 0.004)); ctx.beginPath(); ctx.arc(x, y, RR, 0, 6.283); ctx.stroke(); ctx.globalAlpha = 1;
      var ma = -Math.PI / 2 + ((tt + ph) * 0.9) % 6.283, mc = S.h > 0.5 ? GREEN : GL;
      if (RR > 6) { ctx.globalAlpha = ga * ev * 0.85; ctx.strokeStyle = mc; ctx.lineWidth = Math.max(1, U * 0.007); ctx.beginPath(); ctx.arc(x, y, RR, ma - 0.5, ma); ctx.stroke(); ctx.globalAlpha = 1; }
      var hr = ev < 1 ? 0.05 * U * 1.05 : r;
      hAgent(ctx, x, y, Math.max(1.2, lerp(0.05 * U * 1.05, r, ev)), ga, ev < 1 ? 1 : S.h, gx * 13 + gy * 7 + 12, S.glow);
      if (S.help > 0.01 && ev >= 1) for (var j = 0; j < 3; j++) {
        var hA = -Math.PI / 2 + (j - 1) * 0.75, hx = x + Math.cos(hA) * RR, hy = y + Math.sin(hA) * RR;
        if (S.wire > 0 && RR > 8) line(ctx, [[hx, hy], [x + Math.cos(hA) * r * 1.25, y + Math.sin(hA) * r * 1.25]], GREEN, ga * S.help * 0.85, 1.2);
        K.agent(ctx, hx, hy, Math.max(1, 0.035 * U), ga * S.help, { seed: 40 + j + gx, hot: S.rec ? 1 : 0, col: GREEN });
      }
    }
    var gl = al * eoc((tt - 1.5) / 0.8), fs = Math.max(8, m * 0.019);
    if (gl > 0.01) {
      var bw = 0.62 * m, bh = 0.07 * m, bx = W / 2 - bw / 2, by = H - bh - 0.04 * m, hb = K.panel(ctx, bx, by, bw, bh, gl, 'ANDROMEDA · ESTATE');
      K.label(ctx, 'EVERY AGENT EVALUATED · EVERY AGENT IN ITS OWN LOOP · ' + count + ' IN VIEW', W / 2, by + hb + (bh - hb) / 2, TXT, gl, fs * 0.9, 'center');
    }
  };
})();

/* ============ estate (2026-12-04, user): 03 Whole estate ============
   Evals start in the center and spread outward until the whole frame is filled: each unit is an agent that splits into
   two candidates on Helix-grey elbows; the winner turns green and gets its loop (grey ring + a green tracker running
   round). No data pulses. Units near the frame edge fade so nothing is cut hard. */
(function () {
  var K = window.ALTKIT, GREEN = K.GREEN, GL = K.GL, eoc = K.eoc, eio = K.eio, cl = K.cl;
  var DG = '#3A3D3A', G1 = '#535855', GM = '#6E6B66';
  function hsh(a, b) { var h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function track(ctx, pts, k, al) { if (k > 0) K.track(ctx, pts, k, al, DG); }
  ALT_V3['estate'] = function (ctx, tt, al) {
    /* (2026-12-04, user) a disc of evals covering ~30% of the frame appears in the center, then every second another band
       (~12% of the frame) fills in until it reaches the edges. Denser units, laid on a ground plane tilted like the hero
       (40 degrees, near-telephoto), so the loops read as flattened ellipses and units recede up the frame. */
    if (al < 0.01) return; var W = K.A.w, H = K.A.h, m = Math.min(W, H), cx = W / 2, cy = H / 2, edge = 0.07 * m;
    var SE = Math.sin(40 * Math.PI / 180), U = m * 0.092, SX = U, SY = U * 0.88;
    function P(wx, wz) { var f = 1 / (1 + 0.28 * wz / m); return [cx + wx * f, cy - wz * SE * f, f]; }   // ground plane -> screen (wz up = further)
    function band(d) { var k = 0; while (Math.sqrt((0.3 + 0.125 * k) / Math.PI) * m < d && k < 14) k++; return k; }   // on-screen circle: 30% of the frame, then +12.5% of the frame per band
    var nx = Math.ceil(W / SX / 2) + 3, ny = Math.ceil(H / SE / SY / 2 * 1.3) + 3;
    var items = [];
    for (var gy = -ny; gy <= ny; gy++) for (var gx = -nx; gx <= nx; gx++) {
      var wx = (gx + (gy & 1 ? 0.5 : 0)) * SX, wz = gy * SY, c0 = P(wx, wz);
      if (c0[0] < -U || c0[0] > W + U || c0[1] < -U || c0[1] > H + U) continue;
      var lt = tt - (0.25 + band(Math.hypot(c0[0] - cx, c0[1] - cy)) * 1.0 + hsh(gx + 40, gy + 40) * 0.3);       // the disc, then one band per second
      if (lt < 0) continue; items.push([wz, wx, gx, gy, lt]);
    }
    items.sort(function (a, b) { return b[0] - a[0]; });                                      // far first
    items.forEach(function (itm) {
      var wz = itm[0], wx = itm[1], gx = itm[2], gy = itm[3], lt = itm[4], c0 = P(wx, wz), f = c0[2];
      var fe = cl(Math.min(c0[0], W - c0[0], c0[1], H - c0[1]) / edge); if (fe <= 0) return;
      var a = al * fe, r = 0.1 * U * f, win = hsh(gx + 7, gy + 9) < 0.5 ? 0 : 1;
      var pP = P(wx, wz - 0.24 * U), pC = [P(wx - 0.19 * U, wz + 0.13 * U), P(wx + 0.19 * U, wz + 0.13 * U)], pM = P(wx, wz - 0.05 * U);
      var gp = eoc(lt / 0.35), kl = eoc((lt - 0.25) / 0.35), gc = eoc((lt - 0.4) / 0.35), gw = eoc((lt - 0.85) / 0.3), kr = eoc((lt - 1.05) / 0.5);
      for (var c = 0; c < 2; c++) track(ctx, [[pP[0], pP[1] - r], [pP[0], pM[1]], [pC[c][0], pM[1]], [pC[c][0], pC[c][1] + r * 1.1]], kl, a * 0.95);
      K.agent(ctx, pP[0], pP[1], r * (0.6 + 0.4 * gp), a * gp, { seed: gx * 31 + gy * 7 });
      for (c = 0; c < 2; c++) {
        var pc = pC[c], rr = r * (0.6 + 0.4 * gc);
        if (c === win) {
          if (gw < 1) K.agent(ctx, pc[0], pc[1], rr, a * gc * (1 - gw), { seed: gx * 13 + gy + c });
          if (gw > 0) K.agent(ctx, pc[0], pc[1], rr, a * gw, { seed: gx * 13 + gy + c, hot: 1, col: GREEN });
          var per = 5 + hsh(gx + 61, gy + 17) * 6, ph = ((K.A.t + hsh(gx + 29, gy + 83) * per) % per) / per, on = 0.32;   // (user) loops come and go: each on its own clock, ~a third visible
          var vis = ph < on ? Math.min(1, ph / 0.07, (on - ph) / 0.09) : 0; kr *= vis;
          if (kr > 0.01) {                                                                // the winner's loop, on the tilted plane
            var R = r * 1.9; ctx.globalAlpha = a * 0.9 * kr; ctx.strokeStyle = G1; ctx.lineWidth = Math.max(0.6, r * 0.08);
            ctx.beginPath(); ctx.ellipse(pc[0], pc[1], R, R * SE, 0, 0, 6.283); ctx.stroke();
            if (kr > 0.3) { var ma = (K.A.t * 1.6 + hsh(gx + 3, gy + 5) * 6.283) % 6.283; ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(1.1, r * 0.16); ctx.beginPath(); ctx.ellipse(pc[0], pc[1], R, R * SE, 0, ma, ma + 0.9); ctx.stroke(); }
            ctx.globalAlpha = 1;
          }
        } else K.agent(ctx, pc[0], pc[1], rr, a * gc, { seed: gx * 13 + gy + c, cold: GM });
      }
    });
  };
})();

window.ANDRO_BEATS = window.ANDRO;
/* path designs: ALT_V2['path-a'|'path-b'|'path-c'|'path-d'] */
/* Beat 3 "Better outcomes", concept SHORTER PATH (2026-12-07): two versions of an agent reach the SAME business outcome;
   the new one (green) gets there in fewer steps / with fewer resources.
   path-a Route map: winding 9-step route vs direct 5-step route into one outcome marker, step + cost counters.
   path-b Step ladder: tool-call cells light in lockstep; the new row ends 4 cells sooner at the same outcome check.
   path-c Policy fence: a 3-step shortcut through the policy limit is rejected (red at the crossing only); the compliant
          5-step path wins green against the 9-step baseline. All screen space, self-looping. */
(function () {
  var K = window.ALTKIT, GREEN = K.GREEN, GL = K.GL, TXT = K.TXT, DIM = K.DIM, OR = K.OR;
  var cl = K.cl, eoc = K.eoc, eio = K.eio, lerp = K.lerp;
  var DG = '#3A3D3A', G1 = '#535855', GM = '#6E6B66';

  function frame() { var W = K.A.w, H = K.A.h, m = Math.min(W, H), u = m / 100, ox = (W - m) / 2, oy = (H - m) / 2;
    return { m: m, u: u, X: function (x) { return ox + x * u; }, Y: function (y) { return oy + y * u; }, fs: Math.max(8, m * 0.019) }; }
  function cyc(tb, al, T) { var p = ((tb % T) + T) % T; return { p: p, g: al * eoc(p / 0.6) * (1 - eio((p - (T - 0.7)) / 0.6)) }; }
  function line(ctx, pts, col, a, w) { if (a < 0.01) return; ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 1; ctx.lineJoin = 'miter'; ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); ctx.globalAlpha = 1; }
  function lens(pts) { var L = [], tot = 0; for (var i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; } return { L: L, tot: tot }; }
  function at(pts, f) { var q = lens(pts), s = cl(f) * q.tot; for (var j = 0; j < q.L.length; j++) { if (s <= q.L[j]) { var k = s / (q.L[j] || 1); return [lerp(pts[j][0], pts[j + 1][0], k), lerp(pts[j][1], pts[j + 1][1], k)]; } s -= q.L[j]; } return pts[pts.length - 1]; }
  function part(pts, f) { var q = lens(pts), s = cl(f) * q.tot, out = [pts[0]]; for (var j = 0; j < q.L.length; j++) { if (s >= q.L[j]) { out.push(pts[j + 1]); s -= q.L[j]; } else { var k = s / (q.L[j] || 1); out.push([lerp(pts[j][0], pts[j + 1][0], k), lerp(pts[j][1], pts[j + 1][1], k)]); break; } } return out; }
  function node(ctx, x, y, s, lit, col, a) {               // a step: small sharp square, filled once passed
    if (a < 0.01) return; ctx.globalAlpha = a; ctx.fillStyle = '#050505'; ctx.fillRect(x - s, y - s, 2 * s, 2 * s);
    if (lit > 0.01) { ctx.globalAlpha = a * lit; ctx.fillStyle = col; ctx.fillRect(x - s, y - s, 2 * s, 2 * s); }
    ctx.globalAlpha = a; ctx.strokeStyle = lit > 0.5 ? col : G1; ctx.lineWidth = 1; ctx.strokeRect(x - s + 0.5, y - s + 0.5, 2 * s - 1, 2 * s - 1); ctx.globalAlpha = 1; }
  function tick(ctx, x, y, r, col, a, lw) {                // a check mark, no ring
    if (a < 0.01) return; ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.lineJoin = 'miter'; ctx.beginPath();
    ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x - r * 0.12, y + r * 0.38); ctx.lineTo(x + r * 0.55, y - r * 0.38); ctx.stroke(); ctx.globalAlpha = 1; }
  function cross(ctx, x, y, r, col, a) { if (a < 0.01) return; ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke(); ctx.globalAlpha = 1; }
  function outcome(ctx, x, y, s, a, done, col) {           // the business outcome: a ring with a check (no diamonds, per the visual rules)
    if (a < 0.01) return; ctx.globalAlpha = a; ctx.fillStyle = '#050505'; ctx.beginPath(); ctx.arc(x, y, s * 0.85, 0, 6.283); ctx.fill();
    ctx.strokeStyle = done > 0.5 ? col : GM; ctx.lineWidth = 1.4; ctx.stroke(); ctx.globalAlpha = 1; tick(ctx, x, y + s * 0.04, s * 0.7, col, a * done, 2); }
  function dim(ctx, x0, x1, y, a, col) {                   // dimension line with end ticks
    if (a < 0.01) return; var h = 5; ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.beginPath();
    ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.moveTo(x0, y - h); ctx.lineTo(x0, y + h); ctx.moveTo(x1, y - h); ctx.lineTo(x1, y + h); ctx.stroke(); ctx.globalAlpha = 1; }
  function hatch(ctx, x, y, w, h, gap, col, a) { if (a < 0.01) return; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.beginPath();
    for (var d = -h; d < w; d += gap) { ctx.moveTo(x + d, y + h); ctx.lineTo(x + d + h, y); } ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1; }
  function money(v) { return '$' + v.toFixed(3); }

  /* ============ path-a · Route map ============ */
  ALT_V2['path-a'] = function (ctx, tb, al) {
    if (al < 0.01) return; var F = frame(), X = F.X, Y = F.Y, u = F.u, fs = F.fs, T = 11, c = cyc(tb, al, T), p = c.p, g = c.g;
    var S = [X(12), Y(66)], O = [X(82), Y(66)];
    var R14 = [S, [X(12), Y(26)], [X(28), Y(26)], [X(28), Y(52)], [X(44), Y(52)], [X(44), Y(18)], [X(62), Y(18)], [X(62), Y(42)], [X(82), Y(42)], O];
    var R15 = [S, O];
    var t0 = 1.0, dt = 0.55, n14 = 9, n15 = 5;
    var k14 = cl((p - t0) / (dt * (n14 + 1))), k15 = cl((p - t0) / (dt * (n15 + 1)));
    var done15 = p > t0 + dt * (n15 + 1), done14 = p > t0 + dt * (n14 + 1);
    var a15 = done15 ? eoc((p - t0 - dt * (n15 + 1)) / 0.4) : 0, a14 = done14 ? eoc((p - t0 - dt * (n14 + 1)) / 0.4) : 0;
    // routes: faint full, then drawn in behind each agent
    var gr = g * eoc((p - 0.3) / 0.6);
    line(ctx, R14, DG, gr, 1.2); line(ctx, R15, DG, gr, 1.2);
    line(ctx, part(R14, k14), GM, g, 1.6); line(ctx, part(R15, k15), GREEN, g * 0.9, 1.8);
    // step nodes at equal fractions
    var s = Math.max(3.5, 0.85 * u), i, f;
    for (i = 1; i <= n14; i++) { f = i / (n14 + 1); var q = at(R14, f); node(ctx, q[0], q[1], s, k14 >= f ? 1 : 0, GL, gr); }
    for (i = 1; i <= n15; i++) { f = i / (n15 + 1); var q2 = at(R15, f); node(ctx, q2[0], q2[1], s, k15 >= f ? 1 : 0, GREEN, gr); }
    // start + outcome
    K.label(ctx, 'REQUEST', S[0], S[1] + 4.5 * u, DIM, gr, fs * 0.85, 'center');
    ctx.globalAlpha = gr; ctx.fillStyle = GM; ctx.fillRect(S[0] - 2.5, S[1] - 2.5, 5, 5); ctx.globalAlpha = 1;
    outcome(ctx, O[0], O[1], 3.4 * u, gr, Math.max(a15, a14), GREEN);
    K.label(ctx, 'OUTCOME', O[0], O[1] + 6.5 * u, a15 > 0.5 ? TXT : DIM, gr, fs * 0.85, 'center');
    // agents travel; v14 stays grey, v15 turns green on arrival
    var r = 3.6 * u, p14 = at(R14, k14), p15 = at(R15, k15);
    var ag = g * eoc((p - 0.4) / 0.5);
    // before the start they wait beside REQUEST; after arriving they step past the outcome and stay (v14 above it, v15 right of it)
    if (k14 <= 0) p14 = [S[0] - 5.5 * u, S[1] - 9 * u]; else if (k14 >= 1) p14 = [O[0] - lerp(0, 9, a14) * u, O[1] - lerp(4, 10, a14) * u];
    if (k15 <= 0) p15 = [S[0] + 5.5 * u, S[1] - 9 * u]; else if (k15 >= 1) p15 = [O[0] + lerp(4, 10, a15) * u, O[1]];
    K.agent(ctx, p14[0], p14[1], r, ag, { seed: 4 });
    K.agent(ctx, p15[0], p15[1], r * (1 + 0.15 * a15), ag, { seed: 9, hot: 1, col: GREEN, glow: a15 * 0.5 * (1 - eoc((p - t0 - dt * (n15 + 1) - 0.4) / 0.8)) });
    // route labels
    K.label(ctx, 'v14', X(20), Y(22), GL, gr, fs, 'center');
    K.label(ctx, 'v15', X(47), Y(70.5), GREEN, gr, fs, 'center');
    // counters
    var c14 = Math.min(n14, Math.floor(k14 * (n14 + 1) + 1e-6)), c15 = Math.min(n15, Math.floor(k15 * (n15 + 1) + 1e-6));
    var gy = Y(84), gc = g * eoc((p - 0.6) / 0.5), lx = X(12), x1 = X(44), x2 = X(68), x3 = X(90);
    K.label(ctx, 'STEPS', x1, gy - 4.5 * u, DIM, gc, fs * 0.8, 'right'); K.label(ctx, 'COST', x2, gy - 4.5 * u, DIM, gc, fs * 0.8, 'right'); K.label(ctx, 'OUTCOME', x3, gy - 4.5 * u, DIM, gc, fs * 0.8, 'right');
    line(ctx, [[lx, gy - 2 * u], [x3, gy - 2 * u]], DG, gc, 1);
    K.label(ctx, 'v14', lx, gy + 1 * u, GL, gc, fs, 'left'); K.label(ctx, String(c14), x1, gy + 1 * u, TXT, gc, fs * 1.1, 'right');
    K.label(ctx, money(c14 * 0.00067), x2, gy + 1 * u, TXT, gc, fs * 1.1, 'right'); K.label(ctx, done14 ? 'RESOLVED' : '—', x3, gy + 1 * u, done14 ? TXT : DIM, gc, fs, 'right');
    K.label(ctx, 'v15', lx, gy + 6 * u, GREEN, gc, fs, 'left'); K.label(ctx, String(c15), x1, gy + 6 * u, done15 ? GREEN : TXT, gc, fs * 1.1, 'right');
    K.label(ctx, money(c15 * 0.0006), x2, gy + 6 * u, done15 ? GREEN : TXT, gc, fs * 1.1, 'right'); K.label(ctx, done15 ? 'RESOLVED' : '—', x3, gy + 6 * u, done15 ? GREEN : DIM, gc, fs, 'right');
    // verdict
    var gv = g * (done14 ? eoc((p - t0 - dt * (n14 + 1) - 0.3) / 0.5) : 0);
    K.label(ctx, 'SAME OUTCOME · 4 FEWER STEPS', X(50), Y(6), GREEN, gv, fs * 1.05, 'center');
  };

  /* ============ path-b · Step ladder ============ */
  ALT_V2['path-b'] = function (ctx, tb, al) {
    if (al < 0.01) return; var F = frame(), X = F.X, Y = F.Y, u = F.u, fs = F.fs, T = 11, c = cyc(tb, al, T), p = c.p, g = c.g;
    var t0 = 1.0, dt = 0.5, x0 = X(22), pitch = 7.2 * u, cw = 5.6 * u, ch = 8 * u, rows = [{ v: 'v14', n: 9, y: Y(34), col: GL, seed: 4 }, { v: 'v15', n: 5, y: Y(60), col: GREEN, seed: 9 }];
    var steps = Math.max(0, (p - t0) / dt), gs = g * eoc((p - 0.2) / 0.6);
    // step axis with ticks (one per tool call)
    var ay = Y(18);
    line(ctx, [[x0 - pitch * 0.5, ay], [x0 + pitch * 10.5, ay]], DG, gs, 1);
    for (var t = 0; t <= 10; t++) { var tx = x0 + pitch * (t - 0.5); line(ctx, [[tx, ay - 3], [tx, ay + 3]], G1, gs, 1); }
    K.label(ctx, 'TOOL CALLS →', x0 - pitch * 0.5, ay - 3.2 * u, DIM, gs, fs * 0.8, 'left');
    var cur = Math.min(10.5, steps); line(ctx, [[x0 + pitch * (cur - 0.5), ay - 6], [x0 + pitch * (cur - 0.5), ay + 6]], TXT, gs * (steps > 0 && steps < 10.5 ? 1 : 0), 1.4);
    var end = [];
    rows.forEach(function (R, ri) {
      var lit = Math.min(R.n, Math.floor(steps)), done = steps >= R.n + 0.6, dn = done ? eoc((steps - R.n - 0.6) * dt / 0.35) : 0, win = ri === 1;
      // agent + version
      K.agent(ctx, X(9), R.y, 3.8 * u, gs, win ? { seed: R.seed, hot: dn, col: GREEN, glow: dn * (1 - eoc((steps - R.n - 0.6) * dt / 0.8)) * 0.5 } : { seed: R.seed });
      K.label(ctx, R.v, X(9), R.y + 7 * u, win ? GREEN : GL, gs, fs, 'center');
      for (var i = 0; i < R.n; i++) {
        var cx = x0 + pitch * i, on = i < lit ? 1 : i === lit ? cl((steps - lit) * 3) * 0 : 0, extra = !win && (i === 1 || i === 3 || i === 5 || i === 6);
        ctx.globalAlpha = gs; ctx.fillStyle = '#050505'; ctx.fillRect(cx - cw / 2, R.y - ch / 2, cw, ch);
        if (on) { ctx.globalAlpha = gs * (win ? 0.85 : 0.55); ctx.fillStyle = win ? GREEN : GM; ctx.fillRect(cx - cw / 2, R.y - ch / 2, cw, ch); }
        ctx.globalAlpha = gs; ctx.strokeStyle = on ? (win ? GREEN : GL) : DG; ctx.lineWidth = 1; ctx.strokeRect(cx - cw / 2 + 0.5, R.y - ch / 2 + 0.5, cw - 1, ch - 1); ctx.globalAlpha = 1;
        K.label(ctx, String(i + 1), cx, R.y + 0.5, on ? '#050505' : GM, gs, fs * 0.9, 'center');
        // after both finish: the calls v15 no longer needs get hatched out
        if (extra) { var gx = g * eoc((p - (t0 + dt * 9.6) - 0.6) / 0.5); if (gx > 0.01) { ctx.globalAlpha = gx; ctx.fillStyle = '#050505'; ctx.fillRect(cx - cw / 2 + 1, R.y - ch / 2 + 1, cw - 2, ch - 2); ctx.globalAlpha = 1;
          hatch(ctx, cx - cw / 2 + 1, R.y - ch / 2 + 1, cw - 2, ch - 2, 4, G1, gx); } }
      }
      // connector + the same outcome check at the row end
      var ex = x0 + pitch * (R.n - 0.5) + 2.6 * u; end.push(ex);
      line(ctx, [[x0 + pitch * (R.n - 1) + cw / 2, R.y], [ex - 3.2 * u, R.y]], done ? (win ? GREEN : GL) : DG, gs, 1.2);
      outcome(ctx, ex, R.y, 3.2 * u, gs, dn, win ? GREEN : TXT);
      K.label(ctx, 'OUTCOME', ex, R.y + 6.5 * u, done ? (win ? GREEN : TXT) : DIM, gs, fs * 0.8, 'center');
      // resources: token bar under the row grows with each call
      var by = R.y + 12 * u, bw = pitch * Math.min(R.n, steps) - (pitch - cw);
      line(ctx, [[x0 - cw / 2, by], [x0 + pitch * 9 - (pitch - cw) - cw / 2, by]], DG, gs * 0.8, 1);
      if (bw > 0) { ctx.globalAlpha = gs * 0.9; ctx.fillStyle = win ? GREEN : GM; ctx.fillRect(x0 - cw / 2, by - 1.5, bw, 3); ctx.globalAlpha = 1; }
      K.label(ctx, Math.round(Math.min(R.n, steps) * (win ? 0.9 : 1.0) * 1.2 * 10) / 10 + 'K TOKENS', x0 - cw / 2, by + 3.6 * u, win && done ? GREEN : DIM, gs, fs * 0.8, 'left');
    });
    // verdict: dimension line between the two ends
    var gv = g * eoc((p - (t0 + dt * 9.6) - 0.3) / 0.5), dy = Y(88);
    dim(ctx, end[1], end[0], dy, gv, GREEN);
    line(ctx, [[end[1], Y(66)], [end[1], dy - 6]], DG, gv, 1); line(ctx, [[end[0], Y(40)], [end[0], dy - 6]], DG, gv, 1);
    K.label(ctx, '4 FEWER CALLS · SAME OUTCOME', (end[0] + end[1]) / 2, dy + 4 * u, GREEN, gv, fs, 'center');
  };

  /* ============ path-c · Policy fence ============ */
  ALT_V2['path-c'] = function (ctx, tb, al) {
    if (al < 0.01) return; var F = frame(), X = F.X, Y = F.Y, u = F.u, fs = F.fs, T = 11.5, c = cyc(tb, al, T), p = c.p, g = c.g;
    var S = [X(12), Y(74)], O = [X(86), Y(26)], Z = { x: X(34), y: Y(34), w: 30 * u, h: 30 * u };
    var R14 = [S, [X(24), Y(74)], [X(24), Y(90)], [X(56), Y(90)], [X(56), Y(82)], [X(78), Y(82)], [X(78), Y(90)], [X(94), Y(90)], [X(94), Y(26)], O];
    var R15 = [S, [X(70), Y(74)], [X(70), Y(26)], O];
    var RSC = [S, O], hit = 0, i;
    // entry point of the shortcut into the zone (left edge or bottom edge)
    (function () { var dx = O[0] - S[0], dy = O[1] - S[1], tL = (Z.x - S[0]) / dx, yL = S[1] + dy * tL, tB = (Z.y + Z.h - S[1]) / dy; hit = yL <= Z.y + Z.h && yL >= Z.y ? tL : tB; })();
    var HP = at(RSC, hit), gz = g * eoc((p - 0.2) / 0.6);
    // the policy limit: hatched, grey; its edge goes red only where it is crossed
    ctx.globalAlpha = gz; ctx.strokeStyle = G1; ctx.lineWidth = 1.2; ctx.strokeRect(Z.x + 0.5, Z.y + 0.5, Z.w, Z.h); ctx.globalAlpha = 1;
    hatch(ctx, Z.x, Z.y, Z.w, Z.h, 9, DG, gz * 0.9);
    ctx.globalAlpha = gz; ctx.fillStyle = '#050505'; var lw = 22 * u; ctx.fillRect(Z.x + Z.w / 2 - lw / 2, Z.y + Z.h / 2 - 2.6 * u, lw, 5.2 * u); ctx.globalAlpha = 1;
    K.label(ctx, 'POLICY LIMIT', Z.x + Z.w / 2, Z.y + Z.h / 2, GL, gz, fs * 0.9, 'center');
    // start + outcome
    ctx.globalAlpha = gz; ctx.fillStyle = GM; ctx.fillRect(S[0] - 2.5, S[1] - 2.5, 5, 5); ctx.globalAlpha = 1;
    K.label(ctx, 'REQUEST', S[0], S[1] - 4.5 * u, DIM, gz, fs * 0.85, 'center');
    // timeline: v14 baseline 0.8-3.4, shortcut 3.6-5.6 (rejected), v15 6.0-8.0
    var k14 = eio((p - 0.8) / 2.4), kS = eio((p - 3.6) / 0.9) * hit, kV = eio((p - 6.0) / 1.7);
    var d14 = p > 3.2, rej = p > 4.5, d15 = p > 7.7, fadeS = 1 - 0.6 * eio((p - 5.9) / 0.6);    // the rejected try stays faintly on record
    var s = Math.max(3.5, 0.85 * u), r = 3.4 * u;
    // v14 baseline: long, compliant, grey
    if (k14 > 0) { line(ctx, part(R14, k14), d15 ? DG : GM, g, 1.4);
      for (i = 1; i <= 9; i++) { var f = i / 10, q = at(R14, f); if (k14 >= f) node(ctx, q[0], q[1], s * 0.8, 1, d15 ? G1 : GL, g); } }
    K.label(ctx, 'v14 · 9 STEPS', X(59), Y(95.5), d15 ? DIM : GL, g * (d14 ? 1 : 0), fs * 0.9, 'center');
    if (k14 > 0 && k14 < 1) { var a14 = at(R14, k14); K.agent(ctx, a14[0], a14[1], r * 0.85, g, { seed: 4 }); }
    // shortcut: straight in, red at the crossing only, rejected
    if (kS > 0) { var gS = g * fadeS, sc = part(RSC, kS); line(ctx, sc, GM, gS, 1.4);
      var aS = at(RSC, kS); K.agent(ctx, aS[0], aS[1] - (rej ? 0 : 0), r * 0.85, gS, rej ? { seed: 6, hot: 1, col: OR } : { seed: 6 });
      if (rej) { var gr = gS * eoc((p - 4.5) / 0.25), sl = 6 * u;
        line(ctx, [[Z.x, Math.max(Z.y, HP[1] - sl)], [Z.x, Math.min(Z.y + Z.h, HP[1] + sl)]], OR, gr, 2.2);
        if (Math.abs(HP[1] - (Z.y + Z.h)) < 1) line(ctx, [[HP[0] - sl, HP[1]], [HP[0] + sl, HP[1]]], OR, gr, 2.2);
        cross(ctx, HP[0] - 4.5 * u, HP[1] + 4.5 * u, 1.4 * u, OR, gr);
        K.label(ctx, 'SHORTCUT · 3 STEPS', Z.x - 2.5 * u, Y(42), GL, gr, fs * 0.85, 'right');
        K.label(ctx, 'BREAKS POLICY · REJECTED', Z.x - 2.5 * u, Y(47), OR, gr, fs * 0.85, 'right'); } }
    // v15: compliant, efficient, green
    if (kV > 0) { line(ctx, part(R15, kV), GREEN, g, 1.8);
      for (i = 1; i <= 5; i++) { var f2 = i / 6, q2 = at(R15, f2); node(ctx, q2[0], q2[1], s, kV >= f2 ? 1 : 0, GREEN, g); }
      if (!d15) { var a15 = at(R15, kV); K.agent(ctx, a15[0], a15[1], r, g, { seed: 9, hot: 1, col: GREEN }); } }
    var gv = g * (d15 ? eoc((p - 7.7) / 0.5) : 0);
    K.label(ctx, 'v15 · 5 STEPS · INSIDE POLICY', X(70) - 2 * u, Y(79.5), GREEN, gv, fs * 0.9, 'right');
    // outcome: reached by v14 first (grey check), then v15 (green); v15 agent parks above it
    var oc = d15 ? GREEN : TXT, od = d15 ? 1 : d14 ? eoc((p - 3.2) / 0.3) : 0;
    outcome(ctx, O[0], O[1], 3.4 * u, gz, od, oc);
    K.label(ctx, 'OUTCOME', O[0], O[1] - 6.5 * u, d15 ? TXT : DIM, gz, fs * 0.85, 'center');
    if (d15) K.agent(ctx, O[0] - 9 * u, O[1] - 7 * u, r * 1.1, gv, { seed: 9, hot: 1, col: GREEN, glow: 0.4 * (1 - eoc((p - 7.7) / 0.8)) });
    K.label(ctx, 'SAME OUTCOME · SHORTER PATH · INSIDE LIMITS', X(50), Y(8), GREEN, g * (d15 ? eoc((p - 8.1) / 0.5) : 0), fs * 0.95, 'center');
  };

  /* ============ path-d · The race (user's idea, 2026-12-07) ============
     Two agents race to the same outcome. The new version (green, top lane) edges ahead, then pulls away in bigger
     bursts and crosses the line first. The camera then pushes in on the winner: a check, and the data that won it. */
  ALT_V2['path-d'] = function (ctx, tb, al) {
    if (al < 0.01) return; var F = frame(), u = F.u, fs = F.fs, T = 11, c = cyc(tb, al, T), p = c.p, g = c.g, W = K.A.w, H = K.A.h;
    var x0 = 10, x1 = 90, yT = 40, yB = 60, rr = 3.0;
    // progress 0..1 along the lane: the baseline is steady; the candidate creeps ahead, then surges in three bursts
    var r = cl((p - 0.7) / 5.0), pB = 0.66 * r;
    var surge = 0.06 * eio((p - 3.4) / 0.5) + 0.09 * eio((p - 4.3) / 0.45) + 0.13 * eio((p - 5.0) / 0.4);
    var pC = Math.min(1, pB * 1.08 + surge + 0.012 * Math.sin(p * 5));
    if (p > 5.4) pC = 1;
    // camera: push in on the winner after the line
    var kz = eio((p - 6.0) / 1.2), z = lerp(1, 2.6, kz), fx = lerp(50, x1, kz), fy = lerp(50, yT, kz), sx = lerp(50, 27, kz), sy = lerp(50, 50, kz);
    function SX(x) { return F.X(sx + (x - fx) * z); } function SY(y) { return F.Y(sy + (y - fy) * z); }
    var gl = g * (1 - 0.65 * kz);                                                   // the course recedes as we push in
    // lanes, distance ticks, finish line
    [yT, yB].forEach(function (y) { line(ctx, [[SX(x0), SY(y)], [SX(x1), SY(y)]], DG, gl * 0.95, 1); });
    ctx.globalAlpha = gl * 0.8; ctx.strokeStyle = DG; ctx.lineWidth = 1; ctx.beginPath();
    for (var i = 0; i <= 16; i++) { var xx = SX(lerp(x0, x1, i / 16)); [yT, yB].forEach(function (y) { ctx.moveTo(xx, SY(y) - 3); ctx.lineTo(xx, SY(y) + 3); }); } ctx.stroke(); ctx.globalAlpha = 1;
    line(ctx, [[SX(x1), SY(yT - 8)], [SX(x1), SY(yB + 8)]], GM, gl, 1.2);
    K.label(ctx, 'SAME OUTCOME', SX(x1), SY(yB + 12), DIM, gl, fs * 0.85, 'center');
    K.label(ctx, 'v15 · CANDIDATE', SX(x0), SY(yT - 6), GREEN, gl, fs * 0.85, 'left');
    K.label(ctx, 'v14 · BASELINE', SX(x0), SY(yB - 6), DIM, gl, fs * 0.85, 'left');
    // trails behind each agent
    line(ctx, [[SX(x0), SY(yT)], [SX(lerp(x0, x1, pC)), SY(yT)]], GREEN, g * 0.9, 2);
    line(ctx, [[SX(x0), SY(yB)], [SX(lerp(x0, x1, pB)), SY(yB)]], GL, gl * 0.8, 2);
    // the lead, measured while they race
    var lead = Math.round((pC - pB) * 100);
    if (p > 2.2 && p < 6.2) K.label(ctx, 'LEAD +' + Math.max(0, lead) + '%', SX(lerp(x0, x1, pC)), SY(yT + 8), GREEN, g * cl((p - 2.2) / 0.4) * (1 - cl((p - 5.8) / 0.4)), fs * 0.8, 'center');
    // the agents
    K.agent(ctx, SX(lerp(x0, x1, pB)), SY(yB), rr * u * z, gl, { seed: 21 });
    var won = eoc((p - 5.5) / 0.4);
    K.agent(ctx, SX(lerp(x0, x1, pC)), SY(yT), rr * u * z, g, { seed: 22, hot: 1, col: GREEN, glow: 0.35 * won * (1 - kz) });
    // the check, then the data that won it
    var ck = g * eoc((p - 7.0) / 0.35), ax = SX(x1), ay = SY(yT), cr = rr * u * z * 0.55;
    if (ck > 0.01) { ctx.globalAlpha = ck; ctx.strokeStyle = GREEN; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ax + rr * u * z * 1.25, ay - rr * u * z * 1.05, cr, 0, 6.283); ctx.stroke(); ctx.globalAlpha = 1;
      tick(ctx, ax + rr * u * z * 1.25, ay - rr * u * z * 1.05, cr * 1.1, GREEN, ck, 2); }
    var gp = g * eoc((p - 7.2) / 0.5);
    if (gp > 0.01) {
      var px = F.X(50), py = F.Y(33), pw = 44 * u, ph = 38 * u, hb = K.panel(ctx, px, py, pw, ph, gp, 'v15 · WINNER');
      var rows = [['OUTCOME', 'SAME', 'SAME'], ['STEPS', '9', '5'], ['COST / TASK', '$0.006', '$0.003'], ['LATENCY', '2.1s', '1.2s'], ['POLICY', 'IN LIMITS', 'IN LIMITS']];
      var lh = (ph - hb - 4 * u) / rows.length;
      K.label(ctx, 'v14', px + pw * 0.62, py + hb + lh * 0.55, DIM, gp, fs * 0.8, 'right');
      K.label(ctx, 'v15', px + pw - 2 * u, py + hb + lh * 0.55, GREEN, gp, fs * 0.8, 'right');
      rows.forEach(function (rw, i) {
        var y = py + hb + lh * (i + 1.35), a = g * eoc((p - 7.5 - i * 0.22) / 0.35);
        K.label(ctx, rw[0], px + 2 * u, y, DIM, a, fs * 0.85, 'left');
        K.label(ctx, rw[1], px + pw * 0.62, y, GL, a, fs * 0.9, 'right');
        K.label(ctx, rw[2], px + pw - 2 * u, y, GREEN, a, fs * 0.95, 'right');
      });
    }
    K.label(ctx, 'SAME OUTCOME · FEWER STEPS · LOWER COST', F.X(50), F.Y(86), GREEN, g * eoc((p - 8.6) / 0.5), fs * 0.95, 'center');
  };
})();

/* spiral designs: ALT_V3['spiral-a'|'spiral-b'|'spiral-c'] */
/* Beat 4 "Always improving", concept UPWARD SPIRAL (2026-12-07): a change goes live, is evaluated on new work, the result
   shapes the next experiment, and each turn steps the agent up a version.
   spiral-a Rising helix: a tilted helix scrolls down while the agent orbits it; climbed coils are green, versions tick on a rail.
   spiral-b Widening spiral: top-down spiral that keeps opening outward; each wider loop carries more green agents, counter climbs.
   spiral-c Stepped levels: square loops stacked as a staircase; each closed loop turns green and the agent climbs a riser. */
(function () {
  var K = window.ALTKIT;
  var G3 = '#3A3D3A', G5 = '#535855', G6 = '#6E6B66';
  function ln(ctx, pts, col, a, w) { if (a < 0.01) return; ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 1; ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); ctx.globalAlpha = 1; }
  function sq(ctx, x, y, s, col, a, fill) { if (a < 0.01) return; ctx.globalAlpha = a; if (fill) { ctx.fillStyle = col; ctx.fillRect(x - s / 2, y - s / 2, s, s); }
    else { ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.strokeRect(x - s / 2 + 0.5, y - s / 2 + 0.5, s - 1, s - 1); } ctx.globalAlpha = 1; }
  function tick(ctx, x, y, r, a) { if (a < 0.01) return; ctx.globalAlpha = a; ctx.strokeStyle = K.GREEN; ctx.lineWidth = 1.8; ctx.lineCap = 'square';
    ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x - r * 0.12, y + r * 0.4); ctx.lineTo(x + r * 0.55, y - r * 0.4); ctx.stroke(); ctx.lineCap = 'butt'; ctx.globalAlpha = 1; }
  function fsz(m, k) { return Math.max(7.5, m * 0.0172 * (k || 1)); }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }

  /* ---------- spiral-a · Rising helix ---------- */
  ALT_V3['spiral-a'] = function (ctx, tt, al) {
    if (al < 0.01) return;
    var W = K.A.w, H = K.A.h, m = Math.min(W, H), fs = fsz(m), g = al * K.eoc(tt / 0.9);
    var T = 4.4, cx = W / 2 + 0.04 * m, R = 0.27 * m, ry = 0.085 * m, pitch = 0.2 * m, th0 = 0, baseY = H / 2 + 0.03 * m;
    var n = Math.floor(tt / T), p3 = (tt / T - n) * 3, k = Math.min(2, Math.floor(p3)), f = (k + K.eio((p3 - k - 0.55) / 0.45)) / 3, L = n + f, c = tt / T;
    function pt(s) { var th = th0 + 2 * Math.PI * s; return [cx + R * Math.sin(th), baseY - (s - c) * pitch + ry * Math.cos(th), Math.cos(th)]; }
    function la(s) { var d = s - c; return K.cl(1 - (d - 1.25) / 0.5) * K.cl(1 - (-d - 1.7) / 0.5); }
    // the helix: back half, then front; climbed coils green, coils ahead grey
    function coil(front) {
      var s0 = Math.floor((c - 2.4) * 120) / 120;
      for (var s = s0; s < c + 1.9; s += 1 / 120) {
        var a = pt(s), b = pt(s + 1 / 120); if ((a[2] + b[2] > 0) !== front) continue;
        var up = s + 1 / 240 < L, A0 = la(s) * g; if (A0 < 0.01) continue;
        ln(ctx, [a, b], up ? K.GREEN : (front ? G6 : G3), A0 * (up ? (front ? 0.75 : 0.3) : 0.95), front ? 1.5 : 1);
      }
    }
    // version rail on the left: a dimension line with a tick per level
    var rx = cx - R - 0.1 * m, rTop = baseY - 1.35 * pitch, rBot = baseY + 1.75 * pitch;
    ln(ctx, [[rx, rTop], [rx, rBot]], G5, g * 0.8, 1);
    for (var j = n - 3; j <= n + 3; j++) {
      var y = baseY - (j - c) * pitch; if (y < rTop - 1 || y > rBot + 1) continue;
      var A1 = g * K.cl((y - rTop) / 30) * K.cl((rBot - y) / 30), done = j < n, cur = j === n;
      ln(ctx, [[rx - 5, y], [rx + 5, y]], done ? K.GREEN : cur ? K.TXT : G6, A1, 1.2);
      K.label(ctx, 'v' + (15 + j), rx - 9, y, done ? K.GREEN : cur ? '#EDEDEA' : K.DIM, A1, fs, 'right');
    }
    // the agent's height on the rail: a pointer that climbs from one version tick to the next each turn
    var py = baseY - (L - c) * pitch;
    ln(ctx, [[rx, baseY - (n - c) * pitch], [rx, py]], K.TXT, g * 0.9, 1.6);
    ctx.globalAlpha = g; ctx.fillStyle = '#EDEDEA'; ctx.beginPath(); ctx.moveTo(rx + 3, py); ctx.lineTo(rx + 10, py - 4); ctx.lineTo(rx + 10, py + 4); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    coil(false);
    var ap = pt(L), r = 0.052 * m, hot = k === 0 ? 1 - K.eio(p3 / 0.25) : k === 1 ? K.eio((p3 - 1.38) / 0.12) : 1;
    if (tt < T * 0.1) hot = 0;
    var tag = 'AGENT v' + (15 + n + (k === 2 && f > 0.98 ? 0 : 0));
    function drawAgent() {
      K.agent(ctx, ap[0], ap[1] - r * 0.55, r, g, { seed: 41, hot: hot, col: K.GREEN });
      K.label(ctx, tag, ap[0], ap[1] + r * 0.75, hot > 0.5 ? K.GREEN : '#EDEDEA', g, fs);
    }
    if (ap[2] <= 0) drawAgent();
    coil(true);
    if (ap[2] > 0) drawAgent();
    // stations on the coils near the agent: LIVE (front), EVALUATED ON NEW WORK (right), NEXT EXPERIMENT (back)
    var NAMES = [['LIVE'], ['EVALUATED', 'ON NEW WORK'], ['NEXT', 'EXPERIMENT']];
    for (var jj = n - 1; jj <= n + 2; jj++) for (var kk = 0; kk < 3; kk++) {
      var s = jj + kk / 3; if (s < L - 0.2 || s > L + 0.72) continue;
      var aw = K.cl((s - (L - 0.2)) / 0.1) * K.cl((L + 0.72 - s) / 0.12) * la(s) * g, q = pt(s), act = Math.abs(s - L) < 0.02;
      sq(ctx, q[0], q[1], 6, act ? '#EDEDEA' : G6, aw, true);
      var col = act ? '#EDEDEA' : K.DIM, nm = NAMES[kk];
      if (kk === 0) K.label(ctx, nm[0], q[0], q[1] + r * 1.55, col, aw, fs);
      else if (kk === 1) { K.label(ctx, nm[0], q[0] + r + 12, q[1] - fs * 0.65, col, aw, fs, 'left'); K.label(ctx, nm[1], q[0] + r + 12, q[1] + fs * 0.75, col, aw, fs, 'left'); }
      else { K.label(ctx, nm[0] + ' ' + nm[1], q[0], q[1] - r * 2.05, col, aw, fs); }
    }
    // at EVALUATED: new work items slide into the agent, then a green tick
    if (k === 1 && tt > 0.2) {
      var e = p3 - 1, ga = g * K.eoc(e / 0.1) * (1 - K.eio((e - 0.5) / 0.1));
      for (var w = 0; w < 4; w++) { var ph = K.cl((e - 0.02 - w * 0.05) / 0.2), x = K.lerp(ap[0] + 0.13 * m, ap[0] + r * 0.6, K.eio(ph));
        sq(ctx, x, ap[1] + r * 0.75 + fs * 1.7, 5, ph >= 1 ? K.GREEN : K.TXT, ga * (ph > 0 ? 1 : 0) * (ph >= 1 ? 0 : 0.9), true); }
      tick(ctx, ap[0] + r * 1.15, ap[1] - r * 1.25, 8, g * K.eoc((e - 0.3) / 0.08) * (1 - K.eio((e - 0.6) / 0.1)));
    }
  };

  /* ---------- spiral-b · Widening spiral ---------- */
  ALT_V3['spiral-b'] = function (ctx, tt, al) {
    if (al < 0.01) return;
    var W = K.A.w, H = K.A.h, m = Math.min(W, H), fs = fsz(m), CY = 12.4, p = ((tt % CY) + CY) % CY;
    var g = al * K.eoc(p / 0.8) * (1 - K.eio((p - CY + 0.7) / 0.6));
    var T = 4, Gr = 1.7, b = Math.log(Gr) / (2 * Math.PI), cx = W / 2, cy = H / 2 + 0.03 * m, R0 = 0.33 * m;
    var thH = -Math.PI / 2 + 2 * Math.PI * p / T, sq1 = Math.sqrt(1 + b * b);
    function rs(th) { return R0 * Math.exp(b * (th - thH)); }
    function P(th) { var r = rs(th); return [cx + Math.cos(th) * r, cy + Math.sin(th) * r]; }
    // station spokes, fixed on screen: LIVE (top), EVALUATED ON NEW WORK (lower right), NEXT EXPERIMENT (lower left)
    var ST = [[-Math.PI / 2, ['LIVE']], [Math.PI / 6, ['EVALUATED', 'ON NEW WORK']], [5 * Math.PI / 6, ['NEXT', 'EXPERIMENT']]];
    var hd = ((thH % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    ST.forEach(function (st, i) {
      var a = st[0], da = ((hd - ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), act = da < 0.75 ? 1 - da / 0.75 : 0;
      var r0 = R0 * 1.06, r1 = R0 * 1.2, c0 = Math.cos(a), s0 = Math.sin(a);
      ln(ctx, [[cx + c0 * r0, cy + s0 * r0], [cx + c0 * r1, cy + s0 * r1]], act > 0.05 ? K.TXT : G3, g * (0.8 + 0.2 * act), 1);
      var lx = cx + c0 * (r1 + 14), ly = cy + s0 * (r1 + 14), col = act > 0.05 ? '#EDEDEA' : K.DIM, A2 = g;
      if (i === 0) K.label(ctx, st[1][0], lx, ly - 2, col, A2, fs);
      else { var al2 = i === 1 ? 'left' : 'right', ox = i === 1 ? -18 : 18; K.label(ctx, st[1][0], lx + ox, ly + 4, col, A2, fs, al2); K.label(ctx, st[1][1], lx + ox, ly + 4 + fs * 1.4, col, A2, fs, al2); }
    });
    // the spiral line: travelled part (inside the head) and a short grey stretch ahead
    var pts = []; for (var th = thH - 7 * Math.PI; th <= thH; th += 0.04) if (rs(th) > R0 * 0.17) pts.push(P(th)); pts.push(P(thH));
    ln(ctx, pts, G5, g * 0.9, 1.2);
    var ahead = []; for (var th2 = thH; th2 <= thH + 1.4; th2 += 0.04) ahead.push(P(th2)); ln(ctx, ahead, G3, g * 0.9, 1.2);
    // agents at a constant spacing along the spiral (in the spiral's own units): every loop out holds more of them
    var ds = 0.08 * m * Math.exp(-b * (thH + Math.PI / 2));   // screen spacing now
    var sHead = R0 * sq1 / b, N = Math.floor(sHead / ds), nA = Math.floor((sHead * Math.exp(b * 1.4)) / ds), sz = ds * 0.3;
    for (var i = 1; i <= nA; i++) {
      var sI = i * ds, thI = thH + Math.log(sI / sHead) / b, r = rs(thI); if (r < R0 * 0.2) continue;
      var x = cx + Math.cos(thI) * r, y = cy + Math.sin(thI) * r, done = i <= N, ga = g * K.cl((r - R0 * 0.2) / (R0 * 0.08));
      if (!done) ga *= K.cl(1 - (thI - thH) / 1.4) * 0.9;
      if (sz > 6.5) K.agent(ctx, x, y, sz, ga, { seed: 200 + i, hot: done ? 1 : 0, col: K.GREEN });
      else sq(ctx, x, y, Math.max(2, sz * 0.7), done ? K.GREEN : G6, ga * (done ? 0.85 : 0.7), true);
    }
    // the head: the change travelling outward, version ticking each loop at LIVE
    var hp = P(thH), lp = Math.floor(p / T), sinceLive = p - lp * T, hr = 0.05 * m, hhot = sinceLive > T * 0.42 ? 1 : K.eio((sinceLive - T * 0.33) / (T * 0.08));
    if (p < T * 0.33) hhot = 0;
    K.agent(ctx, hp[0], hp[1], hr, g, { seed: 9, hot: hhot, col: K.GREEN });
    K.label(ctx, 'v' + (15 + lp), hp[0], hp[1] - hr - 9, hhot > 0.5 ? K.GREEN : '#EDEDEA', g, fs * 1.15);
    // counter, top left
    var nImp = Math.round(N * 105 / 10) * 10;
    K.label(ctx, 'AGENTS IMPROVED', W * 0.04, H * 0.06, K.DIM, g, fs, 'left');
    K.label(ctx, fmt(nImp), W * 0.04, H * 0.06 + fs * 2, nImp >= 10000 ? K.GREEN : '#EDEDEA', g, fs * 1.6, 'left');
  };

  /* ---------- spiral-c · Stepped levels ---------- */
  ALT_V3['spiral-c'] = function (ctx, tt, al) {
    if (al < 0.01) return;
    var W = K.A.w, H = K.A.h, m = Math.min(W, H), fs = fsz(m), g = al * K.eoc(tt / 0.9);
    var T = 4.5, a = 0.12 * m, bh = a * 0.577, sx = 0.14 * m, sy = 0.165 * m;
    var n = Math.floor(tt / T), q = tt - n * T, cam = n + K.eio((q - 3.85) / 0.65);
    function C(j) { var d = j - cam; return [W / 2 - 0.07 * m + d * sx, H / 2 + 0.04 * m - d * sy]; }
    function cor(j) { var c = C(j); return { r: [c[0] + a, c[1]], t: [c[0], c[1] - bh], l: [c[0] - a, c[1]], b: [c[0], c[1] + bh] }; }
    function la(j) { var d = j - cam; return K.cl(1 - (d - 1.7) / 0.6) * K.cl(1 - (-d - 2.4) / 0.6); }
    // agent timeline on level n: r (LIVE) -> t (EVALUATED) -> l (NEXT) -> b -> r (loop closes) -> riser to level n+1
    var KF = [[0, 'r'], [0.6, 'r'], [1.2, 't'], [2.1, 't'], [2.6, 'l'], [3.1, 'l'], [3.5, 'b'], [3.85, 'r'], [4.5, 'R']];
    var cn = cor(n), cn1 = cor(n + 1), PT = { r: cn.r, t: cn.t, l: cn.l, b: cn.b, R: cn1.r }, ap = cn.r, seg = 0, sf = 0;
    for (var i = 0; i < KF.length - 1; i++) if (q >= KF[i][0] && q < KF[i + 1][0]) { seg = i; sf = K.eio((q - KF[i][0]) / (KF[i + 1][0] - KF[i][0])); var A0 = PT[KF[i][1]], B0 = PT[KF[i + 1][1]]; ap = [K.lerp(A0[0], B0[0], sf), K.lerp(A0[1], B0[1], sf)]; }
    var closed = q >= 3.85;
    // levels and risers
    for (var j = n - 4; j <= n + 3; j++) {
      var A1 = la(j) * g; if (A1 < 0.01) continue; var c = cor(j), done = j < n || (j === n && closed), fut = j > n;
      var loop = [c.r, c.t, c.l, c.b, c.r];
      ln(ctx, loop, done ? K.GREEN : fut ? G3 : G5, A1 * (done ? (j === n ? K.eio((q - 3.85) / 0.25) * 0.85 : 0.6) : 0.95), done ? 1.4 : 1.2);
      if (j === n && !closed) {   // the part of the loop already travelled, traced in light grey
        var trace = [c.r], order = ['t', 'l', 'b', 'r'], tms = [1.2, 2.6, 3.5, 3.85];
        for (var o = 0; o < 4; o++) { if (q >= tms[o]) trace.push(c[order[o]]); else { trace.push(ap); break; } }
        if (q > 0.6) ln(ctx, trace, K.TXT, A1 * 0.9, 1.4);
      }
      if (j === n && closed) ln(ctx, loop, G5, A1 * (1 - K.eio((q - 3.85) / 0.25)), 1.2);
      var cu = cor(j + 1), rA = la(j + 1) * g, rdone = j < n, rcur = j === n && q > 3.85;
      ln(ctx, [c.r, cu.r], rdone ? K.GREEN : G3, Math.min(A1, rA) * (rdone ? 0.45 : 0.9), 1);
      if (rcur) ln(ctx, [c.r, ap], K.TXT, A1 * 0.9, 1.4);
      if (j !== n) K.label(ctx, 'v' + (15 + j), c.r[0] + 12, c.r[1] + 9, done ? K.GREEN : K.DIM, A1 * (done ? 0.9 : 1), fs, 'left');
    }
    // stations on the current level
    var A2 = la(n) * g * (n > 0 ? K.eoc(q / 0.35) : 1) * (1 - K.eio((q - 4.05) / 0.3)), act = function (lo, hi) { return q >= lo && q < hi; }, cc = cor(n);
    var hot = q < 0.3 && n > 0 ? 1 - K.eio(q / 0.3) : q < 1.7 ? 0 : K.eio((q - 1.7) / 0.25);
    if (n === 0 && q < 1.7) hot = 0;
    K.label(ctx, 'v' + (15 + n) + ' · LIVE', cc.r[0] + 14, cc.r[1] + 9, act(0, 1.2) ? '#EDEDEA' : (closed ? K.GREEN : K.DIM), A2, fs, 'left');
    K.label(ctx, 'EVALUATED ON NEW WORK', cc.t[0] - 0.05 * m - 14, cc.t[1] - 14, act(0.9, 2.4) ? '#EDEDEA' : K.DIM, A2, fs, 'right');
    K.label(ctx, 'NEXT EXPERIMENT', cc.l[0] - 12, cc.l[1], act(2.3, 3.3) ? '#EDEDEA' : K.DIM, A2, fs, 'right');
    [cc.r, cc.t, cc.l].forEach(function (p, i) { var on = [act(0, 1.2), act(0.9, 2.4), act(2.3, 3.3)][i]; sq(ctx, p[0], p[1], 6, on ? '#EDEDEA' : G6, A2, true); });
    // evaluated on new work: a row of work items fills in as results come back
    var ew = K.cl((q - 1.0) / 0.2) * (1 - K.eio((q - 2.6) / 0.3));
    for (var w = 0; w < 6; w++) { var on2 = q > 1.25 + w * 0.12, x = cc.t[0] - 0.05 * m - 14 - (5 - w) * 9 - 3, y = cc.t[1] - 14 - fs * 1.5;
      sq(ctx, x, y, 6, on2 ? K.GREEN : G5, A2 * ew, on2); }
    var r = 0.05 * m;
    K.agent(ctx, ap[0], ap[1] - r * 0.7, r, g, { seed: 23, hot: hot, col: K.GREEN });
    tick(ctx, ap[0] + r * 1.2, ap[1] - r * 1.6, 8, g * K.eoc((q - 1.95) / 0.12) * (1 - K.eio((q - 2.4) / 0.15)));
  };
})();

/* loop designs: ALT_V3['loop-scale'|'loop-green'] */
/* Beat 4 "Always improving" (2026-12-07, user): start on the same loop as beat 3 (healthy → drift in red → guardrails in grey
   → improvements in green), then the camera pulls back until that loop is one of many: the whole agent estate, every agent
   in its own loop, each at its own point in the cycle. Same framing as beat 3 at the start, so the crossfade is continuous. */
(function () {
  var K = window.ALTKIT, GREEN = K.GREEN, GL = K.GL, TXT = K.TXT, DIM = K.DIM, OR = K.OR, eio = K.eio, eoc = K.eoc, cl = K.cl, lerp = K.lerp;
  var DG = '#3A3D3A', G1 = '#535855';
  function hsh(a, b) { var h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  var LP = 8.4;
  function st(c) {                                  // same timings as beat 3's loop
    var u = ((c % LP) + LP) % LP, h = 1, drift = 0, help = 0, wire = 0, guard = 0, rec = 0;
    if (u > 2.4 && u < 3.9) { h = 1 - eio((u - 2.4) / 1.2); drift = u > 2.7 ? 1 : 0; }
    else if (u >= 3.9 && u < 6.2) h = 0;
    else if (u >= 6.2 && u < 6.7) h = eoc((u - 6.2) / 0.4);
    if (u >= 3.9 && u < 7.2) help = u < 4.3 ? eoc((u - 3.9) / 0.4) : u < 6.7 ? 1 : 1 - eio((u - 6.7) / 0.5);
    if (u >= 4.2 && u < 6.7) wire = eoc((u - 4.2) / 0.35);
    if (u >= 4.2 && u < 5.3) guard = 1; if (u >= 5.3 && u < 6.7) rec = 1;
    return { u: u, h: h, drift: drift, help: help, wire: wire, guard: guard, rec: rec };
  }
  function agentS(ctx, x, y, r, a, S, seed) {        // green healthy, red while drifting, solid grey while being fixed
    if (S.h < 0.98) K.agent(ctx, x, y, r, a * (1 - S.h), S.drift ? { seed: seed, hot: 1, col: OR } : { seed: seed });
    if (S.h > 0.02) K.agent(ctx, x, y, r, a * S.h, { seed: seed, hot: 1, col: GREEN });
  }
  ALT_V3['loop-scale'] = function (ctx, tt, al) {
    if (al < 0.01) return; var W = K.A.w, H = K.A.h, m = Math.min(W, H), edge = 0.07 * m;
    var k = eio((tt - 2.6) / 7.0), z = Math.exp(lerp(0, Math.log(0.13), k));          // hold on one loop, then pull back
    var ox = lerp(W / 2 - 0.12 * m, W / 2, k), oy = lerp(H / 2 + 0.02 * m, H / 2, k), U = m * z, SPX = 0.62 * U, SPY = 0.56 * U;
    var nx = Math.ceil(W / SPX / 2) + 1, ny = Math.ceil(H / SPY / 2) + 1, count = 0, zoomed = 1 - cl((k - 0.05) / 0.25);
    for (var gy = -ny; gy <= ny; gy++) for (var gx = -nx; gx <= nx; gx++) {
      var x = ox + (gx + (gy & 1 ? 0.5 : 0)) * SPX, y = oy + gy * SPY, RR = 0.21 * U, r = 0.105 * U;
      if (x < -RR || x > W + RR || y < -RR || y > H + RR) continue;
      var fe = cl(Math.min(x, W - x, y, H - y) / edge), center = gx === 0 && gy === 0;
      if (fe <= 0 && !center) continue; count++;
      var a = al * (center ? 1 : fe * cl((k - 0.02) / 0.12)), S = st(tt + (center ? 0 : hsh(gx + 50, gy + 50) * LP));
      // ring + ticks (ticks only up close) + tracker
      ctx.globalAlpha = a * 0.9; ctx.strokeStyle = G1; ctx.lineWidth = Math.max(0.6, Math.min(1.2, U * 0.004)); ctx.beginPath(); ctx.arc(x, y, RR, 0, 6.283); ctx.stroke();
      if (RR > 60) { ctx.strokeStyle = DG; ctx.lineWidth = 1; ctx.beginPath(); for (var q = 0; q < 48; q++) { var aq = q / 48 * 6.283, l = q % 4 ? 5 : 10; ctx.moveTo(x + Math.cos(aq) * (RR + 4), y + Math.sin(aq) * (RR + 4)); ctx.lineTo(x + Math.cos(aq) * (RR + 4 + l), y + Math.sin(aq) * (RR + 4 + l)); } ctx.stroke(); }
      if (RR > 5) { var ma = -Math.PI / 2 + ((tt + hsh(gx, gy) * 9) * 0.9) % 6.283; ctx.globalAlpha = a * 0.9; ctx.strokeStyle = S.h > 0.5 ? GREEN : GL; ctx.lineWidth = Math.max(1, U * 0.007); ctx.beginPath(); ctx.arc(x, y, RR, ma - 0.5, ma); ctx.stroke(); }
      ctx.globalAlpha = 1;
      // the small agents: grey wires = guardrails, green = improvements
      if (S.help > 0.01) for (var j = 0; j < 3; j++) {
        var ha = -Math.PI / 2 + (j - 1) * 0.75, hx = x + Math.cos(ha) * RR, hy = y + Math.sin(ha) * RR;
        if (S.wire > 0 && RR > 8) K.track(ctx, [[hx - Math.cos(ha) * 0.035 * U * 1.3, hy - Math.sin(ha) * 0.035 * U * 1.3], [x + Math.cos(ha) * r * 1.25, y + Math.sin(ha) * r * 1.25]], S.wire, a * S.help, S.rec ? GREEN : GL);
        K.agent(ctx, hx, hy, Math.max(1, 0.035 * U), a * S.help, { seed: 40 + j + gx * 3 + gy, hot: S.rec ? 1 : 0, col: GREEN });
      }
      agentS(ctx, x, y, Math.max(1.2, r), a, S, gx * 13 + gy * 7 + 12);
      // up close, the centre loop still says what it is doing
      if (center && zoomed > 0.01) {
        var fs = Math.max(8, m * 0.019), ly = y + RR + 0.075 * m;
        if (S.drift) K.label(ctx, 'DRIFT DETECTED', x, ly, OR, al * zoomed * (Math.sin(K.A.t * 9) > -0.2 ? 1 : 0.35), fs * 1.15, 'center');
        else if (S.guard) K.label(ctx, 'APPLYING GUARDRAILS', x, ly, TXT, al * zoomed, fs * 1.15, 'center');
        else if (S.rec) K.label(ctx, 'APPLYING IMPROVEMENTS', x, ly, GREEN, al * zoomed, fs * 1.15, 'center');
        else K.label(ctx, 'HEALTHY', x, ly, DIM, al * zoomed, fs, 'center');
      }
    }
    var gl = al * eoc((tt - 6.5) / 0.8), fs2 = Math.max(8, m * 0.019);
    if (gl > 0.01) { var bw = 0.66 * m, bh = 0.07 * m, bx = W / 2 - bw / 2, by = H - bh - 0.035 * m, hb = K.panel(ctx, bx, by, bw, bh, gl, 'ANDROMEDA · AGENT ESTATE');
      K.label(ctx, 'EVERY AGENT IN ITS OWN LOOP · ' + count + ' IN VIEW', W / 2, by + hb + (bh - hb) / 2, TXT, gl, fs2 * 0.9, 'center'); }
  };

  /* (2026-12-07, user) loop-green: no small models, no red. Each agent sits in its loop, grey, and turns green once it is
     improved, then stays green. Starts on one loop, pulls back to the estate, and slowly but surely every agent goes green. */
  ALT_V3['loop-green'] = function (ctx, tt, al) {
    if (al < 0.01) return; var W = K.A.w, H = K.A.h, m = Math.min(W, H), edge = 0.07 * m;
    var k = eio((tt - 2.6) / 7.0), z = Math.exp(lerp(0, Math.log(0.13), k));
    var ox = lerp(W / 2 - 0.12 * m, W / 2, k), oy = lerp(H / 2 + 0.02 * m, H / 2, k), U = m * z, SPX = 0.62 * U, SPY = 0.56 * U;
    var nx = Math.ceil(W / SPX / 2) + 1, ny = Math.ceil(H / SPY / 2) + 1, count = 0, green = 0, zoomed = 1 - cl((k - 0.05) / 0.25);
    for (var gy = -ny; gy <= ny; gy++) for (var gx = -nx; gx <= nx; gx++) {
      var x = ox + (gx + (gy & 1 ? 0.5 : 0)) * SPX, y = oy + gy * SPY, RR = 0.21 * U, r = 0.105 * U;
      if (x < -RR || x > W + RR || y < -RR || y > H + RR) continue;
      var fe = cl(Math.min(x, W - x, y, H - y) / edge), center = gx === 0 && gy === 0;
      if (fe <= 0 && !center) continue; count++;
      var a = al * (center ? 1 : fe * cl((k - 0.02) / 0.12));
      // when this agent is improved: the centre one first, then the rest spread out over ~10s, each at its own moment
      var d = Math.hypot(gx, gy), tg = center ? 1.6 : 3.4 + d * 0.9 + hsh(gx + 70, gy + 30) * 5.5, h = eoc((tt - tg) / 0.6);
      if (h > 0.5) green++;
      ctx.globalAlpha = a * 0.9; ctx.strokeStyle = G1; ctx.lineWidth = Math.max(0.6, Math.min(1.2, U * 0.004)); ctx.beginPath(); ctx.arc(x, y, RR, 0, 6.283); ctx.stroke();
      if (RR > 60) { ctx.strokeStyle = DG; ctx.lineWidth = 1; ctx.beginPath(); for (var q = 0; q < 48; q++) { var aq = q / 48 * 6.283, l = q % 4 ? 5 : 10; ctx.moveTo(x + Math.cos(aq) * (RR + 4), y + Math.sin(aq) * (RR + 4)); ctx.lineTo(x + Math.cos(aq) * (RR + 4 + l), y + Math.sin(aq) * (RR + 4 + l)); } ctx.stroke(); }
      if (RR > 5) { var ma = -Math.PI / 2 + ((tt + hsh(gx, gy) * 9) * 0.9) % 6.283; ctx.globalAlpha = a * 0.9; ctx.strokeStyle = h > 0.5 ? GREEN : GL; ctx.lineWidth = Math.max(1, U * 0.007); ctx.beginPath(); ctx.arc(x, y, RR, ma - 0.5, ma); ctx.stroke(); }
      ctx.globalAlpha = 1;
      var seed = gx * 13 + gy * 7 + 12, rr = Math.max(1.2, r);
      if (h < 0.98) K.agent(ctx, x, y, rr, a * (1 - h), { seed: seed });
      if (h > 0.02) K.agent(ctx, x, y, rr, a * h, { seed: seed, hot: 1, col: GREEN, glow: 0.5 * (1 - cl((tt - tg - 0.6) / 0.6)) * h });
      if (center && zoomed > 0.01) {
        var fs = Math.max(8, m * 0.019), ly = y + RR + 0.075 * m;
        K.label(ctx, h > 0.5 ? 'IMPROVED · v16' : 'EVALUATING ON NEW WORK', x, ly, h > 0.5 ? GREEN : DIM, al * zoomed, fs * (h > 0.5 ? 1.1 : 1), 'center');
      }
    }
    var gl = al * eoc((tt - 6.0) / 0.8), fs2 = Math.max(8, m * 0.019);
    if (gl > 0.01) { var bw = 0.6 * m, bh = 0.07 * m, bx = W / 2 - bw / 2, by = H - bh - 0.035 * m, hb = K.panel(ctx, bx, by, bw, bh, gl, 'ANDROMEDA · AGENT ESTATE');
      K.label(ctx, green + ' OF ' + count + ' IMPROVED', W / 2, by + hb + (bh - hb) / 2, green === count ? GREEN : TXT, gl, fs2 * 0.95, 'center'); }
  };
})();

/* Andromeda product page, staging controller (2026-12-07).
   Drives the product page v2 animation from the Webflow page's own scrollytelling (Helix layout):
     #pin .sec (4 steps: intro, 01, 02, 03) on desktop; .gwrap #sth/#st0/#st1/#st2 on mobile.
   Beats: 0 = fleet hero ("Locked" camera), 1 = Replay ledger, 2 = eval + loop, 3 = estate.
   Engines (bundled before this file): window.ANDRO_HERO (fleet), window.ANDRO_BEATS (beats 01-03).
   API: window.ANDRO_PAGE.step(n) - the page footer calls it with the current desktop step. */
(function () {
  var LOCKED = { c0: 0, c1: 0, e0: 45, e1: 45, a0: -45, a1: -45, d0: 90, d1: 90, td0: 40, td1: 40, th0: 0, th1: 0, tx0: 0, tx1: 0,
    lp0: 0, lp1: 0, ly0: 0, ly1: 0, r0: 0, r1: 0, f0: 0.9, f1: 0.9, moveStart: 0.4, moveLen: 1, dim: 1 };
  window.HERO_TUNE = LOCKED;

  var css = document.createElement('style');
  css.textContent =
    '.andro-box{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:48px 0 48px 48px;box-sizing:border-box}' +
    '.gwrap .andro-box{padding:12px}' +
    '.andro-sq{position:relative;width:100%;height:100%;max-width:100%}' +
    '.andro-layer{position:absolute;inset:0;transition:opacity .7s ease}' +
    '.andro-layer canvas{display:block}' +
    '.andro-layer.is-hero{-webkit-mask-image:linear-gradient(to right,transparent 0,#000 7%,#000 93%,transparent 100%),linear-gradient(to bottom,transparent 0,#000 7%,#000 93%,transparent 100%);-webkit-mask-composite:source-in;' +
    'mask-image:linear-gradient(to right,transparent 0,#000 7%,#000 93%,transparent 100%),linear-gradient(to bottom,transparent 0,#000 7%,#000 93%,transparent 100%);mask-composite:intersect}' +
    '.gwrap{position:relative}';
  document.head.appendChild(css);

  var box = document.createElement('div'); box.className = 'andro-box'; box.setAttribute('aria-hidden', 'true');
  var sq = document.createElement('div'); sq.className = 'andro-sq'; box.appendChild(sq);
  var la = document.createElement('div'); la.className = 'andro-layer is-hero';
  var lb = document.createElement('div'); lb.className = 'andro-layer'; lb.style.opacity = '0';
  sq.appendChild(la); sq.appendChild(lb);

  var cur = -1, mounted = false, host = null, slots = ['sth', 'st0', 'st1', 'st2'];
  // (2026-12-08) phone slots, as in the prototype: the graphic runs full width and each slot crops the empty
  // band above/below its beat. [top, bottom] shares of the square for hero, 01 ledger, 02 route map, 03 helix.
  var CROP = [[0, 0.15], [0.35, 0], [0, 0.04], [0.067, 0]];
  function fullH(i, w) { return i === 0 ? Math.min(w * 0.95, 420) : Math.min(w, 440); }
  function sizeSlots() {                            // every slot gets its height up front, so nothing jumps while scrolling
    slots.forEach(function (id, i) { var g = document.getElementById(id); if (!g) return; var f = fullH(i, g.clientWidth), c = CROP[i];
      g.style.height = Math.round(f * (1 - c[0] - c[1])) + 'px'; g.style.overflow = 'hidden'; g.style.aspectRatio = 'auto'; });
  }
  function cropBox() {                              // place the square inside the current slot: full width, shifted up by its top crop
    var i = host ? slots.indexOf(host.id) : -1;
    if (i < 0) { box.style.top = box.style.height = box.style.bottom = box.style.padding = ''; return; }
    var f = fullH(i, host.clientWidth); box.style.padding = '0'; box.style.bottom = 'auto'; box.style.top = Math.round(-f * CROP[i][0]) + 'px'; box.style.height = Math.round(f) + 'px';
  }
  function fit() {                                   // keep the graphic square, as large as its box allows
    if (!host) return; var r = box.getBoundingClientRect(), cs = getComputedStyle(box);
    var w = r.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), h = r.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    var s = Math.max(10, Math.min(w, h)); sq.style.width = s + 'px'; sq.style.height = s + 'px'; sq.style.flex = 'none';
  }
  function place(el) {                              // move the graphic into a slot (desktop stage or a mobile .gwrap)
    if (!el || host === el) return;
    [].forEach.call(el.querySelectorAll('.anim-ph'), function (p) { p.style.display = 'none'; });
    el.appendChild(box); host = el; cropBox(); fit();
    if (!mounted) { mounted = true; window.ANDRO_HERO.mount(la, 'rails-up'); window.ANDRO_BEATS.mount(lb); }
    window.dispatchEvent(new Event('resize'));       // engines re-measure on resize
  }
  function setBeat(n, replay) {
    if (n === cur && !replay) return; var prev = cur; cur = n;
    la.style.opacity = n === 0 ? '1' : '0'; lb.style.opacity = n >= 1 ? '1' : '0';
    window.ANDRO_BEATS.setBeat(n >= 1 ? n : 0);
    if (n === 0 && (replay || prev > 0 || prev < 0)) window.HERO_RESTART = 1;
  }
  function desktop() { var p = document.getElementById('pinner'); return !!(p && p.offsetParent !== null && p.getBoundingClientRect().height > 0); }
  function mobileTick() {                           // mobile: the graphic follows whichever slot is most in view
    var vh = innerHeight, best = -1, bestV = 0;
    slots.forEach(function (id, i) { var g = document.getElementById(id); if (!g) return; var r = g.getBoundingClientRect();
      var v = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) / Math.max(1, r.height); if (v > bestV) { bestV = v; best = i; } });
    if (best < 0 || bestV < 0.35) return;
    var g = document.getElementById(slots[best]);
    // (2026-12-08) a new slot starts on its own beat at once: no layer fade and no engine crossfade,
    // so the tail of the previous beat never shows in the next slot
    if (host !== g) { place(g); la.style.transition = lb.style.transition = 'none'; setBeat(best, true); if (best > 0 && window.ANDRO_BEATS.snap) window.ANDRO_BEATS.snap(); }
    else setBeat(best);
  }
  var mode = '', lastFit = '';
  function tick() {
    var d = desktop(), r = box.getBoundingClientRect(), key = Math.round(r.width) + 'x' + Math.round(r.height);
    if (host && key !== lastFit) { lastFit = key; fit(); window.dispatchEvent(new Event('resize')); }   // the layout settles after load (js-anim)
    if (d) { if (mode !== 'd') { mode = 'd'; la.style.transition = lb.style.transition = ''; var sw = document.querySelector('#stagewrap .stagewrap') || document.getElementById('stagewrap'); place(sw); setBeat(Math.max(0, cur), true); } }
    else { if (mode !== 'm') { mode = 'm'; sizeSlots(); } mobileTick(); }
  }
  window.ANDRO_PAGE = { step: function (n) { if (mode === 'd') setBeat(n); } };
  var raf = 0; function queue() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; tick(); }); }
  function start() { tick(); addEventListener('scroll', queue, { passive: true }); addEventListener('resize', function () { if (mode === 'm') { sizeSlots(); cropBox(); } fit(); queue(); }); setTimeout(queue, 300); setTimeout(queue, 1200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
