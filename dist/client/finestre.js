// Le finestre del palazzo: passando sopra una lettera parte una storiella e si legge la parola; il clic apre la scheda.
// o = centro del davanzale; a = apertura della finestra; v = finestra vuota nel foglio;
// p = pezzi del disegno nel foglio (x, y, larghezza, altezza, posto nel palazzo).
const FINESTRE = {
  A: { id: "P0156", parola: "Acjìdde", vuol: "uccello", o: [119, 398], a: [56, 192, 126, 208, 0], v: [0, 768, 123, 80, 56, 321], p: {"zampe": [150, 437, 31, 24, 111, 377], "busto": [516, 298, 111, 71, 56, 321], "ala": [502, 381, 53, 36, 84, 344], "testa": [491, 437, 35, 13, 144, 330]} },
  B: { id: "P0640", parola: "Baccalè", vuol: "baccalà", o: [289, 384], a: [226, 178, 126, 208, 0], v: [235, 768, 122, 74, 230, 304], p: {"corpo": [243, 298, 122, 74, 230, 304], "fritto": [0, 298, 133, 81, 223, 301], "padella": [557, 381, 144, 35, 230, 355]} },
  C: { id: "P0857", parola: "Cambène", vuol: "campana", o: [459, 378], a: [396, 178, 126, 208, 1], v: [250, 659, 90, 100, 415, 279], p: {"corpo": [337, 437, 21, 21, 448, 358], "campana": [515, 193, 90, 93, 415, 279]} },
  D: { id: "P1544", parola: "Diavulìcchj", vuol: "peperoncino", o: [629, 382], a: [566, 178, 126, 208, 0], v: [68, 659, 101, 106, 580, 277], p: {"corpo": [766, 0, 101, 106, 580, 277], "vampa": [275, 0, 109, 125, 576, 256]} },
  E: { id: "P1631", parola: "Edre", vuol: "edera", o: [799, 384], a: [736, 178, 126, 208, 0], v: [0, 466, 146, 191, 726, 269], p: {"corpo": [0, 0, 146, 191, 726, 269], "foglia": [831, 381, 31, 30, 784, 317]} },
  F: { id: "P1772", parola: "Fechedìnj", vuol: "fichi d’India", o: [965, 394], a: [902, 188, 126, 208, 1], v: [496, 466, 80, 118, 926, 281], p: {"corpo": [386, 0, 80, 118, 926, 281], "fiore": [782, 381, 30, 33, 951, 328]} },
  G: { id: "P2018", parola: "Gràppe", vuol: "grappolo", o: [1150, 394], a: [1087, 188, 126, 208, 0], v: [780, 466, 94, 108, 1105, 297], p: {"corpo": [670, 0, 94, 108, 1105, 297]} },
  J: { id: "P2099", parola: "Jàtte", vuol: "gatto", o: [119, 666], a: [56, 460, 126, 208, 1], v: [148, 466, 95, 155, 83, 572], p: {"corpo": [135, 298, 38, 76, 140, 651], "gatto": [124, 193, 74, 102, 83, 572]} },
  L: { id: "P2154", parola: "Làmbe", vuol: "lampada", o: [289, 652], a: [226, 446, 126, 208, 0], v: [0, 659, 66, 107, 257, 547], p: {"corpo": [457, 193, 56, 96, 262, 547], "fiamma": [400, 381, 25, 42, 277, 594], "sopra": [175, 298, 66, 76, 257, 578]} },
  M: { id: "P2335", parola: "Marajòttele", vuol: "rana", o: [459, 652], a: [396, 446, 126, 208, 1], v: [743, 659, 134, 82, 393, 577], p: {"corpo": [739, 193, 134, 82, 393, 577]} },
  N: { id: "P3011", parola: "Nettevàgghj", vuol: "pipistrello", o: [629, 642], a: [566, 446, 126, 208, 0], v: [613, 659, 128, 84, 566, 550], p: {"alasx": [689, 298, 61, 63, 566, 563], "aladx": [752, 298, 61, 62, 633, 563], "testa": [695, 193, 42, 84, 609, 550]} },
  O: { id: "P3314", parola: "Ore", vuol: "ora", o: [799, 651], a: [736, 446, 126, 208, 0], v: [431, 659, 92, 98, 754, 558], p: {"corpo": [289, 193, 92, 98, 754, 558], "ore": [360, 437, 21, 21, 782, 586], "minuti": [814, 381, 15, 30, 796, 576], "perno": [528, 437, 12, 10, 793, 598]} },
  P: { id: "P3526", parola: "Pèchere", vuol: "pecora", o: [965, 662], a: [902, 456, 126, 208, 0], v: [125, 768, 108, 77, 917, 587], p: {"corpo": [276, 437, 59, 22, 935, 642], "lana": [367, 298, 95, 74, 917, 587], "testa": [265, 381, 50, 46, 975, 588], "nudo": [317, 381, 81, 45, 918, 607], "rasoio": [184, 381, 30, 53, 951, 553]} },
  Q: { id: "P4010", parola: "Quintadèceme", vuol: "plenilunio", o: [1150, 655], a: [1087, 456, 126, 208, 1], v: [525, 659, 86, 86, 1108, 571], p: {"corpo": [607, 193, 86, 86, 1108, 571], "berretto": [0, 381, 104, 54, 1110, 557]} },
  R: { id: "P4182", parola: "Rezòle", vuol: "brocca di creta", o: [119, 934], a: [56, 728, 126, 208, 0], v: [342, 659, 87, 100, 84, 840], p: {"corpo": [200, 193, 87, 100, 84, 840], "creta": [427, 381, 73, 40, 84, 901], "tornio": [183, 437, 91, 24, 74, 924], "vaso": [383, 193, 72, 98, 84, 841]} },
  S: { id: "P4589", parola: "Scherzòne", vuol: "serpente", o: [289, 920], a: [226, 714, 126, 208, 1], v: [245, 466, 125, 152, 232, 833], p: {"corpo": [148, 0, 125, 152, 232, 833]} },
  T: { id: "P5195", parola: "Taràntele", vuol: "ragno", o: [459, 916], a: [396, 714, 126, 208, 0], v: [372, 466, 122, 127, 398, 795], p: {"corpo": [464, 298, 4, 74, 457, 793], "ragno": [0, 193, 122, 103, 398, 819], "tamburello": [470, 298, 44, 73, 438, 844]} },
  U: { id: "P5511", parola: "Uève", vuol: "uovo", o: [629, 920], a: [566, 714, 126, 208, 1], v: [171, 659, 77, 103, 591, 823], p: {"corpo": [106, 381, 76, 53, 592, 873], "uovo": [629, 298, 58, 67, 601, 823], "coppa": [703, 381, 77, 33, 591, 871], "lustro": [383, 437, 12, 20, 615, 841], "pulcino": [815, 298, 43, 56, 609, 832]} },
  V: { id: "P5742", parola: "Vòlpe", vuol: "volpe", o: [799, 920], a: [736, 714, 126, 208, 0], v: [578, 466, 92, 110, 754, 818], p: {"corpo": [468, 0, 92, 110, 754, 818], "zampa": [0, 437, 148, 27, 795, 908], "piumetta": [397, 437, 38, 20, 779, 860]} },
  Z: { id: "P5836", parola: "Zàppe", vuol: "zappa", o: [965, 930], a: [902, 724, 126, 208, 0], v: [672, 466, 106, 109, 919, 828], p: {"corpo": [562, 0, 106, 109, 919, 828], "terra": [437, 437, 52, 20, 984, 917], "germoglio": [216, 381, 47, 47, 989, 880]} }
};
const Finestre = (() => {
  const palazzo = document.querySelector('.palazzo');
  if (!palazzo) return null;
  const { sin, cos, abs, max, min, pow, PI } = Math, K = 1.02, vive = {}, smette = {};     // storielle in corso, e quelle interrotte che stanno sfumando
  const foglio = new Image(); foglio.src = 'disegni.webp';
  // Storielle solo dove c'è un mouse e dove il movimento è gradito: sui telefoni il disegno resta fermo.
  const calma = matchMedia('(prefers-reduced-motion: reduce)'), mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const ferme = () => calma.matches || !mouse.matches;
  let c, L;                                          // tela e finestra che si sta disegnando

  // --- Tempo
  const lim = v => max(0, min(1, v)), liscio = v => { v = lim(v); return v * v * (3 - 2 * v); };
  const tra = (t, a, b) => liscio((t - a) / (b - a));                       // da 0 a 1
  const ponte = (t, a, b, d, e) => tra(t, a, b) * (1 - tra(t, d, e));       // su, resta, giù
  const arco = (t, a, b) => t > a && t < b ? sin((t - a) / (b - a) * PI) : 0;
  const pop = (t, a, b) => { const u = lim((t - a) / (b - a)); return u && 1 + 2.2 * pow(u - 1, 3) + 1.2 * pow(u - 1, 2); };

  // --- Disegno: le coordinate sono rispetto al centro del davanzale, verso l'alto negative.
  const X = x => L.o[0] + x * K, Y = y => L.o[1] + y * K;
  function con(m, fai) {
    const px = X(m.px || 0), py = Y(m.py || 0);
    c.save(); c.translate(px + (m.x || 0), py + (m.y || 0)); c.rotate(m.r || 0); c.scale(m.sx ?? 1, m.sy ?? 1); c.translate(-px, -py);
    if (m.alfa !== undefined) c.globalAlpha *= lim(m.alfa);
    fai(); c.restore();
  }
  const timbra = n => { const [x, y, w, h, a, b] = L.p[n]; c.drawImage(foglio, x, y, w, h, a, b, w, h); };
  const pezzo = (n, m) => m ? (m.alfa === undefined || m.alfa > .01) && con(m, () => timbra(n)) : timbra(n);
  function onda(n, f, colonne) {
    const [x, y, w, h, a, b] = L.p[n];
    if (colonne) for (let i = 0; i < w; i += 2) c.drawImage(foglio, x + i, y, min(2, w - i), h, a + i, b + f(i / w), min(2, w - i) + .5, h);
    else for (let i = 0; i < h; i += 2) c.drawImage(foglio, x, y + i, w, min(2, h - i), a + f(i / h), b + i, w, min(2, h - i) + .5);
  }
  function tondo(x, y, r, colore, ry = r) { if (r <= 0 || ry <= 0) return; c.fillStyle = colore; c.beginPath(); c.ellipse(X(x), Y(y), r * K, ry * K, 0, 0, 7); c.fill(); }
  function tratto(punti, colore, w) { c.strokeStyle = colore; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); punti.forEach(([x, y], i) => i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y))); c.stroke(); }
  function curva(p, colore, w) {
    c.strokeStyle = colore; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(X(p[0][0]), Y(p[0][1]));
    for (let i = 0; i < p.length - 1; i++) { const a = p[max(0, i - 1)], b = p[i], d = p[i + 1], e = p[min(p.length - 1, i + 2)]; c.bezierCurveTo(X(b[0] + (d[0] - a[0]) / 6), Y(b[1] + (d[1] - a[1]) / 6), X(d[0] - (e[0] - b[0]) / 6), Y(d[1] - (e[1] - b[1]) / 6), X(d[0]), Y(d[1])); }
    c.stroke();
  }
  function forma(punti, colore) { c.fillStyle = colore; c.beginPath(); punti.forEach(([x, y], i) => i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y))); c.closePath(); c.fill(); }
  const palpebra = (x, y, w, colore) => { c.strokeStyle = colore; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.arc(X(x), Y(y - w * .5), w * K, .45, PI - .45); c.stroke(); };
  function entro(x, y, w, h, fai) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); fai(); c.restore(); }
  function apertura(fai) { const [x, y, w, h, tonda] = L.a; c.save(); c.beginPath(); if (tonda) { c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, PI, 0); c.lineTo(x + w, y + h); } else c.rect(x, y, w, h); c.clip(); fai(); c.restore(); }
  function squilli(x, y, r, t, colore, forza) { for (const v of [-1, 1]) for (let i = 0; i < 2; i++) { const u = (t * 2.2 + i / 2) % 1; c.strokeStyle = colore; c.globalAlpha = forza * (1 - u); c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.arc(X(x), Y(y), (r + u * 15) * K, v > 0 ? -.42 : PI - .42, v > 0 ? .42 : PI + .42); c.stroke(); c.globalAlpha = 1; } }

  // --- La volpe e l'uovo recitano insieme: ognuno compare anche nella storiella dell'altro.
  function accanto(k, fai) { const qui = L; L = FINESTRE[k]; fai(); L = qui; }
  function uovo(t, { ap, r = 0, crepa = 0, x = 0, y = 0, giro = 0, spavento = 0 }) {
    const m = { px: 0, py: -36, r }; timbra('corpo');
    const taglio = sotto => { c.beginPath(); c.moveTo(X(-60), Y(sotto ? 40 : -160)); for (let i = 0; i <= 8; i++) c.lineTo(X(-32 + i * 8), Y(-61 + (i % 2 ? 4.5 : -4.5))); c.lineTo(X(60), Y(sotto ? 40 : -160)); c.closePath(); c.clip(); };
    if (ap < .01) { pezzo('uovo', m); if (crepa > 0 && crepa < 1) { const n = 1 + Math.floor(crepa * 8); tratto([...Array(n + 1)].map((_, i) => [-24 + i * 5.4, -61 + (i % 2 ? 4 : -4)]), '#8a6a4c', 1.6); } timbra('coppa'); pezzo('lustro', m); return; }
    con({ x: x * K, y: 9 - 24 * ap + y, px: 0, py: -40, r: giro }, () => { timbra('pulcino'); if (spavento > .3) for (const q of [-8, 8]) { tondo(q, -60, 6.6, '#fffaf0'); tondo(q + 2, -60, 2, '#13274c'); } });
    con(m, () => { taglio(true); timbra('uovo'); }); con({ ...m, y: -32 * ap, x: -9 * ap, r: -.35 * ap }, () => { taglio(false); timbra('uovo'); }); timbra('coppa');
  }
  function volpe({ x = 0, y = 0, r = 0, lecca = 0, fase = 0, fischia = 0, sgrana = 0, strabica = 0, chiusi = 0 }) {
    const [ax, ay, aw, ah] = L.a;
    entro(ax - 110, ay - 40, aw + 170, ah + 40, () => con({ px: 0, py: 0, x: x * K, y, r }, () => { timbra('corpo');
      if (lecca > .05) { const q = 6.5 * sin(fase); tondo(q, -13.5 + abs(q) * -.25, 4.6 * lecca, '#c4281b', 3.6 * lecca); }
      if (fischia > .3) { tondo(2, -11, 3, '#7d1f1a', 3.4); }
      for (const q of [-14, 14]) {
        if (sgrana > .05) { tondo(q, -59, 7.6 * sgrana, '#fffaf0'); tondo(q - 2.6, -58, 2.6, '#13274c'); }
        if (strabica > .05) { tondo(q, -59, 7.4, '#fffaf0'); tondo(q - Math.sign(q) * 3.6, -55.5, 2.9, '#13274c'); }
        if (chiusi > .2 || fischia > .3) { tondo(q, -59, 5.6, '#de6a2b', 6.2); palpebra(q, -59, 5, '#13274c'); }
      } }));
  }

  // --- Le storielle: d = durata in secondi; ognuna comincia e finisce con il disegno fermo.
  const storie = {
    // L'uccello vola via e torna.
    A: { d: 4, f(t) {
      const su = lim((t - .3) / 1.5), giu = 1 - pow(1 - lim((t - 2.5) / 1.15), 2);
      if (su >= 1 && t < 2.5) return;
      const via = t < 2.5, m = via ? { x: 430 * pow(su, 1.35), y: -400 * pow(su, 1.15) + 7 * arco(t, 0, .3) } : { x: -250 * (1 - giu), y: -190 * pow(1 - giu, 1.4) - 9 * arco(t, 3.65, 3.95) };
      const aria = via ? tra(t, .28, .4) : 1 - tra(t, 3.45, 3.65), q = via ? 1 - .3 * su : .8 + .2 * giu;
      con({ px: 0, py: -40, ...m, r: aria * (via ? -.32 : .16), sx: q, sy: q * (1 - .1 * arco(t, 0, .3)) }, () => {
        if (aria < .5) timbra('zampe'); timbra('busto');
        pezzo('ala', { px: 8, py: -44, r: aria * (.55 + .95 * sin(t * 30)), sy: 1 - .15 * aria }); timbra('testa'); });
    } },
    // Il baccalà si tuffa in padella ed esce dorato.
    B: { d: 4.2, f(t) {
      const pad = pop(t, .05, .4) * (1 - tra(t, 2.75, 3.05)), dentro = ponte(t, .55, 1, 2.15, 2.5), cotto = tra(t, 1.25, 1.9) * (1 - tra(t, 3.6, 4.1)), frigge = ponte(t, .95, 1.1, 2.05, 2.2);
      const y = -26 * arco(t, .3, .95) + 21 * dentro - 40 * arco(t, 2.15, 2.8), r = frigge * .035 * sin(t * 45) + 2 * PI * tra(t, 2.2, 2.8) + .12 * arco(t, .3, .95), m = { px: 0, py: -44, y, r, sx: 1 - .1 * dentro, sy: 1 - .42 * dentro };
      if (pad > 0) con({ px: 0, py: 0, sx: pad, sy: pad }, () => tondo(0, -24, 49, '#e9a21f', 7));
      pezzo('corpo', m); pezzo('fritto', { ...m, alfa: cotto });
      if (pad > 0) pezzo('padella', { px: 0, py: 0, sx: pad, sy: pad });
      for (let i = 0; i < 9; i++) { const u = (t * 1.9 + i * .37) % 1; c.globalAlpha = frigge * (1 - u); tondo(-40 + (i * 29) % 82, -26 - 30 * u, 2 + 2.6 * u, i % 2 ? '#fff4d8' : '#ffdf8e'); c.globalAlpha = 1; }
      const b = arco(t, 2.85, 3.5); for (const [x, y0, q] of [[-46, -80, 6], [40, -76, 5], [22, -14, 4]]) if (b) { tratto([[x - q * b, y0], [x + q * b, y0]], '#fffaf0', 2.2); tratto([[x, y0 - q * b], [x, y0 + q * b]], '#fffaf0', 2.2); }
    } },
    // La campana suona a distesa.
    C: { d: 3.4, f(t) {
      const a = tra(t, 0, .35) * (1 - tra(t, 2.3, 3.3)), r = .5 * a * sin(t * 6.6);
      con({ px: 0, py: -95, r }, () => { pezzo('corpo', { px: 0, py: -70, r: .3 * a * sin(t * 6.6 - 1) }); timbra('campana'); });
      squilli(0, -46, 50, t, '#ffbf3d', a);
    } },
    // I peperoncini svolazzano e prendono fuoco.
    D: { d: 3.2, f(t) {
      const a = ponte(t, 0, .4, 2.4, 3.1), f = pop(t, .7, 1.05) * (1 - tra(t, 2.1, 2.5));
      if (f > 0) pezzo('vampa', { px: 0, py: -6, sx: f * (1 + .06 * sin(t * 23)), sy: f * (1 + .13 * sin(t * 17)), r: .05 * sin(t * 11) });
      pezzo('corpo', { px: 0, py: -100, r: a * .24 * sin(t * 8), sx: 1 + a * .09 * sin(t * 15), sy: 1 + .05 * a * sin(t * 13) });
      for (let i = 0; i < 6; i++) { const u = (t * 1.1 + i / 6) % 1; c.globalAlpha = lim(f) * (1 - u); tondo(-30 + (i * 37) % 64 + 8 * sin(t * 5 + i), -70 - 75 * u, 2.6 * (1 - .5 * u), i % 2 ? '#ffbf3d' : '#f58a2a'); c.globalAlpha = 1; }
    } },
    // Una folata scuote l'edera e porta via qualche foglia.
    E: { d: 3.4, f(t) {
      const a = ponte(t, 0, .5, 2.2, 3.3); onda('corpo', u => a * (3 + 8 * sin(t * 5.5 + u * 7)));
      [[20, -84, .4], [-20, -30, .65], [50, 26, .9]].forEach(([x, y, q], i) => { const u = lim((t - q) / 2); if (u > 0 && u < 1) pezzo('foglia', { px: 0, py: -50, x: (x + 130 * pow(u, 1.2)) * K, y: (y + 50 - 26 * sin(u * 7 + i) + 34 * u) * K, r: u * 9 + i, sx: .85 * cos(u * 13 + i), sy: .85, alfa: min(1, 4 * (1 - u)) }); });
    } },
    // I fichi d'India fioriscono.
    F: { d: 3.8, f(t) {
      const a = ponte(t, 0, .4, 2.8, 3.6), s = .035 * a * sin(t * 7), k = u => 6 * a * pow(max(0, .74 - u) / .74, 1.3) * sin(t * 3.4); onda('corpo', k);
      [[-31, -87], [-18, -89], [31, -90], [18, -90], [1, -110], [13, -107]].forEach(([x, y], i) => { const q = pop(t, .35 + .17 * i, .75 + .17 * i) * (1 - tra(t, 2.9 + .06 * i, 3.3 + .06 * i)); if (q > 0) pezzo('fiore', { px: 0, py: -50, x: x * K + k((y + 112) / 112), y: (y + 50) * K, sx: q * 1.12, sy: q * 1.12, r: s + (1 - q) * 2 }); });
    } },
    // L'uva si spreme e riempie un bicchiere.
    G: { d: 4.4, f(t) {
      const s = ponte(t, .1, .6, 3.5, 4), b = pop(t, .25, .6) * (1 - tra(t, 3.4, 3.7)), stringe = s * ponte(t, .7, .9, 2.4, 2.7), pieno = tra(t, 1, 2.6);
      pezzo('corpo', { px: 10, py: -90, sx: 1 - .3 * s + .06 * stringe * sin(t * 14), sy: 1 - .34 * s - .05 * stringe * sin(t * 14), r: .04 * stringe * sin(t * 9) });
      for (let i = 0; i < 3; i++) { const u = (t * 1.9 + i / 3) % 1; if (stringe > .4) tondo(3 + 3 * sin(i * 5), -33 + 24 * u * u - 6 * pieno * u, 2.6, '#6f4b9e', 3.7); }
      if (b > 0) con({ px: 3, py: 0, sx: b, sy: b }, () => {
        const w = y => 11 + 4 * (-y / 27), h = -3 - 19 * pieno; if (pieno > 0) forma([[3 - w(-3), -3], [3 - w(h), h], [3 + w(h), h], [3 + w(-3), -3]], '#6f4b9e');
        forma([[3 - w(0), 0], [3 - w(-27), -27], [3 + w(-27), -27], [3 + w(0), 0]], '#ffffff38'); tratto([[3 - w(-27), -27], [3 - w(0), 0], [3 + w(0), 0], [3 + w(-27), -27]], '#fffaf0', 2.4); });
    } },
    // Il gatto si stiracchia, sbadiglia e arriccia la coda.
    J: { d: 3.8, f(t) {
      const giu = ponte(t, .05, .4, .55, .85), su = ponte(t, .7, 1.2, 2, 2.6), q = ponte(t, .3, 1, 2.8, 3.6), chiusi = ponte(t, .1, .3, 2.5, 2.7);
      const da = [[26, -8], [44, -6], [48, 18], [40, 42], [52, 54]], a = [[26, -8], [50, -10], [60, 10], [46, 25], [37, 11]], v = 3 * q * sin(t * 6);
      curva(da.map((p, i) => [p[0] + (a[i][0] - p[0]) * q + v * i / 4, p[1] + (a[i][1] - p[1]) * q]), '#13274c', 9);
      con({ px: 0, py: 0, sx: 1 + .13 * giu - .08 * su, sy: 1 - .17 * giu + .2 * su, r: .05 * su * sin(t * 3) }, () => { timbra('gatto');
        if (chiusi > .4) for (const x of [-10, 11]) { tondo(x, -65, 7.6, '#13274c', 8.2); palpebra(x, -65, 5.4, '#ffbf3d'); }
        const z = su; if (z > .05) { tondo(0, -53, 6.5 * z, '#7d1f1a', 7.5 * z); tondo(0, -50, 4 * z, '#e8694a', 3 * z); } });
    } },
    // La fiammella si spegne e si riaccende.
    L: { d: 3.8, f(t) {
      const buio = ponte(t, .1, .35, 1.25, 1.45), f = t < 1.25 ? 1 - tra(t, .1, .35) : pop(t, 1.25, 1.6), g = ponte(t, 1.25, 1.7, 2.8, 3.7) * (.82 + .18 * sin(t * 13) * sin(t * 7.3));
      if (g > 0) { const z = c.createRadialGradient(X(0), Y(-38), 4, X(0), Y(-38), 100); z.addColorStop(0, `rgba(255,214,110,${.7 * g})`); z.addColorStop(1, 'rgba(255,200,80,0)'); c.fillStyle = z; c.fillRect(X(0) - 100, Y(-38) - 100, 200, 200); }
      timbra('corpo'); if (buio > .01) forma([[-19, -69], [19, -69], [23, -14], [-23, -14]], `rgba(19,39,76,${.62 * buio})`);
      if (f > .01) pezzo('fiamma', { px: 0, py: -20, sx: f * (1 + .1 * sin(t * 17)), sy: f * (1 + (t > 1.25 ? .22 : .06) * sin(t * 12)), r: .09 * sin(t * 9) }); timbra('sopra');
      for (let i = 0; i < 4; i++) { const u = lim((t - .3 - i * .16) / 1.1); if (u > 0 && u < 1) { c.globalAlpha = .55 * (1 - u); tondo(7 * sin(u * 6 + i), -84 - 46 * u, 3 + 7 * u, '#dfe6ee'); c.globalAlpha = 1; } }
    } },
    // La rana prende la mosca con la lingua.
    M: { d: 3.4, f(t) {
      const presa = 1.75, vola = lim(t / 1.5), q = 1 - vola, li = t < presa ? tra(t, presa - .1, presa) : 1 - tra(t, presa + .06, presa + .22), gnam = arco(t, 2, 2.35) + .6 * arco(t, 2.35, 2.65);
      const mx = 36 + 70 * q * cos(vola * 9) + 3 * sin(t * 9), my = -88 - 26 * q + 16 * q * sin(vola * 12) + 3 * cos(t * 11), bx = 0, by = -36;
      con({ px: 0, py: 0, sx: 1 + .11 * gnam - .05 * li, sy: 1 - .13 * gnam + .07 * li }, () => timbra('corpo'));
      const px = bx + (mx - bx) * li, py = by + (my - by) * li;
      if (li > .01) { tondo(bx, by + 1, 7, '#7d1f1a', 4.5); tratto([[bx, by], [px, py]], '#e8694a', 6); tondo(px, py, 5, '#e8694a'); }
      if (t < presa + .22) { const [x, y] = t < presa ? [mx, my] : [px, py], b = sin(t * 80); c.globalAlpha = .85; for (const v of [-1, 1]) { c.fillStyle = '#fffaf0'; c.beginPath(); c.ellipse(X(x + v * 4.5), Y(y - 4), 5.5, 2.6 + b, v * -.6, 0, 7); c.fill(); } c.globalAlpha = 1; tondo(x, y, 4.2, '#13274c', 3.4); }
    } },
    // Il pipistrello si copre con le ali, sparisce, restano gli occhi.
    N: { d: 4.4, f(t) {
      const chiude = ponte(t, .1, .8, 3.3, 4), buio = ponte(t, .75, 1.25, 2.9, 3.4), b = (1 - chiude) * ponte(t, 0, .1, 4.2, 4.4) * .25 * sin(t * 16), s = 1 - 1.62 * chiude + b, y = -3 * chiude * sin(t * 3);
      const ali = () => { pezzo('alasx', { px: -6, py: -45, y, sx: s, r: .1 * chiude }); pezzo('aladx', { px: 6, py: -45, y, sx: s, r: -.1 * chiude }); };
      if (s > 0) { ali(); pezzo('testa', { y }); } else { pezzo('testa', { y }); ali(); }
      if (buio > .01) { apertura(() => { c.fillStyle = `rgba(10,20,46,${buio})`; c.fillRect(...L.a.slice(0, 4)); });
        const o = buio * ponte(t, 1.35, 1.5, 2.8, 2.95), ch = max(arco(t, 1.85, 2.02), arco(t, 2.3, 2.45)); if (o > 0) { c.globalAlpha = o; for (const x of [-9, 9]) { tondo(x + 4 * sin(t * 2.6), -64, 6, '#ffbf3d', 6 * (1 - ch)); tondo(x + 5.5 * sin(t * 2.6), -64, 2, '#13274c', 5 * (1 - ch)); } c.globalAlpha = 1; } }
    } },
    // La sveglia trema e saltella.
    O: { d: 3.6, f(t) {
      const a = ponte(t, .55, .7, 2.6, 2.9), g = 2 * PI * (tra(t, 0, .7) + tra(t, 2.7, 3.5)), m = { px: 0, py: -47 };
      con({ px: 0, py: 0, r: a * .1 * sin(t * 46), x: a * 2 * sin(t * 61), y: -9 * a * abs(sin(t * 11)) }, () => {
        if (a > 0) for (const v of [-1, 1]) con({ px: v * 27, py: -84, sx: a, sy: a, r: v * .7 }, () => { c.fillStyle = '#ffbf3d'; c.beginPath(); c.arc(X(v * 27), Y(-82), 14, PI, 0); c.fill(); });
        timbra('corpo'); pezzo('ore', { ...m, r: g / (2 * PI) * 2 * PI }); pezzo('minuti', { ...m, r: g * 3 }); timbra('perno'); });
      squilli(0, -50, 52, t, '#fff4d8', a);
    } },
    // La pecora si rade, trema dal freddo e la lana ricresce.
    P: { d: 5, f(t) {
      const x = -56 + 104 * tra(t, .45, 1.75), nuda = t < 3.6, cresce = pop(t, 3.6, 4.05), freddo = ponte(t, 1.95, 2.1, 3.3, 3.5), tr = { px: 0, py: 0, x: 1.6 * freddo * sin(t * 55) };
      con(tr, () => { timbra('corpo'); if (t > .4 && t < 4.3) timbra('nudo');
        if (nuda && x < 46) entro(X(t < .45 ? -80 : x), Y(-90), 200, 100, () => timbra('lana')); if (!nuda) pezzo('lana', { px: 0, py: -36, sx: cresce, sy: cresce }); timbra('testa'); });
      for (let i = 0; i < 9; i++) { const n = .55 + i * .14, u = t - n; if (u > 0 && t < 4) { const x0 = -42 + i * 9.4, h = min(-3, -58 + 7 * (i % 3) - 34 * u + 150 * u * u); c.globalAlpha = 1 - tra(t, 3.4, 3.9); tondo(x0 - 5 * min(u, .8), h, 7.5, '#fffaf0', 6); tondo(x0 - 5 * min(u, .8) + 5, h + 1, 5, '#efe4cc'); c.globalAlpha = 1; } }
      const ra = ponte(t, .15, .4, 1.8, 2.05); if (ra > .01) pezzo('rasoio', { px: 0, py: -62, x: (x + 4) * K, y: (3 * sin(t * 40) + 4 * sin(x * .06)) * K, r: .2, alfa: ra });
    } },
    // La luna si mette il berretto e dorme.
    Q: { d: 5, f(t) {
      const v = ponte(t, .1, .4, 4.4, 4.8), so = tra(t, .9, 1.2) * (1 - tra(t, 4.1, 4.3)), b = pop(t, .5, .85) * (1 - tra(t, 4.2, 4.5)), re = so * sin(t * 2.6);
      con({ px: 0, py: -4, r: .1 * so, sx: 1 + .025 * re, sy: 1 + .03 * re }, () => { timbra('corpo'); c.globalAlpha = v;
        for (const x of [-13, 13]) { if (so < .5) { tondo(x, -44, 4, '#13274c', 5.2 * (1 - so)); tondo(x + 1.3, -46, 1.4, '#fffaf0'); } else palpebra(x, -43, 6, '#13274c'); tondo(x * 1.75, -34, 5, '#f0a06a88', 3.4); }
        if (so > .5) tondo(0, -28, 3.2 + .7 * re, '#a8642f', 2.6 + 1.2 * re); else palpebra(0, -30, 6, '#13274c'); c.globalAlpha = 1;
        if (b > 0) pezzo('berretto', { px: 0, py: -66, sx: b, sy: b, r: (1 - min(1, b)) * -.6 }); });
      c.fillStyle = '#fff4d8'; for (let i = 0; i < 3; i++) { const u = (t - 1.4 - i * .62) / 1.8; if (u > 0 && u < 1 && t < 4.4) { c.globalAlpha = sin(u * PI); c.font = `${24 + 18 * u}px Display, Georgia, serif`; c.fillText('Z', X(28 + 16 * u + 4 * sin(u * 7)), Y(-62 - 74 * u)); c.globalAlpha = 1; } }
    } },
    // La brocca cade, i cocci tornano creta e la creta risale sul tornio.
    R: { d: 5.4, f(t) {
      const urto = .8, rotta = t >= urto && t < 1.95, torn = pop(t, 1.65, 1.95) * (1 - tra(t, 4.75, 5.1)), alza = -9 * torn;
      if (torn > 0) { pezzo('tornio', { px: 0, py: 0, y: -4, sx: torn, sy: torn }); const g = t * 14; for (let i = 0; i < 3; i++) { const a = g + i * 2.1; if (sin(a) > 0) tondo(34 * cos(a) * torn, -7 + 3 * sin(a), 3, '#d9a67c', 1.1); } }
      if (t < urto) { const h = lim((t - .4) / .4); pezzo('corpo', { px: 0, py: 0, r: .13 * ponte(t, 0, .1, .3, .42) * sin(t * 26) + .1 * h, y: -30 * 4 * h * (1 - h) * (h < .5 ? 1 : 1) }); return; }
      if (rotta) { const u = t - urto, ac = tra(t, 1.4, 1.9);
        for (let i = 0; i < 7; i++) { const a0 = i * 2 * PI / 7 + .3 * sin(i * 9), a1 = (i + 1) * 2 * PI / 7 + (i === 6 ? 0 : .3 * sin((i + 1) * 9)), am = (a0 + a1) / 2, cx = 15 * cos(am), cy = -42 + 22 * sin(am), vx = cos(am) * 58, terra = -6 - cy;
          const v = min(u, .5), dx = vx * v * 1.25, dy = min(terra, sin(am) * 60 * u - 45 * u + 260 * u * u);
          con({ px: cx, py: cy, x: dx * (1 - ac) * K - cx * ac, y: (dy * (1 - ac) + (-14 - cy) * ac) * K, r: (i % 2 ? 1 : -1) * 1.7 * min(1, u * 2.2) * (1 - .3 * ac), sx: 1 - .75 * ac, sy: 1 - .75 * ac, alfa: 1 - tra(t, 1.75, 1.95) }, () => {
            c.beginPath(); c.moveTo(X(0), Y(-42)); for (const a of [a0, am, a1]) c.lineTo(X(90 * cos(a)), Y(-42 + 90 * sin(a))); c.closePath(); c.clip(); timbra('corpo'); }); } }
      const cr = tra(t, 1.6, 1.95), su = tra(t, 2.2, 3.5), giro = .035 * (1 - tra(t, 3.7, 4.2)) * sin(t * 24);
      if (cr > 0 && su < .4) pezzo('creta', { px: 0, py: 0, y: alza, sx: cr * (1 + giro), sy: cr * (1 + .25 * su), alfa: 1 - (su - .25) * 7 });
      if (su > 0) { const fin = tra(t, 3.75, 4.35), m = { px: 0, py: -1, y: alza, sx: 1.28 - .28 * su + .16 * sin(su * PI * 2) * (1 - su) + giro, sy: .3 + .7 * su }; if (fin < 1) pezzo('vaso', { ...m, alfa: su * 4 }); if (fin > 0) pezzo('corpo', { px: 0, py: -1, y: alza, alfa: fin }); }
    } },
    // Il serpente striscia e tira fuori la lingua.
    S: { d: 3.6, f(t) {
      const a = ponte(t, 0, .4, 2.7, 3.5), f = u => a * 8 * sin(t * 6.5 - u * 9); onda('corpo', f);
      const li = max(arco(t, .7, 1.05), arco(t, 1.25, 1.55), arco(t, 2.1, 2.5)), dx = f(.1) / K; if (li > 0) { const x = -46 - 15 * li + dx, y = -67 + 2 * sin(t * 40); tratto([[-34 + dx, -69], [x, y]], '#c4281b', 2.8); tratto([[x - 9 * li, y - 5 * li], [x, y], [x - 9 * li, y + 5 * li]], '#c4281b', 2.6); }
    } },
    // La taranta balla la pizzica.
    T: { d: 5, f(t) {
      const a = ponte(t, .1, .5, 4.2, 4.8), b = t * 8.2, giro = tra(t, 2.1, 2.8) + tra(t, 3.3, 3.9), x = 15 * a * sin(b / 2), y = a * (7 - 15 * abs(sin(b))), r = a * .2 * sin(b / 2), sx = cos(giro * 2 * PI), tam = pop(t, .2, .5) * (1 - tra(t, 4.3, 4.6));
      const filo = [[0, -118], [x * .55, -80 + y * .5], [x, -58 + y]]; curva(filo, '#fff4d8', 1.8);
      con({ px: 0, py: -40, x: x * K, y: y * K, r, sx: abs(sx) < .12 ? .12 * (sx < 0 ? -1 : 1) : sx, sy: 1 + .05 * a * sin(b * 2) }, () => { timbra('ragno');
        if (tam > 0) { const colpo = max(0, sin(b * 2)); pezzo('tamburello', { px: 0, py: -50, x: 45 * K, y: (-40 - 4 * colpo) * K, sx: tam, sy: tam, r: .35 * sin(b * 2) }); if (colpo > .6) for (const q of [-.5, 0, .5]) tratto([[45 + 25 * sin(q), -94 - 25 * cos(q)], [45 + 32 * sin(q), -94 - 32 * cos(q)]], '#ffbf3d', 2.2); } });
    } },
    // L'uovo si schiude, ma la volpe si sporge e si lecca i baffi: il pulcino si richiude nel guscio, e lei fa finta di niente.
    U: { d: 5.6, con: 'V', f(t) {
      const ap = tra(t, .75, 1.1) * (1 - tra(t, 2.62, 2.78)), paura = ponte(t, 2.85, 2.95, 3.9, 4.3), visto = ponte(t, 2.2, 2.32, 2.6, 2.7);
      uovo(t, { ap, r: (arco(t, .05, .4) + arco(t, .45, .8)) * .13 * sin(t * 36) + paura * .035 * sin(t * 52), crepa: tra(t, .42, .75), x: 5 * visto, y: -9 * arco(t, 2.32, 2.6) - 4 * abs(sin(t * 8)) * (1 - tra(t, 2, 2.2)), giro: (1 - visto) * .16 * sin(t * 5) + .16 * visto, spavento: visto });
      accanto('V', () => {
        const sporge = ponte(t, 1.25, 1.95, 3.05, 3.5), fischia = ponte(t, 3.55, 3.8, 5.05, 5.4), lecca = ponte(t, 1.85, 2, 2.75, 2.9), delusa = ponte(t, 2.75, 2.9, 3, 3.2);
        volpe({ x: -17 * sporge + 3 * fischia, y: 3 * delusa, r: -.27 * sporge + .09 * fischia + .02 * fischia * sin(t * 7), lecca, fase: t * 11, fischia });
        // Note nell'aria: fischietta guardando dall'altra parte.
        c.fillStyle = '#13274c'; for (let i = 0; i < 3; i++) { const u = (t - 3.8 - i * .42) / 1.1; if (u > 0 && u < 1) { c.globalAlpha = sin(u * PI); c.font = `${24 + 6 * (i % 2)}px Georgia, serif`; c.fillText(i % 2 ? '♫' : '♪', X(33 + 8 * u + 4 * sin(u * 8)), Y(-40 - 58 * u)); c.globalAlpha = 1; } }
      });
    } },
    // La volpe allunga la zampa verso l'uovo, il pulcino esce e la becca; lei scappa e torna su con una piumetta sul naso.
    V: { d: 8, con: 'U', f(t) {
      const beccate = [3.95, 4.2, 4.45], colpo = max(...beccate.map(q => arco(t, q - .1, q + .1))), ap = tra(t, 3.5, 3.72) * (1 - tra(t, 6, 6.35));
      const esulta = ponte(t, 4.65, 4.8, 5.7, 5.9);
      accanto('U', () => uovo(t, { ap, r: (arco(t, 2.85, 3.1) + arco(t, 3.15, 3.5)) * .12 * sin(t * 40) + .05 * arco(t, 6.35, 6.6) * sin(t * 36), crepa: tra(t, 3.15, 3.5), x: 17 * colpo + 5 * ponte(t, 3.7, 3.85, 4.5, 4.7), y: -11 * esulta * abs(sin(t * 9)) + 3 * colpo, giro: .55 * colpo + .1 * ponte(t, 3.7, 3.85, 4.5, 4.7) + .14 * esulta * sin(t * 9) }));
      // La zampa: a piccoli passi sui davanzali, poi su verso l'uovo; alla prima beccata si ritira di scatto.
      const passi = [1.35, 1.65, 1.95, 2.25].map(q => tra(t, q, q + .2)), salti = [1.35, 1.65, 1.95, 2.25].reduce((s, q) => s + arco(t, q, q + .2), 0), su = tra(t, 2.6, 3), via = tra(t, 4.0, 4.3), ferma = ponte(t, 2.95, 3.05, 3.9, 3.95);
      const zx = -34 - 21 * passi.reduce((s, v) => s + v, 0) - 17 * su + 112 * via, zy = -9 - 7 * salti - 47 * su * (1 - via) - 12 * arco(t, 4, 4.3) + 1.2 * ferma * sin(t * 45);
      const guarda = 7 * arco(t, .15, .6) - 7 * arco(t, .6, 1.1), quatta = ponte(t, 1.05, 1.35, 2.5, 2.8), giu = tra(t, 4.28, 4.5) * (1 - tra(t, 5.5, 6.15)), salto = -13 * arco(t, 3.97, 4.25);
      if (t > 1.2 && t < 4.35) { c.save(); c.beginPath(); c.rect(X(-190), Y(-150), X(-4) - X(-190), Y(0) - Y(-150)); c.clip(); con({ px: 0, py: 0, x: zx * K, y: zy * K, r: Math.atan2(-10 - zy, -6 - zx) }, () => timbra('zampa')); c.restore(); }
      const atterra = 6.55, starn = 7.12, u = lim((t - 4.45) / (atterra - 4.45)), strizza = ponte(t, 6.9, 7, 7.15, 7.25), dondola = .03 * sin(t * 3) * ponte(t, 6.1, 6.3, 6.8, 6.9);
      volpe({ x: guarda - 4 * ponte(t, 1.1, 1.4, 4, 4.2), y: 20 * quatta + 92 * giu + salto + 5 * arco(t, 7.02, 7.25), r: guarda * .012 - .05 * su * (1 - via) + dondola - .1 * ponte(t, 6.85, 7.05, 7.08, 7.15) + .16 * arco(t, 7.08, 7.4), sgrana: ponte(t, 3.15, 3.25, 4.6, 4.7), strabica: ponte(t, atterra, atterra + .08, 6.88, 6.95), chiusi: strizza });
      // Stelline della beccata e piume che volano: una arriva fino al naso.
      if (colpo > .4) for (const q of [-.9, -.3, .3, .9]) tratto([[-142 + 9 * cos(q), -58 + 9 * sin(q) - 14], [-142 + 17 * cos(q), -58 + 17 * sin(q) - 14]], '#fffaf0', 2.4);
      for (let i = 0; i < 3; i++) { const w = (t - 4 - i * .22) / 1.2; if (w > 0 && w < 1) pezzo('piumetta', { px: 0, py: -50, x: (-150 + (i - 1.4) * 34 * w + 5 * sin(w * 9)) * K, y: (-24 - 46 * sin(w * 2.1) + 60 * w * w) * K, r: w * 5 + i * 2, sx: .75, sy: .75, alfa: 3 * (1 - w) }); }
      if (t > 4.45) {
        const sbuffo = lim((t - starn) / .75), x = -140 + 140 * liscio(u) + 11 * sin(u * 13) * (1 - u) + 46 * sbuffo, y = -76 - 62 * sin(u * PI) * (1 - .35 * u) + 49 * u * u - 74 * pow(sbuffo, .7) + 10 * sbuffo;
        pezzo('piumetta', { px: 0, py: -50, x: x * K, y: (y + 50) * K, r: (1 - u) * 1.4 * sin(u * 11) + .25 + sbuffo * 6, alfa: min(1, (t - 4.45) * 8) * (1 - tra(sbuffo, .55, 1)) });
        if (sbuffo > 0 && sbuffo < .45) for (const q of [-.5, 0, .5]) tratto([[9 + 6 * cos(q), -18 + 12 * sin(q)], [16 + 30 * sbuffo + 9 * cos(q), -18 + (17 + 20 * sbuffo) * sin(q)]], '#fffaf0', 2.2);
      }
    } },
    // La zappa zappa e spunta un germoglio.
    Z: { d: 4.4, f(t) {
      let r = 0; for (const q of [.1, .75, 1.4]) { const u = (t - q) / .65; if (u > 0 && u <= 1) r = u < .5 ? -.38 * liscio(u / .5) + (q > .1 ? .6 * (1 - liscio(u / .5)) : 0) : -.38 + .98 * pow((u - .5) / .3 > 1 ? 1 : (u - .5) / .3, 2); }
      if (t > 2.05) r = .6 * (1 - tra(t, 2.05, 2.5));
      const te = tra(t, .55, .7) * (.55 + .2 * tra(t, 1.2, 1.35) + .25 * tra(t, 1.85, 2)) * (1 - tra(t, 3.8, 4.2)), g = pop(t, 2.4, 2.95) * (1 - tra(t, 3.7, 4));
      if (g > 0) pezzo('germoglio', { px: 44, py: -5, sx: g, sy: g, r: .08 * sin(t * 5) });
      pezzo('corpo', { px: -38, py: -2, r }); if (te > 0) pezzo('terra', { px: 44, py: 1, sx: te, sy: te });
      for (const q of [.58, 1.23, 1.88]) { const u = t - q; if (u > 0 && u < .6) for (let i = 0; i < 5; i++) tondo(46 + (i - 2) * 46 * u, min(0, -8 - (62 + 13 * (i % 3)) * u + 190 * u * u), 2.6, '#6b4428'); }
    } }
  };

  // --- La cornice gialla della finestra aperta
  const AGGIUNTE = new Set(['fritto', 'padella', 'vampa', 'foglia', 'fiore', 'nudo', 'rasoio', 'berretto', 'creta', 'tornio', 'vaso', 'tamburello', 'pulcino', 'zampa', 'piumetta', 'terra', 'germoglio']);
  const fermo = () => { for (const n in L.p) if (!AGGIUNTE.has(n)) timbra(n); };
  const VICINI = { O: 'E', R: 'J' };                 // l'edera pende sulla O, la coda del gatto sulla R
  function cornice(k, scala) {
    const [ax, ay, aw, ah, tonda] = FINESTRE[k].a, g = 3 / scala, x = ax - 9 - g / 2, y = ay - 12 - g / 2, w = aw + 18 + g, h = ah + 25 + g;
    c.strokeStyle = '#ffbf3d'; c.lineWidth = g; c.beginPath(); c.roundRect(x, y, w, h, tonda ? [w / 2, w / 2, 4 / scala, 4 / scala] : 4 / scala); c.stroke();
    if (!VICINI[k] || VICINI[k] in vive) return;
    c.save(); c.beginPath(); c.rect(x - g, y - g, w + 2 * g, h + 2 * g); c.rect(x + g, y + g, w - 2 * g, h - 2 * g); c.clip('evenodd'); L = FINESTRE[VICINI[k]]; fermo(); c.restore();
  }

  // --- Il cartellino con la parola
  const carta = document.createElement('div'), parola = document.createElement('b'), vuol = document.createElement('span');
  carta.className = 'cartellino'; carta.append(parola, vuol); palazzo.append(carta);
  const porte = [...palazzo.querySelectorAll('.finestre a')];
  let aperta = null;
  // Una storiella alla volta: quella di un'altra finestra si interrompe.
  function smetti(tranne) { for (const v in vive) if (v !== tranne) smette[v] ??= 0; }
  function apri(a) {
    const k = a.dataset.lettera, f = FINESTRE[k]; chiudi(); aperta = a;
    smetti(k);
    if (!ferme()) { if (k in smette) { delete smette[k]; vive[k] = 0; } vive[k] ??= storie[k].con in vive ? -.24 : 0; }
    parola.textContent = f.parola; vuol.textContent = f.vuol; a.classList.add('aperta'); a.classList.toggle('ferma', ferme()); carta.classList.add('su');
    const P = palazzo.getBoundingClientRect(), r = a.getBoundingClientRect(), w = carta.offsetWidth, bordo = 6;
    const x = r.left - P.left + r.width / 2, s = max(bordo - P.left, min(innerWidth - P.left - w - bordo, x - w / 2));
    carta.style.left = s + 'px'; carta.style.top = r.top - P.top - carta.offsetHeight - 9 + 'px'; carta.style.setProperty('--punta', x - s + 'px');
  }
  function chiudi() { if (!aperta) return; aperta.classList.remove('aperta'); carta.classList.remove('su'); aperta = null; }
  for (const a of porte) {
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') apri(a); });
    a.addEventListener('pointerleave', chiudi);
    a.addEventListener('click', chiudi);   // il collegamento porta alla pagina della lettera
  }

  return {
    ferme, smetti, ascolta(f) { calma.addEventListener('change', f); mouse.addEventListener('change', f); },
    disegna(tela, dt, scala) {
      if (!foglio.naturalWidth) return;
      c = tela;
      for (const k in vive) {
        if (k in smette) smette[k] += dt / .22;
        if ((vive[k] += dt) >= storie[k].d || smette[k] >= 1) { delete vive[k]; delete smette[k]; }
      }
      // Dal basso in alto: finestra vuota, cornice gialla, disegno. Così foglie, code e zampe passano sopra la cornice.
      const qui = aperta && aperta.dataset.lettera, tutte = Object.keys(vive).filter(k => vive[k] >= 0), vuota = k => { const [x, y, w, h, a, b] = FINESTRE[k].v; c.drawImage(foglio, x, y, w, h, a, b, w, h); };
      const occupate = new Set(tutte.flatMap(k => [k, storie[k].con]));                 // comprese le finestre di chi recita da compagna
      if (qui && !occupate.has(qui)) { tutte.push(qui); occupate.add(qui); }
      for (const k of occupate) if (k) vuota(k);
      if (qui) cornice(qui, scala);
      for (const k of tutte) {
        L = FINESTRE[k]; vive[k] >= 0 ? storie[k].f(vive[k]) : fermo();
        if (k in smette) { c.globalAlpha = liscio(smette[k]); for (const v of [k, storie[k].con]) if (v) { L = FINESTRE[v]; vuota(v); fermo(); } c.globalAlpha = 1; }
      }
    }
  };
})();
