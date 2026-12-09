// Zeichnungen: Rendsburger Hochbrücke. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Hauptbrücke 317 m lang, Stützweite über dem Kanal 140 m, lichte Höhe 42 m; Gerberträger, im Freivorbau von beiden
// Ufern errichtet; Schwebefähre unter der Brücke; Schleife nördlich des Kanals, rund 4,5 km lang, kreuzt die eigene Strecke.
// Ohne Maßzahl und nur nach Fotos und Karten vereinfacht: Lage der Fähre, Höhe und Form der Obergurte, Fachwerkteilung, Pfeiler,
// Ufer, Form der Schleife und Lage des Bahnhofs.
(function () {
  const { r, svg, pfad, text, massV, massH } = Z;
  const lf = d => `<path class="lf" d="${d}"/>`;

  // Obergurt: [x, Höhe], Untergurt liegt auf 42 m
  const OBEN = [[-158.5, 50], [-70, 68], [0, 52], [70, 68], [158.5, 50]];
  const ober = x => {
    for (let i = 1; i < OBEN.length; i++) {
      const [x0, h0] = OBEN[i - 1], [x1, h1] = OBEN[i];
      if (x <= x1) return h0 + (h1 - h0) * (x - x0) / (x1 - x0);
    }
    return 50;
  };

  // variante: 'ganz' | 'bau' (Kragarme, Mitte offen) | 'faehre'
  function rbAnsicht({ variante = 'ganz', beschriftung = 'keine', reel = false, s = 2.5 } = {}) {
    const zeigen = !reel && beschriftung === 'mass';
    const oben = 20, g = oben + 68 * s, X = m => r(450 + m * s), Y = h => r(g - h * s);
    let body = '';
    // Kanal und Ufer
    body += `<path class="hs" d="M${X(-55)} ${Y(0)}H${X(55)}V${Y(-6)}H${X(-55)}Z"/>`;
    body += pfad('t', `M${X(-55)} ${Y(0)}H${X(55)}`);
    body += pfad('l', `M${X(-175)} ${Y(4)}H${X(-62)}L${X(-55)} ${Y(-6)}M${X(55)} ${Y(-6)}L${X(62)} ${Y(4)}H${X(175)}`);
    // Pfeiler
    for (const p of [-70, 70]) body += lf(`M${X(p - 6)} ${Y(4)}L${X(p - 2)} ${Y(42)}H${X(p + 2)}L${X(p + 6)} ${Y(4)}Z`);
    for (const p of [-158.5, 158.5]) body += lf(`M${X(p - 3)} ${Y(4)}V${Y(42)}H${X(p + 3)}V${Y(4)}Z`);
    // Fachwerk
    const luecke = variante === 'bau' ? 15 : 0;
    const teil = (a, b) => {
      let d = `M${X(a)} ${Y(42)}H${X(b)}`;
      const n = Math.max(1, Math.round((b - a) / 17.5));
      let ob = `M${X(a)} ${Y(ober(a))}`;
      for (let i = 1; i <= n; i++) ob += `L${X(a + (b - a) * i / n)} ${Y(ober(a + (b - a) * i / n))}`;
      d += ob;
      for (let i = 0; i <= n; i++) {
        const x = a + (b - a) * i / n;
        d += `M${X(x)} ${Y(42)}V${Y(ober(x))}`;
        if (i < n) {
          const x2 = a + (b - a) * (i + 1) / n;
          d += i % 2 ? `M${X(x)} ${Y(42)}L${X(x2)} ${Y(ober(x2))}` : `M${X(x)} ${Y(ober(x))}L${X(x2)} ${Y(42)}`;
        }
      }
      return pfad('l', d);
    };
    if (luecke) {
      body += teil(-158.5, -70) + teil(70, 158.5);
      body += `<g class="akzent">${teil(-70, -luecke)}${teil(luecke, 70)}</g>`;
    } else {
      body += teil(-158.5, 158.5);
    }
    // Schwebefähre: Wagen unter dem Untergurt, Seile, Gondel knapp über dem Wasser
    if (variante === 'faehre') {
      const xf = -25;
      let fa = lf(`M${X(xf - 7)} ${Y(42)}V${Y(40)}H${X(xf + 7)}V${Y(42)}Z`);
      fa += pfad('t', `M${X(xf - 5)} ${Y(40)}L${X(xf - 6)} ${Y(5)}M${X(xf + 5)} ${Y(40)}L${X(xf + 6)} ${Y(5)}M${X(xf)} ${Y(40)}V${Y(5)}`);
      fa += lf(`M${X(xf - 8)} ${Y(5)}V${Y(2)}H${X(xf + 8)}V${Y(5)}Z`);
      body += variante === 'faehre' ? `<g class="akzent">${fa}</g>` : fa;
    }
    let unten = Y(-6) + 20;
    if (zeigen) {
      body += massV(X(25), Y(0), Y(42), '42 m', 1, 40);
      body += massH(X(-70), X(70), Y(-6) + 40, '140 m', 40);
      unten = Y(-6) + 110;
    }
    if (variante === 'faehre' && !reel) {
      body += text(X(-25), Y(-6) + 54, 'Schwebefähre', 'gross akz', 'text-anchor="middle"');
      unten = Y(-6) + 74;
    }
    return svg(900, r(unten), body);
  }

  // Lageplan: Bahnhof, Schleife, Hochbrücke über den Kanal (Norden oben)
  function rbSchleife({ reel = false } = {}) {
    let body = '';
    // Kanal
    body += `<path class="hs" d="M20 430H880V480H20Z"/>` + pfad('l', 'M20 430H880M20 480H880');
    // Bahnhof
    body += lf('M200 360H320V392H200Z');
    // Strecke: vom Bahnhof in die Schleife, über die eigene Strecke hinweg zur Brücke
    body += `<g class="akzent">${pfad('l', 'M320 376C460 376 640 330 640 210C640 90 360 90 360 210C360 300 450 340 450 430')}</g>`;
    body += `<path class="bgl" d="M420 340L470 372"/>`;
    // Brücke über den Kanal und Weiterführung nach Süden
    body += pfad('l', 'M440 430V480M460 430V480') + pfad('l', 'M450 480V560');
    body += pfad('l', 'M80 376H200');
    if (!reel) {
      body += text(260, 340, 'Bahnhof', '', 'text-anchor="middle"');
      body += text(500, 220, 'Schleife', 'gross akz', 'text-anchor="middle"');
      body += text(430, 545, 'Hochbrücke', '', 'text-anchor="end"');
      body += text(860, 466, 'Nord-Ostsee-Kanal', 'hell', 'text-anchor="end"');
    }
    return svg(900, 580, `<g transform="translate(0 -60)">${body}</g>`);
  }

  Object.assign(Zeichnung, { rbAnsicht, rbSchleife });
})();
