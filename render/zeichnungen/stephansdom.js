// Zeichnungen: Stephansdom, Wien. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: 109 m lang; Südturm 136,4 m (Wikipedia, stephanskirche.at); Heidentürme etwa 65 m; Dach 37,5 m hoch über
// dem Langhaus und 25,3 m über dem Chor; Dachstuhl seit 1950 aus Stahl (rund 600 t), darunter Betondecken über den
// Gewölben; Pummerin 314 cm Durchmesser, 294 cm hoch, 20.130 kg.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Wandhöhe, Lage und Form des Südturms, Chor, Westfassade, Gewölbe,
// Fachwerk des Dachstuhls, Glockenprofil.
(function () {
  const { r, svg, pfad, text, bogen, boden, massV, massH } = Z;

  // Ansicht von Süden, Westfassade links. stand: 'heute' | '1945' (Dach abgebrannt, gestrichelt)
  // akzent: '' | 'dach' | 'turm'; beschriftung: 'keine' | 'titel'
  function sdAnsicht({ stand = 'heute', akzent = '', beschriftung = 'keine', hoehe = 450, reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = (hoehe - 40) / 136.4;
    const links = zeigen === 'titel' ? 60 : 0;
    const x0 = 450 - (109 / 2) * s + links / 2;
    const G = hoehe - 20;
    const X = m => r(x0 + m * s), Y = h => r(G - h * s);
    const poly = pts => 'M' + pts.map(([m, h]) => `${X(m)} ${Y(h)}`).join('L') + 'Z';
    const W = 26;
    let fest = '', dach = '', turm = '';
    // Langhaus und Chor
    fest += `<path class="lf" d="${poly([[8, 0], [8, W], [104, W], [109, W - 4], [109, 0]])}"/>`;
    let fenster = '';
    for (const m of [14, 22, 30, 38, 46, 68, 76, 84, 92, 100]) fenster += bogen(X(m), Y(4), 4 * s, 16 * s);
    fest += pfad('t', fenster);
    // Westfassade mit Heidenturm
    fest += `<path class="lf" d="${poly([[0, 0], [0, 52], [2, 56], [4, 65], [6, 56], [8, 52], [8, 0]])}"/>`;
    fest += `<path class="lf" d="${poly([[8, 0], [8, 40], [12, 46], [16, 40], [16, 0]])}"/>`;
    fest += pfad('t', bogen(X(9.5), Y(0), 5 * s, 12 * s));
    // Dach über Langhaus und Chor
    dach += `<path class="hf" d="${poly([[16, W], [16, W + 37.5], [72, W + 37.5], [76, W], ])}"/>`;
    dach += `<path class="hf" d="${poly([[76, W], [78, W + 25.3], [100, W + 25.3], [108, W]])}"/>`;
    let zick = '';
    for (const h of [W + 12, W + 24]) {
      let d = `M${X(18)} ${Y(h)}`;
      for (let m = 18; m < 70; m += 6) d += `L${X(m + 3)} ${Y(h + 4)}L${X(m + 6)} ${Y(h)}`;
      zick += d;
    }
    // Südturm
    turm += `<path class="lf" d="${poly([[50, 0], [50, 64], [52, 64], [54, 100], [55.6, 124], [56.5, 136.4], [57.4, 124], [59, 100], [61, 64], [63, 64], [63, 0]])}"/>`;
    turm += pfad('t', bogen(X(53.5), Y(30), 6 * s, 22 * s) + bogen(X(53.5), Y(66), 6 * s, 26 * s) + `M${X(52)} ${Y(64)}H${X(61)}`);
    const dachTeil = dach + pfad('t', zick);
    let body = fest;
    if (stand === '1945') body += `<g class="geplant">${pfad('l', poly([[16, W], [16, W + 37.5], [72, W + 37.5], [76, W]]) + poly([[76, W], [78, W + 25.3], [100, W + 25.3], [108, W]]))}</g>`;
    else body += akzent === 'dach' ? `<g class="akzent">${dachTeil}</g>` : dachTeil;
    body += akzent === 'turm' ? `<g class="akzent">${turm}</g>` : turm;
    body += boden(X(-8), X(117), G);
    if (zeigen === 'titel') body += massV(X(-6), Y(136.4), G, '136 m', -1, 40);
    return svg(900, hoehe, body);
  }

  // Querschnitt durch das Langhaus: Gewölbe, Betondecke, Dachstuhl aus Stahl
  function sdDach({ reel = false } = {}) {
    const s = 9, xm = 450, b = 36, top = 30;
    const Y0 = top + 37.5 * s;          // Traufe
    const X = m => r(xm + m * s);
    let body = '';
    // Mauern (oberer Teil) und drei Gewölbe
    body += `<path class="lf" d="M${X(-b / 2)} ${r(Y0 + 14 * s)}V${Y0}H${X(-b / 2 + 2)}V${r(Y0 + 14 * s)}Z"/>`;
    body += `<path class="lf" d="M${X(b / 2 - 2)} ${r(Y0 + 14 * s)}V${Y0}H${X(b / 2)}V${r(Y0 + 14 * s)}Z"/>`;
    const fuss = r(Y0 + 12 * s);
    body += pfad('l', bogen(X(-16), fuss, 10 * s, 10 * s) + bogen(X(-6), fuss, 12 * s, 11 * s) + bogen(X(6), fuss, 10 * s, 10 * s));
    // Betondecke über den Gewölben
    body += `<path class="hf" d="M${X(-16)} ${r(Y0 + 0.4 * s)}H${X(16)}V${r(Y0 + 1.4 * s)}H${X(-16)}Z"/>`;
    // Dachstuhl aus Stahl: Fachwerk im Dreieck
    let fw = `M${X(-b / 2)} ${Y0}L${xm} ${top}L${X(b / 2)} ${Y0}M${X(-b / 2)} ${Y0}H${X(b / 2)}`;
    const ebenen = [0.35, 0.65];
    for (const e of ebenen) {
      const y = r(Y0 - e * 37.5 * s), w = (1 - e) * b / 2;
      fw += `M${X(-w)} ${y}H${X(w)}`;
    }
    fw += `M${X(-b / 2)} ${Y0}L${X(-(1 - 0.35) * b / 2 + 3)} ${r(Y0 - 0.35 * 37.5 * s)}M${X(b / 2)} ${Y0}L${X((1 - 0.35) * b / 2 - 3)} ${r(Y0 - 0.35 * 37.5 * s)}`;
    fw += `M${X(-(1 - 0.35) * b / 2)} ${r(Y0 - 0.35 * 37.5 * s)}L${X(0)} ${r(Y0 - 0.65 * 37.5 * s)}L${X((1 - 0.35) * b / 2)} ${r(Y0 - 0.35 * 37.5 * s)}`;
    fw += `M${xm} ${top}V${Y0}`;
    body += `<g class="akzent">${pfad('l', fw)}</g>`;
    let unten = r(Y0 + 14 * s);
    if (!reel) {
      body += massV(X(b / 2 + 4), top, Y0, '37,5 m', 1, 40);
      body += text(X(-b / 2) - 20, r(Y0 - 160), 'Stahl', 'gross akz', 'text-anchor="end"');
      body += text(X(-b / 2) - 20, r(Y0 + 10), 'Betondecke', '', 'text-anchor="end"');
      body += pfad('t', `M${X(-b / 2) - 14} ${r(Y0 + 1)}H${X(-15)}`);
    }
    return svg(900, r(unten + 10), body);
  }

  // Die Pummerin im Profil
  function sdGlocke({ reel = false } = {}) {
    const s = 120, xm = 400, top = 40;
    const D = 3.14, H = 2.94;
    const X = m => r(xm + m * s), Y = h => r(top + (H - h) * s);
    const k = [[0.62, H - 0.25], [0.66, 2.2], [0.82, 1.1], [1.1, 0.45], [D / 2, 0.08]];
    let d = `M${X(-0.36)} ${Y(H)}H${X(0.36)}Q${X(0.62)} ${Y(H)} ${X(0.62)} ${Y(H - 0.25)}`;
    d += `C${X(0.7)} ${Y(1.8)} ${X(0.78)} ${Y(1.0)} ${X(1.1)} ${Y(0.45)}Q${X(D / 2)} ${Y(0.25)} ${X(D / 2)} ${Y(0)}`;
    d += `H${X(-D / 2)}Q${X(-D / 2)} ${Y(0.25)} ${X(-1.1)} ${Y(0.45)}C${X(-0.78)} ${Y(1.0)} ${X(-0.7)} ${Y(1.8)} ${X(-0.62)} ${Y(H - 0.25)}`;
    d += `Q${X(-0.62)} ${Y(H)} ${X(-0.36)} ${Y(H)}Z`;
    let body = `<g class="akzent"><path class="lf" d="${d}"/></g>`;
    body += pfad('t', `M${X(-1.3)} ${Y(0.35)}H${X(1.3)}M${X(-0.68)} ${Y(2.1)}H${X(0.68)}`);
    // Krone und Klöppel
    body += pfad('l', `M${X(-0.2)} ${Y(H)}V${Y(H + 0.18)}H${X(0.2)}V${Y(H)}`);
    body += pfad('t', `M${xm} ${Y(H)}V${Y(0.4)}`) + pfad('l', `M${xm - 14} ${Y(0.42)}a14 14 0 1 0 28 0a14 14 0 1 0 -28 0`);
    let unten = Y(0) + 20;
    if (!reel) {
      body += massH(X(-D / 2), X(D / 2), Y(0) + 34, '3,14 m', 40);
      body += text(X(D / 2) + 40, Y(1.6), '20 t', 'riesig akz', 'text-anchor="start"');
      unten = Y(0) + 90;
    }
    return svg(900, r(unten - 10), `<g transform="translate(0 -10)">${body}</g>`);
  }

  Object.assign(Zeichnung, { sdAnsicht, sdDach, sdGlocke });
})();
