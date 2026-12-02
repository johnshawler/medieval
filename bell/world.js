// BELL WORLD: the Tiny Diorama for bell ringers, in its medieval dressing (copied from johnshawler/50s, where a 1950s
// car drives round a giant 45). A round tile turns on its turntable; a horse-drawn wagon drives the ring road to one
// stop per slide game, laid out around the tile in slide order; a round stone keep stands in the middle of town. Games (games/slide-NN.js) register with BELL.game({...}) and build their own little scene in a stop frame.
// Classic script. Needs THREE and K (lib/stage.js). update(t) is a pure function of t and the game record window.G.
(function () {
  'use strict';
  const BELL = (window.BELL = window.BELL || {});
  BELL.games = BELL.games || {};
  BELL.game = (def) => { BELL.games[def.slide] = def; return def; };
  BELL.TRAVEL = 3.4;   // seconds to drive from one stop to the next
  // The game record the picture is drawn from. The player writes it; the world only reads it.
  //   start   time the journey began (null on the title screen)           at      index of the stop the car is at
  //   leave   time the car left stop `at` for the next (or null)       done[k] time stop k's sign flipped
  //   dusk    time the finale began                                    hover   { stop, id } under the pointer
  //   ans[q]  { t, ok, value } for question q ('s2-q1' ...)            draft[q] the selection not yet checked
  BELL.blankG = () => ({ start: null, at: 0, leave: null, done: [], dusk: null, ans: {}, draft: {}, hover: null });

  BELL.makeStyle = function (games, opts = {}) {
    const HUB = opts.hub || ['SPIN THE', 'FIFTIES', '45 RPM', '1950s'];   // the label on the giant record in the middle
    const THREE = window.THREE, K = window.K;
    const N = games.length, SLOTS = Math.max(N, 4), Z = Math.max(1, N / 6);
    const TILE_R = 9.6 * Z, ROAD_R = 8.0 * Z, ROAD_W = 1.1, STOP_R = 4.6 * Z, FLOOR = -3.6;
    const STEP = (Math.PI * 2) / SLOTS;
    const PARK = -0.3 / Z;               // where the car waits, along the road from its stop (radians)
    const TRAVEL = BELL.TRAVEL;
    const PAL = {
      backdrop: '#b4d2de', evening: '#8fa6cc', grass: '#9fc47c', leaf: ['#5fa574', '#3f866c', '#84ba6b'], trunk: '#8b5b3e',
      earth: ['#5c4135', '#8f6248', '#c9955f', '#7c7f8e'], stone: ['#a9a9b0', '#d9cdb8', '#8d8f9c'],
      cream: '#f6ebd8', slate: '#44718a', mustard: '#f0b040', accent: '#e9573f', glass: '#2c4658', dark: '#272b36',
      road: '#6e7080', kraft: '#cb9c68', skin: '#f2c8a2', smoke: '#ffffff', water: '#8fd0e0', lampGlow: '#ffc56e',
      brick: '#c46a4e', mint: '#8fcfc0', chrome: '#dde2e8', wood: '#8b4a2b', vinyl: '#1d1f26', rose: '#e88aa0', sky: '#5fb8c9', tv: '#9fe3ff', neon: '#ff6f91',
    };
    const FONT = '600 160px "Fredoka"';
    const D2R = Math.PI / 180;
    const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

    // ---------------------------------------------------------------- the diorama kit (from the reference style)
    function ring(w, d, r, n = 10) {
      const pts = [], hx = w / 2 - r, hz = d / 2 - r; let u = 0, px = 0, pz = 0;
      for (let k = 0; k < 4; k++) for (let i = 0; i <= n; i++) {
        const a = (k + i / n) * Math.PI / 2, x = (k === 0 || k === 3 ? hx : -hx) + r * Math.cos(a), z = (k < 2 ? hz : -hz) + r * Math.sin(a);
        if (pts.length) u += Math.hypot(x - px, z - pz);
        px = x; pz = z; pts.push({ x, z, nx: Math.cos(a), nz: Math.sin(a), u });
      }
      pts.push({ ...pts[0], u: u + Math.hypot(pts[0].x - px, pts[0].z - pz) });
      pts.around = pts[pts.length - 1].u;
      return pts;
    }
    function loft(loop, profile, cap = true) {
      const P = profile.map(([inset, y, a], j) => { const p0 = profile[Math.max(0, j - 1)], p1 = profile[Math.min(profile.length - 1, j + 1)]; return [inset, y, a == null ? Math.atan2(p0[1] - p1[1], p0[0] - p1[0]) : a]; });
      const M = loop.length, pos = [], nor = [], uv = [], idx = [], y0 = P[0][1], y1 = P[P.length - 1][1];
      for (const [inset, y, a] of P) for (const p of loop) { pos.push(p.x - p.nx * inset, y, p.z - p.nz * inset); nor.push(p.nx * Math.sin(a), Math.cos(a), p.nz * Math.sin(a)); uv.push(p.u / loop.around, (y - y1) / (y0 - y1 || 1)); }
      for (let j = 0; j < P.length - 1; j++) for (let i = 0; i < M - 1; i++) { const a = j * M + i, b = a + 1, c = a + M, d = c + 1; idx.push(a, b, c, b, d, c); }
      const g = new THREE.BufferGeometry(), sideCount = idx.length;
      if (cap) {
        const base = pos.length / 3; pos.push(0, y0, 0); nor.push(0, 1, 0); uv.push(0, 0);
        for (const p of loop) { const x = p.x - p.nx * P[0][0], z = p.z - p.nz * P[0][0]; pos.push(x, y0, z); nor.push(0, 1, 0); uv.push(x, z); }
        for (let i = 0; i < M - 1; i++) idx.push(base, base + 2 + i, base + 1 + i);
      }
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx); g.addGroup(0, sideCount, 0); if (cap) g.addGroup(sideCount, idx.length - sideCount, 1);
      return g;
    }
    const lip = (r, y, n = 5) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * Math.PI / 2; return [r * (1 - Math.sin(a)), y - r * (1 - Math.cos(a)), a]; });
    function prism(pts, r, depth, bevel = 0.04) {
      const s = new THREE.Shape(), n = pts.length;
      pts.forEach((p, i) => {
        const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], da = Math.hypot(a[0] - p[0], a[1] - p[1]), db = Math.hypot(b[0] - p[0], b[1] - p[1]), k = Math.min(Array.isArray(r) ? r[i] : r, da / 2, db / 2);
        const p0 = [p[0] + (a[0] - p[0]) * k / da, p[1] + (a[1] - p[1]) * k / da], p1 = [p[0] + (b[0] - p[0]) * k / db, p[1] + (b[1] - p[1]) * k / db];
        if (i === 0) s.moveTo(p0[0], p0[1]); else s.lineTo(p0[0], p0[1]);
        s.quadraticCurveTo(p[0], p[1], p1[0], p1[1]);
      });
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, { depth: depth - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 6 });
      g.translate(0, 0, -(depth - 2 * bevel) / 2);
      return g;
    }
    const paints = new Map();
    const paint = (hex, rough = 0.86) => { const key = hex + rough; if (!paints.has(key)) paints.set(key, new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: 0 })); return paints.get(key); };
    const lampPaint = (hex = PAL.glass, glow = PAL.lampGlow) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.45, emissive: glow, emissiveIntensity: 0 });
    function put(parent, geo, mat, p = [0, 0, 0], r, cast = true) {
      const m = new THREE.Mesh(geo, typeof mat === 'string' ? paint(mat) : mat); m.position.set(p[0], p[1], p[2]); if (r) m.rotation.set(r[0], r[1], r[2]);
      m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m;
    }
    const box = (parent, w, h, d, color, p, r = 0.06, rot) => put(parent, K.roundedBox(w, h, d, r, 4), color, p, rot);
    const decal = (parent, w, h, r, mat, p, rot) => put(parent, K.roundedRect(w, h, r), mat, p, rot, false);
    const cyl = (parent, r0, r1, h, color, p, rot, seg = 20) => put(parent, new THREE.CylinderGeometry(r0, r1, h, seg), color, p, rot);
    const group = (parent, p = [0, 0, 0], ry = 0) => { const g = new THREE.Group(); g.position.set(p[0], p[1], p[2]); g.rotation.y = ry; parent.add(g); return g; };
    const plinth = (parent, w, d, p, color = PAL.slate) => put(parent, loft(ring(w, d, 0.16), [...lip(0.05, 0.12), [0, 0, Math.PI / 2]]), color, p);
    const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
    const hitbox = (parent, w, h, d, p) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), hitMat); m.position.set(p[0], p[1], p[2]); parent.add(m); return m; };
    function textTex(text, wpx, hpx, bg, fg, size) {
      return K.canvasTex(wpx, hpx, (ctx, W, H) => {
        if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); }
        let s = size; ctx.font = FONT.replace('160px', s + 'px');
        while (ctx.measureText(text).width > W * 0.88 && s > 12) { s -= 2; ctx.font = FONT.replace('160px', s + 'px'); }
        ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, W / 2, H / 2 + s * 0.05);
      });
    }
    function plaque(parent, text, w, h, p, o = {}) {
      const g = group(parent, p, o.ry || 0);
      box(g, w, h, 0.06, o.frame || PAL.cream, [0, 0, 0], 0.03);
      const PX = 320, tex = textTex(text, Math.round(w * PX), Math.round(h * PX), o.bg || PAL.cream, o.fg || PAL.dark, Math.round(h * PX * (o.k || 0.6)));
      decal(g, w - 0.05, h - 0.05, 0.02, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), [0, 0, 0.032]);
      return g;
    }
    const gable = (w, h, len, r = 0.1) => prism([[-w / 2, 0], [w / 2, 0], [0, h]], [r, r, r * 1.6], len, 0.05);
    function windowPane(parent, w, h, p, rotY = 0, frame = PAL.cream) {
      const g = group(parent, p, rotY);
      box(g, w + 0.12, h + 0.12, 0.07, frame, [0, 0, 0], 0.03);
      const m = lampPaint(); decal(g, w, h, 0.04, m, [0, 0, 0.04]); box(g, 0.035, h, 0.02, frame, [0, 0, 0.045], 0.008);
      return m;
    }
    function peg(parent, color, hat, s = 1) {
      const g = new THREE.Group(); parent.add(g); g.scale.setScalar(s);
      const body = new THREE.LatheGeometry([[0, 0], [0.15, 0], [0.185, 0.04], [0.17, 0.3], [0.12, 0.43], [0, 0.46]].map(([x, y]) => new THREE.Vector2(x, y)), 20);
      put(g, body, color); put(g, new THREE.SphereGeometry(0.15, 20, 14), PAL.skin, [0, 0.58, 0]);
      if (hat === 'cap') { put(g, new THREE.SphereGeometry(0.158, 20, 10, 0, 7, 0, 1.25), color, [0, 0.6, 0]); box(g, 0.2, 0.03, 0.14, color, [0, 0.64, 0.15], 0.012); }
      if (hat === 'helmet') put(g, new THREE.SphereGeometry(0.17, 20, 10, 0, 7, 0, 1.5), PAL.mustard, [0, 0.6, 0]);
      if (hat === 'hair') put(g, new THREE.SphereGeometry(0.162, 20, 10, 0, 7, 0, 1.75), PAL.trunk, [0, 0.59, -0.012], [-0.35, 0, 0]);
      if (hat === 'bob') put(g, new THREE.SphereGeometry(0.168, 20, 10, 0, 7, 0, 1.9), '#3b2a24', [0, 0.585, -0.02], [-0.25, 0, 0]);
      return g;
    }
    function tree(parent, x, z, s, kind, y = 0) {
      const g = group(parent, [x, y, z]); g.scale.setScalar(s);
      put(g, new THREE.CylinderGeometry(0.06, 0.09, 0.6, 10), PAL.trunk, [0, 0.3, 0]);
      if (kind === 'fir') put(g, new THREE.LatheGeometry([[0, 0.38], [0.4, 0.4], [0.5, 0.52], [0.47, 0.72], [0.3, 1.2], [0.1, 1.68], [0, 1.75]].map(([a, b]) => new THREE.Vector2(a, b)), 22), PAL.leaf[1]);
      else {
        put(g, new THREE.SphereGeometry(0.52, 24, 16), PAL.leaf[kind === 'pale' ? 2 : 0], [0, 0.98, 0]).scale.set(1, 0.92, 1);
        put(g, new THREE.SphereGeometry(0.3, 20, 14), PAL.leaf[kind === 'pale' ? 2 : 0], [0.3, 0.74, 0.22]);
      }
      return g;
    }
    function sign(parent, word, number) {
      const g = new THREE.Group(), flip = new THREE.Group(); parent.add(g); g.add(flip);
      const PX = 380, SPACING = 0.05, m = document.createElement('canvas').getContext('2d'); m.font = FONT; m.letterSpacing = SPACING * 160 + 'px';
      const capPx = m.measureText('H').actualBoundingBoxAscent, k = 0.3 * PX / capPx, textW = m.measureText(word).width * k / PX;
      const bh = 0.62, coin = 0.4, bw = textW + coin * 2 + 0.34, tx = -bw / 2 + coin * 2 + 0.08;
      const face = (bg, fg) => new THREE.MeshStandardMaterial({ roughness: 0.8, map: K.canvasTex(Math.round(bw * PX), Math.round(bh * PX), (ctx, W, Hh) => {
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, Hh); ctx.fillStyle = fg; ctx.font = FONT.replace('160px', 160 * k + 'px'); ctx.letterSpacing = SPACING * 160 * k + 'px'; ctx.textBaseline = 'alphabetic';
        ctx.fillText(word, (tx + bw / 2) * PX, Hh / 2 + 0.15 * PX);
      }) });
      const disc = (bg, fg) => new THREE.MeshStandardMaterial({ roughness: 0.8, map: K.canvasTex(256, 256, (ctx) => {
        ctx.fillStyle = bg; ctx.fillRect(0, 0, 256, 256); ctx.fillStyle = fg; ctx.font = FONT.replace('160px', '190px'); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
        const mm = ctx.measureText(String(number)); ctx.fillText(String(number), 128, 128 + mm.actualBoundingBoxAscent / 2);
      }) });
      box(flip, bw, bh, 0.1, PAL.cream, [0, 0, 0], 0.05);
      put(flip, new THREE.CylinderGeometry(coin + 0.07, coin + 0.07, 0.16, 40), PAL.cream, [-bw / 2 + coin, 0, 0], [Math.PI / 2, 0, 0]);
      for (const [side, bg, fg, cbg, cfg] of [[1, '#ece8df', '#7d8996', '#aab3bd', '#f4f1ea'], [-1, PAL.accent, '#fff6e6', '#fff6e6', PAL.accent]]) {
        const s = new THREE.Group(); s.rotation.x = side > 0 ? 0 : Math.PI; flip.add(s);
        decal(s, bw - 0.09, bh - 0.09, 0.03, face(bg, fg), [0, 0, 0.052]);
        put(s, new THREE.CircleGeometry(coin, 40), disc(cbg, cfg), [-bw / 2 + coin, 0, 0.082], null, false);
      }
      const pole = put(g, new THREE.CylinderGeometry(0.05, 0.06, 1, 12), PAL.cream, [0, 0, -0.1]);
      put(g, new THREE.CylinderGeometry(0.13, 0.15, 0.08, 16), PAL.slate, [0, 0.04, -0.1]);
      return { g, flip, pole, setHeight(h) { flip.position.y = h; pole.scale.y = h; pole.position.y = h / 2; } };
    }
    function puffs(parent, count) {
      const m = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), paint(PAL.smoke, 0.95), count); m.castShadow = true; m.frustumCulled = false; parent.add(m);
      return { mesh: m, count, set(i, at, age, o) {
        const s = age <= 0 || age >= 1 ? 0 : o.size * K.smooth(0, 0.3, age) * (1 - K.smooth(0.55, 1, age)) * (0.7 + 0.5 * age);
        K.place(m, i, [at[0] + (o.drift || 0) * age * age, at[1] + o.rise * age, at[2] + (o.driftZ || 0) * age], null, Math.max(s, 1e-4));
      } };
    }
    const trap = (u, a, b) => { u = K.clamp(u); const v = 1 / (1 - a / 2 - b / 2); return u < a ? v * u * u / (2 * a) : u < 1 - b ? v * (u - a / 2) : 1 - v * (1 - u) * (1 - u) / (2 * b); };
    const hop = (t, t0, len, from, to, height) => { const u = K.clamp((t - t0) / len), e = K.ease.inOut(u), land = t - t0 - len; return [from[0] + (to[0] - from[0]) * e, height * Math.sin(Math.PI * u), from[1] + (to[1] - from[1]) * e, land > 0 ? Math.exp(-land * 14) * Math.sin(land * 30) * 0.12 : 0]; };
    const bump = (t, t0, len) => (t < t0 || t > t0 + len ? 0 : Math.sin(Math.PI * (t - t0) / len));
    const wobble = (t, t0, amt = 0.25) => (t < t0 ? 0 : Math.exp(-(t - t0) * 5) * Math.sin((t - t0) * 22) * amt);
    const blink = (t, t0) => (t < t0 ? 0 : t < t0 + 0.05 ? 0.7 : t < t0 + 0.1 ? 0.25 : 1);
    function record(parent, r, label, bigHole = true) {
      const g = new THREE.Group(); parent.add(g);
      put(g, new THREE.CylinderGeometry(r, r, r * 0.09, 40), paint(PAL.vinyl, 0.35));
      put(g, new THREE.CylinderGeometry(r * 0.78, r * 0.78, r * 0.092, 40), paint('#2a2d36', 0.3), [0, 0, 0], null, false);
      put(g, new THREE.CylinderGeometry(r * 0.38, r * 0.38, r * 0.096, 32), typeof label === 'string' ? paint(label) : label);
      put(g, new THREE.CylinderGeometry(r * (bigHole ? 0.15 : 0.04), r * (bigHole ? 0.15 : 0.04), r * 0.1, 20), PAL.dark);
      return g;
    }
    const KIT = { THREE, K, PAL, FONT, mix, ring, loft, lip, prism, paint, lampPaint, put, box, decal, cyl, group, plinth, hitbox, textTex, plaque, gable, windowPane, peg, tree, record, trap, hop, bump, wobble, blink };

    // ---------------------------------------------------------------- the style
    return {
      id: 'bell-tiny-diorama',
      name: 'Tiny Diorama',
      family: 'Spaces and journeys',
      duration: 1e6,
      fonts: [FONT],
      render: { samples: 16, shutter: 0.5, tone: 'neutral', exposure: 1.0, bloom: 0.3, bloomThreshold: 1.05, vignette: 0.2, grain: 0.01, saturation: 1.08, contrast: 1.03, fov: 20, near: 1, far: 400, background: PAL.backdrop },

      build(S) {
        const { scene, camera } = S;
        const G = () => window.G;
        const picks = [];

        // ---- light, paper and the painted shadow
        K.env(S, { top: '#c4dcf2', horizon: '#f2e8da', bottom: '#9db39a', intensity: 0.4 });
        const sun = K.sun(S, { pos: [-9 * Z, 13 * Z, 9 * Z], color: '#ffe3c0', power: 3.3, size: 10.5 * Z, soft: 1.3, mapSize: S.samples > 4 ? 4096 : 2048, far: 80 * Z });
        const sky = K.skyLight(S, { color: '#bcd3ff', power: 0.95, size: 10.5 * Z, center: [0, 0, 0], mapSize: S.samples > 4 ? 2048 : 1024, dist: 30 * Z });
        const paper = new THREE.MeshBasicMaterial({ color: PAL.backdrop }); put(scene, new THREE.PlaneGeometry(400, 400), paper, [0, FLOOR, 0], [-Math.PI / 2, 0, 0], false);
        const SH = TILE_R * 2 + 8;
        put(scene, new THREE.PlaneGeometry(SH, SH), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: K.canvasTex(512, 512, (ctx, W) => {
          ctx.filter = 'blur(28px)'; ctx.fillStyle = 'rgba(38,62,92,0.5)'; ctx.beginPath(); ctx.arc(W / 2, W / 2, W * TILE_R / SH, 0, 7); ctx.fill();
        }) }), [1.6, FLOOR + 0.02, -1.0], [-Math.PI / 2, 0, 0], false);

        // ---- the tile: grass cap and a cut side of soil, clay and rock
        const world = new THREE.Group(); scene.add(world);
        const land = new THREE.Group(); world.add(land);
        const rr = K.rng(7);
        const grass = K.canvasTex(1024, 1024, (ctx, W) => {
          ctx.fillStyle = PAL.grass; ctx.fillRect(0, 0, W, W);
          for (let i = 0; i < 90; i++) { const x = rr.range(0, W), y = rr.range(0, W), s = rr.range(60, 190), c = rr.chance(0.5) ? '255,246,190' : '60,120,70'; for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const gr = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, s); gr.addColorStop(0, `rgba(${c},0.11)`); gr.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = gr; ctx.fillRect(x + ox - s, y + oy - s, 2 * s, 2 * s); } }
          for (let i = 0; i < 26000; i++) { ctx.fillStyle = rr.chance(0.5) ? 'rgba(255,255,210,0.10)' : 'rgba(40,90,50,0.10)'; ctx.fillRect(rr.range(0, W), rr.range(0, W), 2, 2); }
        }, { repeat: [1 / 5, 1 / 5] });
        const grassSheen = { roughness: 0.95, sheen: 0.6, sheenRoughness: 0.7, sheenColor: new THREE.Color('#e8f5b0') };
        const grassMat = new THREE.MeshPhysicalMaterial(Object.assign({ map: grass }, grassSheen));
        const D = TILE_R * 2;
        const cap = put(land, loft(ring(D + 0.18, D + 0.18, TILE_R + 0.09, 24), [...lip(0.11, 0), [0, -0.19, Math.PI / 2], [0.1, -0.27, Math.PI]]), [grassMat, grassMat]);
        cap.material = [new THREE.MeshPhysicalMaterial(Object.assign({ color: PAL.grass }, grassSheen)), grassMat];
        const HH = 1.8, strata = K.canvasTex(2048, 512, (ctx, W, Hh) => {
          const wave = (base, amp, k, ph) => (x) => base + amp * Math.sin(x / W * Math.PI * 2 * k + ph) + amp * 0.5 * Math.sin(x / W * Math.PI * 2 * (k * 2 + 1) + ph * 2.3);
          const band = (top, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, Hh); for (let x = 0; x <= W; x += 8) ctx.lineTo(x, top(x)); ctx.lineTo(W, Hh); ctx.fill(); };
          ctx.fillStyle = PAL.earth[0]; ctx.fillRect(0, 0, W, Hh);
          band(wave(44, 7, 5, 0.4), PAL.earth[1]); band(wave(170, 14, 3, 1.9), PAL.earth[2]); band(wave(292, 16, 2, 4.0), PAL.earth[3]);
          const blob = (x, y, a, b, rot, color) => { for (const ox of [-W, 0, W]) { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x + ox, y, a, b, rot, 0, 7); ctx.fill(); } };
          for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(255,240,205,0.28)'; ctx.lineWidth = 5; ctx.beginPath(); const f = wave(194 + i * 15, 12, 3, 1.9 + i * 0.25); for (let x = 0; x <= W; x += 8) ctx.lineTo(x, f(x)); ctx.stroke(); }
          for (let i = 0; i < 46; i++) blob(rr.range(0, W), rr.range(66, 160), rr.range(7, 20), rr.range(5, 12), rr.range(-0.5, 0.5), rr.pick(['#d7c4a6', '#a88a70', '#6f4c3b']));
          for (let i = 0; i < 30; i++) blob(rr.range(0, W), rr.range(322, 500), rr.range(24, 70), rr.range(10, 24), rr.range(-0.3, 0.3), rr.pick(['#8b8e9d', '#6e7181', '#73768a']));
          for (let i = 0; i < 40; i++) { const x = rr.range(0, W); ctx.strokeStyle = 'rgba(60,40,30,0.5)'; ctx.lineWidth = rr.range(2, 4); ctx.beginPath(); ctx.moveTo(x, 0); ctx.quadraticCurveTo(x + rr.range(-18, 18), 30, x + rr.range(-26, 26), rr.range(40, 90)); ctx.stroke(); }
        }, { repeat: [3 * Z, 1] });
        put(land, loft(ring(D, D, TILE_R, 24), [[0, -0.19, Math.PI / 2], [0, -1.32, Math.PI / 2], [0.07, -1.52], [0.3, -1.76], [0.62, -1.9], [0.95, -HH - 0.19]], false), new THREE.MeshStandardMaterial({ map: strata, roughness: 0.9 }));
        put(land, loft(ring(D - 1.9, D - 1.9, TILE_R - 0.95, 24), [[0, -HH - 0.17, 0]]), PAL.earth[3]);
        { const loop = ring(D, D, TILE_R, 24), stones = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), paint('#ffffff', 0.9), Math.round(40 * Z)); stones.castShadow = stones.receiveShadow = true; land.add(stones);
          for (let i = 0; i < stones.count; i++) {
            const at = rr.range(0, loop.around), j = Math.max(1, loop.findIndex((q) => q.u >= at)), a = loop[j - 1], b = loop[j], f = (at - a.u) / (b.u - a.u || 1), p = { x: K.lerp(a.x, b.x, f), z: K.lerp(a.z, b.z, f), nx: b.nx, nz: b.nz }, y = rr.range(-0.45, -1.25), s = rr.range(0.05, 0.11);
            K.place(stones, i, [p.x - p.nx * s * 0.25, y, p.z - p.nz * s * 0.25], [rr.range(0, 3), rr.range(0, 3), 0], [s * rr.range(1, 1.7), s * rr.range(0.6, 1), s]);
            stones.setColorAt(i, new THREE.Color(y > -1.0 ? rr.pick(PAL.stone) : PAL.stone[2]));
          } }

        // ---- the ring road
        const roadTex = K.canvasTex(256, 128, (ctx, W, H) => { ctx.fillStyle = PAL.road; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#f3ead8'; ctx.fillRect(40, H / 2 - 5, 120, 10); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(0, 12, W, 5); ctx.fillRect(0, H - 17, W, 5); });
        roadTex.wrapS = THREE.RepeatWrapping;
        { const n = Math.round(288 * Z), pos = [], uv = [], idx = [], len = 2 * Math.PI * ROAD_R, cross = [[-ROAD_W / 2, 0, 0], [-ROAD_W / 2 + 0.05, 0.05, 0.06], [ROAD_W / 2 - 0.05, 0.05, 0.94], [ROAD_W / 2, 0, 1]];
          for (let i = 0; i <= n; i++) {
            const a = i / n * Math.PI * 2;
            for (const [o, y, v] of cross) { pos.push((ROAD_R + o) * Math.sin(a), y, (ROAD_R + o) * Math.cos(a)); uv.push(i / n * len / 0.8, v); }
            if (i < n) for (let k = 0; k < 3; k++) { const a0 = i * 4 + k; idx.push(a0, a0 + 1, a0 + 4, a0 + 1, a0 + 5, a0 + 4); }
          }
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
          put(land, g, new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.9 }), [0, 0, 0], null, false); }

        // ---- the hub: a round stone keep on a plaza in the middle of town, the four hub words on a gold band round it
        const hub = group(land, [0, 0, 0]);
        const hubDisc = group(hub, [0, 1.98, 0]);            // the banner on the keep's roof, which sways in the wind
        const keepWins = [];
        { put(hub, loft(ring(4.5, 4.5, 2.25, 16), [...lip(0.05, 0.1), [0, 0, Math.PI / 2]]), PAL.stone[1]);
          const band = K.canvasTex(1024, 1024, (ctx, W) => {
            const c = W / 2; ctx.fillStyle = PAL.stone[1]; ctx.fillRect(0, 0, W, W);
            ctx.fillStyle = PAL.mustard; ctx.beginPath(); ctx.arc(c, c, W * 0.49, 0, 7); ctx.arc(c, c, W * 0.3, 0, 7, true); ctx.fill();
            ctx.strokeStyle = 'rgba(39,43,54,0.35)'; ctx.lineWidth = 6; for (const r of [0.49, 0.3]) { ctx.beginPath(); ctx.arc(c, c, W * r, 0, 7); ctx.stroke(); }
            ctx.fillStyle = PAL.dark; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.font = FONT.replace('160px', '78px'); ctx.fillText(HUB[0], c, c - W * 0.395); ctx.fillText(HUB[1], c, c + W * 0.395);
            ctx.font = FONT.replace('160px', '50px'); ctx.fillText(HUB[2] || '', c - W * 0.395, c); ctx.fillText(HUB[3] || '', c + W * 0.395, c);
          });
          put(hub, new THREE.CylinderGeometry(2.0, 2.0, 0.08, 64), [paint(PAL.stone[1]), new THREE.MeshStandardMaterial({ map: band, roughness: 0.85 }), paint(PAL.stone[1])], [0, 0.1, 0]);
          const keep = group(hub, [0, 0.14, 0]);
          put(keep, new THREE.CylinderGeometry(0.8, 0.86, 1.05, 40), PAL.stone[1], [0, 0.52, 0]);
          put(keep, new THREE.CylinderGeometry(0.9, 0.9, 0.1, 40), PAL.cream, [0, 1.06, 0]);
          for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; box(keep, 0.2, 0.16, 0.16, PAL.stone[1], [Math.sin(a) * 0.82, 1.18, Math.cos(a) * 0.82], 0.03, [0, a, 0]); }
          put(keep, new THREE.ConeGeometry(0.7, 0.72, 40), PAL.brick, [0, 1.48, 0]);
          cyl(keep, 0.02, 0.02, 0.5, PAL.cream, [0, 1.98, 0]);
          box(hubDisc, 0.36, 0.2, 0.025, PAL.mustard, [0.2, 0.0, 0], 0.012);
          for (let i = 0; i < 4; i++) {
            const a = i / 4 * Math.PI * 2 + Math.PI / 4, w = windowPane(keep, 0.13, 0.22, [Math.sin(a) * 0.8, 0.66, Math.cos(a) * 0.8], a, PAL.stone[1]); keepWins.push(w);
            const door = prism([[-0.14, 0], [0.14, 0], [0.14, 0.24], [0, 0.38], [-0.14, 0.24]], 0.03, 0.06, 0.02); put(keep, door, PAL.wood, [Math.sin(a + Math.PI / 4) * 0.83, 0, Math.cos(a + Math.PI / 4) * 0.83], [0, a + Math.PI / 4, 0]);
          } }

        // ---- the stops: one frame per game, x to the right, z out toward the road, y up
        const smoke = puffs(land, 40);
        const chimneys = [];
        const carLocal = [ROAD_R * Math.sin(PARK), 1.0, ROAD_R * Math.cos(PARK) - STOP_R];
        const stops = games.map((game, k) => {
          const sg = group(land, [STOP_R * Math.sin(k * STEP), 0, STOP_R * Math.cos(k * STEP)], k * STEP);
          const prefix = 's' + game.slide + '-';
          const W = Object.assign({}, KIT, {
            stop: k, carLocal,
            pickable(obj, id) { obj.userData.pick = { stop: k, id }; picks.push(obj); return obj; },
            chimney(at, o = {}) { chimneys.push({ stop: k, at, size: o.size || 0.2, rise: o.rise || 1.1, drift: o.drift || 0.3 }); },
            hover: (id) => { const h = G().hover; return h && h.stop === k && h.id === id ? 1 : 0; },
            active: (q) => (G().cur === prefix + q ? 1 : 0),
            dusk: (t) => (G().dusk == null ? 0 : K.seg(t, G().dusk, G().dusk + 3)),
          });
          const update = game.build(sg, W);
          const A = (q) => G().ans[prefix + q], Dr = (q) => G().draft[prefix + q];
          return { sg, game, update: (t) => update && update(t, A, Dr) };
        });

        // ---- the signs: one per stop, flipping to the accent colour when its stop is done
        const SIGN_H = 2.35, signs = stops.map((s, k) => { const o = sign(s.sg, s.game.word, k + 1); o.g.position.set(0, 0, -1.5); o.setHeight(SIGN_H); return o; });

        // ---- the land in between: trees, bushes, lamps, flowers; empty slots become a little park with a pond
        const lamps = [];
        for (let k = 0; k < SLOTS; k++) {
          const a = k * STEP + STEP / 2;
          if (N >= 4 || k < N) tree(land, (STOP_R - 1.25) * Math.sin(a), (STOP_R - 1.25) * Math.cos(a), 0.85, k % 2 ? 'fir' : 'round');
          tree(land, (TILE_R - 0.6) * Math.sin(a + 0.12), (TILE_R - 0.6) * Math.cos(a + 0.12), 0.95, ['round', 'fir', 'pale'][k % 3]);
          tree(land, (TILE_R - 0.55) * Math.sin(a - 0.3 / Z), (TILE_R - 0.55) * Math.cos(a - 0.3 / Z), 0.75, ['pale', 'round', 'fir'][k % 3]);
          const la = a + 0.22 / Z, L = group(land, [(ROAD_R + 0.9) * Math.sin(la), 0, (ROAD_R + 0.9) * Math.cos(la)]);
          cyl(L, 0.035, 0.05, 1.1, PAL.slate, [0, 0.55, 0]); cyl(L, 0.09, 0.06, 0.06, PAL.slate, [0, 1.12, 0]);
          const bulb = lampPaint('#fff4dd', PAL.lampGlow); put(L, new THREE.SphereGeometry(0.11, 16, 12), bulb, [0, 1.25, 0]); lamps.push(bulb);
          for (const [dr, da, s] of [[TILE_R - 0.45, 0.42 / Z, 0.3], [TILE_R - 0.65, -0.6 / Z, 0.26], [STOP_R - 1.6, 0.4, 0.22]]) put(land, new THREE.SphereGeometry(1, 18, 12), PAL.leaf[k % 3 === 1 ? 2 : 0], [dr * Math.sin(a + da), s * 0.55, dr * Math.cos(a + da)]).scale.set(s * 1.25, s, s * 1.1);
        }
        for (let k = N; k < SLOTS; k++) {   // a park in each empty slot
          const a = k * STEP, pk = group(land, [STOP_R * Math.sin(a), 0, STOP_R * Math.cos(a)], a);
          put(pk, loft(ring(2.4, 1.5, 0.74), [...lip(0.04, 0.05), [0, 0, Math.PI / 2]]), PAL.stone[1], [0, 0, 0]);
          put(pk, loft(ring(2.14, 1.24, 0.61), [[0, 0.062, 0]]), new THREE.MeshStandardMaterial({ color: PAL.water, roughness: 0.3 }), [0, 0, 0], null, false);
          tree(pk, -1.6, -0.6, 1.0, 'round'); tree(pk, 1.7, -0.4, 1.1, 'fir'); tree(pk, 1.3, 1.0, 0.8, 'pale');
          const bench = group(pk, [-1.5, 0, 0.9], 0.3); box(bench, 0.85, 0.06, 0.28, PAL.kraft, [0, 0.24, 0], 0.025); box(bench, 0.85, 0.2, 0.06, PAL.kraft, [0, 0.42, -0.13], 0.025); for (const x of [-0.32, 0.32]) box(bench, 0.07, 0.24, 0.26, PAL.slate, [x, 0.12, 0], 0.02);
        }
        const lampLights = [0, 1, 2].map((i) => { const k = Math.floor(i * SLOTS / 3), a = k * STEP + STEP / 2 + 0.22 / Z, l = new THREE.PointLight(PAL.lampGlow, 0, 5, 2); l.position.set((ROAD_R + 0.9) * Math.sin(a), 1.25, (ROAD_R + 0.9) * Math.cos(a)); land.add(l); return l; });
        { const C = SLOTS * 2, flowers = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), paint('#ffffff', 0.8), C * 6), fr = K.rng(21); flowers.castShadow = flowers.receiveShadow = true; land.add(flowers);
          for (let c = 0; c < C; c++) { const a = c * Math.PI * 2 / C + 0.25, dr = c % 2 ? TILE_R - 0.5 : STOP_R - 1.55; for (let i = 0; i < 6; i++) { const b = fr.range(0, 6.3), d = fr.range(0.05, 0.32), s = fr.range(0.035, 0.055); K.place(flowers, c * 6 + i, [dr * Math.sin(a) + Math.cos(b) * d, s * 0.7, dr * Math.cos(a) + Math.sin(b) * d], null, [s, s * 0.7, s]); flowers.setColorAt(c * 6 + i, new THREE.Color(fr.pick(['#fff7ea', '#fff7ea', PAL.mustard, '#f7c9c0']))); } } }

        // ---- the wagon: a minstrel's covered wagon in the accent colour, drawn by a horse (it faces +x, like the car it replaces)
        const car = (() => {
          const g = new THREE.Group(), body = new THREE.Group(); land.add(g); g.add(body);
          box(body, 1.3, 0.3, 0.82, PAL.wood, [-0.38, 0.52, 0], 0.05);
          const cover = prism([[-0.44, 0], [0.44, 0], [0.44, 0.22], [0, 0.6], [-0.44, 0.22]], [0.03, 0.03, 0.2, 0.3, 0.2], 1.22, 0.04);
          put(body, cover, PAL.accent, [-0.38, 0.66, 0], [0, Math.PI / 2, 0]);
          for (const x of [-0.95, 0.19]) put(body, new THREE.TorusGeometry(0.4, 0.025, 8, 24, Math.PI), PAL.cream, [x, 0.9, 0], [0, Math.PI / 2, 0]);
          const lampsC = lampPaint('#fff3d6', '#ffc56e'); box(body, 0.1, 0.14, 0.1, PAL.dark, [0.3, 1.0, 0.36], 0.02); put(body, new THREE.SphereGeometry(0.05, 12, 10), lampsC, [0.3, 1.0, 0.36]);
          for (const z of [-0.22, 0.22]) cyl(body, 0.02, 0.02, 0.62, PAL.wood, [0.55, 0.5, z], [0, 0, Math.PI / 2 - 0.1]);
          // the horse
          const horse = group(body, [1.05, 0, 0]), coat = '#8b5b3e', mane = '#3b2a24';
          put(horse, new THREE.SphereGeometry(1, 20, 14), coat, [0, 0.66, 0]).scale.set(0.38, 0.2, 0.17);
          put(horse, new THREE.CylinderGeometry(0.08, 0.11, 0.38, 14), coat, [0.3, 0.86, 0], [0, 0, -0.75]);
          const head = put(horse, new THREE.SphereGeometry(1, 16, 12), coat, [0.44, 1.0, 0]); head.scale.set(0.16, 0.08, 0.08); head.rotation.z = -0.5;
          box(horse, 0.24, 0.07, 0.03, mane, [0.27, 0.98, 0], 0.015, [0, 0, -0.75]);
          for (const s of [1, -1]) put(horse, new THREE.ConeGeometry(0.025, 0.07, 8), coat, [0.4, 1.1, s * 0.04]);
          put(horse, new THREE.ConeGeometry(0.04, 0.3, 10), mane, [-0.4, 0.6, 0], [0, 0, 2.2]);
          const legs = [];
          for (const [x, z] of [[0.24, 0.09], [0.24, -0.09], [-0.24, 0.09], [-0.24, -0.09]]) { const l = group(horse, [x, 0.56, z]); cyl(l, 0.03, 0.03, 0.5, coat, [0, -0.25, 0]); cyl(l, 0.035, 0.035, 0.05, mane, [0, -0.52, 0]); legs.push(l); }
          // four spoked wooden wheels
          const wheels = [];
          for (const [x, z] of [[0.1, 0.46], [0.1, -0.46], [-0.86, 0.46], [-0.86, -0.46]]) {
            const w = group(g, [x, 0.25, z]); wheels.push(w);
            put(w, new THREE.TorusGeometry(0.22, 0.04, 10, 24), PAL.wood, [0, 0, 0]);
            box(w, 0.42, 0.035, 0.03, PAL.kraft, [0, 0, 0], 0.01); box(w, 0.035, 0.42, 0.03, PAL.kraft, [0, 0, 0], 0.01);
            put(w, new THREE.CylinderGeometry(0.05, 0.05, 0.08, 12), PAL.dark, [0, 0, 0], [Math.PI / 2, 0, 0]);
          }
          return { g, body, wheels, lamps: lampsC, legs };
        })();

        // ---- where things are at time t
        const carDist = (t) => { const g = G(); let u = 0; if (g.leave != null) u = trap(K.seg(t, g.leave, g.leave + TRAVEL), 0.28, 0.32); return ((g.at + u) * STEP + PARK) * ROAD_R; };
        const turn = (t) => {
          const g = G(), sway = 0.03 * Math.sin(t * 0.33), idle = 0.5 + 0.12 * Math.sin(t * 0.12);
          if (g.start == null) return idle + sway;
          let a = -g.at * STEP;
          if (g.leave != null) a = -(g.at + K.ease.inOut(K.seg(t, g.leave + 0.2, g.leave + TRAVEL + 0.15))) * STEP;
          if (g.dusk != null) a -= 0.55 * K.ease.inOut(K.seg(t, g.dusk + 0.5, g.dusk + 9));
          return a + idle * (1 - K.ease.inOut(K.seg(t, g.start, g.start + 2.8))) + sway;
        };
        const toWorld = (p, th) => [p[0] * Math.cos(th) + p[2] * Math.sin(th), p[1], -p[0] * Math.sin(th) + p[2] * Math.cos(th)];
        const POSE = {
          over: { az: -8, el: 34, dist: 41 * Z, aim: [0.2, -0.6, 0.7] },
          stop: { az: 0, el: 30, dist: 15.8, aim: [-0.4, 0.95, STOP_R] },
          road: { az: 0, el: 31, dist: 22, aim: [-0.6, 0.7, STOP_R + 0.4] },
          fin: { az: 6, el: 33, dist: 44 * Z, aim: [0.3, -0.5, 0.8] },
        };
        const mixPose = (a, b, k) => ({ az: K.lerp(a.az, b.az, k), el: K.lerp(a.el, b.el, k), dist: K.lerp(a.dist, b.dist, k), aim: mix(a.aim, b.aim, k) });
        const pose = (t) => {
          const g = G();
          let p = mixPose(POSE.over, { ...POSE.over, az: POSE.over.az + 4 }, 0.5 + 0.5 * Math.sin(t * 0.1));
          if (g.start != null) p = mixPose(p, POSE.stop, K.ease.inOut(K.seg(t, g.start, g.start + 2.8)));
          if (g.leave != null) p = mixPose(p, POSE.road, Math.sin(Math.PI * K.seg(t, g.leave, g.leave + TRAVEL)));
          if (g.dusk != null) p = mixPose(p, POSE.fin, K.ease.inOut(K.seg(t, g.dusk + 0.4, g.dusk + 4.5)));
          return p;
        };
        const sunCol = new THREE.Color(), cA = new THREE.Color('#ffe6c6'), cB = new THREE.Color('#ffbf8a'), skyA = new THREE.Color('#bcd3ff'), skyB = new THREE.Color('#9fb0f0'), paperA = new THREE.Color(PAL.backdrop), paperB = new THREE.Color(PAL.evening);

        // a light tilt-shift for live play (few samples): blur grows away from the band the lens would keep sharp
        const tilt = S.addFilter(`uniform float band, amount;
          void main(){ vec3 c = texture2D(tex, vUv).rgb; float d = abs(vUv.y - band); float r = amount * smoothstep(0.07, 0.42, d);
            if (r > 0.25) { vec3 s = c; for (int i = 0; i < 16; i++) { float a = float(i) * 2.39996; float rr = r * sqrt((float(i) + 0.5) / 16.0); s += texture2D(tex, vUv + vec2(cos(a), sin(a)) * rr / res).rgb; } c = s / 17.0; }
            gl_FragColor = vec4(c, 1.0); }`, { band: { value: 0.5 }, amount: { value: 0 } });
        const _p = new THREE.Vector3();

        return {
          picks, TRAVEL,
          setLiveTilt(px) { tilt.uniforms.amount.value = px; },
          update(t) {
            const g = G(), th = turn(t); world.rotation.y = th;
            hubDisc.rotation.y = 0.5 + 0.35 * Math.sin(t * 0.7) + 0.1 * Math.sin(t * 2.3);
            const dusk = g.dusk == null ? 0 : K.seg(t, g.dusk, g.dusk + 3.5, K.ease.inOut);
            sun.position.set((-9 - 2 * dusk) * Z, (13 - 4 * dusk) * Z, 9 * Z); sun.intensity = 3.3 - 0.6 * dusk; sun.color.copy(sunCol.copy(cA).lerp(cB, dusk));
            sky.intensity = 0.95 - 0.25 * dusk; sky.color.copy(sunCol.copy(skyA).lerp(skyB, dusk)); paper.color.copy(paperA).lerp(paperB, dusk);
            lamps.forEach((b, i) => { b.emissiveIntensity = 5 * blink(t, g.dusk == null ? Infinity : g.dusk + 0.8 + i * 0.12); });
            keepWins.forEach((m, i) => { m.emissiveIntensity = 0.3 + 2.4 * blink(t, g.dusk == null ? Infinity : g.dusk + 1.0 + i * 0.1); });
            lampLights.forEach((l, i) => { l.intensity = 3 * blink(t, g.dusk == null ? Infinity : g.dusk + 0.8 + i * 0.24); });

            // the car on the ring road, with weight: it squats away, noses down when it brakes, leans in the bend
            const d = carDist(t), phi = d / ROAD_R, w = 0.14, acc = (carDist(t + w) - 2 * d + carDist(t - w)) / (w * w), speed = (carDist(t + 0.02) - carDist(t - 0.02)) / 0.04;
            car.g.position.set(ROAD_R * Math.sin(phi), 0.05, ROAD_R * Math.cos(phi)); car.g.rotation.y = phi;
            car.body.position.y = Math.abs(Math.sin(d * 5.3)) * 0.008 * K.clamp(speed);
            car.body.rotation.set(K.clamp(-speed * speed / ROAD_R * 0.02, -0.06, 0.06), 0, K.clamp(acc * 0.011, -0.08, 0.08));
            car.wheels.forEach((wh) => { wh.rotation.z = -d / 0.24; });
            car.legs.forEach((l, i) => { l.rotation.z = 0.5 * Math.sin(d * 5 + (i === 0 || i === 3 ? 0 : Math.PI)) * K.clamp(speed); });
            car.lamps.emissiveIntensity = 2.4 * (g.leave != null ? K.seg(t, g.leave - 0.15, g.leave) : 0) + 2.4 * dusk;

            stops.forEach((s) => s.update(t));

            // smoke from the chimneys, and dust puffs as the wagon pulls away
            let n = 0;
            chimneys.forEach((c, j) => { const a = c.stop * STEP, lp = [STOP_R * Math.sin(a) + c.at[0] * Math.cos(a) + c.at[2] * Math.sin(a), c.at[1], STOP_R * Math.cos(a) - c.at[0] * Math.sin(a) + c.at[2] * Math.cos(a)];
              for (let i = 0; i < 5 && n < smoke.count; i++, n++) smoke.set(n, lp, ((t + 10 + j * 0.7) / 2.3 + i / 5) % 1, { size: c.size, rise: c.rise, drift: c.drift }); });
            for (let i = 0; n < smoke.count; i++, n++) {
              const t0 = g.leave == null || i > 9 ? -99 : g.leave + 0.05 + i * 0.12, e = carDist(t0) / ROAD_R;
              smoke.set(n, [ROAD_R * Math.sin(e) - Math.cos(e) * 1.1, 0.25, ROAD_R * Math.cos(e) + Math.sin(e) * 1.1], (t - t0) / 0.7, { size: 0.13, rise: 0.35, drift: 0 });
            }
            smoke.mesh.instanceMatrix.needsUpdate = true;

            // camera and lens: the sharp band sits on the stop at the front, or on the car while it drives
            const P = pose(t), cp = [P.aim[0] + P.dist * Math.sin(P.az * D2R) * Math.cos(P.el * D2R), P.aim[1] + P.dist * Math.sin(P.el * D2R), P.aim[2] + P.dist * Math.cos(P.az * D2R) * Math.cos(P.el * D2R)];
            K.look(camera, cp, P.aim);
            const driving = g.leave != null ? Math.sin(Math.PI * K.seg(t, g.leave, g.leave + TRAVEL)) : 0;
            const subj = g.start == null || g.dusk != null ? [0, 0.4, 1.5] : mix([0, 0.5, STOP_R + 0.55], toWorld([ROAD_R * Math.sin(phi), 0.5, ROAD_R * Math.cos(phi)], th), driving * 0.6);
            const over = g.start == null ? 1 : g.dusk != null ? K.seg(t, g.dusk + 0.4, g.dusk + 4.5) : 1 - K.seg(t, g.start, g.start + 2.8);
            K.focus(camera, subj, K.lerp(0.2, 0.4, over));
            camera.updateMatrixWorld(); _p.set(subj[0], subj[1], subj[2]).project(camera); tilt.uniforms.band.value = 0.5 + 0.5 * _p.y;

            // the signs face the lens and flip when their stop is done
            signs.forEach((s, k) => {
              const lp = s.g.getWorldPosition(_p), f = g.done[k] == null ? -1 : t - g.done[k];
              s.g.rotation.y = Math.atan2(cp[0] - lp.x, cp[2] - lp.z) - th - k * STEP;
              s.flip.rotation.x = -0.3 + Math.PI * (f > 0 ? K.spring(f, 2.0, 0.5) : 0);
              s.flip.position.y = SIGN_H + (f > 0 ? Math.exp(-f * 7) * Math.sin(f * 14) * 0.16 : 0);
            });
          },
        };
      },
    };
  };
})();
