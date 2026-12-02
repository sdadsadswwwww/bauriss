// Zeichnungen: Völkerschlachtdenkmal Leipzig. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Höhe 91 m, Fußbreite 126 m, Innenhöhe der Kuppelhalle 68 m, Fundamentplatte 70 × 80 × 2 m, Kern aus
// Stampfbeton, sichtbare Teile aus Granitporphyr, Krypta unter der Ruhmeshalle.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Stufen des Sockels, Breite des Baukörpers, Bogenfeld, Tambour mit den
// Wächterfiguren, Krone, Lage und Form von Krypta und Kuppelhalle im Schnitt.
(function () {
  const { r, svg, pfad, text, boden, massV } = Z;

  const CX = 450;
  let S = 4.4, top = 34, G = top + 91 * S;
  const massstab = (s, t) => { S = s; top = t; G = top + 91 * S; };
  const Y = m => G - m * S;
  const XL = b => CX - (b / 2) * S, XR = b => CX + (b / 2) * S;

  // Umriss von außen: [Höhe, Breite] von unten nach oben
  function umriss() {
    const stufen = [[0, 126], [3, 126], [3, 104], [7, 104], [7, 86], [12, 86]];
    const koerper = [[12, 72], [52, 62], [52, 66], [56, 66], [56, 50], [70, 46], [70, 52], [73, 52], [73, 40], [86, 34], [86, 30], [91, 30]];
    const pkte = [...stufen, ...koerper];
    const links = pkte.map(([h, b]) => [XL(b), Y(h)]);
    const rechts = pkte.slice().reverse().map(([h, b]) => [XR(b), Y(h)]);
    return [...links, ...rechts].map(([x, y], i) => `${i ? 'L' : 'M'}${r(x)} ${r(y)}`).join('') + 'Z';
  }

  function vsdAnsicht({ beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    massstab(zeigen === 'titel' ? 4.4 : 6, 34);
    let body = `<path class="lf" d="${umriss()}"/>` + pfad('l', umriss());
    // Bogenfeld mit dem Relief an der Front
    const bw = 30 * S, bx = CX - bw / 2, bu = Y(14), bo = Y(40);
    body += pfad('t', `M${r(bx)} ${r(bu)}V${r(bo)}A${r(bw / 2)} ${r(bw / 2)} 0 0 1 ${r(bx + bw)} ${r(bo)}V${r(bu)}Z`);
    // Figur im Bogen, stark vereinfacht
    body += pfad('t', `M${CX} ${r(bu)}V${r(Y(30))}M${r(CX - 14)} ${r(Y(24))}H${r(CX + 14)}`);
    // Wächterfiguren am Tambour als senkrechte Pfeiler
    let w = '';
    for (let i = -2; i <= 2; i++) { const x = CX + i * 9 * S; w += `M${r(x)} ${r(Y(57))}V${r(Y(69))}`; }
    body += pfad('t', w);
    // Gesimse
    body += pfad('t', `M${r(XL(70))} ${r(Y(20))}H${r(XL(36))}M${r(XR(36))} ${r(Y(20))}H${r(XR(70))}`);
    // Krone: kleine Zinnen
    let k = '';
    for (let i = -1; i <= 1; i++) { const x = CX + i * 10 * S; k += `M${r(x)} ${r(Y(74))}V${r(Y(85))}`; }
    body += pfad('t', k);
    body += boden(40, 860, G);
    if (zeigen === 'titel') {
      body += massV(XR(126) + 20, Y(91), G, '91 m', 1, 40);
    }
    return svg(900, r(G + 14), body);
  }

  // Schnitt: Betonkern schraffiert, Hohlräume Krypta und Kuppelhalle frei, Fundament darunter
  function vsdSchnitt({ beschriftung = 'bau', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    massstab(6, 34);
    const unten = 2 * S + 10;
    let body = `<path class="hf" d="${umriss()}"/>`;
    // Fundamentplatte (2 m)
    body += `<path class="hf" d="M${r(XL(80))} ${r(G)}V${r(G + 2 * S)}H${r(XR(80))}V${r(G)}Z"/>`;
    // Krypta: niedriges Gewölbe
    const kw = 44 * S;
    body += `<path class="lf" d="M${r(CX - kw / 2)} ${r(Y(5))}V${r(Y(10))}Q${CX} ${r(Y(16))} ${r(CX + kw / 2)} ${r(Y(10))}V${r(Y(5))}Z"/>`;
    // Kuppelhalle bis 68 m innen
    const hw = 40 * S;
    body += `<path class="lf" d="M${r(CX - hw / 2)} ${r(Y(17))}V${r(Y(44))}C${r(CX - hw / 2)} ${r(Y(62))} ${r(CX - 8 * S)} ${r(Y(68))} ${CX} ${r(Y(68))}C${r(CX + 8 * S)} ${r(Y(68))} ${r(CX + hw / 2)} ${r(Y(62))} ${r(CX + hw / 2)} ${r(Y(44))}V${r(Y(17))}Z"/>`;
    body += pfad('l', umriss());
    if (zeigen === 'bau') {
      // Mantel aus Granitporphyr als gelbe Außenlinie
      body += pfad('a', umriss());
      body += text(40, Y(78), 'Beton', 'gross', '');
      body += pfad('t', `M170 ${r(Y(78) - 12)}L${r(XL(64) + 14)} ${r(Y(46))}`);
      body += text(880, Y(86), 'Granitporphyr', 'gross akz', 'text-anchor="end"');
      body += pfad('t', `M${r(880 - 160)} ${r(Y(86) + 12)}L${r(XR(48) + 2)} ${r(Y(63))}`);
    }
    if (zeigen === 'innen') {
      body += `<g class="akzent"><path class="lf" d="M${r(CX - kw / 2)} ${r(Y(5))}V${r(Y(10))}Q${CX} ${r(Y(16))} ${r(CX + kw / 2)} ${r(Y(10))}V${r(Y(5))}Z"/></g>`;
      body += text(40, Y(40), 'Krypta', 'gross akz', '');
      body += pfad('t', `M110 ${r(Y(40) + 12)}L${r(CX - kw / 2 + 30)} ${r(Y(9))}`);
      body += text(880, Y(80), 'Ruhmeshalle', 'gross', 'text-anchor="end"');
      body += pfad('t', `M${r(880 - 130)} ${r(Y(80) + 12)}L${r(CX + 40)} ${r(Y(50))}`);
    }
    if (zeigen === 'keine' || zeigen === 'bau' || zeigen === 'innen') body += boden(40, 860, G);
    return svg(900, r(G + unten), body);
  }

  Object.assign(Zeichnung, { vsdAnsicht, vsdSchnitt });
})();
