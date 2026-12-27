// Le finestre del palazzo: passando sopra una lettera parte una storiella e si legge la parola; il clic apre la scheda.
// o = centro del davanzale; a = apertura della finestra; v = finestra vuota nel foglio;
// p = pezzi del disegno nel foglio (x, y, larghezza, altezza, posto nel palazzo).
const FINESTRE = {
  A: { id: "P0156", parola: "Acjìdde", vuol: "uccello", o: [119, 398], a: [56, 192, 126, 208, 0], v: [0, 777, 123, 80, 56, 321], p: {"zampe": [287, 440, 31, 24, 111, 377], "busto": [516, 298, 111, 71, 56, 321], "ala": [620, 381, 53, 36, 84, 344], "testa": [670, 440, 35, 13, 144, 330]} },
  B: { id: "P0640", parola: "Baccalè", vuol: "baccalà", o: [289, 384], a: [226, 178, 126, 208, 0], v: [235, 777, 122, 74, 230, 304], p: {"corpo": [243, 298, 122, 74, 230, 304], "fritto": [0, 298, 133, 81, 223, 301], "padella": [675, 381, 144, 35, 230, 355]} },
  C: { id: "P0857", parola: "Cambène", vuol: "campana", o: [459, 378], a: [396, 178, 126, 208, 1], v: [250, 668, 90, 100, 415, 279], p: {"corpo": [515, 440, 21, 21, 448, 358], "campana": [439, 193, 90, 93, 415, 279]} },
  D: { id: "P1544", parola: "Diavulìcchj", vuol: "peperoncino", o: [629, 382], a: [566, 178, 126, 208, 0], v: [68, 668, 101, 106, 580, 277], p: {"corpo": [766, 0, 101, 106, 580, 277], "vampa": [275, 0, 109, 125, 576, 256]} },
  E: { id: "P1631", parola: "Edre", vuol: "edera", o: [799, 384], a: [736, 178, 126, 208, 0], v: [0, 475, 146, 191, 726, 269], p: {"corpo": [0, 0, 146, 191, 726, 269], "foglia": [73, 440, 31, 30, 784, 317]} },
  F: { id: "P1772", parola: "Fechedìnj", vuol: "fichi d’India", o: [965, 394], a: [902, 188, 126, 208, 1], v: [496, 475, 80, 118, 926, 281], p: {"corpo": [386, 0, 80, 118, 926, 281], "fiore": [0, 440, 30, 33, 951, 328]} },
  G: { id: "P2018", parola: "Gràppe", vuol: "grappolo", o: [1150, 394], a: [1087, 188, 126, 208, 0], v: [780, 475, 94, 108, 1105, 297], p: {"corpo": [670, 0, 94, 108, 1105, 297]} },
  J: { id: "P2099", parola: "Jàtte", vuol: "gatto", o: [119, 666], a: [56, 460, 126, 208, 1], v: [148, 475, 95, 155, 83, 572], p: {"corpo": [135, 298, 38, 76, 140, 651], "busto": [689, 298, 72, 65, 85, 609], "testa": [44, 381, 72, 54, 83, 572], "pancia": [32, 440, 22, 31, 108, 626], "piedesx": [707, 440, 21, 13, 98, 657], "piededx": [730, 440, 21, 12, 120, 658], "zampetta": [412, 440, 41, 23, 112, 656]} },
  L: { id: "P2154", parola: "Làmbe", vuol: "lampada", o: [289, 652], a: [226, 446, 126, 208, 0], v: [0, 668, 66, 107, 257, 547], p: {"corpo": [381, 193, 56, 96, 262, 547], "fiamma": [517, 381, 25, 42, 277, 594], "sopra": [175, 298, 66, 76, 257, 578]} },
  M: { id: "P2335", parola: "Marajòttele", vuol: "rana", o: [459, 652], a: [396, 446, 126, 208, 1], v: [743, 668, 134, 82, 393, 577], p: {"corpo": [663, 193, 134, 82, 393, 577]} },
  N: { id: "P3011", parola: "Nettevàgghj", vuol: "pipistrello", o: [629, 642], a: [566, 446, 126, 208, 0], v: [613, 668, 128, 84, 566, 550], p: {"alasx": [763, 298, 61, 63, 566, 563], "aladx": [826, 298, 61, 62, 633, 563], "testa": [619, 193, 42, 84, 609, 550]} },
  O: { id: "P3314", parola: "Ore", vuol: "ora", o: [799, 651], a: [736, 446, 126, 208, 0], v: [431, 668, 92, 98, 754, 558], p: {"corpo": [287, 193, 92, 98, 754, 558], "ore": [538, 440, 21, 21, 782, 586], "minuti": [56, 440, 15, 30, 796, 576], "perno": [753, 440, 12, 10, 793, 598]} },
  P: { id: "P3526", parola: "Pèchere", vuol: "pecora", o: [965, 662], a: [902, 456, 126, 208, 0], v: [125, 777, 108, 77, 917, 587], p: {"corpo": [455, 440, 45, 22, 935, 642], "gamba": [502, 440, 11, 22, 983, 642], "lana": [367, 298, 95, 74, 917, 587], "testa": [382, 381, 50, 46, 975, 588], "nudo": [434, 381, 81, 44, 918, 607], "rasoio": [301, 381, 30, 53, 951, 553], "pompon": [106, 440, 30, 30, 913, 611]} },
  Q: { id: "P4010", parola: "Quintadèceme", vuol: "plenilunio", o: [1150, 655], a: [1087, 456, 126, 208, 1], v: [525, 668, 86, 86, 1108, 571], p: {"corpo": [531, 193, 86, 86, 1108, 571], "berretto": [118, 381, 103, 54, 1111, 557]} },
  R: { id: "P4182", parola: "Rezòle", vuol: "brocca di creta", o: [119, 934], a: [56, 728, 126, 208, 0], v: [342, 668, 87, 100, 84, 840], p: {"corpo": [124, 193, 87, 100, 84, 840], "creta": [544, 381, 74, 41, 83, 900], "tornio": [320, 440, 90, 24, 75, 924], "vaso": [213, 193, 72, 99, 84, 840]} },
  S: { id: "P4589", parola: "Scherzòne", vuol: "serpente", o: [289, 920], a: [226, 714, 126, 208, 1], v: [245, 475, 125, 152, 232, 833], p: {"corpo": [148, 0, 125, 152, 232, 833]} },
  T: { id: "P5195", parola: "Taràntele", vuol: "ragno", o: [459, 916], a: [396, 714, 126, 208, 0], v: [372, 475, 122, 127, 398, 795], p: {"corpo": [464, 298, 4, 74, 457, 793], "ragno": [0, 193, 122, 103, 398, 819], "tamburello": [470, 298, 44, 73, 438, 844]} },
  U: { id: "P5511", parola: "Uève", vuol: "uovo", o: [629, 920], a: [566, 714, 126, 208, 1], v: [171, 668, 77, 103, 591, 823], p: {"corpo": [223, 381, 76, 53, 592, 873], "uovo": [629, 298, 58, 67, 601, 823], "coppa": [821, 381, 77, 33, 591, 871], "lustro": [561, 440, 12, 20, 615, 841], "pulcino": [0, 381, 42, 57, 609, 832]} },
  V: { id: "P5742", parola: "Vòlpe", vuol: "volpe", o: [799, 920], a: [736, 714, 126, 208, 0], v: [578, 475, 92, 110, 754, 818], p: {"corpo": [468, 0, 92, 110, 754, 818], "zampa": [138, 440, 147, 27, 795, 908], "piumetta": [575, 440, 38, 20, 779, 860]} },
  Z: { id: "P5836", parola: "Zàppe", vuol: "zappa", o: [965, 930], a: [902, 724, 126, 208, 0], v: [672, 475, 106, 109, 919, 828], p: {"corpo": [562, 0, 106, 109, 919, 828], "terra": [615, 440, 53, 19, 983, 917], "germoglio": [333, 381, 47, 47, 989, 880]} }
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

  // --- La gara dell'uccellino: dal tetto, accanto all'antenna, fino al campanile. Vince due volte su tre.
  const VIA = 1.6, ARRIVO = VIA + 3.55, sorte = [];
  let vince = true;
  function sorteggia() { if (!sorte.length) sorte.push(...(gare++ ? [[1, 1, 0], [1, 0, 1], [0, 1, 1]][Math.floor(Math.random() * 3)] : [1, 1, 0])); vince = !!sorte.shift(); }
  let gare = 0;
  // Curva morbida che passa per dei punti [tempo, x, y…]: parte e arriva da ferma.
  function strada(t, p) {
    if (t <= p[0][0]) return p[0].slice(1); if (t >= p[p.length - 1][0]) return p[p.length - 1].slice(1);
    let i = 0; while (t > p[i + 1][0]) i++;
    const h = p[i + 1][0] - p[i][0], u = (t - p[i][0]) / h, pend = (j, k) => j <= 0 || j >= p.length - 1 ? 0 : (p[j + 1][k] - p[j - 1][k]) / (p[j + 1][0] - p[j - 1][0]);
    return p[0].slice(1).map((_, n) => { const k = n + 1, a = p[i][k], b = p[i + 1][k]; return (2 * u ** 3 - 3 * u * u + 1) * a + (u ** 3 - 2 * u * u + u) * h * pend(i, k) + (3 * u * u - 2 * u ** 3) * b + (u ** 3 - u * u) * h * pend(i + 1, k); });
  }
  const PISTA = { si: [[0, 345, 60], [.4, 398, 4], [.95, 455, -6], [1.4, 510, -8], [1.9, 660, -26], [2.4, 870, -20], [2.85, 1035, -16], [3.2, 1072, -52], [3.55, 1060, -9]],
    no: [[0, 345, 60], [.4, 398, 4], [.95, 455, -4], [1.4, 505, -8], [1.8, 580, -38], [2.3, 700, -14], [2.9, 880, -6], [3.55, 1060, -9]] };
  function cielo(t) {
    const casa = [L.o[0], L.o[1] - 41], q0 = .56, corre = t - VIA, torna = 6.05;
    let x, y, q = 1, aria = 1, r = 0, lato = 1, batte = 30, ferma = 0;
    if (t < 1.12) { [x, y] = strada(t, [[.28, ...casa], [.55, casa[0] + 26, casa[1] - 60], [.85, 250, 50], [1.12, 345, 60]]); y += 7 * arco(t, 0, .28); q = 1 - (1 - q0) * tra(t, .35, 1); aria = tra(t, .24, .36) * (1 - tra(t, 1.02, 1.12)); r = -.32 * aria; }
    else if (corre < 0) { x = 345; y = 60 + 5 * arco(t, 1.42, 1.6); q = q0; aria = 0; r = -.1 * tra(t, 1.3, 1.5); }                        // in posizione
    else if (t < ARRIVO) {
      [x, y] = strada(corre, PISTA[vince ? 'si' : 'no']); q = q0; aria = tra(corre, 0, .1) * (1 - tra(t, ARRIVO - .12, ARRIVO)); batte = 44;
      r = -.12 + .16 * sin(t * 13) * (corre < 1.4 ? 1 : .3); const giro = vince ? tra(corre, 2.8, 3.4) : tra(corre, 1.4, 2.05); r -= giro * 2 * PI * (vince ? 1 : -1);
    } else if (t < torna) {
      [x, y] = [1060, -9]; q = q0; aria = 0; const f = t - ARRIVO;
      if (vince) { y -= 13 * abs(sin(f * 9)) * (1 - tra(t, 5.85, torna)); r = -.16 * tra(f, 0, .15) * (1 - tra(f, .7, .85)); aria = .75 * abs(sin(f * 9)) * (f < .75 ? 1 : 0); batte = 26; } else { r = .3 * tra(f, 0, .25); y += 1.6 * sin(f * 17); }
    } else {
      const f = lim((t - torna) / 1.35), stanco = vince ? 0 : 1;
      [x, y] = strada(t, [[torna, 1060, -9], [6.4, 930, -20 + 14 * stanco], [6.75, 600, -30 + 22 * stanco], [7.05, 270, 60], [7.25, 140, casa[1] - 60], [7.42, ...casa]]); q = q0 + (1 - q0) * tra(t, 6.7, 7.35);
      aria = tra(f, 0, .06) * (1 - tra(t, 7.3, 7.42)); r = .14 * aria; batte = stanco ? 21 : 30; ferma = tra(t, 7.42, 7.55);
      const v = t < 7.2 ? -1 : cos(PI * (1 - tra(t, 7.2, 7.4))); lato = (abs(v) < .1 ? .1 * Math.sign(v || 1) : v) * (tra(t, torna, torna + .12) * 2 - 1 < 0 ? -1 : 1);
      if (ferma && stanco) r = .26 * ponte(t, 7.42, 7.6, 8, 8.25); else if (ferma) y -= 6 * arco(t, 7.5, 7.75); if (ferma) y += 1.5 * sin(t * 50) * ponte(t, 7.8, 7.85, 8, 8.1);
    }
    con({ px: 0, py: -40, x: x - X(0), y: y - Y(-40), r, sx: q * lato, sy: q }, () => {
      if (aria < .5) timbra('zampe'); timbra('busto'); pezzo('ala', { px: 8, py: -44, r: aria * (.55 + .95 * sin(t * batte)), sy: 1 - .15 * aria }); timbra('testa');
      // Dopo tutto quel vento è un po' spettinato.
      const ciuffo = tra(t, VIA + 1.4, VIA + 1.7) * (1 - tra(t, 7.85, 8.05)); if (ciuffo > .05) for (const [dx, a] of [[22, -2.1], [28, -1.6], [34, -1.15]]) tratto([[dx, -71], [dx + 11 * ciuffo * cos(a), -71 + 11 * ciuffo * sin(a)]], '#e8694a', 3.4);
    });
    // Goccioline di fatica finché è indietro, e la folata che passa.
    const fatica = corre > .35 && (vince ? corre < 1.45 : corre < 3.5) || !vince && t > ARRIVO && t < torna; if (fatica) for (let i = 0; i < 3; i++) { const u = (t * 2 + i / 3) % 1; c.globalAlpha *= 1; const v = c.globalAlpha; c.globalAlpha = v * (1 - u); c.fillStyle = '#a9cbec'; c.beginPath(); c.ellipse(x - 6 - 30 * u, y - 20 - 14 * sin(u * 2.6) + 9 * i, 3, 4.4, .9, 0, 7); c.fill(); c.globalAlpha = v; }
    const s = corre - 1.15; if (s > 0 && s < 1.25) { const v = c.globalAlpha; c.strokeStyle = '#fff4d8'; c.lineCap = 'round'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { const u = lim((s - i * .07) / 1), x0 = 330 + 760 * u + 40 * i, y0 = [-38, 2, -16, 24, -28][i], l = 150 * sin(u * PI); if (u <= 0 || u >= 1) continue; c.globalAlpha = v * .8 * sin(u * PI); c.beginPath(); c.moveTo(x0 - l, y0 + 5); c.bezierCurveTo(x0 - l * .6, y0 - 7, x0 - l * .35, y0 + 8, x0, y0); if (i % 2) c.arc(x0, y0 - 8, 8, PI / 2, -PI, true); c.stroke(); } c.globalAlpha = v; }
  }

  // --- Il gatto. Vicino alla lettera gioca: rincorre il cursore con la zampa. Addosso a lui ci si accarezza.
  const topo = { x: 0, y: 0, ora: 0 }, g = {};       // dov'è il cursore sullo schermo e quando si è mosso; umore del gatto
  document.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { if (Math.hypot(e.clientX - topo.x, e.clientY - topo.y) > .5) topo.ora = performance.now(); topo.x = e.clientX; topo.y = e.clientY; } }, { passive: true });
  const verso = (nome, meta, passo) => g[nome] += (meta - g[nome]) * passo;
  function gatto(t, dt) {
    if (g.nuovo) Object.assign(g, { nuovo: false, gioco: 0, fusa: 0, presa: 0, alto: 0, lecca: 0, sbircia: 0, noia: 0, stanco: 0, fuori: 0, giocava: false, lato: 1, zx: 11, zy: -3, sx: 0, sy: 0 });
    const R = palazzo.getBoundingClientRect(), mx = ((topo.x - R.left) / R.width * 1330 - L.o[0]) / K, my = ((topo.y - R.top) / R.height * 1130 - L.o[1]) / K;
    const dentro = !!aperta && aperta.dataset.lettera === 'J', addosso = dentro && my > -98 && abs(mx) < 56, fermo = (performance.now() - topo.ora) / 1000, l = v => 1 - Math.exp(-dt * v);
    if (dentro) { g.fuori = 0; g.giocava = !addosso; } else g.fuori += dt;
    palazzo.classList.toggle('carezza', addosso);
    if (!dentro && g.fuori > (g.giocava ? 3.1 : 1.3)) return true;
    // Se il cursore non si muove da un po', si annoia, si stiracchia e sbadiglia.
    const annoiato = dentro && fermo > (addosso ? 5.5 : 3.2) && g.stanco < 3.8; if (annoiato) g.stanco += dt; else if (fermo < .3) g.stanco = 0; verso('noia', annoiato ? 1 : 0, l(annoiato ? 9 : 14));
    const caccia = dentro ? !addosso && fermo < 3.2 : g.giocava && g.fuori < .9;
    verso('gioco', caccia ? 1 : 0, l(caccia ? 8 : 6)); verso('fusa', !addosso ? 0 : fermo < 1.3 ? 1 : fermo < 5.5 ? .6 : 0, l(addosso ? 1.7 : 4)); verso('sbircia', addosso && fermo > 1.8 && fermo < 5.5 ? 1 : 0, l(12));
    verso('lecca', !dentro && g.giocava && g.fuori > 1 && g.fuori < 2.45 ? 1 : 0, l(8)); verso('alto', caccia ? lim((-96 - my) / 62) : 0, l(7));
    // La zampa insegue il cursore, sempre un po' in ritardo.
    if (g.gioco < .3 && abs(mx) > 6 || abs(mx) > 24) g.lato = mx < 0 ? -1 : 1;
    const v = g.lato, su = 1 + .42 * g.alto, spx = v * 19, spy = -34 * su, muove = lim(1 - (fermo - .12) * 5);
    let tx = mx - spx, ty = my - spy; const lungo = Math.hypot(tx, ty) || 1, porta = min(lungo, 122); tx = spx + tx / lungo * porta; ty = min(-6, spy + ty / lungo * porta);
    if (caccia) { verso('zx', tx + 11 * sin(t * 15) * muove, l(8.5)); verso('zy', ty + 8 * cos(t * 11) * muove, l(8.5)); }
    const vicino = Math.hypot(g.zx - mx, g.zy - my) < 16; verso('presa', caccia && dentro && fermo > .3 && vicino ? 1 : 0, l(13));
    const G = g.gioco, F = g.fusa, B = g.presa, N = g.noia, Q = g.lecca, s = g.stanco;
    const giu = N * ponte(s, .05, .4, .55, .85), alza = N * ponte(s, .7, 1.2, 2, 2.6), sonno = N * ponte(s, .1, .3, 2.5, 2.9);
    // La coda: frusta quando gioca, si arriccia quando è contento.
    const da = [[26, -8], [44, -6], [48, 18], [40, 42], [52, 54]], a = [[26, -8], [50, -10], [60, 10], [46, 25], [37, 11]], q = max(liscio(F * 1.2), N * ponte(s, .3, 1, 2.8, 3.6)), o = 3 * q * sin(t * (F > .3 ? 2.6 : 6)) + 7 * G * sin(t * 9);
    curva(da.map((p, i) => [p[0] + (a[i][0] - p[0]) * q + o * i / 4, p[1] + (a[i][1] - p[1]) * q]), '#13274c', 9);
    const trema = F > .5 ? (F - .5) * 1.7 * sin(t * 88) : 0, dx = max(-1, min(1, mx / 46)), culetto = .035 * G * (1 - B) * (1 - g.alto) * sin(t * 14);
    con({ px: 0, py: 0, x: trema * K, y: -7 * g.alto * muove * abs(sin(t * 8)), sx: 1 + .13 * giu - .08 * alza + .012 * F * sin(t * 5), sy: 1 - .17 * giu + .2 * alza + .02 * F * sin(t * 5), r: .05 * alza * sin(s * 3) + culetto + .05 * F * dx }, () => {
      const corpo = fai => con({ px: 0, py: 0, sx: 1 - .07 * g.alto, sy: su }, fai);
      corpo(() => timbra('busto'));
      const testa = { px: 0, py: -52, x: (5 * G * dx + 7 * F * dx) * K, y: (-52 * (su - 1) - 3 * F + 2 * Q * sin(t * 9)) * K, r: .12 * G * dx + .17 * F * dx - .1 * B * v + .2 * Q * v };
      con(testa, () => { timbra('testa');
        // Occhi: seguono il cursore, con le pupille larghe se gioca; chiusi se fa le fusa, si lecca o sbadiglia.
        const ex = mx - 0, ey = my + 65 + 52 * (su - 1), el = Math.hypot(ex, ey) || 1, segue = lim(max(G, dentro ? 1 - F : 0) * (dentro || G > .1 ? 1 : 0)) * (1 - B), larga = 1.9 + 2.3 * G;
        for (const x of [-10, 11]) {
          const chiuso = max(F > .32 ? 1 - (x > 0 ? g.sbircia : 0) : 0, Q > .4 ? 1 : 0, sonno > .4 ? 1 : 0);
          if (chiuso > .5) { tondo(x, -65, 7.6, '#13274c', 8.2); palpebra(x, -65, 5.4, '#ffbf3d'); }
          else if (segue > .02 || G > .02) { tondo(x, -65, 6, '#ffbf3d', 6.5); tondo(x + 3 * segue * ex / el, -65 + 1.6 * segue * ey / el, larga, '#13274c', 5.4); }
        }
        if (alza > .05) { tondo(0, -53, 6.5 * alza, '#7d1f1a', 7.5 * alza); tondo(0, -50, 4 * alza, '#e8694a', 3 * alza); }
        if (Q > .3) tondo(5 * v, -47 + 3 * sin(t * 9), 3.4 * Q, '#e8694a', 4.4 * Q);
      });
      corpo(() => timbra('pancia'));
      // Zampe: a terra, tese verso il cursore, tutte e due sopra se lo prende; alla fine una va alla bocca.
      const teso = max(G, Q), due = B > .04;
      for (const z of [-1, 1]) if (!(z === v ? teso > .04 : due)) timbra(z < 0 ? 'piedesx' : 'piededx');
      const zampa = (z, tx, ty, p) => {
        const ax = z * (13 + 6 * p), ay = -34 * su, x = z * 10.5 + (tx - z * 10.5) * p, y = -4 + (ty + 4) * p, d = Math.hypot(ax - x, ay - y) || 1, r = Math.atan2(ay - y, ax - x), gx = x + cos(r) * min(18, d * .5), gy = y + sin(r) * min(18, d * .5);
        curva([[ax, ay], [(ax + gx) / 2 + z * (2 + 13 * p * lim((ay - gy) / 40)), (ay + gy) / 2 + 6 * (1 - min(1, d / 90))], [gx, gy]], '#13274c', 12); con({ px: 0, py: 0, x: x * K, y: y * K, r }, () => timbra('zampetta')); };
      const bx = 7 * v, by = -47;
      if (due) zampa(-v, g.zx - 8 * v, g.zy + 3, B * G);
      if (teso > .04) { const k = Q / (G + Q + .001); zampa(v, g.zx + (bx - g.zx) * k + 4 * v * B, g.zy + (by - g.zy) * k + 5 * Q * sin(t * 9), teso); }
    });
    // Le fusa si vedono e non si sentono.
    if (F > .42) { c.font = '34px Display, Georgia, serif'; c.textAlign = 'center'; c.lineJoin = 'round'; for (let i = 0; i < 3; i++) { const u = (t * .5 + i / 3) % 1, z = (3 * Math.floor(t * .5 + i / 3) - i + 4) % 2 ? 1 : -1; c.save(); c.globalAlpha = lim((F - .42) * 2.4) * lim(sin(u * PI) * 1.8); c.translate(X(z * (40 + 15 * u) + 2 * sin(t * 40)), Y(-72 - 52 * u)); c.rotate(z * .16); c.strokeStyle = '#fff4d8'; c.lineWidth = 8; c.fillStyle = '#13274c'; const w = ['frrr', 'frr', 'frrrr'][i]; c.strokeText(w, 0, 0); c.fillText(w, 0, 0); c.restore(); } c.textAlign = 'start'; }
  }

  // --- Le storielle: d = durata in secondi; ognuna comincia e finisce con il disegno fermo.
  const storie = {
    // L'uccellino vola sul tetto e sfida i gabbiani. Tutto succede in cielo: qui la finestra resta vuota.
    A: { d: 8.3, f() {} },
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
    // Il gatto gioca con il cursore e, se lo si accarezza, fa le fusa: non ha una durata, finisce quando il mouse se ne va.
    J: { d: Infinity, f: gatto },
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
    // La pecora si rade da sola, ma all'ultimo ciuffo non ci arriva. Poi ha freddo, e la lana ricresce tutta insieme.
    P: { d: 7.4, f(t) {
      const passa = tra(t, .85, 2.75), prova = ponte(t, 2.8, 3, 3.75, 3.95), via = tra(t, 3.9, 4.25), prende = tra(t, .25, .7), nuda = t < 6.3, cresce = pop(t, 6.3, 6.75);
      const tende = prova * (4 + 5 * max(0, sin((t - 2.9) * 10.5))), x = 25 - 53 * passa - tende, pieno = prende * (1 - via);
      const fiera = ponte(t, 4.35, 4.5, 5, 5.15), freddo = ponte(t, 5.15, 5.3, 6.1, 6.3), attenta = ponte(t, .7, .85, 2.75, 2.85) + ponte(t, 5.2, 5.3, 6.1, 6.25);
      con({ px: 0, py: 0, x: 1.6 * freddo * sin(t * 55) - 2.5 * prova, y: -5 * fiera * abs(sin(t * 10)), r: -.05 * prova - .02 * prova * sin(t * 21) }, () => {
        timbra('corpo'); if (pieno < .5) timbra('gamba');
        if (t > .8 && t < 6.6) timbra('nudo');
        if (nuda) { if (t < 2.8) entro(X(-90), Y(-90), (min(x, 60) + 90) * K, 100, () => timbra('lana')); }
        else pezzo('lana', { px: 0, py: -36, sx: cresce, sy: cresce });
        if (t > 2.45 && t < 6.45) pezzo('pompon', { px: -30, py: -34, r: .5 * fiera * sin(t * 20) + .1 * prova * sin(t * 25) });
        // Il rasoio e la zampa che lo tiene: passano dietro la testa.
        if (pieno > .01) { const y = -53 + 55 * (1 - pieno) + 5 * abs(x) / 30 + .8 * sin(t * 60) * passa * (1 - via), r = .62 - .5 * passa - .25 * prova, mx = x + 26 * sin(r), my = y - 26 * cos(r);
          entro(X(-120), Y(-190), 260, 190 * K, () => { pezzo('rasoio', { px: 0, py: -58, x: x * K, y: (y + 58) * K, r }); curva([[21, -26], [(21 + mx) / 2 + 9, (-26 + my) / 2 - 9 - 8 * passa], [mx, my]], '#13274c', 6.5); tondo(mx, my, 4.6, '#13274c'); }); }
        timbra('testa'); if (attenta > .3) { tondo(43, -53, 5, '#13274c'); palpebra(43, -53, 4, '#fff4d8'); }
      });
      // Ciuffi che cadono, sbuffi di freddo e poi di lana nuova.
      for (let i = 0; i < 9; i++) { const n = .95 + i * .2, u = t - n; if (u > 0 && t < 5) { const x0 = 25 - 53 * tra(n, .85, 2.75), h = min(-3, -58 + 7 * (i % 3) - 34 * u + 150 * u * u); c.globalAlpha = 1 - tra(t, 4.3, 4.9); tondo(x0 - 5 * min(u, .8), h, 7.5, '#fffaf0', 6); tondo(x0 - 5 * min(u, .8) + 5, h + 1, 5, '#efe4cc'); c.globalAlpha = 1; } }
      if (freddo > .1) for (let i = 0; i < 2; i++) { const u = (t * 1.3 + i / 2) % 1; c.globalAlpha = freddo * .8 * (1 - u); tondo(57 + 13 * u, -39 - 9 * u, 2.5 + 5 * u, '#fffaf0'); c.globalAlpha = 1; }
      const s = lim((t - 6.3) / .6); if (s > 0 && s < 1) for (let i = 0; i < 9; i++) { const q = i * .7 + .3; c.globalAlpha = 1 - s; tondo(-2 + (30 + 34 * s) * cos(q), -38 + (24 + 24 * s) * sin(q), 6 * (1 - .4 * s), '#fffaf0'); c.globalAlpha = 1; }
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
  const AGGIUNTE = new Set(['fritto', 'padella', 'vampa', 'foglia', 'fiore', 'nudo', 'rasoio', 'berretto', 'creta', 'tornio', 'vaso', 'tamburello', 'pulcino', 'zampa', 'piumetta', 'zampetta', 'pompon', 'terra', 'germoglio']);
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
    if (!ferme()) { if (k in smette) { delete smette[k]; delete vive[k]; } if (k === 'J' && !(k in vive)) g.nuovo = true; if (k === 'A' && !(k in vive)) sorteggia(); vive[k] ??= storie[k].con in vive ? -.24 : 0; }
    parola.textContent = f.parola; vuol.textContent = f.vuol; a.classList.add('aperta'); a.classList.toggle('ferma', ferme()); carta.classList.add('su');
    const P = palazzo.getBoundingClientRect(), r = a.getBoundingClientRect(), w = carta.offsetWidth, bordo = 6;
    const x = r.left - P.left + r.width / 2, s = max(bordo - P.left, min(innerWidth - P.left - w - bordo, x - w / 2));
    carta.style.left = s + 'px'; carta.style.top = r.top - P.top - carta.offsetHeight - 9 + 'px'; carta.style.setProperty('--punta', x - s + 'px');
  }
  function chiudi() { if (!aperta) return; aperta.classList.remove('aperta'); carta.classList.remove('su'); palazzo.classList.remove('carezza'); aperta = null; }
  for (const a of porte) {
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') apri(a); });
    a.addEventListener('pointerleave', chiudi);
    a.addEventListener('click', chiudi);   // il collegamento porta alla pagina della lettera
  }

  return {
    ferme, smetti, strada, occupate: () => !!aperta,
    // Quello che succede in cielo, davanti ai panni.
    cielo(tela) { if (!('A' in vive) || vive.A < 0) return; c = tela; L = FINESTRE.A; c.save(); if ('A' in smette) c.globalAlpha = 1 - liscio(smette.A); cielo(vive.A); c.restore(); },
    // A che punto è la gara, per i gabbiani e per il vento.
    gara: () => 'A' in vive && !('A' in smette) ? { t: vive.A - VIA, vince } : null,
    ascolta(f) { calma.addEventListener('change', f); mouse.addEventListener('change', f); },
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
        L = FINESTRE[k]; let finita = false; if (vive[k] >= 0) finita = storie[k].f(vive[k], dt); else fermo();
        if (finita) { fermo(); delete vive[k]; delete smette[k]; }
        if (k in smette) { c.globalAlpha = liscio(smette[k]); for (const v of [k, storie[k].con]) if (v) { L = FINESTRE[v]; vuota(v); fermo(); } c.globalAlpha = 1; }
      }
    }
  };
})();
