// Slide 10 "Winds and percussion: loud or soft" -- Loud or Soft.
// A little hall at the back left (indoors) and a village green with a maypole at the back right (outdoors). The
// slide's six instruments stand on display stands across the front, each with its name on a card: shawm, bagpipe,
// recorder, organ (portative), pipe and tabor, nakers. q1: a LOUD or SOFT card rises over every instrument, the two
// soft ones play quietly and the hall lights up, the loud ones set the maypole dancers going. q2: the shawm hops and
// blares. q3: the bagpipe's bag swells and it plays over its drone. A wrong instrument wobbles.
BELL.game({
  slide: 10,
  word: 'WINDS',
  title: 'Loud or Soft',
  from: 'Winds and percussion: loud or soft',
  questions: [
    { id: 'q1', kind: 'pick', count: 2, prompt: 'Which 2 are SOFT, played indoors? Tap two, then Check.',
      options: [{ id: 'shawm', label: 'Shawm' }, { id: 'bag', label: 'Bagpipe' }, { id: 'rec', label: 'Recorder' }, { id: 'organ', label: 'Portative organ' }, { id: 'tabor', label: 'Pipe and tabor' }, { id: 'nakers', label: 'Nakers' }],
      answer: ['rec', 'organ'], pick: 'inst', explain: 'The recorder and the portative organ are soft. Loud instruments played outdoors and for dancing.' },
    { id: 'q2', kind: 'choose', prompt: 'Which instrument is this? Tap it.', item: { text: 'Double reed with a piercing sound. Ancestor of the oboe.' },
      options: [{ id: 'shawm', label: 'Shawm' }, { id: 'bag', label: 'Bagpipe' }, { id: 'rec', label: 'Recorder' }, { id: 'organ', label: 'Portative organ' }, { id: 'tabor', label: 'Pipe and tabor' }, { id: 'nakers', label: 'Nakers' }],
      answer: 'shawm', pick: 'inst', explain: 'The shawm: a double reed with a piercing sound, the ancestor of the oboe.' },
    { id: 'q3', kind: 'choose', prompt: 'Which instrument is this? Tap it.', item: { text: 'A bag of air keeps the sound going over a steady drone.' },
      options: [{ id: 'shawm', label: 'Shawm' }, { id: 'bag', label: 'Bagpipe' }, { id: 'rec', label: 'Recorder' }, { id: 'organ', label: 'Portative organ' }, { id: 'tabor', label: 'Pipe and tabor' }, { id: 'nakers', label: 'Nakers' }],
      answer: 'bag', pick: 'inst', explain: 'The bagpipe: a bag of air keeps the sound going over a steady drone.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    const DW = '#7a4426', LW = '#e0b47a', COPPER = '#b06a2a';
    // ---- the hall (indoors) at the back left
    const hall = W.group(sg, [-1.1, 0, -0.8], 0.15);
    W.plinth(hall, 1.35, 0.8, [0, 0, 0], PAL.stone[2]);
    W.box(hall, 1.1, 0.6, 0.6, PAL.cream, [0, 0.42, 0], 0.05); for (const x of [-0.53, 0.53]) W.box(hall, 0.06, 0.6, 0.62, PAL.wood, [x, 0.42, 0], 0.02);
    W.put(hall, W.gable(1.25, 0.42, 0.72, 0.05), PAL.slate, [0, 0.72, 0]);
    W.put(hall, W.prism([[-0.12, 0], [0.12, 0], [0.12, 0.24], [0, 0.33], [-0.12, 0.24]], 0.03, 0.05, 0.015), PAL.wood, [0.25, 0.12, 0.31]);
    const hallWin = [-0.25].map((x) => W.windowPane(hall, 0.22, 0.18, [x, 0.48, 0.31], 0, PAL.wood));
    W.chimney([-1.1 + 0.35, 1.25, -0.8], { size: 0.14, rise: 0.8, drift: 0.2 });
    // ---- the green (outdoors) at the back right: a maypole and two dancers
    const green = W.group(sg, [1.15, 0, -0.75]);
    W.cyl(green, 0.62, 0.65, 0.05, '#86b86a', [0, 0.025, 0], null, 28);
    W.cyl(green, 0.03, 0.035, 1.5, PAL.cream, [0, 0.75, 0]); W.put(green, new THREE.SphereGeometry(0.06, 12, 8), PAL.mustard, [0, 1.52, 0]);
    const ribbons = [PAL.accent, PAL.sky, PAL.mustard, PAL.rose].map((c, i) => { const r = W.group(green, [0, 1.45, 0]); r.rotation.y = i * Math.PI / 2; W.box(r, 0.015, 1.0, 0.015, c, [0.22, -0.48, 0], 0.005, [0, 0, 0.42]); return r; });
    const dancers = [0, 1].map((k) => { const d = W.group(green); W.peg(d, k ? PAL.rose : '#3f866c', k ? 'bob' : 'cap', 0.7); return d; });

    // ---- six display stands
    const X = [-1.95, -1.17, -0.39, 0.39, 1.17, 1.95], ZS = 0.8;
    const NAMES = { shawm: 'SHAWM', bag: 'BAGPIPE', rec: 'RECORDER', organ: 'ORGAN', tabor: 'PIPE & TABOR', nakers: 'NAKERS' };
    const SOFT = ['rec', 'organ'];
    const inst = ['shawm', 'bag', 'rec', 'organ', 'tabor', 'nakers'].map((id, i) => {
      const g = W.group(sg, [X[i], 0, ZS]), inner = W.group(g, [0, 0.12, 0]); inner.scale.setScalar(1.18);
      W.plinth(g, 0.7, 0.56, [0, 0, 0], PAL.stone[1]);
      W.plaque(g, NAMES[id], 0.74, 0.26, [0, 0.17, 0.32], { k: NAMES[id].length > 7 ? 0.4 : 0.56 });
      const soft = SOFT.includes(id), tag = W.plaque(g, soft ? 'SOFT' : 'LOUD', 0.62, 0.26, [0, 1.3, 0], { bg: soft ? PAL.mint : '#f6d9cf', k: 0.56 });
      W.pickable(W.hitbox(g, 0.76, 1.2, 0.7, [0, 0.58, 0.05]), 'inst:' + id);
      return { id, g, inner, tag, soft };
    });
    const I = Object.fromEntries(inst.map((o) => [o.id, o]));

    // SHAWM: a conical dark-wood pipe standing on its flared bell, a reed at the top
    const shBell = W.group(I.shawm.inner);
    { const S = I.shawm.inner; W.cyl(S, 0.03, 0.075, 0.62, DW, [0, 0.42, 0], null, 16); W.cyl(shBell, 0.08, 0.15, 0.12, DW, [0, 0.06, 0], null, 20);
      W.cyl(S, 0.045, 0.045, 0.03, PAL.mustard, [0, 0.74, 0], null, 12); W.cyl(S, 0.012, 0.006, 0.07, PAL.kraft, [0, 0.79, 0], null, 8);
      for (let k = 0; k < 5; k++) { const y = 0.3 + k * 0.08; W.put(S, new THREE.SphereGeometry(0.014, 8, 6), PAL.dark, [0, y, 0.075 - (y - 0.11) / 0.62 * 0.045], null, false); } }
    // BAGPIPE: a cloth bag, a chanter hanging below, two drones leaning up behind, a blowpipe in front
    const bagBody = W.group(I.bag.inner, [0, 0.42, 0]);
    { const B = I.bag.inner; const b = W.put(bagBody, new THREE.SphereGeometry(0.2, 22, 16), '#7a5a9a', [0, 0, 0]); b.scale.set(1.1, 0.8, 0.75);
      W.cyl(B, 0.022, 0.03, 0.36, DW, [0.08, 0.17, 0.08], [0.25, 0, -0.2], 10); W.cyl(B, 0.035, 0.035, 0.03, PAL.cream, [0.12, 0.0, 0.12], null, 10);
      for (const [x0, h, z] of [[-0.06, 0.5, -0.04], [0.04, 0.38, 0.02]]) {   // drones: from the top of the bag, leaning back over the left shoulder
        const a = 0.35, base = [x0, 0.55]; W.cyl(B, 0.018, 0.022, h, DW, [base[0] - Math.sin(a) * h / 2, base[1] + Math.cos(a) * h / 2, z], [0, 0, a], 10);
        W.cyl(B, 0.04, 0.028, 0.07, PAL.cream, [base[0] - Math.sin(a) * h, base[1] + Math.cos(a) * h, z], [0, 0, a], 10); }
      { const a = -0.6, h = 0.24, base = [0.12, 0.55]; W.cyl(B, 0.012, 0.012, h, DW, [base[0] - Math.sin(a) * h / 2, base[1] + Math.cos(a) * h / 2, 0.06], [0, 0, a], 8); } }   // the blowpipe
    // RECORDER: a pale wooden whistle standing upright, a beak and a window at the top, finger holes down the front
    { const R = I.rec.inner; W.cyl(R, 0.055, 0.07, 0.06, LW, [0, 0.03, 0], null, 14); W.cyl(R, 0.035, 0.04, 0.7, LW, [0, 0.38, 0], null, 14);
      W.cyl(R, 0.042, 0.03, 0.08, LW, [0, 0.76, 0], null, 14); W.box(R, 0.035, 0.025, 0.02, PAL.dark, [0, 0.66, 0.035], 0.006);
      for (let k = 0; k < 6; k++) W.put(R, new THREE.SphereGeometry(0.011, 8, 6), PAL.dark, [0, 0.2 + k * 0.065, 0.037], null, false); }
    // PORTATIVE ORGAN: a little case of pipes, highest at the back, with a row of keys and the bellows behind
    const bellows = W.group(I.organ.inner, [0, 0.2, -0.2]);
    { const O = I.organ.inner; W.box(O, 0.5, 0.16, 0.26, PAL.wood, [0, 0.08, 0], 0.025);
      for (let k = 0; k < 7; k++) W.box(O, 0.05, 0.03, 0.08, PAL.cream, [-0.18 + k * 0.06, 0.17, 0.1], 0.008);
      for (let k = 0; k < 7; k++) { const h = 0.62 - k * 0.07; W.cyl(O, 0.023, 0.023, h, PAL.chrome, [-0.18 + k * 0.06, 0.16 + h / 2, -0.03], null, 10); W.put(O, new THREE.SphereGeometry(0.01, 6, 4), PAL.dark, [-0.18 + k * 0.06, 0.2, -0.007], null, false); }
      W.box(bellows, 0.32, 0.03, 0.16, PAL.wood, [0, 0.0, 0], 0.01); W.box(bellows, 0.3, 0.1, 0.14, '#c4553f', [0, -0.06, 0], 0.02); }
    // PIPE AND TABOR: a small drum with a three-hole pipe leaning on it and a stick on top
    { const T = I.tabor.inner; W.cyl(T, 0.16, 0.16, 0.2, '#c4553f', [0, 0.12, 0], null, 22); for (const y of [0.02, 0.22]) W.cyl(T, 0.165, 0.165, 0.025, PAL.cream, [0, y, 0], null, 22);
      for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; W.cyl(T, 0.005, 0.005, 0.2, PAL.dark, [Math.sin(a) * 0.163, 0.12, Math.cos(a) * 0.163], [0, 0, (k % 2 ? 1 : -1) * 0.35], 4); }
      W.cyl(T, 0.016, 0.02, 0.62, DW, [0.17, 0.34, 0.08], [0, 0, 0.22], 10); for (let k = 0; k < 3; k++) W.put(T, new THREE.SphereGeometry(0.01, 6, 4), PAL.dark, [0.08 + k * 0.035, 0.5 - k * 0.12, 0.1], null, false);
      W.cyl(T, 0.012, 0.012, 0.3, PAL.wood, [-0.05, 0.25, 0.02], [0, 0.6, Math.PI / 2 - 0.2], 6); }
    // NAKERS: two small copper kettledrums side by side, two sticks
    const nakerHeads = [];
    { const N = I.nakers.inner; [[-0.13, 0.13], [0.13, 0.11]].forEach(([x, r]) => { const b = W.put(N, new THREE.SphereGeometry(r, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), COPPER, [x, r + 0.02, 0]); b.rotation.x = 0;
        nakerHeads.push(W.cyl(N, r + 0.005, r + 0.005, 0.02, PAL.cream, [x, r + 0.03, 0], null, 22)); });
      for (const s of [-1, 1]) W.cyl(N, 0.01, 0.01, 0.32, PAL.wood, [s * 0.1, 0.36, 0.05], [0.3, 0, s * 0.5], 6); }

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q1') || [];
      inst.forEach((o, i) => {
        o.g.scale.setScalar(1 + 0.05 * W.hover('inst:' + o.id));
        const lifted = !a1 && draft.includes(o.id) ? 0.1 + 0.025 * Math.sin(t * 5 + i) : 0;
        const plays = o.id === 'shawm' && a2 ? a2.t + 0.2 : o.id === 'bag' && a3 ? a3.t + 0.2 : a1 && o.soft ? a1.t + 0.3 + SOFT.indexOf(o.id) * 0.45 : null;
        const hop = plays != null ? W.hop(t, plays, 0.4, [0, 0], [0, 0], 0.15)[1] : 0;
        o.inner.position.y = 0.12 + lifted + hop;
        const wrong1 = a1 && a1.value.includes(o.id) && !o.soft;
        o.inner.rotation.z = [a2, a3].reduce((w, a) => w + (a && !a.ok && a.value === o.id ? W.wobble(t, a.t + 0.05, 0.16) : 0), 0) + (wrong1 ? W.wobble(t, a1.t + 0.05, 0.16) : 0);
        // LOUD or SOFT cards rise over every stand once q1 is answered
        const up = a1 ? a1.t + 0.2 + i * 0.12 : null, s = up == null ? 0 : K.spring(t - up, 2.0, 0.5);
        o.tag.visible = s > 0.001; o.tag.scale.setScalar(Math.max(0.001, s)); o.tag.position.y = 1.08 + 0.22 * Math.min(1, s);
      });
      // the shawm's bell pulses as it blares; the bagpipe's bag swells and breathes
      const blare = a2 && t > a2.t + 0.3 && t < a2.t + 1.9 ? 0.12 * Math.abs(Math.sin((t - a2.t) * 14)) : 0; shBell.scale.set(1 + blare, 1, 1 + blare);
      const fill = a3 ? K.seg(t, a3.t + 0.2, a3.t + 0.6) : 0; bagBody.scale.setScalar(0.85 + 0.2 * fill + (fill >= 1 ? 0.03 * Math.sin(t * 6) : 0));
      // the organ's bellows pump while it plays; the nakers' heads bounce once the loud ones go
      const organOn = a1 && t > a1.t + 0.75 && t < a1.t + 2.6; bellows.position.y = 0.2 + (organOn ? 0.03 * Math.sin(t * 12) : 0);
      nakerHeads.forEach((h, k) => { const t0 = a1 ? a1.t + 1.7 + k * 0.15 : null; h.position.y = (k ? 0.14 : 0.16) + (t0 != null ? 0.025 * W.bump(t, t0, 0.15) : 0); });
      // outdoors: the maypole dancers circle once the loud ones are found; indoors: the hall lights up
      const go = a1 ? K.seg(t, a1.t + 1.6, a1.t + 2.0) : 0, ang = go > 0 ? (t - a1.t - 1.6) * 1.8 * go : 0;
      dancers.forEach((d, k) => { const a = ang + k * Math.PI + 0.6; d.position.set(Math.sin(a) * 0.45, 0.05 + 0.05 * go * Math.abs(Math.sin(t * 7 + k)), Math.cos(a) * 0.45); d.rotation.y = a + Math.PI / 2; });
      ribbons.forEach((r, i) => { r.rotation.y = i * Math.PI / 2 + ang; });
      const lit = Math.min(1, (a1 && t > a1.t + 0.5 ? 1 : 0) + W.dusk(t)); hallWin.forEach((w) => { w.emissiveIntensity = 0.3 + 2.2 * lit; });
    };
  },

  sound(k, q, a) {
    const soft = (t, f, d, g = 0.05, pan = -0.3) => k.tone(t, { f, type: 'sine', dur: d, gain: g, a: 0.04, hold: d * 0.6, pan, verb: 0.35 });
    const reed = (t, f, d, g = 0.04, pan = -0.6) => k.tone(t, { f, type: 'square', dur: d, gain: g, a: 0.02, hold: d * 0.7, filter: 'bandpass', f2: 1400, q: 1.2, pan, verb: 0.2 });
    if (q.id === 'q1') {
      ['G5', 'A5', 'B5', 'D6'].forEach((n, i) => soft(a.t + 0.3 + i * 0.12, n, 0.16, 0.05, -0.2));                            // the recorder
      [['C4', 'E4', 'G4'], ['F4', 'A4', 'C5'], ['C4', 'E4', 'G4']].forEach((ch, j) => ch.forEach((n) => soft(a.t + 0.8 + j * 0.3, n, 0.32, 0.025, 0.1)));   // the organ
      for (let i = 0; i < 4; i++) k.play('thud', a.t + 1.7 + i * 0.15, { gain: 0.35, f: i % 2 ? 110 : 140 });            // the nakers: loud
      a.value.filter((id) => !q.answer.includes(id)).forEach(() => k.play('thud', a.t + 0.1, { gain: 0.3, f: 160 }));
    }
    if (q.id === 'q2') ['G4', 'A4', 'B4', 'D5', 'B4', 'A4', 'G4'].forEach((n, i) => reed(a.t + 0.3 + i * 0.2, n, 0.22, 0.05, -0.7));
    if (q.id === 'q3') {
      k.noise(a.t + 0.2, { dur: 0.4, color: 'pink', filter: 'lowpass', f: 600, gain: 0.05 });
      [['A2', 0.03], ['A3', 0.025]].forEach(([n, g]) => k.tone(a.t + 0.55, { f: n, type: 'sawtooth', dur: 1.5, gain: g, a: 0.15, hold: 1.1, filter: 'lowpass', f2: 900, pan: -0.4, verb: 0.3 }));
      ['A4', 'B4', 'C#5', 'E5', 'C#5', 'B4', 'A4'].forEach((n, i) => reed(a.t + 0.6 + i * 0.18, n, 0.2, 0.035, -0.4));
    }
  },
});
