// Zeichnungen: Alhambra. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt (Wikipedia, HISTORY, Patronato de la Alhambra): Anlage etwa 740 m lang und bis 220 m breit; Alcazaba als Bollwerk
// im Westen; Paläste der Nasriden; Palast Karls V. mitten in der Anlage, nie fertiggestellt; Löwenbrunnen mit zwölf Löwen
// und zwölfeckiger Schale.
// Ohne Maßzahl und nur nach Plänen und Fotos vereinfacht: Umriss, Lage und Größe der Teile, Form der Löwen und der Schale.
(function () {
  const { r, svg, pfad, text, kreis } = Z;

  // Grundriss, Norden oben. akzent: 'keine' | 'alcazaba' | 'palaeste' | 'karl'
  function alGrundriss({ akzent = 'keine', reel = false } = {}) {
    const s = 1.1, x0 = 40, y0 = 90;
    const X = m => r(x0 + m * s), Y = m => r(y0 + m * s);
    const poly = pts => pts.map(([x, y], i) => (i ? 'L' : 'M') + X(x) + ' ' + Y(y)).join('') + 'Z';
    let body = `<path class="lf" d="${poly([[0, 110], [60, 40], [200, 20], [400, 0], [560, 30], [740, 70], [720, 150], [560, 200], [380, 220], [200, 200], [60, 170]])}"/>`;
    // Türme auf der Mauer, ausgedünnt
    let tu = '';
    for (const [x, y] of [[200, 20], [300, 10], [400, 0], [480, 15], [560, 30], [650, 50], [720, 150], [640, 175], [560, 200], [470, 210], [380, 220], [290, 210], [200, 200], [130, 185]]) tu += `M${X(x - 5)} ${Y(y - 5)}h${r(10 * s)}v${r(10 * s)}h${r(-10 * s)}Z`;
    body += pfad('t', tu);
    const teil = (name, d) => akzent === name ? `<g class="akzent">${d}</g>` : d;
    body += teil('alcazaba', `<path class="lf" d="${poly([[12, 110], [62, 46], [140, 36], [150, 150], [72, 164]])}"/>`);
    body += teil('palaeste', `<path class="lf" d="${poly([[220, 28], [272, 24], [272, 92], [220, 92]])}"/><path class="lf" d="${poly([[282, 36], [340, 36], [340, 88], [282, 88]])}"/><path class="lf" d="${poly([[350, 30], [392, 26], [392, 70], [350, 70]])}"/>`);
    body += teil('karl', `<path class="lf" d="${poly([[250, 110], [313, 110], [313, 173], [250, 173]])}"/>` + pfad('l', kreis(X(281.5), Y(141.5), r(15 * s))));
    let oben = Y(0) - 20, unten = Y(220) + 20;
    if (!reel) {
      if (akzent === 'alcazaba') {
        body += text(X(20), Y(0) - 40, 'Alcazaba', 'gross akz', 'text-anchor="start"');
        body += pfad('t', `M${X(60)} ${Y(0) - 30}L${X(90)} ${Y(60)}`);
        oben = Y(0) - 90;
      }
      if (akzent === 'palaeste') {
        body += text(X(306), Y(0) - 40, 'Paläste der Nasriden', 'gross akz', 'text-anchor="middle"');
        body += pfad('t', `M${X(306)} ${Y(0) - 30}V${Y(34)}`);
        oben = Y(0) - 90;
      }
      if (akzent === 'karl') {
        body += text(X(281.5), Y(220) + 60, 'Palast Karls V.', 'gross akz', 'text-anchor="middle"');
        body += pfad('t', `M${X(281.5)} ${Y(220) + 24}V${Y(175)}`);
        unten = Y(220) + 80;
      }
    }
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Löwenbrunnen von der Seite: Schale auf Säule, davor fünf der zwölf Löwen
  function alBrunnen({ reel = false } = {}) {
    let body = '';
    body += `<path class="lf" d="M150 400H750V420H150Z"/>`;
    // Säule und Schale
    body += `<path class="lf" d="M425 250H475V380H425Z"/>`;
    body += `<g class="akzent"><path class="lf" d="M260 200H640L590 250H310Z"/></g>`;
    body += pfad('d', 'M450 196V120M450 120C430 140 410 160 395 196M450 120C470 140 490 160 505 196');
    // Löwen
    let lw = '';
    for (let i = 0; i < 5; i++) {
      const x = 170 + i * 120;
      lw += `<path class="lf" d="M${x} 400V340C${x} 322 ${x + 12} 312 ${x + 30} 310H${x + 68}V400Z"/>`;
      lw += `<path class="lf" d="${kreis(x + 74, 300, 24)}"/>`;
      lw += pfad('t', `M${x + 14} 400V380M${x + 54} 400V380`);
    }
    body += lw;
    body += pfad('l', 'M120 420H780');
    let oben = 100;
    if (!reel) {
      body += text(700, 160, 'Schale', 'gross akz', 'text-anchor="start"');
      body += pfad('t', 'M694 152L630 205');
      body += text(40, 250, '12 Löwen', 'gross akz', 'text-anchor="start"');
      body += pfad('t', 'M120 262L176 322');
    }
    return svg(900, 340, `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  Object.assign(Zeichnung, { alGrundriss, alBrunnen });
})();
