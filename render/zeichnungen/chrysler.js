// Zeichnungen: Chrysler Building, New York. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Höhe mit Spitze 319 m, bis zum Dach 282 m, Spitze 56 m lang; Turm der Bank of Manhattan (40 Wall Street) 283 m;
// ursprünglicher Plan (Reynolds Building) 808 Fuß, rund 246 m.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Breiten und Höhen der Rücksprünge, Form und Zahl der Bögen in der Krone,
// Umriss von 40 Wall Street und des alten Plans.
(function () {
  const { r, svg, pfad, text, boden, massV } = Z;

  // Schaft: [bis Höhe, halbe Breite], von unten nach oben; darauf die Krone aus Bögen
  const SCHAFT = [[22, 30], [180, 21], [236, 15]];
  // Bögen der Krone: [Beginn des Bogens, Scheitel, halbe Breite]
  const KRONE = [[240, 250, 15], [252, 262, 12], [263, 272, 9], [273, 280, 6], [278.5, 282, 3.5]];
  const SPITZE = 319, SPITZE_LANG = 56, DACH = 282;

  function schaftPfad(x, g, s, bis = 0) {
    const Y = h => r(g - h * s);
    let d = '', unten = bis;
    for (const [h, w] of SCHAFT) {
      if (h <= bis) continue;
      d += `M${r(x - w * s)} ${Y(unten)}V${Y(h)}H${r(x + w * s)}V${Y(unten)}Z`;
      unten = h;
    }
    return d;
  }
  // Krone: obere Bögen zuerst, die unteren decken sie ab
  function krone(x, g, s, linien = true) {
    const Y = h => r(g - h * s);
    let out = '';
    for (let i = KRONE.length - 1; i >= 0; i--) {
      const [a, p, w] = KRONE[i];
      const fuss = i ? KRONE[i - 1][0] : 236;
      const d = `M${r(x - w * s)} ${Y(fuss)}V${Y(a)}A${r(w * s)} ${r((p - a) * s)} 0 0 1 ${r(x + w * s)} ${Y(a)}V${Y(fuss)}Z`;
      out += `<path class="lf" d="${d}"/>`;
      if (linien && w > 5) {
        const wi = w * 0.62, ai = a + (p - a) * 0.05, pi = p - (p - a) * 0.3;
        out += pfad('t', `M${r(x - wi * s)} ${Y(ai)}A${r(wi * s)} ${r((pi - ai) * s)} 0 0 1 ${r(x + wi * s)} ${Y(ai)}`);
      }
    }
    return out;
  }
  function spitzePfad(x, g, s, oben) {
    const Y = h => r(g - h * s);
    return `M${r(x - 1.4 * s)} ${Y(oben - SPITZE_LANG)}V${Y(oben - 10)}L${r(x)} ${Y(oben)}L${r(x + 1.4 * s)} ${Y(oben - 10)}V${Y(oben - SPITZE_LANG)}Z`;
  }
  function chrysler(x, g, s, akzent) {
    const sp = `<path class="lf" d="${spitzePfad(x, g, s, SPITZE)}"/>`;
    return (akzent ? `<g class="akzent">${sp}</g>` : sp) + `<path class="lf" d="${schaftPfad(x, g, s)}"/>` + krone(x, g, s, s > 1.4);
  }
  // 40 Wall Street: breiter Sockel, Turm, Pyramidendach mit Spitze (283 m)
  function wallStreet(x, g, s) {
    const Y = h => r(g - h * s);
    let d = `M${r(x - 32 * s)} ${Y(0)}V${Y(40)}H${r(x - 20 * s)}V${Y(205)}H${r(x - 14 * s)}V${Y(245)}H${r(x - 11 * s)}V${Y(250)}`;
    d += `L${r(x - 3 * s)} ${Y(270)}H${r(x - 1 * s)}L${r(x)} ${Y(283)}L${r(x + 1 * s)} ${Y(270)}H${r(x + 3 * s)}L${r(x + 11 * s)} ${Y(250)}`;
    d += `V${Y(245)}H${r(x + 14 * s)}V${Y(205)}H${r(x + 20 * s)}V${Y(40)}H${r(x + 32 * s)}V${Y(0)}Z`;
    return `<path class="lf" d="${d}"/>`;
  }
  // alter Plan, gestrichelt (wurde so nicht gebaut): gestufter Turm mit flacher Kuppel, 246 m
  function plan(x, g, s) {
    const Y = h => r(g - h * s);
    const d = `M${r(x - 30 * s)} ${Y(0)}V${Y(22)}H${r(x - 21 * s)}V${Y(170)}H${r(x - 15 * s)}V${Y(220)}H${r(x - 9 * s)}V${Y(236)}`
      + `A${r(9 * s)} ${r(10 * s)} 0 0 1 ${r(x + 9 * s)} ${Y(236)}V${Y(220)}H${r(x + 15 * s)}V${Y(170)}H${r(x + 21 * s)}V${Y(22)}H${r(x + 30 * s)}V${Y(0)}`;
    return `<g class="geplant"><path class="l" d="${d}"/></g>`;
  }

  // Zwei Türme nebeneinander. links: 'wall' (40 Wall Street) | 'plan' (alter Plan); beschriftung: 'keine' | 'mass'
  function crVergleich({ links = 'wall', beschriftung = 'keine', akzent = true, reel = false, s = 1.25 } = {}) {
    const zeigen = !reel && beschriftung === 'mass';
    const xl = 270, xc = 630, oben = 20, g = oben + SPITZE * s;
    let body = links === 'plan' ? plan(xl, g, s) : wallStreet(xl, g, s);
    body += chrysler(xc, g, s, akzent);
    body += boden(40, 860, g);
    let unten = g + 20;
    if (zeigen) {
      if (links === 'plan') {
        body += massV(xl - 70, g - 246 * s, g, '246 m', -1, 40);
        body += text(xl, g + 54, 'Plan 1927', 'gross', 'text-anchor="middle"');
      } else {
        body += massV(xl - 70, g - 283 * s, g, '283 m', -1, 40);
        body += text(xl, g + 54, '40 Wall Street', 'gross', 'text-anchor="middle"');
      }
      body += massV(xc + 70, g - SPITZE * s, g, '319 m', 1, 40);
      body += text(xc, g + 54, 'Chrysler', 'gross akz', 'text-anchor="middle"');
      unten = g + 74;
    }
    return svg(900, r(unten), body);
  }

  // Krone im Ausschnitt: links die Spitze versteckt im Turm, rechts hochgezogen
  function crSpitze({ reel = false, s = 5.2 } = {}) {
    const unten = 222, xl = 250, xr = 650, oben = 20;
    const G = oben + SPITZE * s; // Bodenhöhe im Bild, unterhalb des Ausschnitts
    const Y = h => r(G - h * s);
    const ausschnitt = (x) => `<path class="lf" d="${schaftPfad(x, G, s, unten)}"/>` + krone(x, G, s, true)
      + pfad('t', `M${r(x - 22 * s)} ${Y(unten)}H${r(x + 22 * s)}`);
    // links: Spitze innen, gestrichelt
    let body = ausschnitt(xl);
    body += pfad('d', spitzePfad(xl, G, s, DACH));
    // rechts: Spitze oben, gelb; der untere Teil steckt in der Krone
    body += `<g class="akzent"><path class="lf" d="${spitzePfad(xr, G, s, SPITZE)}"/></g>` + ausschnitt(xr);
    let hoehe = Y(unten) + 20;
    if (!reel) {
      body += massV(xr + 60, Y(SPITZE), Y(SPITZE - SPITZE_LANG), '56 m', 1, 40);
      body += text(xl, Y(unten) + 54, 'versteckt', 'gross', 'text-anchor="middle"');
      body += text(xr, Y(unten) + 54, 'hochgezogen', 'gross akz', 'text-anchor="middle"');
      hoehe = Y(unten) + 74;
    }
    return svg(900, r(hoehe), body);
  }

  Object.assign(Zeichnung, { crVergleich, crSpitze });
})();
