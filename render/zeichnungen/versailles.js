// Zeichnungen: Schloss Versailles. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt (Wikipedia): Gartenfassade 570 m breit; Spiegelgalerie fast 75 m lang; Jagdschloss Ludwigs XIII. (1631–1634)
// als Kern um den Marmorhof; Süd- und Nordflügel ab 1678 und 1685.
// Ohne Maßzahl und nur nach Fotos und Plänen vereinfacht: Tiefe und Breite aller Baukörper, Lage der Höfe,
// Zahl der Fenster, Höhen der Geschosse, Gartenachse.
(function () {
  const { r, svg, pfad, text, massH } = Z;

  // Grundriss: Garten unten, Stadtseite oben. akzent: 'keine' | 'kern' | 'fluegel'; beschriftung: 'keine' | 'titel' | 'kern' | 'fluegel'
  function vsGrundriss({ akzent = 'keine', beschriftung = 'keine', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = 820 / 570, x0 = 40, G = 290;            // G: Gartenlinie der Flügel
    const X = u => r(x0 + u * s), Y = v => r(G - v * s);
    const rect = (u1, u2, v1, v2) => `M${X(u1)} ${Y(v1)}H${X(u2)}V${Y(v2)}H${X(u1)}Z`;
    let body = '';
    // Flügel
    const fluegel = `<path class="lf" d="${rect(0, 205, 0, 42)}"/><path class="lf" d="${rect(365, 570, 0, 42)}"/>`;
    let fl = fluegel + pfad('t', `M${X(30)} ${Y(42)}V${Y(0)}M${X(110)} ${Y(42)}V${Y(0)}M${X(460)} ${Y(42)}V${Y(0)}M${X(540)} ${Y(42)}V${Y(0)}`);
    // Mittelbau mit Höfen zur Stadt
    let mitte = `<path class="lf" d="M${X(205)} ${Y(-22)}H${X(365)}V${Y(70)}H${X(355)}V${Y(150)}H${X(330)}V${Y(70)}H${X(240)}V${Y(150)}H${X(215)}V${Y(70)}H${X(205)}Z"/>`;
    mitte += `<path class="lf" d="M${X(195)} ${Y(150)}H${X(240)}V${Y(200)}H${X(195)}Z"/><path class="lf" d="M${X(330)} ${Y(150)}H${X(375)}V${Y(200)}H${X(330)}Z"/>`;
    // Kern: Jagdschloss Ludwigs XIII. als U um den Marmorhof
    const kern = `<path class="lf" d="M${X(260)} ${Y(30)}H${X(310)}V${Y(118)}H${X(295)}V${Y(50)}H${X(275)}V${Y(118)}H${X(260)}Z"/>`;
    body += akzent === 'fluegel' ? `<g class="akzent">${fl}</g>` : fl;
    body += mitte;
    body += akzent === 'kern' ? `<g class="akzent">${kern}</g>` : kern;
    // Gartenachse und Becken
    if (zeigen !== 'titel') body += pfad('d', `M${X(285)} ${Y(-30)}V${Y(-80)}`) + pfad('t', `M${X(230)} ${Y(-40)}H${X(270)}V${Y(-62)}H${X(230)}ZM${X(300)} ${Y(-40)}H${X(340)}V${Y(-62)}H${X(300)}Z`);
    let oben = Y(200) - 30, unten = Y(-80) + 20;
    if (zeigen === 'titel') {
      body += massH(X(0), X(570), Y(-22) + 30, '570 m', 40);
      unten = Y(-22) + 90;
    }
    if (zeigen === 'kern') {
      body += text(X(400), Y(150), 'Jagdschloss', 'gross akz', 'text-anchor="start"');
      body += pfad('t', `M${X(396)} ${Y(152)}L${X(316)} ${Y(110)}`);
      body += text(X(20), Y(-55), 'Garten', '', 'text-anchor="start"');
      oben = Y(200) - 30;
    }
    if (zeigen === 'fluegel') {
      body += text(X(102), Y(42) - 34, 'Nordflügel', 'gross akz', 'text-anchor="middle"');
      body += text(X(468), Y(42) - 34, 'Südflügel', 'gross akz', 'text-anchor="middle"');
      body += text(X(285), Y(200) - 24, 'Stadt', '', 'text-anchor="middle"');
      oben = Y(200) - 70;
    }
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Gartenfassade des Mittelbaus: im ersten Stock die Fenster der Spiegelgalerie
  function vsGalerie({ reel = false } = {}) {
    const s = 7.2, L = 110, x0 = 450 - (L / 2) * s, G = 250;
    const X = m => r(x0 + m * s), Y = h => r(G - h * s);
    const g1 = (L - 75) / 2, g2 = g1 + 75;     // Galerie mittig, fast 75 m
    let body = '';
    // Baukörper: Sockel, erster Stock, Attika
    body += `<path class="lf" d="M${X(0)} ${G}V${Y(26)}H${X(L)}V${G}Z"/>`;
    body += pfad('t', `M${X(0)} ${Y(10)}H${X(L)}M${X(0)} ${Y(20)}H${X(L)}`);
    // Balustrade
    let bal = '';
    for (let m = 1; m < L; m += 2.2) bal += `M${X(m)} ${Y(26)}V${Y(27.6)}`;
    body += pfad('z', bal) + pfad('t', `M${X(0)} ${Y(27.6)}H${X(L)}`);
    // Erdgeschoss: Bogenöffnungen
    let eg = '';
    const n = 23, w = L / n;
    for (let i = 0; i < n; i++) {
      const xa = x0 + (i + 0.3) * w * s, xb = x0 + (i + 0.7) * w * s, yb = Y(1.5), yt = Y(7);
      eg += `M${r(xa)} ${yb}V${yt}A${r((xb - xa) / 2)} ${r((xb - xa) / 2)} 0 0 1 ${r(xb)} ${yt}V${yb}`;
    }
    body += pfad('t', eg);
    // Erster Stock: Fenster der Spiegelgalerie
    let og = '', rest = '';
    for (let i = 0; i < n; i++) {
      const xa = x0 + (i + 0.28) * w * s, xb = x0 + (i + 0.72) * w * s, yb = Y(11.5), yt = Y(17);
      const f = `M${r(xa)} ${yb}V${yt}A${r((xb - xa) / 2)} ${r((xb - xa) / 2)} 0 0 1 ${r(xb)} ${yt}V${yb}Z`;
      const mitte = (i + 0.5) * w;
      if (mitte > g1 && mitte < g2) og += f; else rest += f;
    }
    body += pfad('t', rest) + `<g class="akzent">${pfad('l', og)}</g>`;
    // Boden
    body += pfad('l', `M${X(-6)} ${G}H${X(L + 6)}`);
    let unten = G + 20;
    if (!reel) {
      body += massH(X(g1), X(g2), G + 40, 'fast 75 m', 40);
      body += text(X(g1), Y(27.6) - 34, 'Spiegelgalerie', 'gross akz', 'text-anchor="start"');
      unten = G + 100;
    }
    const oben = reel ? Y(27.6) - 20 : Y(27.6) - 90;
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  Object.assign(Zeichnung, { vsGrundriss, vsGalerie });
})();
