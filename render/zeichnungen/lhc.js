// Zeichnungen: Large Hadron Collider (LHC) am CERN bei Genf. Schematisch.
// Belegt: Ring von 26,7 km (rund 27 km) im Tunnel des früheren LEP; Tunnel mit 1,4 % Neigung in 50 bis 175 m Tiefe,
// am tiefsten unter dem Jura; Ring unter der Grenze von Frankreich und der Schweiz; die Strahlrohre kreuzen sich an
// vier Punkten; zwei Strahlrohre in einer gemeinsamen Röhre mit Magneten und Kühlung.
// Ohne Maßzahl und nach Plänen vereinfacht: Lage der Grenze und der vier Punkte, Form des Geländes, Querschnitt des
// Magneten (Maße nicht recherchiert).
(function () {
  const { r, svg, pfad, text, kreis, massV } = Z;

  // Ring in der Draufsicht mit der Landesgrenze
  function lhcRing({ akzent = true, beschriftung = true, reel = false } = {}) {
    const cx = 450, cy = 222, R = 184;
    let body = '';
    // Grenze, schematisch
    body += pfad('d', `M380 450Q520 360 600 330T880 210`);
    const ring = kreis(cx, cy, R);
    body += pfad('bgl', ring);
    body += akzent ? pfad('a', ring) : pfad('l', ring);
    // vier Kreuzungspunkte
    let p = '';
    for (const w of [90, 0, 270, 180]) {
      const x = cx + R * Math.cos(w * Math.PI / 180), y = cy + R * Math.sin(w * Math.PI / 180);
      p += `<path class="lf" d="M${r(x - 14)} ${r(y - 14)}h28v28h-28Z"/>` + pfad('l', `M${r(x - 14)} ${r(y - 14)}h28v28h-28Z`);
    }
    body += p;
    if (beschriftung && !reel) {
      body += text(40, 66, 'Frankreich', 'gross');
      body += text(860, 428, 'Schweiz', 'gross', 'text-anchor="end"');
    }
    return svg(900, 440, `<g transform="translate(0 -6)">${body}</g>`);
  }

  // Längsschnitt: Gelände über dem geneigten Tunnel, links der Jura
  function lhcTiefe({ reel = false } = {}) {
    let body = '';
    const gel = 'M20 120Q90 40 170 70T300 150Q420 200 560 205T880 215';
    body += `<path class="hf" d="${gel}L880 460L20 460Z"/>`;
    body += pfad('l', gel);
    // Tunnel: gerade, leicht geneigt (überhöht)
    const t = 'M60 410L840 300';
    body += pfad('bgl', t) + pfad('a', t);
    body += pfad('l', 'M20 460H880');
    if (!reel) {
      body += massV(110, 58, 403, '175 m', 1, 40);
      body += massV(790, 210, 307, '50 m', -1, 40);
      body += `<rect class="platte" x="300" y="390" width="250" height="52" rx="6"/>`;
      body += text(425, 428, 'Tunnel', 'gross akz', 'text-anchor="middle"');
      body += text(220, 34, 'Jura', 'gross');
    }
    return svg(900, 470, `<g transform="translate(0 0)">${body}</g>`);
  }

  // Querschnitt durch einen Magneten: zwei Strahlrohre in einer Röhre
  function lhcMagnet({ reel = false } = {}) {
    const cx = 330, cy = 230;
    let body = '';
    body += `<path class="lf" d="${kreis(cx, cy, 200)}"/>` + pfad('l', kreis(cx, cy, 200));
    body += `<path class="hf" d="${kreis(cx, cy, 130)}"/>` + pfad('l', kreis(cx, cy, 130));
    for (const dx of [-56, 56]) {
      body += `<path class="lf" d="${kreis(cx + dx, cy, 40)}"/>` + pfad('l', kreis(cx + dx, cy, 40));
      body += `<g class="akzent"><path class="lf" d="${kreis(cx + dx, cy, 18)}"/>${pfad('l', kreis(cx + dx, cy, 18))}</g>`;
    }
    if (!reel) {
      body += text(600, 130, 'Strahlrohre', 'gross akz');
      body += pfad('t', `M600 140L${cx + 72} ${cy - 10}`);
      body += text(600, 380, 'Magnet', 'gross');
      body += pfad('t', `M600 370L${cx + 110} ${cy + 70}`);
    }
    return svg(900, 460, `<g transform="translate(0 0)">${body}</g>`);
  }

  Object.assign(Zeichnung, { lhcRing, lhcTiefe, lhcMagnet });
})();
