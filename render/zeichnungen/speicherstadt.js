// Zeichnungen: Speicherstadt Hamburg. Schematisch, nicht maßstäblich.
// Belegt: Speicher auf rund 3,5 Millionen Holzpfählen, bis zu 12 m tief; jeder Speicher mit einer Seite am Fleet und einer
// an der Straße; Winde am Giebel; Waren auf fünf Böden übereinander, der untere Boden nicht zum Lagern (Sturmflut);
// Lage auf den früheren Elbinseln Kehrwieder (Westen) und Wandrahm (Osten), rund 1,5 km lang und 150 bis 250 m breit,
// im Norden vom Zollkanal begrenzt, dahinter die Altstadt.
// Ohne Maßzahl und nur nach Fotos vereinfacht: Höhe, Giebel und Türme der Speicher, Lage der Blöcke und Fleete,
// Form der Schute, Zahl der Pfähle in der Zeichnung.
(function () {
  const { r, svg, pfad, text, kreis } = Z;

  // Wasser: einige blasse waagrechte Striche
  function wasser(x1, x2, y1, y2, schritt = 26) {
    let d = '';
    let i = 0;
    for (let y = y1; y <= y2; y += schritt, i++) {
      const v = i % 2 ? 30 : 0;
      for (let x = x1 + 10 + v; x < x2 - 40; x += 90) d += `M${r(x)} ${r(y)}h44`;
    }
    return pfad('z', d);
  }

  // Treppengiebel: Fuß bei y, Breite w, Höhe h, drei Stufen je Seite
  function treppengiebel(x, y, w, h) {
    const st = 3, sx = w / (2 * st + 1), sy = h / (st + 1);
    let d = `M${r(x)} ${r(y)}`;
    let cx = x, cy = y;
    for (let i = 0; i < st; i++) { cy -= sy; d += `V${r(cy)}`; cx += sx; d += `H${r(cx)}`; }
    cy -= sy; d += `V${r(cy)}`; cx += sx; d += `H${r(cx)}`;
    for (let i = 0; i < st; i++) { d += `V${r(cy + sy)}`; cy += sy; cx += sx; d += `H${r(cx)}`; }
    d += `V${r(y)}`;
    return d;
  }

  // Ein Speicherblock in der Ansicht vom Fleet: Traufe bei yT, Sockel bei yS
  function block(x, w, yT, yS, giebel) {
    let l = `M${r(x)} ${r(yS)}V${r(yT)}`;
    let t = '';
    // Giebel (Zwerchhäuser) auf der Traufe
    for (const [gx, gw, gh] of giebel) l += treppengiebel(gx, yT, gw, gh);
    l += `M${r(x)} ${r(yT)}H${r(x + w)}V${r(yS)}`;
    // Lukenachsen unter den Giebeln: schmale Türen übereinander
    for (const [gx, gw] of giebel) {
      const cx = gx + gw / 2;
      for (let y = yT + 22; y < yS - 40; y += 46) t += `M${r(cx - 9)} ${r(y + 30)}V${r(y)}H${r(cx + 9)}V${r(y + 30)}`;
    }
    // Geschossbänder
    for (let y = yT + 46 * 2; y < yS - 20; y += 92) t += `M${r(x + 8)} ${r(y)}H${r(x + w - 8)}`;
    return { l, t };
  }

  function schute(x, y, w) {
    return `M${r(x)} ${r(y - 18)}H${r(x + w)}L${r(x + w - 22)} ${r(y + 6)}H${r(x + 18)}Z`;
  }

  // Ansicht einer Speicherzeile vom Fleet aus
  // beschriftung: 'titel' | 'keine'
  function ssAnsicht({ beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const yS = 330, yW = 352;
    let l = '', t = '';
    const bloecke = [
      [30, 300, 120, [[60, 70, 70], [200, 70, 70]]],
      [330, 300, 104, [[360, 70, 70], [500, 70, 70]]],
      [630, 250, 120, [[655, 70, 70], [785, 70, 70]]],
    ];
    for (const [x, w, yT, g] of bloecke) {
      const b = block(x, w, yT, yS, g);
      l += b.l; t += b.t;
    }
    // Turm am mittleren Block
    const tx = 600, tw = 40;
    l += `M${tx} 104V44H${tx + tw}V104M${tx - 4} 44L${tx + tw / 2} -6L${tx + tw + 4} 44`;
    let body = `<path class="lf" d="M30 ${yS}V120H330V104H630V120H880V${yS}Z"/>`;
    body += pfad('l', l) + pfad('t', t);
    // Fleet davor
    body += pfad('l', `M20 ${yS}H880`);
    body += wasser(20, 880, yW + 10, yW + 36, 26);
    body += `<g class="akzent">${pfad('lf', schute(380, yW + 6, 190))}</g>`;
    let h = yW + 56;
    if (zeigen === 'titel') {
      body += text(60, yW + 76, 'Fleet', 'gross hell');
      h = yW + 86;
    }
    return svg(900, h, `<g transform="translate(0 10)">${body}</g>`);
  }

  // Lageplan, schematisch: Altstadt, Zollkanal, die Insel mit den Speichern, Hafen
  // modus: 'speicher' | 'abriss'
  function ssKarte({ modus = 'speicher', reel = false } = {}) {
    let body = '';
    // Altstadt als Schraffur, darunter der Zollkanal
    body += pfad('hs', 'M20 20H880V130H20Z');
    body += pfad('l', 'M20 130H880');
    // Insel: rund 1,5 km lang, 150 bis 250 m breit (schematisch); Nordufer = Südufer des Zollkanals
    const yo = 210, yu = x => 372 - ((x - 40) / 820) * 24;
    body += pfad('l', `M40 ${yo}H860L860 ${r(yu(860))}L40 ${r(yu(40))}Z`);
    if (modus === 'abriss') {
      // viele kleine Häuser, ausgespart unter den Namen
      const frei = [[70, 244, 346, 318], [518, 244, 762, 318]];
      let d = '';
      for (let x = 58; x + 18 < 846; x += 28) {
        for (let y = 224; y + 16 < yu(x + 18) - 10; y += 26) {
          if (frei.some(([a, b, c, e]) => x + 18 > a && x < c && y + 16 > b && y < e)) continue;
          d += `M${x} ${y}h18v16h-18Z`;
        }
      }
      body += pfad('t', d);
    } else {
      // Speicherblöcke in zwei Reihen, dazwischen ein Fleet
      let d = '';
      for (let x = 64; x < 820; x += 132) {
        d += `M${x} 228H${x + 110}V270H${x}Z`;
        d += `M${x} 300H${x + 110}V334H${x}Z`;
      }
      body += `<g class="akzent">${pfad('lf', d)}</g>`;
      body += pfad('t', 'M40 285H860');
    }
    // Hafen im Süden
    body += wasser(20, 880, 396, 440, 30);
    if (!reel) {
      body += text(450, 90, 'Altstadt', 'gross hell', 'text-anchor="middle"');
      body += text(450, 182, 'Zollkanal', '', 'text-anchor="middle"');
      if (modus === 'abriss') {
        body += `<rect class="platte" x="84" y="254" width="248" height="54" rx="6"/>` + text(208, 294, 'Kehrwieder', 'gross', 'text-anchor="middle"');
        body += `<rect class="platte" x="532" y="254" width="216" height="54" rx="6"/>` + text(640, 294, 'Wandrahm', 'gross', 'text-anchor="middle"');
      }
      body += text(450, 432, 'Hafen', 'gross hell', 'text-anchor="middle"');
    }
    return svg(900, 460, body);
  }

  // Querschnitt durch einen Speicher: links das Fleet, rechts die Straße, darunter die Pfähle
  // beschriftung: 'pfaehle' | 'winde' | 'keine'
  function ssSchnitt({ beschriftung = 'pfaehle', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const s = 11; // Pixel pro Meter, nur für die Pfähle maßgeblich
    const xL = 330, xR = 620, yTr = 70, yStr = 330, yFu = 400;
    const yW = 352, yFS = 410; // Wasserspiegel, Fleetsohle
    let body = '';
    // Haus
    const haus = `M${xL} ${yFu}V${yTr}L${(xL + xR) / 2} 18L${xR} ${yTr}V${yFu}Z`;
    body += `<path class="lf" d="${haus}"/>`;
    // Böden übereinander (Zahl schematisch)
    let t = '';
    const hB = (yStr - yTr) / 5;
    for (let i = 1; i < 5; i++) t += `M${xL} ${r(yStr - i * hB)}H${xR}`;
    t += `M${xL} ${yStr}H${xR}`;
    // Stützen in der Mitte
    t += `M${(xL + xR) / 2} ${yTr}V${yStr}`;
    body += pfad('t', t);
    body += pfad('l', haus);
    // Fleet links: Wasser bis an die Hauswand
    body += pfad('l', `M20 ${yFS}H${xL}`);
    body += wasser(30, xL, yW, yFS - 20, 26);
    body += pfad('t', `M20 ${yW}H${xL}`);
    const sch = schute(80, yW + 4, 220);
    // Winde am Giebel mit Seil zur Schute
    const winde = `M${xL} ${yTr + 6}H${xL - 60}V${yTr + 22}` + `M${xL - 54} ${yTr + 22}V${yW - 14}`;
    if (zeigen === 'winde') {
      body += `<g class="akzent">${pfad('lf', sch)}</g>` + pfad('a', winde);
    } else {
      body += pfad('lf', sch) + pfad('l', winde);
    }
    // Straße rechts
    body += pfad('l', `M${xR} ${yStr}H880`);
    // Grund und Pfähle
    let gr = '';
    for (let x = 30; x < 880; x += 14) gr += `M${x} ${yFu + 14 + 12 * s}l-8 9`;
    body += pfad('t', gr);
    let p = '';
    const yP2 = yFu + 12 * s;
    for (let x = xL + 16; x <= xR - 10; x += 28) p += `M${x} ${yFu}V${r(yP2)}`;
    body += pfad(zeigen === 'pfaehle' || zeigen === 'keine' ? 'a' : 't', p);
    if (zeigen === 'pfaehle') {
      body += Z.massV(xR + 40, yFu, yP2, '12 m', 1, 40);
      body += text(60, yFu + 90, 'Holzpfähle', 'gross akz');
      body += pfad('t', `M${60 + 250} ${yFu + 78}H${xL + 2}`);
      body += text(40, yFS - 20 - 120, 'Fleet', 'gross hell');
      body += text(760, yStr - 24, 'Straße', 'gross', 'text-anchor="middle"');
    }
    if (zeigen === 'winde') {
      body += text(xL - 80, 46, 'Winde', 'gross akz', 'text-anchor="end"');
      body += text(40, yFS + 50, 'Fleet', 'gross');
      body += text(760, yStr - 24, 'Straße', 'gross', 'text-anchor="middle"');
    }
    const h = yP2 + 34;
    return svg(900, r(h), body);
  }

  Object.assign(Zeichnung, { ssAnsicht, ssKarte, ssSchnitt });
})();
