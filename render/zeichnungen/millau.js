// Zeichnungen: Viaduc de Millau über das Tal des Tarn. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: Länge 2460 m, Endfelder 204 m, sechs Innenfelder 342 m, sieben Pfeiler, höchster Pfeiler (P2) 245 m,
// größte Höhe bis zur Mastspitze 343 m, Fahrbahn bis zu 270 m über dem Tarn; Eiffelturm 330 m.
// Fahrbahn von beiden Hängen aus vorgeschoben, auf Hilfsstützen, Pylone danach aufgesetzt; Mautstelle nördlich der Brücke.
// Ohne Maßzahl und nur nach Fotos und Karten vereinfacht: Höhen der übrigen Pfeiler, Talprofil, Lage des Tarn,
// Form der Pfeilerköpfe und Masten, Zahl der Seile (ausgedünnt), Umriss des Eiffelturms, Lage der Orte an der A75.
(function () {
  const { r, svg, pfad, text, kreis, boden, massV } = Z;

  const LANG = 2460, FELD = 342, END = 204, MAST = 94;
  const PF = [0, 1, 2, 3, 4, 5, 6].map(i => END + i * FELD);
  // Pfeilerhöhen bis Unterkante Fahrbahn (P2 belegt, übrige nach Fotos geschätzt)
  const PH = [94, 245, 221, 144, 136, 112, 78];
  const TARN = 700;
  // Gelände unter der Fahrbahn in Metern (0 = Fahrbahn, positiv = tiefer)
  const GP = [[-120, -40], [0, 0], [PF[0], 98], [PF[1], 249], [TARN, 270], [PF[2], 225], [PF[3], 148], [PF[4], 140],
    [PF[5], 116], [PF[6], 82], [LANG, 0], [LANG + 120, -40]];
  const tiefe = x => {
    for (let i = 1; i < GP.length; i++) {
      const [a, ha] = GP[i - 1], [b, hb] = GP[i];
      if (x <= b) return ha + ((hb - ha) * (x - a)) / (b - a);
    }
    return GP[GP.length - 1][1];
  };

  // Ansicht der ganzen Brücke oder eines Ausschnitts.
  // beschriftung: 'titel' | 'tal' | 'bau' | 'keine'; von/bis: gezeigter Abschnitt in Metern
  function millauAnsicht({ beschriftung = 'titel', von = -60, bis = LANG + 60, reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const bau = beschriftung === 'bau';
    const s = 860 / (bis - von);
    const oben = zeigen === 'keine' ? 24 : (zeigen === 'titel' ? 110 : (zeigen === 'tal' ? 30 : 110));
    const X = m => 20 + (m - von) * s, Y = d => oben + (MAST + d) * s;
    const unten = zeigen === 'tal' ? Y(270) + 84 : Y(285) + 10;
    let body = '';
    // Gelände
    let gl = '';
    for (let x = von - 10; x <= bis + 10; x += 10) gl += `${gl ? 'L' : 'M'}${r(X(x))} ${r(Y(tiefe(x)))}`;
    body += `<path class="hs" d="${gl}L${r(X(bis + 10))} ${r(unten)}L${r(X(von - 10))} ${r(unten)}Z"/>` + pfad('l', gl);
    // Tarn
    body += pfad('t', `M${r(X(TARN) - 18)} ${r(Y(270) - 5)}q6 -5 12 0t12 0t12 0`);
    // Pfeiler: verjüngt, oben gespalten
    let pf = '';
    for (let i = 0; i < 7; i++) {
      const x = PF[i], fuss = tiefe(x), wf = 8.5 + (PH[i] / 245) * 4, wk = 8;
      pf += `M${r(X(x - wf))} ${r(Y(fuss))}L${r(X(x - wk))} ${r(Y(4))}H${r(X(x + wk))}L${r(X(x + wf))} ${r(Y(fuss))}Z`;
    }
    body += `<path class="lf" d="${pf}"/>`;
    if (s > 0.6) {
      let spalt = '';
      for (const x of PF) spalt += `M${r(X(x))} ${r(Y(4))}V${r(Y(94))}`;
      body += pfad('t', spalt);
    }
    // Fahrbahn
    const luecke = bau ? [PF[1] + 150, PF[1] + 190] : null;
    let fb = '';
    if (luecke) fb = `M${r(X(0))} ${r(Y(0))}H${r(X(luecke[0]))}M${r(X(luecke[1]))} ${r(Y(0))}H${r(X(LANG))}`;
    else fb = `M${r(X(0))} ${r(Y(0))}H${r(X(LANG))}`;
    const fbDick = `<path class="lf" d="${luecke
      ? `M${r(X(0))} ${r(Y(0))}H${r(X(luecke[0]))}V${r(Y(4))}H${r(X(0))}ZM${r(X(luecke[1]))} ${r(Y(0))}H${r(X(LANG))}V${r(Y(4))}H${r(X(luecke[1]))}Z`
      : `M${r(X(0))} ${r(Y(0))}H${r(X(LANG))}V${r(Y(4))}H${r(X(0))}Z`}"/>`;
    body += fbDick;
    if (zeigen === 'titel' || zeigen === 'keine' && !bau) body += pfad('a', fb);
    else if (bau) body += pfad('a', fb);
    else body += pfad('l', fb);
    // Hilfsstützen beim Vorschub: je eine in der Mitte der Innenfelder
    if (bau) {
      let hs = '';
      for (let i = 0; i < 6; i++) {
        const x = PF[i] + FELD / 2;
        if (x > luecke[0] - 20 && x < luecke[1] + 20) continue;
        hs += `M${r(X(x - 4))} ${r(Y(tiefe(x)))}L${r(X(x - 3))} ${r(Y(4))}M${r(X(x + 4))} ${r(Y(tiefe(x)))}L${r(X(x + 3))} ${r(Y(4))}`;
      }
      body += pfad('t', hs);
      // Pfeilspitzen: die beiden Hälften fahren aufeinander zu
      const ya = Y(0) - 14;
      body += pfad('a', `M${r(X(luecke[0]) - 30)} ${r(ya)}h22l-8 -7M${r(X(luecke[0]) - 8)} ${r(ya)}l-8 7`);
      body += pfad('a', `M${r(X(luecke[1]) + 30)} ${r(ya)}h-22l8 -7M${r(X(luecke[1]) + 8)} ${r(ya)}l8 7`);
    } else {
      // Masten und Seile
      let m = '', seile = '';
      for (const x of PF) {
        const top = Y(-MAST), gab = Y(-34);
        m += `M${r(X(x))} ${r(top)}V${r(gab)}L${r(X(x - 8))} ${r(Y(0))}M${r(X(x))} ${r(gab)}L${r(X(x + 8))} ${r(Y(0))}`;
        for (const k of [1, 2, 3]) {
          const ys = Y(-MAST + 6 + k * 9);
          for (const v of [-1, 1]) {
            const xa = x + v * (k * 48 + 18);
            if (xa < -5 || xa > LANG + 5) continue;
            seile += `M${r(X(x))} ${r(ys)}L${r(X(xa))} ${r(Y(0))}`;
          }
        }
      }
      body += pfad('t', seile) + pfad('l', m);
    }
    // Beschriftung
    if (zeigen === 'titel') {
      body += Z.massH(X(0), X(LANG), 24, '2460 m', 40);
    }
    if (zeigen === 'tal') {
      const xm = X(TARN);
      body += massV(xm, Y(0), Y(270), '270 m', 1, 40);
      body += `<rect class="platte" x="${r(X(TARN) - 160)}" y="${r(Y(270) + 16)}" width="120" height="56" rx="6"/>`;
      body += text(X(TARN) - 100, Y(270) + 58, 'Tarn', 'gross', 'text-anchor="middle"');
      body += pfad('t', `M${r(X(TARN) - 40)} ${r(Y(270) + 30)}L${r(X(TARN) - 14)} ${r(Y(270) - 2)}`);
    }
    if (zeigen === 'bau') {
      const x = PF[2] + FELD / 2;
      body += `<rect class="platte" x="${r(X(x) - 156)}" y="${r(Y(0) - 92)}" width="312" height="56" rx="6"/>`;
      body += text(X(x), Y(0) - 50, 'Hilfsstütze', 'gross', 'text-anchor="middle"');
      body += pfad('t', `M${r(X(x))} ${r(Y(0) - 36)}V${r(Y(0) - 4)}`);
    }
    return svg(900, r(unten + 4), body);
  }

  // Höhenvergleich: höchster Pfeiler samt Mast neben dem Eiffelturm, gleicher Maßstab
  function millauHoehe({ reel = false } = {}) {
    const s = 1.42, g = reel ? 530 : 560, oben = g - 343 * s;
    const Yh = h => g - h * s;
    let body = '';
    // Pfeiler P2 mit Fahrbahn und Mast
    const px = 280, X = m => px + m * s;
    const P = `M${r(X(-9))} ${g}L${r(X(-8))} ${r(Yh(245))}H${r(X(8))}L${r(X(9))} ${g}Z`;
    body += `<g class="akzent"><path class="lf" d="${P}"/>`;
    body += pfad('l', `M${r(X(0))} ${r(Yh(343))}V${r(Yh(285))}L${r(X(-8))} ${r(Yh(249.2))}M${r(X(0))} ${r(Yh(285))}L${r(X(8))} ${r(Yh(249.2))}`) + '</g>';
    body += pfad('t', `M${r(X(0))} ${r(Yh(245))}V${r(Yh(155))}`);
    // Fahrbahn, kurz angeschnitten
    body += `<path class="lf" d="M${r(X(-70))} ${r(Yh(249.2))}H${r(X(70))}V${r(Yh(245))}H${r(X(-70))}Z"/>`;
    let seile = '';
    for (const k of [1, 2, 3]) for (const v of [-1, 1]) seile += `M${r(X(0))} ${r(Yh(343 - 6 - k * 9))}L${r(X(v * (k * 18 + 10)))} ${r(Yh(249.2))}`;
    body += pfad('t', seile);
    // Eiffelturm, vereinfacht
    const ex = 640, E = m => ex + m * s;
    const bein = v => `M${r(E(v * 62))} ${g}C${r(E(v * 40))} ${r(Yh(60))} ${r(E(v * 22))} ${r(Yh(150))} ${r(E(v * 6))} ${r(Yh(276))}`;
    let t = bein(-1) + bein(1);
    t += `M${r(E(-6))} ${r(Yh(276))}H${r(E(6))}L${r(E(2))} ${r(Yh(300))}V${r(Yh(330))}M${r(E(-6))} ${r(Yh(276))}L${r(E(-2))} ${r(Yh(300))}H${r(E(2))}`;
    // Plattformen und Bogen zwischen den Beinen
    const breite = h => 62 - (62 - 6) * Math.pow(h / 276, 0.62);
    for (const h of [57, 115]) t += `M${r(E(-breite(h) - 3))} ${r(Yh(h))}H${r(E(breite(h) + 3))}`;
    t += `M${r(E(-breite(10)))} ${r(Yh(10))}Q${r(E(0))} ${r(Yh(70))} ${r(E(breite(10)))} ${r(Yh(10))}`;
    body += pfad('l', t);
    body += boden(20, 880, g);
    if (!reel) {
      body += text(X(0), Yh(343) - 22, '343 m', 'gross akz', 'text-anchor="middle"');
      body += text(E(0), Yh(330) - 22, '330 m', 'gross', 'text-anchor="middle"');
      body += text(X(0), g + 50, 'Millau', 'gross akz', 'text-anchor="middle"');
      body += text(E(0), g + 50, 'Eiffelturm', 'gross', 'text-anchor="middle"');
    }
    const h = reel ? g + 16 : g + 66;
    const top = oben - (reel ? 20 : 70);
    return svg(900, r(h - top), `<g transform="translate(0 ${r(-top)})">${body}</g>`);
  }

  // Skizze der A75, nicht lagerichtig: nur die Brücke kostet Maut
  function millauA75({ reel = false } = {}) {
    const H = 420, y = 200, x1 = 60, x2 = 840, xb1 = 470, xb2 = 560;
    let body = '';
    body += pfad('l', `M${x1} ${y}H${xb1}M${xb2} ${y}H${x2}`);
    body += pfad('bgl', `M${xb1} ${y}H${xb2}`) + pfad('a', `M${xb1} ${y}H${xb2}`);
    // Brücke als kleiner Bogen darunter angedeutet: Tal
    body += pfad('t', `M${xb1 - 10} ${y + 8}Q${(xb1 + xb2) / 2} ${y + 70} ${xb2 + 10} ${y + 8}`);
    // Mautstelle nördlich der Brücke (links = Norden)
    const xm = 410;
    body += `<rect class="lf" x="${xm - 14}" y="${y - 22}" width="28" height="44" rx="4"/>`;
    for (const x of [x1, x2]) body += `<path class="lf" d="${kreis(x, y, 10)}"/>`;
    if (!reel) {
      body += text(x1, y + 70, 'Clermont-Ferrand', 'gross', '');
      body += text(x2, y + 70, 'Béziers', 'gross', 'text-anchor="end"');
      body += text((xb1 + xb2) / 2, y + 130, 'Millau', 'gross akz', 'text-anchor="middle"');
      body += `<rect class="platte" x="${xm - 80}" y="${y - 124}" width="160" height="56" rx="6"/>`;
      body += text(xm, y - 82, 'Maut', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M${xm} ${y - 68}V${y - 26}`);
    }
    return svg(900, H, body);
  }

  Object.assign(Zeichnung, { millauAnsicht, millauHoehe, millauA75 });
})();
