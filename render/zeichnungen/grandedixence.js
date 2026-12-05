// Zeichnungen: Staumauer Grande Dixence, Wallis. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Höhe 285 m; am Fuß 200 m, an der Krone 15 m dick; Krone rund 700 m lang; Gewichtsstaumauer aus Betonblöcken
// (16 m); Lac des Dix bis 400 Mio. m³. Ohne Maßzahl und nach Fotos vereinfacht: Neigung der Wasserseite, Form des Tals,
// Fugenabstand in der Ansicht (nur jede vierte Fuge).
(function () {
  const { r, svg, pfad, text, massV, massH } = Z;

  // Querschnitt: links das Wasser, rechts die Luftseite
  // beschriftung: 'titel' | 'mass' | 'keine'
  function gdSchnitt({ beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = 1.4, G = 440, H = r(285 * s), B = r(200 * s), K = r(15 * s);
    const xw = 300, top = G - H;
    const mauer = `M${xw} ${G}L${r(xw + 10)} ${top}H${r(xw + 10 + K)}L${r(xw + B)} ${G}Z`;
    let body = '';
    // Wasser bis knapp unter die Krone
    body += pfad('z', `M60 ${top + 30}q14 -8 28 0t28 0M150 ${top + 80}q14 -8 28 0t28 0M90 ${top + 160}q14 -8 28 0t28 0`);
    body += pfad('t', `M40 ${top + 14}H${xw + 8}`);
    body += `<path class="hf" d="${mauer}"/>`;
    body += `<g class="akzent">${pfad('l', mauer)}</g>`;
    body += pfad('l', `M20 ${G}H880`);
    if (zeigen === 'titel' || zeigen === 'mass') body += massV(r(xw + B + 60), top, G, '285 m', 1, 40);
    if (zeigen === 'mass') {
      body += massH(xw, r(xw + B), G + 34, '200 m', 40);
      body += text(r(xw + 10 + K + 24), top + 10, '15 m', 'mass');
    }
    const oben = top - 20, unten = G + (zeigen === 'mass' ? 90 : 20);
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Ansicht von der Luftseite: Mauer zwischen den Talflanken
  function gdAnsicht({ reel = false } = {}) {
    const s = 1.1, G = 360, top = r(G - 285 * s), L = r(700 * s);
    const x1 = r(450 - L / 2), x2 = r(450 + L / 2);
    const fl = 170, fr = 130;
    const mauer = `M${x1} ${top}H${x2}L${450 + fr / 2} ${G}H${450 - fl / 2}Z`;
    let body = '';
    let fugen = '';
    for (let i = 1; i < 11; i++) {
      const xt = x1 + i * (x2 - x1) / 11, t = (xt - x1) / (x2 - x1);
      const xb = (450 - fl / 2) + t * (fl / 2 + fr / 2);
      fugen += `M${r(xt)} ${top}L${r(xb)} ${G}`;
    }
    body += `<path class="lf" d="${mauer}"/>` + pfad('z', fugen);
    body += `<g class="akzent">${pfad('l', mauer)}</g>`;
    body += pfad('l', `M20 ${top - 30}L${x1} ${top}M${x2} ${top}L880 ${top - 40}`);
    body += pfad('t', `M${x1} ${top}L${450 - fl / 2} ${G}M${x2} ${top}L${450 + fr / 2} ${G}`);
    body += pfad('l', `M${450 - fl / 2 - 40} ${G}H${450 + fr / 2 + 40}`);
    const oben = top - 60;
    return svg(900, r(G + 20 - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  Object.assign(Zeichnung, { gdSchnitt, gdAnsicht });
})();
