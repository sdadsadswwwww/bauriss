// Zeichnungen: Notre-Dame de Paris. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Westtürme 69 m; Kirchenschiff innen rund 130 m lang und 48 m breit; Vierungsturm nach dem Brand
// wieder aufgebaut (93 m laut Wikipedia, 96 m für den alten Turm laut ORF; deshalb ohne Maßzahl);
// fünf Schiffe, Mittelschiff gut doppelt so breit wie die Seitenschiffe; Dachstuhl aus Eichenholz.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Breite der Türme, Höhe von Seitenschiffen, Obergaden und Dach,
// Lage des Querhauses, Strebebögen, Fenster, Rose, Galerien, Apsis und alle Teile des Querschnitts.
(function () {
  const { r, svg, pfad, text, bogen, boden } = Z;

  const LANG = 128, TURM = 69, SPITZE = 93;
  const poly = (X, Y, pts) => 'M' + pts.map(([x, h]) => `${r(X(x))} ${r(Y(h))}`).join('L') + 'Z';
  const fl = d => `<path class="lf" d="${d}"/>`;
  const dach = d => `<path class="hf" d="${d}"/>`;

  // Südansicht, Westfassade links. stand: '2019' (Dach und Vierungsturm verbrannt, gestrichelt) oder '2024'
  // akzent: 'dach' | 'turm' | 'tuerme' | ''
  function koerper(x0, g, s, { stand = '2024', akzent = '' } = {}) {
    const X = m => x0 + m * s, Y = m => g - m * s;
    const teile = { fest: '', plan: '', akz: '' };
    const lege = (wohin, d) => { teile[wohin] += d; };
    const QV = 62, QB = 72; // Querhaus

    // Seitenschiffe mit Strebepfeilern und Strebebögen (stehen geblieben)
    let schiff = fl(poly(X, Y, [[18, 0], [18, 22], [118, 22], [118, 0]]));
    let st = '';
    for (let x = 24; x < 116; x += 9) {
      if (x > QV - 3 && x < QB + 3) continue;
      st += bogen(X(x - 2), Y(3), 4 * s, 12 * s);
    }
    // Obergaden
    schiff += fl(poly(X, Y, [[18, 22], [18, 34], [QV, 34], [QV, 22]])) + fl(poly(X, Y, [[QB, 22], [QB, 34], [118, 34], [118, 22]]));
    for (let x = 22; x < 116; x += 9) if (x < QV - 4 || x > QB + 1) st += bogen(X(x), Y(25), 3 * s, 7.5 * s);
    // Apsis als Rundung am Ostende
    schiff += fl(`M${r(X(118))} ${r(Y(0))}V${r(Y(34))}Q${r(X(LANG))} ${r(Y(30))} ${r(X(LANG))} ${r(Y(0))}Z`);
    // Querhaus mit Giebel
    schiff += fl(poly(X, Y, [[QV, 0], [QV, 36], [QB, 36], [QB, 0]]));
    st += bogen(X(QV + 2), Y(4), 6 * s, 20 * s) + `M${r(X(QV + 5))} ${r(Y(30))}a${r(1.8 * s)} ${r(1.8 * s)} 0 1 0 ${r(0.1)} 0`;
    lege('fest', schiff + pfad('t', st));

    // Dach aus Blei auf dem Dachstuhl aus Eiche: verbrannt 2019, wieder aufgebaut bis 2024
    const dachD = dach(poly(X, Y, [[18, 34], [18, 44], [QV, 44], [QV, 34]])) +
      dach(poly(X, Y, [[QB, 34], [QB, 44], [118, 44], [LANG - 2, 34]])) +
      dach(poly(X, Y, [[QV, 36], [(QV + QB) / 2, 45], [QB, 36]]));
    const dachUmriss = pfad('d', poly(X, Y, [[18, 44], [QV, 44]]).replace('Z', '') + poly(X, Y, [[QB, 44], [118, 44], [LANG - 2, 34]]).replace('Z', ''));
    if (stand === '2019') teile.fest += dachUmriss;
    else lege(akzent === 'dach' ? 'akz' : 'fest', dachD);

    // Vierungsturm (Dachreiter) über der Kreuzung
    const m = (QV + QB) / 2;
    const turm = fl(poly(X, Y, [[m - 3.2, 44], [m - 3.2, 58], [m + 3.2, 58], [m + 3.2, 44]])) +
      fl(poly(X, Y, [[m - 3.2, 58], [m, SPITZE - 3], [m + 3.2, 58]])) +
      pfad('l', `M${r(X(m))} ${r(Y(SPITZE - 3))}V${r(Y(SPITZE))}`) +
      pfad('t', `M${r(X(m - 2))} ${r(Y(66))}H${r(X(m + 2))}`);
    lege(stand === '2019' ? 'plan' : akzent === 'turm' ? 'akz' : 'fest', turm);

    // Westturm (der Südturm deckt in der Ansicht den Nordturm), flach abgeschlossen
    const west = fl(poly(X, Y, [[0, 0], [0, TURM], [18, TURM], [18, 0]]));
    let wt = `M${r(X(0))} ${r(Y(28))}H${r(X(18))}M${r(X(0))} ${r(Y(43))}H${r(X(18))}`;
    wt += bogen(X(4), Y(0), 10 * s, 18 * s) + bogen(X(5), Y(45), 3 * s, 20 * s) + bogen(X(10), Y(45), 3 * s, 20 * s);
    lege(akzent === 'tuerme' ? 'akz' : 'fest', west + pfad('t', wt));

    return `<g class="geplant">${teile.plan}</g>` + teile.fest + `<g class="akzent">${teile.akz}</g>`;
  }

  // Ansicht von Süden; hoehe = Höhe der Zeichenfläche
  function ndAnsicht({ stand = '2024', akzent = '', beschriftung = '', hoehe = 520, reel = false } = {}) {
    const oben = 22, unten = 20, s = (hoehe - oben - unten) / SPITZE;
    const g = hoehe - unten, x0 = r(450 - (LANG / 2) * s) + (beschriftung === 'tuerme' ? 40 : 0);
    const X = m => x0 + m * s, Y = m => g - m * s;
    let body = koerper(x0, g, s, { stand, akzent }) + boden(X(-12), X(LANG + 12), g);
    if (reel) return svg(900, hoehe, body);
    if (beschriftung === 'brand') {
      body += pfad('t', `M${r(X(73))} ${r(Y(70))}H${r(X(84))}`) + text(X(85), Y(70) + 12, 'Vierungsturm');
      body += pfad('t', `M${r(X(100))} ${r(Y(42))}V${r(Y(54))}`) + text(X(100), Y(54) - 14, 'Dachstuhl', '', 'text-anchor="middle"');
      body += text(X(9), Y(TURM) - 18, 'Türme bleiben', 'akz', 'text-anchor="start"');
    }
    if (beschriftung === 'turm') {
      body += pfad('t', `M${r(X(71))} ${r(Y(72))}H${r(X(84))}`) + text(X(85), Y(72) + 12, 'Vierungsturm', 'gross akz');
    }
    if (beschriftung === 'tuerme') {
      body += Z.massV(X(-6), Y(TURM), g, '69 m', -1, 40);
    }
    return svg(900, hoehe, body);
  }

  // Querschnitt durch das Langhaus: fünf Schiffe, Strebebögen, Steingewölbe, darüber der Dachstuhl aus Eiche (gelb)
  function ndSchnitt({ reel = false, hoehe = 540 } = {}) {
    const s = (hoehe - 40) / 47, g = hoehe - 20;
    const X = m => 450 + m * s, Y = m => g - m * s;
    let l = '', t = '';
    // Außenwände der Kapellen, Strebepfeiler, Seitenschiffe, Obergaden
    for (const k of [-1, 1]) {
      const x = v => X(k * v);
      l += `M${r(x(24))} ${g}V${r(Y(11))}L${r(x(18))} ${r(Y(13))}`;
      l += `M${r(x(18))} ${r(Y(13))}V${r(Y(26))}`; // Strebepfeiler
      l += `M${r(x(18))} ${r(Y(26))}Q${r(x(12))} ${r(Y(27))} ${r(x(6.6))} ${r(Y(31))}`; // Strebebogen
      l += `M${r(x(18))} ${r(Y(22.5))}Q${r(x(12))} ${r(Y(23))} ${r(x(12))} ${r(Y(20))}`;
      l += `M${r(x(12))} ${r(Y(20))}L${r(x(6.6))} ${r(Y(23))}`; // Pultdach der Empore
      l += `M${r(x(6.6))} ${g}V${r(Y(35))}`; // Wand des Mittelschiffs
      t += `M${r(x(12))} ${g}V${r(Y(20))}`;
    }
    t += bogen(X(-18), g, 6 * s, 10 * s) + bogen(X(12), g, 6 * s, 10 * s);
    t += bogen(X(-12), g, 5.4 * s, 18 * s) + bogen(X(6.6), g, 5.4 * s, 18 * s);
    // Steingewölbe des Mittelschiffs
    l += bogen(X(-6.6), g, 13.2 * s, 33 * s);
    // Dachstuhl: Sparren, Zugbalken, Hängesäule, Streben
    const F = 35, FI = 47;
    let d = `M${r(X(-7.4))} ${r(Y(F))}L${r(X(0))} ${r(Y(FI))}L${r(X(7.4))} ${r(Y(F))}Z`;
    let dt = `M${r(X(0))} ${r(Y(F))}V${r(Y(FI))}M${r(X(-3.7))} ${r(Y(F + 6))}H${r(X(3.7))}`;
    dt += `M${r(X(0))} ${r(Y(F + 1))}L${r(X(-3.7))} ${r(Y(F + 6))}M${r(X(0))} ${r(Y(F + 1))}L${r(X(3.7))} ${r(Y(F + 6))}`;
    let body = pfad('l', l) + pfad('t', t) + `<g class="akzent">${pfad('l', d) + pfad('l', dt)}</g>`;
    body += boden(X(-24) - 30, X(24) + 30, g);
    if (reel) return svg(900, hoehe, body);
    body += pfad('t', `M${r(X(3))} ${r(Y(41))}H${r(X(10))}`) + text(X(10) + 12, Y(41) + 12, 'Dachstuhl', 'gross akz');
    body += pfad('t', `M${r(X(-3))} ${r(Y(30.5))}L${r(X(-15))} ${r(Y(38))}H${r(X(-19))}`) + text(X(-19) - 12, Y(38) + 12, 'Gewölbe', 'gross', 'text-anchor="end"');
    return svg(900, hoehe, body);
  }

  Object.assign(Zeichnung, { ndAnsicht, ndSchnitt });
})();
