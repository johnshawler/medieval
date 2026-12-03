// Slide 5 "Guido of Arezzo made music readable" -- Guido's Lines.
// A big board stands at the back with six rough squiggles on it (the old signs that showed only the shape of a tune).
// Guido, a monk with a pointer, stands beside it; three pupils sit on a bench in front. q1: Guido sings and the notes
// fly to the pupils' ears (learning by ear). q2: four staff lines draw across the board and the squiggles drop onto
// exact lines and spaces. q3: the six notes light up in turn as the syllables UT RE MI FA SOL LA appear under them,
// sung up the scale. A wrong answer makes the board wobble.
BELL.game({
  slide: 5,
  word: 'GUIDO',
  title: 'Guido’s Lines',
  from: 'Guido of Arezzo made music readable',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Before Guido (before c. 1025), how did singers learn chants?',
      options: [{ id: 'print', label: 'From printed books' }, { id: 'ear', label: 'By ear' }, { id: 'rec', label: 'From recordings' }],
      answer: 'ear', explain: 'By ear: singers memorized hundreds of chants. Written signs showed only the rough shape of a tune.' },
    { id: 'q2', kind: 'choose', prompt: 'Guido’s staff fixed each exact pitch on lines and spaces. How many lines did it have?',
      options: [{ id: '3', label: '3 lines' }, { id: '4', label: '4 lines' }, { id: '5', label: '5 lines' }],
      answer: '4', explain: '4 lines then. We use 5 lines today.' },
    { id: 'q3', kind: 'type', prompt: 'Guido’s note names: ut, re, mi, fa, ___, la. Type the missing one.', answer: 'sol', accept: ['so', 'soh'], placeholder: 'Type the syllable',
      explain: 'Ut, re, mi, fa, sol, la. Guido’s syllables grew into do–re–mi.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // ---- the board
    const board = W.group(sg, [-0.35, 0, -0.6], 0.06), face = W.group(board);
    for (const x of [-0.95, 0.95]) W.cyl(board, 0.04, 0.05, 0.7, PAL.wood, [x, 0.35, -0.02]);
    W.box(face, 2.1, 1.27, 0.08, PAL.wood, [0, 1.15, 0], 0.04); W.box(face, 1.98, 1.15, 0.05, PAL.cream, [0, 1.15, 0.035], 0.02);
    const LY = [0.95, 1.12, 1.29, 1.46];                     // the four staff lines
    const lines = LY.map((y) => W.box(face, 1.8, 0.034, 0.012, '#c4553f', [0, y, 0.065], 0.008));
    lines.forEach((l) => { l.geometry.translate(0.9, 0, 0); l.position.x = -0.9; });
    const NX = [-0.7, -0.42, -0.14, 0.14, 0.42, 0.7], NY = [0.95, 1.035, 1.12, 1.205, 1.29, 1.375];
    const ROUGH = [[1.1, 0.5], [1.3, -0.4], [1.05, 0.9], [1.4, 0.2], [1.15, -0.7], [1.45, 0.6]];   // where each squiggle floats before the staff
    const notes = NX.map((x, i) => {
      const g = W.group(face, [x, ROUGH[i][0], 0.08]);
      const sq = W.box(g, 0.2, 0.05, 0.015, PAL.dark, [0, 0, 0], 0.016); sq.rotation.z = ROUGH[i][1];
      const head = W.box(g, 0.14, 0.1, 0.02, PAL.dark, [0, 0, 0.005], 0.016);
      const lit = W.lampPaint(PAL.dark, PAL.mustard); const glow = W.put(g, new THREE.CircleGeometry(0.09, 18), lit, [0, 0, 0.018], null, false);
      return { g, sq, head, lit, glow };
    });
    const SYL = ['UT', 'RE', 'MI', 'FA', 'SOL', 'LA'].map((s, i) => W.plaque(face, s, 0.27, 0.27, [NX[i], 0.74, 0.07], { bg: i === 4 ? PAL.mustard : PAL.cream, k: 0.5 }));

    // ---- Guido with a pointer, and the pupils on a bench
    const guido = W.group(sg, [1.05, 0, -0.25]), gp = W.peg(guido, '#4e5f7a', null, 1.05); guido.rotation.y = -0.7;
    W.put(gp, new THREE.SphereGeometry(0.165, 20, 10, 0, 7, 0, 1.7), '#4e5f7a', [0, 0.6, -0.03], [-0.5, 0, 0]);
    const gMouth = W.put(gp, new THREE.SphereGeometry(0.035, 12, 8), PAL.dark, [0, 0.55, 0.14], null, false); gMouth.scale.set(1, 0.6, 0.4);
    const pointer = W.group(gp, [0.14, 0.35, 0.08]); W.cyl(pointer, 0.012, 0.012, 0.75, PAL.wood, [0, 0.37, 0]);
    W.box(gp, 0.18, 0.22, 0.06, '#7a2e2e', [-0.1, 0.25, 0.15], 0.02);   // his book
    W.box(sg, 1.9, 0.06, 0.28, PAL.wood, [-0.5, 0.26, 0.75], 0.02); for (const x of [-1.3, 0.3]) W.box(sg, 0.06, 0.26, 0.22, PAL.wood, [x, 0.13, 0.75], 0.02);
    const PX = [-1.15, -0.5, 0.15];
    const pupils = PX.map((x, i) => { const g = W.group(sg, [x, 0.12, 0.75]); W.peg(g, [PAL.rose, PAL.sky, PAL.mustard][i], ['bob', 'cap', 'hair'][i], 0.78); g.rotation.y = Math.PI * 0.8; return g; });
    const fly = [0, 1, 2].map(() => { const n = W.group(sg); W.put(n, new THREE.SphereGeometry(0.04, 10, 8), PAL.dark); W.box(n, 0.012, 0.13, 0.012, PAL.dark, [0.035, 0.065, 0], 0.004); return n; });
    W.tree(sg, 1.7, -0.9, 0.7, 'pale');

    return (t, A) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
      face.rotation.z = [a1, a2, a3].reduce((w, a) => w + (a && !a.ok ? W.wobble(t, a.t + 0.05, 0.05) : 0), 0);
      // q1: Guido sings, and three notes fly to the pupils one by one
      const sing1 = a1 && t > a1.t + 0.2 && t < a1.t + 2.0;
      fly.forEach((n, i) => {
        const t0 = a1 ? a1.t + 0.3 + i * 0.4 : null, u = t0 == null ? -1 : (t - t0) / 0.8;
        n.visible = u >= 0 && u <= 1; if (!n.visible) return;
        n.position.set(K.lerp(0.95, PX[i], u), 1.0 + 0.35 * Math.sin(Math.PI * u), K.lerp(-0.15, 0.75, u)); n.scale.setScalar(0.7 + 0.5 * Math.sin(Math.PI * u));
      });
      pupils.forEach((p, i) => { const t0 = a1 ? a1.t + 1.1 + i * 0.4 : null; p.position.y = 0.12 + (t0 != null ? 0.12 * W.bump(t, t0, 0.3) : 0); });
      // q2: four lines draw across the board, then the squiggles snap onto exact pitches
      const draw = (i) => (a2 ? K.seg(t, a2.t + 0.15 + i * 0.2, a2.t + 0.45 + i * 0.2, K.ease.out) : 0);
      lines.forEach((l, i) => { const d = draw(i); l.visible = d > 0.001; l.scale.x = Math.max(0.001, d); });
      notes.forEach((n, i) => {
        const snap = a2 ? K.spring(t - a2.t - 1.1 - i * 0.06, 2.4, 0.5) : 0;
        n.g.position.y = K.lerp(ROUGH[i][0], NY[i], Math.min(1.05, snap)); n.sq.visible = snap < 0.5; n.head.visible = snap >= 0.5;
        // q3: each note lights in turn, up the scale
        const on = a3 ? a3.t + 0.3 + i * 0.32 : null, lit = on != null && t > on ? Math.exp(-(t - on) * 3) : 0;
        n.lit.emissiveIntensity = 2.5 * lit; n.glow.visible = lit > 0.02; n.g.scale.setScalar(1 + 0.3 * lit);
      });
      SYL.forEach((p, i) => { const s = a3 ? K.spring(t - a3.t - 0.3 - i * 0.32, 2.2, 0.5) : 0; p.visible = s > 0.001; p.scale.setScalar(Math.max(0.001, s)); });
      // Guido points along the board and sings with each step
      const sing3 = a3 && t > a3.t + 0.3 && t < a3.t + 2.3;
      gMouth.visible = (sing1 || sing3) && Math.floor(t * 4) % 2 === 0;
      const at = a3 ? K.clamp((t - a3.t - 0.3) / 1.9) : a2 ? K.clamp((t - a2.t - 0.15) / 0.8) : 0;
      pointer.rotation.z = 0.5 + 0.5 * at; pointer.rotation.x = -0.2;
    };
  },

  sound(k, q, a) {
    const voice = (t, f, d, g, pan) => { k.tone(t, { f, dur: d, gain: g, a: 0.04, hold: d * 0.5, pan, verb: 0.5 }); k.tone(t, { f, detune: 7, dur: d, gain: g * 0.6, a: 0.05, hold: d * 0.5, pan, verb: 0.5 }); };
    if (q.id === 'q1') { ['E4', 'G4', 'A4', 'G4', 'E4'].forEach((n, i) => voice(a.t + 0.25 + i * 0.28, n, 0.32, 0.06, 0.4)); [0, 1, 2].forEach((i) => k.play('pop', a.t + 1.1 + i * 0.4, { gain: 0.2 })); }
    if (q.id === 'q2') { for (let i = 0; i < 4; i++) k.play('swish', a.t + 0.15 + i * 0.2, { gain: 0.18, dur: 0.25 }); for (let i = 0; i < 6; i++) k.play('click', a.t + 1.15 + i * 0.06, { gain: 0.25 }); }
    if (q.id === 'q3') ['C4', 'D4', 'E4', 'F4', 'G4', 'A4'].forEach((n, i) => { voice(a.t + 0.3 + i * 0.32, n, 0.34, 0.07, 0.2); k.play('ding', a.t + 0.3 + i * 0.32, { gain: 0.08, f: n.replace('4', '6') }); });
  },
});
