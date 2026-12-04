// Zeichnungen: Semmeringbahn, Gloggnitz – Mürzzuschlag. Maße in Metern; schematisch.
// Belegt: Höhen der Bahnhöfe Gloggnitz 439 m (km 74,9), Payerbach-Reichenau 493 m, Eichberg 609 m, Klamm 699 m,
// Breitenstein 791 m, Wolfsbergkogel 883 m, Semmering 896 m (km 103,4), Scheitelpunkt 898 m, Steinhaus 838 m,
// Spital 789 m, Mürzzuschlag 681 m (km 116,7); Streckenlänge 42 km bei 21 km Luftlinie;
// Viadukt Kalte Rinne: 184 m lang, 46 m hoch, zweigeschoßig, oben zehn, unten fünf gleich große Bogen, Ziegelmauerwerk.
// Ohne Maßzahl und nur nach Karten und Fotos vereinfacht: Gelände über dem Scheiteltunnel, Lage der Straße über den Pass,
// Linienführung in der Lageskizze (nicht lagerichtig), Hangneigung, Pfeilerstärke und Bogenhöhen am Viadukt.
(function () {
  const { r, svg, pfad, text, kreis, boden } = Z;

  // ---- Längsschnitt: km -> x, Höhe -> y ----
  const X = km => 40 + (km - 74.9) * 19.6;
  let TOP = 120, K = 0.5;
  const Y = h => TOP + (1000 - h) * K;
  const BAHN = [[74.9, 439], [77.7, 458], [82, 493], [84.8, 543], [88.2, 609], [92.3, 699], [97.6, 791], [102.1, 883],
    [103.4, 896], [104.2, 898], [105.2, 878], [107.7, 838], [110.5, 789], [116.7, 681]];
  const GEL = [[74.9, 439], [77.7, 458], [82, 493], [84.8, 543], [88.2, 609], [92.3, 699], [97.6, 791], [102.1, 883],
    [103.4, 896], [103.7, 940], [104.2, 985], [104.7, 935], [105.2, 878], [107.7, 838], [110.5, 789], [116.7, 681]];
  const linie = (pkte, von = 0, bis = 999) => pkte.filter(([k]) => k >= von && k <= bis)
    .map(([k, h], i) => `${i ? 'L' : 'M'}${r(X(k))} ${r(Y(h))}`).join('');

  // beschriftung: 'titel' | 'luecke' | 'keine'
  function smProfil({ beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    TOP = zeigen === 'keine' ? 24 : 84;
    K = 0.62;
    const GRUND = Y(400);
    let body = '';
    const gel = linie(GEL);
    body += `<path class="lf" d="${gel}L${r(X(116.7))} ${r(GRUND)}L${r(X(74.9))} ${r(GRUND)}Z"/>`;
    body += pfad('l', gel);
    if (zeigen === 'luecke') {
      // vor 1854: Bahn nur bis an den Fuß des Berges, dazwischen die Straße über den Pass
      body += pfad('a', `M20 ${r(Y(439))}H${r(X(74.9))}M${r(X(116.7))} ${r(Y(681))}H880`);
      body += `<g class="geplant" transform="translate(0 -16)">${pfad('l', gel)}</g>`;
    } else {
      body += pfad('a', linie(BAHN, 74.9, 103.4) + linie(BAHN, 105.2));
      // Scheiteltunnel
      body += pfad('d', linie(BAHN, 103.4, 105.2));
    }
    body += `<path class="lf" d="${kreis(X(74.9), Y(439), 9)}"/><path class="lf" d="${kreis(X(116.7), Y(681), 9)}"/>`;
    body += boden(X(74.9), X(116.7), GRUND);
    if (zeigen === 'titel' || zeigen === 'luecke') {
      body += text(30, Y(645), 'Gloggnitz', 'gross', '');
      body += text(X(116.7) - 20, GRUND - 26, 'Mürzzuschlag', 'gross', 'text-anchor="end"');
    }
    if (zeigen === 'titel') {
      body += text(X(104.2), Y(990) - 30, '898 m', 'gross akz', 'text-anchor="middle"');
    }
    if (zeigen === 'luecke') {
      body += text(X(104.2), Y(990) - 30, 'Pass', 'gross', 'text-anchor="middle"');
    }
    return svg(900, r(GRUND + 14), body);
  }

  // ---- Lageskizze: 42 km Gleis für 21 km Luftlinie (Form der Schleifen frei vereinfacht) ----
  function smSchleifen({ reel = false } = {}) {
    const H = reel ? 400 : 470, oy = reel ? -40 : 0;
    const [ax, ay] = [90, 250 + oy], [bx, by] = [810, 250 + oy];
    let body = '';
    body += pfad('d', `M${ax} ${ay}L${bx} ${by}`);
    const bahn = `M${ax} ${ay}C140 ${ay} 160 ${140 + oy} 250 ${140 + oy}C340 ${140 + oy} 330 ${360 + oy} 400 ${360 + oy}` +
      `C470 ${360 + oy} 440 ${140 + oy} 520 ${140 + oy}C600 ${140 + oy} 580 ${360 + oy} 660 ${360 + oy}` +
      `C740 ${360 + oy} 740 ${by} ${bx} ${by}`;
    body += pfad('bgl', bahn) + pfad('a', bahn);
    body += `<path class="lf" d="${kreis(ax, ay, 10)}"/><path class="lf" d="${kreis(bx, by, 10)}"/>`;
    if (!reel) {
      body += Z.massH(ax, bx, 50, '21 km Luftlinie', 40);
      body += text(30, 345, 'Mürzzuschlag', 'gross', '');
      body += text(870, 212, 'Gloggnitz', 'gross', 'text-anchor="end"');
      body += `<rect class="platte" x="395" y="400" width="310" height="56" rx="6"/>`;
      body += text(550, 442, '42 km Gleis', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M440 400L412 370`);
    }
    return svg(900, H, body);
  }

  // ---- Viadukt über die Kalte Rinne, Ansicht ----
  // zug: true zeichnet einen Zug auf der oberen Ebene
  function smViadukt({ beschriftung = 'name', zug = false, reel = false } = {}) {
    const s = 4.4, L = 184, p = L / 10, wp = 1.7, rb = (p - 2 * wp) / 2;
    const x0 = (900 - L * s) / 2;
    const OBEN = (!reel && beschriftung === 'name') ? 100 : (zug ? 40 : 24);
    const Y = m => OBEN + (46 - m) * s;
    const xm = m => x0 + m * s;
    // Gelände: Hänge bis zum Talgrund unter dem dritten und achten Pfeiler
    const gr = m => (m <= 3 * p ? 30 * (1 - m / (3 * p)) : (m >= 8 * p ? 30 * ((m - 8 * p) / (2 * p)) : 0));
    const G = Y(-6);
    let body = '';
    // Hänge und Talgrund
    const hang = `M20 ${r(Y(40))}L${r(xm(0))} ${r(Y(30))}L${r(xm(3 * p))} ${r(Y(0))}L${r(xm(8 * p))} ${r(Y(0))}` +
      `L${r(xm(L))} ${r(Y(30))}L880 ${r(Y(40))}`;
    body += `<path class="hf" d="${hang}L880 ${r(G)}L20 ${r(G)}Z"/>`;
    // Körper der Brücke
    const tier = 22; // Oberkante der unteren Ebene
    let umriss = `M${r(xm(0))} ${r(Y(30))}V${r(Y(46))}H${r(xm(L))}V${r(Y(30))}`;
    let oeff = '';
    for (let i = 0; i < 10; i++) {
      const a = i * p + wp, b = (i + 1) * p - wp, kampf = 41 - rb;
      const ua = i >= 3 && i <= 7 ? tier : gr(a), ub = i >= 3 && i <= 7 ? tier : gr(b);
      oeff += `M${r(xm(a))} ${r(Y(ua))}V${r(Y(kampf))}A${r(rb * s)} ${r(rb * s)} 0 0 1 ${r(xm(b))} ${r(Y(kampf))}V${r(Y(ub))}`;
    }
    for (let j = 3; j < 8; j++) {
      const a = j * p + wp, b = (j + 1) * p - wp, kampf = tier - 3 - rb;
      oeff += `M${r(xm(a))} ${r(Y(0))}V${r(Y(kampf))}A${r(rb * s)} ${r(rb * s)} 0 0 1 ${r(xm(b))} ${r(Y(kampf))}V${r(Y(0))}`;
    }
    // Fläche der Brücke in Blattfarbe, damit der Hang dahinter verdeckt ist
    const flaeche = `M${r(xm(0))} ${r(Y(30))}V${r(Y(46))}H${r(xm(L))}V${r(Y(30))}L${r(xm(8 * p))} ${r(Y(0))}H${r(xm(3 * p))}Z`;
    body += `<path class="lf" d="${flaeche}"/>`;
    body += pfad('l', umriss);
    // Gesims unter der Brüstung und zwischen den Ebenen
    body += pfad('t', `M${r(xm(0))} ${r(Y(43))}H${r(xm(L))}M${r(xm(3 * p))} ${r(Y(tier))}H${r(xm(8 * p))}`);
    body += `<path class="lf" d="${oeff}"/>`;
    body += pfad('l', `M${r(xm(0))} ${r(Y(30))}L${r(xm(3 * p))} ${r(Y(0))}M${r(xm(8 * p))} ${r(Y(0))}L${r(xm(L))} ${r(Y(30))}`);
    body += boden(xm(3 * p), xm(8 * p), Y(0));
    if (zug) {
      let w = '';
      const yb = Y(46) - 3;
      for (let k = 0; k < 5; k++) {
        const a = xm(20 + k * 26), b = a + 24 * s;
        w += `M${r(a)} ${r(yb)}V${r(yb - 15)}H${r(b)}V${r(yb)}Z`;
      }
      body += `<g class="akzent"><path class="lf" d="${w}"/></g>`;
    }
    if (!reel && beschriftung === 'name') {
      body += text(450, Y(46) - 36, 'Kalte Rinne', 'gross akz', 'text-anchor="middle"');
    }
    return svg(900, r(G + 6), body);
  }

  Object.assign(Zeichnung, { smProfil, smSchleifen, smViadukt });
})();
