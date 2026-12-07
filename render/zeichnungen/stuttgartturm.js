// Zeichnungen: Stuttgarter Fernsehturm. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Höhe 216,6 m (bis 1965 211,96 m); Schaft 10,80 m am Fuß, 5 m oben; Turmkorb ab 136 m, 23 m hoch;
// Antenne 55,6 m (VDE, Wikipedia); Fundament 8 m tief, Kegelstumpf auf einer Platte von 27 m Durchmesser
// (VDE, ingenieur.de); geplant war ein rund 200 m hoher, abgespannter Stahlgittermast (Wikipedia, VDE).
// Ohne Maßzahl und nur nach Fotos vereinfacht: Durchmesser und Form des Korbs, Aufsatz über dem Korb,
// Form des Gittermasts und seiner Seile, Querschnitt des Fundaments.
(function () {
  const { r, svg, pfad, text, boden, massV, massH } = Z;

  function turm(X, Y, { akzent = '' } = {}) {
    // Schaft: 10,8 m unten, 5 m bei 136 m
    const schaft = `<path class="lf" d="M${X(-5.4)} ${Y(0)}L${X(-2.5)} ${Y(136)}H${X(2.5)}L${X(5.4)} ${Y(0)}Z"/>`;
    // Korb 136 bis 159 m
    const korb = `<path class="lf" d="M${X(-2.5)} ${Y(136)}L${X(-7.5)} ${Y(142)}V${Y(156)}L${X(-6.5)} ${Y(159)}H${X(6.5)}L${X(7.5)} ${Y(156)}V${Y(142)}L${X(2.5)} ${Y(136)}Z"/>` +
      pfad('t', `M${X(-7.5)} ${Y(147)}H${X(7.5)}M${X(-7.5)} ${Y(152)}H${X(7.5)}`);
    // Aufsatz und Antenne bis 216,6 m
    const oben = `<path class="lf" d="M${X(-2)} ${Y(159)}V${Y(161)}H${X(2)}V${Y(159)}Z"/>` + pfad('l', `M${X(0)} ${Y(161)}V${Y(216.6)}`) +
      pfad('t', `M${X(-0.9)} ${Y(175)}H${X(0.9)}M${X(-0.9)} ${Y(190)}H${X(0.9)}M${X(-0.9)} ${Y(205)}H${X(0.9)}`);
    return (akzent === 'schaft' ? `<g class="akzent">${schaft}</g>` : schaft) +
      (akzent === 'korb' ? `<g class="akzent">${korb}</g>` : korb) + oben;
  }

  // Ansicht. beschriftung: 'keine' | 'titel' | 'schaft' | 'korb'; akzent: '' | 'schaft' | 'korb'
  function stAnsicht({ beschriftung = 'keine', akzent = '', hoehe = 440, reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = (hoehe - 30) / 216.6, G = hoehe - 14, xm = 450;
    const X = m => r(xm + m * s), Y = h => r(G - h * s);
    let body = turm(X, Y, { akzent }) + boden(X(-40), X(40), G);
    if (zeigen === 'titel') body += massV(X(24), Y(216.6), G, '216,6 m', 1, 40);
    if (zeigen === 'schaft') {
      body += text(X(-14), Y(10) , '10,80 m', 'mass', 'text-anchor="end"');
      body += pfad('t', `M${X(-13)} ${Y(5)}L${X(-5.4)} ${Y(1)}`);
      body += text(X(-12), Y(128), '5 m', 'mass', 'text-anchor="end"');
      body += pfad('t', `M${X(-11)} ${Y(130)}L${X(-2.6)} ${Y(134)}`);
      body += text(X(14), Y(70), 'Schaft', 'gross akz', 'text-anchor="start"');
    }
    if (zeigen === 'korb') {
      body += massV(X(16), Y(159), Y(136), '23 m', 1, 40);
      body += massV(X(-16), Y(136), G, '136 m', -1, 40);
      body += text(X(-14), Y(150) + 12, 'Korb', 'gross akz', 'text-anchor="end"');
    }
    return svg(900, hoehe, body);
  }

  // Geplanter Gittermast (gestrichelt) und gebauter Turm nebeneinander
  function stVergleich({ reel = false } = {}) {
    const hoehe = 540, s = (hoehe - 30) / 216.6, G = hoehe - 14;
    const X1 = m => r(300 + m * s), X2 = m => r(600 + m * s), Y = h => r(G - h * s);
    let mast = `M${X1(-3)} ${G}L${X1(0)} ${Y(200)}L${X1(3)} ${G}`;
    for (let h = 15; h < 178; h += 22) {
      const b = 3 * (1 - h / 200), b2 = 3 * (1 - (h + 22) / 200);
      mast += `M${X1(-b)} ${Y(h)}L${X1(b2)} ${Y(h + 22)}`;
    }
    const seile = `M${X1(0)} ${Y(190)}L${X1(-70)} ${G}M${X1(0)} ${Y(190)}L${X1(70)} ${G}M${X1(0)} ${Y(110)}L${X1(-55)} ${G}M${X1(0)} ${Y(110)}L${X1(55)} ${G}`;
    let body = `<g class="geplant">${pfad('l', mast)}</g>` + pfad('d', seile);
    const X = X2;
    body += `<g class="akzent">${turm(X, Y)}</g>`;
    body += boden(X1(-80), X2(40), G);
    if (!reel) {
      body += text(X1(0), Y(200) - 24, 'Plan', '', 'text-anchor="middle"');
      body += text(X2(0), Y(216.6) - 24, 'Gebaut', 'akz', 'text-anchor="middle"');
    }
    const oben = reel ? Y(216.6) - 10 : Y(216.6) - 70;
    return svg(900, r(hoehe - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Schnitt durch das Fundament: Kegelstumpf auf einer runden Platte, 8 m tief
  function stFundament({ reel = false } = {}) {
    const s = 22, xm = 450, G = 140;
    const X = m => r(xm + m * s), Y = t => r(G + t * s);
    let body = '';
    // Schaftfuß
    body += `<path class="lf" d="M${X(-5.4)} ${Y(0)}L${X(-5)} ${G - 120}H${X(5)}L${X(5.4)} ${Y(0)}Z"/>`;
    // Kegelstumpf und Platte
    const fund = `<path class="lf" d="M${X(-5.4)} ${Y(0)}L${X(-11)} ${Y(6.5)}H${X(-13.5)}V${Y(8)}H${X(13.5)}V${Y(6.5)}H${X(11)}L${X(5.4)} ${Y(0)}Z"/>`;
    body += `<g class="akzent">${fund}</g>`;
    // Gelände und Erdreich
    body += pfad('l', `M${X(-19)} ${G}H${X(-5.4)}M${X(5.4)} ${G}H${X(19)}`);
    let erd = '';
    for (let m = -18; m < 18; m += 1.6) erd += `M${X(m)} ${r(Y(8) + 18)}l12 -12`;
    body += pfad('z', erd);
    let unten = Y(8) + 36;
    if (!reel) {
      body += massH(X(-13.5), X(13.5), Y(8) + 40, '27 m', 40);
      body += massV(X(16.5), G, Y(8), '8 m', 1, 40);
      body += text(X(-7), G - 60, 'Schaft', '', 'text-anchor="end"');
      unten = Y(8) + 100;
    }
    const oben = G - 130;
    return svg(900, r(unten - oben), `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  Object.assign(Zeichnung, { stAnsicht, stVergleich, stFundament });
})();
