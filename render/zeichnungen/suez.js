// Zeichnungen: Suezkanal. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Wassertiefe 1869 acht Meter, seit 2010 24 Meter; Verlauf Port Said – Timsahsee/Ismailia – Bitterseen – Suez; 164 km bei der Eröffnung.
// Ohne Maßzahl und nur nach Karten vereinfacht: Breiten und Böschungen der Querschnitte, Küstenlinien, Lage und Form der Seen.
(function () {
  const { r, svg, pfad, text, massV } = Z;

  // Karte von Norden (oben) nach Süden, stark vereinfacht
  function szKarte({ beschriftung = 'orte', reel = false } = {}) {
    const zeigen = !reel && beschriftung === 'orte';
    let body = '';
    // Mittelmeer oben, Küste mit leichter Bucht
    body += `<path class="hs" d="M20 20H880V96C760 108 620 92 470 104C330 114 180 96 20 104Z"/>`;
    body += pfad('l', 'M20 104C180 96 330 114 470 104C620 92 760 108 880 96');
    // Golf von Suez unten
    body += `<path class="hs" d="M560 520L640 600H880V520C800 540 700 470 600 520Z"/>`;
    body += pfad('l', 'M560 520C590 506 610 512 600 520C700 470 800 540 880 520');
    // Seen
    body += `<path class="lf" d="M486 300C506 286 530 292 532 306C534 320 506 326 488 318C476 312 476 306 486 300Z"/>`;
    body += `<path class="lf" d="M520 384C548 362 596 370 604 396C612 424 584 452 556 452C530 452 514 420 520 384Z"/>`;
    // Kanal
    body += `<g class="akzent">${pfad('l', 'M450 104C452 160 470 230 488 300M530 312C534 340 528 360 524 380M592 446C598 470 590 500 576 514')}</g>`;
    // Orte
    for (const [x, y] of [[450, 104], [510, 310], [578, 516]]) body += `<path class="lf" d="M${x - 9} ${y}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z"/>`;
    if (zeigen) {
      body += text(450, 70, 'Mittelmeer', 'gross', 'text-anchor="middle"');
      body += text(420, 150, 'Port Said', '', 'text-anchor="end"');
      body += text(462, 314, 'Ismailia', '', 'text-anchor="end"');
      body += text(540, 516, 'Suez', '', 'text-anchor="end"');
    }
    return svg(900, 620, body);
  }

  // Querschnitt: Kanal 1869 (gestrichelt) und heute (gelb)
  function szQuerschnitt({ beschriftung = 'keine', reel = false, s = 11 } = {}) {
    const zeigen = !reel && beschriftung === 'mass';
    const w = 70, Y = t => r(w + t * s);
    let body = '';
    // Gelände und Wasserspiegel
    body += pfad('l', `M20 ${w - 30}H90L130 ${w}M770 ${w}L810 ${w - 30}H880`);
    body += pfad('t', `M130 ${w}H770`);
    // heutiger Querschnitt
    body += `<g class="akzent"><path class="l" d="M130 ${w}L300 ${Y(24)}H600L770 ${w}"/></g>`;
    // Querschnitt 1869, gestrichelt
    body += `<g class="geplant"><path class="l" d="M300 ${w}L370 ${Y(8)}H530L600 ${w}"/></g>`;
    body += `<path class="hs" d="M130 ${w}L300 ${Y(24)}H600L770 ${w}Z"/>`;
    let unten = Y(24) + 20;
    if (zeigen) {
      body += massV(70, w, Y(8), '8 m', -1, 40);
      body += massV(830, w, Y(24), '24 m', 1, 40);
      body += text(450, Y(24) + 54, '1869 gestrichelt, heute gelb', '', 'text-anchor="middle"');
      unten = Y(24) + 74;
    }
    return svg(900, r(unten - 20), `<g transform="translate(0 -20)">${body}</g>`);
  }

  Object.assign(Zeichnung, { szKarte, szQuerschnitt });
})();
