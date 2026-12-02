// Zeichnungen: Empire State Building, New York. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Dachhöhe 381 m, Hauptblock bis zur 86. Etage 320 m, darauf ein rund 61 m hoher Turm (geplant als Ankermast
// für Luftschiffe); Chrysler Building 319 m mit Stahlspitze; Bauplatz des abgerissenen Waldorf-Astoria.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Breiten und Höhen der Rücksprünge, Form des Turms, Umriss des
// Chrysler Building, Umriss und Höhe des Hotels, Form des Luftschiffs. Die Antenne (seit 1950) ist nicht gezeichnet.
(function () {
  const { r, svg, pfad, text, boden, massV } = Z;

  const DACH = 381, BLOCK = 320;
  // Rücksprünge: [bis Höhe, halbe Breite], von unten nach oben
  const STUFEN = [[25, 62], [80, 46], [262, 38], [292, 32], [BLOCK, 26], [338, 14], [356, 10], [372, 6], [DACH, 2.5]];
  const CHRYSLER = [[22, 30], [180, 21], [236, 15], [250, 12], [262, 9], [272, 6], [280, 3.5], [319, 0.5]];

  // ESB symmetrisch: eigener, einfacher Aufbau
  function esbPfad(x, g, s) {
    const Y = h => g - h * s;
    let d = `M${r(x - STUFEN[0][1] * s)} ${r(g)}`;
    STUFEN.forEach(([h], i) => {
      d += `V${r(Y(h))}`;
      if (i < STUFEN.length - 1) d += `H${r(x - STUFEN[i + 1][1] * s)}`;
    });
    for (let i = STUFEN.length - 1; i >= 0; i--) {
      const [, w] = STUFEN[i];
      const unten = i ? STUFEN[i - 1][0] : 0;
      d += `H${r(x + w * s)}V${r(Y(unten))}`;
    }
    return d + 'Z';
  }
  // Senkrechte Fensterbänder im Hauptblock, ausgedünnt
  function esbBaender(x, g, s) {
    const Y = h => g - h * s;
    let d = '';
    for (const dx of [-22, -8, 8, 22]) d += `M${r(x + dx * s)} ${r(Y(84))}V${r(Y(258))}`;
    return d;
  }
  function chryslerPfad(x, g, s) {
    const Y = h => g - h * s;
    let d = `M${r(x - CHRYSLER[0][1] * s)} ${r(g)}`;
    CHRYSLER.forEach(([h], i) => {
      if (i === CHRYSLER.length - 1) return;
      d += `V${r(Y(h))}`;
      if (i < CHRYSLER.length - 2) d += `H${r(x - CHRYSLER[i + 1][1] * s)}`;
    });
    // Spitze
    d += `L${r(x - 0.5 * s)} ${r(Y(319))}H${r(x + 0.5 * s)}L${r(x + 3.5 * s)} ${r(Y(280))}`;
    for (let i = CHRYSLER.length - 3; i >= 0; i--) {
      const [, w] = CHRYSLER[i];
      const unten = i ? CHRYSLER[i - 1][0] : 0;
      const oben = CHRYSLER[i][0];
      d += `V${r(Y(oben))}H${r(x + w * s)}V${r(Y(unten))}`;
    }
    return d + 'Z';
  }

  // Höhenvergleich: Empire State Building gelb, daneben das Chrysler Building
  // beschriftung: 'titel' (381 m, Chrysler) | 'mass' (zusätzlich 319 m)
  function esbVergleich({ beschriftung = 'titel', reel = false } = {}) {
    const s = 1.0, g = 420, H = 450, xe = 330, xc = 640;
    let body = `<g class="akzent"><path class="lf" d="${esbPfad(xe, g, s)}"/></g>` + pfad('t', esbBaender(xe, g, s));
    body += `<path class="lf" d="${chryslerPfad(xc, g, s)}"/>`;
    body += boden(20, 880, g);
    if (!reel) {
      body += text(xe - 70, g - DACH * s + 40, '381 m', 'riesig akz', 'text-anchor="end"');
      if (beschriftung === 'mass') body += text(xc + 50, g - 319 * s + 40, '319 m', 'riesig');
      body += text(xc + 50, g - 150, 'Chrysler', 'gross');
    }
    return svg(900, H, body);
  }

  // Das alte Hotel (gestrichelt) und der neue Turm auf demselben Bauplatz
  function esbHotel({ reel = false } = {}) {
    const s = 1.2, g = 470, H = 500, x = 620;
    let body = '';
    // Waldorf-Astoria: breiter, niedriger Block mit zwei Dachaufbauten, nicht mehr vorhanden
    const hl = 120, hr = 820, hh = 70;
    body += `<g class="geplant"><path class="l" d="M${hl} ${g}V${g - hh}H${hl + 60}V${g - hh - 22}H${hl + 150}V${g - hh}H${hr - 150}V${g - hh - 22}H${hr - 60}V${g - hh}H${hr}V${g}"/></g>`;
    // neuer Turm, oben abgeschnitten bei der Fläche (Ausschnitt)
    const Y = h => g - h * s;
    const top = 300;
    let d = `M${r(x - 62 * s)} ${g}V${r(Y(25))}H${r(x - 46 * s)}V${r(Y(top))}`;
    let bruch = '';
    for (let xx = x - 46 * s; xx < x + 46 * s - 1; xx += 23 * s) bruch += `L${r(xx + 11.5 * s)} ${r(Y(top) - 10)}L${r(xx + 23 * s)} ${r(Y(top))}`;
    d += bruch + `V${r(Y(25))}H${r(x + 62 * s)}V${g}Z`;
    body += `<g class="akzent"><path class="lf" d="${d}"/></g>`;
    let b = '';
    for (const dx of [-22, -8, 8, 22]) b += `M${r(x + dx * s)} ${r(Y(84))}V${r(Y(top) - 20)}`;
    body += pfad('t', b);
    body += boden(20, 880, g);
    if (!reel) {
      body += text(hl + 10, g - hh - 130, 'Waldorf-Astoria', 'gross');
      body += text(hl + 10, g - hh - 84, 'abgerissen 1929', '');
      body += text(x + 80, 120, 'ab 1930', 'gross akz');
    }
    return svg(900, H, body);
  }

  // Oberer Teil mit dem Mast und einem Luftschiff, wie es geplant war
  function esbMast({ reel = false } = {}) {
    const s = 3.2, g = 520, H = 540, x = 300;
    const Y = h => g - (h - 225) * s;
    // Ausschnitt: Hauptblock oberhalb von 225 m
    let d = `M${r(x - 38 * s)} ${g}V${r(Y(262))}H${r(x - 32 * s)}V${r(Y(292))}H${r(x - 26 * s)}V${r(Y(BLOCK))}`;
    d += `H${r(x - 14 * s)}V${r(Y(338))}H${r(x - 10 * s)}V${r(Y(356))}H${r(x - 6 * s)}V${r(Y(372))}H${r(x - 2.5 * s)}V${r(Y(DACH))}`;
    d += `H${r(x + 2.5 * s)}V${r(Y(372))}H${r(x + 6 * s)}V${r(Y(356))}H${r(x + 10 * s)}V${r(Y(338))}H${r(x + 14 * s)}V${r(Y(BLOCK))}`;
    d += `H${r(x + 26 * s)}V${r(Y(292))}H${r(x + 32 * s)}V${r(Y(262))}H${r(x + 38 * s)}V${g}`;
    let body = `<path class="lf" d="${d}"/>`;
    // Turm über der 86. Etage gelb
    const turm = `M${r(x - 14 * s)} ${r(Y(BLOCK))}V${r(Y(338))}H${r(x - 10 * s)}V${r(Y(356))}H${r(x - 6 * s)}V${r(Y(372))}H${r(x - 2.5 * s)}V${r(Y(DACH))}H${r(x + 2.5 * s)}V${r(Y(372))}H${r(x + 6 * s)}V${r(Y(356))}H${r(x + 10 * s)}V${r(Y(338))}H${r(x + 14 * s)}V${r(Y(BLOCK))}Z`;
    body += `<g class="akzent"><path class="lf" d="${turm}"/></g>`;
    // Luftschiff, am Mast festgemacht (so geplant, nie im Betrieb)
    const ly = Y(DACH) + 6, lx0 = x + 14, lx1 = 860, lm = (lx0 + lx1) / 2, rr = 42;
    const schiff = `M${lx0} ${r(ly)}C${lx0 + 40} ${r(ly - rr)} ${lx1 - 120} ${r(ly - rr)} ${lx1 - 40} ${r(ly - 10)}L${lx1} ${r(ly - 38)}V${r(ly + 38)}L${lx1 - 40} ${r(ly + 10)}C${lx1 - 120} ${r(ly + rr)} ${lx0 + 40} ${r(ly + rr)} ${lx0} ${r(ly)}Z`;
    body += `<g class="geplant"><path class="l" d="${schiff}"/></g>`;
    body += pfad('t', `M${r(lm - 60)} ${r(ly + 38)}h120v20h-120Z`);
    if (!reel) {
      body += text(x - 14 * s - 24, Y(345), 'Ankermast', 'gross akz', 'text-anchor="end"');
      body += text(lm, r(ly + 110), 'Luftschiff (geplant)', '', 'text-anchor="middle"');
    }
    return svg(900, H, body);
  }

  // Hohe Ansicht des ganzen Turms (für das Reel und hohe Fenster)
  function esbTurm({ reel = false } = {}) {
    const s = 2.2, g = 870, H = 900, x = 215;
    let body = `<path class="lf" d="${esbPfad(x, g, s)}"/>` + pfad('t', esbBaender(x, g, s));
    body += boden(20, 410, g);
    if (!reel) body += massV(370, g - DACH * s, g, '381 m', 1, 40);
    return svg(430, H, body);
  }

  Object.assign(Zeichnung, { esbVergleich, esbHotel, esbMast, esbTurm });
})();
