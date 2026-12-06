// Zeichnungen: Öresundverbindung und Öresundbrücke. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt (Wikipedia): Tunnel 3510 m, Peberholm 4055 m, westliche Rampe 3014 m, Hochbrücke 1092 m mit 490 m
// Spannweite, östliche Rampe 3739 m; lichte Höhe 57 m; Überbau doppelstöckig, 11 m hoch, 30 m breit, oben die
// vierspurige Autobahn, im Fachwerkträger zwei Gleise; Schwimmkran hebt bis 8700 t.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Pylonhöhe, Zahl und Lage der Seile, Seitenfelder, Höhenverlauf der
// Rampen (im Überblick stark überhöht), Form von Insel, Tunnel und Kran.
(function () {
  const { r, svg, pfad, text, massH, massV } = Z;

  // Ansicht der Hochbrücke: zwei Pylone, Seile in Harfenform, Fahrbahn über dem Wasser
  function obHochbruecke({ beschriftung = 'keine', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = 0.76, L = 1092, x0 = 450 - (L / 2) * s;
    const W = 30 + 205 * s;           // Wasserlinie
    const X = m => r(x0 + m * s), Y = h => r(W - h * s);
    const p1 = (L - 490) / 2, p2 = p1 + 490;
    let body = '';
    // Wasser
    let wellen = '';
    for (let m = 40; m < L; m += 90) wellen += `M${X(m)} ${W + 14}q8 -6 16 0q8 6 16 0`;
    body += pfad('l', `M${X(-20)} ${W}H${X(L + 20)}`) + pfad('t', wellen);
    // Pfeiler der Seitenfelder
    let pfeiler = '';
    for (const m of [0, 140, L - 140, L]) pfeiler += `M${X(m)} ${W}V${Y(57)}`;
    body += pfad('l', pfeiler);
    // Seile in Harfenform
    let seile = '';
    for (const p of [p1, p2]) {
      for (let i = 1; i <= 8; i++) {
        const hP = 75 + i * 15, d = i * 30;
        seile += `M${X(p)} ${Y(hP)}L${X(p - d)} ${Y(68)}M${X(p)} ${Y(hP)}L${X(p + d)} ${Y(68)}`;
      }
    }
    body += pfad('t', seile);
    // Fahrbahn, doppelstöckig
    body += `<g class="akzent"><path class="lf" d="M${X(-20)} ${Y(68)}H${X(L + 20)}V${Y(57)}H${X(-20)}Z"/></g>`;
    // Pylone
    for (const p of [p1, p2]) body += `<path class="lf" d="M${X(p) - 6} ${W}L${X(p) - 3} ${Y(204)}H${X(p) + 3}L${X(p) + 6} ${W}Z"/>`;
    let unten = W + 30;
    if (zeigen === 'titel') {
      body += massH(X(p1), X(p2), W + 50, '490 m', 40);
      unten = W + 106;
    }
    return svg(900, r(unten), body);
  }

  // Überblick der ganzen Verbindung: Tunnel, Insel, Brücke (Höhen stark überhöht)
  function obUebersicht({ reel = false } = {}) {
    const k = 840 / 15400, x0 = 30, W = 250;
    const X = m => r(x0 + m * k);
    const t1 = 0, t2 = 3510, i2 = t2 + 4055, r1 = i2 + 3014, h2 = r1 + 1092, r2 = h2 + 3739;
    let body = '';
    // Küsten
    body += `<path class="hf" d="M${x0 - 10} ${W}V${W - 14}H${X(t1) + 8}L${X(t1) + 14} ${W}Z"/>`;
    body += `<path class="hf" d="M${X(r2) - 6} ${W}L${X(r2)} ${W - 14}H${X(r2) + 16}V${W}Z"/>`;
    // Wasser
    let wellen = '';
    for (let x = X(t1) + 30; x < X(r2) - 20; x += 80) wellen += `M${r(x)} ${W + 16}q8 -6 16 0q8 6 16 0`;
    body += pfad('l', `M${x0 - 10} ${W}H${X(r2) + 16}`) + pfad('t', wellen);
    // Tunnel im Meeresboden
    body += `<path class="lf" d="M${X(t1) + 10} ${W + 30}H${X(t2) - 6}V${W + 52}H${X(t1) + 10}Z"/>`;
    body += pfad('t', `M${X(t1) + 12} ${W + 41}H${X(t2) - 8}M${X(t1) + 14} ${W - 14}L${X(t1) + 10} ${W + 30}M${X(t2) - 6} ${W + 30}L${X(t2)} ${W - 6}`);
    // Insel Peberholm
    body += `<path class="hf" d="M${X(t2) - 10} ${W}Q${X(t2) + 20} ${W - 14} ${X(t2) + 60} ${W - 14}H${X(i2) - 40}Q${X(i2) - 10} ${W - 14} ${X(i2) + 10} ${W}Z"/>`;
    // Brücke: Rampen und Hochbrücke
    const yR = W - 18, yH = W - 52;
    let br = `M${X(i2)} ${W - 14}L${X(r1)} ${yH}H${X(h2)}L${X(r2)} ${W - 14}`;
    let pf = '';
    for (let m = i2 + 400; m < r2 - 200; m += 450) if (m < r1 || m > h2) pf += `M${X(m)} ${W}V${m < r1 ? r(W - 14 - (m - i2) / (r1 - i2) * (W - 14 - yH)) : r(W - 14 - (r2 - m) / (r2 - h2) * (W - 14 - yH))}`;
    const pyl = `M${X(r1 + 300)} ${W}V${yH - 70}M${X(r1 + 790)} ${W}V${yH - 70}`;
    body += `<g class="akzent">${pfad('l', br + pyl)}</g>` + pfad('t', pf + `M${X(r1 + 300)} ${yH - 60}L${X(r1 + 60)} ${yH}M${X(r1 + 300)} ${yH - 60}L${X(r1 + 545)} ${yH}M${X(r1 + 790)} ${yH - 60}L${X(r1 + 545)} ${yH}M${X(r1 + 790)} ${yH - 60}L${X(h2)} ${yH}`);
    if (!reel) {
      body += text(x0, W - 110, 'Kopenhagen', '', 'text-anchor="start"');
      body += text(X(r2) + 16, W - 50, 'Malmö', '', 'text-anchor="end"');
      body += text(r((X(t2) + X(i2)) / 2), W - 50, 'Peberholm', '', 'text-anchor="middle"');
      body += text(r((X(t1) + X(t2)) / 2), W + 100, 'Tunnel', '', 'text-anchor="middle"');
      body += text(X(r1 + 545), yH - 110, 'Brücke', 'gross akz', 'text-anchor="middle"');
    }
    const oben = W - 160;
    return svg(900, r(W + 120 - oben), `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  // Querschnitt des Überbaus: oben die Autobahn, im Fachwerkträger zwei Gleise
  function obQuerschnitt({ reel = false } = {}) {
    const s = 20, xm = 450, top = 60;
    const X = m => r(xm + m * s), Y = h => r(top + (11 - h) * s);
    let body = '';
    // Fahrbahnplatte
    body += `<path class="hf" d="M${X(-15)} ${Y(11)}H${X(15)}V${Y(10)}H${X(-15)}Z"/>`;
    // Fachwerk: schräge Seitenwände und Untergurt
    body += pfad('l', `M${X(-10)} ${Y(10)}L${X(-7.5)} ${Y(0)}H${X(7.5)}L${X(10)} ${Y(10)}`);
    body += pfad('t', `M${X(-9)} ${Y(6)}H${X(-8.5)}M${X(9)} ${Y(6)}H${X(8.5)}`);
    // zwei Züge im Träger
    for (const c of [-3.2, 3.2]) body += `<g class="akzent"><path class="lf" d="M${X(c - 1.6)} ${Y(0.5)}V${Y(4.4)}Q${X(c - 1.6)} ${Y(4.9)} ${X(c - 1.1)} ${Y(4.9)}H${X(c + 1.1)}Q${X(c + 1.6)} ${Y(4.9)} ${X(c + 1.6)} ${Y(4.4)}V${Y(0.5)}Z"/></g>`;
    body += pfad('t', `M${X(-6)} ${Y(0.5)}H${X(6)}`);
    // Autos oben
    let autos = '';
    for (const c of [-11, -5, 3.5, 9.5]) autos += `<path class="lf" d="M${X(c)} ${Y(11)}V${Y(12.2)}L${X(c + 0.6)} ${Y(12.9)}H${X(c + 2.4)}L${X(c + 3)} ${Y(12.2)}V${Y(11)}Z"/>`;
    body += autos;
    let unten = Y(0) + 20;
    if (!reel) {
      body += massV(X(16.5), Y(10.9), Y(0), '11 m', 1, 40);
      body += massH(X(-15), X(15), Y(0) + 40, '30 m', 40);
      body += text(X(-13), Y(14.5), 'Autobahn', '', 'text-anchor="start"');
      body += text(X(-15), Y(3), 'Bahn', 'gross akz', 'text-anchor="start"');
      unten = Y(0) + 96;
    }
    const oben = Y(16);
    return svg(900, r(unten - oben), `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  // Schwimmkran setzt ein Fertigteil auf einen Pfeiler
  function obKran({ reel = false } = {}) {
    const W = 400;
    let body = '';
    let wellen = '';
    for (let x = 60; x < 860; x += 90) wellen += `M${x} ${W + 16}q8 -6 16 0q8 6 16 0`;
    body += pfad('l', `M30 ${W}H870`) + pfad('t', wellen);
    // Pfeiler im Wasser
    body += `<path class="lf" d="M590 ${W + 40}V${W - 120}H650V${W + 40}Z"/>`;
    body += `<path class="lf" d="M780 ${W + 40}V${W - 120}H840V${W + 40}Z"/>`;
    // Ponton und Kran
    body += `<path class="lf" d="M60 ${W - 30}H380V${W + 10}H60Z"/>`;
    body += pfad('l', `M120 ${W - 30}L330 ${W - 300}M200 ${W - 30}L330 ${W - 300}M330 ${W - 300}L560 ${W - 330}`);
    body += pfad('t', `M140 ${W - 30}L330 ${W - 300}M120 ${W - 30}V${W - 120}L330 ${W - 300}`);
    // Seile und Fertigteil (Brückenträger)
    body += pfad('t', `M560 ${W - 330}L520 ${W - 200}M560 ${W - 330}L800 ${W - 200}`);
    body += `<g class="akzent"><path class="lf" d="M500 ${W - 200}H820V${W - 160}H500Z"/></g>`;
    body += pfad('t', `M540 ${W - 200}L580 ${W - 160}M620 ${W - 200}L660 ${W - 160}M700 ${W - 200}L740 ${W - 160}`);
    if (!reel) {
      body += text(220, W + 70, 'Schwimmkran', '', 'text-anchor="middle"');
      body += text(480, W - 136, 'Fertigteil', 'akz', 'text-anchor="end"');
      body += pfad('t', `M486 ${W - 146}L500 ${W - 166}`);
    }
    const oben = W - 360;
    return svg(900, W + 90 - oben, `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  Object.assign(Zeichnung, { obHochbruecke, obUebersicht, obQuerschnitt, obKran });
})();
