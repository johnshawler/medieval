// Slide 7 "Troubadours sang of love and adventure" -- Minstrel's Road.
// Four little castles stand at the back, each with its land on a card. A minstrel with a handcart waits in front,
// and six things lie on the grass. The minstrel walks to the trouvères' castle, the German castle's banner rises
// with a song when its language is typed, and the three things minstrels added to the songs hop into the cart
// (wrong ones tip over). The picture always ends right; a wrong castle wobbles.
BELL.game({
  slide: 7,
  word: 'TROUBADOURS',
  title: 'Minstrel’s Road',
  from: 'Troubadours sang of love and adventure',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Where did the trouvères sing? Tap their castle.', options: [{ id: 'es', label: 'Spain' }, { id: 'sf', label: 'Southern France' }, { id: 'nf', label: 'Northern France' }, { id: 'de', label: 'German lands' }], answer: 'nf', pick: 'land', explain: 'Trouvères sang in northern France, in Old French, c. 1150–1300.' },
    { id: 'q2', kind: 'type', prompt: 'Minnesingers sang in the German lands. In what language?', answer: 'German', accept: ['german'], placeholder: 'Type the language', explain: 'Minnesingers sang in German, c. 1150–1350.' },
    { id: 'q3', kind: 'pick', count: 3, prompt: 'Minstrels carried these songs from town to town. Pick the 3 things they added.', options: [
      { id: 'story', label: 'Stories' }, { id: 'latin', label: 'Latin prayers' }, { id: 'juggle', label: 'Juggling' },
      { id: 'staff', label: 'A four-line staff' }, { id: 'dance', label: 'Dance tunes' }, { id: 'mass', label: 'A complete Mass' }],
      answer: ['story', 'juggle', 'dance'], pick: 'thing', explain: 'Minstrels added stories, juggling and dance tunes.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    // ---- four castles, one per land
    const LANDS = [{ id: 'es', label: 'SPAIN', roof: PAL.mustard }, { id: 'sf', label: 'S. FRANCE', roof: '#c4553f' }, { id: 'nf', label: 'N. FRANCE', roof: PAL.slate }, { id: 'de', label: 'GERMAN LANDS', roof: '#5f8a5a' }];
    const CX = [-1.62, -0.54, 0.54, 1.62], CZ = -0.55;
    const castles = LANDS.map((L, i) => {
      const g = W.group(sg, [CX[i], 0, CZ]), inner = W.group(g);
      W.box(inner, 0.62, 0.62, 0.5, PAL.stone[1], [0, 0.31, 0], 0.04);
      for (let k = -1; k <= 1; k++) W.box(inner, 0.14, 0.12, 0.5, PAL.stone[1], [k * 0.24, 0.68, 0], 0.02);
      W.cyl(inner, 0.14, 0.15, 0.95, PAL.stone[1], [0.24, 0.48, -0.08]);
      W.put(inner, new THREE.ConeGeometry(0.19, 0.32, 20), L.roof, [0.24, 1.11, -0.08]);
      const door = W.prism([[-0.08, 0], [0.08, 0], [0.08, 0.14], [0, 0.22], [-0.08, 0.14]], 0.02, 0.04, 0.012); W.put(inner, door, PAL.wood, [-0.08, 0, 0.26]);
      const win = W.windowPane(inner, 0.07, 0.12, [0.24, 0.72, 0.08], 0, PAL.stone[1]);
      const pole = W.cyl(inner, 0.014, 0.014, 0.5, PAL.cream, [-0.2, 0.95, 0.05]);
      const flag = W.group(inner, [-0.2, 0.9, 0.05]); W.box(flag, 0.22, 0.13, 0.015, L.roof, [0.12, 0, 0], 0.01);
      W.plaque(g, L.label, 0.98, 0.26, [0, 1.5, 0.08], { k: 0.56 });   // above the castle, like a banner, so nothing in front hides it
      W.pickable(W.hitbox(g, 0.95, 1.7, 0.8, [0, 0.8, 0.05]), 'land:' + L.id);
      return { id: L.id, g, inner, flag, win };
    });
    // ---- the minstrel and the handcart
    const MH = [-0.5, 0.42], minstrel = W.group(sg, [MH[0], 0, MH[1]]), mp = W.peg(minstrel, '#c4553f', 'cap', 1.1);
    W.put(mp, new THREE.ConeGeometry(0.04, 0.22, 10), PAL.mustard, [0.08, 0.78, -0.02], [0.3, 0, -0.8]);   // a feather in the cap
    const cart = W.group(sg, [0.3, 0, 0.42], -0.1);
    W.box(cart, 0.75, 0.18, 0.46, PAL.kraft, [0, 0.36, 0], 0.03); W.box(cart, 0.75, 0.16, 0.04, '#a87d50', [0, 0.5, 0.21], 0.015); W.box(cart, 0.75, 0.16, 0.04, '#a87d50', [0, 0.5, -0.21], 0.015);
    for (const z of [-0.26, 0.26]) W.put(cart, new THREE.CylinderGeometry(0.17, 0.17, 0.05, 20), PAL.wood, [0, 0.17, z], [Math.PI / 2, 0, 0]);
    W.cyl(cart, 0.018, 0.018, 0.6, PAL.wood, [-0.6, 0.38, 0.12], [0, 0, Math.PI / 2 - 0.25]); W.cyl(cart, 0.018, 0.018, 0.6, PAL.wood, [-0.6, 0.38, -0.12], [0, 0, Math.PI / 2 - 0.25]);

    // ---- six things on the grass
    const IDS = ['story', 'latin', 'juggle', 'staff', 'dance', 'mass'], TX = (i) => -2.1 + i * 0.78, TZ = 1.2;
    const things = IDS.map((id, i) => {
      const g = W.group(sg, [TX(i), 0, TZ]), inner = W.group(g); inner.scale.setScalar(1.35);
      if (id === 'story') { W.box(inner, 0.38, 0.1, 0.3, '#5f8a5a', [0, 0.05, 0], 0.02); W.box(inner, 0.36, 0.06, 0.28, PAL.cream, [0.01, 0.1, 0], 0.01); W.box(inner, 0.38, 0.03, 0.3, '#5f8a5a', [0, 0.14, 0], 0.01); }
      if (id === 'latin') { W.box(inner, 0.34, 0.12, 0.42, '#7a3f4a', [0, 0.06, 0], 0.02); W.box(inner, 0.04, 0.005, 0.2, PAL.mustard, [0, 0.125, 0], 0.002); W.box(inner, 0.14, 0.005, 0.04, PAL.mustard, [0, 0.125, -0.04], 0.002); }
      if (id === 'juggle') [PAL.mustard, '#c4553f', PAL.sky].forEach((c, k) => W.put(inner, new THREE.SphereGeometry(0.09, 16, 12), c, [(k - 1) * 0.16, 0.09 + (k === 1 ? 0.1 : 0), 0]));
      if (id === 'staff') { W.box(inner, 0.42, 0.02, 0.3, PAL.cream, [0, 0.02, 0], 0.01); for (let k = 0; k < 4; k++) W.box(inner, 0.36, 0.006, 0.012, PAL.dark, [0, 0.032, -0.09 + k * 0.06], 0.002); W.box(inner, 0.05, 0.01, 0.04, PAL.dark, [-0.05, 0.036, -0.03], 0.004); }
      if (id === 'dance') { const body = W.put(inner, new THREE.SphereGeometry(0.16, 20, 14), PAL.wood, [0, 0.13, 0]); body.scale.set(1, 0.75, 0.55); W.box(inner, 0.06, 0.04, 0.34, PAL.dark, [0, 0.12, -0.3], 0.01); W.box(inner, 0.08, 0.06, 0.08, PAL.wood, [0, 0.13, -0.48], 0.01); }
      if (id === 'mass') { W.box(inner, 0.4, 0.2, 0.32, PAL.stone[1], [0, 0.1, 0], 0.02); W.put(inner, W.gable(0.44, 0.16, 0.34, 0.03), '#c4553f', [0, 0.2, 0]); W.box(inner, 0.03, 0.16, 0.03, PAL.mustard, [0.12, 0.42, 0], 0.005); W.box(inner, 0.09, 0.03, 0.03, PAL.mustard, [0.12, 0.45, 0], 0.005); }
      W.pickable(W.hitbox(g, 0.66, 0.6, 0.6, [0, 0.25, 0]), 'thing:' + id);
      return { id, g, inner, home: [TX(i), TZ] };
    });
    const RIGHT = this.questions[2].answer, CART_IN = (k) => [0.3 + (k - 1) * 0.2, 0.5, 0.42];
    const notes = [0, 1, 2].map(() => { const n = W.group(sg); const h = W.put(n, new THREE.SphereGeometry(0.07, 14, 10), PAL.dark, [0, 0, 0], null, false); h.scale.set(1.2, 0.85, 0.7); W.cyl(n, 0.012, 0.012, 0.26, PAL.dark, [0.075, 0.13, 0]); return n; });

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q3') || [];
      // q1: the minstrel walks to the trouvères' castle; a wrong castle wobbles
      const nf = CX[2];
      const GO = [nf - 0.08, CZ + 0.45];   // at the trouvères' castle door
      if (a1 && t >= a1.t) { const h = W.hop(t, a1.t + 0.2, 0.9, MH, GO, 0.18); minstrel.position.set(h[0], Math.abs(Math.sin((t - a1.t) * 9)) * 0.05 * (t < a1.t + 1.1 ? 1 : 0), h[2]); minstrel.rotation.y = t < a1.t + 1.1 ? -0.5 : -0.25; }
      else { minstrel.position.set(MH[0], 0, MH[1]); minstrel.rotation.y = 0.15 * Math.sin(t * 0.8); }
      castles.forEach((c, i) => {
        c.g.scale.setScalar(1 + 0.05 * W.hover('land:' + c.id));
        c.inner.rotation.z = a1 && !a1.ok && a1.value === c.id ? W.wobble(t, a1.t, 0.2) : 0;
        const raise = c.id === 'nf' && a1 ? K.spring(t - a1.t - 1.1, 2.2, 0.5) : c.id === 'de' && a2 ? K.spring(t - a2.t - 0.3, 2.2, 0.5) : 0;
        c.flag.position.y = 0.9 + 0.32 * raise; c.flag.rotation.y = raise ? 0.25 * Math.sin(t * 4 + i) : 0;
        c.win.emissiveIntensity = 0.3 + 2 * W.dusk(t);
      });
      // q2: notes rise from the German castle as its song starts
      notes.forEach((n, k) => { const u = a2 ? ((t - a2.t - 0.4 - k * 0.35) % 1.05) / 1.05 : -1; n.visible = !!a2 && t > a2.t + 0.4 + k * 0.35 && u >= 0; if (n.visible) n.position.set(CX[3] + 0.35 + 0.15 * Math.sin(u * 6), 1.0 + u * 0.9, CZ + 0.2); });
      // q3: the right three hop into the cart; wrong picks tip over
      let k = 0;
      things.forEach((th, i) => {
        th.inner.rotation.set(0, 0, 0); th.inner.position.set(0, 0, 0); th.g.scale.setScalar(1 + 0.08 * W.hover('thing:' + th.id));
        const chosen = a3 ? a3.value.includes(th.id) : draft.includes(th.id), belongs = RIGHT.includes(th.id);
        if (!a3 || t < a3.t) { th.g.position.set(th.home[0], chosen ? 0.12 + 0.03 * Math.sin(t * 5 + i) : 0, th.home[1]); return; }
        if (belongs) {
          const slot = k++, t0 = a3.t + (chosen ? 0.2 : 1.6) + slot * 0.4, to = CART_IN(slot), h = W.hop(t, t0, 0.6, th.home, [to[0], to[2]], 1.0);
          th.g.position.set(h[0], h[1] + to[1] * K.seg(t, t0, t0 + 0.6), h[2]);
        } else if (chosen) {
          const t0 = a3.t + 0.2, h = W.hop(t, t0, 0.3, th.home, th.home, 0.2), fall = K.seg(t, t0 + 0.32, t0 + 0.58, K.ease.outBounce);
          th.g.position.set(th.home[0], h[1], th.home[1]); th.inner.rotation.x = fall * Math.PI / 2.4;
        } else th.g.position.set(th.home[0], 0, th.home[1]);
      });
      cart.rotation.z = a3 && t > a3.t + 3.2 ? W.wobble(t, a3.t + 3.2, 0.05) : 0;
    };
  },

  sound(k, q, a) {
    if (q.id === 'q1') { for (let i = 0; i < 6; i++) k.play('tick', a.t + 0.25 + i * 0.15, { gain: 0.25 }); k.play('swish', a.t + 1.1, { gain: 0.35 }); k.play('ding', a.t + 1.2, { gain: 0.3, f: 988 }); }
    if (q.id === 'q2') { ['D4', 'F4', 'A4', 'G4', 'F4', 'E4', 'D4'].forEach((n, i) => { k.tone(a.t + 0.4 + i * 0.22, { f: n, type: 'triangle', dur: 0.3, gain: 0.12, a: 0.003, verb: 0.2 }); }); k.play('swish', a.t + 0.3, { gain: 0.3 }); }
    if (q.id === 'q3') {
      let s = 0;
      ['story', 'latin', 'juggle', 'staff', 'dance', 'mass'].forEach((id) => {
        const chosen = a.value.includes(id), belongs = q.answer.includes(id);
        if (belongs) { const t0 = a.t + (chosen ? 0.2 : 1.6) + (s++) * 0.4; k.play('jump', t0, { gain: 0.3 }); k.play('tock', t0 + 0.6, { gain: 0.4, f: 420 }); }
        else if (chosen) { k.play('jump', a.t + 0.2, { gain: 0.25 }); k.play('thud', a.t + 0.5, { gain: 0.35, f: 140 }); }
      });
    }
  },
});
