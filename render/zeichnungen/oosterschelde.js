// Zeichnungen: Sturmflutwehr Oosterschelde (Oosterscheldekering), Zeeland. Maße in Metern, s = Pixel pro Meter; schematisch.
// Belegt: 65 Betonpfeiler im Abstand von 45 m, 30 bis 40 m hoch; 62 Stahltore (Schütze), je 42 m breit, 6 bis 12 m hoch;
// Tore im Normalfall hochgezogen, bei Sturmflut abgesenkt; Schwelle aus Schwellenbalken in einem Damm aus Wasserbausteinen;
// Straße im Hohlträger auf den Pfeilerköpfen; Lage zwischen Schouwen-Duiveland und Noord-Beveland, Arbeitsinsel Neeltje Jans.
// Ohne Maßzahl und nur nach Fotos und Plänen vereinfacht: Form von Fuß und Schaft der Pfeiler, Höhenlage von Schwelle,
// Jochbalken und Straßenträger, Umriss von Küste, Inseln und Meeresarm in der Karte.
(function () {
  const { r, svg, pfad, text, boden, massV } = Z;

  const rect = (x1, y1, x2, y2) => `M${r(x1)} ${r(y1)}H${r(x2)}V${r(y2)}H${r(x1)}Z`;

  // Ansicht von der Nordsee aus: Pfeiler, dazwischen die hochgezogenen Tore.
  // beschriftung: 'titel' | 'pfeiler' | 'keine'
  function osAnsicht({ beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const felder = zeigen === 'pfeiler' ? 2 : 3;
    const breite = zeigen === 'pfeiler' ? 700 : 840;
    const cx = zeigen === 'pfeiler' ? 500 : 450;
    const s = breite / (felder * 45 + 25);
    const OBEN = zeigen === 'titel' ? 76 : (zeigen === 'pfeiler' ? 30 : 24);
    const Y = m => OBEN + (12 - m) * s;          // Pfeilerkopf auf +12, Fuß auf -28: 40 m
    const G = Y(-28);
    const x0 = cx - (felder * 45 * s) / 2;
    const C = [...Array(felder + 1)].map((_, i) => x0 + i * 45 * s);
    let body = '';
    // Wasserspiegel
    body += pfad('t', `M20 ${r(Y(0))}H880`);
    // Damm aus Wasserbausteinen um die Schwelle
    body += `<path class="hf" d="M20 ${r(G)}L${r(C[0] - 4 * s)} ${r(Y(-16))}H${r(C[felder] + 4 * s)}L880 ${r(G)}Z"/>`;
    // Jochbalken unter der Straße
    let joch = '';
    for (let i = 0; i < felder; i++) joch += rect(C[i] + 4 * s, Y(1), C[i + 1] - 4 * s, Y(-4));
    body += `<path class="lf" d="${joch}"/>`;
    // Pfeiler: breiter Fuß, schlanker Schaft
    let pf = '';
    for (const c of C) {
      pf += `M${r(c - 12.5 * s)} ${r(G)}V${r(Y(-23))}L${r(c - 4 * s)} ${r(Y(-15))}V${r(Y(12))}H${r(c + 4 * s)}V${r(Y(-15))}` +
        `L${r(c + 12.5 * s)} ${r(Y(-23))}V${r(G)}Z`;
    }
    body += `<path class="lf" d="${pf}"/>`;
    // Tore: hochgezogen, sichtbar zwischen Jochbalken und Straße
    let tore = '', rippen = '';
    for (let i = 0; i < felder; i++) {
      tore += rect(C[i] + 4 * s, Y(8), C[i + 1] - 4 * s, Y(1));
      rippen += `M${r(C[i] + 4 * s)} ${r(Y(4.5))}H${r(C[i + 1] - 4 * s)}`;
    }
    body += pfad('t', rippen) + pfad('a', tore);
    // Straßenträger auf den Pfeilerköpfen
    body += `<path class="lf" d="${rect(C[0] - 4 * s, Y(12), C[felder] + 4 * s, Y(9))}"/>`;
    body += boden(20, 880, G);

    if (zeigen === 'titel') {
      const t = (C[1] + C[2]) / 2; // mittleres Tor
      body += text(t, OBEN - 30, 'Tor', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M${r(t)} ${r(OBEN - 20)}V${r(Y(12) - 4)}`);
      body += text(C[3] + 10, OBEN - 30, 'Pfeiler', 'gross', 'text-anchor="end"');
      body += pfad('t', `M${r(C[3])} ${r(OBEN - 20)}V${r(Y(12) - 4)}`);
    }
    if (zeigen === 'pfeiler') {
      body += massV(80, Y(12), G, '40 m', -1, 40);
      body += pfad('t', `M90 ${r(Y(12))}H${r(C[0] - 6 * s)}`);
    }
    return svg(900, r(G + 16), body);
  }

  // Schnitt quer zum Wehr zwischen zwei Pfeilern: links die Nordsee bei Sturmflut, rechts die Oosterschelde.
  // Das Tor ist abgesenkt; gestrichelt seine Lage im Normalfall, hochgezogen.
  function osSchnitt({ reel = false } = {}) {
    const s = 9, cx = 450, OBEN = reel ? 30 : 80;
    const Y = m => OBEN + (14 - m) * s;
    const G = Y(-28);
    let body = '';
    // Pfeiler dahinter, nur als Umriss
    body += pfad('t', `M${r(cx - 25 * s)} ${r(G)}V${r(Y(-23))}L${r(cx - 8 * s)} ${r(Y(-15))}V${r(Y(12))}H${r(cx + 8 * s)}V${r(Y(-15))}L${r(cx + 25 * s)} ${r(Y(-23))}V${r(G)}`);
    // Steindamm um die Schwelle
    body += `<path class="hf" d="M20 ${r(G)}L${r(cx - 30 * s)} ${r(Y(-18))}H${r(cx + 30 * s)}L880 ${r(G)}Z"/>`;
    // Schwellenbalken
    body += `<path class="lf" d="${rect(cx - 8 * s, Y(-16), cx + 8 * s, Y(-20))}"/>`;
    // Wasser: links hoch, rechts niedrig
    body += pfad('l', `M20 ${r(Y(4))}H${r(cx - 3 * s)}`) + pfad('l', `M${r(cx + 3 * s)} ${r(Y(0))}H880`);
    let w = '';
    for (const [x, m] of [[60, 1], [90, -6], [780, -3], [720, -8], [810, -12]]) w += `M${x} ${r(Y(m))}q8 -6 17 0t17 0`;
    body += pfad('z', w);
    // Jochbalken und Straßenträger
    body += `<path class="lf" d="${rect(cx - 4 * s, Y(7), cx + 4 * s, Y(-4))}"/>`;
    body += `<path class="lf" d="${rect(cx + 1 * s, Y(13), cx + 14 * s, Y(9))}"/>`;
    // Tor abgesenkt (gelb), hochgezogen gestrichelt
    body += `<g class="akzent"><path class="lf" d="${rect(cx - 6.5 * s, Y(-4), cx - 4.5 * s, Y(-16))}"/></g>`;
    body += `<g class="geplant">${pfad('l', rect(cx - 6.5 * s, Y(8), cx - 4.5 * s, Y(-4)))}</g>`;
    body += boden(20, 880, G);
    if (!reel) {
      body += text(30, OBEN - 26, 'Nordsee', 'gross');
      body += text(870, OBEN - 26, 'Oosterschelde', 'gross', 'text-anchor="end"');
      body += `<rect class="platte" x="150" y="${r(Y(-9) - 40)}" width="100" height="56" rx="6"/>`;
      body += text(200, r(Y(-9)), 'Tor', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M250 ${r(Y(-9) - 12)}H${r(cx - 7 * s)}`);
    }
    return svg(900, r(G + 16), body);
  }

  // Karte, stark vereinfacht: Nordsee im Westen, der Meeresarm zwischen den Inseln, das Wehr in der Mündung.
  // beschriftung: 'flut' (vor dem Bau, ohne Wehr) | 'streit' (geplanter Damm) | 'wehr' | 'keine'
  function osKarte({ beschriftung = 'wehr', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const H = 440;
    const nord = 'M232 20L880 20L880 150L700 168L560 156L420 172L300 162L238 138Z';
    const sued = 'M170 420L214 318L300 296L440 286L600 300L720 290L880 300L880 420Z';
    let body = `<path class="hf" d="${nord}"/><path class="hf" d="${sued}"/>`;
    // Neeltje Jans in der Mündung
    const insel = 'M212 214L236 204L250 222L238 240L214 236Z';
    if (zeigen !== 'flut') body += `<path class="hf" d="${insel}"/>`;
    const wehr = 'M236 140L226 206M226 238L216 316';
    if (zeigen === 'streit') body += pfad('bgl', wehr) + pfad('d', wehr);
    else if (zeigen !== 'flut') body += pfad('bgl', wehr) + pfad('a', wehr);
    // Wellen im Meeresarm und in der See
    let w = '';
    for (const [x, y] of [[60, 120], [120, 330], [80, 400], [330, 272], [800, 272], [840, 206]]) w += `M${x} ${y}q8 -6 17 0t17 0`;
    body += pfad('z', w);
    if (zeigen !== 'keine') {
      body += text(30, 250, 'Nordsee', 'gross');
      body += text(560, 248, 'Oosterschelde', 'gross', 'text-anchor="middle"');
    }
    if (zeigen === 'flut') {
      body += `<rect class="platte" x="560" y="52" width="200" height="56" rx="6"/>`;
      body += text(660, 94, 'Zeeland', 'gross', 'text-anchor="middle"');
    }
    if (zeigen === 'streit') {
      body += `<rect class="platte" x="300" y="52" width="320" height="56" rx="6"/>`;
      body += text(460, 94, 'Damm geplant', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M300 80H262L238 130`); // Hinweis auf das Wehr
    }
    return svg(900, H, body);
  }

  // Ein Pfeiler von vorn, groß: breiter Fuß, schlanker Schaft. Der höchste ist 40 m hoch.
  function osPfeiler({ reel = false } = {}) {
    const s = 11, cx = 420, OBEN = 30;
    const Y = m => OBEN + (12 - m) * s;
    const G = Y(-28);
    let body = pfad('t', `M20 ${r(Y(0))}H880`);
    body += `<path class="hf" d="M60 ${r(G)}L${r(cx - 20 * s)} ${r(Y(-16))}H${r(cx + 20 * s)}L740 ${r(G)}Z"/>`;
    const pf = `M${r(cx - 12.5 * s)} ${r(G)}V${r(Y(-23))}L${r(cx - 4 * s)} ${r(Y(-15))}V${r(Y(12))}H${r(cx + 4 * s)}V${r(Y(-15))}` +
      `L${r(cx + 12.5 * s)} ${r(Y(-23))}V${r(G)}Z`;
    body += `<g class="akzent"><path class="lf" d="${pf}"/></g>`;
    body += boden(20, 880, G);
    if (!reel) {
      body += pfad('t', `M${r(cx + 4 * s + 8)} ${r(Y(12))}H820`);
      body += massV(800, Y(12), G, '40 m', 1, 40);
    }
    return svg(900, r(G + 16), body);
  }

  Object.assign(Zeichnung, { osAnsicht, osSchnitt, osKarte, osPfeiler });
})();
