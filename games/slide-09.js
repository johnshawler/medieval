// Slide 9 "Strings: plucked, bowed, and cranked" -- The String Maker.
// An instrument maker's workshop at the back, and the slide's five string instruments on display stands in front,
// each with its name on a card: lute, harp, psaltery, vielle, hurdy-gurdy. Nothing says yet how each one is played.
// The lute plays when it is found; the three plucked ones hop and ring, and a PLUCKED card rises over each; the bow
// hops from the maker's bench onto the vielle and saws (BOWED), then the hurdy-gurdy's crank turns its wheel (CRANKED).
// The picture always ends with all five cards up; a wrong instrument wobbles.
BELL.game({
  slide: 9,
  word: 'STRINGS',
  title: 'The String Maker',
  from: 'Strings: plucked, bowed, and cranked',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Which instrument is this? Tap it.', item: { text: 'Pear-shaped body. Came to Europe from the Arab oud.' },
      options: [{ id: 'lute', label: 'Lute' }, { id: 'harp', label: 'Harp' }, { id: 'psal', label: 'Psaltery' }, { id: 'vielle', label: 'Vielle' }, { id: 'hurdy', label: 'Hurdy-gurdy' }],
      answer: 'lute', pick: 'inst', explain: 'The lute: a pear-shaped body, and it came to Europe from the Arab oud.' },
    { id: 'q2', kind: 'pick', count: 3, prompt: 'Which 3 are plucked? Tap three, then Check.',
      options: [{ id: 'lute', label: 'Lute' }, { id: 'harp', label: 'Harp' }, { id: 'psal', label: 'Psaltery' }, { id: 'vielle', label: 'Vielle' }, { id: 'hurdy', label: 'Hurdy-gurdy' }],
      answer: ['lute', 'harp', 'psal'], pick: 'inst', explain: 'The lute, the harp and the psaltery are plucked.' },
    { id: 'q3', kind: 'choose', prompt: 'Which one is bowed? Tap it.',
      options: [{ id: 'lute', label: 'Lute' }, { id: 'harp', label: 'Harp' }, { id: 'psal', label: 'Psaltery' }, { id: 'vielle', label: 'Vielle' }, { id: 'hurdy', label: 'Hurdy-gurdy' }],
      answer: 'vielle', pick: 'inst', explain: 'The vielle, the medieval fiddle, is bowed. The hurdy-gurdy is cranked: a crank turns a wheel that rubs the strings.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    const BODY = '#b06a2a', TOP = '#e0b47a', NECK = '#7a4426', STR = '#3a2a22';   // strings drawn dark so they read at this size
    // a rounded bar from point a to point b in the xy plane
    const bar = (g, a, b, w, d, color, z = 0) => { const dx = b[0] - a[0], dy = b[1] - a[1]; return W.box(g, w, Math.hypot(dx, dy), d, color, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z], Math.min(w, d) * 0.4, [0, 0, Math.atan2(-dx, dy)]); };
    const string = (g, a, b, z, r = 0.009) => { const dx = b[0] - a[0], dy = b[1] - a[1]; return W.put(g, new THREE.CylinderGeometry(r, r, Math.hypot(dx, dy), 6), STR, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z], [0, 0, Math.atan2(-dx, dy)], false); };
    const outline = (n, len, half) => Array.from({ length: n }, (_, i) => {   // a waisted fiddle outline, len tall, centred on 0
      const a = (i / n) * Math.PI * 2, y = (len / 2) * Math.sin(a), c = Math.cos(a), waist = 1 - 0.22 * Math.exp(-Math.pow(y / (len * 0.12), 2));
      return [Math.sign(c) * Math.pow(Math.abs(c), 0.75) * half * waist * (y > 0 ? 0.88 : 1), y];
    });

    // ---- the workshop at the back left, with the maker and a bench by the door
    const shop = W.group(sg, [-1.05, 0, -0.78], 0.12);
    W.plinth(shop, 1.45, 0.85, [0, 0, 0], PAL.stone[2]);
    W.box(shop, 1.25, 0.72, 0.66, PAL.cream, [0, 0.48, 0], 0.05);
    for (const x of [-0.6, 0.6]) W.box(shop, 0.07, 0.72, 0.68, PAL.wood, [x, 0.48, 0], 0.02);
    W.box(shop, 1.27, 0.07, 0.68, PAL.wood, [0, 0.84, 0], 0.02);
    W.put(shop, W.gable(1.45, 0.46, 0.84, 0.06), PAL.brick, [0, 0.86, 0]);
    W.put(shop, W.prism([[-0.13, 0], [0.13, 0], [0.13, 0.3], [0, 0.4], [-0.13, 0.3]], 0.03, 0.05, 0.015), PAL.wood, [0.28, 0.12, 0.33]);
    const shopWin = W.windowPane(shop, 0.26, 0.2, [-0.25, 0.52, 0.34], 0, PAL.wood);
    W.box(shop, 0.16, 0.36, 0.16, PAL.stone[0], [-0.4, 1.12, -0.12], 0.03);
    W.chimney([-1.05 - 0.4, 1.35, -0.78 - 0.12], { size: 0.16, rise: 0.9, drift: 0.25 });
    const shopSign = W.group(shop, [0.62, 0.78, 0.36]);   // a little lute on a bracket, the maker's sign
    W.box(shopSign, 0.28, 0.03, 0.03, PAL.dark, [0.12, 0.08, 0], 0.01);
    { const s = W.put(shopSign, new THREE.SphereGeometry(0.07, 16, 12), BODY, [0.22, -0.04, 0]); s.scale.set(1, 1.25, 0.5); W.box(shopSign, 0.03, 0.12, 0.02, NECK, [0.22, 0.07, 0], 0.008); }
    const bench = W.group(sg, [0.5, 0, -0.5], -0.05);
    W.box(bench, 0.7, 0.06, 0.28, PAL.wood, [0, 0.3, 0], 0.02);
    for (const x of [-0.28, 0.28]) W.box(bench, 0.06, 0.3, 0.24, PAL.wood, [x, 0.15, 0], 0.02);
    const maker = W.group(sg, [-0.02, 0, -0.7]), makerPeg = W.peg(maker, PAL.slate, 'cap', 1.0);
    W.box(makerPeg, 0.3, 0.3, 0.04, PAL.kraft, [0, 0.24, 0.16], 0.02);   // an apron
    W.tree(sg, 1.45, -0.95, 0.75, 'pale');

    // ---- the bow: it waits on the bench until the vielle is found
    const bow = W.group(sg);
    W.put(bow, new THREE.TorusGeometry(0.42, 0.014, 6, 24, 1.05), NECK, [0, -0.36, 0], [0, 0, Math.PI / 2 - 0.525]);
    W.put(bow, new THREE.CylinderGeometry(0.006, 0.006, 0.42, 5), STR, [0, 0.02, 0], [0, 0, Math.PI / 2], false);
    W.box(bow, 0.06, 0.05, 0.03, PAL.dark, [-0.2, 0.03, 0], 0.01);
    const BOW_REST = [0.47, 0.36, -0.5];

    // ---- five display stands
    const X = [-1.9, -0.95, 0, 0.95, 1.9], ZS = 0.75;
    const NAMES = { lute: 'LUTE', harp: 'HARP', psal: 'PSALTERY', vielle: 'VIELLE', hurdy: 'HURDY-GURDY' };
    const HOW = { lute: ['PLUCKED', PAL.mustard], harp: ['PLUCKED', PAL.mustard], psal: ['PLUCKED', PAL.mustard], vielle: ['BOWED', '#f6d9cf'], hurdy: ['CRANKED', PAL.mint] };
    const inst = ['lute', 'harp', 'psal', 'vielle', 'hurdy'].map((id, i) => {
      const g = W.group(sg, [X[i], 0, ZS]), inner = W.group(g, [0, 0.12, 0]), strings = W.group(inner);
      W.plinth(g, 0.8, 0.62, [0, 0, 0], PAL.stone[1]);
      W.plaque(g, NAMES[id], 0.86, 0.26, [0, 0.17, 0.36], { k: NAMES[id].length > 8 ? 0.42 : 0.56 });
      const tag = W.plaque(g, HOW[id][0], 0.74, 0.26, [0, 1.42, 0], { bg: HOW[id][1], k: 0.56 });
      W.pickable(W.hitbox(g, 0.86, 1.3, 0.8, [0, 0.62, 0.05]), 'inst:' + id);
      return { id, g, inner, strings, tag };
    });
    const I = Object.fromEntries(inst.map((o) => [o.id, o]));

    // LUTE: a pear-shaped bowl, a flat soundboard with a rose, a short neck and a pegbox bent sharply back
    { const L = I.lute.inner, lu = W.group(L, [0, 0, -0.02]); lu.rotation.x = -0.12;
      const pear = [[0, 0], [0.17, 0.02], [0.25, 0.11], [0.265, 0.21], [0.22, 0.34], [0.13, 0.45], [0.05, 0.5], [0, 0.51]];
      const bowl = W.put(lu, new THREE.LatheGeometry(pear.map(([x, y]) => new THREE.Vector2(x, y)), 28), BODY, [0, 0.02, 0]); bowl.scale.z = 0.42;
      const face = new THREE.Shape(); pear.forEach(([x, y], k) => (k ? face.lineTo(x * 0.97, y) : face.moveTo(0, y))); for (let k = pear.length - 1; k >= 0; k--) face.lineTo(-pear[k][0] * 0.97, pear[k][1]);
      W.put(lu, new THREE.ShapeGeometry(face, 8), TOP, [0, 0.02, 0.113], null, false);
      W.put(lu, new THREE.CircleGeometry(0.065, 24), PAL.dark, [0, 0.3, 0.115], null, false);
      W.put(lu, new THREE.TorusGeometry(0.065, 0.01, 6, 24), NECK, [0, 0.3, 0.116]);
      W.box(lu, 0.16, 0.03, 0.03, NECK, [0, 0.1, 0.12], 0.01);
      W.box(lu, 0.1, 0.36, 0.05, NECK, [0, 0.68, 0.06], 0.02);
      const peg = W.group(lu, [0, 0.86, 0.06]); peg.rotation.x = -1.25; W.box(peg, 0.09, 0.2, 0.04, NECK, [0, 0.1, 0], 0.015);
      for (const k of [0, 1, 2]) W.cyl(peg, 0.012, 0.012, 0.16, PAL.dark, [0, 0.05 + k * 0.055, 0], [0, 0, Math.PI / 2]);
      I.lute.strings.position.set(0, 0, -0.02); I.lute.strings.rotation.x = -0.12;
      for (const x of [-0.025, 0, 0.025]) string(I.lute.strings, [x * 0.8, 0.12], [x * 0.5, 0.86], 0.123, 0.005); }

    // HARP: a small frame harp, soundbox from the foot up to the left, pillar up to the right, neck across the top
    { const H = I.harp.inner, F = [0.2, 0.02], S = [-0.3, 0.9], M = [-0.02, 0.84], P = [0.26, 0.98], C = [0.29, 0.5];
      H.scale.setScalar(1.08);
      bar(H, F, S, 0.15, 0.13, BODY);                                            // the soundbox, leaning back
      bar(H, [S[0] + 0.03, S[1]], M, 0.085, 0.08, NECK); bar(H, M, P, 0.085, 0.08, NECK);   // the curved neck along the top
      bar(H, F, C, 0.075, 0.075, NECK); bar(H, C, P, 0.075, 0.075, NECK);        // the pillar, bowed outward
      W.put(H, new THREE.SphereGeometry(0.06, 14, 10), NECK, [P[0] + 0.02, P[1] + 0.04, 0]);
      W.put(H, new THREE.SphereGeometry(0.06, 14, 10), NECK, [F[0], 0.04, 0]);
      const neckY = (x) => (x < M[0] ? S[1] + (x - S[0]) / (M[0] - S[0]) * (M[1] - S[1]) : M[1] + (x - M[0]) / (P[0] - M[0]) * (P[1] - M[1])) - 0.03;
      for (let k = 0; k < 6; k++) { const x = -0.21 + k * 0.065, yb = F[1] + (F[0] - x) / (F[0] - S[0]) * (S[1] - F[1]) + 0.05; string(I.harp.strings, [x, yb], [x, neckY(x)], 0.0); }
      H.add(I.harp.strings); }

    // PSALTERY: a flat trapezoid box, propped up on a little easel, strings across from side to side
    { const Ps = W.group(I.psal.inner, [0, 0.03, 0.02]); Ps.rotation.x = -0.55;
      const trap = [[-0.38, 0], [0.38, 0], [0.2, 0.56], [-0.2, 0.56]];
      W.put(Ps, W.prism(trap, 0.03, 0.08, 0.02), BODY, [0, 0, -0.04]);
      const tf = new THREE.Shape(); tf.moveTo(-0.33, 0.035); tf.lineTo(0.33, 0.035); tf.lineTo(0.178, 0.525); tf.lineTo(-0.178, 0.525); tf.closePath();
      W.put(Ps, new THREE.ShapeGeometry(tf), TOP, [0, 0, 0.003], null, false);
      W.put(Ps, new THREE.CircleGeometry(0.05, 20), PAL.dark, [0, 0.27, 0.005], null, false);
      W.put(Ps, new THREE.TorusGeometry(0.05, 0.008, 6, 20), NECK, [0, 0.27, 0.006]);
      I.psal.strings.position.set(0, 0.03, 0.02); I.psal.strings.rotation.x = -0.55;
      for (let k = 0; k < 5; k++) { const y = 0.09 + k * 0.095, h = 0.34 - (y / 0.56) * 0.17; string(I.psal.strings, [-h, y], [h, y], 0.014, 0.006); W.put(I.psal.strings, new THREE.SphereGeometry(0.014, 8, 6), PAL.dark, [h + 0.012, y, 0.014], null, false); }
      for (const x of [-0.22, 0.22]) W.cyl(I.psal.inner, 0.018, 0.018, 0.42, PAL.wood, [x, 0.17, -0.18], [0.75, 0, 0]); }

    // VIELLE: a waisted fiddle body with C-holes, a neck and a round pegboard; the bow arrives later
    { const V = I.vielle.inner;
      W.put(V, W.prism(outline(40, 0.56, 0.2), 0.01, 0.1, 0.03), BODY, [0, 0.31, 0]);
      const vf = new THREE.Shape(); outline(40, 0.53, 0.185).forEach(([x, y], k) => (k ? vf.lineTo(x, y) : vf.moveTo(x, y))); vf.closePath();
      W.put(V, new THREE.ShapeGeometry(vf), TOP, [0, 0.31, 0.052], null, false);
      for (const s of [-1, 1]) W.put(V, new THREE.TorusGeometry(0.035, 0.008, 5, 12, 2.6), PAL.dark, [s * 0.075, 0.33, 0.054], [0, 0, s > 0 ? 2.0 : -0.6]);
      W.box(V, 0.08, 0.32, 0.05, NECK, [0, 0.72, 0.0], 0.02);
      W.cyl(V, 0.1, 0.1, 0.04, NECK, [0, 0.95, 0.0], [Math.PI / 2, 0, 0], 24);
      for (let k = 0; k < 5; k++) { const a = -0.9 + k * 0.45; W.cyl(V, 0.012, 0.012, 0.1, PAL.dark, [Math.sin(a) * 0.06, 0.95 + Math.cos(a) * 0.06, 0.03], [Math.PI / 2, 0, 0], 6); }
      W.box(V, 0.14, 0.025, 0.025, PAL.dark, [0, 0.24, 0.07], 0.008);
      W.box(V, 0.1, 0.09, 0.02, PAL.dark, [0, 0.1, 0.06], 0.008);
      for (const x of [-0.03, -0.01, 0.01, 0.03]) string(I.vielle.strings, [x * 1.4, 0.12], [x, 0.9], 0.075, 0.005); }

    // HURDY-GURDY: lying on a cradle, tail and crank to the left, keybox along the neck, the wheel showing at the tail
    const crank = W.group(I.hurdy.inner), wheel = W.group(I.hurdy.inner);
    { const Hg = I.hurdy.inner, hb = W.group(Hg, [0, 0.2, 0]); hb.rotation.x = 0.5;   // tipped toward the lens so the top shows
      for (const x of [-0.24, 0.24]) W.box(Hg, 0.1, 0.18, 0.34, PAL.wood, [x, 0.09, 0], 0.03);
      const hgo = outline(40, 0.62, 0.17).map(([x, y]) => [y, x]);
      const body = W.put(hb, W.prism(hgo, 0.01, 0.16, 0.04), BODY, [-0.08, 0, 0]); body.rotation.x = -Math.PI / 2;
      const hf = new THREE.Shape(); hgo.forEach(([x, y], k) => (k ? hf.lineTo(x * 0.94, y * 0.88) : hf.moveTo(x * 0.94, y * 0.88))); hf.closePath();
      W.put(hb, new THREE.ShapeGeometry(hf), TOP, [-0.08, 0.082, 0], [-Math.PI / 2, 0, 0], false);
      W.box(hb, 0.34, 0.1, 0.13, PAL.wood, [0.2, 0.13, 0], 0.025);
      for (let k = 0; k < 7; k++) W.box(hb, 0.025, 0.035, 0.06, PAL.cream, [0.07 + k * 0.042, 0.1, 0.09], 0.006);
      W.box(hb, 0.12, 0.09, 0.1, NECK, [0.42, 0.11, 0], 0.025);
      W.put(hb, new THREE.SphereGeometry(0.055, 14, 10), NECK, [0.5, 0.16, 0]);
      W.put(hb, new THREE.CylinderGeometry(0.13, 0.13, 0.16, 20, 1, true, Math.PI * 1.05, Math.PI * 0.9), NECK, [-0.22, 0.08, 0], [0, 0, Math.PI / 2]).material.side = THREE.DoubleSide;
      hb.add(wheel); wheel.position.set(-0.22, 0.05, 0); W.cyl(wheel, 0.1, 0.1, 0.035, '#d7b98a', [0, 0, 0], [0, 0, Math.PI / 2], 24); W.box(wheel, 0.04, 0.16, 0.02, NECK, [0, 0, 0], 0.008);
      hb.add(I.hurdy.strings); for (const z of [-0.025, 0, 0.025]) { const s = string(I.hurdy.strings, [-0.4, 0.09], [0.36, 0.09], z, 0.005); s.rotation.z = Math.PI / 2; s.position.set(-0.02, 0.165, z); }
      hb.add(crank); crank.position.set(-0.43, 0.02, 0); W.cyl(crank, 0.02, 0.02, 0.12, PAL.dark, [0.05, 0, 0], [0, 0, Math.PI / 2], 8);
      W.box(crank, 0.035, 0.22, 0.035, PAL.chrome, [-0.01, 0.1, 0], 0.012); W.cyl(crank, 0.032, 0.032, 0.13, PAL.mustard, [-0.07, 0.2, 0], [0, 0, Math.PI / 2], 12); }

    // ---- motion helpers
    const ring = (t, t0, len = 1.6) => (t0 == null || t < t0 ? 0 : Math.exp(-(t - t0) * (3 / len)) * Math.abs(Math.sin((t - t0) * 55)));
    const PLUCK_ORDER = ['lute', 'harp', 'psal'];

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q2') || [];
      // when each instrument plays: the lute when found, the plucked three in turn after q2
      const lutePlays = a1 ? a1.t + 0.25 : null;
      const pluckAt = Object.fromEntries(PLUCK_ORDER.map((id, k) => [id, a2 ? a2.t + 0.25 + k * 0.4 : null]));
      const bowAt = a3 ? a3.t + 0.15 : null, sawFrom = bowAt != null ? bowAt + 0.5 : null, crankFrom = bowAt != null ? bowAt + 0.75 : null;   // all done inside the 2 s the player holds

      inst.forEach((o, i) => {
        o.g.scale.setScalar(1 + 0.05 * W.hover('inst:' + o.id));
        // waiting to be checked in q2: chosen ones lift and bob
        const lifted = !a2 && draft.includes(o.id) ? 0.1 + 0.025 * Math.sin(t * 5 + i) : 0;
        // a hop when it plays
        const plays = [o.id === 'lute' ? lutePlays : null, pluckAt[o.id]].filter((x) => x != null && t >= x).pop();
        const hop = plays != null ? W.hop(t, plays, 0.45, [0, 0], [0, 0], 0.18)[1] : 0;
        o.inner.position.y = 0.12 + lifted + hop;
        // a wrong tap wobbles
        const wrongPick = a2 && a2.value.includes(o.id) && !PLUCK_ORDER.includes(o.id);
        o.inner.rotation.z = [a1, a3].reduce((w, a) => w + (a && !a.ok && a.value === o.id ? W.wobble(t, a.t + 0.1, 0.16) : 0), 0) + (wrongPick ? W.wobble(t, a2.t + 0.1, 0.16) : 0);
        // strings ring when plucked or bowed
        const v = Math.max(ring(t, plays), o.id === 'vielle' && sawFrom != null && t > sawFrom ? 0.6 * Math.abs(Math.sin(t * 40)) : 0, o.id === 'hurdy' && crankFrom != null && t > crankFrom ? 0.5 * Math.abs(Math.sin(t * 47)) : 0);
        o.strings.children.forEach((s) => { s.scale.x = s.scale.z = 1 + 1.6 * v; });
        // how it is played: a card rises once the right answer is out
        const up = o.id === 'vielle' ? sawFrom : o.id === 'hurdy' ? crankFrom : pluckAt[o.id] != null ? pluckAt[o.id] + 0.2 : null;
        const s = up == null ? 0 : K.spring(t - up, 2.0, 0.5);
        o.tag.visible = s > 0.001; o.tag.scale.setScalar(Math.max(0.001, s)); o.tag.position.y = 1.18 + 0.24 * Math.min(1, s);
      });

      // the bow hops from the bench onto the vielle, then saws back and forth across the strings
      const vx = X[3], vy = 0.12 + 0.25, vz = ZS + 0.13;
      if (bowAt == null || t < bowAt) { bow.position.set(BOW_REST[0], BOW_REST[1], BOW_REST[2]); bow.rotation.set(Math.PI / 2, 0, 0.1); }
      else {
        const h = W.hop(t, bowAt, 0.5, [BOW_REST[0], BOW_REST[2]], [vx, vz], 0.8), u = K.seg(t, bowAt, bowAt + 0.5, K.ease.inOut);
        const saw = sawFrom != null && t > sawFrom ? 0.14 * Math.sin((t - sawFrom) * 5.5) * K.seg(t, sawFrom, sawFrom + 0.2) : 0;
        bow.position.set(h[0] + saw * Math.cos(0.18), K.lerp(BOW_REST[1], vy, u) + h[1] - saw * Math.sin(0.18), h[2]);
        bow.rotation.set(K.lerp(Math.PI / 2, 0, u), 0, K.lerp(0.1, -0.18, u));
      }
      // the crank turns the wheel
      const turn = crankFrom != null && t > crankFrom ? (t - crankFrom) * 7 * K.seg(t, crankFrom, crankFrom + 0.4) : 0;
      crank.rotation.x = turn; wheel.rotation.x = turn;

      // the maker nods along once anything plays
      const play = [lutePlays, pluckAt.lute, bowAt].filter((x) => x != null && t > x).length;
      makerPeg.rotation.z = play ? 0.06 * Math.sin(t * 6) : 0.03 * Math.sin(t * 1.3);
      maker.rotation.y = -0.5;
      shopWin.emissiveIntensity = 0.3 + 2.2 * W.dusk(t);
    };
  },

  sound(k, q, a) {
    const pluck = (t, f, g = 0.12, pan = 0) => { k.tone(t, { f, type: 'triangle', dur: 0.55, gain: g, a: 0.002, pan, verb: 0.25 }); k.tone(t, { f, type: 'sine', detune: 1200, dur: 0.25, gain: g * 0.3, a: 0.002, pan }); };
    const bowed = (t, f, d, g = 0.05, pan = 0.2) => k.tone(t, { f, type: 'sawtooth', dur: d, gain: g, a: 0.09, hold: d * 0.7, filter: 'lowpass', f2: 1600, pan, verb: 0.3 });
    if (q.id === 'q1') { k.play('jump', a.t + 0.25, { gain: 0.25 }); ['D4', 'A4', 'D5', 'F5', 'E5', 'D5'].forEach((n, i) => pluck(a.t + 0.35 + i * 0.16, n, 0.12, -0.5)); }
    if (q.id === 'q2') {
      const t0 = a.t + 0.25;
      k.play('jump', t0, { gain: 0.22 }); ['D4', 'F4', 'A4'].forEach((n, i) => pluck(t0 + 0.05 + i * 0.1, n, 0.11, -0.5));                 // lute
      k.play('jump', t0 + 0.4, { gain: 0.22 }); ['D4', 'E4', 'F4', 'G4', 'A4', 'C5', 'D5'].forEach((n, i) => pluck(t0 + 0.45 + i * 0.05, n, 0.08, -0.2));   // harp: a sweep
      k.play('jump', t0 + 0.8, { gain: 0.22 }); ['A5', 'D6', 'A5', 'F5'].forEach((n, i) => pluck(t0 + 0.85 + i * 0.13, n, 0.07, 0.1));            // psaltery
      a.value.filter((id) => !q.answer.includes(id)).forEach(() => k.play('thud', a.t + 0.2, { gain: 0.3, f: 140 }));
    }
    if (q.id === 'q3') {
      const bt = a.t + 0.15;
      k.play('swish', bt, { gain: 0.3 }); k.play('tock', bt + 0.5, { gain: 0.35, f: 520 });
      ['D4', 'F4', 'E4', 'D4'].forEach((n, i) => bowed(bt + 0.5 + i * 0.45, n, 0.5, 0.05, 0.25));                                          // the vielle
      const ct = bt + 0.75;
      k.tone(ct, { f: 'D3', type: 'sawtooth', dur: 2.4, gain: 0.035, a: 0.2, hold: 1.8, filter: 'lowpass', f2: 700, pan: 0.6, verb: 0.3 });   // the hurdy-gurdy's drone
      ['A4', 'B4', 'A4', 'G4', 'A4'].forEach((n, i) => bowed(ct + 0.3 + i * 0.36, n, 0.38, 0.03, 0.6));
      for (let i = 0; i < 7; i++) k.play('tick', ct + i * 0.3, { gain: 0.12 });
    }
  },
});
