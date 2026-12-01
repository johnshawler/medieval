// SLIDES 1-5, EXPERIENCE 4: "Gregorian chant: one melody" (deck slide 4). The legend of the name, then the four
// things that make chant what it is, ending on the key word: monophony.
{
  const { PAL, INK, PAPER, F, at, inkWorld, props, medieval, court, snd } = INKTOON;
  // ---------------------------------------------------------------- content (slide 4)
  const TEXT = [
    { word: 'GREGORIAN CHANT', note: 'named for Pope Gregory I (pope 590–604)' },
    { word: 'LEGEND', note: 'a dove sang the chants into his ear' },
    { word: 'ONE MELODY', note: 'everyone sings the same line together' },
    { word: 'VOICES ONLY', note: 'no instruments and no harmony' },
    { word: 'LATIN WORDS', note: 'sung at daily prayer by monks and nuns' },
    { word: 'FLOWING RHYTHM', note: 'no steady beat; the music follows the words' },
    { word: 'MONOPHONY', note: 'one melodic line, with nothing else going on' },
  ];
  // the one line of chant: how high each note sits, in word groups of uneven length
  const GROUPS = [[0, 1, 1], [2, 1], [1, 2, 3, 2], [1, 0], [1, 1, 0]], LINE = GROUPS.flat();
  const T = { b: [0, 30, 60, 90, 120, 150, 180].map(at), play: at(216) }; T.quiz = T.play + 0.4;
  const GX = -8.5, SX = [-2.7, -0.9, 0.9, 2.7], IX = 4.6, IQ = 4.0;

  registerStyle({
    id: 's4', name: 'Ink and Toon', title: 'Gregorian chant: one melody', slides: 'Slide 4', question: 'Is Gregorian chant monophonic or polyphonic? How can you tell?',
    duration: T.play + 0.6, play: T.play, quizAt: T.quiz,
    fonts: ['260px "Anton"', '700 150px "Caveat"'],
    render: { samples: 16, preview: 2, shutter: 0, tone: 'linear', exposure: 1, bloom: 0, vignette: 0, grain: 0, fov: 26, background: PAL.teal.lit },
    beats: [
      { t0: T.b[0], t1: T.b[1], key: T.b[0] + 20 * F, text: [TEXT[0].word, TEXT[0].note], moves: 'Opens on Pope Gregory in a tall white hat, standing alone. He looks up; something white flutters in at the top of the frame.', camera: 'Long lens on the pope, slow drift.', sound: 'Room tone in a stone church, one low held sung tone.' },
      { t0: T.b[1], t1: T.b[2], key: T.b[1] + 22 * F, text: [TEXT[1].word, TEXT[1].note], moves: 'A dove flaps down onto his shoulder and folds its wings. Small square notes hop from its beak to his ear, one at a time; he tilts his head to listen.', camera: 'Pushes in closer on the dove and the ear.', sound: 'Wing flaps on twos, then a soft high sung note for each square.' },
      { t0: T.b[2], t1: T.b[3], key: T.b[2] + 24 * F, text: [TEXT[2].word, TEXT[2].note], moves: 'Two monks and two nuns behind a long sheet. They bob together and ONE row of black square notes steps across the sheet as they sing. A black tag over each head shows they share the line.', camera: 'Whips right to the choir, looking down on the sheet.', sound: 'One line in unison from four voices, no beat, a long church echo.' },
      { t0: T.b[3], t1: T.b[4], key: T.b[3] + 13 * F, text: [TEXT[3].word, TEXT[3].note], moves: 'A lute hops in from the left and the nakers from the right. A red ink X stamps over each, and they hop straight back out. The singers never stop.', camera: 'Pulls back to hold both sides.', sound: 'Two hops, a strum and a drum stroke cut off by two stamps and a buzz; the chant carries on.' },
      { t0: T.b[4], t1: T.b[5], key: T.b[4] + 22 * F, text: [TEXT[4].word, TEXT[4].note], moves: 'Lines of handwriting ink in under the notes, word by word. The singers bow their heads once, then sing on.', camera: 'Whips in and higher to read the sheet.', sound: 'Pen strokes under the chant.' },
      { t0: T.b[5], t1: T.b[6], key: T.b[5] + 22 * F, text: [TEXT[5].word, TEXT[5].note], moves: 'An inked curve swings over each word’s notes. The groups are all different lengths, and each note lifts in turn as the voices reach it, like a wave, not a march.', camera: 'Slides along the sheet from the other side.', sound: 'The chant again, long and short notes following the words, no drum.' },
      { t0: T.b[6], t1: T.play, key: T.play - 0.3, text: [TEXT[6].word, TEXT[6].note], moves: 'The whole choir and the finished sheet: one line of notes, the words under them, four singers in step. Holds.', camera: 'Settles on the choir and the sheet and holds.', sound: 'The last phrase lands on one long unison note that rings out.' },
    ],
    quiz: { key: T.quiz, prompt: 'Look at the sheet and choose.', how: 'Four questions with the choir posed and the lute and nakers set at the sides. "Is Gregorian chant monophonic or polyphonic?" "How can you tell?" (three statements from slides 4 and 6). "Chant is voices only: tap the two things you would not hear in it" (tap the lute and the nakers). "What does chant’s rhythm follow?"', points: 5 },
    check: [
      { type: 'choice', low: true, prompt: 'Is Gregorian chant monophonic or polyphonic?', options: ['monophonic', 'polyphonic'], answer: 0 },
      { type: 'choice', low: true, prompt: 'How can you tell?', options: ['everyone sings the same line together', 'two or more different melodies at the same time', 'a second voice travels along with the chant'], answer: 0 },
      { type: 'pick', prompt: 'Chant is voices only. Tap the two things you would not hear in it.', need: 2, right: ['lute', 'nakers'], names: { singers: 'the singers', lute: 'the lute', nakers: 'the nakers' } },
      { type: 'choice', low: true, prompt: 'What does the rhythm of chant follow?', options: ['a steady beat', 'the words', 'the dancing'], answer: 1 },
    ],

    build(S) {
      const { THREE, K, scene } = S, W = inkWorld(S, { wide: 6, centre: [-3, 0], sunSize: 10 }), P = props(W), Md = medieval(W, P), C = court(W, P, Md), { M, ink, group, pop, wobble, rig } = W, { mark, burst } = ink;

      // ---- Gregory and the dove
      const pope = C.pope(); pope.position.set(GX, 0, 0); pope.rotation.y = 0.25; scene.add(pope);
      const staff = group(); staff.position.set(GX + 0.78, 0, 0.12); P.rod(0.04, 1.32, M.mustard, staff, { line: 3 }).position.y = 0.7; P.ball(0.08, M.mustard, 0, 1.38, 0, staff, { line: 3 });
      const dove = C.dove(), doveRig = rig(dove); dove.scale.setScalar(0.95); dove.rotation.y = Math.PI;
      const whisper = [0, 1, 2].map(() => W.sprite(Md.sq(INK, 0.75)));
      // ---- the choir and the sheet
      const singers = SX.map((x, i) => { const m = Md.pawn({ kind: i % 2 ? 'nun' : 'monk', robe: M.navyFlat }); m.position.set(x, 0, -1.3); m.rotation.y = (1.5 - i) * 0.08; scene.add(m); return m; });
      const tags = singers.map(() => W.sprite(Md.sq(INK, 2.0)));
      const sheet = Md.parchment(7.6, 2.5, 0); sheet.position.set(0, 0, 0.9); scene.add(sheet);
      const gx = []; { let x = -3.3; GROUPS.forEach((g, j) => { gx.push(g.map(() => { const v = x; x += 0.44; return v; })); x += 0.34; }); }
      const flatX = gx.flat(), notes = LINE.map((h, i) => { const n = Md.sq(INK, 2.1); n.position.set(flatX[i], 0.0 + h * 0.26, 0.006); sheet.userData.top.add(n); return n; });
      // the words: a line of handwriting under each group, and a curve over it
      const words = gx.map((xs, j) => { const r = K.rng(40 + j), x0 = xs[0] - 0.12, x1 = xs[xs.length - 1] + 0.12, pts = []; for (let k = 0; k <= 16; k++) { const u = k / 16; pts.push([x0 + (x1 - x0) * u, -0.62 + 0.05 * Math.sin(u * 23 + j) + r.range(-0.02, 0.02)]); } const m = mark([[pts, 0.05, 'both']], null, 0); m.position.z = 0.006; sheet.userData.top.add(m); return m; });
      const slurs = gx.map((xs, j) => { const x0 = xs[0] - 0.08, x1 = xs[xs.length - 1] + 0.08, top = Math.max(...GROUPS[j]) * 0.26 + 0.36; const m = mark([[Array.from({ length: 13 }, (_, k) => { const u = k / 12; return [x0 + (x1 - x0) * u, top - 0.18 + 0.22 * Math.sin(Math.PI * u)]; }), 0.045, 'both']], PAL.persimmon.shade, 0); m.position.z = 0.007; sheet.userData.top.add(m); return m; });
      // ---- the instruments that are turned away
      const lute = Md.lute(), luteRig = rig(lute); lute.scale.setScalar(0.9); lute.rotation.set(-0.08, 0.4, 0.1);
      const nak = Md.nakers(), nakRig = rig(nak); nak.scale.setScalar(0.95); nak.rotation.y = -0.4;
      const xs = [0, 1].map(() => W.sprite(C.cross(0.55)));

      const key = (a, b, t0, t1) => [[t0, a, 'inOutQuint'], [t1 - 4 * F, b, 'linear']];
      const DIST = [7.8, 5.8, 12.2, 15.3, 9.4, 9.4], END = 12.5, L = (d) => ({ height: 0.072 * d, cap: 0.047 * d });   // lettering scales with the framing
      W.setCamera([[0, [GX + 0.3, 1.1, 0, 14, -7, 8.0]], [T.b[1] - 4 * F, [GX + 0.3, 1.1, 0, 15, -4, 7.8], 'linear'],
        ...key([GX + 0.45, 1.35, 0, 12, 14, 6.0], [GX + 0.45, 1.35, 0, 13, 17, 5.8], T.b[1], T.b[2]),
        ...key([0, 1.0, -0.1, 29, -6, 12.4], [0, 1.0, -0.1, 30, -3, 12.2], T.b[2], T.b[3]),
        ...key([0, 0.85, 0.2, 22, 0, 15.6], [0, 0.85, 0.2, 23, 2, 15.3], T.b[3], T.b[4]),
        ...key([-0.6, 0.0, 1.1, 70, 6, 9.6], [-0.6, 0.0, 1.1, 71, 3, 9.4], T.b[4], T.b[5]),
        ...key([0.6, 0.0, 1.1, 71, -7, 9.6], [0.6, 0.0, 1.1, 72, -4, 9.4], T.b[5], T.b[6]),
        [T.b[6] + 2 * F, [0, 0.95, -0.1, 31, 0, 12.8], 'inOutQuint'], [T.play, [0, 0.95, -0.1, 32, 1.5, 12.5], 'linear'],
        [T.play + 0.02, [0, 0.55, 0.3, 29, 0, 14.2], 'linear'], [T.quiz + 1, [0, 0.55, 0.3, 29, 0, 14.2]]]);   // for the check: wide enough for the lute and nakers at the sides

      TEXT.slice(0, 6).forEach((s, i) => { W.label({ word: s.word }, i ? T.b[i] + 3 * F : -1, T.b[i + 1] - 5 * F, [-0.5, 0.68, 0.4], null, { height: L(DIST[i]).height, look: T.b[i] + 1.0 });
        W.label({ note: s.note }, i ? T.b[i] + 6 * F : -1, T.b[i + 1] - 5 * F, null, [0.05, -0.76, -0.5], { tilt: i % 2 ? 0.02 : -0.02, cap: L(DIST[i]).cap, look: T.b[i] + 1.0 }); });
      W.label({ word: TEXT[6].word }, T.b[6] + 4 * F, T.play + 0.005, [-0.5, 0.7, 0], null, { height: L(END).height * 1.15, look: T.play - 0.2 });
      W.label({ note: TEXT[6].note }, T.b[6] + 8 * F, T.play + 0.005, null, [0.05, -0.76, -0.8], { tilt: -0.015, cap: L(END).cap, look: T.play - 0.2 });

      // timings inside the beats
      const NOTE0 = T.b[2] + 4 * F, noteAt = (i) => NOTE0 + i * F;                                   // the line writes itself across, one note a drawing
      const WORD = (j) => T.b[4] + (5 + j * 4) * F, SLUR = (j) => T.b[5] + (4 + j * 4) * F;
      const IN = T.b[3] + 2 * F, STAMP = T.b[3] + 10 * F, OUT = T.b[3] + 16 * F;
      const dovePos = (q) => { const u = K.seg(q, T.b[1] - 6 * F, T.b[1] + 2 * F, K.ease.out); return [K.lerp(GX + 3.6, GX + 0.8, u), K.lerp(3.4, 1.56, u) + 0.5 * Math.sin(Math.PI * u), K.lerp(0.8, 0.12, u)]; };
      const visit = (q, side) => { const x0 = side * (IX + 4), x1 = side * IX; if (q < IN) return [x0, 0, 0.2]; if (q < IN + 4 * F) { const u = K.seg(q, IN, IN + 4 * F); return [K.lerp(x0, x1, u), 1.8 * Math.sin(Math.PI * u), 0.2]; } if (q < OUT) return [x1, 0, 0.2]; const u = K.seg(q, OUT, OUT + 4 * F); return [K.lerp(x1, x0, u), 1.8 * Math.sin(Math.PI * u), 0.2]; };

      return {
        targets: { singers, lute: [luteRig.outer], nakers: [nakRig.outer] },
        update(t) {
          const [q, n] = W.onTwos(t), quiz = t >= T.play + 0.01;
          W.shoot(t);
          // the dove flies in and sings into Gregory's ear
          doveRig.set(dovePos(q), dovePos(q - F), 0.5); doveRig.outer.visible = q >= T.b[1] - 6 * F && q < T.b[2] + 2 * F && !quiz;
          const flying = q < T.b[1] + 2 * F; dove.userData.wings.forEach((w, s) => { w.rotation.x = (s ? -1 : 1) * (flying ? (n % 2 ? 1.1 : -0.3) : 0.15); });
          pope.userData.head.rotation.z = q >= T.b[1] + 4 * F ? -0.16 : 0; pope.userData.head.rotation.x = q < T.b[1] - 6 * F ? 0 : -0.1;
          whisper.forEach((m, i) => { const per = 9 * F, st = T.b[1] + 6 * F + i * 3 * F, x = (((q - st) % per) + per) % per, live = !quiz && q >= st && q < T.b[2] && x < 6 * F; m.visible = live; if (!live) return; const k = x / (6 * F); m.position.set(GX + 0.46 - 0.2 * k, 1.44 + 0.1 * Math.sin(Math.PI * k) - 0.06 * k, 0.24); m.scale.setScalar(pop(x, 0.15)); });
          // the choir: one line, everybody together
          const singing = !quiz && q >= NOTE0, bob = singing && Math.floor(n / 3) % 2, bow = !quiz && q >= T.b[4] + F && q < T.b[4] + 5 * F;
          singers.forEach((m, i) => { m.position.y = bob ? 0.06 : 0; m.userData.mouth.visible = singing && !bow; m.userData.head.rotation.x = bow ? 0.5 : bob ? -0.1 : 0; tags[i].visible = quiz || q >= NOTE0; tags[i].position.set(SX[i], 2.0 + (bob ? 0.06 : 0), -1.3); });
          // the flowing wave: during the rhythm beat, the note being sung lifts
          const wave = !quiz && q >= T.b[5] ? Math.floor((q - T.b[5]) / F + 1e-3) % (LINE.length + 4) : -1;
          notes.forEach((m, i) => { const x = q - noteAt(i), on = quiz || x >= 0; m.visible = on; m.scale.setScalar(quiz ? 1 : Math.max(pop(x, 0.18), 1e-3)); m.position.z = 0.006; m.position.y = LINE[i] * 0.26 + (i === wave ? 0.12 : 0); });
          words.forEach((m, j) => { const x = q - WORD(j); m.visible = quiz || x >= 0; m.scale.set(quiz ? 1 : Math.max(1e-3, Math.min(1, (x + F) / (4 * F))), 1, 1); });
          slurs.forEach((m, j) => { const x = q - SLUR(j); m.visible = quiz || x >= 0; m.scale.setScalar(quiz ? 1 : Math.max(pop(x, 0.2), 1e-3)); });
          // the instruments that are not allowed
          const lp = quiz ? [-IQ, 0, 0.7] : visit(q, -1), np = quiz ? [IQ, 0, 0.7] : visit(q, 1);
          luteRig.set(lp, quiz ? lp : visit(q - F, -1), 0.5); nakRig.set(np, quiz ? np : visit(q - F, 1), 0.5); luteRig.outer.visible = quiz || (q >= IN - F && q < OUT + 5 * F); nakRig.outer.visible = luteRig.outer.visible;
          xs.forEach((m, k) => { const x = q - STAMP - k * F, on = !quiz && x >= 0 && q < OUT; m.visible = on; m.position.set((k ? 1 : -1) * IX, 1.1, 0.6); m.scale.setScalar(Math.max(pop(x, 0.15), 1e-3)); m.rotation.z = 0.1 * wobble(x, 4, 8); });
          W.squash(lute, 1 - (quiz ? 0 : 0.15 * wobble(q - IN - 4 * F + F * 0.5, 3.2, 8))); lute.scale.multiplyScalar(0.9);
          W.finish(quiz ? 200 : q);
        },
      };
    },

    sound(k) {
      const PITCH = ['D4', 'E4', 'F4', 'G4'], NOTE0 = T.b[2] + 4 * F;
      const IN = T.b[3] + 2 * F, STAMP = T.b[3] + 10 * F, OUT = T.b[3] + 16 * F;
      k.bed('room', 0, T.play, { gain: 0.7 });
      k.play('stamp', 0, { gain: 0.45 }); k.play('slap', 0.1, { gain: 0.25 });
      for (const d of [-5, 5]) k.tone(0.2, { f: 'D3', detune: d, dur: T.b[2] - 0.4, gain: 0.04, a: 0.6, hold: T.b[2] - 1.6, pan: -0.3, verb: 0.45 });
      TEXT.forEach((s, i) => { if (!i) return; const w = i < 6 ? T.b[i] + 3 * F : T.b[6] + 4 * F; k.play('stamp', w, { gain: 0.65, pan: -0.3 }); k.play('slap', w + 3 * F, { gain: 0.25 }); if (i !== 6) k.play('whoosh', T.b[i] - 4 * F, { gain: 0.4, dur: 0.35 }); });
      // the dove
      for (let t = T.b[1] - 6 * F; t < T.b[1] + 2 * F; t += 2 * F) k.noise(t, { dur: 0.06, filter: 'bandpass', f: 1800, q: 1.2, gain: 0.07, a: 0.01, pan: 0.3 });
      for (let t = T.b[1] + 6 * F, i = 0; t < T.b[2] - 0.2; t += 3 * F, i++) snd.voice(k, t, ['A5', 'G5', 'A5', 'F5', 'G5'][i % 5], 0.22, { gain: 0.035, pan: 0.25 });
      // the chant: one line, four voices in unison; long and short notes follow the word groups
      const DUR = GROUPS.map((g) => g.map((_, i) => (i === g.length - 1 ? 3 : 2) * F)).flat();
      const phrase = (t0, gain) => { let t = t0; LINE.forEach((h, i) => { for (const p of [-0.45, -0.15, 0.15, 0.45]) snd.voice(k, t, PITCH[h], DUR[i] + 0.12, { gain, pan: p }); t += DUR[i]; }); return t; };
      let t = NOTE0; while (t < T.play - 1.2) t = phrase(t, t > T.b[3] && t < T.b[4] ? 0.028 : 0.04) + 2 * F;
      for (const p of [-0.45, -0.15, 0.15, 0.45]) snd.voice(k, Math.min(t, T.play - 1.1), 'D4', 1.1, { gain: 0.045, pan: p });
      // the instruments, turned away
      k.play('swish', IN, { gain: 0.5, pan: -0.6 }); k.play('swish', IN, { gain: 0.5, pan: 0.6 }); k.play('thud', IN + 4 * F, { gain: 0.4 });
      snd.pluck(k, IN + 5 * F, 'D4', { gain: 0.14, pan: -0.6 }); snd.pluck(k, IN + 5 * F, 'A4', { gain: 0.1, pan: -0.6 }); snd.naker(k, IN + 6 * F, true, { pan: 0.6, gain: 0.8 });
      k.play('stamp', STAMP, { gain: 0.9, pan: -0.6 }); k.play('stamp', STAMP + F, { gain: 0.9, pan: 0.6 }); k.play('error', STAMP + 2 * F, { gain: 0.5 });
      k.play('swish', OUT, { gain: 0.45, pan: -0.7 }); k.play('swish', OUT, { gain: 0.45, pan: 0.7 });
      // pen strokes for the words
      for (let j = 0; j < GROUPS.length; j++) k.play('stroke', T.b[4] + (5 + j * 4) * F, { material: 'pen', dur: 0.2, gain: 1.1, minor: true });
    },
  });
}
