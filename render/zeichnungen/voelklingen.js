// Zeichnungen: Völklinger Hütte. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: sechs Hochöfen in einer Reihe; Hochofen 27 m hoch, 10 m Durchmesser; Gichtbühne auf 27 m; Winderhitzer 30 bis 40 m hoch;
// Hängebahnwagen über Schrägaufzüge zur Gichtbühne; Möllerhalle als Lager für Erz, Sinter, Schrott und Kalk.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Gerüste, Gichthäuser, Gasleitungen, Abstände der Öfen, Länge der Möllerhalle,
// Neigung des Schrägaufzugs, Form der Schichten im Ofen.
(function () {
  const { r, svg, pfad, text, boden, massV } = Z;
  const lf = d => `<path class="lf" d="${d}"/>`;

  // Innenprofil des Hochofens: [Höhe, halber Durchmesser]
  const PROFIL = [[0, 4.5], [4, 4.5], [8, 5], [24, 3.5], [27, 3.5]];

  // Ein Hochofen mit Gerüst, Gichthaus und Gasleitungen (Ansicht)
  function ofenAnsicht(x, g, s) {
    const X = m => r(x + m * s), Y = h => r(g - h * s);
    let out = lf(`M${X(-4.5)} ${Y(0)}V${Y(27)}H${X(4.5)}V${Y(0)}Z`);
    out += pfad('t', `M${X(-4.5)} ${Y(9)}H${X(4.5)}M${X(-4.5)} ${Y(18)}H${X(4.5)}M${X(-4.5)} ${Y(0)}L${X(4.5)} ${Y(9)}M${X(4.5)} ${Y(9)}L${X(-4.5)} ${Y(18)}M${X(-4.5)} ${Y(18)}L${X(4.5)} ${Y(27)}`);
    out += lf(`M${X(-3)} ${Y(27)}V${Y(33)}H${X(3)}V${Y(27)}Z`);
    out += pfad('l', `M${X(-1.5)} ${Y(33)}V${Y(42)}M${X(1.5)} ${Y(33)}V${Y(42)}M${X(-1.5)} ${Y(42)}H${X(1.5)}`);
    out += pfad('l', `M${X(-6)} ${Y(27)}H${X(6)}`);
    return out;
  }
  // Winderhitzer: stehender Zylinder mit Kuppel
  function winderhitzer(x, g, s, h = 35) {
    const X = m => r(x + m * s), Y = m => r(g - m * s);
    return lf(`M${X(-3.5)} ${Y(0)}V${Y(h - 3.5)}A${r(3.5 * s)} ${r(3.5 * s)} 0 0 1 ${X(3.5)} ${Y(h - 3.5)}V${Y(0)}Z`);
  }

  // Sechs Hochöfen in einer Reihe, dahinter Winderhitzer
  function vhReihe({ akzent = true, reel = false, s = 9 } = {}) {
    const g = 20 + 42 * s, abstand = 138, x0 = 450 - 2.5 * abstand;
    let body = '';
    for (let i = 0; i < 5; i++) body += winderhitzer(x0 + (i + 0.5) * abstand, g, s, 34);
    for (let i = 0; i < 6; i++) {
      const o = ofenAnsicht(x0 + i * abstand, g, s);
      body += akzent && i === 2 ? `<g class="akzent">${o}</g>` : o;
    }
    body += boden(20, 880, g);
    return svg(900, r(g + 20), body);
  }

  // Möllerhalle, Schrägaufzug und Hochofen
  function vhAnlage({ reel = false, s = 10 } = {}) {
    const oben = reel ? 20 : 70, g = oben + 42 * s, X = x => r(x), Y = h => r(g - h * s);
    let body = '';
    // Möllerhalle: lange Halle mit Satteldach
    body += lf(`M60 ${Y(0)}V${Y(11)}L190 ${Y(15)}L320 ${Y(11)}V${Y(0)}Z`);
    body += pfad('t', `M60 ${Y(5.5)}H320`);
    // Schrägaufzug von der Halle hinauf zur Gichtbühne
    const x1 = 300, y1 = Y(9), x2 = 600, y2 = Y(27);
    let sa = pfad('l', `M${x1} ${y1}L${x2} ${y2}M${x1} ${r(y1 + 22)}L${x2} ${r(y2 + 22)}`);
    let st = '';
    for (let i = 1; i < 6; i++) {
      const t = i / 6, xa = r(x1 + (x2 - x1) * t), ya = r(y1 + (y2 - y1) * t);
      st += `M${xa} ${ya}V${r(ya + 22)}`;
    }
    sa += pfad('l', st);
    body += `<g class="akzent">${sa}</g>`;
    body += pfad('t', `M${r(x1 + 120)} ${r(y1 + (y2 - y1) * 0.4 + 22)}V${Y(0)}M${r(x1 + 240)} ${r(y1 + (y2 - y1) * 0.8 + 22)}V${Y(0)}`);
    // Gichtbühne und Hochofen
    body += pfad('l', `M600 ${Y(27)}H860`);
    body += ofenAnsicht(720, g, s);
    body += boden(20, 880, g);
    if (!reel) {
      body += text(X(390), r(Y(27) - 10), 'Schrägaufzug', 'gross akz', 'text-anchor="middle"');
      body += text(190, r(Y(15) - 20), 'Möllerhalle', '', 'text-anchor="middle"');
      body += massV(830, Y(27), Y(0), '27 m', 1, 40);
    }
    return svg(900, r(g + 20), body);
  }

  // Schnitt durch den Hochofen mit Winderhitzer
  function vhOfen({ reel = false, s = 14 } = {}) {
    const oben = reel ? 20 : 80, g = oben + 35 * s, xo = 560, xw = 220;
    const X = m => r(xo + m * s), Y = h => r(g - h * s);
    let body = winderhitzer(xw, g, s, 35);
    // Windleitung zum Ofen
    body += pfad('l', `M${r(xw + 3.5 * s)} ${Y(4.6)}H${X(-5.4)}M${r(xw + 3.5 * s)} ${Y(3.4)}H${X(-5.4)}`);
    // Mantel
    const innen = (seite) => PROFIL.map(([h, w]) => `${X(seite * w)} ${Y(h)}`);
    const aussen = (seite) => PROFIL.map(([h, w]) => `${X(seite * (w + 0.9))} ${Y(h)}`);
    body += lf(`M${aussen(-1).join('L')}L${aussen(1).reverse().join('L')}Z`);
    body += pfad('t', `M${innen(-1).join('L')}M${innen(1).join('L')}`);
    // Schichten aus Koks und Erz im Schacht
    const breite = h => {
      for (let i = 1; i < PROFIL.length; i++) {
        const [h0, w0] = PROFIL[i - 1], [h1, w1] = PROFIL[i];
        if (h <= h1) return w0 + (w1 - w0) * (h - h0) / (h1 - h0);
      }
      return 3.5;
    };
    let erz = '';
    for (let h = 9; h < 25; h += 4) {
      const a = breite(h), b = breite(h + 2);
      erz += `<path class="hs" d="M${X(-a)} ${Y(h)}L${X(-b)} ${Y(h + 2)}H${X(b)}L${X(a)} ${Y(h)}Z"/>`;
    }
    body += erz;
    // Roheisen im Gestell und Abstich
    body += `<path class="af" d="M${X(-4.5)} ${Y(0)}V${Y(1.6)}H${X(4.5)}V${Y(0)}Z"/>`;
    body += `<g class="akzent">${pfad('l', `M${X(5.4)} ${Y(0.8)}H${X(14)}L${X(15.5)} ${Y(-0.2)}`)}</g>`;
    body += boden(40, 880, g);
    if (!reel) {
      body += text(xw, r(Y(35) - 24), 'Winderhitzer', 'gross', 'text-anchor="middle"');
      body += text(X(0), r(Y(27) - 24), 'Koks und Erz', 'gross', 'text-anchor="middle"');
      body += text(X(17), r(Y(0.8) - 40), 'Roheisen', 'gross akz', 'text-anchor="middle"');
    }
    return svg(900, r(g + 20), body);
  }

  Object.assign(Zeichnung, { vhReihe, vhAnlage, vhOfen });
})();
