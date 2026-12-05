// Zeichnungen: Semperoper Dresden, Ansicht vom Theaterplatz. Schematisch, ohne Maßzahl.
// Belegt: Bau 1871–1878 als zweites Hoftheater von Gottfried Semper; 1945 ausgebrannt, Zuschauer- und Bühnenbereich
// zerstört, Rückwand des Bühnenhauses eingestürzt, Wandelgänge verschont; Wiederaufbau 1977–1985 in der Fassung von 1878.
// Nur nach Fotos vereinfacht: Proportionen von Mittelbau, Flügeln, Bühnenturm und Dach, Zahl der Bögen, Quadriga als Block.
(function () {
  const { r, svg, pfad, text } = Z;

  const rundbogen = (x, yF, w, yS) => `M${x} ${yF}V${yS}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${yS}V${yF}`;

  // zustand: 'heute' | 'ruine'; beschriftung: 'keine' | 'titel'
  function soAnsicht({ zustand = 'heute', akzent = 'mitte', reel = false } = {}) {
    const G = 420;
    let body = '';
    // Bühnenturm und Dach über dem Zuschauerraum (dahinter)
    const turm = `M290 ${G - 250}V70L450 30L610 70V${G - 250}`;
    const dach = `M150 ${G - 250}Q450 ${G - 360} 750 ${G - 250}`;
    const hinten = pfad('l', turm) + pfad('l', dach);
    body += zustand === 'ruine' ? `<g class="geplant">${hinten}</g>` : hinten;
    // Flügel mit zwei Bogenreihen
    body += `<path class="lf" d="M100 ${G}V${G - 250}H360V${G}Z"/><path class="lf" d="M540 ${G}V${G - 250}H800V${G}Z"/>`;
    let boegen = '';
    for (const x0 of [116, 556]) {
      for (let i = 0; i < 5; i++) {
        const x = x0 + i * 46;
        boegen += rundbogen(x, G - 10, 32, G - 80) + rundbogen(x, G - 140, 32, G - 200);
      }
    }
    body += pfad('t', boegen);
    body += pfad('l', `M100 ${G - 125}H360M540 ${G - 125}H800`);
    // Mittelbau mit großem Portalbogen und Quadriga
    const mitte = `<path class="lf" d="M360 ${G}V${G - 300}H540V${G}Z"/>` +
      pfad('l', rundbogen(395, G, 110, G - 200)) +
      `<path class="lf" d="M420 ${G - 300}V${G - 340}H480V${G - 300}Z"/>`;
    body += akzent === 'mitte' ? `<g class="akzent">${mitte}</g>` : mitte;
    body += pfad('l', `M20 ${G}H880`);
    const oben = 10;
    return svg(900, r(G + 20 - oben), `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  Object.assign(Zeichnung, { soAnsicht });
})();
