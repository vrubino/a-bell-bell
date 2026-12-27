// I vicini di casa: sul balcone un uomo in canottiera annaffia le graste, in terrazza una donna stende un lenzuolo.
// Escono quando il mouse passa da quelle parti. I pezzi disegnati stanno in gente.webp, a doppia grandezza:
// per ognuno x, y, larghezza e altezza nel foglio, poi il posto nel disegno.
const Vicini = (() => {
  const P = {"antasx":[0,0,97,392,1104.0,723.5],"antadx":[99,0,97,392,1150.0,723.5],"interno":[198,0,182,386,1104.5,723.5],"uomo":[382,0,188,267,-47.5,-125.5],"vestito":[572,0,120,201,-27.5,-95.5],"ringhiera":[694,0,290,157,1077.5,837.0],"lenzuolo":[986,0,180,132,-1.0,-0.5],"testa":[0,394,81,106,-17.5,-162.0],"terrazza":[83,394,733,90,520.0,41.5],"innaffia":[818,394,99,84,22.5,-96.0],"capo":[919,394,77,84,-22.0,-131.5],"braccio":[998,394,58,76,15.5,-120.5],"pianta0":[1058,394,75,63,1078.0,862.0],"pianta1":[0,502,75,63,1113.0,862.0],"pianta2":[77,502,75,63,1149.0,862.0],"pianta3":[154,502,75,63,1185.0,862.0],"piegato":[231,502,49,58,-11.5,-9.5],"vaso0":[282,502,58,50,1083.0,891.5],"vaso1":[342,502,58,50,1118.0,891.5],"vaso2":[402,502,58,50,1154.0,891.5],"vaso3":[462,502,58,50,1190.0,891.5],"bracciod":[522,502,89,34,-7.0,-7.0],"dita":[613,502,31,27,30.5,-95.5]};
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
  const gira = (t, a, da) => { const v = cos(PI * tra(t, a, a + .26)) * da; return abs(v) < .1 ? .1 * da : v; };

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
  const SX = 690, DX = 776;
  const telo = { u: 0, resta: 0, alfa: 0 };          // quanto lenzuolo è steso, da quanto asciuga, quanto si vede
  function donna(t) {
    const x = tappe(t, [[.1, 541], [.8, 548], [1.9, 666], [2.4, 666], [3.7, DX - 27], [4.9, DX - 27], [6.7, 548], [7.4, 541]]), sotto = 100 * (1 - tra(t, 0, .8)) + 100 * tra(t, 6.7, 7.45);
    const verso = t < 4.65 ? 1 : gira(t, 4.65, 1), cammina = ponte(t, .1, .2, 1.8, 1.9) + .6 * ponte(t, 2.4, 2.5, 3.6, 3.7) + ponte(t, 4.95, 5.05, 7.3, 7.4), y = 109 + sotto - 1.8 * cammina * abs(sin(t * 9.5));
    const appunta = ponte(t, 1.8, 2.05, 2.3, 2.45) + ponte(t, 3.6, 3.75, 4, 4.2), tiene = ponte(t, 1.8, 2.05, 3.95, 4.25), liscia = ponte(t, 4.05, 4.25, 4.5, 4.65);
    if (t > 1.95 && t < 4.4) { telo.u = t < 2.3 ? .06 : (x + 27 - SX) / (DX - SX); telo.u = max(.06, min(1, telo.u)); telo.alfa = 1; }
    entro(480, -60, 420, 146, () => con({ x, y, sx: verso, r: .02 * cammina * sin(t * 9.5) }, () => {
      // Il braccio dietro, poi il vestito mosso dal vento, poi la testa e il braccio davanti.
      const a1 = 1.15 - 1.92 * tiene + .25 * cammina * sin(t * 9.5) * (1 - tiene), a2 = .75 - 1.4 * max(tiene * .92, appunta) + .55 * liscia * sin(t * 9);
      con({ x: 5, y: -85, r: a1 }, 'bracciod');
      const [sx, sy, w, h, a, b] = P.vestito, soffio = .5 + .5 * sin(t * 1.7);
      for (let i = 0; i < h; i += 2) { const k = i / h, q = k > .3 ? pow((k - .3) / .7, 1.4) : 0; c.drawImage(foglio, sx, sy + i, w, 2, a + q * verso * ((3 + 5 * soffio) * (.6 + .4 * sin(t * 5 - k * 5)) + 3 * cammina * sin(t * 9.5)), b + i / 2, w / 2, 1.35); }
      con({ px: 0, py: -97, r: -.12 * tiene + .1 * liscia }, 'capo');
      con({ x: 2, y: -85, r: a2 }, () => { if (t < 3.7) { const g = 1 - .75 * tra(t, 2.4, 3.6); con({ x: 30, y: 3, r: -a2, sx: g, sy: g }, 'piegato'); } timbra('bracciod'); }); }));
  }

  // --- Chi è di scena: uno alla volta, e mai insieme alla storiella di una finestra
  const scene = { balcone: { d: 7.7, f: balcone }, terrazza: { d: 7.5, f: donna } }, vive = {}, smette = {};
  let sopra = '';
  function smetti(tranne) { for (const k in vive) if (k !== tranne) smette[k] ??= 0; }
  function chiama(k) {
    sopra = k; if (Finestre.ferme()) return;
    Finestre.smetti(); smetti(k);
    if (k in smette) { delete smette[k]; vive[k] = 0; }
    if (!(k in vive)) { vive[k] = 0; if (k === 'terrazza') telo.via = telo.u > 0; }
  }
  for (const z of palazzo.querySelectorAll('.zona')) {
    z.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') chiama(z.dataset.scena); });
    z.addEventListener('pointerleave', () => { sopra = ''; });
  }
  for (const a of palazzo.querySelectorAll('.finestre a')) a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') smetti(); });

  // Chi viene interrotto sfuma: si disegna in trasparenza sopra il palazzo fermo.
  function recita(k) { if (!(k in vive)) return; c.save(); if (k in smette) c.globalAlpha = 1 - liscio(smette[k]); scene[k].f(vive[k]); c.restore(); }
  return {
    foglio, smetti,
    // Prima dei panni: il balcone. telaio = la tela, dt = tempo passato.
    balcone(tela, dt) {
      c = tela; if (!foglio.naturalWidth) return;
      for (const k in vive) { if (k in smette) smette[k] += dt / .22; if ((vive[k] += dt) >= scene[k].d || smette[k] >= 1) { delete vive[k]; delete smette[k]; } }
      recita('balcone');
    },
    // Dopo i panni: il lenzuolo, la donna e la ringhiera davanti a tutti. strisce = come si muove un panno al vento.
    terrazza(tela, dt, strisce) {
      c = tela; if (!foglio.naturalWidth) return;
      const di = 'terrazza' in vive, t = vive.terrazza;
      if (telo.u) {
        if (telo.via) { telo.alfa -= dt / .3; }                                     // ricomincia: quello di prima è già asciutto
        else if (!di && telo.u < 1) telo.alfa -= dt / .25;                          // interrotta a metà
        else if (!di && (telo.resta += dt) > 12 && sopra !== 'terrazza') telo.alfa -= dt / .6;
        if (di) telo.resta = 0;
        if (telo.alfa <= 0) { telo.u = 0; telo.via = false; }
      }
      const steso = () => { if (!telo.u) return; const [x, y, w, h] = P.lenzuolo, cade = di && !telo.via ? .25 + .75 * tra(t, 2, 2.5) : 1; c.save(); c.globalAlpha = lim(telo.alfa); strisce(foglio, x, y, w, h, SX, (DX - SX) * telo.u, 13, 62 * cade); c.fillStyle = '#c4281b'; for (const v of [0, 1]) if (!v || telo.u > .97) c.fillRect(SX + 2 + v * (DX - SX - 7), 9, 3, 8); c.restore(); };
      steso(); recita('terrazza'); timbra('terrazza');
    }
  };
})();
