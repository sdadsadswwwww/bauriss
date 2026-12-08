// Zeichnungen: Walhalla. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt (Wikipedia, Bayerische Schlösserverwaltung): Gesamtanlage mit Unterbau 125 m lang und 55 m hoch; Tempel 66,7 m lang,
// 31,6 m breit; dorischer Peripteros nach dem Vorbild des Parthenons; gestufter Unterbau; Dachtragwerk aus Eisen; Marmor.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Stufung und Höhen des Unterbaus, Säulenzahl, Höhe von Säulen und Dach,
// Form des Eisentragwerks; die Büste ist ein Sinnbild.
(function () {
  const { r, svg, pfad, text, massV } = Z;

  // Längsansicht. akzent: 'keine' | 'unterbau'; beschriftung: 'keine' | 'unterbau' | 'hoehe'
  function whAnsicht({ akzent = 'keine', beschriftung = 'keine', reel = false, s = 6.2 } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const G = 20 + 55 * s, X = m => r(450 + m * s), Y = h => r(G - h * s);
    const lf = d => `<path class="lf" d="${d}"/>`;
    // Unterbau in drei Stufen, Treppenläufe als Schrägen
    let ub = lf(`M${X(-62.5)} ${Y(0)}V${Y(12)}H${X(-50)}V${Y(24)}H${X(-41)}V${Y(35)}H${X(41)}V${Y(24)}H${X(50)}V${Y(12)}H${X(62.5)}V${Y(0)}Z`);
    let tr = '';
    for (let i = 0; i < 8; i++) tr += `M${X(-20 + i * 5)} ${Y(0)}V${Y(12)}`;
    tr += `M${X(-62.5)} ${Y(6)}H${X(62.5)}M${X(-50)} ${Y(18)}H${X(50)}M${X(-41)} ${Y(29.5)}H${X(41)}`;
    ub += pfad('t', tr);
    let body = akzent === 'unterbau' ? `<g class="akzent">${ub}</g>` : ub;
    // Tempel: Stylobat, Säulen, Gebälk, Dach
    let te = lf(`M${X(-33.4)} ${Y(35)}V${Y(37)}H${X(33.4)}V${Y(35)}Z`);
    let sa = '';
    const n = 13;
    for (let i = 0; i < n; i++) {
      const x = -31.5 + i * 63 / (n - 1);
      sa += `M${X(x - 0.9)} ${Y(37)}V${Y(48.5)}H${X(x + 0.9)}V${Y(37)}`;
    }
    te += pfad('l', sa);
    te += lf(`M${X(-33.4)} ${Y(48.5)}V${Y(52)}H${X(33.4)}V${Y(48.5)}Z`) + pfad('t', `M${X(-33.4)} ${Y(50.2)}H${X(33.4)}`);
    te += lf(`M${X(-33.4)} ${Y(52)}L${X(-31)} ${Y(55)}H${X(31)}L${X(33.4)} ${Y(52)}Z`);
    body += te;
    body += pfad('l', `M${X(-70)} ${G}H${X(70)}`);
    let unten = G + 20, oben = Y(55) - 20;
    if (zeigen === 'hoehe') body += massV(X(65), Y(0), Y(55), '55 m', 1, 40);
    if (zeigen === 'unterbau') {
      body += text(X(0), G + 54, 'gestufter Unterbau', 'gross akz', 'text-anchor="middle"');
      unten = G + 74;
    }
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Querschnitt durch den Tempel mit eisernem Dachtragwerk
  function whSchnitt({ reel = false } = {}) {
    const s = 20, G = 450, X = m => r(450 + m * s), Y = h => r(G - h * s);
    const lf = d => `<path class="lf" d="${d}"/>`;
    let body = lf(`M${X(-15.8)} ${Y(0)}V${Y(1.5)}H${X(15.8)}V${Y(0)}Z`);
    // Säulen außen, Wände der Halle innen
    body += lf(`M${X(-15)} ${Y(1.5)}V${Y(12)}H${X(-13.2)}V${Y(1.5)}Z`) + lf(`M${X(13.2)} ${Y(1.5)}V${Y(12)}H${X(15)}V${Y(1.5)}Z`);
    body += `<path class="hf" d="M${X(-10.5)} ${Y(1.5)}V${Y(12)}H${X(-9.3)}V${Y(1.5)}Z"/><path class="hf" d="M${X(9.3)} ${Y(1.5)}V${Y(12)}H${X(10.5)}V${Y(1.5)}Z"/>`;
    // Gebälk
    body += lf(`M${X(-15.8)} ${Y(12)}V${Y(14.5)}H${X(15.8)}V${Y(12)}Z`);
    // Dach
    body += pfad('l', `M${X(-16.4)} ${Y(14.5)}L${X(0)} ${Y(20.5)}L${X(16.4)} ${Y(14.5)}`);
    // Eisentragwerk
    let ei = `M${X(-14.5)} ${Y(14.8)}L${X(0)} ${Y(20)}L${X(14.5)} ${Y(14.8)}H${X(-14.5)}`;
    for (const x of [-9.7, -4.8, 4.8, 9.7]) {
      const h = 14.8 + (20 - 14.8) * (1 - Math.abs(x) / 14.5);
      ei += `M${X(x)} ${Y(14.8)}V${Y(h)}`;
    }
    ei += `M${X(-9.7)} ${Y(14.8)}L${X(-4.8)} ${Y(14.8 + 5.2 * (1 - 4.8 / 14.5))}M${X(9.7)} ${Y(14.8)}L${X(4.8)} ${Y(14.8 + 5.2 * (1 - 4.8 / 14.5))}M${X(0)} ${Y(14.8)}V${Y(20)}`;
    body += `<g class="akzent">${pfad('l', ei)}</g>`;
    body += pfad('l', `M${X(-20)} ${G}H${X(20)}`);
    let oben = Y(20.5) - 30;
    if (!reel) {
      body += text(X(0), Y(20.5) - 60, 'Dachtragwerk aus Eisen', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M${X(0)} ${Y(20.5) - 50}V${Y(20.2)}`);
      body += text(X(0), Y(6), 'Halle', '', 'text-anchor="middle"');
      oben = Y(20.5) - 110;
    }
    return svg(900, r(G + 20 - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Büste auf einem Sockel, Sinnbild
  function whBueste({ reel = false } = {}) {
    let body = '';
    body += `<path class="lf" d="M380 420H520V330H380Z"/>` + pfad('t', 'M372 330H528M372 420H528');
    body += `<g class="akzent"><path class="lf" d="M330 330C335 270 380 250 425 244V214C400 200 392 170 395 140C398 90 425 66 450 66C475 66 502 90 505 140C508 170 500 200 475 214V244C520 250 565 270 570 330Z"/></g>`;
    body += pfad('l', 'M300 420H600');
    if (!reel) {
      body += text(620, 200, 'Büste', 'gross akz', 'text-anchor="start"');
      body += pfad('t', 'M614 192L512 160');
    }
    return svg(900, 440, `<g transform="translate(0 0)">${body}</g>`);
  }

  Object.assign(Zeichnung, { whAnsicht, whSchnitt, whBueste });
})();
