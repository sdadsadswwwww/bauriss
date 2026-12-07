// Zeichnungen: Panamakanal. Maße in Metern und Kilometern; schematisch, Höhen im Längsschnitt stark überhöht.
// Belegt (Wikipedia): rund 82 km lang; Gatún-Schleusen mit drei Kammern auf 25,9 m (Gatúnsee); Gaillard-Durchstich
// rund 13 km durch die Wasserscheide; Pedro-Miguel-Schleuse eine Kammer, 9,5 m Hub; Miraflores-Schleusen zwei
// Kammern, 16,5 m; der französische Plan sah einen Kanal ohne Schleusen vor.
// Ohne Maßzahl und nur nach Karten vereinfacht: Geländeprofil, Lage der Schleusen entlang der Strecke,
// Querschnitt des Durchstichs mit Gleisen auf Stufen.
(function () {
  const { r, svg, pfad, text } = Z;

  // Längsschnitt Atlantik (links) – Pazifik (rechts). stand: 'usa' | 'frankreich'
  // beschriftung: 'keine' | 'titel' | 'schleusen' | 'frankreich'
  function pkSchnitt({ stand = 'usa', beschriftung = 'keine', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    const kx = 800 / 82, x0 = 50, ky = 3.2, W0 = 330;          // W0: Meeresspiegel
    const X = km => r(x0 + km * kx), Y = h => r(W0 - h * ky);
    // Wasserspiegel des Kanals (USA): Treppe hoch bei Gatún, Treppe runter bei Pedro Miguel und Miraflores
    const g = 10, pm = 52, mf = 56;
    const was = `M${X(-2)} ${Y(0)}H${X(g)}V${Y(8.6)}H${X(g + 0.8)}V${Y(17.3)}H${X(g + 1.6)}V${Y(25.9)}` +
      `H${X(pm)}V${Y(16.4)}H${X(mf)}V${Y(8.2)}H${X(mf + 0.8)}V${Y(0)}H${X(84)}`;
    // Gelände (schematisch): flach an den Küsten, Berge am Durchstich
    const gel = `M${X(-2)} ${Y(4)}L${X(6)} ${Y(6)}L${X(9)} ${Y(14)}L${X(13)} ${Y(18)}L${X(20)} ${Y(15)}L${X(36)} ${Y(18)}` +
      `L${X(39)} ${Y(70)}L${X(43)} ${Y(95)}L${X(46)} ${Y(80)}L${X(50)} ${Y(60)}L${X(53)} ${Y(30)}L${X(58)} ${Y(20)}L${X(64)} ${Y(8)}L${X(84)} ${Y(4)}`;
    let body = pfad('l', gel);
    let fels = '';
    for (let km = 2; km < 80; km += 4) fels += `M${X(km)} ${r(W0 + 20)}l-10 12`;
    body += pfad('z', fels);
    // Meer links und rechts
    let wellen = '';
    for (const km of [-1, 2, 76, 79]) wellen += `M${X(km)} ${r(Y(0) + 14)}q6 -5 12 0q6 5 12 0`;
    body += pfad('t', wellen);
    if (stand === 'frankreich') {
      body += `<g class="geplant">${pfad('l', `M${X(-2)} ${Y(0)}H${X(84)}`)}</g>`;
      body += `<g class="akzent">${pfad('a', `M${X(-2)} ${Y(0)}H${X(84)}`)}</g>`;
    } else {
      body += `<g class="akzent">${pfad('a', was)}</g>`;
      // Durchstich angedeutet
      body += pfad('t', `M${X(38)} ${Y(25.9) - 10}V${Y(70)}M${X(51)} ${Y(25.9) - 10}V${Y(55)}`);
    }
    let oben = Y(95) - 20, unten = W0 + 40;
    if (zeigen === 'titel' || zeigen === 'frankreich') {
      body += text(X(0), Y(0) + 76, 'Atlantik', '', 'text-anchor="start"');
      body += text(X(82), Y(0) + 76, 'Pazifik', '', 'text-anchor="end"');
      unten = W0 + 96;
    }
    if (zeigen === 'frankreich') {
      body += text(X(43), Y(95) - 30, 'Berge', '', 'text-anchor="middle"');
      oben = Y(95) - 80;
    }
    if (zeigen === 'schleusen') {
      body += text(X(g + 6), Y(25.9) - 120, 'Gatún', 'akz', 'text-anchor="middle"');
      body += pfad('t', `M${X(g + 3)} ${Y(25.9) - 110}L${X(g + 1.2)} ${Y(22)}`);
      body += text(X(26), Y(25.9) - 16, 'Stausee', '', 'text-anchor="middle"');
      body += text(X(68), Y(25.9) - 50, 'Miraflores', 'akz', 'text-anchor="middle"');
      body += pfad('t', `M${X(64)} ${Y(25.9) - 40}L${X(56.5)} ${Y(10)}`);
      body += text(X(0), Y(0) + 76, 'Atlantik', '', 'text-anchor="start"');
      body += text(X(82), Y(0) + 76, 'Pazifik', '', 'text-anchor="end"');
      oben = Y(95) - 30;
      unten = W0 + 96;
    }
    return svg(900, r(unten - oben), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Querschnitt durch den Durchstich: Hänge in Stufen, auf den Stufen Gleise, unten das Wasser
  function pkDurchstich({ reel = false } = {}) {
    const xm = 450, sohle = 420, b = 70;
    let hang = `M${xm - b} ${sohle}`;
    let x = xm - b, y = sohle;
    const stufen = [];
    for (let i = 0; i < 5; i++) { x -= 50; y -= 70; hang += `L${x} ${y}`; stufen.push([x, y]); x -= 30; hang += `H${x}`; }
    let hangR = `M${xm + b} ${sohle}`;
    let xr = xm + b, yr = sohle;
    const stufenR = [];
    for (let i = 0; i < 5; i++) { xr += 50; yr -= 70; hangR += `L${xr} ${yr}`; stufenR.push([xr, yr]); xr += 30; hangR += `H${xr}`; }
    let body = pfad('l', hang + hangR + `M${xm - b} ${sohle}H${xm + b}`);
    // Wasser im fertigen Kanal (gestrichelt)
    body += `<g class="geplant">${pfad('l', `M${xm - b - 25} ${sohle - 35}H${xm + b + 25}`)}</g>`;
    // Gleise mit kleinen Wagen auf den Stufen
    let wagen = '';
    for (const [sx, sy] of [stufen[1], stufen[3], stufenR[2]]) {
      const lx = sx < xm ? sx - 26 : sx + 4;
      wagen += `<path class="lf" d="M${lx} ${sy - 4}V${sy - 18}H${lx + 22}V${sy - 4}Z"/>`;
    }
    body += `<g class="akzent">${wagen}</g>`;
    let schraff = '';
    for (let i = 0; i < 18; i++) schraff += `M${60 + i * 44} ${sohle + 30}l-12 12`;
    body += pfad('z', schraff);
    if (!reel) {
      body += text(xm, sohle - 60, 'Kanal', '', 'text-anchor="middle"');
      body += text(xm, 50, 'Gleise auf Stufen', 'akz', 'text-anchor="middle"');
    }
    return svg(900, sohle + 60, body);
  }

  Object.assign(Zeichnung, { pkSchnitt, pkDurchstich });
})();
