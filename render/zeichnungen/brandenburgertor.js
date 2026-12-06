// Zeichnungen: Brandenburger Tor, Berlin. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt (Prietz, Gesellschaft für Bautechnikgeschichte): Torbreite etwa 32,3 m, Tiefe etwa 11,4 m, Säulen tragen
// in rund 13,5 m Höhe das Gebälk, Höhe ohne Quadriga rund 20 m; sechs Torwände, fünf Durchfahrten, die mittlere breiter;
// Hauptarchitrav als Keilsteinsturz, über eiserne Anker an Segmentbögen gehängt, die auf die Säulen abtragen.
// Höhe mit Quadriga 26 m (berlinstadtservice). Ohne Maßzahl und nur nach Fotos vereinfacht: Breite der Säulen und
// Durchfahrten, Gebälk, Stufen der Attika, Form der Quadriga, Lage und Zahl der Anker.
(function () {
  const { r, svg, pfad, text, kreis, boden, massH, massV } = Z;

  const W = 32.3, D = 11.4;
  const CW = 1.75;                                        // Säule und Torwand, schematisch
  const SAEULEN = [0.5, 6.05, 11.6, 18.95, 24.5, 30.05];   // linke Kante jeder Säule

  // Ostansicht. beschriftung: 'keine' | 'titel' (Breite) | 'hoehe' (rund 20 m); akzent: '' | 'quadriga' | 'saeulen'
  function btAnsicht({ beschriftung = 'keine', akzent = '', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = zeigen === 'titel' ? 15.5 : 17;
    const x0 = 450 - (W / 2) * s + (zeigen === 'hoehe' ? 30 : 0);
    const G = 20 + 26 * s;
    const X = m => r(x0 + m * s), Y = h => r(G - h * s);
    const rect = (a, b, h1, h2) => `M${X(a)} ${Y(h1)}H${X(b)}V${Y(h2)}H${X(a)}Z`;

    // Säulen mit Fuß, Schaft und Kapitell
    let saeulen = '', rillen = '';
    for (const c of SAEULEN) {
      saeulen += `<path class="lf" d="${rect(c, c + CW, 0.6, 12.9)}"/>`;
      saeulen += `<path class="lf" d="${rect(c - 0.2, c + CW + 0.2, 0, 0.6)}"/>`;
      saeulen += `<path class="lf" d="${rect(c - 0.3, c + CW + 0.3, 12.9, 13.5)}"/>`;
      rillen += `M${X(c + CW / 3)} ${Y(1)}V${Y(12.5)}M${X(c + 2 * CW / 3)} ${Y(1)}V${Y(12.5)}`;
    }
    const saeulenTeil = saeulen + pfad('t', rillen);

    // Gebälk: Architrav, Fries mit Triglyphen, Kranzgesims
    let geb = `<path class="lf" d="${rect(0, W, 13.5, 15)}"/>`;
    geb += `<path class="lf" d="${rect(0, W, 15, 16.3)}"/>`;
    let tri = '';
    for (let m = 1.2; m < W - 0.5; m += 1.9) tri += `M${X(m)} ${Y(15.2)}V${Y(16.1)}`;
    geb += pfad('t', tri);
    geb += `<path class="lf" d="${rect(-0.3, W + 0.3, 16.3, 17)}"/>`;
    // Attika, in der Mitte erhöht, mit Relieffeld
    geb += `<path class="lf" d="${rect(0.3, W - 0.3, 17, 18.6)}"/>`;
    geb += `<path class="lf" d="${rect(8.5, W - 8.5, 18.6, 20)}"/>`;
    geb += pfad('t', rect(10, W - 10, 17.4, 19.6));

    // Quadriga, von vorn: vier Pferde, dahinter die Siegesgöttin mit Stab
    let q = `<path class="lf" d="${rect(13.4, 18.9, 20, 20.7)}"/>`;
    for (let i = 0; i < 4; i++) {
      const a = 13.8 + i * 1.25;
      q += `<path class="lf" d="M${X(a)} ${Y(20.7)}V${Y(22.6)}L${X(a + 0.2)} ${Y(23.6)}H${X(a + 0.7)}L${X(a + 0.9)} ${Y(22.6)}V${Y(20.7)}Z"/>`;
    }
    q += `<path class="lf" d="M${X(15.6)} ${Y(22.4)}L${X(15.9)} ${Y(24.6)}H${X(16.7)}L${X(17)} ${Y(22.4)}Z"/>`;
    q += pfad('l', `M${X(15.7)} ${Y(24)}L${X(14.8)} ${Y(24.9)}M${X(16.9)} ${Y(24)}L${X(17.8)} ${Y(24.9)}`);
    q += pfad('l', `M${X(16.3)} ${Y(24.6)}V${Y(25.3)}` + kreis(X(16.3), Y(25.6), 0.3 * s));

    let body = '';
    body += akzent === 'saeulen' ? `<g class="akzent">${saeulenTeil}</g>` : saeulenTeil;
    body += geb;
    body += akzent === 'quadriga' ? `<g class="akzent">${q}</g>` : q;
    body += boden(X(-2), X(W + 2), G);

    let unten = G + 20;
    if (zeigen === 'titel') {
      body += massH(X(0), X(W), G + 34, '32,3 m', 40);
      unten = G + 90;
    }
    if (zeigen === 'hoehe') {
      body += massV(X(-2.2), Y(0), Y(20), 'rund 20 m', -1, 40);
    }
    return svg(900, r(unten), body);
  }

  // Grundriss: sechs Torwände mit vorgestellten Säulen, fünf Durchfahrten, die mittlere breiter
  function btGrundriss({ reel = false } = {}) {
    const s = 24, x0 = 450 - (W / 2) * s, y0 = 40;
    const X = m => r(x0 + m * s), Y = m => r(y0 + m * s);
    let waende = '', saeulen = '', wege = '';
    for (const c of SAEULEN) {
      waende += `<path class="hf" d="M${X(c)} ${Y(2.1)}H${X(c + CW)}V${Y(D - 2.1)}H${X(c)}Z"/>`;
      saeulen += kreis(X(c + CW / 2), Y(0.95), 0.85 * s) + kreis(X(c + CW / 2), Y(D - 0.95), 0.85 * s);
    }
    const pfeil = x => `M${X(x)} ${Y(-0.8)}V${Y(D + 0.6)}M${X(x) - 12} ${Y(D + 0.6) - 18}L${X(x)} ${Y(D + 0.6)}L${X(x) + 12} ${Y(D + 0.6) - 18}`;
    const mitte = (SAEULEN[2] + CW + SAEULEN[3]) / 2;
    for (const i of [0, 1, 3, 4]) wege += pfeil((SAEULEN[i] + CW + SAEULEN[i + 1]) / 2);
    let body = waende + pfad('l', saeulen) + pfad('t', wege) + pfad('a', pfeil(mitte));
    let unten = Y(D + 0.6) + 20;
    if (!reel) {
      body += text(X(mitte), Y(D + 0.6) + 60, 'König', 'gross akz', 'text-anchor="middle"');
      const links = (SAEULEN[1] + CW + SAEULEN[2]) / 2;
      body += text(X(links) - 20, Y(D + 0.6) + 60, 'Gespanne', '', 'text-anchor="middle"');
      unten = Y(D + 0.6) + 84;
    }
    return svg(900, r(unten), body);
  }

  // Schnitt durch das Gebälk über einer Durchfahrt: Keilsteinsturz, Anker, Segmentbogen
  function btArchitrav({ reel = false } = {}) {
    const G = 500, top = 300, ab = 230;              // Boden, Oberkante Säule, Oberkante Architrav
    let body = '';
    // Säulen
    for (const x of [120, 680]) {
      body += `<path class="lf" d="M${x + 8} ${G}V${top + 22}H${x + 92}V${G}Z"/>`;
      body += `<path class="lf" d="M${x - 6} ${top + 22}V${top}H${x + 106}V${top + 22}Z"/>`;
    }
    // Keilsteinsturz mit Fugen, die auf einen Punkt unter dem Sturz zielen
    body += `<path class="lf" d="M100 ${ab}H800V${top}H100Z"/>`;
    let fugen = '';
    for (let x = 230; x <= 670; x += 55) {
      const xt = 450 + (x - 450) * (700 - ab) / (700 - top);
      fugen += `M${r(x)} ${top}L${r(xt)} ${ab}`;
    }
    body += pfad('t', fugen);
    // Segmentbogen darüber, auf den Säulen aufgelagert
    const xa = 170, xb = 730, yS = 200, yC = 30;
    const bogenY = x => { const t = (x - xa) / (xb - xa); return (1 - t) * (1 - t) * yS + 2 * t * (1 - t) * yC + t * t * yS; };
    body += pfad('l', `M${xa} ${yS}Q450 ${yC} ${xb} ${yS}M140 ${ab}V${yS}Q450 ${yC - 34} 760 ${yS}V${ab}M${xa} ${yS}V${ab}M${xb} ${yS}V${ab}`);
    // Eiserne Anker: hängen den Sturz an den Bogen
    let anker = '';
    for (const x of [260, 330, 570, 640]) {
      const y = r(bogenY(x));
      anker += `M${x} ${top - 16}V${y}M${x - 10} ${top - 16}H${x + 10}`;
    }
    body += pfad('a', anker);
    body += boden(60, 840, G);
    if (!reel) {
      body += text(450, 70, 'Bogen', 'gross', 'text-anchor="middle"');
      body += text(450, 190, 'Anker', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M450 ${top + 4}V${top + 34}`);
      body += text(450, top + 70, 'Keilsteine', '', 'text-anchor="middle"');
    }
    const oben = 20;
    return svg(900, G + 20 - oben, `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  Object.assign(Zeichnung, { btAnsicht, btGrundriss, btArchitrav });
})();
