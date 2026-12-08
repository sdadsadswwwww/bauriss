// Zeichnungen: Landwasserviadukt. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt (Wikipedia, ingenieur.de, graubuenden.ch): 65 m hoch, rund 136 m lang, sechs Bögen mit 20 m Spannweite auf fünf Pfeilern,
// Achsabstand 23,5 m, Kurve mit 100 m Radius, Ende direkt im Landwassertunnel in der Felswand; drei Hauptpfeiler ohne Gerüst,
// in jedem ein eiserner Turm mit Kranbrücke, der eingemauert wurde; Bögen auf hölzernen Lehrgerüsten.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Gelände, Verjüngung der Pfeiler, Höhe der Kämpfer, Gitter der Türme, Kran.
(function () {
  const { r, svg, pfad, text, massH } = Z;

  const A = i => i * 23.5;                 // Beginn von Bogen i (0…5)
  const L = A(5) + 20;                     // 137,5 m schematisch, belegt rund 136 m
  const KAEMPFER = 51, DECK = 65;
  const gelaende = [[-12, 66], [-2, 58], [30, 14], [42, 1], [105, 0], [124, 18], [133, 58], [137.5, 66], [150, 72]];
  function boden(x) {
    for (let i = 1; i < gelaende.length; i++) {
      const [x1, y1] = gelaende[i - 1], [x2, y2] = gelaende[i];
      if (x <= x2) return y1 + (y2 - y1) * (x - x1) / (x2 - x1);
    }
    return 72;
  }

  // Ansicht, abgewickelt. akzent: 'keine' | 'pfeiler' | 'boegen'; beschriftung: 'keine' | 'pfeiler' | 'boegen'
  function lwAnsicht({ akzent = 'keine', beschriftung = 'keine', reel = false, s = 5.1 } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const oben = 76, X = m => r(450 + (m - L / 2) * s), Y = h => r(20 + (oben - h) * s);
    // Gelände mit Schraffur
    let gl = gelaende.map(([x, y], i) => (i ? 'L' : 'M') + X(x) + ' ' + Y(y)).join('');
    const erde = `<path class="lf" d="${gl}L${X(170)} ${Y(72)}L${X(170)} ${Y(-40)}L${X(-40)} ${Y(-40)}L${X(-40)} ${Y(66)}Z"/>` +
      `<path class="hs" d="${gl}L${X(150)} ${Y(-4)}L${X(-12)} ${Y(-4)}Z"/>` + pfad('l', gl) + pfad('d', `M${X(60)} ${Y(0.6)}H${X(80)}`);
    let body = '';
    // Pfeiler
    let pf = '', haupt = '';
    for (let k = 0; k < 5; k++) {
      const xa = A(k) + 20, xb = A(k + 1), g = boden((xa + xb) / 2), z = (KAEMPFER - g) * 0.06;
      const d = `<path class="lf" d="M${X(xa)} ${Y(KAEMPFER)}L${X(xa - z)} ${Y(g)}H${X(xb + z)}L${X(xb)} ${Y(KAEMPFER)}Z"/>`;
      if (k >= 1 && k <= 3) haupt += d; else pf += d;
    }
    body += pf + (akzent === 'pfeiler' ? `<g class="akzent">${haupt}</g>` : haupt);
    // Überbau mit sechs Bögen
    let ob = `M${X(0)} ${Y(DECK)}H${X(L)}V${Y(KAEMPFER)}`;
    for (let i = 5; i >= 0; i--) ob += `L${X(A(i) + 20)} ${Y(KAEMPFER)}A${r(10 * s)} ${r(10 * s)} 0 0 0 ${X(A(i))} ${Y(KAEMPFER)}`;
    ob += 'Z';
    const bogenLinien = [0, 1, 2, 3, 4, 5].map(i => `M${X(A(i))} ${Y(KAEMPFER)}A${r(10 * s)} ${r(10 * s)} 0 0 1 ${X(A(i) + 20)} ${Y(KAEMPFER)}`).join('');
    body += `<path class="lf" d="${ob}"/>` + pfad('t', `M${X(0)} ${Y(DECK - 1.2)}H${X(L)}`);
    if (akzent === 'boegen') body += `<g class="akzent">${pfad('l', bogenLinien)}</g>`;
    // Tunnelportal in der Felswand
    body += erde;
    let unten = Y(-4);
    if (zeigen === 'pfeiler') {
      body += text(X(A(3) - 1.75), Y(-4) + 50, 'drei Hauptpfeiler', 'gross akz', 'text-anchor="middle"');
      unten = Y(-4) + 70;
    }
    if (zeigen === 'boegen') {
      body += massH(X(A(3)), X(A(3) + 20), Y(47), '20 m', 40);
    }
    return svg(900, r(unten), body);
  }

  // Ein Hauptpfeiler. stand: 'bau' (Turm ragt heraus, Kran hebt Steine) | 'fertig' (Turm steckt im Mauerwerk)
  function lwPfeiler({ stand = 'bau', reel = false } = {}) {
    const s = 8.4, G = 470, X = m => r(450 + m * s), Y = h => r(G - h * s);
    const hm = stand === 'bau' ? 30 : KAEMPFER;          // Höhe des Mauerwerks
    const halb = h => 1.75 + (KAEMPFER - h) * 0.06;
    let body = pfad('l', `M${X(-40)} ${G}H${X(40)}`) + pfad('t', `M${X(-34)} ${G}l-8 9M${X(-20)} ${G}l-8 9M${X(20)} ${G}l-8 9M${X(34)} ${G}l-8 9`);
    // Mauerwerk
    body += `<path class="lf" d="M${X(-halb(0))} ${Y(0)}L${X(-halb(hm))} ${Y(hm)}H${X(halb(hm))}L${X(halb(0))} ${Y(0)}Z"/>`;
    let fugen = '';
    for (let h = 5; h < hm; h += 5) fugen += `M${X(-halb(h))} ${Y(h)}H${X(halb(h))}`;
    body += pfad('z', fugen);
    // Eiserner Turm in der Achse
    const top = stand === 'bau' ? 40 : KAEMPFER, w = 1.1;
    let gitter = `M${X(-w)} ${Y(hm)}V${Y(top)}M${X(w)} ${Y(hm)}V${Y(top)}`;
    for (let h = hm; h < top - 0.1; h += 2.5) gitter += `M${X(-w)} ${Y(h)}L${X(w)} ${Y(Math.min(h + 2.5, top))}`;
    if (stand === 'bau') {
      body += `<g class="akzent">${pfad('d', `M${X(-w)} ${Y(0)}V${Y(hm)}M${X(w)} ${Y(0)}V${Y(hm)}`)}${pfad('l', gitter)}</g>`;
      // Kranbrücke mit Last
      body += pfad('l', `M${X(-30)} ${Y(top)}H${X(30)}M${X(-30)} ${Y(top - 1)}H${X(30)}`);
      body += pfad('t', `M${X(-16)} ${Y(top - 1)}V${Y(top - 9)}`) + `<path class="lf" d="M${X(-18)} ${Y(top - 9)}H${X(-14)}V${Y(top - 12)}H${X(-18)}Z"/>`;
    } else {
      body += `<g class="akzent">${pfad('d', `M${X(-w)} ${Y(0)}V${Y(top)}M${X(w)} ${Y(0)}V${Y(top)}`)}${pfad('l', `M${X(-3.2)} ${Y(top + 0.4)}H${X(3.2)}`)}</g>`;
    }
    let oben = Y(top) - 30;
    if (!reel) {
      body += text(X(9), Y(stand === 'bau' ? 47 : 56), 'Eisenturm', 'gross akz', 'text-anchor="start"');
      body += pfad('t', `M${X(8.5)} ${Y(stand === 'bau' ? 47.6 : 56.6)}L${X(stand === 'bau' ? w + 0.6 : 3.4)} ${Y(stand === 'bau' ? 38 : 51.4)}`);
      if (stand === 'bau') body += text(X(-30), Y(top) - 24, 'Kran', '', 'text-anchor="start"');
      else body += text(X(-9), Y(14), 'Mauerwerk', '', 'text-anchor="end"') + pfad('t', `M${X(-8.6)} ${Y(14.6)}L${X(-3.4)} ${Y(16)}`);
      oben = Y(stand === 'bau' ? 47 : 56) - 70;
    }
    return svg(900, r(G + 20 - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Draufsicht: Gleis im Kreisbogen, am Ende der Tunnel in der Felswand
  function lwDraufsicht({ reel = false } = {}) {
    const s = 5.4, R = 100, phi = 136 / R, cx = 450, cy = 70 + R * s;
    const P = (a, rr) => [r(cx + rr * s * Math.sin(a)), r(cy - rr * s * Math.cos(a))];
    const bogenPfad = rr => {
      const [x1, y1] = P(-phi / 2, rr), [x2, y2] = P(phi / 2, rr);
      return `M${x1} ${y1}A${r(rr * s)} ${r(rr * s)} 0 0 1 ${x2} ${y2}`;
    };
    let body = '';
    // Fels am rechten Ende
    const [fx, fy] = P(phi / 2, R);
    body += `<path class="hf" d="M${fx - 10} ${fy - 120}L${fx + 70} ${fy - 130}L${fx + 70} ${fy + 90}L${fx - 30} ${fy + 90}Z"/>`;
    body += `<g class="akzent">${pfad('l', bogenPfad(R - 1.6) + bogenPfad(R + 1.6))}</g>`;
    // Pfeiler quer zum Gleis
    let pf = '';
    for (let k = 1; k <= 5; k++) {
      const a = -phi / 2 + (k * 23.5 - 1.75) / R;
      const [x1, y1] = P(a, R - 4), [x2, y2] = P(a, R + 4);
      pf += `M${x1} ${y1}L${x2} ${y2}`;
    }
    body += pfad('t', pf);
    // Tunnelröhre im Fels
    const [tx1, ty1] = P(phi / 2 + 0.12, R - 1.6), [tx2, ty2] = P(phi / 2 + 0.12, R + 1.6);
    const [ex1, ey1] = P(phi / 2, R - 1.6), [ex2, ey2] = P(phi / 2, R + 1.6);
    body += pfad('d', `M${ex1} ${ey1}L${tx1} ${ty1}M${ex2} ${ey2}L${tx2} ${ty2}`);
    const [mx, my] = P(0, R);
    if (!reel) {
      body += pfad('d', `M${mx} ${my + 14}V${my + 150}`);
      body += text(mx + 16, my + 110, 'Radius 100 m', 'mass', 'text-anchor="start"');
      body += text(fx - 40, fy + 140, 'Tunnel', 'gross akz', 'text-anchor="end"');
      body += pfad('t', `M${fx - 36} ${fy + 126}L${fx + 2} ${fy + 8}`);
    }
    const [lx, ly] = P(-phi / 2, R);
    const oben = fy - 150, unten = Math.max(my + 180, fy + 170);
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  Object.assign(Zeichnung, { lwAnsicht, lwPfeiler, lwDraufsicht });
})();
