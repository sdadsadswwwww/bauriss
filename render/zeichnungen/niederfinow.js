// Zeichnungen: Schiffshebewerk Niederfinow (alt 1934, neu 2022). Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Höhenunterschied 36 m; Trog des alten Hebewerks 85 m lang, 12 m breit, mit Wasser 4290 t, hängt an 256 Seilen
// über Seilscheiben von 3,50 m Durchmesser, 192 Gegengewichte aus Beton; altes Hebewerk 94 m lang, rund 52 m über Gelände;
// neues Hebewerk 132 m lang, 54,6 m über Gelände; Kanalbrücke führt den Kanal an das obere Ende heran.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Zahl und Lage der Stützen, Aussteifung, Form des Geländes und der Brückenpfeiler,
// Lage der Gegengewichte und Seilscheiben im Querschnitt.
(function () {
  const { r, svg, pfad, text, kreis, massV } = Z;

  // Längsschnitt: links die untere Haltung (Oderbruch), rechts die Kanalbrücke der oberen Haltung
  // beschriftung: 'titel' | 'treppe' | 'keine'
  function nfSchnitt({ beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = 5.5;
    const y0 = 430, yU = r(y0 - 36 * s), yT = r(y0 - 52 * s);
    const L = 250, R = r(L + 94 * s), G = 452;
    let body = '';
    // Gelände: links flach, rechts Hang bis unter die Kanalbrücke
    body += `<path class="hf" d="M20 ${G}H${R}L880 ${yU + 70}V${G + 18}H20Z"/>`;
    body += pfad('l', `M20 ${G}H${R}L880 ${yU + 70}`);
    // untere Haltung
    body += `<path class="lf" d="M20 ${y0}H${L}V${G}H20Z"/>`;
    body += pfad('z', `M50 ${y0 + 10}q10 -6 20 0t20 0M150 ${y0 + 14}q10 -6 20 0t20 0`);
    // Gerüst: sieben Stützen, oberer Riegel, wenige Streben
    let st = '', zz = '';
    for (let i = 0; i <= 6; i++) {
      const x = r(L + i * (R - L) / 6);
      st += `M${x} ${yT}V${G}`;
      if (i < 6) {
        const x2 = r(L + (i + 1) * (R - L) / 6);
        zz += `M${x} ${yT}L${x2} ${r(yT + 70)}M${x2} ${yT}L${x} ${r(yT + 70)}`;
      }
    }
    body += pfad('z', zz);
    body += pfad('l', st + `M${L - 6} ${yT}H${R + 6}M${L} ${r(yT + 70)}H${R}`);
    // Trog unten, Wasser auf Höhe der unteren Haltung
    const tx1 = r(L + 4.5 * s), tx2 = r(tx1 + 85 * s);
    body += `<g class="akzent"><path class="lf" d="M${tx1} ${y0 - 12}H${tx2}V${y0 + 16}H${tx1}Z"/></g>`;
    // Kanalbrücke rechts mit Pfeiler
    body += `<path class="lf" d="M${R} ${yU - 10}H880V${yU + 18}H${R}Z"/>`;
    body += pfad('l', `M835 ${yU + 18}V${yU + 52}`);
    body += pfad('t', `M${R + 10} ${yU}H870`);

    if (zeigen === 'titel' || zeigen === 'treppe') {
      body += pfad('d', `M150 ${yU}H${L - 4}`);
      body += massV(232, yU, y0, '36 m', -1, 40);
    }
    if (zeigen === 'treppe') {
      body += text(30, y0 - 18, 'Oderbruch', '');
      body += text(880, yU - 30, 'Kanal', '', 'text-anchor="end"');
    }
    const oben = yT - (zeigen === 'treppe' ? 40 : 24);
    const unten = G + 26;
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Querschnitt durch den Trog: Seile über Scheiben zu den Gegengewichten
  function nfQuer({ reel = false } = {}) {
    let body = '';
    const top = 40, G = 470;
    // oberer Riegel des Gerüsts (Stützen weggelassen)
    body += `<path class="hf" d="M200 ${top}H700V${top + 28}H200Z"/>`;
    // Seilscheiben
    body += pfad('l', kreis(320, 110, 32) + kreis(580, 110, 32) + `M320 ${top + 28}V78M580 ${top + 28}V78`);
    // Seile
    const seile = 'M288 110V300M352 110V250M548 110V250M612 110V300';
    body += pfad('a', seile);
    // Trog im Schnitt (12 m breit, s = 20)
    body += `<g class="akzent"><path class="lf" d="M340 250H560V320H340Z"/></g>`;
    body += pfad('t', 'M350 270H550');
    // Gegengewichte
    body += `<path class="hf" d="M262 300H314V390H262Z"/><path class="hf" d="M586 300H638V390H586Z"/>`;
    body += pfad('l', `M20 ${G}H880`);
    if (!reel) {
      body += text(450, 450, 'Trog 4290 t', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', 'M450 412V326');
      body += text(40, 356, 'Gewichte', '');
      body += pfad('t', 'M210 345H258');
      body += text(680, 200, '256 Seile', '');
      body += pfad('t', 'M672 189H618');
    }
    return svg(900, 500, body);
  }

  // Ansicht: altes (1934) und neues Hebewerk (2022) nebeneinander, gleicher Maßstab
  function nfZwei({ reel = false } = {}) {
    const s = 3.4, G = 330;
    const werk = (x, l, h, n) => {
      const x2 = r(x + l * s), yT = r(G - h * s);
      let st = '';
      for (let i = 0; i <= n; i++) st += `M${r(x + i * (x2 - x) / n)} ${yT}V${G}`;
      return { d: st + `M${x - 4} ${yT}H${x2 + 4}M${x} ${r(yT + 40)}H${x2}`, x2, yT };
    };
    const alt = werk(30, 94, 52, 6);
    const neu = werk(400, 132, 54.6, 4);
    let body = pfad('l', alt.d);
    body += `<g class="akzent">${pfad('l', neu.d)}</g>`;
    // Tröge unten
    body += `<path class="lf" d="M44 ${G - 30}H${alt.x2 - 14}V${G - 8}H44Z"/>`;
    body += `<g class="akzent"><path class="lf" d="M412 ${G - 34}H${neu.x2 - 12}V${G - 8}H412Z"/></g>`;
    body += pfad('l', `M20 ${G}H880`);
    if (!reel) {
      body += text(r((30 + alt.x2) / 2), alt.yT - 30, '1934', 'gross', 'text-anchor="middle"');
      body += text(r((400 + neu.x2) / 2), neu.yT - 30, '2022', 'gross akz', 'text-anchor="middle"');
    }
    const oben = Math.min(alt.yT, neu.yT) - (reel ? 20 : 80);
    return svg(900, r(G + 24 - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  Object.assign(Zeichnung, { nfSchnitt, nfQuer, nfZwei });
})();
