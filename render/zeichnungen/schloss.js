// Zeichnungen: Berliner Schloss / Humboldt Forum. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Kuppel über dem Westportal (Eosanderportal), 70 m hoch; drei barocke Außenfassaden und drei Seiten des Schlüterhofs
// rekonstruiert, Spreeseite modern; Schlüterhof 50 × 80 m.
// Ohne Maßzahl und nur nach Fotos und Plänen vereinfacht: Länge und Höhe des Baukörpers, Geschossteilung, Portal, Form der
// Kuppel, Lage und Größe der Höfe.
(function () {
  const { r, svg, pfad, text, boden } = Z;
  const lf = d => `<path class="lf" d="${d}"/>`;

  // Westansicht mit Portal und Kuppel. akzent: 'keine' | 'kuppel' | 'fassade'; weg: gestrichelt (gesprengt)
  function hfAnsicht({ akzent = 'keine', weg = false, reel = false, s = 4.4 } = {}) {
    const g = 20 + 70 * s, X = m => r(450 + m * s), Y = h => r(g - h * s);
    // Baukörper mit Gesims und Geschosslinien
    let bau = lf(`M${X(-95)} ${Y(0)}V${Y(31)}H${X(95)}V${Y(0)}Z`);
    let li = `M${X(-95)} ${Y(10)}H${X(-14)}M${X(14)} ${Y(10)}H${X(95)}M${X(-95)} ${Y(20)}H${X(-14)}M${X(14)} ${Y(20)}H${X(95)}`;
    for (let x = -85; x <= 85; x += 10) if (Math.abs(x) > 18) li += `M${X(x)} ${Y(2)}V${Y(28)}`;
    bau += pfad('t', li);
    // Portal: Risalit mit großem Bogen
    let portal = lf(`M${X(-14)} ${Y(0)}V${Y(38)}H${X(14)}V${Y(0)}Z`);
    portal += pfad('l', `M${X(-5)} ${Y(0)}V${Y(16)}A${r(5 * s)} ${r(5 * s)} 0 0 1 ${X(5)} ${Y(16)}V${Y(0)}`);
    portal += pfad('t', `M${X(-11)} ${Y(2)}V${Y(34)}M${X(-8)} ${Y(2)}V${Y(34)}M${X(8)} ${Y(2)}V${Y(34)}M${X(11)} ${Y(2)}V${Y(34)}`);
    // Kuppel: Tambour, Kuppelschale, Laterne, Kreuz
    let kuppel = lf(`M${X(-9)} ${Y(38)}V${Y(50)}H${X(9)}V${Y(38)}Z`);
    kuppel += pfad('t', `M${X(-4.5)} ${Y(40)}V${Y(48)}M${X(0)} ${Y(40)}V${Y(48)}M${X(4.5)} ${Y(40)}V${Y(48)}`);
    kuppel += lf(`M${X(-9.5)} ${Y(50)}C${X(-9.5)} ${Y(58)} ${X(-4)} ${Y(62)} ${X(-2)} ${Y(62)}H${X(2)}C${X(4)} ${Y(62)} ${X(9.5)} ${Y(58)} ${X(9.5)} ${Y(50)}Z`);
    kuppel += lf(`M${X(-1.6)} ${Y(62)}V${Y(66)}H${X(1.6)}V${Y(62)}Z`);
    kuppel += pfad('l', `M${X(0)} ${Y(66)}V${Y(70)}M${X(-1.3)} ${Y(68.6)}H${X(1.3)}`);
    let body = (akzent === 'fassade' ? `<g class="akzent">${bau}${portal}</g>` : bau + portal)
      + (akzent === 'kuppel' ? `<g class="akzent">${kuppel}</g>` : kuppel);
    if (weg) body = `<g class="geplant">${body}</g>`;
    body += boden(20, 880, g);
    return svg(900, r(g + 20), body);
  }

  // Grundriss: drei barocke Außenseiten (gelb), moderne Spreeseite, zwei Höfe
  function hfGrundriss({ reel = false } = {}) {
    const o = 40;
    let body = '';
    body += lf(`M80 ${o + 40}H800V${o + 420}H80Z`);
    body += `<path class="hf" d="M140 ${o + 100}H400V${o + 360}H140Z"/>`;
    body += lf(`M490 ${o + 120}H770V${o + 340}H490Z`);
    body += pfad('t', `M400 ${o + 200}H490M400 ${o + 260}H490`);
    body += `<g class="akzent">${pfad('l', `M800 ${o + 40}H80V${o + 420}H800`)}${pfad('l', `M490 ${o + 340}V${o + 120}H770V${o + 340}`)}</g>`;
    body += pfad('l', `M800 ${o + 40}V${o + 420}`);
    if (!reel) {
      body += text(440, o + 20, 'barocke Fassaden', 'gross akz', 'text-anchor="middle"');
      body += text(630, o + 240, 'Schlüterhof', '', 'text-anchor="middle"');
      body += text(270, o + 240, 'Foyer', '', 'text-anchor="middle"');
      body += text(800, o + 470, 'Spreeseite modern', '', 'text-anchor="end"');
    }
    return svg(900, o + 500, `<g transform="translate(0 0)">${body}</g>`);
  }

  Object.assign(Zeichnung, { hfAnsicht, hfGrundriss });
})();
