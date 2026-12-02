// Zeichnungen: Großglockner-Hochalpenstraße, Bruck – Heiligenblut. Höhen in Metern über Adria; schematisch, stark überhöht.
// Belegt: Fuscher Törl 2428 m (km 28), Fuscher Lacke 2262 m (km 29,2), Mittertörl-Tunnel 2335 m, Hochtor-Tunnel 2504 m
// (km 33,4), historische Passhöhe am Hochtor 2576 m, Ferleiten 1145 m (km 15), Hochmais 1850 m, Kassenstelle Heiligenblut
// 1691 m; Länge 47,8 km; Scheitelstrecke Hochmais – Fuscher Törl – Hochtor – Guttal erst 1933 bis 1935 gebaut; 36 Kehren.
// Ohne Maßzahl und nur nach Karten vereinfacht: Lage von Piffkar, Hochmais, Nassfeld, Guttal und Heiligenblut in der
// Waagrechten, Gelände über den Tunneln, Form und Zahl der Kehren in der Hangskizze.
(function () {
  const { r, svg, pfad, text, kreis, boden } = Z;

  // Längsschnitt: km -> x, Höhe -> y
  const X = km => 40 + km * 17.2;
  const TOP = 90;
  let K = 0.23;
  const Y = h => TOP + (2600 - h) * K;
  // Straße: [km, Höhe]
  const STR = [[0, 755], [7.2, 805], [10, 863], [15, 1145], [19, 1633], [22, 1850], [26, 2260], [28, 2428],
    [29.2, 2262], [31, 2335], [33.4, 2504], [35, 2304], [39, 1950], [41, 1910], [44, 1691], [47.8, 1300]];
  // Gelände: wie die Straße, über den beiden Tunneln höher
  const GEL = [[0, 755], [7.2, 805], [10, 863], [15, 1145], [19, 1633], [22, 1850], [26, 2260], [28, 2428],
    [29.2, 2262], [30.5, 2330], [31, 2375], [31.5, 2330], [32.6, 2470], [33.4, 2576], [34.2, 2440], [35, 2304],
    [39, 1950], [41, 1910], [44, 1691], [47.8, 1300]];
  const linie = (pkte, von = 0, bis = 99) => pkte.filter(([k]) => k >= von && k <= bis)
    .map(([k, h], i) => `${i ? 'L' : 'M'}${r(X(k))} ${r(Y(h))}`).join('');

  // beschriftung: 'titel' | 'idee' | 'krise' | 'heute' | 'keine'
  function ggProfil({ beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    K = zeigen === 'titel' ? 0.19 : 0.23;
    const GRUND = Y(650);
    let body = '';
    const gel = linie(GEL);
    body += `<path class="lf" d="${gel}L${r(X(47.8))} ${r(GRUND)}L${r(X(0))} ${r(GRUND)}Z"/>`;
    body += pfad('l', gel);
    if (zeigen === 'krise') {
      // 1931: Rampen im Bau, die Scheitelstrecke noch nicht begonnen
      body += pfad('a', linie(STR, 0, 22) + linie(STR, 39, 48));
      body += `<g class="geplant">${pfad('l', linie(STR, 22, 39))}</g>`;
    } else {
      body += pfad('a', linie(STR));
    }
    // Tunnel als kurze Stücke unter dem Gelände
    body += pfad('t', `M${r(X(30.7))} ${r(Y(2335) + 10)}H${r(X(31.3))}M${r(X(32.9))} ${r(Y(2504) + 10)}H${r(X(33.9))}`);
    body += boden(X(0), X(47.8), GRUND);

    const [hx, hy] = [X(33.4), Y(2576)], [fx, fy] = [X(28), Y(2428)];
    if (zeigen === 'titel' || zeigen === 'idee' || zeigen === 'heute') {
      body += `<path class="lf" d="${kreis(hx, Y(2504), 9)}"/>`;
      body += text(hx + 6, hy - 26, 'Hochtor', 'gross', 'text-anchor="middle"');
    }
    if (zeigen === 'titel') {
      body += text(X(0), Y(1500), 'Salzburg', 'gross', '');
      body += text(X(47.8) - 20, GRUND - 30, 'Kärnten', 'gross', 'text-anchor="end"');
      body += text(hx + 6, hy - 76, '2504 m', 'gross akz', 'text-anchor="middle"');
    }
    if (zeigen === 'idee') {
      body += text(X(1), Y(755) - 36, 'Bruck', 'gross', '');
      body += text(X(47.8) - 20, GRUND - 30, 'Heiligenblut', 'gross', 'text-anchor="end"');
    }
    if (zeigen === 'krise') {
      body += text(X(30.5), Y(2576) - 40, 'Scheitelstrecke', 'gross akz', 'text-anchor="middle"');
      body += text(X(0), Y(1500), 'Nordrampe', 'gross', '');
      body += text(X(47.8) - 20, GRUND - 30, 'Südrampe', 'gross', 'text-anchor="end"');
    }
    if (zeigen === 'heute') {
      body += text(fx - 10, fy - 26, 'Fuscher Törl', 'gross', 'text-anchor="end"');
    }
    const oben = zeigen === 'keine' ? Y(2576) - 20 : (zeigen === 'titel' ? hy - 116 : Y(2576) - 86);
    const h = GRUND + 14 - oben;
    return svg(900, r(h), `<g transform="translate(0 ${r(-oben)})">${body}</g>`);
  }

  // Hang mit Kehren, schräg von vorn: die Straße pendelt in Schleifen bergauf
  function ggKehren({ reel = false } = {}) {
    const H = 540, G = H - 30;
    let body = '';
    // Hang als Berg: links flach, rechts steil hinauf
    const hang = `M20 ${G}L140 ${G - 20}L300 360L460 200L600 60L700 110L880 ${G - 60}L880 ${G}Z`;
    body += `<path class="hf" d="${hang}"/>`;
    body += pfad('l', `M20 ${G}L140 ${G - 20}L300 360L460 200L600 60L700 110L880 ${G - 60}`);
    // Kehren: Bahnen quer über den Hang, abwechselnd links und rechts gewendet
    const reihen = [[240, 820, 450], [310, 790, 390], [380, 760, 330], [440, 730, 270], [500, 700, 210], [560, 680, 150]];
    let d = `M60 ${G - 8}L${reihen[0][0]} ${reihen[0][2]}`;
    for (let i = 0; i < reihen.length; i++) {
      const [xl, xr, y] = reihen[i];
      const rechts = i % 2 === 0;
      d += `L${rechts ? xr : xl} ${y}`;
      if (i + 1 < reihen.length) {
        const [nl, nr, ny] = reihen[i + 1];
        const rad = (y - ny) / 2;
        d += rechts ? `A${r(rad)} ${r(rad)} 0 0 0 ${nr} ${ny}` : `A${r(rad)} ${r(rad)} 0 0 1 ${nl} ${ny}`;
      }
    }
    d += `L600 62`;
    body += pfad('bgl', d) + pfad('a', d);
    if (!reel) {
      body += `<rect class="platte" x="30" y="150" width="250" height="56" rx="6"/>`;
      body += text(155, 192, '36 Kehren', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M280 178H330L405 285`);
    }
    return svg(900, H, body);
  }

  // Schnitt längs der Straße am Hochtor: Saumweg über die Passhöhe, Straße im Tunnel darunter
  function ggHochtor({ reel = false } = {}) {
    const H = 500, G = H - 20;
    const Yh = h => 60 + (2600 - h) * 1.4;
    const ty = Yh(2504);
    const kamm = `M20 ${r(Yh(2380))}L260 ${r(ty)}L450 ${r(Yh(2576))}L640 ${r(ty)}L880 ${r(Yh(2380))}`;
    let body = `<path class="hf" d="${kamm}L880 ${G}L20 ${G}Z"/>`;
    body += pfad('l', kamm);
    // Tunnelröhre auf 2504 m
    body += `<path class="lf" d="M312 ${r(ty)}V${r(ty - 24)}H588V${r(ty)}Z"/>`;
    body += pfad('a', `M20 ${r(Yh(2380) - 4)}L260 ${r(ty - 4)}L312 ${r(ty)}H588L640 ${r(ty - 4)}L880 ${r(Yh(2380) - 4)}`);
    // alter Weg über die Passhöhe
    body += `<g class="geplant">${pfad('l', `M330 ${r(Yh(2531) - 12)}L450 ${r(Yh(2576) - 12)}L570 ${r(Yh(2531) - 12)}`)}</g>`;
    if (!reel) {
      body += text(450, r(Yh(2576) - 34), 'Passhöhe', 'gross', 'text-anchor="middle"');
      body += `<rect class="platte" x="265" y="${r(ty + 50)}" width="370" height="56" rx="6"/>`;
      body += text(450, r(ty + 92), 'Tunnel 2504 m', 'gross akz', 'text-anchor="middle"');
      body += `<rect class="platte" x="30" y="${G - 76}" width="230" height="56" rx="6"/>`;
      body += text(140, G - 34, 'Salzburg', 'gross', 'text-anchor="middle"');
      body += `<rect class="platte" x="660" y="${G - 76}" width="222" height="56" rx="6"/>`;
      body += text(771, G - 34, 'Kärnten', 'gross', 'text-anchor="middle"');
    }
    return svg(900, H, body);
  }

  Object.assign(Zeichnung, { ggProfil, ggKehren, ggHochtor });
})();
