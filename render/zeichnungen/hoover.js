// Zeichnungen: Hoover-Staumauer (Hoover Dam). Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Höhe 221 m, Kronenlänge rund 379 m, Kronenbreite rund 14 m, Sohlbreite 201 m, Wasserhöhe rund 180 m;
// Bogengewichtsmauer aus Betonblöcken mit Kühlrohren; vier Umleitungstunnel, je zwei auf jeder Flussseite, 17 m
// Durchmesser; Fangdämme ober- und unterhalb der Baustelle; Kraftwerk am Fuß der Mauer; Einlauftürme auf der Wasserseite;
// die Grenze zwischen Nevada und Arizona läuft durch die Mitte der Mauer.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Form der Schlucht, Breite der Mauer im Talgrund, Lage und Form von
// Kraftwerk und Einlauftürmen, Verlauf der Tunnel und Fangdämme, Anzahl und Größe der Blöcke, Krümmung der Luftseite.
(function () {
  const { r, svg, pfad, text, boden, massV, massH } = Z;

  const zug = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r(x)} ${r(y)}`).join('');
  // x eines Polygonzugs bei Höhe y (Punkte von oben nach unten)
  const xBei = (pts, y) => {
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
      if (y <= y2) return x1 + ((x2 - x1) * (y - y1)) / (y2 - y1);
    }
    return pts[pts.length - 1][0];
  };

  // Ansicht von unterhalb (Luftseite), Blick flussaufwärts: links Nevada, rechts Arizona.
  // beschriftung: 'titel' | 'bloecke' | 'keine'
  function hdAnsicht({ beschriftung = 'titel', bloecke = false, reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = 1.45, RAND = 70, C = 100, B = C + 221 * s, FLUSS = B + 14, H = FLUSS + 16;
    const kl = 450 - (379 * s) / 2, kr = 450 + (379 * s) / 2;
    // Felswände von oben (Rand) nach unten (Talgrund)
    const LI = [[kl - 30, RAND], [kl, C], [kl + 52, C + 80], [kl + 120, C + 170], [kl + 182, C + 250], [402, B]];
    const RE = [[kr + 26, RAND], [kr, C], [kr - 58, C + 86], [kr - 116, C + 168], [kr - 178, C + 246], [498, B]];
    let body = '';
    // Fels links und rechts
    const felsL = zug([[20, RAND], ...LI, [402, H], [20, H]]) + 'Z';
    const felsR = zug([[880, RAND], ...RE, [498, H], [880, H]]) + 'Z';
    body += `<path class="lf" d="${felsL}"/><path class="lf" d="${felsR}"/>`;
    // kurze Schraffur entlang der Wände
    let sch = '';
    for (let y = RAND + 26; y < B - 10; y += 34) {
      const xl = xBei(LI, y), xr = xBei(RE, y);
      sch += `M${r(xl - 14)} ${r(y)}l-22 16M${r(xr + 14)} ${r(y)}l22 16`;
    }
    body += pfad('z', sch);
    // Einlauftürme auf der Wasserseite, ragen über die Krone
    let tuerme = '';
    for (const x of [kl + 70, kl + 130, kr - 146, kr - 86]) tuerme += `M${r(x)} ${C}V${C - 34}H${r(x + 16)}V${C}`;
    body += pfad('t', tuerme);
    // Mauer: füllt die Schlucht von der Krone bis zum Grund
    const mauer = zug([[kl, C], ...LI.slice(2), [402, B], [498, B], ...RE.slice(2).reverse(), [kr, C]]) + 'Z';
    const akzent = zeigen === 'titel' || reel;
    body += akzent ? `<g class="akzent"><path class="lf" d="${mauer}"/></g>` : `<path class="lf" d="${mauer}"/>`;
    // Krone mit Straße
    body += pfad('l', `M${r(kl)} ${C}H${r(kr)}M${r(kl + 4)} ${C + 9}H${r(kr - 4)}`);
    if (bloecke || zeigen === 'bloecke') {
      // Säulen und Lagen aus Blöcken, ausgedünnt
      let g = '';
      for (let x = 450 - 5 * 52; x <= 450 + 5 * 52; x += 52) {
        const y0 = C + 9;
        let yu = B;
        for (let y = C + 9; y <= B; y += 2) { if (x <= xBei(LI, y) || x >= xBei(RE, y)) { yu = y; break; } }
        if (yu > y0 + 20) g += `M${x} ${y0}V${r(yu)}`;
      }
      for (let y = C + 50; y < B - 10; y += 44) g += `M${r(xBei(LI, y))} ${y}H${r(xBei(RE, y))}`;
      body += pfad('t', g);
      if (zeigen === 'bloecke') {
        // ein Block mit Kühlrohr hervorgehoben
        const bx = 450 - 52, by = C + 138;
        body += `<path class="a" d="M${bx} ${by}h52v44h-52Z"/>`;
        body += pfad('a', `M${bx + 8} ${by + 10}h36v8h-36v8h36v8h-36`);
      }
    } else {
      // Krümmung der Mauer andeuten
      let k = '';
      for (const y of [C + 90, C + 180, C + 260]) {
        const xl = xBei(LI, y), xr = xBei(RE, y);
        k += `M${r(xl)} ${y}Q450 ${y + 24} ${r(xr)} ${y}`;
      }
      body += pfad('t', k);
    }
    // Kraftwerk am Fuß
    body += `<path class="lf" d="M342 ${r(B)}V${r(B - 42)}H558V${r(B)}"/>`;
    let fen = '';
    for (let x = 366; x < 550; x += 32) fen += `M${x} ${r(B - 32)}v20`;
    body += pfad('t', fen);
    // Fluss
    body += pfad('l', `M330 ${r(B)}H570`) + pfad('t', `M360 ${r(FLUSS)}q8 -6 17 0t17 0M450 ${r(FLUSS)}q8 -6 17 0t17 0`);

    if (zeigen === 'titel') {
      body += `<g class="geplant">${pfad('l', `M450 ${RAND - 50}V${C - 2}`)}</g>`;
      body += text(40, RAND - 18, 'Nevada', 'gross') + text(860, RAND - 18, 'Arizona', 'gross', 'text-anchor="end"');
    }
    if (zeigen === 'bloecke') {
      body += text(40, RAND - 18, 'Betonblöcke', 'gross');
      body += text(860, RAND - 18, 'Kühlrohre', 'gross akz', 'text-anchor="end"');
    }
    return svg(900, r(H), body);
  }

  // Querschnitt durch die Mauer: links der Stausee, rechts die Luftseite mit dem Kraftwerk.
  // beschriftung: 'plan' | 'mass' | 'keine'
  function hdSchnitt({ beschriftung = 'plan', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = 1.9, G = 470, K = G - 221 * s, U = 300, krone = U + 14 * s, fuss = U + 201 * s;
    const see = G - 180 * s;
    let body = '';
    // Wasser
    body += pfad('t', `M20 ${r(see)}H${U}`);
    let w = '';
    for (let y = see + 30; y < G - 20; y += 52) for (let x = 40 + ((y / 52) % 2) * 26; x + 34 < U - 10; x += 78) {
      if (zeigen !== 'keine' && y < see + 110 && x < 250) continue;
      w += `M${r(x)} ${r(y)}q8 -6 17 0t17 0`;
    }
    body += pfad('z', w);
    // Mauer im Schnitt
    const m = `M${U} ${r(G)}V${r(K)}H${r(krone)}V${r(K + 40)}Q${r(krone + 70)} ${r(K + 190)} ${r(fuss)} ${r(G)}Z`;
    body += `<path class="hf" d="${m}"/>`;
    // Kraftwerk am Fuß
    const kw = `M${r(fuss - 20)} ${r(G)}V${r(G - 66)}H${r(fuss + 112)}V${r(G)}Z`;
    body += zeigen === 'plan' ? `<g class="akzent"><path class="lf" d="${kw}"/></g>` : `<path class="lf" d="${kw}"/>`;
    body += pfad('t', `M${r(fuss)} ${r(G - 46)}h72`);
    body += boden(20, 880, G);
    let h = G + 20;
    if (zeigen === 'plan') {
      body += text(40, see + 70, 'Lake Mead', 'gross');
      body += text(860, G - 92, 'Kraftwerk', 'gross akz', 'text-anchor="end"');
    }
    if (zeigen === 'mass') {
      body += text(40, see + 70, 'Lake Mead', 'gross');
      body += pfad('t', `M${r(krone + 8)} ${r(K)}H830`);
      body += massV(830, K, G, '221 m', -1, 40);
      body += massH(U, fuss, G + 34, '201 m', 40);
      h = G + 92;
    }
    return svg(900, r(h), body);
  }

  // Draufsicht auf die Baustelle: der Fluss von links nach rechts, vier Tunnel im Fels um die Baustelle herum.
  function hdTunnel({ reel = false } = {}) {
    const o = 30, ob = 180 + o, un = 280 + o;
    let body = '';
    // Ufer als Felskante mit kurzer Schraffur nach außen
    let ufer = `M20 ${ob}`, uferU = `M20 ${un}`, sch = '';
    for (let x = 20, i = 0; x <= 880; x += 40, i++) {
      const d = (i % 3) * 3 - 3;
      ufer += `L${x} ${ob + d}`; uferU += `L${x} ${un - d}`;
      if (x > 30 && x < 870) sch += `M${x} ${ob + d - 6}l-10 -14M${x} ${un - d + 6}l-10 14`;
    }
    body += pfad('l', ufer + uferU) + pfad('z', sch);
    // Wasser vor und hinter den Fangdämmen
    let w = '';
    for (const x of [700, 790]) w += `M${x} ${ob + 34}q8 -6 17 0t17 0M${x - 30} ${un - 26}q8 -6 17 0t17 0`;
    body += pfad('t', w);
    // Fangdämme
    body += `<path class="hf" d="M282 ${ob + 4}h26v${un - ob - 8}h-26Z"/><path class="hf" d="M624 ${ob + 4}h26v${un - ob - 8}h-26Z"/>`;
    // Tunnel
    const t = `M180 ${ob}C260 ${40 + o} 680 ${40 + o} 760 ${ob}M220 ${ob}C300 ${100 + o} 640 ${100 + o} 720 ${ob}` +
      `M180 ${un}C260 ${420 + o} 680 ${420 + o} 760 ${un}M220 ${un}C300 ${360 + o} 640 ${360 + o} 720 ${un}`;
    body += pfad('a', t);
    if (!reel) {
      body += text(40, (ob + un) / 2 + 13, 'Colorado', 'gross');
      body += text(466, (ob + un) / 2 + 13, 'Baustelle', 'gross', 'text-anchor="middle"');
      body += text(470, o + 26, 'Tunnel', 'gross akz', 'text-anchor="middle"');
    }
    return svg(900, 385 + o + 24, body);
  }

  Object.assign(Zeichnung, { hdAnsicht, hdSchnitt, hdTunnel });
})();
