// Zeichnungen: Walchenseekraftwerk bei Kochel am See. Höhen in Metern über NHN; schematisch, stark überhöht.
// Belegt: Walchensee 801 m, Kochelsee 600 m, Höhenunterschied rund 200 m; Einlauf bei Urfeld 10 m unter dem Seespiegel;
// Stollen 1200 m lang durch den Kesselberg zum Wasserschloss hoch über dem Kraftwerk; sechs Rohre hinab zum
// Maschinenhaus, das seitlich versetzt steht, sodass die Rohre vor ihm einen Knick machen; Auslauf in den Kochelsee.
// Ohne Maßzahl und nur nach Fotos und Karten vereinfacht: Form und Höhe des Kesselbergs, Lage des Wasserschlosses
// am Hang, Neigung der Rohrbahn, Größe und Form von Wasserschloss und Maschinenhaus, Länge der Seen in der Waagrechten.
(function () {
  const { r, svg, pfad, text, boden, massV } = Z;

  // Längsschnitt: links der Walchensee, rechts der Kochelsee; Höhe -> y
  let K = 1;
  const TOP = 1000;
  const Y = h => r((TOP - h) * K);
  // Gelände [x, Höhe] vom Walchensee über den Kesselberg zum Kochelsee
  const GEL = [[20, 801], [300, 801], [340, 870], [395, 940], [445, 905], [490, 830], [690, 606], [700, 600], [880, 600]];
  const zug = pts => pts.map(([x, h], i) => `${i ? 'L' : 'M'}${x} ${Y(h)}`).join('');

  // beschriftung: 'titel' | 'idee' | 'stollen' | 'heute' | 'keine'
  function wkSchnitt({ beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    K = zeigen === 'titel' ? 0.95 : 1.12;
    const BASIS = 545;
    const oben = Y(940) - (zeigen === 'keine' ? 24 : 70);
    const unten = Y(BASIS) + 12;
    let body = '';
    // Erdreich
    body += `<path class="hf" d="${zug(GEL)}L880 ${Y(BASIS)}L20 ${Y(BASIS)}Z"/>`;
    // Seen: Wasser in Blattfarbe über dem Grund
    body += `<path class="lf" d="M20 ${Y(801)}H300L284 ${Y(772)}Q160 ${Y(740)} 20 ${Y(760)}Z"/>`;
    body += `<path class="lf" d="M720 ${Y(600)}H880V${Y(572)}Q790 ${Y(566)} 736 ${Y(586)}Z"/>`;
    body += pfad('l', zug(GEL));
    // Wellen
    body += pfad('z', `M70 ${Y(801) + 22}q10 -7 20 0t20 0M170 ${Y(801) + 30}q10 -7 20 0t20 0M790 ${Y(600) + 14}q10 -7 20 0t20 0`);
    // Stollen vom Einlauf (10 m unter dem Spiegel) zum Wasserschloss
    const sy = Y(791), wx = 482;
    const stollen = `M286 ${sy}L${wx} ${Y(800)}`;
    // Wasserschloss: Turm am Hang
    const ws = `M${wx - 16} ${Y(800)}V${Y(850)}H${wx + 18}V${Y(820)}`;
    // Rohre hinab zum Maschinenhaus
    const rohr = `M${wx + 10} ${Y(808)}L668 ${Y(618)}`;
    const haus = `M660 ${Y(600)}V${Y(630)}L672 ${Y(640)}H716L728 ${Y(630)}V${Y(600)}Z`;
    const akzentStollen = zeigen === 'stollen';
    const akzentHaus = zeigen === 'heute' || zeigen === 'idee';
    body += pfad('bgl', stollen) + pfad(akzentStollen ? 'a' : 'l', stollen);
    body += `<path class="lf" d="${ws}Z"/>`;
    body += pfad('bgl', rohr) + pfad('a', rohr);
    body += akzentHaus ? `<g class="akzent"><path class="lf" d="${haus}"/></g>` : `<path class="lf" d="${haus}"/>`;
    // Auslauf in den Kochelsee
    body += pfad('t', `M728 ${Y(604)}H746`);

    if (zeigen === 'titel') {
      body += text(40, Y(801) - 26, 'Walchensee', 'gross');
      body += text(860, Y(720), 'Kochelsee', 'gross', 'text-anchor="end"');
      body += pfad('t', `M820 ${Y(720) + 12}V${Y(600) - 8}`);
    }
    if (zeigen === 'idee') {
      body += text(40, Y(801) - 26, 'Walchensee', 'gross');
      body += `<rect class="platte" x="590" y="${Y(830)}" width="250" height="56" rx="6"/>`;
      body += text(715, Y(830) + 42, 'Kraftwerk', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M700 ${Y(830) + 56}V${Y(640) - 6}`);
    }
    if (zeigen === 'stollen') {
      body += `<rect class="platte" x="40" y="${Y(700) - 44}" width="380" height="56" rx="6"/>`;
      body += text(230, Y(700) - 2, 'Stollen 1200 m', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M330 ${Y(700) - 44}L370 ${Y(791) + 8}`);
      body += text(540, Y(940) - 20, 'Wasserschloss', 'gross', '');
      body += pfad('t', `M560 ${Y(940) - 8}L${wx + 8} ${Y(850) - 6}`);
    }
    if (zeigen === 'heute') {
      body += text(40, Y(801) - 26, 'Walchensee', 'gross');
      body += `<rect class="platte" x="530" y="${Y(870)}" width="350" height="56" rx="6"/>`;
      body += text(705, Y(870) + 42, 'Maschinenhaus', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M700 ${Y(870) + 56}V${Y(640) - 6}`);
    }
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Draufsicht auf die Rohrbahn: oben das Wasserschloss, sechs Rohre hangabwärts, unten der Knick zum seitlich
  // versetzten Maschinenhaus
  function wkRohre({ reel = false } = {}) {
    const H = 540;
    let body = '';
    // Wasserschloss
    // Maschinenhaus links unten, quer zum Hang
    const haus = 'M60 420H420V500H60Z';
    // sechs Rohre: gerade hinab, dann Knick nach links ins Haus
    let rohre = '';
    for (let i = 0; i < 6; i++) {
      const x = 395 + i * 30;
      const yk = 300 + i * 14;
      const xe = 120 + i * 52;
      rohre += `M${x} 120V${yk}L${xe} 420`;
    }
    body += pfad('bgl', rohre) + pfad('a', rohre);
    body += `<path class="lf" d="M380 40H560V120H380Z"/>`;
    body += pfad('t', 'M380 80H560');
    body += `<path class="lf" d="${haus}"/>`;
    body += pfad('t', 'M80 460H400');
    if (!reel) {
      body += text(580, 94, 'Wasserschloss', 'gross', '');
      body += `<rect class="platte" x="620" y="210" width="220" height="56" rx="6"/>`;
      body += text(730, 252, '6 Rohre', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', 'M620 238H556');
      body += `<rect class="platte" x="470" y="432" width="370" height="56" rx="6"/>`;
      body += text(655, 474, 'Maschinenhaus', 'gross', 'text-anchor="middle"');
      body += pfad('t', 'M470 460H424');
    }
    return svg(900, H, body);
  }

  Object.assign(Zeichnung, { wkSchnitt, wkRohre });
})();
