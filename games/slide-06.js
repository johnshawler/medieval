// Slide 6 "Polyphony: new melodies layered on chant" -- Stack the Voices.
// A choir step in front of a big score board, Notre Dame behind. One monk sings one line of chant. Each answer adds
// what the slide's next step adds: the name of the single line, a second voice moving with the chant (organum),
// then two more voices with melodies of their own (polyphony, as at Notre Dame). The board always ends with the
// right rows, whatever was answered; a wrong answer makes the board wobble.
BELL.game({
  slide: 6,
  word: 'NOTRE DAME',
  title: 'Stack the Voices',
  from: 'Polyphony: new melodies layered on chant',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Chant alone, c. 500–900: one line for everyone. What is that called?', options: [{ id: 'mono', label: 'Monophony' }, { id: 'poly', label: 'Polyphony' }, { id: 'org', label: 'Organum' }], answer: 'mono', explain: 'One line for everyone is monophony.' },
    { id: 'q2', kind: 'choose', prompt: 'From c. 900, a second voice travels along with the chant. What is it called?', options: [{ id: 'est', label: 'Estampie' }, { id: 'org', label: 'Organum' }, { id: 'mot', label: 'Motet' }], answer: 'org', explain: 'Organum: a second voice travels along with the chant.' },
    { id: 'q3', kind: 'type', prompt: 'At Notre Dame, Paris, Pérotin wrote for 3 and 4 voices. Two or more different melodies at the same time is called…', answer: 'polyphony', placeholder: 'Type the word', explain: 'Polyphony: two or more different melodies at the same time.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // ---- Notre Dame, Paris: a low west front with two square towers and a rose window
    const nd = W.group(sg, [1.3, 0, -0.75], -0.25);
    W.plinth(nd, 1.5, 0.8, [0, 0, 0], PAL.stone[2]);
    W.box(nd, 0.62, 0.95, 0.55, PAL.stone[1], [0, 0.55, 0], 0.05);
    for (const s of [-1, 1]) { W.box(nd, 0.4, 1.45, 0.6, PAL.stone[1], [s * 0.5, 0.8, 0], 0.05); W.box(nd, 0.44, 0.06, 0.64, PAL.cream, [s * 0.5, 1.55, 0], 0.02); }
    const rose = W.lampPaint('#7a5a2e', PAL.lampGlow); W.put(nd, new THREE.CircleGeometry(0.17, 32), rose, [0, 0.78, 0.281], null, false);
    W.put(nd, new THREE.TorusGeometry(0.17, 0.025, 8, 32), PAL.cream, [0, 0.78, 0.282]);
    for (const x of [-0.5, 0, 0.5]) { const d = W.prism([[-0.11, 0], [0.11, 0], [0.11, 0.2], [0, 0.32], [-0.11, 0.2]], 0.03, 0.05, 0.015); W.put(nd, d, PAL.slate, [x, 0.08, 0.29]); }
    const towerWin = [-1, 1].map((s) => W.windowPane(nd, 0.12, 0.3, [s * 0.5, 1.2, 0.31], 0, PAL.stone[1]));

    // ---- the score board: one row of notes per voice
    const BX = -0.65, BZ = -0.55;
    const board = W.group(sg, [BX, 0, BZ], 0.08), face = W.group(board, [0, 0, 0]);
    for (const x of [-0.8, 0.8]) W.cyl(board, 0.04, 0.05, 0.6, PAL.wood, [x, 0.3, -0.02]);
    W.box(face, 1.9, 1.05, 0.08, PAL.wood, [0, 1.08, 0], 0.04); W.box(face, 1.78, 0.93, 0.05, PAL.cream, [0, 1.08, 0.035], 0.02);
    const ROWS = [
      { c: PAL.dark, h: [0, 1, 1, 2, 1, 0, 1, 2, 2, 1, 0, 0] },
      { c: '#c4553f', h: [0, 1, 1, 2, 1, 0, 1, 2, 2, 1, 0, 0] },        // organum: the same shape, moving with the chant
      { c: PAL.slate, h: [2, 0, 1, 3, 2, 3, 1, 0, 2, 3, 1, 2] },
      { c: '#d9952a', h: [1, 3, 2, 0, 1, 2, 3, 1, 0, 2, 1, 3] },
    ];
    const RY = [0.72, 0.95, 1.18, 1.41], notes = ROWS.map((r, j) => r.h.map((h, i) => W.box(face, 0.085, 0.07, 0.02, r.c, [-0.72 + i * 0.13, RY[j] - 0.04 + h * 0.035, 0.07], 0.01)));
    const terms = ['MONOPHONY', 'ORGANUM', 'POLYPHONY'].map((s, i) => { const p = W.plaque(face, s, 1.1, 0.28, [0, 1.76, 0.04], { bg: [PAL.cream, '#f6d9cf', PAL.mustard][i], fg: PAL.dark, k: 0.6 }); return p; });

    // ---- the choir: four monks on a step; the first sings from the start, the others hop in
    W.plinth(sg, 3.6, 0.7, [-0.35, 0, 0.85], PAL.stone[2]);
    const SX = [-1.7, -0.85, 0, 0.85], WAIT = [[2.15, 1.25], [2.45, 0.8], [2.1, 0.45]];
    const monks = SX.map((x, i) => {
      const g = W.group(sg, [x, 0.12, 0.85]), p = W.peg(g, ['#5b4a6e', '#6a5040', '#4e5f7a', '#5b4a6e'][i], null, 1.15);
      W.put(p, new THREE.SphereGeometry(0.165, 20, 10, 0, 7, 0, 1.7), ['#5b4a6e', '#6a5040', '#4e5f7a', '#5b4a6e'][i], [0, 0.6, -0.03], [-0.5, 0, 0]);   // a hood
      const mouth = W.put(p, new THREE.SphereGeometry(0.035, 12, 8), PAL.dark, [0, 0.55, 0.14], null, false); mouth.scale.set(1, 0.6, 0.4);
      return { g, p, mouth };
    });
    const Q = this.questions;

    return (t, A) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
      // how many voices are singing, and when each joined (the right answer always arrives)
      const joinAt = [-1e9, a2 ? a2.t + 0.1 : null, a3 ? a3.t + 0.1 : null, a3 ? a3.t + 0.4 : null];
      monks.forEach((m, i) => {
        const j = joinAt[i];
        if (j == null || t < j) { const w = WAIT[i - 1]; m.g.position.set(w[0], 0, w[1]); m.g.rotation.y = -0.6; m.g.visible = true; m.mouth.visible = false; return; }
        const h = W.hop(t, j, 0.55, i ? WAIT[i - 1] : [SX[i], 0.85], [SX[i], 0.85], 0.5);
        m.g.position.set(h[0], (i ? 0.12 * K.seg(t, j + 0.3, j + 0.55) : 0.12) + h[1], h[2]); m.g.rotation.y = i ? -0.6 * (1 - K.seg(t, j, j + 0.4)) : 0;
        const sing = t > j + 0.6, beat = Math.floor((t * 2.2 + i * (a3 && t > a3.t ? 0.37 : 0)) % 2);
        m.mouth.visible = sing && beat === 0; m.p.rotation.x = sing ? -0.06 * beat : 0; m.g.scale.y = 1 + h[3];
      });
      // the rows of notes write themselves across the board as each voice joins
      const rowAt = [-1e9, joinAt[1] && joinAt[1] + 0.5, joinAt[2] && joinAt[2] + 0.5, joinAt[3] && joinAt[3] + 0.5];
      notes.forEach((row, j) => row.forEach((n, i) => { const s = rowAt[j] == null ? 0 : K.clamp((t - rowAt[j] - i * 0.06) / 0.12); n.scale.setScalar(Math.max(0.001, s)); n.visible = s > 0; }));
      // the word for each step flips up once it is answered; only the newest shows
      const shown = a3 && t > a3.t + 0.9 ? 2 : a2 && t > a2.t + 0.9 ? 1 : a1 && t > a1.t + 0.3 ? 0 : -1;
      terms.forEach((p, i) => { p.visible = i === shown; const at = [a1, a2, a3][i]; if (at) p.rotation.x = -Math.PI / 2 * (1 - K.spring(t - at.t - (i ? 0.9 : 0.3), 2.2, 0.5)); });
      face.rotation.z = [a1, a2, a3].reduce((s, a) => s + (a && !a.ok ? W.wobble(t, a.t, 0.06) : 0), 0);
      const glow = (a3 && t > a3.t + 1 ? 1 : 0) + W.dusk(t);
      rose.emissiveIntensity = 2.2 * Math.min(1, glow); towerWin.forEach((m) => { m.emissiveIntensity = 0.3 + 2.2 * Math.min(1, glow); });
    };
  },

  sound(k, q, a) {
    const P = ['D4', 'E4', 'F4', 'G4'], P2 = ['A4', 'B4', 'C5', 'D5'], P3 = ['F4', 'G4', 'A4', 'C5'], P4 = ['D5', 'E5', 'F5', 'A5'];
    const voice = (t, f, d, g, pan) => { k.tone(t, { f, dur: d, gain: g, a: 0.04, hold: d * 0.5, pan, verb: 0.5 }); k.tone(t, { f, detune: 7, dur: d, gain: g * 0.6, a: 0.05, hold: d * 0.5, pan, verb: 0.5 }); };
    const H1 = [0, 1, 1, 2, 1, 0, 1, 2, 2, 1, 0, 0], H3 = [2, 0, 1, 3, 2, 3, 1, 0, 2, 3, 1, 2], H4 = [1, 3, 2, 0, 1, 2, 3, 1, 0, 2, 1, 3];
    if (q.id === 'q1') { k.play('ding', a.t + 0.3, { gain: 0.3, f: 880 }); for (let i = 0; i < 6; i++) voice(a.t + 0.4 + i * 0.22, P[H1[i]], 0.26, 0.07, -0.2); }
    if (q.id === 'q2') { k.play('jump', a.t + 0.1, { gain: 0.3 }); H1.slice(0, 8).forEach((h, i) => { voice(a.t + 0.6 + i * 0.17, P[h], 0.2, 0.06, -0.3); voice(a.t + 0.6 + i * 0.17, P2[h], 0.2, 0.05, 0.3); }); }
    if (q.id === 'q3') { k.play('jump', a.t + 0.1, { gain: 0.3 }); k.play('jump', a.t + 0.4, { gain: 0.3 });
      for (let i = 0; i < 6; i++) voice(a.t + 0.6 + i * 0.34, P[H1[i]], 0.4, 0.05, -0.4);
      for (let i = 0; i < 12; i++) { voice(a.t + 1.0 + i * 0.13, P3[H3[i]], 0.14, 0.035, 0.2); voice(a.t + 1.0 + i * 0.13, P4[H4[i]], 0.14, 0.03, 0.5); }
      k.play('ding', a.t + 2.6, { gain: 0.3, f: 1175 }); }
  },
});
