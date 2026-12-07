// Zeichnungen: Petronas Towers, Kuala Lumpur. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Höhe 452 m; Spitzen je 73,5 m; Dach 378,6 m; 88 Stockwerke; Brücke im 41./42. Stock in 172 m Höhe,
// 58,4 m lang (Wikipedia); Pfähle 60 bis 114 m lang (designingbuildings), Gründung bis 120 m tief (EBSCO).
// Ohne Maßzahl und nur nach Fotos und Plänen vereinfacht: Breite der Türme und Rücksprünge, Form des Grundrisses,
// Stützen der Brücke, Zahl und Lage der gezeichneten Pfähle.
(function () {
  const { r, svg, pfad, text, boden, massV } = Z;

  // halbe Breite eines Turms über der Höhe (schematisch)
  const PROFIL = [[0, 23], [210, 23], [210, 21], [255, 21], [255, 19], [290, 19], [290, 17], [320, 17], [320, 15], [345, 15], [345, 12.5], [365, 12.5], [365, 10], [378.6, 10]];

  function turm(X, Y, mitte) {
    const rechts = PROFIL.map(([h, b]) => `${X(mitte + b)} ${Y(h)}`);
    const links = PROFIL.slice().reverse().map(([h, b]) => `${X(mitte - b)} ${Y(h)}`);
    let d = `<path class="lf" d="M${rechts.join('L')}L${links.join('L')}Z"/>`;
    // Spitze 73,5 m
    d += pfad('l', `M${X(mitte - 6)} ${Y(378.6)}L${X(mitte - 2.5)} ${Y(410)}L${X(mitte - 0.8)} ${Y(440)}L${X(mitte)} ${Y(452)}L${X(mitte + 0.8)} ${Y(440)}L${X(mitte + 2.5)} ${Y(410)}L${X(mitte + 6)} ${Y(378.6)}`);
    // Geschossbänder, ausgedünnt
    let t = '';
    for (const h of [60, 120, 180, 230, 270, 305, 335]) {
      const b = PROFIL.filter(([ph]) => ph <= h).pop()[1];
      t += `M${X(mitte - b)} ${Y(h)}H${X(mitte + b)}`;
    }
    return d + pfad('t', t);
  }

  // Ansicht beider Türme mit der Brücke. akzent: 'keine' | 'bruecke'; beschriftung: 'keine' | 'titel' | 'bruecke'
  function ptAnsicht({ akzent = 'keine', beschriftung = 'keine', hoehe = 440, reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = (hoehe - 30) / 452, G = hoehe - 14, xm = 450;
    const abstand = 58.4, m1 = -(abstand / 2 + 23), m2 = abstand / 2 + 23;
    const X = m => r(xm + m * s), Y = h => r(G - h * s);
    let body = turm(X, Y, m1) + turm(X, Y, m2);
    // Brücke im 41./42. Stock mit Stützen
    const br = `<path class="lf" d="M${X(m1 + 23)} ${Y(175)}H${X(m2 - 23)}V${Y(169)}H${X(m1 + 23)}Z"/>` +
      pfad('l', `M${X(m1 + 23)} ${Y(140)}L${X(0)} ${Y(169)}L${X(m2 - 23)} ${Y(140)}`);
    body += akzent === 'bruecke' ? `<g class="akzent">${br}</g>` : br;
    body += boden(X(m1 - 60), X(m2 + 60), G);
    if (zeigen === 'titel') body += massV(X(m2 + 40), Y(452), G, '452 m', 1, 40);
    if (zeigen === 'bruecke') {
      body += massV(X(m2 + 40), Y(172), G, '172 m', 1, 40);
      body += text(X(m1 - 34), Y(172) + 12, 'Brücke', 'gross akz', 'text-anchor="end"');
    }
    return svg(900, hoehe, body);
  }

  // Grundriss eines Turms: achtzackiger Stern aus zwei Quadraten, dazwischen Rundungen
  function ptGrundriss({ reel = false } = {}) {
    const cx = 450, cy = 250, R = 200;
    const pkt = [];
    for (let i = 0; i < 16; i++) {
      const w = (i * Math.PI) / 8 - Math.PI / 2, rad = i % 2 ? R * 0.77 : R;
      pkt.push([cx + rad * Math.cos(w), cy + rad * Math.sin(w)]);
    }
    let stern = 'M' + pkt.map(([x, y]) => `${r(x)} ${r(y)}`).join('L') + 'Z';
    // Rundungen in den inneren Ecken
    let rund = '';
    for (let i = 1; i < 16; i += 2) {
      const [a, b] = pkt[i - 1], [c, d] = pkt[(i + 1) % 16];
      rund += `M${r(a)} ${r(b)}A${r(R)} ${r(R)} 0 0 1 ${r(c)} ${r(d)}`;
    }
    let body = `<g class="akzent">${pfad('l', stern)}</g>` + pfad('t', rund);
    // Kern und innerer Ring
    body += `<path class="lf" d="M${cx - 55} ${cy - 55}H${cx + 55}V${cy + 55}H${cx - 55}Z"/>`;
    let ring = '';
    for (let i = 0; i < 16; i++) {
      const w = (i * Math.PI) / 8, rr = R * 0.58;
      ring += `M${r(cx + rr * Math.cos(w) - 9)} ${r(cy + rr * Math.sin(w))}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0`;
    }
    body += pfad('l', ring);
    return svg(900, 500, body);
  }

  // Schnitt durch die Gründung: Platte unter dem Turm, Pfähle verschiedener Länge
  function ptFundament({ reel = false } = {}) {
    const s = 3.6, x0 = 450, G = 90;
    const X = m => r(x0 + m * s), Y = t => r(G + t * s);
    let body = '';
    // Turmfuß über dem Gelände
    body += `<path class="lf" d="M${X(-23)} ${G}V${G - 70}H${X(23)}V${G}Z"/>`;
    body += pfad('t', `M${X(-23)} ${G - 35}H${X(23)}`);
    // Gelände
    body += pfad('l', `M${X(-100)} ${G}H${X(100)}`);
    // Gründungsplatte
    body += `<path class="hf" d="M${X(-35)} ${Y(1)}H${X(35)}V${Y(5.5)}H${X(-35)}Z"/>`;
    // Pfähle: kürzer an einer Seite, länger an der anderen
    let pf = '';
    const n = 13;
    for (let i = 0; i < n; i++) {
      const m = -32 + (64 * i) / (n - 1), len = 60 + (54 * i) / (n - 1);
      pf += `M${X(m)} ${Y(5.5)}V${Y(5.5 + len)}`;
    }
    body += `<g class="akzent">${pfad('l', pf)}</g>`;
    // Fels angedeutet
    let fels = '';
    for (let m = -90; m < 90; m += 14) fels += `M${X(m)} ${r(Y(118) + 10)}l12 -12`;
    body += pfad('z', fels);
    let unten = Y(122);
    if (!reel) {
      body += massV(X(42), Y(5.5), Y(119.5), 'über 100 m', 1, 40);
      body += text(X(-40), Y(60), 'Pfähle', 'gross akz', 'text-anchor="end"');
    }
    const oben = G - 90;
    return svg(900, r(unten + 10 - oben), `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  Object.assign(Zeichnung, { ptAnsicht, ptGrundriss, ptFundament });
})();
