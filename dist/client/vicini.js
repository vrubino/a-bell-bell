// I vicini di casa: sul balcone un uomo in canottiera annaffia le graste, in terrazza una donna stende un lenzuolo.
// Escono quando il mouse passa da quelle parti. I pezzi disegnati stanno in gente.webp, a doppia grandezza:
// per ognuno x, y, larghezza e altezza nel foglio, poi il posto nel disegno.
const Vicini = (() => {
  const P = {"antasx":[0,0,97,392,1104.0,723.5],"antadx":[99,0,97,392,1150.0,723.5],"interno":[198,0,182,386,1104.5,723.5],"uomo":[382,0,188,267,-47.5,-125.5],"vestito":[572,0,120,201,-27.5,-95.5],"tuta":[694,0,94,198,-22.0,-95.5],"ringhiera":[790,0,290,157,1077.5,837.0],"scala":[1082,0,55,156,-13.5,-34.5],"antenna":[0,394,90,137,279.5,19.5],"lenzuolo":[92,394,180,132,-1.0,-0.5],"testa":[274,394,81,106,-17.5,-162.0],"capot":[357,394,71,91,-15.5,-135.0],"terrazza":[430,394,733,90,520.0,41.5],"innaffia":[0,533,99,84,22.5,-96.0],"capo":[101,533,77,84,-22.0,-131.5],"braccio":[180,533,58,76,15.5,-120.5],"pianta0":[240,533,75,63,1078.0,862.0],"pianta1":[317,533,75,63,1113.0,862.0],"pianta2":[394,533,75,63,1149.0,862.0],"pianta3":[471,533,75,63,1185.0,862.0],"piegato":[548,533,49,58,-11.5,-9.5],"cassetta":[599,533,71,51,-16.5,-21.5],"vaso0":[672,533,58,50,1083.0,891.5],"vaso1":[732,533,58,50,1118.0,891.5],"vaso2":[792,533,58,50,1154.0,891.5],"vaso3":[852,533,58,50,1190.0,891.5],"coppola":[912,533,78,40,-16.0,-135.0],"chiave":[992,533,77,40,-4.0,-8.5],"bracciot":[1071,533,91,36,-7.5,-7.5],"bracciod":[0,619,89,34,-7.0,-7.0],"dita":[91,619,31,27,30.5,-95.5]};
  const palazzo = document.querySelector('.palazzo');
  if (!palazzo) return null;
  const { sin, cos, abs, max, min, pow, PI } = Math, foglio = new Image(); foglio.src = 'gente.webp';
  const lim = v => max(0, min(1, v)), liscio = v => { v = lim(v); return v * v * (3 - 2 * v); }, tra = (t, a, b) => liscio((t - a) / (b - a));
  const ponte = (t, a, b, d, e) => tra(t, a, b) * (1 - tra(t, d, e)), pop = (t, a, b) => { const u = lim((t - a) / (b - a)); return u && 1 + 2.2 * pow(u - 1, 3) + 1.2 * pow(u - 1, 2); };
  let c;
  const timbra = n => { const [x, y, w, h, a, b] = P[n]; c.drawImage(foglio, x, y, w, h, a, b, w / 2, h / 2); };
  // Muove, gira e ingrandisce attorno al punto px, py.
  function con({ x = 0, y = 0, px = 0, py = 0, r = 0, sx = 1, sy = 1 }, fai) { c.save(); c.translate(x + px, y + py); c.rotate(r); c.scale(sx, sy); c.translate(-px, -py); typeof fai === 'string' ? timbra(fai) : fai(); c.restore(); }
  const entro = (x, y, w, h, fai) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); fai(); c.restore(); };
  // Percorso a tappe: [[tempo, posto], …]
  const tappe = (t, q) => { let i = 0; while (i < q.length - 2 && t > q[i + 1][0]) i++; const [a, x] = q[i], [b, y] = q[i + 1]; return x + (y - x) * tra(t, a, b); };
  const arco = (t, a, b) => t > a && t < b ? sin((t - a) / (b - a) * PI) : 0, gira = (t, a, da) => { const v = cos(PI * tra(t, a, a + .26)) * da; return abs(v) < .1 ? .1 * da : v; };

  // --- Il balcone (la porta va da 1105 a 1195, il pavimento è a 915)
  const VASI = [1096, 1131, 1167, 1203];
  function balcone(t) {
    const velo = c.globalAlpha;
    const apre = tra(t, 0, .55) * (1 - tra(t, 7.1, 7.65)), fuori = t > 1.15 && t < 6.35;
    timbra('interno');
    // Le ante si ripiegano contro il muro.
    for (const [n, px] of [['antasx', 1105], ['antadx', 1195]]) con({ px, py: 0, sx: 1 - 1.4 * apre }, n);
    const x = 1150 + tappe(t, [[.5, -92], [1.15, 0], [1.3, 0], [1.75, -47], [2, -47], [3.2, -7], [3.5, -7], [3.85, 47], [4.05, 47], [5.25, 7], [5.9, 7], [6.25, 0], [6.4, 0], [7.05, -92]]);
    const verso = t < 3.5 ? 1 : gira(t, 3.5, 1), cammina = ponte(t, .5, .6, 1.65, 1.75) + ponte(t, 3.5, 3.6, 3.75, 3.85) + ponte(t, 5.95, 6.05, 6.95, 7.05);
    const versa = ponte(t, 1.8, 2.05, 3.1, 3.35) + ponte(t, 3.9, 4.15, 5.15, 5.4), avanti = 1 + .05 * ponte(t, 1.1, 1.4, 6.05, 6.35), passo = cammina * abs(sin(t * 11));
    const omino = () => con({ x, y: 908 - 2.6 * passo, r: .025 * cammina * sin(t * 11), sx: verso * avanti, sy: avanti * (1 + .008 * sin(t * 3)) }, () => {
      timbra('uomo'); con({ px: 0, py: -120, r: .13 * versa + .03 * sin(t * 2.3) }, 'testa');
      con({ px: 23, py: -112, r: -.16 * versa + .05 * cammina * sin(t * 11) }, () => { con({ px: 37, py: -91, r: .62 * versa }, 'innaffia'); timbra('braccio'); timbra('dita'); }); });
    // Dentro casa lo si vede solo attraverso la porta.
    if (t > .5 && t < 7.05) fuori ? omino() : entro(1105, 724, 90, 192, omino);
    timbra('ringhiera');
    // L'acqua esce dal beccuccio e cade sulle piante.
    const getto = [[2, 3.12, 1], [4.1, 5.17, -1]].find(q => t > q[0] && t < q[1] + .3);
    if (getto) { const bx = x + getto[2] * 61, by = 838; c.fillStyle = '#a9cbec'; for (let i = 0; i < 21; i++) { const u = (t * 2.3 + i / 21) % 1, nata = t - u / 2.3; if (nata < getto[0] || nata > getto[1]) continue; c.globalAlpha = velo * (1 - u * .35); c.beginPath(); c.ellipse(bx + getto[2] * (3 + 5 * u + ((i * 7) % 5 - 2) * 2.1 * (.4 + u)), by + 4 * u + 36 * u * u, 1.3, 2.7, 0, 0, 7); c.fill(); } c.globalAlpha = velo; }
    // Le graste bevono, crescono e fanno qualche fiore in più.
    const bevute = [4.85, 4.35, 2.4, 2.95];
    VASI.forEach((vx, i) => {
      const q = pop(t, bevute[i], bevute[i] + .55) * (1 - tra(t, 7, 7.6)); timbra('vaso' + i);
      con({ px: vx, py: 892, sx: 1 + .16 * q, sy: 1 + .3 * q, r: .05 * sin(t * 6 + i) * ponte(t, bevute[i] - .2, bevute[i], bevute[i] + .5, bevute[i] + 1.1) }, () => { timbra('pianta' + i);
        if (q > 0) for (const [dx, dy, k] of [[-12, -21, 0], [12, -26, .4], [-4, -36, .8], [5, -20, .6]]) { const f = lim(q * 2.2 - 1 - k * .3); c.fillStyle = i % 2 ? '#e8694a' : '#c4281b'; c.beginPath(); c.arc(vx + dx, 892 + dy, 4 * f, 0, 7); c.fill(); } }); });
  }

  // --- La terrazza (il filo sta fra 5 e 16, il pavimento è nascosto dal cornicione)
  // La donna arriva con il lenzuolo piegato, lo apre una piega alla volta, lo scuote e lo appunta al filo.
  const SX = 690, DX = 776, META = 733, FILO = 13, APPESO = 4.35, DIETRO = 3.05;
  const telo = { steso: false, resta: 0, alfa: 1, via: false };
  // Un lembo del lenzuolo, ripiegato (q = 0) o aperto (q = 1) attorno alla sua piega: colonne da c a c + n, mezza altezza alla volta.
  function lembo(col, n, riga, x, y, q, asse, cerniera) {
    const [sx, sy, w, h] = P.lenzuolo, cw = w / 4, ch = h / 2, k = 2 * q - 1, lw = 21.5 * n, lh = 31;
    if (abs(k) < .02) return;
    con({ px: asse === 'x' ? cerniera : 0, py: asse === 'y' ? cerniera : 0, sx: asse === 'x' ? k : 1, sy: asse === 'y' ? k : 1 }, () => {
      c.drawImage(foglio, sx + cw * col, sy + ch * riga, cw * n, ch, x, y, lw + .4, lh + .4);
      if (q < 1) { const v = c.globalAlpha; c.globalAlpha = v * .2 * (1 - q); c.fillStyle = '#13274c'; c.fillRect(x, y + 1, lw, lh - 1.5); c.globalAlpha = v; } });
  }
  const cima = t => t < 2 ? 34 : t < 2.45 ? 34 - 26 * tra(t, 2, 2.4) : 8 + 5 * tra(t, 3.95, 4.3) - 5 * ponte(t, 3.3, 3.45, 3.55, 3.75);
  function apre(t) {
    const q1 = tra(t, 2.45, 2.72), q2 = tra(t, 2.74, 3.05), q3 = lim(pop(t, 3.05, 3.4)), y = cima(t);
    const a = META - 21.5 + 10.75 * (1 - q1);
    if (q3 > 0) {
      // Aperto del tutto: sventola una volta, due, e si calma.
      const forza = ponte(t, 3.25, 3.42, 3.6, 4.35), [sx, sy, w, h] = P.lenzuolo, n = 43;
      if (q3 < 1) { lembo(0, 4, 0, SX, y, 1, 'x', SX); lembo(0, 4, 1, SX, y + 31, q3, 'y', y + 31); return; }
      for (let i = 0; i < n; i++) { const u = (i + .5) / n, su = forza * sin(t * 15 - abs(u - .5) * 7); c.drawImage(foglio, sx + w * i / n, sy, w / n, h, SX + 86 * i / n, y + 2.2 * su * sin(u * PI), 86 / n + .5, 62 * (1 - .17 * forza - .15 * su)); }
      return;
    }
    if (q2 > 0) { lembo(1, 2, 0, a, y, 1, 'x', a); lembo(0, 1, 0, a - 21.5, y, q2, 'x', a); lembo(3, 1, 0, a + 43, y, q2, 'x', a + 43); return; }
    lembo(1, 1, 0, a, y, 1, 'x', a); if (q1 > 0) lembo(2, 1, 0, a + 21.5, y, q1, 'x', a + 21.5);
  }
  function mollette(t) { c.fillStyle = '#c4281b'; [SX + 3, DX - 6].forEach((x, i) => { const q = pop(t, 4.55 + i * .4, 4.75 + i * .4); if (q > 0) c.fillRect(x, FILO - 4 - 6 * (1 - lim(q)), 3, 8); }); }
  function donna(t) {
    const x = tappe(t, [[.1, 541], [.8, 548], [1.95, META - 4], [5.35, META - 4], [7.1, 548], [7.75, 541]]), sotto = 100 * (1 - tra(t, 0, .8)) + 100 * tra(t, 7.05, 7.75);
    const verso = t < 5.1 ? 1 : gira(t, 5.1, 1), cammina = ponte(t, .1, .2, 1.85, 1.95) + ponte(t, 5.4, 5.5, 7.6, 7.7), y = 109 + sotto - 1.8 * cammina * abs(sin(t * 9.5));
    // Le mani seguono gli angoli del lenzuolo, poi mettono le mollette.
    const tiene = tra(t, 1.95, 2.3) * (1 - tra(t, 5, 5.25)), largo = 9.5 + 10 * tra(t, 2.45, 2.72) + 14 * tra(t, 2.74, 3.05), alto = cima(t) + 2;
    const mani = [[META - largo - 3 * ponte(t, 4.4, 4.55, 4.7, 4.85), alto], [META + largo + 3 * ponte(t, 4.8, 4.95, 5, 5.15), alto]];
    const riposo = [[x - 6 * verso + 5 * cammina * sin(t * 9.5), y - 54], [x + 25 * verso, y - 64]];
    const mano = mani.map((m, i) => [riposo[i][0] + (m[0] - riposo[i][0]) * tiene, riposo[i][1] + (m[1] - riposo[i][1]) * tiene]);
    const braccio = i => { const px = x + (i ? 4 : 2) * verso, py = y - 85, dx = mano[i][0] - px, dy = mano[i][1] - py; con({ x: px, y: py, r: Math.atan2(dy, dx), sx: Math.hypot(dx, dy) / 33 }, 'bracciod'); };
    entro(480, -60, 420, 146, () => {
      braccio(0);
      con({ x, y, sx: verso, r: .02 * cammina * sin(t * 9.5) }, () => {
        const [sx, sy, w, h, a, b] = P.vestito, soffio = .5 + .5 * sin(t * 1.7);
        for (let i = 0; i < h; i += 2) { const k = i / h, q = k > .3 ? pow((k - .3) / .7, 1.4) : 0; c.drawImage(foglio, sx, sy + i, w, 2, a + q * verso * ((3 + 5 * soffio) * (.6 + .4 * sin(t * 5 - k * 5)) + 3 * cammina * sin(t * 9.5)), b + i / 2, w / 2, 1.35); }
        con({ px: 0, py: -97, r: -.1 * ponte(t, 3.2, 3.4, 3.6, 3.9) + .06 * tiene * sin(t * 4) }, 'capo'); });
      if (t < 2.2) { const q = tra(t, 1.95, 2.18), hx = mano[1][0] + 2, hy = mano[1][1] + 6; con({ x: hx + (META - hx) * q, y: hy + (cima(t) + 13 - hy) * q, sx: 1 + .08 * q, sy: 1 + .25 * q }, 'piegato'); }
      braccio(1);
    });
  }
  // Il pezzo di filo che passa davanti a lei quando sta dietro.
  function filo() {
    c.strokeStyle = '#fff4d8'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(562, 5);
    c.bezierCurveTo(562 + 143 / 6, 5 + 11 / 6, 705 - 48, 16, 705, 16); c.bezierCurveTo(705 + 48, 16, 850 - 145 / 6, 5 + 11 / 6, 850, 5); c.stroke();
  }

  // --- Il tetto: un antennista prova ad aggiustare l'antenna, si gratta la testa e se ne va. Appena è via, lei si raddrizza da sola.
  const PALO = 302, TETTO = 87;
  // Quando la scuote (da 4,5 a 5,9 secondi) il resto della storia aspetta.
  const SCUOTE = 4.5, SMETTE = 5.9, fase = t => t < SCUOTE ? t : max(SCUOTE, t - (SMETTE - SCUOTE)), furia = t => ponte(t, SCUOTE, SCUOTE + .25, SMETTE - .2, SMETTE);
  const storta = ora => {
    const t = fase(ora), scossa = furia(ora) * (.34 + .1 * sin(ora * 5)) * sin(ora * 27);
    const cade = (a, s) => { const u = t - a; return u <= 0 ? 0 : u < .16 ? s * (u / .16) * (u / .16) : s * (1 - .3 * Math.exp(-(u - .16) * 7) * abs(sin((u - .16) * 16))); };   // cade e rimbalza
    const regge = 1 - tra(t, 4.05, 4.4);
    return scossa + .05 * sin(t * 24) * ponte(t, 1.95, 2.05, 3.15, 3.3) + (t < 4.75 ? cade(3.5, .62) * regge : cade(4.8, .95)) * (1 - tra(t, 8.15, 8.3)) + (t > 8.2 ? .3 * sin((t - 8.2) * 24) * Math.exp(-(t - 8.2) * 4.5) : 0);
  };
  const antenna = a => con({ px: PALO, py: TETTO, r: a }, 'antenna');
  function tecnico(ora) {
    const t = fase(ora), rabbia = furia(ora), strattone = rabbia * sin(ora * 27);
    const x = 5 * strattone + tappe(t, [[.1, 228], [.85, 230], [1.65, 268], [3.3, 268], [3.5, 257], [3.85, 257], [4.02, 268], [4.95, 268], [5.15, 260], [7.05, 260], [7.7, 230], [8.15, 228]]), sotto = 142 * (1 - tra(t, .25, .95)) + 142 * tra(t, 7.6, 8.15);
    const lato = t < 6.95 ? 1 : gira(t, 6.95, 1), cammina = ponte(t, .3, .4, 1.55, 1.65) + ponte(t, 7.15, 7.25, 8.05, 8.15), y = 88 + sotto - 1.8 * cammina * abs(sin(t * 10)), scala = ponte(t, 0, .28, 8.2, 8.5), a = storta(ora);
    const lavora = ponte(t, 1.75, 1.95, 3.15, 3.3), fiero = ponte(t, 3.28, 3.42, 3.52, 3.6), regge = ponte(t, 4, 4.12, 4.6, 4.72), gratta = ponte(t, 5.2, 5.42, 6.3, 6.5), boh = ponte(t, 6.42, 6.58, 6.85, 6.98), salto = 5 * arco(t, 3.52, 3.72) + 5 * arco(t, 4.82, 5.02) + 4 * rabbia * abs(sin(ora * 13.5));
    entro(150, -90, 260, TETTO + 90, () => {
      con({ x: 226, y: 88 + 78 * (1 - scala) }, 'scala');
      const px = x, py = y - salto;
      // La cassetta: in mano quando arriva e quando va via, per terra mentre lavora.
      const terra = tra(t, 1.55, 1.75) * (1 - tra(t, 6.9, 7.05)), cx = px - 20 * lato, cy = py - 27; if (t > .3) con({ x: cx + (238 - cx) * terra, y: cy + (87 - cy) * terra }, 'cassetta');
      // Dove vanno le mani, un gesto dopo l'altro.
      const alto = d => [PALO + d * sin(a), TETTO - d * cos(a)], testa = [px + 2 * lato, py - 119];
      const gesti = [[lavora, [PALO - 3, 60], [PALO - 6 + 3 * sin(t * 12), 42 + 5 * sin(t * 12)]], [fiero, [px - 15, py - 52], [px + 17, py - 52]], [regge, alto(28), alto(46)], [gratta, [testa[0] - 7 + 3.5 * sin(t * 19), testa[1] - 9 + 1.5 * cos(t * 19)], [px + 27, py - 66 + 2 * sin(t * 4)]], [boh, [px - 34, py - 84], [px + 36, py - 84]]];
      const mano = [[px - 17 * lato, py - 46], [px + 19 * lato, py - 48]]; for (const [w, sn, dx] of gesti) [sn, dx].forEach((m, i) => { mano[i][0] += (m[0] - mano[i][0]) * w; mano[i][1] += (m[1] - mano[i][1]) * w; });
      const braccio = i => { const sx = px + (i ? 9 : -9) * lato, sy = py - 85, dx = mano[i][0] - sx, dy = mano[i][1] - sy; con({ x: sx, y: sy, r: Math.atan2(dy, dx), sx: max(.45, Math.hypot(dx, dy) / 34) }, 'bracciot'); };
      if (gratta < .3) braccio(0);
      con({ x: px, y: py, sx: lato, r: .02 * cammina * sin(t * 10) + .07 * strattone }, () => { timbra('tuta');
        con({ px: 0, py: -96, r: -.16 * (lavora + regge) - .05 * fiero + .12 * gratta + .07 * gratta * sin(t * 4) + .1 * boh + .12 * strattone, y: -2 * boh }, () => { timbra('capot'); if (gratta < .5) timbra('coppola'); }); });
      if (gratta >= .3) braccio(0);
      if (lavora > .3) con({ x: mano[1][0], y: mano[1][1], r: -.35 + .3 * sin(t * 12), sx: lavora, sy: lavora }, 'chiave');
      if (gratta >= .5) { braccio(1); con({ x: mano[1][0] + 5, y: mano[1][1] + 130, px: 0, py: -126, r: .5 }, 'coppola'); }
      else braccio(1);
    });
    // Non ci capisce niente.
    const q = ponte(t, 5.35, 5.55, 6.4, 6.6); if (q > .02) { const v = c.globalAlpha; c.globalAlpha = v * q; c.font = '46px Display, Georgia, serif'; c.textAlign = 'center'; c.fillStyle = '#fff4d8'; for (const [dx, dy, r, k] of [[-37, -88, -.25, 1], [44, -72, .22, .72]]) { c.save(); c.translate(x + dx + 2 * sin(t * 5 + dx), y + dy); c.rotate(r + .08 * sin(t * 6 + dx)); c.scale(k * q, k * q); c.fillText('?', 0, 0); c.restore(); } c.textAlign = 'start'; c.globalAlpha = v; }
    // Tutto vibra mentre la scuote.
    if (rabbia > .3) { const v = c.globalAlpha; c.globalAlpha = v * rabbia; c.strokeStyle = '#fff4d8'; c.lineWidth = 2.6; c.lineCap = 'round'; for (const [d, w] of [[76, .66], [60, .78]]) { c.beginPath(); c.arc(PALO, TETTO, d + 3 * sin(ora * 31), -PI / 2 + w - .11, -PI / 2 + w + .11); c.stroke(); } c.globalAlpha = v; }
    const u = (t - 1.95) % .5; if (lavora > .8) for (const s of [-.8, 0, .8]) { c.strokeStyle = '#ffcb54'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(PALO + 9 * cos(s - .4), 40 + 9 * sin(s - .4)); c.lineTo(PALO + (9 + 20 * u) * cos(s - .4), 40 + (9 + 20 * u) * sin(s - .4)); c.stroke(); }
  }

  // --- Chi è di scena: uno alla volta, e mai insieme alla storiella di una finestra
  const scene = { balcone: { d: 7.7, f: balcone }, terrazza: { d: 7.8, f: donna }, antenna: { d: 10.6, f: tecnico } }, vive = {}, smette = {};
  let sopra = '';
  function smetti(tranne) { for (const k in vive) if (k !== tranne) { smette[k] ??= 0; if (k === 'terrazza') telo.via = telo.steso; } }
  function chiama(k) {
    sopra = k; if (Finestre.ferme()) return;
    Finestre.smetti(); smetti(k);
    if (k in smette) { delete smette[k]; vive[k] = 0; }
    if (!(k in vive)) { vive[k] = 0; if (k === 'terrazza') telo.via = telo.steso; }
  }
  for (const z of palazzo.querySelectorAll('.zona')) {
    z.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') chiama(z.dataset.scena); });
    z.addEventListener('pointerleave', () => { sopra = ''; });
  }
  for (const a of palazzo.querySelectorAll('.finestre a')) a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') smetti(); });

  // Chi viene interrotto sfuma: si disegna in trasparenza sopra il palazzo fermo.
  function recita(k) { if (!(k in vive)) return; c.save(); if (k in smette) c.globalAlpha = 1 - liscio(smette[k]); scene[k].f(vive[k]); c.restore(); }
  return {
    foglio, smetti, occupate: () => !!sopra,
    // Dietro i panni: il balcone, e la donna quando è dall'altra parte del filo. tela = dove si disegna, dt = tempo passato.
    dietro(tela, dt) {
      c = tela; if (!foglio.naturalWidth) return;
      for (const k in vive) { if (k in smette) smette[k] += dt / .22; if ((vive[k] += dt) >= scene[k].d || smette[k] >= 1) { delete vive[k]; delete smette[k]; } }
      recita('balcone'); if (vive.terrazza >= DIETRO) { recita('terrazza'); filo(); }
    },
    // Davanti ai panni: il lenzuolo, la donna e la ringhiera davanti a tutti. strisce = come si muove un panno al vento.
    davanti(tela, dt, strisce) {
      c = tela; if (!foglio.naturalWidth) return;
      const t = vive.terrazza, di = t !== undefined, velo = 'terrazza' in smette ? 1 - liscio(smette.terrazza) : 1;
      // Sul filo il lenzuolo resta finché il mouse è lì: poi il posto torna libero, e la volta dopo lei ne porta un altro.
      if (telo.steso) {
        if (telo.via) telo.alfa -= dt / .3; else if (!di && sopra !== 'terrazza' && (telo.resta += dt) > 1.5) telo.alfa -= dt / .5;
        if (telo.alfa <= 0) { telo.steso = telo.via = false; telo.alfa = 1; }
      }
      if (di && t >= APPESO && !telo.steso && velo === 1) { telo.steso = true; telo.alfa = 1; telo.resta = 0; }
      if (di && t < DIETRO) recita('terrazza');
      c.save(); c.globalAlpha = velo;
      if (di && t >= 2.2 && t < APPESO) apre(t);
      c.restore();
      if (telo.steso) { c.save(); c.globalAlpha = lim(telo.alfa); strisce(foglio, ...P.lenzuolo.slice(0, 4), SX, DX - SX, FILO, 62, 2.9, di && !telo.via ? .8 * tra(t, APPESO, APPESO + 1.2) : .8); mollette(di && !telo.via ? t : 9); c.restore(); }
      // Le dita davanti alla stoffa.
      if (di && t > 2.1 && t < 5.1) { c.save(); c.globalAlpha = velo; c.fillStyle = '#e9a77f'; const l = 9.5 + 10 * tra(t, 2.45, 2.72) + 14 * tra(t, 2.74, 3.05), via = 1 - tra(t, 4.95, 5.1); for (const [x, y] of [[META - l - 3 * ponte(t, 4.4, 4.55, 4.7, 4.85), cima(t) + 1], [META + l + 3 * ponte(t, 4.8, 4.95, 5, 5.15), cima(t) + 1]]) { c.beginPath(); c.ellipse(x, y, 3.4 * via, 3 * via, 0, 0, 7); c.fill(); } c.restore(); }
      timbra('terrazza');
      antenna('antenna' in vive ? storta(vive.antenna) * ('antenna' in smette ? 1 - liscio(smette.antenna) : 1) : 0); recita('antenna');
    }
  };
})();
