// Zeichnungen: Wartburg über Eisenach, Ansicht von Westen (links Norden mit dem Torhaus, rechts Süden mit dem Südturm).
// Schematisch, ohne Maßzahl. Belegt: Abfolge der Bauten von Nord nach Süd (Torhaus, Ritterhaus, Vogtei, Dirnitz mit
// Torhalle, Neue Kemenate, Bergfried, Palas, Gadem, Südturm); Palas aus dem 12. Jahrhundert und Südturm sind mittelalterlich;
// Dirnitz (1867), Neue Kemenate und Bergfried (1853–1859, Kreuz 1859) sind Neubauten des 19. Jahrhunderts; der Vorgänger
// des Bergfrieds stand leicht nördlich versetzt, seine Fundamentreste kamen beim Bau zutage; Lutherstube in der Vogtei.
// Nur nach Fotos vereinfacht: alle Höhen und Breiten, Dachformen, Fenster, Burgfels.
(function () {
  const { r, svg, pfad, text, boden } = Z;

  const G = 330; // Hofniveau / Fuß der Bauten
  let K = 1; // Überhöhung der Bauten über dem Hof
  const Y = y => r(G - (G - y) * K);
  // [Name, x1, x2, Traufe, First, Dach ('sattel' | 'walm' | 'zinnen' | 'pyramide'), neu]
  const BAUTEN = [
    ['torhaus', 70, 160, 272, 238, 'sattel', false],
    ['vogtei', 160, 240, 250, 205, 'sattel', false],
    ['dirnitz', 240, 365, 212, 168, 'walm', true],
    ['kemenate', 365, 432, 206, 178, 'walm', true],
    ['bergfried', 432, 486, 112, 66, 'pyramide', true],
    ['palas', 486, 706, 198, 156, 'walm', false],
    ['gadem', 706, 772, 268, 246, 'walm', true],
    ['suedturm', 792, 836, 214, 214, 'zinnen', false],
  ];

  function bau([name, x1, x2, tr0, fi0, dach], fuss = G) {
    const tr = Y(tr0), fi = Y(fi0), z = 14 * K;
    let d = `M${x1} ${fuss}V${tr}`;
    if (dach === 'sattel') d += `L${r((x1 + x2) / 2)} ${fi}L${x2} ${tr}`;
    else if (dach === 'walm') d += `L${x1 + 22} ${fi}H${x2 - 22}L${x2} ${tr}`;
    else if (dach === 'pyramide') d += `L${r((x1 + x2) / 2)} ${fi}L${x2} ${tr}`;
    else if (dach === 'zinnen') {
      const n = 3, w = (x2 - x1) / (2 * n - 1);
      d += `V${r(tr - z)}`;
      for (let i = 0; i < 2 * n - 1; i++) d += `H${r(x1 + (i + 1) * w)}V${i % 2 ? r(tr - z) : tr}`;
    }
    d += `V${fuss}Z`;
    return `<path class="lf" d="${d}"/>`;
  }

  // Kleinteile: Traufkante, Bögen am Palas, Tor, Kreuz
  function details(geplantNeu) {
    let t = '';
    for (const [, x1, x2, tr, , dach] of BAUTEN) if (dach !== 'zinnen') t += `M${x1} ${Y(tr)}H${x2}`;
    // Palas: zwei Reihen gekuppelter Bogenfenster
    for (const [y, h] of [[234, 26], [290, 26]]) {
      for (let i = 0; i < 5; i++) {
        const x = 506 + i * 40;
        t += `M${x} ${Y(y + h)}V${Y(y) + 8}A10 10 0 0 1 ${x + 20} ${Y(y) + 8}V${Y(y + h)}`;
      }
    }
    // Torbogen im Torhaus
    t += `M98 ${G}V${G - 28}A17 17 0 0 1 132 ${G - 28}V${G}`;
    // Fenster am Bergfried
    if (!geplantNeu) t += `M452 ${Y(150)}V${Y(172)}M466 ${Y(150)}V${Y(172)}M459 ${Y(240)}V${Y(262)}`;
    return pfad('t', t);
  }

  function kreuz() {
    const f = Y(66);
    return pfad('l', `M459 ${f}V${f - 36}M447 ${f - 24}H471`);
  }

  function fels(unten) {
    const kante = `M20 ${unten}L54 ${G + 40}L70 ${G}H836L856 ${G + 30}L880 ${unten}`;
    return `<path class="hf" d="${kante}Z"/>` + pfad('l', kante);
  }

  // beschriftung: 'titel' | 'idee' | 'neu' | 'heute' | 'ohne' | 'keine'
  function wbAnsicht({ beschriftung = 'titel', reel = false } = {}) {
    const zeigen = reel ? 'keine' : beschriftung;
    K = zeigen === 'titel' ? 1 : 1.6;
    const oben = Y(30);
    const unten = zeigen === 'keine' || zeigen === 'titel' ? 420 : 470;
    let body = fels(unten);
    const alt = BAUTEN.filter(b => !b[6]), neu = BAUTEN.filter(b => b[6]);
    if (zeigen === 'idee') {
      // 1838: die Neubauten fehlen noch
      body += `<g class="geplant">${neu.map(b => bau(b)).join('')}${kreuz()}</g>`;
      body += alt.map(b => bau(b)).join('') + details(true);
    } else if (zeigen === 'neu') {
      body += alt.map(b => bau(b)).join('');
      body += `<g class="akzent">${neu.map(b => bau(b)).join('')}${kreuz()}</g>` + details(false);
    } else {
      body += BAUTEN.map(b => bau(b)).join('') + kreuz() + details(false);
    }
    if (zeigen === 'idee') {
      body += text(596, Y(156) - 24, 'Palas', 'gross', 'text-anchor="middle"');
      body += text(814, Y(200) - 40, 'Südturm', 'gross', 'text-anchor="middle"');
      body += `<rect class="platte" x="190" y="${G + 56}" width="300" height="56" rx="6"/>`;
      body += text(340, G + 98, 'fehlt noch', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M302 ${G + 56}V${G - 40}M400 ${G + 56}V${G - 40}`);
    }
    if (zeigen === 'neu') {
      body += `<rect class="platte" x="160" y="${G + 56}" width="310" height="56" rx="6"/>`;
      body += text(315, G + 98, 'neu gebaut', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M302 ${G + 56}V${G - 40}M400 ${G + 56}V${G - 40}`);
      body += `<rect class="platte" x="500" y="${G + 56}" width="200" height="56" rx="6"/>`;
      body += text(600, G + 98, 'Palas', 'gross', 'text-anchor="middle"');
    }
    if (zeigen === 'heute') {
      body += `<rect class="platte" x="40" y="${G + 56}" width="290" height="56" rx="6"/>`;
      body += text(185, G + 98, 'Lutherstube', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', `M200 ${G + 56}V${G - 40}`);
      body += `<rect class="platte" x="500" y="${G + 56}" width="200" height="56" rx="6"/>`;
      body += text(600, G + 98, 'Palas', 'gross', 'text-anchor="middle"');
    }
    return svg(900, unten - oben, `<g transform="translate(0 ${-oben})">${body}</g>`);
  }

  // Bergfried im Schnitt: neuer Turm, daneben die Fundamente des alten, leicht nach Norden versetzt
  function wbTurm({ reel = false } = {}) {
    const g = 440, H = reel ? 520 : 600;
    let body = '';
    // alte Fundamente unter dem Hof, nach links (Norden) versetzt und größer
    body += `<g class="geplant"><path class="lf" d="M250 ${g + 10}V${g + 66}H520V${g + 10}"/></g>`;
    // Neue Kemenate links angebaut, Palas rechts
    body += `<path class="lf" d="M140 ${g}V270L180 226H330L370 270V${g}Z"/>`;
    body += `<path class="lf" d="M530 ${g}V260L570 210H860V${g}Z"/>`;
    // neuer Bergfried
    body += `<g class="akzent"><path class="lf" d="M370 ${g}V140L450 60L530 140V${g}Z"/>${pfad('l', 'M450 60V18M432 32H468')}</g>`;
    body += pfad('t', `M370 140H530M425 190V230M475 190V230M450 310V350`);
    body += boden(20, 880, g);
    if (!reel) {
      body += `<rect class="platte" x="580" y="18" width="200" height="56" rx="6"/>`;
      body += text(680, 60, 'Kreuz', 'gross akz', 'text-anchor="middle"');
      body += pfad('t', 'M580 32H472');
      body += `<rect class="platte" x="40" y="${g + 100}" width="250" height="56" rx="6"/>`;
      body += text(165, g + 142, 'alter Turm', 'gross', 'text-anchor="middle"');
      body += pfad('t', `M290 ${g + 120}H330V${g + 70}`);
    }
    return svg(900, H, body);
  }

  Object.assign(Zeichnung, { wbAnsicht, wbTurm });
})();
