// Slide 4 "Gregorian chant: one melody, many voices" -- The Chant Cloister.
// A cloister arcade at the back with a big chant book on a lectern. Four monks stand on a step; a pope in a tall
// mitre waits on the right, and a white dove sits on a post. A cart with a drum and a little harp stands at the front.
// q1: the book opens on its LATIN page. q2: the cart of instruments rolls away and the monks sing one line together
// (the same notes rise from every mouth). q3: the dove flies to the pope's shoulder (the legend of Pope Gregory I).
// A wrong answer makes the lectern wobble.
BELL.game({
  slide: 4,
  word: 'CHANT',
  title: 'The Chant Cloister',
  from: 'Gregorian chant: one melody, many voices',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Gregorian chant is sung in which language?',
      options: [{ id: 'fr', label: 'French' }, { id: 'latin', label: 'Latin' }, { id: 'de', label: 'German' }],
      answer: 'latin', explain: 'Latin: monks and nuns sang chant at daily prayer.' },
    { id: 'q2', kind: 'pick', count: 2, prompt: 'Which 2 describe Gregorian chant? Tap two, then Check.',
      options: [{ id: 'one', label: 'One melody' }, { id: 'drum', label: 'A steady drumbeat' }, { id: 'voices', label: 'Voices only' }, { id: 'harm', label: 'Harmony parts' }],
      answer: ['one', 'voices'], explain: 'One melody, voices only: no instruments, no harmony, and no steady beat. That is monophony.' },
    { id: 'q3', kind: 'choose', prompt: 'Who is Gregorian chant named for?',
      options: [{ id: 'guido', label: 'Guido of Arezzo' }, { id: 'charl', label: 'Charlemagne' }, { id: 'greg', label: 'Pope Gregory I' }],
      answer: 'greg', explain: 'Pope Gregory I (pope 590–604). Legend says a dove sang the chants into his ear.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // ---- the cloister arcade at the back
    const arc = W.group(sg, [-0.55, 0, -0.85], 0.05);
    W.plinth(arc, 2.6, 0.55, [0, 0, 0], PAL.stone[2]);
    W.box(arc, 2.5, 0.12, 0.4, PAL.stone[1], [0, 1.0, 0], 0.03); W.put(arc, W.gable(2.6, 0.3, 0.5, 0.04), PAL.brick, [0, 1.06, -0.02]);
    for (let i = 0; i < 5; i++) W.cyl(arc, 0.06, 0.07, 0.86, PAL.cream, [-1.1 + i * 0.55, 0.53, 0.08], null, 14);
    for (let i = 0; i < 4; i++) { const a = W.put(arc, new THREE.TorusGeometry(0.22, 0.05, 6, 20, Math.PI), PAL.cream, [-0.825 + i * 0.55, 0.78, 0.08]); a.scale.y = 0.8; }
    W.box(arc, 2.45, 0.85, 0.05, '#8c8178', [0, 0.52, -0.12], 0.02);
    W.tree(sg, 1.55, -1.0, 0.7, 'fir');

    // ---- the lectern and the big chant book
    const lect = W.group(sg, [-0.05, 0, -0.15]), lt = W.group(lect);
    W.cyl(lt, 0.18, 0.22, 0.06, PAL.wood, [0, 0.03, 0]); W.cyl(lt, 0.045, 0.05, 0.62, PAL.wood, [0, 0.36, 0]);
    const desk = W.group(lt, [0, 0.7, 0]); desk.rotation.x = 0.55; W.box(desk, 0.62, 0.04, 0.42, PAL.wood, [0, 0, 0], 0.015);
    W.box(desk, 0.27, 0.05, 0.38, '#7a2e2e', [-0.15, 0.04, 0], 0.012);
    const cover = W.group(desk, [0.0, 0.05, 0]), coverIn = W.group(cover); W.box(coverIn, 0.27, 0.03, 0.38, '#7a2e2e', [0.15, 0, 0], 0.012); W.box(coverIn, 0.08, 0.01, 0.12, PAL.mustard, [0.15, 0.02, 0], 0.004);
    W.box(desk, 0.26, 0.02, 0.36, '#fbf3e2', [0.15, 0.04, 0], 0.008); for (let i = 0; i < 4; i++) W.box(desk, 0.18, 0.006, 0.012, PAL.dark, [0.15, 0.055, -0.12 + i * 0.08], 0.003);
    const latin = W.plaque(sg, 'LATIN', 0.7, 0.28, [-0.05, 1.3, -0.12], { bg: PAL.mustard, k: 0.6 });
    for (let i = 0; i < 3; i++) W.box(desk, 0.2, 0.008, 0.012, '#c4553f', [-0.15, 0.07, -0.1 + i * 0.09], 0.003);

    // ---- the monks on a step
    W.plinth(sg, 2.1, 0.55, [-0.95, 0, 0.45], PAL.stone[2]);
    const MX = [-1.7, -1.2, -0.7, -0.2];
    const monks = MX.map((x, i) => {
      const g = W.group(sg, [x, 0.12, 0.45]), c = ['#5b4a6e', '#6a5040', '#4e5f7a', '#5b4a6e'][i], p = W.peg(g, c, null, 0.95);
      W.put(p, new THREE.SphereGeometry(0.165, 20, 10, 0, 7, 0, 1.7), c, [0, 0.6, -0.03], [-0.5, 0, 0]);
      const mouth = W.put(p, new THREE.SphereGeometry(0.035, 12, 8), PAL.dark, [0, 0.55, 0.14], null, false); mouth.scale.set(1, 0.6, 0.4);
      g.rotation.y = 0.35;
      return { g, p, mouth };
    });
    const H = [0, 1, 2, 2, 1, 3, 2, 1, 0];   // the one line every monk sings
    const notes = MX.map(() => [0, 1, 2].map(() => { const n = W.group(sg); W.put(n, new THREE.SphereGeometry(0.035, 10, 8), PAL.dark); return n; }));

    // ---- the pope, the dove and its post
    const pope = W.group(sg, [1.25, 0, 0.1]), pp = W.peg(pope, PAL.cream, null, 1.0); pope.rotation.y = -0.45;
    W.put(pp, new THREE.ConeGeometry(0.13, 0.36, 4), PAL.cream, [0, 0.86, 0], [0, Math.PI / 4, 0]); W.box(pp, 0.04, 0.26, 0.02, PAL.mustard, [0, 0.82, 0.075], 0.01);
    W.box(pp, 0.36, 0.06, 0.2, PAL.mustard, [0, 0.38, 0.02], 0.02);
    W.cyl(pope, 0.018, 0.018, 1.25, PAL.mustard, [0.25, 0.62, 0.05]); W.put(pope, new THREE.TorusGeometry(0.07, 0.016, 6, 16, Math.PI * 1.4), PAL.mustard, [0.2, 1.27, 0.05]);
    const post = [1.85, -0.45]; W.cyl(sg, 0.03, 0.035, 0.9, PAL.wood, [post[0], 0.45, post[1]]); W.box(sg, 0.2, 0.04, 0.1, PAL.wood, [post[0], 0.92, post[1]], 0.01);
    const dove = W.group(sg), dv = W.group(dove);
    { const b = W.put(dv, new THREE.SphereGeometry(0.075, 14, 10), '#ffffff', [0, 0.07, 0]); b.scale.set(1.5, 0.95, 1); W.put(dv, new THREE.SphereGeometry(0.05, 12, 8), '#ffffff', [0.1, 0.13, 0]);
      W.put(dv, new THREE.ConeGeometry(0.015, 0.04, 6), PAL.mustard, [0.155, 0.13, 0], [0, 0, -Math.PI / 2]); W.put(dv, new THREE.SphereGeometry(0.01, 6, 4), PAL.dark, [0.12, 0.145, 0.04], null, false); }
    const wings = [-1, 1].map((s) => { const w = W.group(dv, [0, 0.1, s * 0.05]); W.box(w, 0.14, 0.02, 0.12, '#ffffff', [0, 0, s * 0.06], 0.01); return { w, s }; });

    // ---- the instrument cart at the front right
    const cart = W.group(sg, [0.75, 0, 0.85]);
    W.box(cart, 0.7, 0.08, 0.42, PAL.wood, [0, 0.2, 0], 0.02); for (const x of [-0.25, 0.25]) W.cyl(cart, 0.11, 0.11, 0.05, PAL.dark, [x, 0.11, 0.23], [Math.PI / 2, 0, 0], 16);
    const cw = [-0.25, 0.25].map((x) => W.cyl(cart, 0.11, 0.11, 0.05, PAL.dark, [x, 0.11, -0.23], [Math.PI / 2, 0, 0], 16));
    W.cyl(cart, 0.13, 0.13, 0.17, '#c4553f', [-0.15, 0.33, 0], null, 18); W.cyl(cart, 0.132, 0.132, 0.02, PAL.cream, [-0.15, 0.42, 0], null, 18);
    { const hp = W.group(cart, [0.17, 0.24, 0]); W.box(hp, 0.07, 0.5, 0.07, '#7a4426', [-0.08, 0.25, 0], 0.02, [0, 0, 0.2]); W.box(hp, 0.3, 0.06, 0.06, '#7a4426', [0.03, 0.47, 0], 0.02, [0, 0, -0.3]); W.box(hp, 0.06, 0.42, 0.06, '#7a4426', [0.14, 0.24, 0], 0.02);
      for (let i = 0; i < 4; i++) W.cyl(hp, 0.006, 0.006, 0.3 - i * 0.04, '#3a2a22', [-0.03 + i * 0.045, 0.22, 0], null, 5); }

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
      // q1: the book's cover swings open on the LATIN page
      const open = a1 ? K.spring(t - a1.t - 0.2, 1.6, 0.6) : 0;
      cover.rotation.z = Math.PI * Math.min(1, open);
      const s1 = a1 ? K.spring(t - a1.t - 0.6, 2.0, 0.5) : 0; latin.visible = s1 > 0.001; latin.scale.setScalar(Math.max(0.001, s1));
      lt.rotation.z = [a1, a3].reduce((w, a) => w + (a && !a.ok ? W.wobble(t, a.t + 0.05, 0.14) : 0), 0) + (a2 && !a2.ok ? W.wobble(t, a2.t + 0.05, 0.14) : 0);
      // q2: the cart rolls off to the right and sinks away; the monks sing one line together
      const roll = a2 ? K.seg(t, a2.t + 0.2, a2.t + 1.4, K.ease.in) : 0;
      cart.position.x = 0.75 + 1.3 * roll; cart.visible = roll < 0.99; cart.scale.setScalar(Math.max(0.001, 1 - K.seg(roll, 0.6, 1)));
      cw.forEach((w) => { w.rotation.y = -roll * 12; });
      const singFrom = a2 ? a2.t + 0.5 : null, step = singFrom == null || t < singFrom ? -1 : Math.floor((t - singFrom) / 0.3);
      monks.forEach((m, i) => {
        const sing = step >= 0; m.mouth.visible = sing && step % 2 === 0; m.p.rotation.x = sing ? -0.05 * (step % 2) : 0;
        notes[i].forEach((n, j) => {
          const k0 = step - j; n.visible = sing && k0 >= 0 && t - singFrom < 3.4;
          if (!n.visible) return; const u = ((t - singFrom) / 0.3 - (step - j)) / 3 + j / 3;
          n.position.set(MX[i] + 0.2, 0.95 + 0.1 * H[(step - j + 90) % H.length] + 0.15 * j, 0.5);
          n.scale.setScalar(Math.max(0.001, 1 - u * 0.5));
        });
      });
      // q3: the dove flies from its post to the pope's shoulder
      const from = [post[0], 0.94, post[1]], to = [1.25 + 0.16, 0.88, 0.12];
      const fly = a3 ? K.seg(t, a3.t + 0.2, a3.t + 1.1, K.ease.inOut) : 0;
      dove.position.set(K.lerp(from[0], to[0], fly), K.lerp(from[1], to[1], fly) + 0.45 * Math.sin(Math.PI * fly), K.lerp(from[2], to[2], fly));
      dove.rotation.y = fly > 0 && fly < 1 ? Math.PI * 0.75 : fly >= 1 ? Math.PI * 0.85 : Math.PI;
      const flap = fly > 0 && fly < 1 ? Math.sin(t * 30) : 0.1 * Math.sin(t * 2);
      wings.forEach(({ w, s }) => { w.rotation.x = s * (0.2 + 0.9 * flap); });
      pp.rotation.z = a3 && t > a3.t + 1.1 ? 0.07 * Math.sin((t - a3.t) * 3) : 0;
    };
  },

  sound(k, q, a) {
    const voice = (t, f, d, g, pan) => { k.tone(t, { f, dur: d, gain: g, a: 0.05, hold: d * 0.5, pan, verb: 0.6 }); k.tone(t, { f, detune: 8, dur: d, gain: g * 0.6, a: 0.06, hold: d * 0.5, pan, verb: 0.6 }); };
    const LINE = ['D4', 'E4', 'F4', 'F4', 'E4', 'G4', 'F4', 'E4', 'D4'];
    if (q.id === 'q1') { k.play('swish', a.t + 0.2, { gain: 0.35 }); k.play('thud', a.t + 0.55, { gain: 0.2, f: 180 }); ['D4', 'F4', 'E4'].forEach((n, i) => voice(a.t + 0.8 + i * 0.3, n, 0.36, 0.05, -0.3)); }
    if (q.id === 'q2') {
      for (let i = 0; i < 6; i++) k.play('tock', a.t + 0.25 + i * 0.16, { gain: 0.12, f: 300 });
      LINE.forEach((n, i) => [-0.6, -0.3, 0, 0.2].forEach((pan, j) => voice(a.t + 0.5 + i * 0.3, n, 0.34, 0.025, pan + j * 0.01)));
      a.value.filter((id) => !q.answer.includes(id)).forEach(() => k.play('thud', a.t + 0.1, { gain: 0.3, f: 140 }));
    }
    if (q.id === 'q3') {
      for (let i = 0; i < 4; i++) k.play('swish', a.t + 0.2 + i * 0.2, { gain: 0.12, dur: 0.15 });
      [0, 0.35].forEach((d) => k.tone(a.t + 1.15 + d, { f: [[0, 'E5'], [0.12, 'C5'], [0.3, 'D5']], type: 'sine', dur: 0.32, gain: 0.06, verb: 0.3 }));   // the dove coos
      ['D4', 'F4', 'G4', 'F4'].forEach((n, i) => voice(a.t + 1.0 + i * 0.25, n, 0.3, 0.03, 0.4));
    }
  },
});
