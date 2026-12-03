// Slide 3 "Two worlds of music: church and court" -- Church or Court.
// A church at the back left and a castle at the back right. Four clue stands across the front, each with a card and
// a little object: LATIN (a book with a cross), DANCING (two dancers), PRAYER (a candle), TROUBADOURS (a lute).
// q1: the two sacred clues hop to the church, the two secular ones to the castle. q2: a minstrel at the castle sings
// to a listener and the notes fly ear to ear (passed on by ear). q3: three monks file out and sing at the church
// door, and its windows light up. A wrong pick wobbles; the picture always ends sorted.
BELL.game({
  slide: 3,
  word: 'TWO WORLDS',
  title: 'Church or Court',
  from: 'Two worlds of music: church and court',
  questions: [
    { id: 'q1', kind: 'pick', count: 2, prompt: 'Which 2 belong to sacred music? Tap two, then Check.',
      options: [{ id: 'latin', label: 'Latin' }, { id: 'dance', label: 'Dancing' }, { id: 'prayer', label: 'Prayer' }, { id: 'trob', label: 'Troubadours' }],
      answer: ['latin', 'prayer'], pick: 'clue', explain: 'Sacred music was for prayer and church services, sung in Latin. Dancing and troubadours belong to secular music.' },
    { id: 'q2', kind: 'choose', prompt: 'How did most secular music survive?',
      options: [{ id: 'written', label: 'Carefully written down' }, { id: 'ear', label: 'Passed on by ear' }, { id: 'stone', label: 'Carved in stone' }],
      answer: 'ear', explain: 'Secular music was mostly passed on by ear. Sacred music was carefully written down.' },
    { id: 'q3', kind: 'choose', prompt: 'Who performed sacred music?',
      options: [{ id: 'knights', label: 'Knights and squires' }, { id: 'trob', label: 'Troubadours and minstrels' }, { id: 'monks', label: 'Monks, nuns, and choirs' }],
      answer: 'monks', explain: 'Monks, nuns, and choirs sang sacred music. Troubadours and minstrels performed secular music.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // ---- the church (back left)
    const church = W.group(sg, [-1.1, 0, -0.8], 0.15);
    W.plinth(church, 1.3, 0.8, [0, 0, 0], PAL.stone[2]);
    W.box(church, 0.75, 0.62, 0.6, PAL.cream, [0.12, 0.44, 0], 0.05); W.put(church, W.gable(0.85, 0.36, 0.66, 0.05), PAL.slate, [0.12, 0.74, 0]);
    W.box(church, 0.26, 1.1, 0.26, PAL.cream, [-0.4, 0.68, 0.02], 0.03); W.put(church, new THREE.ConeGeometry(0.2, 0.42, 4), PAL.slate, [-0.4, 1.44, 0.02], [0, Math.PI / 4, 0]);
    W.box(church, 0.04, 0.18, 0.03, PAL.mustard, [-0.4, 1.74, 0.02], 0.01); W.box(church, 0.12, 0.04, 0.03, PAL.mustard, [-0.4, 1.78, 0.02], 0.01);
    W.put(church, W.prism([[-0.12, 0], [0.12, 0], [0.12, 0.24], [0, 0.34], [-0.12, 0.24]], 0.03, 0.05, 0.015), PAL.wood, [0.12, 0.12, 0.31]);
    const chWin = [-0.12, 0.36].map((x) => W.windowPane(church, 0.1, 0.18, [x, 0.48, 0.31], 0, PAL.cream));
    const rose = W.lampPaint('#7a5a2e', PAL.lampGlow); W.put(church, new THREE.CircleGeometry(0.08, 24), rose, [-0.4, 1.0, 0.152], null, false);
    // ---- the castle (back right)
    const castle = W.group(sg, [1.1, 0, -0.8], -0.15);
    W.plinth(castle, 1.3, 0.8, [0, 0, 0], PAL.stone[2]);
    W.box(castle, 0.8, 0.6, 0.5, PAL.stone[1], [0, 0.42, 0], 0.04);
    for (let i = 0; i < 5; i++) W.box(castle, 0.11, 0.1, 0.52, PAL.stone[1], [-0.34 + i * 0.17, 0.76, 0], 0.02);
    for (const s of [-1, 1]) { W.cyl(castle, 0.16, 0.17, 0.95, PAL.stone[1], [s * 0.46, 0.55, 0.02]); W.put(castle, new THREE.ConeGeometry(0.2, 0.32, 18), PAL.accent, [s * 0.46, 1.18, 0.02]); }
    W.put(castle, W.prism([[-0.13, 0], [0.13, 0], [0.13, 0.22], [0, 0.32], [-0.13, 0.22]], 0.03, 0.05, 0.015), PAL.wood, [0, 0.12, 0.25]);
    const caWin = W.windowPane(castle, 0.1, 0.14, [0.22, 0.5, 0.26], 0, PAL.stone[1]);
    const banner = W.box(castle, 0.16, 0.3, 0.02, PAL.mustard, [-0.22, 0.52, 0.26], 0.01);

    // ---- four clue stands across the front
    const CX = [-1.35, -0.45, 0.45, 1.35], CZ = 0.8;
    const CLUES = [{ id: 'latin', label: 'LATIN' }, { id: 'dance', label: 'DANCING' }, { id: 'prayer', label: 'PRAYER' }, { id: 'trob', label: 'TROUBADOURS' }];
    const clues = CLUES.map((c, i) => {
      const g = W.group(sg, [CX[i], 0, CZ]), obj = W.group(sg);
      W.plinth(g, 0.78, 0.6, [0, 0, 0], PAL.stone[1]);
      W.plaque(g, c.label, 0.82, 0.26, [0, 0.17, 0.34], { k: c.label.length > 8 ? 0.42 : 0.56 });
      W.pickable(W.hitbox(g, 0.82, 1.0, 0.7, [0, 0.45, 0.05]), 'clue:' + c.id);
      return { id: c.id, g, obj, home: [CX[i], 0.12, CZ - 0.02] };
    });
    const C = Object.fromEntries(clues.map((c) => [c.id, c]));
    { const b = C.latin.obj; W.box(b, 0.38, 0.1, 0.3, '#7a2e2e', [0, 0.05, 0], 0.02); W.box(b, 0.36, 0.08, 0.28, PAL.cream, [0.012, 0.05, 0], 0.01);   // a closed book with a gold cross
      W.box(b, 0.05, 0.012, 0.18, PAL.mustard, [0, 0.106, 0], 0.004); W.box(b, 0.14, 0.012, 0.05, PAL.mustard, [0, 0.106, -0.03], 0.004); b.rotation.x = 0.5; }
    const dancers = [-1, 1].map((s, k) => { const d = W.group(C.dance.obj, [s * 0.14, 0, 0]); W.peg(d, k ? PAL.sky : PAL.rose, k ? 'bob' : 'cap', 0.62); return d; });
    const candle = C.prayer.obj; W.cyl(candle, 0.1, 0.12, 0.05, PAL.mustard, [0, 0.025, 0]); W.cyl(candle, 0.055, 0.055, 0.34, PAL.cream, [0, 0.22, 0]);
    const flameM = W.lampPaint('#ffd27a', '#ffb347'); const flame = W.put(candle, new THREE.SphereGeometry(0.04, 12, 8), flameM, [0, 0.43, 0], null, false); flame.scale.set(1, 1.7, 1);
    { const L = W.group(C.trob.obj, [0, 0.02, 0]); L.rotation.z = -0.35; const bowl = W.put(L, new THREE.SphereGeometry(0.15, 18, 12), '#b06a2a', [0, 0.16, 0]); bowl.scale.set(1, 1.2, 0.5);
      W.put(L, new THREE.CircleGeometry(0.035, 16), PAL.dark, [0, 0.2, 0.076], null, false); W.box(L, 0.06, 0.32, 0.04, '#7a4426', [0, 0.48, 0], 0.015); W.box(L, 0.07, 0.1, 0.035, '#7a4426', [0.03, 0.66, -0.02], 0.012, [0, 0, -0.8]); }
    // where each clue ends up: sacred at the church door, secular at the castle door
    const DEST = { latin: [-1.15, -0.2], prayer: [-0.6, -0.2], dance: [0.6, -0.2], trob: [1.15, -0.2] };
    // ---- q2: a minstrel and a listener; q3: three monks
    const min = W.group(sg, [1.85, 0, 0.0]), minPeg = W.peg(min, '#3f866c', 'cap', 0.9); min.rotation.y = -1.0;
    const lis = W.group(sg, [1.4, 0, 0.0]), lisPeg = W.peg(lis, PAL.mustard, 'bob', 0.8);
    const notes = [0, 1, 2].map(() => { const n = W.group(sg); W.put(n, new THREE.SphereGeometry(0.04, 10, 8), PAL.dark, [0, 0, 0]); W.box(n, 0.012, 0.13, 0.012, PAL.dark, [0.035, 0.065, 0], 0.004); return n; });
    const MONK_IN = [[-1.7, -0.25], [-1.95, -0.05], [-2.0, 0.2]], MONK_AT = [[-1.65, 0.1], [-1.3, 0.25], [-0.95, 0.1]];
    const monks = MONK_IN.map((p, i) => { const g = W.group(sg), pg = W.peg(g, '#5b4a6e', null, 0.85); W.put(pg, new THREE.SphereGeometry(0.165, 20, 10, 0, 7, 0, 1.7), '#5b4a6e', [0, 0.6, -0.03], [-0.5, 0, 0]); const m = W.put(pg, new THREE.SphereGeometry(0.035, 12, 8), PAL.dark, [0, 0.55, 0.14], null, false); m.scale.set(1, 0.6, 0.4); return { g, mouth: m }; });

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q1') || [];
      clues.forEach((c, i) => {
        c.g.scale.setScalar(1 + 0.05 * W.hover('clue:' + c.id));
        const lifted = !a1 && draft.includes(c.id) ? 0.1 + 0.025 * Math.sin(t * 5 + i) : 0;
        const wrong = a1 && a1.value.includes(c.id) && !['latin', 'prayer'].includes(c.id);
        const go = a1 ? a1.t + 0.3 + i * 0.35 : null;
        let p = [c.home[0], c.home[1] + lifted, c.home[2]];
        if (go != null && t > go) { const h = W.hop(t, go, 0.7, [c.home[0], c.home[2]], DEST[c.id], 1.0); p = [h[0], K.lerp(c.home[1], 0.02, K.seg(t, go, go + 0.7)) + h[1], h[2]]; }
        c.obj.position.set(p[0], p[1], p[2]);
        c.obj.rotation.z = wrong ? W.wobble(t, a1.t + 0.05, 0.2) : 0;
      });
      // the dancers turn once they reach the castle, and the candle flickers
      const atCourt = a1 && t > a1.t + 1.0; dancers.forEach((d, k) => { d.rotation.y = atCourt ? (t - a1.t) * 4 * (k ? -1 : 1) : 0; d.position.y = atCourt ? 0.05 * Math.abs(Math.sin((t - a1.t) * 6)) : 0; });
      flame.scale.set(1 + 0.12 * Math.sin(t * 13), 1.7 + 0.2 * Math.sin(t * 9), 1); flameM.emissiveIntensity = 1.6 + 0.3 * Math.sin(t * 11);
      // q2: the minstrel steps out and sings; notes fly from mouth to ear
      const out = a2 ? K.seg(t, a2.t + 0.1, a2.t + 0.5, K.ease.out) : 0;
      min.position.set(K.lerp(1.85, 1.65, out), 0, K.lerp(0.0, 0.25, out)); lis.position.set(K.lerp(1.4, 0.95, out), 0, K.lerp(0.0, 0.3, out)); lis.rotation.y = K.lerp(0, 1.4, out); min.rotation.y = K.lerp(-0.4, -1.5, out);
      minPeg.rotation.z = a2 && t > a2.t + 0.5 ? 0.06 * Math.sin(t * 7) : 0; lisPeg.rotation.z = a2 && t > a2.t + 0.9 ? -0.08 * Math.sin(t * 5) : 0;
      notes.forEach((n, i) => {
        const t0 = a2 ? a2.t + 0.5 + i * 0.35 : null, u = t0 == null ? -1 : ((t - t0) % 1.05) / 0.8, live = t0 != null && t > t0 && u <= 1;
        n.visible = live; if (!live) return;
        n.position.set(K.lerp(1.55, 1.05, u), 0.6 + 0.25 * Math.sin(Math.PI * u), K.lerp(0.28, 0.32, u)); n.scale.setScalar(0.6 + 0.4 * Math.sin(Math.PI * u));
      });
      // q3: three monks walk out and sing at the church door
      monks.forEach((m, i) => {
        const t0 = a3 ? a3.t + 0.15 + i * 0.25 : null;
        if (t0 == null || t < t0) { m.g.position.set(MONK_IN[i][0], 0, MONK_IN[i][1]); m.g.visible = false; m.mouth.visible = false; return; }
        const h = W.hop(t, t0, 0.55, MONK_IN[i], MONK_AT[i], 0.35); m.g.visible = true; m.g.position.set(h[0], h[1], h[2]); m.g.scale.y = 1 + h[3]; m.g.rotation.y = 0.15;
        m.mouth.visible = t > t0 + 0.7 && Math.floor(t * 2.2) % 2 === 0;
      });
      const lit = Math.min(1, (a3 && t > a3.t + 0.9 ? 1 : 0) + W.dusk(t));
      chWin.forEach((w) => { w.emissiveIntensity = 0.3 + 2.2 * lit; }); rose.emissiveIntensity = 2.2 * lit; caWin.emissiveIntensity = 0.3 + 2.2 * W.dusk(t);
      banner.rotation.y = 0.15 * Math.sin(t * 2.4);
    };
  },

  sound(k, q, a) {
    const voice = (t, f, d, g, pan) => { k.tone(t, { f, dur: d, gain: g, a: 0.05, hold: d * 0.5, pan, verb: 0.55 }); k.tone(t, { f, detune: 7, dur: d, gain: g * 0.6, a: 0.06, hold: d * 0.5, pan, verb: 0.55 }); };
    const pluck = (t, f, g = 0.1, pan = 0.5) => k.tone(t, { f, type: 'triangle', dur: 0.5, gain: g, a: 0.002, pan, verb: 0.25 });
    if (q.id === 'q1') {
      [0, 1, 2, 3].forEach((i) => k.play('jump', a.t + 0.3 + i * 0.35, { gain: 0.2 }));
      ['D4', 'A4'].forEach((n) => voice(a.t + 0.45, n, 0.9, 0.05, -0.5));                                       // the church: a held chant note
      ['D5', 'F5', 'A5', 'F5', 'D5', 'E5'].forEach((n, i) => pluck(a.t + 1.4 + i * 0.12, n, 0.08, 0.5));      // the court: a dance tune
      for (let i = 0; i < 6; i++) k.play('tick', a.t + 1.4 + i * 0.12, { gain: 0.15 });
      a.value.filter((id) => !q.answer.includes(id)).forEach(() => k.play('thud', a.t + 0.1, { gain: 0.3, f: 140 }));
    }
    if (q.id === 'q2') ['A4', 'C5', 'D5', 'E5', 'D5', 'C5', 'A4'].forEach((n, i) => { voice(a.t + 0.5 + i * 0.2, n, 0.22, 0.045, 0.5); pluck(a.t + 0.5 + i * 0.2, n, 0.06, 0.6); });
    if (q.id === 'q3') { for (let i = 0; i < 3; i++) k.play('pop', a.t + 0.15 + i * 0.25, { gain: 0.2 }); ['D4', 'E4', 'F4', 'E4', 'D4', 'D4'].forEach((n, i) => voice(a.t + 0.9 + i * 0.3, n, 0.36, 0.06, -0.5)); }
  },
});
