// Zeichnungen: Petersdom. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt (Wikipedia, SRF): Fassade 115 m breit, fast 46 m hoch; Gesamthöhe bis zur Kreuzspitze 133,30 m; Laterne 16,6 m hoch;
// Kuppel 42,34 m Durchmesser, auf einem Tambour mit Säulenpaaren.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Höhe und Breite des Tambours, Form der Kuppel, Säulen, Giebel, Portale.
// Der Kasten für das Ablassgeld ist ein Sinnbild, keine Ansicht eines bestimmten Stücks.
(function () {
  const { r, svg, pfad, text, kreis, massV } = Z;

  // Ansicht von Osten (vom Petersplatz). akzent: 'keine' | 'kuppel' | 'fassade'; beschriftung: 'keine' | 'hoehe' | 'kuppel' | 'fassade'
  function pdAnsicht({ akzent = 'keine', beschriftung = 'keine', reel = false, s = 4.2 } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const G = 20 + 133.3 * s, X = m => r(450 + m * s), Y = h => r(G - h * s);
    const lf = d => `<path class="lf" d="${d}"/>`;
    // Tambour und Kuppel (hinter der Fassade)
    let ku = lf(`M${X(-29)} ${Y(46)}V${Y(73)}H${X(29)}V${Y(46)}Z`);
    let saeulen = '';
    for (const m of [-24, -16, -8, 8, 16, 24]) saeulen += `M${X(m - 1)} ${Y(48)}V${Y(70)}M${X(m + 1)} ${Y(48)}V${Y(70)}`;
    ku += pfad('t', saeulen + `M${X(-29)} ${Y(70.5)}H${X(29)}`);
    ku += lf(`M${X(-27)} ${Y(73)}C${X(-27)} ${Y(96)} ${X(-18)} ${Y(112)} ${X(-7)} ${Y(116.7)}H${X(7)}C${X(18)} ${Y(112)} ${X(27)} ${Y(96)} ${X(27)} ${Y(73)}Z`);
    ku += pfad('t', `M${X(-13)} ${Y(73)}C${X(-13)} ${Y(96)} ${X(-9)} ${Y(110)} ${X(-3.5)} ${Y(116.7)}M${X(13)} ${Y(73)}C${X(13)} ${Y(96)} ${X(9)} ${Y(110)} ${X(3.5)} ${Y(116.7)}`);
    // Laterne mit Kreuz
    ku += lf(`M${X(-6)} ${Y(116.7)}V${Y(126)}H${X(6)}V${Y(116.7)}Z`);
    ku += pfad('l', `M${X(-6.5)} ${Y(126)}L${X(0)} ${Y(130.5)}L${X(6.5)} ${Y(126)}M${X(0)} ${Y(130.5)}V${Y(133.3)}M${X(-1.4)} ${Y(132.2)}H${X(1.4)}`);
    let body = akzent === 'kuppel' ? `<g class="akzent">${ku}</g>` : ku;
    // Fassade
    let fa = lf(`M${X(-57.5)} ${Y(0)}V${Y(46)}H${X(57.5)}V${Y(0)}Z`);
    let li = `M${X(-57.5)} ${Y(38)}H${X(57.5)}`;
    for (const m of [-50, -40, -30, -20, -12, -4, 4, 12, 20, 30, 40, 50]) li += `M${X(m)} ${Y(0)}V${Y(38)}`;
    li += `M${X(-12)} ${Y(38)}L${X(0)} ${Y(44)}L${X(12)} ${Y(38)}`;
    fa += pfad('t', li);
    let tuer = '';
    for (const m of [-25, -8, 8, 25]) tuer += `M${X(m - 3)} ${Y(0)}V${Y(9)}A${r(3 * s)} ${r(3 * s)} 0 0 1 ${X(m + 3)} ${Y(9)}V${Y(0)}`;
    tuer += `M${X(-3.5)} ${Y(0)}V${Y(11)}A${r(3.5 * s)} ${r(3.5 * s)} 0 0 1 ${X(3.5)} ${Y(11)}V${Y(0)}`;
    fa += pfad('t', tuer);
    body += akzent === 'fassade' ? `<g class="akzent">${fa}</g>` : fa;
    // Boden
    body += pfad('l', `M${X(-66)} ${G}H${X(66)}`);
    if (zeigen === 'hoehe') body += massV(X(66), Y(0), Y(133.3), '133,3 m', 1, 40);
    if (zeigen === 'kuppel') {
      body += text(X(-34), Y(104), 'Kuppel', 'gross akz', 'text-anchor="end"');
      body += text(X(34), Y(60), 'Tambour', '', 'text-anchor="start"');
    }
    if (zeigen === 'fassade') body += massV(X(-66), Y(0), Y(46), 'fast 46 m', -1, 40);
    return svg(900, r(G + 20), body);
  }

  // Kasten für das Ablassgeld, eine Münze fällt hinein
  function pdKasten({ reel = false } = {}) {
    let body = '';
    body += `<path class="lf" d="M300 210H600V410H300Z"/>`;
    body += `<path class="lf" d="M285 210L305 160H595L615 210Z"/>`;
    body += pfad('t', 'M345 210V410M555 210V410M300 260H600');
    body += `<path class="lf" d="M432 290H468V336H432Z"/>` + pfad('t', 'M450 304V320');
    body += `<g class="akzent">${pfad('l', 'M415 186H485')}<path class="lf" d="${kreis(450, 108, 26)}"/><path class="lf" d="${kreis(492, 40, 22)}"/></g>`;
    body += pfad('l', 'M240 410H660');
    if (!reel) {
      body += text(60, 70, 'Ablass', 'gross akz', 'text-anchor="start"');
      body += pfad('t', 'M210 64L418 100');
    }
    return svg(900, 440, `<g transform="translate(0 0)">${body}</g>`);
  }

  Object.assign(Zeichnung, { pdAnsicht, pdKasten });
})();
