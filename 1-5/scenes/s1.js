// SLIDES 1-5, EXPERIENCE 1: "Chants, troubadours, instruments" (deck slide 1). The lesson's three subjects arrive,
// one at a time, in a court built like the Cantigas de Santa Maria page on the title slide.
{
  const { PAL, INK, PAPER, F, at, inkWorld, props, medieval, court, snd } = INKTOON;
  // ---------------------------------------------------------------- content (slide 1; captions 2 and 3 from slides 4 and 3)
  const TEXT = [
    { word: 'c. 500–1400', note: 'music of the Middle Ages' },
    { word: 'CHANTS', note: 'sung at daily prayer by monks and nuns' },
    { word: 'TROUBADOURS', note: 'music for everyday life' },
    { word: 'INSTRUMENTS', note: 'the instruments of the Middle Ages' },
    { word: 'COURT MUSICIANS', note: 'Cantigas de Santa Maria, Spain, c. 1280' },
  ];
  const T = { b: [0, 36, 72, 108, 150].map(at), play: at(200) }; T.quiz = T.play + 0.4;
  const X = { monk: -2.4, poet: 2.4 }, IX = [-1.3, -0.45, 0.35, 1.25];   // the instruments land in one cluster in front of the throne

  registerStyle({
    id: 's1', name: 'Ink and Toon', title: 'Chants, troubadours, instruments', slides: 'Slide 1', question: 'What will this lesson be about?',
    duration: T.play + 0.6, play: T.play, quizAt: T.quiz,
    fonts: ['260px "Anton"', '700 150px "Caveat"'],
    render: { samples: 16, preview: 2, shutter: 0, tone: 'linear', exposure: 1, bloom: 0, vignette: 0, grain: 0, fov: 26, background: PAL.teal.lit },
    beats: [
      { t0: T.b[0], t1: T.b[1], key: T.b[0] + 22 * F, text: [TEXT[0].word, TEXT[0].note], moves: 'Opens on a king on his throne under the middle of three painted arches, as on the title slide’s Cantigas page. The side arches are empty. He nods on twos.', camera: 'Long lens, low and square on the king, slow drift.', sound: 'Room tone in a stone hall, one low bell.' },
      { t0: T.b[1], t1: T.b[2], key: T.b[1] + 24 * F, text: [TEXT[1].word, TEXT[1].note], moves: 'A monk hops into the left arch and sings. A single line of black square notes rises from him, one note at a time.', camera: 'Whips left to the monk, arriving with him.', sound: 'Whoosh, a soft landing, one sung line with a long echo.' },
      { t0: T.b[2], t1: T.b[3], key: T.b[2] + 24 * F, text: [TEXT[2].word, TEXT[2].note], moves: 'A troubadour in a feathered hat hops into the right arch with a lute and plays. Round notes fly up out of it.', camera: 'Fast whip right across the hall to the troubadour.', sound: 'Whoosh, a wooden tock, plucked lute notes in a dance rhythm.' },
      { t0: T.b[3], t1: T.b[4], key: T.b[3] + 30 * F, text: [TEXT[3].word, TEXT[3].note], moves: 'Four instruments drop in one after another in front of the throne and squash as they land: harp, vielle with its bow, shawm, nakers.', camera: 'Swings back to the middle, higher, to look down on the cluster.', sound: 'Four landings, each with its own sound: a harp run, a bowed note, a shawm blast, two naker strokes.' },
      { t0: T.b[4], t1: T.play, key: T.play - 0.3, text: [TEXT[4].word, TEXT[4].note], moves: 'The whole court at once, like the painted page: the monk sings, the troubadour plays, the instruments sound, the king nods along. Holds.', camera: 'Pulls back to the whole arcade and holds.', sound: 'Chant, lute, drone and nakers together, then one chord that rings out.' },
    ],
    quiz: { key: T.quiz, prompt: 'Tap who or what each word belongs to.', how: 'Three words from the title slide, one at a time in shuffled order ("chants", "troubadours", "instruments"): tap the monk, the troubadour, or the instruments. Then two choices about the painting on the title slide: about when (c. 500, c. 1280, c. 1400) and where (Spain, Paris, German lands).', points: 5 },
    check: [
      { type: 'match', prompt: 'Tap who or what each word belongs to.', names: { monk: 'the monk', poet: 'the troubadour', inst: 'the instruments' },
        clues: [['chants', 'monk'], ['troubadours', 'poet'], ['instruments', 'inst']] },
      { type: 'choice', low: true, prompt: 'This court is copied from a painting of court musicians in the Cantigas de Santa Maria. About when was it made?', options: ['c. 500', 'c. 1280', 'c. 1400'], answer: 1 },
      { type: 'choice', low: true, prompt: 'And where?', options: ['Spain', 'Paris', 'German lands'], answer: 0 },
    ],

    build(S) {
      const { THREE, K, scene } = S, W = inkWorld(S, { wide: 4, centre: [0, 0], sunSize: 9 }), P = props(W), Md = medieval(W, P), C = court(W, P, Md), { M, ink, group, pop, wobble, rig } = W, { mark, burst } = ink;

      // ---- the hall: arches, throne, king
      const hall = C.arcade(3, 2.4, 2.3); hall.position.set(0, 0, -1.5); scene.add(hall);
      const throne = C.throne(); throne.position.set(0, 0, -0.55); scene.add(throne);
      const king = C.king(); king.position.set(0, 0.55, -0.5); king.scale.setScalar(0.92); scene.add(king);
      // ---- the singers
      const monk = Md.pawn({ kind: 'monk', robe: M.navyFlat }), monkRig = rig(monk);
      const poetG = group(), poet = Md.pawn({ kind: 'poet', robe: M.mustard, trim: M.tealProp }); poetG.add(poet); const poetRig = rig(poetG);
      const lute = Md.lute(); lute.scale.setScalar(0.62); lute.position.set(-0.32, 0.35, 0.42); lute.rotation.set(0.15, 0.4, 0.7); poetG.add(lute);
      const feather = mark([[[[0, 0], [0.12, 0.25], [0.32, 0.42]], 0.09, 'tail']], PAL.mustard.lit, 0.02); feather.position.set(0.2, 0.32, 0.05); poet.userData.head.add(feather);
      // ---- the instruments
      const harp = Md.harp(), viel = group(), vi = Md.vielle(), bow = Md.bow(), shawm = Md.shawm(), nak = Md.nakers();
      viel.add(vi); bow.scale.setScalar(0.62); bow.position.set(0.2, 0.95, 0.25); bow.rotation.z = 0.5; viel.add(bow);
      const inst = [harp, viel, shawm, nak].map((o, i) => { const s = [0.7, 0.72, 0.68, 0.72][i]; o.scale.setScalar(s); o.rotation.y = [0.35, 0.1, 0, -0.3][i]; const r = rig(o); return r; });
      // ---- marks: sung notes, lute notes, landing ticks
      const sung = [0, 1, 2, 3, 4].map(() => W.sprite(Md.sq(INK, 2.2)));
      const fly = [0, 1, 2, 3].map((i) => W.sprite(P.note([PAL.mustard.lit, PAPER, PAL.persimmon.lit, PAPER][i], 0.7, i % 2 === 1)));
      const land = [0, 1].map((k) => W.sprite(mark(burst(9, 0.45, 0.2, 0.3, 0.06, 11 + k))));

      const key = (a, b, t0, t1) => [[t0, a, 'inOutQuint'], [t1 - 4 * F, b, 'linear']];
      W.setCamera([[0, [0, 1.5, -0.4, 11, -5, 8.6]], [T.b[1] - 4 * F, [0, 1.5, -0.4, 12, -1.5, 8.3], 'linear'],
        ...key([X.monk + 0.2, 1.3, 0, 14, -7, 7.6], [X.monk + 0.2, 1.3, 0, 15, -3.5, 7.4], T.b[1], T.b[2]),
        ...key([X.poet - 0.2, 1.3, 0, 14, 6, 7.6], [X.poet - 0.2, 1.3, 0, 15, 2.5, 7.4], T.b[2], T.b[3]),
        ...key([0, 1.2, 0.4, 16, -4, 10.6], [0, 1.2, 0.4, 17, -1, 10.3], T.b[3], T.b[4]),
        [T.b[4] + 2 * F, [0, 1.55, -0.2, 15, 0, 13.4], 'inOutQuint'], [T.play, [0, 1.55, -0.2, 16, 1.5, 13.0], 'linear'],
        [T.play + 0.02, [0, 0.62, 0.5, 18, 0, 13.6], 'linear'], [T.quiz + 1, [0, 0.62, 0.5, 18, 0, 13.6]]]);   // for the check: everything above the clue card at the bottom, the wall top cropped

      const DIST = [8.5, 7.5, 7.5, 10.4], END = 13.2, L = (d) => ({ height: 0.072 * d, cap: 0.047 * d });   // lettering scales with the framing
      TEXT.slice(0, 4).forEach((s, i) => { W.label({ word: s.word }, i ? T.b[i] + 3 * F : -1, T.b[i + 1] - 5 * F, [-0.5, 0.68, 0.4], null, { height: L(DIST[i]).height, look: T.b[i] + 1.0 });
        W.label({ note: s.note }, i ? T.b[i] + 6 * F : -1, T.b[i + 1] - 5 * F, null, [0.1, -0.76, -0.5], { tilt: i % 2 ? 0.025 : -0.025, cap: L(DIST[i]).cap, look: T.b[i] + 1.0 }); });
      W.label({ word: TEXT[4].word }, T.b[4] + 6 * F, T.play + 0.005, [-0.5, 0.7, 0], null, { height: L(END).height, look: T.play - 0.2 });
      W.label({ note: TEXT[4].note }, T.b[4] + 10 * F, T.play + 0.005, null, [0.05, -0.76, -1.0], { tilt: -0.015, cap: L(END).cap, look: T.play - 0.2 });

      // a hop from off to one side, landing at time t1
      const hop = (q, t0, t1, from, to, h) => { const u = K.seg(q, t0, t1); return [K.lerp(from[0], to[0], u), h * Math.sin(Math.PI * u) + K.lerp(from[1], to[1], u), K.lerp(from[2], to[2], u)]; };
      const monkAt = (q) => hop(q, T.b[1] - 3 * F, T.b[1] + 3 * F, [X.monk - 4.5, 0, 0.2], [X.monk, 0, -0.1], 2.2);
      const poetAt = (q) => hop(q, T.b[2] - 3 * F, T.b[2] + 3 * F, [X.poet + 4.5, 0, 0.2], [X.poet, 0, -0.1], 2.2);
      const DROP = IX.map((_, i) => T.b[3] + (2 + i * 6) * F), instAt = (i, q) => [IX[i], 4.2 * (1 - K.seg(q, DROP[i] - 4 * F, DROP[i], K.ease.in)), 1.55 + (i % 2) * 0.25];

      return {
        targets: { monk: [monkRig.outer], poet: [poetRig.outer], inst: inst.map((r) => r.outer) },
        update(t) {
          const [q, n] = W.onTwos(t), quiz = t >= T.play + 0.01;
          W.shoot(t);
          const all = q >= T.b[4] && !quiz;
          // the king nods along
          king.userData.head.rotation.x = quiz ? 0 : (q < T.b[1] || all ? 0.12 : 0.04) * (Math.floor(n / 3) % 2);
          // the monk arrives and sings one line
          monkRig.set(quiz ? [X.monk, 0, -0.1] : monkAt(q), quiz ? [X.monk, 0, -0.1] : monkAt(q - F)); monkRig.outer.visible = q >= T.b[1] - 3 * F || quiz;
          W.squash(monk, 1 - (quiz ? 0 : 0.18 * wobble(q - T.b[1] - 3 * F + F * 0.5, 3.2, 8)));
          const singing = !quiz && q >= T.b[1] + 5 * F; monk.userData.mouth.visible = singing && Math.floor(n / 4) % 2 === 0; monk.userData.head.rotation.x = singing ? -0.12 * (Math.floor(n / 4) % 2) : 0;
          sung.forEach((m, i) => { const per = 15 * F, st = T.b[1] + 5 * F + i * 3 * F, x = (((q - st) % per) + per) % per, live = singing && q >= st && x < 10 * F; m.visible = live; if (!live) return; const k = x / (10 * F); m.position.set(X.monk + 0.55 + k * 0.5, 2.0 + k * 1.2, -0.1); m.scale.setScalar(pop(x, 0.2)); });
          // the troubadour arrives and plays
          poetRig.set(quiz ? [X.poet, 0, -0.1] : poetAt(q), quiz ? [X.poet, 0, -0.1] : poetAt(q - F)); poetRig.outer.visible = q >= T.b[2] - 3 * F || quiz;
          W.squash(poetG, 1 - (quiz ? 0 : 0.18 * wobble(q - T.b[2] - 3 * F + F * 0.5, 3.2, 8)));
          const playing = !quiz && q >= T.b[2] + 5 * F, beat = Math.floor((q - T.b[2]) / (4 * F) + 1e-3); lute.rotation.z = 0.7 + (playing ? 0.07 * (beat % 2 ? 1 : -1) : 0); poet.userData.head.rotation.z = playing ? 0.08 * (beat % 2 ? 1 : -1) : 0;
          fly.forEach((m, i) => { const per = 16 * F, st = T.b[2] + 5 * F + i * 4 * F, x = (((q - st) % per) + per) % per, live = playing && q >= st && x < 10 * F; m.visible = live; if (!live) return; const k = x / (10 * F); m.position.set(X.poet - 0.6 - k * (0.5 + i * 0.2), 1.3 + k * 1.7, 0.4); m.scale.setScalar(pop(x, 0.2)); });
          // the instruments drop in, one after another
          inst.forEach((r, i) => { const p = quiz ? [IX[i], 0, 1.55 + (i % 2) * 0.25] : instAt(i, q); r.set(p, quiz ? p : instAt(i, q - F), 0.5); r.outer.visible = q >= DROP[i] - 4 * F || quiz; const lx = q - DROP[i]; W.squash(r.inner, 1 - (quiz ? 0 : 0.2 * wobble(lx + F * 0.5, 3.2, 8))); r.inner.scale.multiplyScalar([0.7, 0.72, 0.68, 0.72][i]); });
          land.forEach((m, k) => { let on = false; DROP.forEach((d, i) => { const x = q - d; if (!quiz && x >= k * F - 1e-3 && x < (k + 1) * F - 1e-3) { on = true; m.position.set(IX[i], 0.2, 1.7); } }); m.visible = on; m.scale.setScalar(k ? 1.25 : 0.9); });
          // everyone plays: the vielle's bow saws, the naker sticks beat
          const sawing = !quiz && q >= DROP[1] + 4 * F; bow.position.x = 0.2 + (sawing ? 0.12 * ((Math.floor(n / 2) % 2) ? 1 : -1) : 0);
          const beating = !quiz && q >= DROP[3] + 2 * F; nak.userData.sticks.forEach((s, k) => { s.position.y = 0.72 + (beating && (Math.floor(n / 2) + k) % 2 ? 0.16 : 0); });
          W.finish(quiz ? 200 : q);
        },
      };
    },

    sound(k) {
      const CH = ['D4', 'F4', 'E4', 'G4', 'F4', 'E4', 'D4', 'E4', 'F4', 'E4', 'D4', 'D4'], DANCE = ['D4', 'A4', 'D5', 'A4', 'F4', 'A4', 'C5', 'A4', 'G4', 'B4', 'D5', 'B4', 'A4', 'C5', 'E5', 'A4'];
      const DROP = IX.map((_, i) => T.b[3] + (2 + i * 6) * F);
      k.bed('room', 0, T.play, { gain: 0.7 });
      snd.bell(k, 0.1, 'D5', { gain: 0.3 }); k.play('stamp', 0, { gain: 0.45 }); k.play('slap', 0.1, { gain: 0.25 });
      TEXT.forEach((s, i) => { if (!i) return; const w = i < 4 ? T.b[i] + 3 * F : T.b[4] + 6 * F; k.play('stamp', w, { gain: 0.7, pan: -0.3 }); k.play('slap', w + 3 * F, { gain: 0.25 }); });
      // the monk
      k.play('whoosh', T.b[1] - 4 * F, { gain: 0.5, dur: 0.4, pan: -0.4 }); k.play('thud', T.b[1] + 3 * F, { gain: 0.35, pan: -0.4 });
      for (let t = T.b[1] + 5 * F, i = 0; t < T.play - 0.4; t += 3 * F, i++) snd.voice(k, t, CH[i % CH.length], 0.32, { gain: t >= T.b[2] ? 0.035 : 0.07, pan: -0.45 });
      // the troubadour
      k.play('whoosh', T.b[2] - 4 * F, { gain: 0.8, dur: 0.45, pan: 0.4 }); k.play('tock', T.b[2] + 3 * F, { gain: 0.8, f: 380, pan: 0.4 });
      for (let t = T.b[2] + 5 * F, i = 0; t < T.play - 0.4; t += 2 * F, i++) snd.pluck(k, t, DANCE[i % 16], { gain: t >= T.b[3] ? 0.08 : 0.15, pan: 0.45 });
      // the instruments land, each with its own sound
      k.play('whoosh', T.b[3] - 4 * F, { gain: 0.6, dur: 0.45 });
      DROP.forEach((d, i) => { k.play('thud', d, { gain: 0.45, pan: (i - 1.5) * 0.2 }); k.play('tock', d, { gain: 0.5, f: 300 + i * 60, pan: (i - 1.5) * 0.2 }); });
      ['D4', 'F4', 'A4', 'D5', 'F5'].forEach((n, i) => snd.pluck(k, DROP[0] + 2 * F + i * 0.06, n, { gain: 0.12, pan: -0.3 }));
      snd.bowed(k, DROP[1] + 2 * F, 'A3', 0.7, { gain: 0.07, pan: -0.1 }); snd.shawm(k, DROP[2] + 2 * F, 'D5', 0.5, { gain: 0.06, pan: 0.1 }); snd.naker(k, DROP[3] + 2 * F, true, { pan: 0.3 }); snd.naker(k, DROP[3] + 4 * F, false, { pan: 0.3 });
      // all together
      snd.drone(k, T.b[4], T.play - T.b[4] - 0.3, { gain: 0.025 });
      for (let t = T.b[4], i = 0; t < T.play - 0.45; t += 4 * F, i++) snd.naker(k, t, i % 2 === 0, { gain: 0.45, pan: 0.2 });
      snd.chord(k, T.play - 0.5, ['D4', 'A4', 'D5'], 1.0, { gain: 0.05 });
    },
  });
}
