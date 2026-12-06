// Zeichnungen: Berliner Hauptbahnhof. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Glasdach über der Stadtbahn 321 m lang; Stadtbahngleise rund 10 m über dem Straßenniveau, Nord-Süd-Gleise
// 15 m unter der Erde (DB); Bügelbauten 46 m hoch (DB, Wikipedia); Baugruben rund 20 m tief, Grundwasser rund 3 m
// unter dem Gelände; Bügelhälften senkrecht gebaut und abgesenkt, je 1250 t (Wikipedia).
// Ohne Maßzahl und nur nach Fotos vereinfacht: Breite und Lage der Bügel, Form und Höhe der Dächer, Ebenen dazwischen.
(function () {
  const { r, svg, pfad, text, boden, massH, massV } = Z;

  // Ansicht von Süden: Stadtbahnviadukt, Glasdach, die beiden Bügel und die Nord-Süd-Halle dazwischen
  function hbAnsicht({ beschriftung = 'keine', akzent = 'dach', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = 2.5, L = 321, x0 = 450 - (L / 2) * s;
    const G = 20 + 48 * s;
    const X = m => r(x0 + m * s), Y = h => r(G - h * s);
    let body = '';
    // Nord-Süd-Halle zwischen den Bügeln, dahinter
    body += `<path class="lf" d="M${X(138)} ${Y(0)}V${Y(22)}H${X(183)}V${Y(0)}Z"/>`;
    // Viadukt mit Pfeilern
    let pfeiler = '';
    for (let m = -12; m <= L + 12; m += 24) pfeiler += `M${X(m)} ${Y(0)}V${Y(9)}`;
    body += pfad('t', pfeiler) + pfad('l', `M${X(-16)} ${Y(9)}H${X(L + 16)}M${X(-16)} ${Y(10)}H${X(L + 16)}`);
    // Glasdach als lange flache Röhre
    const dach = `<path class="lf" d="M${X(0)} ${Y(10)}Q${X(0)} ${Y(23)} ${X(12)} ${Y(23)}H${X(L - 12)}Q${X(L)} ${Y(23)} ${X(L)} ${Y(10)}Z"/>`;
    let raster = '';
    for (let m = 20; m < L - 10; m += 16) raster += `M${X(m)} ${Y(10.5)}V${Y(22.5)}`;
    const dachTeil = dach + pfad('t', raster);
    body += akzent === 'dach' ? `<g class="akzent">${dachTeil}</g>` : dachTeil;
    // zwei Bügel, je ein Schenkel in der Ansicht
    let buegel = '';
    for (const a of [110, 183]) {
      buegel += `<path class="lf" d="M${X(a)} ${Y(0)}V${Y(46)}H${X(a + 28)}V${Y(0)}Z"/>`;
      let f = '';
      for (let h = 26; h < 45; h += 4) f += `M${X(a + 3)} ${Y(h)}H${X(a + 25)}`;
      buegel += pfad('t', f);
    }
    body += akzent === 'buegel' ? `<g class="akzent">${buegel}</g>` : buegel;
    body += boden(X(-16), X(L + 16), G);
    let unten = G + 20;
    if (zeigen === 'titel') {
      body += massH(X(0), X(L), G + 34, '321 m Glasdach', 40);
      unten = G + 90;
    }
    return svg(900, r(unten), body);
  }

  // Schnitt in Nord-Süd-Richtung: oben die Stadtbahn quer, unten die Nord-Süd-Gleise längs
  // variante: 'kreuz' | 'wasser'
  function hbSchnitt({ variante = 'kreuz', reel = false } = {}) {
    const s = 11, G = 30 + 25 * s, xm = 450;
    const Y = h => r(G - h * s);
    let body = '';
    // Baugrube/Bahnhofskasten unter der Erde
    const kx1 = 150, kx2 = 750;
    if (variante === 'wasser') {
      body += `<path class="hs" d="M30 ${Y(-3)}H${kx1}V${Y(-21)}H30Z"/><path class="hs" d="M${kx2} ${Y(-3)}H870V${Y(-21)}H${kx2}Z"/>`;
      body += pfad('d', `M30 ${Y(-3)}H870`);
    }
    const kasten = pfad('l', `M${kx1} ${Y(0)}V${Y(-20)}H${kx2}V${Y(0)}`);
    body += variante === 'wasser' ? `<g class="akzent">${kasten}</g>` : kasten;
    body += pfad('t', `M${kx1} ${Y(-8)}H${kx2}M${kx1} ${Y(-15)}H${kx2}`);
    // unten: Zug in Längsansicht auf den Nord-Süd-Gleisen
    const zugUnten = `<path class="lf" d="M${kx1 + 40} ${Y(-15)}V${Y(-11)}H${kx2 - 70}Q${kx2 - 40} ${Y(-11)} ${kx2 - 40} ${Y(-13)}V${Y(-15)}Z"/>` +
      pfad('t', `M${kx1 + 120} ${Y(-11.5)}V${Y(-14.5)}M${kx1 + 260} ${Y(-11.5)}V${Y(-14.5)}M${kx1 + 400} ${Y(-11.5)}V${Y(-14.5)}`);
    // oben: Viadukt im Schnitt mit zwei Zügen von vorn, darüber das Glasdach
    const deck = `<path class="lf" d="M${xm - 110} ${Y(10)}H${xm + 110}V${Y(8)}H${xm - 110}Z"/>` +
      pfad('l', `M${xm - 70} ${Y(8)}V${Y(0)}M${xm + 70} ${Y(8)}V${Y(0)}`);
    const zugOben = `<path class="lf" d="M${xm - 72} ${Y(10)}V${Y(14)}Q${xm - 72} ${Y(14.6)} ${xm - 60} ${Y(14.6)}H${xm - 36}Q${xm - 24} ${Y(14.6)} ${xm - 24} ${Y(14)}V${Y(10)}Z"/>` +
      `<path class="lf" d="M${xm + 24} ${Y(10)}V${Y(14)}Q${xm + 24} ${Y(14.6)} ${xm + 36} ${Y(14.6)}H${xm + 60}Q${xm + 72} ${Y(14.6)} ${xm + 72} ${Y(14)}V${Y(10)}Z"/>`;
    body += deck;
    body += pfad('l', `M${xm - 200} ${Y(10)}Q${xm} ${Y(30)} ${xm + 200} ${Y(10)}`);
    if (variante === 'kreuz') body += `<g class="akzent">${zugOben}${zugUnten}</g>`;
    else body += zugOben + zugUnten;
    body += pfad('l', `M30 ${G}H${kx1}M${kx2} ${G}H870`) + pfad('t', `M${kx1} ${G}H${kx2}`);
    let hoehe = Y(-20) + 20;
    if (!reel) {
      if (variante === 'kreuz') {
        body += massV(810, Y(10), Y(0), '10 m', 1, 40);
        body += massV(810, Y(0), Y(-15), '15 m', 1, 40);
        body += text(xm - 215, Y(12), 'Ost–West', 'akz', 'text-anchor="end"');
        body += text(xm, Y(-18) + 12, 'Nord–Süd', 'akz', 'text-anchor="middle"');
      } else {
        body += massV(810, Y(0), Y(-20), '20 m', 1, 40);
        body += text(40, Y(-3) - 70, 'Grundwasser', '', 'text-anchor="start"');
        body += pfad('t', `M100 ${Y(-3) - 60}V${Y(-3) - 4}`);
      }
    }
    const oben = 0;
    return svg(900, r(hoehe - oben), body);
  }

  // Ein Bügel: zwei Schenkel, die Hälften oben senkrecht gebaut und über das Dach abgesenkt
  function hbBuegel({ reel = false } = {}) {
    const s = 6, G = 250 + 46 * s;
    const Y = h => r(G - h * s);
    const a1 = 230, a2 = 310, b1 = 590, b2 = 670, mitte = 450;
    let body = '';
    // Hallendach zwischen den Schenkeln
    body += pfad('t', `M${a2} ${Y(10)}H${b1}`) + pfad('l', `M${a2} ${Y(10)}Q${mitte} ${Y(30)} ${b1} ${Y(10)}`);
    // Schenkel
    body += `<path class="lf" d="M${a1} ${G}V${Y(34)}H${a2}V${G}Z"/><path class="lf" d="M${b1} ${G}V${Y(34)}H${b2}V${G}Z"/>`;
    // linke Hälfte: senkrecht gebaut (gestrichelt), Endlage gestrichelt
    const hoch = 210;
    body += `<g class="geplant"><path class="lf" d="M${a1} ${Y(34)}V${Y(34) - hoch}H${a2}V${Y(34)}Z"/>` +
      `<path class="lf" d="M${a1} ${Y(34)}V${Y(46)}H${mitte}V${Y(34)}Z"/></g>`;
    // Weg der Hälfte
    body += pfad('a', `M${a2 + 14} ${Y(34) - hoch + 20}Q${mitte - 10} ${Y(34) - hoch + 30} ${mitte - 20} ${Y(46) - 24}M${mitte - 36} ${Y(46) - 40}L${mitte - 20} ${Y(46) - 24}L${mitte - 6} ${Y(46) - 44}`);
    // rechte Hälfte: in Endlage
    body += `<g class="akzent"><path class="lf" d="M${mitte} ${Y(34)}V${Y(46)}H${b2}V${Y(34)}Z"/></g>`;
    body += boden(140, 760, G);
    if (!reel) {
      body += text(600, Y(46) - 30, '1250 t', 'gross akz', 'text-anchor="middle"');
      body += massV(720, Y(46), G, '46 m', 1, 40);
    }
    const oben = Y(34) - hoch - 20;
    return svg(900, r(G + 20 - oben), `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  Object.assign(Zeichnung, { hbAnsicht, hbSchnitt, hbBuegel });
})();
