// Zeichnungen: Zeche Zollverein, Essen. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Doppelbock-Fördergerüst über Schacht XII 55 m hoch (zollverein.de), Schacht XII rund 1000 m tief,
// Durchmesser 7,5 m (Wikipedia, zollverein.de); Schacht XII übernimmt die Förderung von vier Anlagen mit elf Schächten;
// Gebäude in Stahlfachwerk mit Ziegeln; Rolltreppe in der Kohlenwäsche auf die 24-Meter-Ebene.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Form und Streben des Gerüsts, Seilscheiben, Hallen, Kohlenwäsche,
// Länge der Rolltreppe (55 oder 58 m je nach Quelle).
(function () {
  const { r, svg, pfad, text, kreis, boden, massV } = Z;

  // Fördergerüst mit Seilscheiben und Hallen am Fuß. x0 = Mitte, G = Boden in Pixeln
  function gerust(x0, G, s, { akzent = false, hallen = true } = {}) {
    const X = m => r(x0 + m * s), Y = h => r(G - h * s);
    let bock = '';
    // zwei Beine je Seite als Kastenträger
    for (const k of [-1, 1]) {
      bock += `<path class="lf" d="M${X(k * 14)} ${Y(0)}L${X(k * 4)} ${Y(46)}L${X(k * 5.6)} ${Y(46)}L${X(k * 15.8)} ${Y(0)}Z"/>`;
    }
    // Riegel und Streben zwischen den Beinen
    const breite = h => 14 - (10 * h) / 46;
    let st = '';
    for (const h of [15, 31]) st += `M${X(-breite(h))} ${Y(h)}H${X(breite(h))}`;
    st += `M${X(-breite(15))} ${Y(15)}L${X(breite(31))} ${Y(31)}M${X(breite(15))} ${Y(15)}L${X(-breite(31))} ${Y(31)}`;
    st += `M${X(-breite(0))} ${Y(0)}L${X(breite(15))} ${Y(15)}M${X(breite(0))} ${Y(0)}L${X(-breite(15))} ${Y(15)}`;
    bock += pfad('l', st);
    // Bühne und zwei Seilscheiben
    bock += `<path class="lf" d="M${X(-7)} ${Y(46)}H${X(7)}V${Y(48.5)}H${X(-7)}Z"/>`;
    for (const k of [-1, 1]) {
      bock += pfad('l', kreis(X(k * 3.4), Y(51.8), 3.2 * s));
      bock += pfad('t', `M${X(k * 3.4)} ${Y(51.8)}L${X(k * 3.4)} ${Y(48.5)}` + kreis(X(k * 3.4), Y(51.8), 0.6 * s));
    }
    let body = akzent ? `<g class="akzent">${bock}</g>` : bock;
    // Führung im Schacht
    body += pfad('t', `M${X(-1.5)} ${Y(0)}V${Y(46)}M${X(1.5)} ${Y(0)}V${Y(46)}`);
    if (hallen) {
      let raster = '';
      for (const [a, b, h] of [[-32, -16.5, 13], [16.5, 32, 17]]) {
        body += `<path class="lf" d="M${X(a)} ${Y(0)}V${Y(h)}H${X(b)}V${Y(0)}Z"/>`;
        for (let m = a + (b - a) / 4; m < b - 0.5; m += (b - a) / 4) raster += `M${X(m)} ${Y(0)}V${Y(h)}`;
        raster += `M${X(a)} ${Y(h / 2)}H${X(b)}`;
      }
      body += pfad('t', raster);
    }
    return body;
  }

  // Ansicht des Doppelbocks. beschriftung: 'keine' | 'titel' (55 m) | 'schacht' (55 m und der Schacht darunter)
  function zvBock({ beschriftung = 'keine', akzent = false, reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = zeigen === 'schacht' ? 6.6 : 7.4;
    const x0 = zeigen === 'keine' ? 450 : 420;
    const G = 24 + 55 * s;
    let body = gerust(x0, G, s, { akzent });
    let unten = G + 20;
    if (zeigen === 'schacht') {
      const tief = 190, w = 3.75 * s;
      body += pfad('l', `M${r(x0 - w)} ${G}V${G + tief}M${r(x0 + w)} ${G}V${G + tief}`);
      body += pfad('t', `M${r(x0 - w - 14)} ${G + 92}l${r(2 * w + 28)} -16M${r(x0 - w - 14)} ${G + 108}l${r(2 * w + 28)} -16`);
      body += pfad('l', `M${r(x0 - 36 * s)} ${G}H${r(x0 - w)}M${r(x0 + w)} ${G}H${r(x0 + 36 * s)}`);
      body += text(x0 + w + 30, G + 150, 'rund 1000 m tief', 'akz', 'text-anchor="start"');
      unten = G + tief + 20;
    } else {
      body += boden(r(x0 - 36 * s), r(x0 + 36 * s), G);
    }
    if (zeigen !== 'keine') body += massV(r(x0 + 37 * s), G - 55 * s, G, '55 m', 1, 40);
    return svg(900, r(unten), body);
  }

  // Vier Anlagen mit elf Schächten → ein Zentralschacht
  function zvVierZuEins({ reel = false } = {}) {
    const G = 380;
    let body = '';
    const klein = [[100, 170], [250, 170], [100, 340], [250, 340]];
    for (const [x, g] of klein) {
      body += pfad('l', `M${x - 40} ${g}L${x - 12} ${g - 110}H${x + 12}L${x + 40} ${g}` + kreis(x, g - 126, 16));
      body += pfad('l', `M${x - 60} ${g}H${x + 60}`);
    }
    body += pfad('a', `M350 260H470M450 246L470 260L450 274`);
    body += `<g transform="translate(0 0)">${gerust(680, G, 5.6, { akzent: true, hallen: false })}</g>`;
    body += pfad('l', `M560 ${G}H800`);
    let unten = G + 20;
    if (!reel) {
      body += text(175, G + 54, '11 Schächte', '', 'text-anchor="middle"');
      body += text(680, G + 54, 'Schacht XII', 'gross akz', 'text-anchor="middle"');
      unten = G + 76;
    }
    const oben = 26;
    return svg(900, unten - oben, `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  // Fassade einer Halle: Stahlfachwerk mit Ziegelfeldern und Fensterbändern
  function zvFassade({ reel = false } = {}) {
    const x1 = 60, x2 = 840, y1 = 70, y2 = 420;
    let body = `<path class="lf" d="M${x1} ${y2}V${y1}H${x2}V${y2}Z"/>`;
    let ziegel = '', fenster = '', raster = '';
    const sp = 6, zeilen = [70, 190, 300, 420];
    for (let i = 0; i < sp; i++) {
      const a = x1 + (i * (x2 - x1)) / sp, b = x1 + ((i + 1) * (x2 - x1)) / sp;
      for (let z = 0; z < 3; z++) {
        const ya = zeilen[z], yb = zeilen[z + 1];
        if (z === 1) fenster += `M${r(a + 18)} ${ya + 22}H${r(b - 18)}V${yb - 22}H${r(a + 18)}Z`;
        else ziegel += `<path class="hs" d="M${r(a + 4)} ${ya + 4}H${r(b - 4)}V${yb - 4}H${r(a + 4)}Z"/>`;
      }
      if (i > 0) raster += `M${r(a)} ${y1}V${y2}`;
    }
    for (const y of zeilen.slice(1, 3)) raster += `M${x1} ${y}H${x2}`;
    body += ziegel + pfad('t', fenster) + `<g class="akzent">${pfad('l', raster)}</g>`;
    body += pfad('l', `M20 ${y2}H880`);
    let unten = y2 + 20;
    if (!reel) {
      body += text(450, y2 + 66, 'Stahlfachwerk', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M450 ${y2 + 26}V${y2 - 4}`);
      body += text(140, 48, 'Ziegel', '', 'text-anchor="middle"');
      body += pfad('t', `M140 56V${zeilen[0] + 30}`);
      unten = y2 + 96;
    }
    const oben = 10;
    return svg(900, unten - oben, `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  // Kohlenwäsche mit der Rolltreppe auf die 24-Meter-Ebene
  function zvWaesche({ reel = false } = {}) {
    const s = 6, G = 300, xw = 430;
    let body = '';
    // Baukörper mit Raster
    body += `<path class="lf" d="M${xw} ${G}V${G - 42 * s}H870V${G}Z"/>`;
    let raster = '';
    for (let x = xw + 55; x < 870; x += 55) raster += `M${x} ${G}V${G - 42 * s}`;
    for (const h of [12, 24, 36]) raster += `M${xw} ${r(G - h * s)}H870`;
    body += pfad('t', raster);
    // Rolltreppe als Bandbrücke
    const xa = r(xw - 52.8 * s), y24 = r(G - 24 * s);
    const treppe = `M${xa} ${G}L${xw} ${y24}M${xa} ${G - 18}L${xw} ${y24 - 18}M${xa} ${G}V${G - 18}`;
    body += `<g class="akzent">${pfad('l', treppe)}</g>`;
    body += pfad('t', `M${r(xa + 120)} ${G}V${r(G - 18 - (120 / (xw - xa)) * 24 * s + 4)}M${r(xa + 250)} ${G}V${r(G - 18 - (250 / (xw - xa)) * 24 * s + 4)}`);
    body += boden(30, 880, G);
    let unten = G + 20;
    if (!reel) {
      body += massV(60, y24, G, '24 m', 1, 40);
      body += text(120, 130, 'Rolltreppe', 'akz', 'text-anchor="start"');
      body += text(650, r(G - 42 * s) - 24, 'Kohlenwäsche', '', 'text-anchor="middle"');
    }
    const oben = r(G - 42 * s) - 70;
    return svg(900, r(unten - oben), `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  Object.assign(Zeichnung, { zvBock, zvVierZuEins, zvFassade, zvWaesche });
})();
