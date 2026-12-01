// SLIDES 1-5, EXPERIENCE 5: "Guido makes music readable" (deck slide 5). Learning by ear and rough signs, then
// Guido's lines fix each pitch, his note names, and a singer reading a new chant straight from the page.
{
  const { PAL, INK, PAPER, F, at, inkWorld, props, medieval, court, snd } = INKTOON;
  // ---------------------------------------------------------------- content (slide 5)
  const TEXT = [
    { word: 'LEARN IT BY EAR', note: 'singers memorized hundreds of chants' },
    { note: 'written signs showed only the rough shape of a tune' },
    { word: 'c. 1025', note: 'lines and spaces fixed each exact pitch' },
    { word: 'GUIDO’S NOTE NAMES', note: 'Guido of Arezzo, Italian monk and music teacher' },
    { word: 'READ IT FROM THE PAGE', note: 'a brand-new chant, without hearing it first' },
    { word: '4 LINES THEN, 5 LINES TODAY', note: 'his syllables grew into do–re–mi' },
  ];
  const NAMES = ['ut', 're', 'mi', 'fa', 'sol', 'la'];
  const TUNE = [1, 2, 3, 2, 4, 3, 1];                      // the old tune, as a pitch step on the staff for each sign
  const NEW = [2, 4, 5, 4, 3, 2];                          // the brand-new chant the singer reads alone
  const T = { b: [0, 33, 63, 96, 132, 168].map(at), play: at(210) }; T.quiz = T.play + 0.4;
  const GXp = -1.7, SXp = 1.7, LY = [-0.45, -0.15, 0.15, 0.45, 0.75], py = (p) => -0.45 + p * 0.15;   // staff lines on the sheet, and where step p sits

  registerStyle({
    id: 's5', name: 'Ink and Toon', title: 'Guido makes music readable', slides: 'Slide 5', question: 'What changed when Guido of Arezzo put chant on lines?',
    duration: T.play + 0.6, play: T.play, quizAt: T.quiz,
    fonts: ['260px "Anton"', '700 150px "Caveat"'],
    render: { samples: 16, preview: 2, shutter: 0, tone: 'linear', exposure: 1, bloom: 0, vignette: 0, grain: 0, fov: 26, background: PAL.teal.lit },
    beats: [
      { t0: T.b[0], t1: T.b[1], key: T.b[0] + 24 * F, text: [TEXT[0].word, TEXT[0].note], moves: 'Opens on a teacher (Guido, a monk) singing a phrase to a young singer, who sings it back. Chant books drop one after another onto a pile beside the singer.', camera: 'Long lens on the two singers and the pile, slow drift.', sound: 'A phrase sung low, the same phrase sung back higher; a soft thump for each book.' },
      { t0: T.b[1], t1: T.b[2], key: T.b[1] + 22 * F, text: [TEXT[1].note], moves: 'On the sheet between them, curly signs ink in one by one, rising and falling. A question mark pops over the singer: which note, exactly?', camera: 'Tilts down onto the sheet.', sound: 'Pen squiggles, a rising and falling hum with no clear notes, a little “huh?” blip.' },
      { t0: T.b[2], t1: T.b[3], key: T.b[2] + 26 * F, text: [TEXT[2].word, TEXT[2].note], moves: 'A quill draws four lines across the sheet, one after another. Then each curly sign snaps into a square note sitting exactly on a line or in a space.', camera: 'Swings round to look down the lines.', sound: 'Four long pen strokes, then a click and a clear sung note for every sign that snaps into place.' },
      { t0: T.b[3], t1: T.b[4], key: T.b[3] + 30 * F, text: [TEXT[3].word, TEXT[3].note], moves: 'The old notes hop off. Six new notes step up the staff one at a time, each with its name written under it: ut, re, mi, fa, sol, la.', camera: 'Pushes in on the left half of the sheet to read the names.', sound: 'Six sung notes rising up the scale, C to A.' },
      { t0: T.b[4], t1: T.b[5], key: T.b[4] + 28 * F, text: [TEXT[4].word, TEXT[4].note], moves: 'Guido turns his back and stays silent. A brand-new chant pops onto the right half of the sheet, note by note, and the singer sings each one as it appears. A tick lands over the singer.', camera: 'Whips right to the singer and the new notes.', sound: 'The singer’s voice alone, note for note with the page, then a bright ding.' },
      { t0: T.b[5], t1: T.play, key: T.play - 0.3, text: [TEXT[5].word, TEXT[5].note], moves: 'A fifth line, in red, slides in above the other four. The whole sheet: Guido’s names on the left, the new chant on the right. Holds.', camera: 'Pulls back to the whole sheet and both singers, and holds.', sound: 'A paper slide, then ut, re, mi sung once more and a closing chord.' },
    ],
    quiz: { key: T.quiz, prompt: 'Read the staff.', how: 'The sheet is posed with Guido’s four lines and his six notes, names hidden. Four note names come up one at a time in shuffled order (re, fa, la, ut): tap that note. Then two choices: how singers learned a new chant before Guido, and how many lines his staff had.', points: 6 },
    check: [
      { type: 'match', low: true, prompt: 'Tap the note Guido gave this name.', names: Object.fromEntries(NAMES.map((n, i) => ['n' + i, ['1st', '2nd', '3rd', '4th', '5th', '6th'][i] + ' note' + (i === 0 ? ' (lowest)' : i === 5 ? ' (highest)' : '')])),
        clues: [['re', 'n1'], ['fa', 'n3'], ['la', 'n5'], ['ut', 'n0']] },
      { type: 'choice', low: true, prompt: 'Before Guido, how did singers learn a chant?', options: ['by ear', 'from the page'], answer: 0 },
      { type: 'choice', low: true, prompt: 'How many lines did Guido’s staff have?', options: ['4', '5', '6'], answer: 0 },
    ],

    build(S) {
      const { THREE, K, scene } = S, W = inkWorld(S, { wide: 3, centre: [0, 0], sunSize: 9 }), P = props(W), Md = medieval(W, P), C = court(W, P, Md), { M, ink, group, pop, wobble, rig } = W, { mark, burst } = ink;

      // ---- Guido, the singer, the pile of chant books
      const guido = Md.pawn({ kind: 'monk', robe: M.navyFlat }); guido.position.set(GXp, 0, -1.0); guido.rotation.y = 0.45; scene.add(guido);
      const singer = Md.pawn({ kind: 'monk', robe: M.tealProp }); singer.position.set(SXp, 0, -0.9); singer.rotation.y = -0.45; singer.scale.setScalar(0.84); scene.add(singer);
      const pile = [0, 1, 2, 3, 4, 5].map((i) => { const b = Md.book({ w: 0.8, d: 1.0, h: 0.2, cross: i === 5, cover: [M.red, M.navyFlat, M.mustard, M.red, M.tealProp, M.red][i] }), r = rig(b); b.rotation.y = [0.1, -0.2, 0.25, -0.1, 0.15, -0.25][i]; return r; });
      const PILE = [3.15, 0, -0.55];
      // ---- the sheet: curly signs, the staff lines, the notes
      const sheet = Md.parchment(5.4, 2.4, 0); sheet.position.set(0, 0, 0.9); scene.add(sheet); const top = sheet.userData.top;
      const NX = TUNE.map((_, i) => -2.25 + (i + 0.5) * 4.5 / TUNE.length);
      const signs = C.neumes(7, TUNE.length, 4.5).map((m, i) => { const g = new THREE.Group(); g.position.set(NX[i], py(TUNE[i]) - 0.02, 0.006); m.position.set(-NX[i] * 1, 0, 0); const h = new THREE.Group(); h.add(m); h.scale.setScalar(1.7); h.position.x = 0; g.add(h); top.add(g); return g; });
      const lines = LY.map((y, i) => { const g = new THREE.Group(); g.position.set(-2.5, y, 0.004); const m = mark([[[[0, 0], [5.0, 0]], 0.022, 'none']], i === 4 ? PAL.persimmon.lit : null, 0); g.add(m); top.add(g); return g; });
      const sq = (x, p) => { const n = Md.sq(INK, 2.0); n.position.set(x, py(p), 0.008); top.add(n); return n; };
      const oldNotes = TUNE.map((p, i) => sq(NX[i], p));
      const UX = NAMES.map((_, i) => -2.15 + i * 0.36), names = NAMES.map((_, i) => { const n = sq(UX[i], i); return n; });
      const tags = NAMES.map((s, i) => { const c = ink.caption(s, { height: 0.25 }); c.position.set(UX[i], -0.86, 0.01); top.add(c); return c; });
      const VX = NEW.map((_, i) => 0.35 + i * 0.36), newNotes = NEW.map((p, i) => sq(VX[i], p));
      const quill = Md.quill(); quill.scale.setScalar(0.8); top.add(quill);
      // ---- marks
      const huh = W.sprite(C.query(0.55)), ok = W.sprite(C.tick(0.55));
      const waves = [0, 1, 2].map((k) => W.sprite(P.wave(1.0, 0.1, k * 2.1, 0.05)));

      const key = (a, b, t0, t1) => [[t0, a, 'inOutQuint'], [t1 - 4 * F, b, 'linear']];
      const DIST = [9.4, 8.4, 7.6, 6.0, 7.0], END = 7.4, L = (d) => ({ height: 0.072 * d, cap: 0.047 * d });
      W.setCamera([[0, [0.7, 1.0, -0.7, 15, -5, 9.6]], [T.b[1] - 4 * F, [0.7, 1.0, -0.7, 16, -2, 9.4], 'linear'],
        ...key([0.3, 0.6, 0.3, 36, 5, 8.6], [0.3, 0.6, 0.3, 37, 2, 8.4], T.b[1], T.b[2]),
        ...key([-0.2, 0.1, 0.9, 48, -10, 7.7], [-0.2, 0.1, 0.9, 49, -7, 7.5], T.b[2], T.b[3]),
        ...key([-1.25, 0.0, 1.0, 58, 3, 6.1], [-1.25, 0.0, 1.0, 59, 0, 5.9], T.b[3], T.b[4]),
        ...key([1.3, 0.75, -0.1, 27, 8, 9.2], [1.3, 0.75, -0.1, 28, 5, 9.0], T.b[4], T.b[5]),
        [T.b[5] + 2 * F, [0, 0.35, 0.75, 46, 0, 9.2], 'inOutQuint'], [T.play, [0, 0.35, 0.75, 47, 1.5, 8.9], 'linear'],
        [T.play + 0.02, [-0.9, 0.1, 1.0, 62, 0, 7.0], 'linear'], [T.quiz + 1, [-0.9, 0.1, 1.0, 62, 0, 7.0]]]);   // for the check: Guido's staff, clear of the question

      TEXT.slice(0, 5).forEach((s, i) => { if (s.word) W.label({ word: s.word }, i ? T.b[i] + 3 * F : -1, T.b[i + 1] - 5 * F, [-0.5, 0.68, 0.4], null, { height: L(DIST[i]).height, look: T.b[i] + 1.0 });
        W.label({ note: s.note }, i ? T.b[i] + 6 * F : -1, T.b[i + 1] - 5 * F, null, [i === 4 ? 0.35 : 0.05, -0.76, -0.5], { tilt: i % 2 ? 0.02 : -0.02, cap: L(DIST[i]).cap, look: T.b[i] + 1.0, capDelay: s.word ? 3 : 0 }); });
      W.label({ word: TEXT[5].word }, T.b[5] + 6 * F, T.play + 0.005, [-0.5, 0.72, 0], null, { height: L(END).height * 0.78, look: T.play - 0.2 });
      W.label({ note: TEXT[5].note }, T.b[5] + 10 * F, T.play + 0.005, null, [0.35, -0.8, -0.8], { tilt: -0.015, cap: L(END).cap, look: T.play - 0.2 });

      // timings inside the beats
      const BOOK = (i) => T.b[0] + (6 + i * 4) * F, SIGN = (i) => T.b[1] + (3 + i * 2) * F, HUH = T.b[1] + 18 * F;
      const LINE = (i) => T.b[2] + (3 + i * 4) * F, SNAP = (i) => T.b[2] + (20 + i) * F, FIFTH = T.b[5] + 2 * F;
      const OFF = T.b[3] + F, NAME = (i) => T.b[3] + (6 + i * 4) * F, TURN = T.b[4] + 2 * F, NEWN = (i) => T.b[4] + (7 + i * 3) * F, TICK = T.b[4] + 26 * F;
      const bookAt = (i, q) => [PILE[0], i * 0.2 + 3.6 * (1 - K.seg(q, BOOK(i) - 3 * F, BOOK(i), K.ease.in)), PILE[2]];

      return {
        targets: Object.fromEntries(names.map((n, i) => ['n' + i, [n]])),
        update(t) {
          const [q, n] = W.onTwos(t), quiz = t >= T.play + 0.01, ph = Math.floor(n / 3) % 2;
          W.shoot(t);
          // before: teacher sings a phrase, the singer sings it back; books pile up
          const before = !quiz && q < T.b[2], teach = before && Math.floor(n / 9) % 2 === 0;
          guido.userData.mouth.visible = (before && teach) || (!quiz && q >= T.b[3] + 4 * F && q < T.b[4]); singer.userData.mouth.visible = (before && !teach) || (!quiz && q >= NEWN(0) && q < TICK);
          guido.userData.head.rotation.x = guido.userData.mouth.visible ? -0.1 * ph : 0; singer.userData.head.rotation.x = singer.userData.mouth.visible ? -0.12 * ph : 0;
          waves.forEach((m, k) => { m.visible = before && q < T.b[1] && k === Math.floor(n / 3) % 3; m.position.set(teach ? GXp + 0.9 : SXp - 0.9, 1.7, -0.9); m.scale.x = teach ? 1 : -1; });
          pile.forEach((r, i) => { const p = quiz ? [PILE[0], i * 0.2, PILE[2]] : bookAt(i, q); r.set(p, quiz ? p : bookAt(i, q - F), 0.4); r.outer.visible = quiz || q >= BOOK(i) - 3 * F; W.squash(r.inner, 1 - (quiz ? 0 : 0.2 * wobble(q - BOOK(i) + F * 0.5, 3.2, 8))); });
          // the rough signs, and the question
          signs.forEach((m, i) => { const x = q - SIGN(i); m.visible = !quiz && x >= 0 && q < SNAP(i); m.scale.setScalar(Math.max(pop(x, 0.18), 1e-3)); });
          const hx = q - HUH; huh.visible = !quiz && hx >= 0 && q < T.b[2] + 2 * F; huh.scale.setScalar(Math.max(pop(hx, 0.2), 1e-3)); huh.position.set(SXp + 0.05, 1.8, -0.9); huh.rotation.z = 0.1 * wobble(hx, 3, 6);
          // Guido's lines, drawn one after another with the quill
          lines.forEach((g, i) => { const x = q - LINE(Math.min(i, 3)), u = i === 4 ? (quiz ? 0 : K.seg(q, FIFTH, FIFTH + 4 * F)) : quiz ? 1 : K.seg(q, LINE(i), LINE(i) + 3 * F); g.visible = u > 0.001; g.scale.x = Math.max(u, 1e-3); });
          const li = Math.floor((q - LINE(0)) / (4 * F) + 1e-3), drawing = !quiz && li >= 0 && li < 4 && q < LINE(3) + 3 * F; quill.visible = drawing;
          if (drawing) { const u = K.seg(q, LINE(li), LINE(li) + 3 * F); quill.position.set(-2.5 + 5.0 * u, LY[li] + 0.02, 0.05); quill.rotation.z = -0.4; }
          // the signs snap into exact notes, then hop off for the note names
          oldNotes.forEach((m, i) => { const x = q - SNAP(i), off = q - OFF - (i % 3) * F; m.visible = !quiz && x >= 0 && off < 3 * F; m.scale.setScalar(off >= 0 ? Math.max(1 - off / (3 * F), 1e-3) : Math.max(pop(x, 0.15), 1e-3)); });
          names.forEach((m, i) => { const x = q - NAME(i); m.visible = quiz || x >= 0; m.scale.setScalar(quiz ? 1 : Math.max(pop(x, 0.18), 1e-3)); });
          tags.forEach((c, i) => { const x = q - NAME(i) - F; c.visible = !quiz && x >= 0; c.scale.setScalar(Math.max(pop(x, 0.18), 1e-3)); });
          // the new chant, read alone
          guido.rotation.y = !quiz && q >= TURN ? 0.45 + Math.PI * K.seg(q, TURN, TURN + 2 * F) : 0.45;
          newNotes.forEach((m, i) => { const x = q - NEWN(i); m.visible = !quiz && x >= 0; m.scale.setScalar(Math.max(pop(x, 0.18), 1e-3)); });
          const tx = q - TICK; ok.visible = !quiz && tx >= 0 && q < T.b[5] - 2 * F; ok.scale.setScalar(Math.max(pop(tx, 0.2), 1e-3)); ok.position.set(SXp + 0.75, 1.45, -0.9);
          W.finish(quiz ? 200 : q);
        },
      };
    },

    sound(k) {
      const C5 = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4'], P = ['B3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4'];
      const SIGN = (i) => T.b[1] + (3 + i * 2) * F, LINE = (i) => T.b[2] + (3 + i * 4) * F, SNAP = (i) => T.b[2] + (20 + i) * F, NAME = (i) => T.b[3] + (6 + i * 4) * F, NEWN = (i) => T.b[4] + (7 + i * 3) * F;
      k.bed('room', 0, T.play, { gain: 0.7 });
      k.play('stamp', 0, { gain: 0.45 }); k.play('slap', 0.1, { gain: 0.25 });
      TEXT.forEach((s, i) => { if (!i) return; const w = i < 5 ? T.b[i] + 3 * F : T.b[5] + 6 * F; if (s.word) k.play('stamp', w, { gain: 0.65, pan: -0.3 }); k.play('slap', w + 3 * F, { gain: 0.25 }); k.play('whoosh', T.b[i] - 4 * F, { gain: 0.4, dur: 0.35 }); });
      // by ear: a phrase, then the same phrase sung back
      const PH = ['D4', 'F4', 'E4', 'D4', 'G4', 'F4'];
      for (let r = 0; r < 2; r++) { const t0 = r * 18 * F; PH.forEach((nn, i) => snd.voice(k, t0 + 0.1 + i * 1.5 * F, nn, 0.16, { gain: 0.07, pan: -0.35 })); PH.forEach((nn, i) => snd.voice(k, t0 + 9 * F + 0.1 + i * 1.5 * F, k.hz(nn) * 2, 0.16, { gain: 0.05, pan: 0.35 })); }
      for (let i = 0; i < 6; i++) k.play('thud', T.b[0] + (6 + i * 4) * F, { gain: 0.35, pan: 0.5 });
      // rough signs: a hum that slides about with no clear notes
      for (let i = 0; i < 7; i++) k.play('stroke', SIGN(i), { material: 'pen', dur: 0.12, gain: 1.0, minor: true });
      k.tone(T.b[1] + 0.2, { f: [[0, 220], [0.4, 260], [0.8, 210], [1.2, 280], [1.6, 240]], dur: 1.8, gain: 0.03, a: 0.2, verb: 0.4 });
      k.play('pop', T.b[1] + 18 * F, { gain: 0.4, f: 700 });
      // lines, then each sign snaps to an exact note
      for (let i = 0; i < 4; i++) k.play('stroke', LINE(i), { material: 'pen', dur: 0.2, gain: 1.2 });
      [1, 2, 3, 2, 4, 3, 1].forEach((p, i) => { k.play('tock', SNAP(i), { gain: 0.25, f: 900 }); snd.voice(k, SNAP(i), P[p], 0.14, { gain: 0.06 }); });
      // ut re mi fa sol la
      C5.forEach((nn, i) => snd.voice(k, NAME(i), nn, 0.32, { gain: 0.08 }));
      // the new chant, the singer alone
      [2, 4, 5, 4, 3, 2].forEach((p, i) => snd.voice(k, NEWN(i), k.hz(C5[p]) * 2, 0.18, { gain: 0.06, pan: 0.3 }));
      snd.bell(k, T.b[4] + 26 * F, 'E6', { gain: 0.4 });
      // a fifth line, and the names once more
      k.play('swish', T.b[5] + 2 * F, { gain: 0.4, dur: 0.3 });
      ['C4', 'D4', 'E4'].forEach((nn, i) => snd.voice(k, T.b[5] + (14 + i * 4) * F, nn, 0.3, { gain: 0.07 }));
      snd.chord(k, T.play - 0.9, ['C4', 'G4', 'C5'], 0.9, { gain: 0.05 });
    },
  });
}
