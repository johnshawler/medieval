// COURT PROPS: extra objects for the slides 1-5 set (court arcade, throne, king, pope, dove, neume signs, marks).
// Built with the same Ink and Toon kit as lib/props_medieval.js and used alongside it; nothing here changes that file.
(function (root) {
  const { PAL, INK, PAPER } = root.INKTOON;
  root.INKTOON.court = function (W, P, Md) {
    const { THREE, K, ink, M } = W, { solid, turned, line3, mark, arc, flat } = ink, { box, ball, rod } = P;
    const G = () => new THREE.Group();
    const inked = (shape, color, w = 0.035, z = 0) => {                 // a flat filled shape with an inked edge (XY plane)
      const g = G(), m = new THREE.Mesh(new THREE.ShapeGeometry(shape, 16), flat(color)); m.position.z = z; g.add(m);
      const pts = shape.getPoints(16).map((p) => [p.x, p.y]); const e = new THREE.Mesh(ink.strokes([[[...pts, pts[0], pts[1]], w, 'none']]), flat(INK)); e.position.z = z + 0.003; g.add(e); return g; };
    const pointed = (a, s) => { const sh = new THREE.Shape(); sh.moveTo(-a, 0); sh.lineTo(-a, s); sh.quadraticCurveTo(-a, s + a * 1.05, 0, s + a * 1.55); sh.quadraticCurveTo(a, s + a * 1.05, a, s); sh.lineTo(a, 0); sh.lineTo(-a, 0); return sh; };

    // ---- the court of the Cantigas page: a wall with a row of pointed arches, slim gold columns and little towers on top
    function arcade(n = 3, w = 2.4, h = 2.3) {
      const g = G(), span = n * w, wall = box(span + 0.5, h + 1.35, 0.3, 0.05, M.cream, 0, (h + 1.35) / 2, 0, g);
      const fills = [PAL.persimmon.shade, PAL.navy.lit, PAL.persimmon.shade, PAL.navy.lit];
      for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) * w, a = inked(pointed(w * 0.4, h * 0.62), fills[i % fills.length], 0.045); a.position.set(x, 0.0, 0.156); g.add(a);
        // a diaper of small diamonds in the arch, as on the painted page
        const dots = []; for (let r = 0; r < 4; r++) for (let c = -2; c <= 2; c++) { const dx = c * 0.3 + (r % 2) * 0.15, dy = 0.35 + r * 0.38; if (Math.abs(dx) < w * 0.34) dots.push([[[dx, dy - 0.06], [dx, dy + 0.06]], 0.05, 'both']); }
        const d = mark(dots, PAL.mustard.lit, 0); d.position.set(x, 0, 0.162); g.add(d);
      }
      for (let i = 0; i <= n; i++) { const x = (i - n / 2) * w, c = rod(0.07, h * 0.62 + 0.4, M.mustard, g, { line: 3 }); c.position.set(x, (h * 0.62 + 0.4) / 2 + 0.04, 0.24); ball(0.12, M.mustard, x, h * 0.62 + 0.5, 0.24, g, { line: 3 }); }
      for (let i = 0; i < n + 1; i++) { const x = (i - n / 2) * w; box(0.62, 0.55, 0.36, 0.04, M.cream, x, h + 1.6, 0, g); box(0.72, 0.1, 0.4, 0.03, M.red, x, h + 1.92, 0, g, { line: 2.6 }); }
      line3(g, [[-span / 2 - 0.25, h + 0.2, 0.156], [span / 2 + 0.25, h + 0.2, 0.156]], 0.016);
      g.userData = { w, n }; return g;
    }
    function throne() {
      const g = G(); box(1.2, 0.55, 0.95, 0.06, M.wood, 0, 0.275, 0, g); box(1.2, 1.5, 0.2, 0.06, M.red, 0, 1.2, -0.42, g);
      for (const s of [-1, 1]) { box(0.16, 0.85, 0.16, 0.04, M.wood, s * 0.6, 0.6, -0.42, g, { line: 3 }); ball(0.12, M.mustard, s * 0.6, 2.05, -0.42, g, { line: 3 }); }
      return g;
    }
    function king() {
      const g = Md.pawn({ kind: 'king', robe: M.red }), cr = Md.crown(); cr.scale.setScalar(0.62); cr.position.y = 0.12; g.userData.head.add(cr);
      const cape = solid(turned([[0, 0.3], [0.47, 0.3], [0.44, 0.6], [0.3, 0.98], [0, 1.0]], 36), M.navyFlat, g, { line: 3 }); cape.scale.set(1.02, 1, 0.9); cape.position.z = -0.06;
      return g;
    }
    function pope() {
      const g = Md.pawn({ kind: 'pope', robe: M.paper }), hat = solid(turned([[0, 0], [0.23, 0], [0.22, 0.2], [0.14, 0.42], [0, 0.52]], 28, 2), M.paper, g.userData.head, { line: 3 }); hat.position.y = 0.14;
      for (const y of [0.17, 0.3]) ink.crease(g.userData.head, 0.215 - (y - 0.17) * 0.35, y, 0, 360, 0.02);
      const stole = mark([[[[0, 0], [0, -0.85]], 0.12, 'none']], PAL.persimmon.lit, 0.02); stole.position.set(0, 1.08, 0.3); stole.rotation.x = -0.18; g.add(stole);
      return g;
    }
    // a white dove facing +x, wings hinged on its back so they can flap
    function dove() {
      const g = G(), body = ball(0.17, M.paper, 0, 0, 0, g, { line: 2.8 }); body.scale.set(1.5, 0.85, 0.9);
      ball(0.1, M.paper, 0.24, 0.1, 0, g, { line: 2.6 }); const beak = solid(new THREE.ConeGeometry(0.035, 0.09, 10), M.mustard, g, { line: 2 }); beak.rotation.z = -Math.PI / 2; beak.position.set(0.36, 0.09, 0);
      for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.016, 10), flat(INK)); e.position.set(0.28, 0.13, s * 0.088); e.rotation.y = s > 0 ? 0 : Math.PI; g.add(e); }
      const tail = inked(new THREE.Shape([[0, 0.04], [-0.3, 0.12], [-0.34, -0.04], [0, -0.04]].map(([x, y]) => new THREE.Vector2(x, y))), PAPER, 0.03); tail.position.set(-0.2, 0.0, 0); g.add(tail);
      const wings = [-1, 1].map((s) => { const h = G(); h.position.set(0.0, 0.1, s * 0.05); g.add(h); const sh = new THREE.Shape([[0.14, 0], [0.12, 0.2], [-0.02, 0.42], [-0.16, 0.36], [-0.18, 0.1], [-0.1, 0]].map(([x, y]) => new THREE.Vector2(x, y)));
        const w = inked(sh, PAPER, 0.03); w.rotation.x = s * -Math.PI / 2; h.add(w); return h; });
      g.userData = { wings }; return g;
    }
    // the written signs before Guido: hooks and squiggles that show only the rough shape of a tune (XY plane)
    function neumes(seed = 3, n = 7, wd = 2.4) {
      const r = K.rng(seed), list = [];
      for (let i = 0; i < n; i++) { const x = -wd / 2 + (i + 0.5) * wd / n, y = r.range(-0.2, 0.25), k = i % 3;
        if (k === 0) list.push([[[x - 0.1, y - 0.06], [x - 0.02, y + 0.08], [x + 0.08, y + 0.14], [x + 0.1, y + 0.02]], 0.05, 'tail']);
        else if (k === 1) list.push([[[x - 0.1, y + 0.1], [x, y - 0.04], [x + 0.1, y + 0.12]], 0.05, 'both']);
        else list.push([[[x - 0.08, y], [x + 0.02, y + 0.16], [x + 0.06, y + 0.02], [x + 0.12, y + 0.18]], 0.05, 'head']); }
      return list.map((s) => mark([s], null, 0.012));
    }
    const cross = (s = 0.6) => mark([[[[-s, -s], [s, s]], s * 0.28, 'both'], [[[-s, s], [s, -s]], s * 0.28, 'both']], PAL.persimmon.lit, 0.05);
    const tick = (s = 0.5) => mark([[[[-0.6 * s, 0.05 * s], [-0.2 * s, -0.4 * s], [0.7 * s, 0.6 * s]], s * 0.26, 'none']], PAPER, 0.05);
    const query = (h = 0.6) => ink.lettering('?', { height: h });

    return { arcade, throne, king, pope, dove, neumes, cross, tick, query, inked, pointed };
  };
})(window);
