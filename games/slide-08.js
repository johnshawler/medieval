// Slide 8 "Four more genres to know" -- Genre Fair.
// Four stalls in a row, one per genre, each with its name on a card: MOTET (a page of music waiting for words),
// MASS (a little church), LITURGICAL DRAMA (a curtained stage inside a church arch), ESTAMPIE (two dancers and a
// drum). Each answer sets the right stall going: the dancers spin to the drum, the curtain opens on a Bible story,
// and word cards fly onto the motet's upper line. A wrong stall wobbles. The fourth stall keeps the last tap honest.
BELL.game({
  slide: 8,
  word: 'GENRES',
  title: 'Genre Fair',
  from: 'Four more genres to know',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Which genre is this? Tap its stall.', item: { text: 'Dance music for instruments, built from repeated sections' }, options: [{ id: 'motet', label: 'Motet' }, { id: 'mass', label: 'Mass' }, { id: 'drama', label: 'Liturgical drama' }, { id: 'est', label: 'Estampie' }], answer: 'est', pick: 'stall', explain: 'The estampie: dance music for instruments, among the earliest instrumental music written down.' },
    { id: 'q2', kind: 'choose', prompt: 'Which genre is this? Tap its stall.', item: { text: 'Bible stories sung and acted out in church' }, options: [{ id: 'motet', label: 'Motet' }, { id: 'mass', label: 'Mass' }, { id: 'drama', label: 'Liturgical drama' }, { id: 'est', label: 'Estampie' }], answer: 'drama', pick: 'stall', explain: 'Liturgical drama, such as The Play of Daniel from Beauvais, France.' },
    { id: 'q3', kind: 'type', prompt: 'A motet adds new words to the upper voices. “Mot” is French for…', answer: 'word', accept: ['words', 'a word'], placeholder: 'Type the English word', explain: '“Mot” is French for “word”: a motet is polyphony with new words in the upper voices.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    const STALLS = [{ id: 'motet', label: 'MOTET', c: PAL.slate }, { id: 'mass', label: 'MASS', c: '#c4553f' }, { id: 'drama', label: 'LITURGICAL DRAMA', c: '#7a5a9a' }, { id: 'est', label: 'ESTAMPIE', c: PAL.mustard }];
    const SXs = [-1.62, -0.54, 0.54, 1.62], SZ = -0.35;
    const stalls = STALLS.map((S0, i) => {
      const g = W.group(sg, [SXs[i], 0, SZ]), inner = W.group(g);
      W.plinth(inner, 0.98, 0.8, [0, 0, 0], PAL.stone[2]);
      W.box(inner, 0.92, 0.75, 0.06, PAL.cream, [0, 0.5, -0.33], 0.03);
      for (const x of [-0.42, 0.42]) W.cyl(inner, 0.025, 0.025, 1.0, PAL.wood, [x, 0.55, 0.3]);
      const awn = W.prism([[-0.5, 0], [0.5, 0], [0.5, 0.06], [0, 0.2], [-0.5, 0.06]], 0.03, 0.78, 0.02); W.put(inner, awn, S0.c, [0, 1.05, -0.02], [0, 0, 0]);
      W.plaque(g, S0.label, 1.0, 0.26, [0, 0.16, 0.48], { k: S0.label.length > 10 ? 0.46 : 0.6 });
      W.pickable(W.hitbox(g, 0.98, 1.3, 1.0, [0, 0.6, 0.05]), 'stall:' + S0.id);
      return { id: S0.id, g, inner };
    });
    // MOTET: a page with a lower line of notes; word cards fly onto the upper line
    const page = W.group(stalls[0].inner, [0, 0.55, -0.28]);
    W.box(page, 0.72, 0.52, 0.02, PAL.paper || '#fbf3e2', [0, 0, 0], 0.01);
    for (let i = 0; i < 6; i++) W.box(page, 0.06, 0.05, 0.015, PAL.dark, [-0.27 + i * 0.11, -0.14 + (i % 3) * 0.03, 0.02], 0.008);
    const cards = [0, 1, 2].map((k) => { const c = W.group(stalls[0].inner, [0, 0, 0]); W.box(c, 0.2, 0.09, 0.02, PAL.mustard, [0, 0, 0], 0.01); return c; });
    // MASS: a small church with a book
    const ch = W.group(stalls[1].inner, [0, 0.12, -0.12]);
    W.box(ch, 0.42, 0.34, 0.34, PAL.stone[1], [0, 0.17, 0], 0.03); W.put(ch, W.gable(0.48, 0.2, 0.38, 0.03), '#c4553f', [0, 0.34, 0]);
    W.box(ch, 0.14, 0.3, 0.14, PAL.stone[1], [0.12, 0.5, -0.05], 0.02); W.put(ch, new THREE.ConeGeometry(0.1, 0.18, 16), '#c4553f', [0.12, 0.74, -0.05]);
    const chWin = W.windowPane(ch, 0.1, 0.12, [-0.08, 0.2, 0.18], 0, PAL.stone[1]);
    // LITURGICAL DRAMA: a little stage in a church arch, curtains that open on Daniel and the lion
    const st = W.group(stalls[2].inner, [0, 0.12, -0.1]);
    W.box(st, 0.74, 0.1, 0.5, PAL.wood, [0, 0.05, 0], 0.02);
    const arch = W.prism([[-0.38, 0], [0.38, 0], [0.38, 0.55], [0, 0.78], [-0.38, 0.55]], [0.02, 0.02, 0.05, 0.08, 0.05], 0.06, 0.02); W.put(st, arch, PAL.stone[1], [0, 0.1, -0.24]);
    const daniel = W.peg(st, '#e9dcc4', 'hair', 0.75); daniel.position.set(-0.12, 0.1, -0.02);
    const lion = W.group(st, [0.16, 0.1, 0.0]); { const b = W.put(lion, new THREE.SphereGeometry(0.12, 16, 12), PAL.mustard, [0, 0.12, 0]); b.scale.set(1.3, 0.85, 0.8); W.put(lion, new THREE.SphereGeometry(0.1, 16, 12), '#b06a2a', [-0.12, 0.2, 0.04]); W.put(lion, new THREE.SphereGeometry(0.065, 14, 10), PAL.mustard, [-0.15, 0.2, 0.09]); }
    const curtains = [-1, 1].map((s) => { const c = W.group(st, [s * 0.19, 0.1, 0.17]); W.box(c, 0.38, 0.55, 0.03, '#7a5a9a', [0, 0.28, 0], 0.02); return c; });
    // ESTAMPIE: two dancers and a drum
    const dancers = [-1, 1].map((s, k) => { const d = W.group(stalls[3].inner, [s * 0.2, 0.12, 0.0]); W.peg(d, k ? PAL.sky : '#c4553f', k ? 'bob' : 'cap', 0.8); return d; });
    const drum = W.group(stalls[3].inner, [0, 0.12, -0.2]); W.cyl(drum, 0.12, 0.12, 0.16, '#c4553f', [0, 0.08, 0], null, 20); W.cyl(drum, 0.122, 0.122, 0.02, PAL.cream, [0, 0.17, 0], null, 20);

    return (t, A) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
      stalls.forEach((s) => {
        s.g.scale.setScalar(1 + 0.05 * W.hover('stall:' + s.id));
        s.inner.rotation.z = [a1, a2].reduce((w, a) => w + (a && !a.ok && a.value === s.id ? W.wobble(t, a.t, 0.18) : 0), 0);
      });
      // estampie: the dancers spin and step to the drum once q1 is answered
      const dance = a1 && t > a1.t + 0.2, beat = dance ? (t - a1.t - 0.2) * 2.6 : 0;
      dancers.forEach((d, k) => { d.rotation.y = dance ? beat * Math.PI * (k ? -1 : 1) : 0; d.position.y = 0.12 + (dance ? 0.07 * Math.abs(Math.sin(beat * Math.PI)) : 0); d.position.x = (k ? 1 : -1) * (0.2 + (dance ? 0.05 * Math.sin(beat * Math.PI * 0.5) : 0)); });
      drum.scale.y = 1 - (dance ? 0.08 * Math.max(0, Math.sin(beat * Math.PI * 2)) : 0);
      // liturgical drama: the curtains open on the story once q2 is answered
      const open = a2 ? K.ease.inOut(K.seg(t, a2.t + 0.2, a2.t + 0.9)) : 0;
      curtains.forEach((c, k) => { const s = k ? 1 : -1; c.position.x = s * (0.19 + 0.2 * open); c.scale.x = 1 - 0.55 * open; });
      lion.rotation.y = open ? 0.3 * Math.sin(t * 2) : 0; daniel.rotation.y = open ? -0.4 + 0.15 * Math.sin(t * 1.5) : 0;
      // motet: three word cards fly up onto the upper line once q3 is answered
      cards.forEach((c, k) => {
        if (!a3 || t < a3.t + 0.3 + k * 0.25) { c.visible = false; return; }
        c.visible = true; const u = K.seg(t, a3.t + 0.3 + k * 0.25, a3.t + 0.9 + k * 0.25, K.ease.inOut), from = [0, 0.25, 0.55], to = [-0.22 + k * 0.22, 0.72, -0.2];
        const p = W.mix(from, to, u); c.position.set(p[0], p[1] + Math.sin(Math.PI * u) * 0.3, p[2]); c.rotation.z = (1 - u) * 1.2;
      });
      chWin.emissiveIntensity = 0.3 + 2.2 * W.dusk(t);
    };
  },

  sound(k, q, a) {
    if (q.id === 'q1') { for (let i = 0; i < 6; i++) { const tb = a.t + 0.2 + i * 0.385; k.play('thud', tb, { gain: i % 2 ? 0.3 : 0.45, f: 130 }); k.tone(tb, { f: ['D5', 'A4', 'F5', 'E5', 'D5', 'A4'][i], type: 'sawtooth', dur: 0.3, gain: 0.05, a: 0.02, filter: 'bandpass', f2: 1300, q: 1.2 }); } }
    if (q.id === 'q2') { k.play('swish', a.t + 0.2, { gain: 0.4, dur: 0.6 }); k.noise(a.t + 1.0, { dur: 0.6, color: 'brown', filter: 'lowpass', f: 400, gain: 0.25, a: 0.08 }); k.play('ding', a.t + 1.2, { gain: 0.3, f: 784 }); }
    if (q.id === 'q3') { for (let i = 0; i < 3; i++) { k.play('swish', a.t + 0.3 + i * 0.25, { gain: 0.25 }); k.play('tock', a.t + 0.9 + i * 0.25, { gain: 0.35, f: 600 + i * 120 }); } }
  },
});
