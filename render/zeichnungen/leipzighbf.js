// Zeichnungen: Leipzig Hauptbahnhof. Schematisch; Maßstab in der Waagrechten etwa 2,8 px je Meter.
// Belegt: Fassade zur Innenstadt 298 m breit (rund 300 m); zwei Eingangshallen in einem symmetrischen Bau mit zwei
// Bahnhofshälften; Querbahnsteig 270 m lang; Bahnsteighalle aus sechs Hallen; Kopfbahnhof.
// Ohne Maßzahl und nach Fotos und Plänen vereinfacht: Höhen, Lage und Form der Eingangshallen, Dächer, Fenster,
// Zahl der gezeichneten Gleise, Tiefe der Bahnsteighalle.
(function () {
  const { r, svg, pfad, text, bogen, massH } = Z;
  const s = 2.8, X1 = r(450 - 149 * s), X2 = r(450 + 149 * s);

  // Ansicht von der Stadtseite
  // akzent: '' | 'hallen'; achse: Mittelachse gestrichelt; mass: Breite zeigen
  function lpzFassade({ akzent = '', achse = false, mass = false, reel = false } = {}) {
    const G = 330, top = 236;
    let body = '';
    // Bahnsteighalle dahinter: sechs flache Hallendächer
    const w = (X2 - X1) / 6;
    let dach = `M${X1} ${top}`;
    for (let i = 0; i < 6; i++) dach += `Q${r(X1 + (i + 0.5) * w)} ${top - 70} ${r(X1 + (i + 1) * w)} ${top}`;
    body += pfad('t', dach);
    // Hauptbau
    body += `<path class="lf" d="M${X1} ${G}V${top}H${X2}V${G}Z"/>` + pfad('l', `M${X1} ${G}V${top}H${X2}V${G}`);
    let fenster = '';
    for (let x = X1 + 24; x < X2 - 30; x += 34) {
      if (Math.abs(x - 241) < 90 || Math.abs(x - 659) < 90) continue;
      fenster += `M${r(x)} ${top + 26}v34`;
    }
    body += pfad('z', fenster);
    // zwei Eingangshallen
    let hallen = '';
    for (const cx of [241, 659]) {
      const hw = 76, ht = 140;
      hallen += `<path class="lf" d="M${cx - hw} ${G}V${ht}L${cx} ${ht - 34}L${cx + hw} ${ht}V${G}Z"/>`;
      hallen += pfad('l', `M${cx - hw} ${G}V${ht}L${cx} ${ht - 34}L${cx + hw} ${ht}V${G}`);
      hallen += pfad('t', bogen(cx - 46, G - 14, 92, 170));
    }
    body += akzent === 'hallen' ? `<g class="akzent">${hallen}</g>` : hallen;
    if (achse) body += pfad('d', `M450 ${top - 40}V${G + 10}`);
    body += pfad('l', `M20 ${G}H880`);
    let unten = G + 16;
    if (mass && !reel) { body += massH(X1, X2, G + 34, '298 m', 40); unten = G + 92; }
    const oben = 76;
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Draufsicht: vorn das Empfangsgebäude, dahinter der Querbahnsteig, oben die Gleise des Kopfbahnhofs
  function lpzPlan({ reel = false } = {}) {
    const yv = 400, yq = 316, yt = 70;
    const q1 = r(450 - 135 * s), q2 = r(450 + 135 * s);
    let body = '';
    // Gleise: enden am Querbahnsteig
    let gleise = '';
    for (let i = 0; i < 13; i++) {
      const x = q1 + 12 + i * (q2 - q1 - 24) / 12;
      gleise += `M${r(x)} ${yq - 14}V${yt + 30}L${r(450 + (x - 450) * 0.8)} ${yt - 10}`;
    }
    body += pfad('t', gleise);
    // Bahnsteighalle als Umriss
    body += pfad('l', `M${q1} ${yq}V${yt + 40}H${q2}V${yq}`);
    // Querbahnsteig
    const quer = `M${q1} ${yq}H${q2}V${yv}H${q1}Z`;
    body += `<g class="akzent"><path class="lf" d="${quer}"/>${pfad('l', quer)}</g>`;
    // Empfangsgebäude
    body += `<path class="hf" d="M${X1} ${yv}H${X2}V${yv + 50}H${X1}Z"/>`;
    if (!reel) {
      body += text(450, yq + 56, 'Querbahnsteig', 'gross akz', 'text-anchor="middle"');
      body += massH(X1, X2, yv + 80, '298 m', 40);
    }
    const unten = reel ? yv + 66 : yv + 140;
    return svg(900, r(unten - (yt - 30)), `<g transform="translate(0 ${r(-(yt - 30))})">${body}</g>`);
  }

  Object.assign(Zeichnung, { lpzFassade, lpzPlan });
})();
