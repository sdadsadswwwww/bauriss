// Zeichnungen: Tower Bridge, London. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Gesamtlänge 244 m; Türme 65 m hoch; 61 m zwischen den Türmen; Fahrbahn 9 m über der Themse;
// zwei feste Stege oben zwischen den Türmen, rund 42 bis 43 m über dem Wasser; zwei Klappen öffnen bis 86 Grad;
// seitlich Hängebrücken. Ohne Maßzahl und nur nach Fotos vereinfacht: Breite und Form der Türme und Dächer,
// Pfeiler im Fluss, Verlauf der Ketten, Zahl der Hänger.
(function () {
  const { r, svg, pfad, text } = Z;

  // offen: Winkel der Klappen in Grad (0 = geschlossen)
  // beschriftung: 'titel' | 'klappen' | 'bus' | 'keine'
  function tbAnsicht({ offen = 0, beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = 3.5, W = 300;
    const R = r(W - 9 * s), STEG = r(W - 42.5 * s), TOP = r(W - 65 * s), DACH = r(W - 57 * s);
    const iL = r(450 - 30.5 * s), iR = r(450 + 30.5 * s), tw = 20 * s;
    const aL = r(iL - tw), aR = r(iR + tw);
    let body = '';
    // Wasser
    body += pfad('t', `M20 ${W}H880`);
    body += pfad('z', `M60 ${W + 16}q10 -6 20 0t20 0M780 ${W + 16}q10 -6 20 0t20 0`);
    // Pfeiler im Fluss
    body += `<path class="hf" d="M${aL - 8} ${R + 8}H${iL + 8}V${W + 26}H${aL - 8}Z"/>`;
    body += `<path class="hf" d="M${iR - 8} ${R + 8}H${aR + 8}V${W + 26}H${iR - 8}Z"/>`;
    // Türme mit Dach
    for (const [a, b] of [[aL, iL], [iR, aR]]) {
      const m = r((a + b) / 2);
      body += `<path class="lf" d="M${a} ${R}V${DACH}H${b}V${R}Z"/>`;
      body += pfad('l', `M${a - 4} ${DACH}L${m} ${TOP}L${b + 4} ${DACH}`);
      body += pfad('t', `M${r(m - 12)} ${r(R - 40)}V${r(R - 70)}M${r(m + 12)} ${r(R - 40)}V${r(R - 70)}M${r(m - 12)} ${r(STEG + 40)}V${r(STEG + 10)}M${r(m + 12)} ${r(STEG + 40)}V${r(STEG + 10)}`);
    }
    // feste Stege oben
    body += `<path class="lf" d="M${iL} ${STEG - 14}H${iR}V${STEG + 8}H${iL}Z"/>`;
    body += pfad('t', `M${iL} ${STEG - 3}H${iR}`);
    // seitliche Fahrbahnen und Ketten
    body += pfad('l', `M20 ${R}H${aL}M${aR} ${R}H880`);
    body += pfad('l', `M40 ${R - 10}V${R - 60}M860 ${R - 10}V${R - 60}`);
    const kL = `M${aL} ${STEG}Q${r((aL + 40) / 2)} ${R + 20} 40 ${R - 60}`;
    const kR = `M${aR} ${STEG}Q${r((aR + 860) / 2)} ${R + 20} 860 ${R - 60}`;
    body += pfad('l', kL + kR);
    let h = '';
    for (const x of [110, 170, 220]) h += `M${x} ${R}V${r(R - 26 - (x - 40) * 0.12)}`;
    for (const x of [680, 730, 790]) h += `M${x} ${R}V${r(R - 26 - (860 - x) * 0.12)}`;
    body += pfad('z', h);
    // Klappen
    const L = 30.5 * s, a = offen * Math.PI / 180, d = 9;
    const kl = (px, dir) => {
      const tx = r(px + dir * L * Math.cos(a)), ty = r(R - L * Math.sin(a));
      const nx = r(Math.sin(a) * d * dir), ny = r(Math.cos(a) * d);
      return `M${px} ${R}L${tx} ${ty}L${r(tx + nx)} ${r(ty + ny)}L${px} ${r(R + d)}Z`;
    };
    const akz = zeigen === 'klappen' || zeigen === 'bus' || zeigen === 'keine';
    const klappen = `<path class="lf" d="${kl(iL, 1)}"/><path class="lf" d="${kl(iR, -1)}"/>`;
    body += akz ? `<g class="akzent">${klappen}</g>` : klappen;

    if (zeigen === 'titel') {
      body += text(450, W + 60, 'Themse', 'gross', 'text-anchor="middle"');
    }
    if (zeigen === 'klappen') {
      body += text(450, r(R - 20), '86°', 'riesig akz', 'text-anchor="middle"');
      body += text(130, r(STEG - 20), 'Stege fest', '', 'text-anchor="middle"');
      body += pfad('t', `M240 ${r(STEG - 30)}L${iL - 2} ${STEG - 6}`);
    }
    if (zeigen === 'bus') {
      body += text(450, W + 60, 'Themse', 'gross', 'text-anchor="middle"');
    }
    const oben = TOP - 24, unten = W + (zeigen === 'titel' || zeigen === 'bus' ? 76 : 36);
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  Object.assign(Zeichnung, { tbAnsicht });
})();
