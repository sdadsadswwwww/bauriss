// Zeichnungen: Lötschberg-Basistunnel. Maße in Metern; schematisch, im Längsschnitt Höhen stark überhöht.
// Belegt (Wikipedia, EFK): 34,6 km von Portal zu Portal; Nordportal Frutigen 776,5 m ü. M., Scheitel 828,2 m,
// Südportal Raron 654,2 m; höchster Punkt 411 m tiefer als beim Lötschbergtunnel von 1913; Weströhre: ≈1 km
// ausgebaut (Frutigen–Adelrain), ≈6 km nicht ausgebrochen, ≈14 km im Rohbau (Mitholz–Ferden), ≈14 km ausgebaut
// (Ferden–Raron); Röhren 40 m auseinander, 104 Querschläge.
// Ohne Maßzahl und nur nach Karten vereinfacht: Bergprofil, Lage des Scheitels, Lage und Länge des alten Tunnels,
// Zahl der gezeichneten Querschläge (ausgedünnt).
(function () {
  const { r, svg, pfad, text, massH, massV } = Z;

  // Längsschnitt durch die Berner Alpen, Norden links. alt: alten Tunnel von 1913 zeigen
  // beschriftung: 'keine' | 'titel' | 'hoehe'
  function lbSchnitt({ alt = false, beschriftung = 'keine', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const L = 34600, kx = 760 / L, x0 = 70, ky = zeigen === 'hoehe' ? 0.2 : 0.16, H0 = 3300;
    const X = m => r(x0 + m * kx), Y = h => r(30 + (H0 - h) * ky);
    const scheitel = 13000;
    let body = '';
    // Gelände: Kandertal links, Rhonetal rechts, Gipfel dazwischen (schematisch)
    const gel = [[-2500, 800], [-600, 790], [0, 800], [2500, 1300], [5000, 2100], [7500, 2500], [9500, 2350], [11500, 2900],
      [13500, 3150], [15500, 2700], [17500, 3050], [20000, 2550], [23000, 2800], [26000, 2200], [29000, 1700], [32000, 1100], [34200, 680],
      [34600, 660], [36800, 650]];
    body += pfad('l', 'M' + gel.map(([m, h]) => `${X(m)} ${Y(h)}`).join('L'));
    // Schraffur unter dem Gelände (Fels) andeuten
    let fels = '';
    for (let m = 3000; m < 33000; m += 2400) {
      const h = gel.reduce((a, [gm, gh], i) => (i && gel[i - 1][0] <= m && m <= gm ? gel[i - 1][1] + (gh - gel[i - 1][1]) * (m - gel[i - 1][0]) / (gm - gel[i - 1][0]) : a), 0);
      fels += `M${X(m)} ${r(Y(h) + 26)}l-12 14`;
    }
    body += pfad('z', fels);
    // Basistunnel
    const tun = `M${X(0)} ${Y(776.5)}L${X(scheitel)} ${Y(828.2)}L${X(L)} ${Y(654.2)}`;
    body += `<g class="akzent">${pfad('a', tun)}</g>`;
    // alter Tunnel von 1913, Scheitel 411 m höher
    const hAlt = 828.2 + 411;
    if (alt) body += pfad('l', `M${X(scheitel - 7000)} ${Y(hAlt - 30)}L${X(scheitel)} ${Y(hAlt)}L${X(scheitel + 7600)} ${Y(hAlt - 40)}`);
    let unten = Y(650) + 24;
    if (zeigen === 'titel') {
      body += massH(X(0), X(L), Y(650) + 40, '34,6 km', 40);
      unten = Y(650) + 100;
    }
    if (zeigen === 'hoehe') {
      const xm = X(scheitel + 10500);
      body += pfad('m', `M${xm} ${Y(hAlt)}V${Y(828.2)}M${xm - 7} ${Y(hAlt) + 7}l14 -14M${xm - 7} ${Y(828.2) + 7}l14 -14`);
      body += pfad('t', `M${xm} ${Y(hAlt)}H${X(scheitel)}M${xm} ${Y(828.2)}H${X(scheitel)}`);
      body += text(xm + 16, r((Y(hAlt) + Y(828.2)) / 2 + 12), '411 m', 'mass', 'text-anchor="start"');
      body += text(X(scheitel - 2000), Y(hAlt) - 24, '1913', '', 'text-anchor="middle"');
      body += text(X(scheitel + 4000), Y(828.2) + 50, '2007', 'akz', 'text-anchor="start"');
      body += text(20, Y(650) + 70, 'Frutigen', '', 'text-anchor="start"');
      body += text(880, Y(650) + 70, 'Raron', '', 'text-anchor="end"');
      unten = Y(650) + 90;
    }
    const oben = Y(3150) - 20;
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Draufsicht der beiden Röhren, Norden links. akzent: 'keine' | 'ausbau' (fehlende Teile der Weströhre gelb)
  function lbRoehren({ akzent = 'keine', reel = false } = {}) {
    const L = 35000, kx = 800 / L, x0 = 50;
    const X = m => r(x0 + m * kx);
    const yO = 230, yW = 130;                     // Oströhre unten, Weströhre oben
    const a = 1000, b = 7000, c = 21000;          // Grenzen der Abschnitte der Weströhre
    let body = '';
    // Oströhre, durchgehend ausgebaut
    body += `<path class="lf" d="M${X(0)} ${yO - 9}H${X(L)}V${yO + 9}H${X(0)}Z"/>`;
    // Weströhre: ausgebaut, fehlt, Rohbau, ausgebaut
    body += `<path class="lf" d="M${X(0)} ${yW - 9}H${X(a)}V${yW + 9}H${X(0)}Z"/><path class="lf" d="M${X(c)} ${yW - 9}H${X(L)}V${yW + 9}H${X(c)}Z"/>`;
    const rohbau = `<path class="hf" d="M${X(b)} ${yW - 9}H${X(c)}V${yW + 9}H${X(b)}Z"/>`;
    const fehlt = pfad('d', `M${X(a)} ${yW - 9}H${X(b)}M${X(a)} ${yW + 9}H${X(b)}`);
    body += akzent === 'ausbau' ? `<g class="akzent">${pfad('a', `M${X(a)} ${yW}H${X(c)}`)}</g>` : rohbau + fehlt;
    // Querschläge, ausgedünnt (nur wo die Weströhre ausgebrochen ist)
    let q = '';
    for (let m = 2000; m < L; m += 2000) if (m < a || m > b) q += `M${X(m)} ${yW + 9}V${yO - 9}`;
    body += pfad('t', q);
    // Portale
    body += pfad('l', `M${X(0)} ${yW - 30}V${yO + 30}M${X(L)} ${yW - 30}V${yO + 30}`);
    let oben = yW - 40, unten = yO + 40;
    if (!reel) {
      body += text(X(0), yO + 84, 'Frutigen', '', 'text-anchor="start"');
      body += text(X(L), yO + 84, 'Raron', '', 'text-anchor="end"');
      if (akzent === 'ausbau') {
        body += text(X((a + c) / 2), yW - 40, 'Ausbau bis 2035', 'gross akz', 'text-anchor="middle"');
      } else {
        body += text(X((b + c) / 2), yW - 40, 'Rohbau', 'gross', 'text-anchor="middle"');
        body += text(X((a + b) / 2) + 20, yW - 40, 'fehlt', '', 'text-anchor="middle"');
      }
      oben = yW - 90;
      unten = yO + 100;
    }
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  Object.assign(Zeichnung, { lbSchnitt, lbRoehren });
})();
