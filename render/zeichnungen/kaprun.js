// Zeichnungen: Kraftwerksgruppe Kaprun, Hohe Tauern. Höhen in Metern über Adria; schematisch, stark überhöht.
// Belegt: Stausee Mooserboden auf 2036 m, gestaut von Moosersperre (107 m) und Drossensperre (112 m); Stausee
// Wasserfallboden auf 1672 m hinter der Limbergsperre, Gewölbemauer 120 m hoch, Krone 357 m lang; das Wasser
// läuft vom Mooserboden durch die Oberstufe in den Wasserfallboden und dann zur Hauptstufe im Tal bei Kaprun.
// Ohne Maßzahl und nach Fotos und Karten vereinfacht: Form der Talflanken, Abstände in der Waagrechten,
// Lage und Größe der Krafthäuser, Verlauf von Stollen und Druckschacht, Fugen der Mauer.
(function () {
  const { r, svg, pfad, text, massV } = Z;

  // Längsschnitt vom Mooserboden hinab nach Kaprun; Höhe -> y
  let K = 0.3;
  const TOP = 2160;
  const Y = h => r((TOP - h) * K);
  const GEL = [[20, 2140], [50, 2036], [90, 1960], [200, 1940], [232, 1935], [262, 1925], [300, 1850], [384, 1672],
    [420, 1590], [540, 1560], [560, 1555], [578, 1550], [640, 1400], [700, 1000], [740, 820], [880, 800]];
  const zug = pts => pts.map(([x, h], i) => `${i ? 'L' : 'M'}${x} ${Y(h)}`).join('');

  // beschriftung: 'titel' | 'stufen' | 'keine'; sperren: Mauern gelb
  function kaStufen({ beschriftung = 'titel', sperren = false, leer = false, reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    K = zeigen === 'titel' ? 0.28 : 0.36;
    const BASIS = 760;
    const oben = Y(2140) - (zeigen === 'keine' ? 16 : 30);
    const unten = Y(BASIS) + 12;
    let body = '';
    body += `<path class="hf" d="${zug(GEL)}L880 ${Y(BASIS)}L20 ${Y(BASIS)}Z"/>`;
    // Seen in Blattfarbe
    if (!leer) body += `<path class="lf" d="M50 ${Y(2036)}H232V${Y(1935)}L200 ${Y(1940)}L90 ${Y(1960)}Z"/>`;
    if (!leer) body += `<path class="lf" d="M384 ${Y(1672)}H560V${Y(1555)}L540 ${Y(1560)}L420 ${Y(1590)}Z"/>`;
    body += pfad('l', zug(GEL));
    if (!leer) body += pfad('z', `M100 ${Y(2036) + 16}q10 -6 20 0t20 0M440 ${Y(1672) + 16}q10 -6 20 0t20 0`);
    // Mauern
    const mooser = `M232 ${Y(1935)}V${Y(2042)}H246L262 ${Y(1925)}Z`;
    const limberg = `M560 ${Y(1555)}V${Y(1676)}H570L578 ${Y(1550)}Z`;
    const mauern = `<path class="lf" d="${mooser}"/><path class="lf" d="${limberg}"/>`;
    if (leer) body += `<g class="geplant">${pfad('l', mooser)}${pfad('l', limberg)}</g>`;
    else body += sperren ? `<g class="akzent">${mauern}</g>` : mauern;
    // Weg des Wassers: Oberstufe am Fuß der Limbergsperre gespeist vom Mooserboden, Druckstollen zur Hauptstufe
    if (!leer) body += pfad('d', `M240 ${Y(1925)}L300 ${Y(1800)}L400 ${Y(1600)}M578 ${Y(1530)}L700 ${Y(950)}L768 ${Y(812)}`);
    // Krafthaus der Hauptstufe in Kaprun
    if (!leer) body += `<path class="lf" d="M768 ${Y(800)}V${Y(830)}H812V${Y(800)}Z"/>`;

    if (zeigen === 'leer') {
      body += text(880, Y(1000), 'Kaprun', 'gross', 'text-anchor="end"');
    }
    if (zeigen === 'titel') {
      body += text(70, Y(2036) - 22, 'Mooserboden', 'gross');
      body += text(880, Y(1672) - 14, 'Wasserfallboden', 'gross', 'text-anchor="end"');
      body += text(880, Y(950), 'Kaprun', 'gross', 'text-anchor="end"');
    }
    if (zeigen === 'stufen') {
      body += text(70, Y(2036) - 22, 'Mooserboden', 'gross');
      body += text(880, Y(1672) - 14, 'Wasserfallboden', 'gross', 'text-anchor="end"');
      body += `<rect class="platte" x="360" y="${Y(880) - 44}" width="320" height="56" rx="6"/>`;
      body += text(520, Y(880), 'Hauptstufe', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M680 ${Y(880) - 16}L766 ${Y(830) + 4}`);
    }
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Limbergsperre von der Talseite: Gewölbemauer zwischen den Flanken
  // mass: Höhe zeigen; geplant: gestrichelt (noch nicht gebaut)
  function kaLimberg({ mass = false, geplant = false, akzent = true, reel = false } = {}) {
    const s = 2, G = 330, top = r(G - 120 * s), L = r(357 * s);
    const x1 = r(450 - L / 2), x2 = r(450 + L / 2);
    const fl = 150;
    const mauer = `M${x1} ${top}H${x2}Q${r(450 + fl / 2 + 60)} ${r(G - 40)} ${450 + fl / 2} ${G}H${450 - fl / 2}Q${r(450 - fl / 2 - 60)} ${r(G - 40)} ${x1} ${top}Z`;
    let body = '';
    let fugen = '';
    for (let i = 1; i < 8; i++) {
      const xt = x1 + i * (x2 - x1) / 8, t = (xt - x1) / (x2 - x1);
      const xb = (450 - fl / 2) + t * fl;
      fugen += `M${r(xt)} ${top}L${r(xb)} ${G}`;
    }
    // Talflanken
    body += pfad('l', `M20 ${top - 40}L${x1} ${top}M${x2} ${top}L880 ${top - 50}`);
    if (geplant) {
      body += `<g class="geplant">${pfad('l', mauer)}</g>`;
    } else {
      body += `<path class="lf" d="${mauer}"/>` + pfad('z', fugen);
      body += akzent ? `<g class="akzent">${pfad('l', mauer)}</g>` : pfad('l', mauer);
    }
    body += pfad('l', `M${450 - fl / 2 - 60} ${G}H${450 + fl / 2 + 60}`);
    if (mass && !reel) body += massV(845, top, G, '120 m', 1, 40);
    const oben = top - 70;
    return svg(900, r(G + 20 - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  Object.assign(Zeichnung, { kaStufen, kaLimberg });
})();
