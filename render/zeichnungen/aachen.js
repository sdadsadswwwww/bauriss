// Zeichnungen: Aachener Dom. Schematisch, ohne Maßstab in der Waagrechten.
// Belegt: karolingisches Oktogon mit sechzehneckigem Umgang (um 795–803), Oktogon innen 31,40 m hoch; gotische
// Chorhalle im Osten (1355–1414), 25 m lang, 13 m breit, 32 m hoch, Fenster 25,55 m hoch; Westwerk mit Turm;
// Kuppel heute mit barocker Haube. Ohne Maßzahl und nach Fotos vereinfacht: Westturm, Form der Haube, Kapellen
// (weggelassen), Zahl und Form der Fenster, Dächer.
(function () {
  const { r, svg, pfad, text, bogen } = Z;

  // Ecken eines regelmäßigen n-Ecks
  function neck(cx, cy, rad, n, dreh) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const w = dreh + i * 2 * Math.PI / n;
      d += `${i ? 'L' : 'M'}${r(cx + rad * Math.cos(w))} ${r(cy + rad * Math.sin(w))}`;
    }
    return d + 'Z';
  }

  // Grundriss: Westwerk, Sechzehneck mit Oktogon, Chorhalle im Osten
  // akzent: 'oktogon' | 'chor' | ''
  function acGrundriss({ akzent = 'oktogon', beschriftung = true, reel = false } = {}) {
    const cx = 300, cy = 220, R16 = 160, R8 = 82;
    const sechzehn = neck(cx, cy, R16, 16, Math.PI / 16);
    const acht = neck(cx, cy, R8, 8, Math.PI / 8);
    // Chorhalle 25 × 13 m, Maßstab etwa 13 px/m, mit Fünfachtelschluss
    const cb = 170, cl = 300, x0 = cx + R16 - 14;
    const chor = `M${x0} ${cy - cb / 2}H${x0 + cl - 60}L${x0 + cl} ${cy - 40}V${cy + 40}L${x0 + cl - 60} ${cy + cb / 2}H${x0}Z`;
    const west = `M${cx - R16 - 70} ${cy - 70}H${cx - R16 + 12}V${cy + 70}H${cx - R16 - 70}Z`;
    let body = '';
    body += `<path class="lf" d="${west}"/>` + pfad('l', west);
    const chorP = `<path class="lf" d="${chor}"/>` + pfad('l', chor);
    body += akzent === 'chor' ? `<g class="akzent">${chorP}</g>` : chorP;
    body += `<path class="hf" d="${sechzehn}"/>`;
    body += `<path class="lf" d="${acht}"/>`;
    body += akzent === 'oktogon' ? `<g class="akzent">${pfad('l', acht)}</g>` : pfad('l', acht);
    // Pfeiler des Oktogons angedeutet: Strahlen zum Sechzehneck
    let strahl = '';
    for (let i = 0; i < 8; i++) {
      const w = Math.PI / 8 + i * Math.PI / 4;
      strahl += `M${r(cx + R8 * Math.cos(w))} ${r(cy + R8 * Math.sin(w))}L${r(cx + R16 * 0.97 * Math.cos(w))} ${r(cy + R16 * 0.97 * Math.sin(w))}`;
    }
    body += pfad('t', strahl);
    if (beschriftung && !reel) {
      body += text(cx, cy - R16 - 28, 'Oktogon', 'gross' + (akzent === 'oktogon' ? ' akz' : ''), 'text-anchor="middle"');
      body += text(x0 + cl / 2, cy - cb / 2 - 28, 'Chorhalle', 'gross' + (akzent === 'chor' ? ' akz' : ''), 'text-anchor="middle"');
    }
    const oben = cy - R16 - (beschriftung && !reel ? 76 : 20), unten = cy + R16 + 20;
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Ansicht von Süden: links Westturm, Mitte Oktogon mit Haube, rechts Chorhalle
  // akzent: 'oktogon' | 'chor' | ''; k: Stauchung in der Höhe (Titelblatt)
  function acAnsicht({ akzent = '', beschriftung = true, k = 1, reel = false } = {}) {
    const G = 520;
    const Y = y => r(G - (G - y) * k);
    let body = '';
    // Westturm
    body += `<path class="lf" d="M60 ${G}V${Y(170)}L105 ${Y(70)}L150 ${Y(170)}V${G}Z"/>` + pfad('l', `M60 ${G}V${Y(170)}H150V${G}M60 ${Y(170)}L105 ${Y(70)}L150 ${Y(170)}`);
    body += pfad('t', `M82 ${Y(G - 30)}V${Y(260)}M128 ${Y(G - 30)}V${Y(260)}`);
    // Sechzehneck (Umgang) und Oktogon mit Haube
    const haube = `M200 ${Y(215)}Q205 ${Y(120)} 295 ${Y(105)}Q385 ${Y(120)} 390 ${Y(215)}Z`;
    const later = `M280 ${Y(105)}V${Y(72)}H310V${Y(105)}M276 ${Y(72)}H314M295 ${Y(72)}V${Y(44)}`;
    let okt = `<path class="lf" d="M150 ${G}V${Y(330)}H440V${G}Z"/>` + pfad('l', `M150 ${G}V${Y(330)}H440V${G}`);
    okt += `<path class="lf" d="M200 ${Y(330)}V${Y(215)}H390V${Y(330)}Z"/>` + pfad('l', `M200 ${Y(330)}V${Y(215)}H390V${Y(330)}`);
    okt += `<path class="lf" d="${haube}"/>` + pfad('l', haube) + pfad('l', later);
    okt += pfad('t', bogen(240, Y(315), 36, 80 * k) + bogen(314, Y(315), 36, 80 * k) + bogen(176, Y(480), 40, 100 * k) + bogen(374, Y(480), 40, 100 * k));
    body += akzent === 'oktogon' ? `<g class="akzent">${okt}</g>` : okt;
    // Chorhalle: hohe Fenster, steiles Dach
    const cx1 = 440, cx2 = 840, top = Y(170);
    let chor = `<path class="lf" d="M${cx1} ${G}V${top}H${cx2}V${G}Z"/>` + pfad('l', `M${cx1} ${G}V${top}H${cx2}V${G}`);
    chor += `<path class="lf" d="M${cx1} ${top}L${cx1 + 40} ${Y(80)}H${cx2 - 40}L${cx2} ${top}Z"/>` + pfad('l', `M${cx1} ${top}L${cx1 + 40} ${Y(80)}H${cx2 - 40}L${cx2} ${top}`);
    let fenster = '';
    for (let i = 0; i < 5; i++) fenster += bogen(cx1 + 28 + i * 78, Y(G - 30), 50, 290 * k);
    chor += pfad('t', fenster);
    body += akzent === 'chor' ? `<g class="akzent">${chor}</g>` : chor;
    body += pfad('l', `M20 ${G}H880`);
    let oben = Y(30);
    if (beschriftung && !reel) {
      body += text(cx1 + 200, Y(80) - 20, 'Chorhalle', 'gross' + (akzent === 'chor' ? ' akz' : ''), 'text-anchor="middle"');
      body += text(295, Y(44) - 18, 'Oktogon', 'gross' + (akzent === 'oktogon' ? ' akz' : ''), 'text-anchor="middle"');
      oben = Y(44) - 58;
    }
    return svg(900, r(G + 16 - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  Object.assign(Zeichnung, { acGrundriss, acAnsicht });
})();
