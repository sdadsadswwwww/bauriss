// Zeichnungen: Allianz Arena, München. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: 258 m lang, 227 m breit, 50 m hoch; Hülle aus rautenförmigen Kissen aus 0,2 mm dünner ETFE-Folie,
// rund 2800 Stück, von Ventilatoren unter Überdruck gehalten. Ohne Maßzahl und nur nach Fotos vereinfacht:
// Umriss als halbe Ellipse, Zahl und Neigung der Rauten, Form des Kissenschnitts.
(function () {
  const { r, svg, pfad, text, massH, massV } = Z;

  // Abschnitt einer Geraden durch (x0, G) mit Richtung (dx, -k) innerhalb der oberen Halbellipse
  function inEllipse(x0, dx, k, cx, G, rx, ry) {
    const a = 1 / (rx * rx) + (k * k) / (ry * ry);
    const b = 2 * dx * (x0 - cx) / (rx * rx);
    const c = (x0 - cx) * (x0 - cx) / (rx * rx) - 1;
    const D = b * b - 4 * a * c;
    if (D <= 0) return '';
    const t1 = (-b - Math.sqrt(D)) / (2 * a), t2 = (-b + Math.sqrt(D)) / (2 * a);
    const ta = Math.max(0, t1), tb = t2;
    if (tb <= ta + 4) return '';
    return `M${r(x0 + dx * ta)} ${r(G - k * ta)}L${r(x0 + dx * tb)} ${r(G - k * tb)}`;
  }

  // beschriftung: 'titel' | 'keine'
  function aaAnsicht({ beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = 3.2, G = 230, cx = 450, rx = r(258 * s / 2), ry = r(50 * s);
    const x1 = r(cx - rx), x2 = r(cx + rx);
    let rauten = '';
    const k = 0.75, step = 46;
    for (let x0 = x1 - 400; x0 < x2 + 400; x0 += step) {
      rauten += inEllipse(x0, 1, k, cx, G, rx, ry) + inEllipse(x0, -1, k, cx, G, rx, ry);
    }
    let body = pfad('z', rauten);
    const huelle = `M${x1} ${G}A${rx} ${ry} 0 0 1 ${x2} ${G}`;
    body += `<g class="akzent">${pfad('l', huelle)}</g>`;
    body += pfad('l', `M20 ${G}H880`);
    body += pfad('t', `M${r(x1 + 30)} ${G - 12}H${r(x2 - 30)}`);
    let unten = G + 20;
    if (zeigen === 'titel') {
      body += massH(x1, x2, G + 34, '258 m', 40);
      unten = G + 90;
    }
    const oben = G - ry - 20;
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Ausschnitt der Hülle: links drei Rautenkissen von vorn, rechts ein Kissen im Schnitt
  function aaKissen({ reel = false } = {}) {
    let body = '';
    const raute = (cx, cy, w, h) => `M${cx} ${cy - h}L${cx + w} ${cy}L${cx} ${cy + h}L${cx - w} ${cy}Z`;
    // Rahmen der Rauten (Stahl) und Kissen
    body += `<path class="lf" d="${raute(130, 200, 100, 125)}"/>`;
    body += `<path class="lf" d="${raute(330, 200, 100, 125)}"/>`;
    body += `<g class="akzent"><path class="lf" d="${raute(230, 325, 100, 125)}"/></g>`;
    // Schnitt: Linse aus zwei Folien, unter Druck gewölbt
    const y0 = 270, xa = 520, xb = 860;
    body += `<g class="akzent">${pfad('l', `M${xa} ${y0}Q${(xa + xb) / 2} ${y0 - 120} ${xb} ${y0}Q${(xa + xb) / 2} ${y0 + 120} ${xa} ${y0}`)}</g>`;
    body += pfad('l', `M${xa - 14} ${y0 - 10}V${y0 + 10}M${xb + 14} ${y0 - 10}V${y0 + 10}`);
    // Luftschlauch von unten
    body += pfad('t', `M${(xa + xb) / 2} ${y0 + 60}V${y0 + 160}M${(xa + xb) / 2 - 10} ${y0 + 90}L${(xa + xb) / 2} ${y0 + 70}L${(xa + xb) / 2 + 10} ${y0 + 90}`);
    if (!reel) {
      body += text(690, y0 + 8, 'Luft', 'gross akz', 'text-anchor="middle"');
      body += text(690, y0 - 100, 'Folie 0,2 mm', '', 'text-anchor="middle"');
      body += text(708, y0 + 196, 'Ventilator', '', 'text-anchor="middle"');
    }
    return svg(900, 520, body);
  }

  Object.assign(Zeichnung, { aaAnsicht, aaKissen });
})();
