// Slide 2 "The medieval period: about 900 years" -- The Long Road.
// A wooden time rail runs across the front with four year flags on it (476, 800, c. 1025, c. 1200), a castle and a
// church behind it ("Castle and Church"). Answering q1 sends a pilgrim walking the whole rail and raises an
// ABOUT 900 YEARS card; q2 drops a crown on the 800 flag; q3 raises a Roman column at the rail's left end and a
// Renaissance dome at its right end. A wrong flag wobbles; the picture always ends with the right things in place.
BELL.game({
  slide: 2,
  word: 'MIDDLE AGES',
  title: 'The Long Road',
  from: 'The medieval period: about 900 years',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'The medieval period runs from c. 500 to 1400. About how long is that?',
      options: [{ id: 'y90', label: 'About 90 years' }, { id: 'y900', label: 'About 900 years' }, { id: 'y9000', label: 'About 9,000 years' }],
      answer: 'y900', explain: 'About 900 years, from c. 500 to 1400.' },
    { id: 'q2', kind: 'choose', prompt: 'When did this happen? Tap its year.', item: { text: 'Charlemagne crowned emperor' },
      options: [{ id: 'y476', label: '476' }, { id: 'y800', label: '800' }, { id: 'y1025', label: 'c. 1025' }, { id: 'y1200', label: 'c. 1200' }],
      answer: 'y800', pick: 'year', explain: 'Charlemagne was crowned emperor in 800.' },
    { id: 'q3', kind: 'choose', prompt: 'The Middle Ages are the time between…',
      options: [{ id: 'egypt', label: 'Ancient Egypt and ancient Greece' }, { id: 'rome', label: 'Ancient Rome and the Renaissance' }, { id: 'today', label: 'The Renaissance and today' }],
      answer: 'rome', explain: 'The time between ancient Rome and the Renaissance: Rome’s western empire fell in 476, and the Renaissance began about 1400.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // ---- castle (back left) and church (back right)
    const castle = W.group(sg, [-1.15, 0, -0.75], 0.15);
    W.plinth(castle, 1.2, 0.8, [0, 0, 0], PAL.stone[2]);
    W.box(castle, 0.7, 0.6, 0.5, PAL.stone[1], [0, 0.42, 0], 0.04);
    for (let i = 0; i < 4; i++) W.box(castle, 0.12, 0.1, 0.52, PAL.stone[1], [-0.29 + i * 0.193, 0.76, 0], 0.02);
    for (const s of [-1, 1]) { W.cyl(castle, 0.16, 0.17, 0.95, PAL.stone[1], [s * 0.42, 0.55, 0.02]); W.put(castle, new THREE.ConeGeometry(0.2, 0.32, 18), '#3f6f8a', [s * 0.42, 1.18, 0.02]); }
    W.put(castle, W.prism([[-0.12, 0], [0.12, 0], [0.12, 0.22], [0, 0.32], [-0.12, 0.22]], 0.03, 0.05, 0.015), PAL.wood, [0, 0.12, 0.25]);
    W.cyl(castle, 0.012, 0.012, 0.4, PAL.dark, [0.42, 1.5, 0.02]); const flag = W.box(castle, 0.2, 0.12, 0.015, PAL.accent, [0.53, 1.62, 0.02], 0.01);
    const castleWin = W.windowPane(castle, 0.1, 0.14, [-0.2, 0.5, 0.26], 0, PAL.stone[1]);
    const church = W.group(sg, [1.15, 0, -0.8], -0.15);
    W.plinth(church, 1.1, 0.8, [0, 0, 0], PAL.stone[2]);
    W.box(church, 0.62, 0.55, 0.55, PAL.cream, [-0.1, 0.4, 0], 0.04); W.put(church, W.gable(0.7, 0.32, 0.6, 0.04), PAL.brick, [-0.1, 0.67, 0]);
    W.box(church, 0.22, 0.95, 0.22, PAL.cream, [0.34, 0.6, 0.05], 0.03); W.put(church, new THREE.ConeGeometry(0.17, 0.38, 4), PAL.brick, [0.34, 1.26, 0.05], [0, Math.PI / 4, 0]);
    W.box(church, 0.04, 0.16, 0.03, PAL.mustard, [0.34, 1.53, 0.05], 0.01); W.box(church, 0.1, 0.035, 0.03, PAL.mustard, [0.34, 1.56, 0.05], 0.01);
    const churchWin = W.windowPane(church, 0.12, 0.2, [-0.1, 0.42, 0.29], 0, PAL.cream);

    // ---- the time rail and its four year flags
    const RZ = 0.78, FX = [-1.35, -0.45, 0.45, 1.35];
    W.box(sg, 3.7, 0.08, 0.14, PAL.wood, [0, 0.22, RZ], 0.03);
    for (const x of [-1.8, -0.9, 0, 0.9, 1.8]) W.box(sg, 0.08, 0.22, 0.1, PAL.wood, [x, 0.11, RZ], 0.02);
    for (const s of [-1, 1]) W.put(sg, new THREE.ConeGeometry(0.07, 0.16, 12), PAL.wood, [s * 1.9, 0.22, RZ], [0, 0, -s * Math.PI / 2]);
    const YEARS = [['y476', '476'], ['y800', '800'], ['y1025', 'c. 1025'], ['y1200', 'c. 1200']];
    const flags = YEARS.map(([id, label], i) => {
      const g = W.group(sg, [FX[i], 0.26, RZ]), inner = W.group(g);
      W.cyl(inner, 0.025, 0.025, 0.62, PAL.dark, [0, 0.31, 0]);
      W.plaque(inner, label, 0.66, 0.3, [0, 0.55, 0.05], { bg: ['#f6d9cf', PAL.cream, '#dfe9d0', '#dbe6ee'][i], k: 0.6 });
      W.pickable(W.hitbox(g, 0.72, 0.9, 0.5, [0, 0.4, 0.05]), 'year:' + id);
      return { id, g, inner };
    });
    // the crown that lands on 800
    const crown = W.group(sg);
    W.cyl(crown, 0.13, 0.12, 0.09, PAL.mustard, [0, 0.045, 0], null, 18);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; W.put(crown, new THREE.ConeGeometry(0.035, 0.09, 8), PAL.mustard, [Math.sin(a) * 0.11, 0.13, Math.cos(a) * 0.11]); }
    W.put(crown, new THREE.SphereGeometry(0.03, 10, 8), PAL.accent, [0, 0.05, 0.125]);
    // the pilgrim who walks the whole road
    const pilgrim = W.group(sg), pPeg = W.peg(pilgrim, '#7a5a3a', 'hair', 0.85);
    W.cyl(pPeg, 0.015, 0.015, 0.75, PAL.wood, [0.2, 0.35, 0.05]);
    // the ABOUT 900 YEARS card
    const span = W.plaque(sg, 'ABOUT 900 YEARS', 1.5, 0.32, [0, 1.25, 0.15], { bg: PAL.mustard, k: 0.56 });
    // the two ends: a Roman column (left) and a Renaissance dome (right), hidden until q3
    const rome = W.group(sg, [-2.12, 0, 0.55]);
    W.box(rome, 0.4, 0.08, 0.4, PAL.stone[1], [0, 0.04, 0], 0.02); W.cyl(rome, 0.12, 0.13, 0.85, PAL.cream, [0, 0.5, 0], null, 16);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; W.box(rome, 0.02, 0.82, 0.02, PAL.stone[1], [Math.sin(a) * 0.125, 0.5, Math.cos(a) * 0.125], 0.008); }
    W.box(rome, 0.36, 0.1, 0.36, PAL.stone[1], [0, 0.97, 0], 0.02);
    W.plaque(rome, 'ROME', 0.54, 0.26, [0, 0.2, 0.24], { bg: '#f6d9cf' });
    const ren = W.group(sg, [2.12, 0, 0.55]);
    W.cyl(ren, 0.24, 0.26, 0.4, PAL.cream, [0, 0.2, 0], null, 20);
    W.put(ren, new THREE.SphereGeometry(0.25, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), '#c4553f', [0, 0.4, 0]);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; W.put(ren, new THREE.TorusGeometry(0.25, 0.008, 4, 20, Math.PI / 2), PAL.cream, [0, 0.4, 0], [0, a, Math.PI / 2]); }
    W.cyl(ren, 0.05, 0.06, 0.14, PAL.cream, [0, 0.69, 0]); W.put(ren, new THREE.SphereGeometry(0.04, 10, 8), PAL.mustard, [0, 0.8, 0]);
    W.plaque(ren, 'RENAISSANCE', 0.74, 0.26, [0, 0.2, 0.3], { bg: '#dfe9d0', k: 0.44 });
    W.tree(sg, -0.15, -0.95, 0.6, 'pale');

    return (t, A) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
      flags.forEach((f) => {
        f.g.scale.setScalar(1 + 0.05 * W.hover('year:' + f.id));
        f.inner.rotation.z = a2 && !a2.ok && a2.value === f.id ? W.wobble(t, a2.t + 0.05, 0.2) : 0;
      });
      // q1: the pilgrim walks the whole road, and the span card springs up
      const walk = a1 ? K.seg(t, a1.t + 0.2, a1.t + 1.9, K.ease.inOut) : 0;
      pilgrim.position.set(K.lerp(-1.6, 1.55, walk), 0.04 * Math.abs(Math.sin(walk * 40)), K.lerp(0.4, 0.3, walk)); pilgrim.rotation.y = walk > 0 && walk < 1 ? Math.PI / 2 : -0.3;
      const s1 = a1 ? K.spring(t - a1.t - 0.3, 2.0, 0.5) : 0; span.visible = s1 > 0.001; span.scale.setScalar(Math.max(0.001, s1));
      // q2: the crown hops from the castle door onto the 800 flag
      const top = [FX[1], 1.0, RZ + 0.02];
      if (!a2 || t < a2.t + 0.2) crown.visible = false;
      else { const h = W.hop(t, a2.t + 0.2, 0.6, [-1.15, -0.2], [top[0], top[2]], 1.1), u = K.seg(t, a2.t + 0.2, a2.t + 0.8); crown.visible = true; crown.position.set(h[0], K.lerp(0.1, top[1], u) + h[1], h[2]); crown.rotation.y = (t - a2.t) * 2; }
      // q3: the two ends rise out of the ground
      const up = a3 ? K.spring(t - a3.t - 0.2, 1.8, 0.55) : 0, up2 = a3 ? K.spring(t - a3.t - 0.6, 1.8, 0.55) : 0;
      rome.visible = up > 0.001; rome.scale.set(1, Math.max(0.001, up), 1); ren.visible = up2 > 0.001; ren.scale.set(1, Math.max(0.001, up2), 1);
      flag.rotation.y = 0.2 * Math.sin(t * 3);
      const glow = W.dusk(t); castleWin.emissiveIntensity = 0.3 + 2.2 * glow; churchWin.emissiveIntensity = 0.3 + 2.2 * glow;
    };
  },

  sound(k, q, a) {
    if (q.id === 'q1') { for (let i = 0; i < 9; i++) k.play('tock', a.t + 0.25 + i * 0.18, { gain: 0.2, f: 480 + (i % 2) * 60 }); k.play('ding', a.t + 0.35, { gain: 0.35, f: 'G5' }); }
    if (q.id === 'q2') { k.play('swish', a.t + 0.2, { gain: 0.3 }); ['C5', 'E5', 'G5', 'C6'].forEach((n, i) => k.tone(a.t + 0.8 + i * 0.13, { f: n, type: 'sawtooth', dur: i === 3 ? 0.6 : 0.14, gain: 0.05, filter: 'lowpass', f2: 2200, verb: 0.3 })); }
    if (q.id === 'q3') { k.play('thud', a.t + 0.25, { gain: 0.35, f: 120 }); k.play('thud', a.t + 0.65, { gain: 0.35, f: 150 });
      [['C4', 'G4', 'C5'], ['F4', 'A4', 'C5', 'F5']].forEach((ch, j) => ch.forEach((n) => k.tone(a.t + 0.3 + j * 0.5, { f: n, type: 'triangle', dur: 0.9, gain: 0.04, a: 0.03, verb: 0.4 }))); }
  },
});
