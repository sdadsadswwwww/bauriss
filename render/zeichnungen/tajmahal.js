// Zeichnungen: Taj Mahal. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt (Wikipedia, HISTORY): Unterbau etwa 5 m hoch; Außenkuppel knapp 30 m hoch, bis 26,65 m breit, auf einem Tambour;
// Mittelkuppel bis 73 m (240 Fuß) hoch; vier Minarette, leicht nach außen geneigt; vier kleine Kuppelpavillons um die Kuppel;
// Grabraum achteckig, Schranke achteckig, Grabmal Mumtaz Mahals in der Mitte, das Shah Jahans daneben.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Breite des Baus und des Unterbaus, Höhe der Minarette, Bögen, Lage im Raum.
(function () {
  const { r, svg, pfad, text, bogen, massV } = Z;

  // Ansicht von vorn. akzent: 'keine' | 'kuppel' | 'minarette'; beschriftung: 'keine' | 'hoehe' | 'kuppel' | 'minarette'
  function tmAnsicht({ akzent = 'keine', beschriftung = 'keine', reel = false, s = 6 } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const G = 470, X = m => r(450 + m * s), Y = h => r(G - h * s);
    const lf = d => `<path class="lf" d="${d}"/>`;
    let body = '';
    // Unterbau
    body += lf(`M${X(-48)} ${Y(0)}V${Y(5)}H${X(48)}V${Y(0)}Z`);
    // Minarette
    let mi = '';
    for (const c of [-1, 1]) {
      const x = 44 * c;
      mi += lf(`M${X(x - 1.8)} ${Y(5)}L${X(x - 1.4)} ${Y(42)}H${X(x + 1.4)}L${X(x + 1.8)} ${Y(5)}Z`);
      mi += pfad('l', `M${X(x - 2.6)} ${Y(18)}H${X(x + 2.6)}M${X(x - 2.5)} ${Y(31)}H${X(x + 2.5)}`);
      mi += lf(`M${X(x - 2.2)} ${Y(42)}V${Y(45.5)}H${X(x + 2.2)}V${Y(42)}Z`);
      mi += pfad('l', `M${X(x - 2.4)} ${Y(45.5)}C${X(x - 2.6)} ${Y(48)} ${X(x - 0.6)} ${Y(49)} ${X(x)} ${Y(50.5)}C${X(x + 0.6)} ${Y(49)} ${X(x + 2.6)} ${Y(48)} ${X(x + 2.4)} ${Y(45.5)}`);
      if (akzent === 'minarette' && !reel) {
        // Pfeil nach außen: die Minarette neigen sich vom Grabmal weg
        const xa = x + 4 * c, xb = x + 9 * c, y = 40;
        mi += pfad('a', `M${X(xa)} ${Y(y)}H${X(xb)}M${X(xb - 1.6 * c)} ${Y(y + 1.4)}L${X(xb)} ${Y(y)}L${X(xb - 1.6 * c)} ${Y(y - 1.4)}`);
      }
    }
    body += akzent === 'minarette' ? `<g class="akzent">${mi}</g>` : mi;
    // Hauptbau mit abgeschrägten Ecken
    body += lf(`M${X(-28)} ${Y(5)}V${Y(33)}H${X(28)}V${Y(5)}Z`);
    body += pfad('t', `M${X(-20)} ${Y(5)}V${Y(33)}M${X(20)} ${Y(5)}V${Y(33)}M${X(-10)} ${Y(5)}V${Y(35)}H${X(10)}V${Y(5)}`);
    // Bögen: großer Mittelbogen, seitlich zwei Ebenen
    let bg = bogen(+X(-7), +Y(5), 14 * s, 25 * s);
    for (const c of [-1, 1]) {
      for (const [m, w] of [[15, 6], [24, 5]]) {
        bg += bogen(+X(m * c - w / 2), +Y(5.5), w * s, 11 * s) + bogen(+X(m * c - w / 2), +Y(19.5), w * s, 11 * s);
      }
    }
    body += pfad('t', bg);
    // Kuppelpavillons
    for (const c of [-1, 1]) {
      const x = 19 * c;
      body += lf(`M${X(x - 3)} ${Y(33)}V${Y(37)}H${X(x + 3)}V${Y(33)}Z`);
      body += pfad('l', `M${X(x - 3.4)} ${Y(37)}C${X(x - 4.2)} ${Y(40)} ${X(x - 1.2)} ${Y(41.5)} ${X(x)} ${Y(43.5)}C${X(x + 1.2)} ${Y(41.5)} ${X(x + 4.2)} ${Y(40)} ${X(x + 3.4)} ${Y(37)}`);
    }
    // Tambour und Kuppel
    let ku = lf(`M${X(-11)} ${Y(33)}V${Y(41)}H${X(11)}V${Y(33)}Z`);
    ku += lf(`M${X(-11)} ${Y(41)}C${X(-14.6)} ${Y(45)} ${X(-15)} ${Y(56)} ${X(-9)} ${Y(63)}C${X(-5)} ${Y(67)} ${X(-1)} ${Y(67.5)} ${X(0)} ${Y(70)}` +
      `C${X(1)} ${Y(67.5)} ${X(5)} ${Y(67)} ${X(9)} ${Y(63)}C${X(15)} ${Y(56)} ${X(14.6)} ${Y(45)} ${X(11)} ${Y(41)}Z`);
    ku += pfad('l', `M${X(0)} ${Y(70)}V${Y(73)}`);
    body += akzent === 'kuppel' ? `<g class="akzent">${ku}</g>` : ku;
    // Boden
    body += pfad('l', `M${X(-56)} ${G}H${X(56)}`);
    let oben = Y(73) - 20, unten = G + 20;
    if (zeigen === 'hoehe') {
      body += massV(X(54), Y(0), Y(73), '73 m', 1, 40);
    }
    if (zeigen === 'kuppel') {
      body += massV(X(31), Y(41), Y(70), 'knapp 30 m', 1, 40);
      body += text(X(-17), Y(66), 'Kuppel', 'gross akz', 'text-anchor="end"');
    }
    if (zeigen === 'minarette') {
      body += text(X(-44), Y(50.5) - 30, 'Minarett', 'gross akz', 'text-anchor="middle"');
      oben = Y(73) - 20;
    }
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Grundriss des Grabraums: Achteck, Schranke, zwei Grabmäler. zeige: 'sie' | 'er'
  function tmGrab({ zeige = 'sie', reel = false } = {}) {
    const cx = 450, cy = 260, R = 220, J = 130;
    const acht = (k, d) => {
      let p = '';
      for (let i = 0; i < 8; i++) {
        const a = Math.PI / 8 + i * Math.PI / 4;
        p += (i ? 'L' : 'M') + r(cx + k * Math.cos(a)) + ' ' + r(cy + k * Math.sin(a));
      }
      return p + 'Z' + (d || '');
    };
    let body = `<path class="lf" d="${acht(R)}"/>` + pfad('t', acht(R - 22));
    body += pfad('d', acht(J));
    // Grabmal Mumtaz Mahals genau in der Mitte, das Shah Jahans daneben
    const sie = `<path class="lf" d="M${cx - 22} ${cy - 50}H${cx + 22}V${cy + 50}H${cx - 22}Z"/>`;
    const er = `<path class="lf" d="M${cx - 92} ${cy - 54}H${cx - 44}V${cy + 54}H${cx - 92}Z"/>`;
    body += zeige === 'sie' ? `<g class="akzent">${sie}</g>` + er : sie + `<g class="akzent">${er}</g>`;
    let oben = cy - R - 20, unten = cy + R + 20;
    if (!reel) {
      if (zeige === 'sie') {
        body += text(880, cy - 196, 'Mumtaz Mahal', 'gross akz', 'text-anchor="end"');
        body += pfad('t', `M600 ${cy - 186}L${cx + 26} ${cy - 54}`);
      } else {
        body += pfad('d', `M${cx} ${cy - R - 30}V${cy + R + 30}`);
        body += text(cx, cy - R - 44, 'Mitte', '', 'text-anchor="middle"');
        body += text(30, cy - 196, 'Shah Jahan', 'gross akz', 'text-anchor="start"');
        body += pfad('t', `M268 ${cy - 186}L${cx - 72} ${cy - 58}`);
        oben = cy - R - 90; unten = cy + R + 40;
      }
    }
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  Object.assign(Zeichnung, { tmAnsicht, tmGrab });
})();
