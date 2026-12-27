// Il palazzo vivo: panni al vento, rondini e, ogni tanto, un pallone. Su telefoni e con movimento ridotto resta fermo.
(() => {
  const palazzo = document.querySelector('.palazzo'), cielo = document.querySelector('#sky');
  if (!palazzo || !cielo) return;
  const tela = document.createElement('canvas');
  tela.className = 'vento'; tela.setAttribute('aria-hidden', 'true');
  palazzo.querySelector('img').after(tela);
  const c = tela.getContext('2d'), carica = src => Object.assign(new Image(), { src });
  const panni = carica('panni.webp'), palla = carica('palla.webp');

  // Misure nelle unità del disegno: il palazzo è largo 1330 e alto 1130.
  let s = 1, ox = 0, oy = 0, largo = 0, alto = 0, giro = null;
  function misura() {
    const p = palazzo.getBoundingClientRect(), k = cielo.getBoundingClientRect();
    if (!p.width) return false;
    s = p.width / 1330;
    // Quando il palazzo è piccolo la tela è più fitta dello schermo: le fette sottili altrimenti sparirebbero.
    const d = Math.min(3, Math.max(Math.min(devicePixelRatio || 1, 2), .5 / s));
    ox = (p.left - k.left) / s; oy = (p.top - k.top) / s; largo = k.width / s; alto = k.height / s;
    tela.style.cssText = `left:${k.left - p.left}px;top:${k.top - p.top}px;width:${k.width}px;height:${k.height}px`;
    tela.width = Math.round(k.width * d); tela.height = Math.round(k.height * d);
    c.setTransform(s * d, 0, 0, s * d, ox * s * d, oy * s * d);
    giro = traiettoria();
    return true;
  }

  // --- Vento: raffiche lente, sempre da sinistra.
  const vento = t => .30 + .22 * Math.sin(t * .43) + .20 * Math.sin(t * .97 + 1.3) + .12 * Math.sin(t * 1.9 + .4);

  // Ogni panno è una striscia di fette appese al filo: ognuna si piega un po' più di quella sopra.
  const capi = [[565, 643, 6, 0], [643, 687, 10, 1.7], [773, 850, 6, 4.6]];   // fra il secondo e il terzo c'è posto per il lenzuolo
  function strisce(t, foglio, sx, sy, sw, sh, x0, larghezza, y0, altezza, fase = 0, forza = 1) {
    const w = Math.max(.02, vento(t - (x0 - 585) / 420)) * forza, n = Math.ceil(altezza / 1.5), passo = altezza / n;
    let dx = 0, y = y0;
    for (let i = 0; i < n; i++) {
      const k = i * 1.5 / 52;
      const a = t === 0 ? 0 : Math.max(-.5, Math.min(1.15, w * (.35 + .95 * k) + (.10 + .34 * w) * Math.sin(t * 5.2 - k * 3.6 + fase) * Math.min(1, k * 2.2)));
      c.drawImage(foglio, sx, sy + sh * i / n, sw, sh / n, x0 + dx, y, larghezza, passo + .7);
      dx += Math.sin(a) * passo; y += Math.cos(a) * passo;
    }
  }
  function stendi(t) {
    if (panni.naturalWidth) for (const [x0, x1, y0, fase] of capi) strisce(t, panni, (x0 - 560) * 2, y0 * 2, (x1 - x0) * 2, (84 - y0) * 2, x0, x1 - x0, y0, 84 - y0, fase);
  }

  // --- Rondini: volteggiano sopra i tetti, qualche colpo d'ala e poi planano.
  const stormo = [
    { x: 130, y: 40, g: 13, ax: 190, ay: 34, v: .34, f: 0 },
    { x: 60, y: 62, g: 9, ax: 150, ay: 26, v: .43, f: 2.2 },
    { x: 1180, y: 44, g: 9.5, ax: 170, ay: 32, v: .39, f: 4.1 },
    { x: 1080, y: 24, g: 13, ax: 230, ay: 30, v: .30, f: 1.1 },
    { x: 640, y: -46, g: 8, ax: 520, ay: 22, v: .21, f: 3.3 }
  ];
  function ala(g, su) {
    c.beginPath();
    c.moveTo(-2 * g, -.8 * g * su); c.lineTo(-.6 * g, -.55 * g * (.45 + .55 * su)); c.lineTo(0, 0);
    c.lineTo(.6 * g, -.55 * g * (.45 + .55 * su)); c.lineTo(2 * g, -.8 * g * su);
    c.lineTo(.7 * g, -.1 * g * su); c.lineTo(0, .6 * g); c.lineTo(-.7 * g, -.1 * g * su); c.closePath(); c.fill();
  }
  function vola(t) {
    const tetto = 14 - Math.min(oy, 130);           // quanto cielo c'è sopra il palazzo
    for (const r of stormo) {
      const a = t * r.v + r.f, x = r.x + r.ax * Math.sin(a) + 24 * Math.sin(a * 2.7);
      const y = Math.max(tetto + r.g, r.y + r.ay * Math.sin(a * 2 + r.f) + 7 * Math.sin(a * 5.1));
      const colpi = Math.max(0, Math.min(1, .5 + 1.6 * Math.sin(t * .8 + r.f * 2.3)));
      const su = 1 + colpi * .95 * (Math.sin(t * (11 + r.f * .5)) - .35), piega = .22 * Math.cos(a);
      for (const [d, colore] of [[2, '#081a3c59'], [0, '#fff4d8']]) {
        c.save(); c.translate(x + d * .6, y + d); c.rotate(piega); c.fillStyle = colore; ala(r.g, su); c.restore();
      }
    }
  }

  // --- Pallone: arriva da destra, rimbalza giù per i gradini e se ne va a sinistra.
  const R = 22, suolo = x => x > 1322 ? 1130 : x > 1120 ? 1043 : x > 1010 ? 1073 : x > 850 ? 1103 : 1129;
  function traiettoria() {
    const dt = 1 / 120, g = 1500, punti = [], fine = -ox - 60;
    // Parte fuori dal bordo destro e cade sul pianerottolo in cima ai gradini.
    const via = Math.max(1330, largo - ox) + 40, vx0 = -330, volo = (via - 1215) / -vx0;
    let x = via, y = 1043 - R - 0, vx = vx0, vy, rot = 0;
    const da = 1043 - R - 150; y = da; vy = (150 - .5 * g * volo * volo) / volo;
    for (let i = 0; i < 120 * 30 && x > fine; i++) {
      vy += g * dt; x += vx * dt; y += vy * dt; rot += vx * dt / R;
      const terra = (x > 1322 ? 1e9 : suolo(x)) - R;
      if (y > terra) { y = terra; vy = Math.abs(vy) > 70 ? -vy * .7 : 0; vx = Math.min(-150, vx * .93); }
      if (i % 2 === 0) punti.push([x, y, rot]);
    }
    return punti;
  }
  // Aspetta il suo turno: parte solo se il mouse non è sul palazzo, e se il mouse arriva sfuma via.
  let sopra = false, attesa = 6, corsaPalla = -1, vede = 1;
  palazzo.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') sopra = true; });
  palazzo.addEventListener('pointerleave', () => { sopra = false; });
  function rotola(dt) {
    if (!palla.naturalWidth) return;
    if (corsaPalla < 0) { if (sopra || (attesa -= dt) > 0) return; corsaPalla = 0; vede = 1; }
    corsaPalla += dt; if (sopra || vede < 1) vede -= dt / .25;
    const i = corsaPalla * 60, a = giro[Math.floor(i)], b = giro[Math.floor(i) + 1];
    if (!b || vede <= 0) { attesa = b ? 7 : 32; corsaPalla = -1; return; }
    const q = i % 1, x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q, h = suolo(x) - R - y;
    c.save(); c.globalAlpha = Math.min(1, vede);
    if (x < 1322) { c.fillStyle = `rgba(8,26,60,${Math.max(.06, .34 - h / 420)})`; c.beginPath(); c.ellipse(x + 3, suolo(x) - 1, R * (.85 + h / 500), 4, 0, 0, 7); c.fill(); }
    c.translate(x, y); c.rotate(a[2] + (b[2] - a[2]) * q); c.drawImage(palla, -R * 64 / 52, -R * 64 / 52, R * 128 / 52, R * 128 / 52); c.restore();
  }

  function disegna(t, dt = 0) {
    c.clearRect(-ox - 5, -oy - 5, largo + 10, alto + 10);
    if (t) { Finestre.disegna(c, dt, s); Vicini.balcone(c, dt); }
    stendi(t); Vicini.terrazza(c, dt, (...q) => strisce(t, ...q, 2.9, .8)); vola(t); if (t) rotola(dt);
  }

  // Il tempo scorre solo quando il palazzo si vede.
  let t = 0, prima = 0, corsa = 0, visibile = true, pronto = false;
  function passo(ora) { const dt = Math.max(0, Math.min(.05, (ora - prima) / 1000)); t += dt; prima = ora; disegna(t, dt); corsa = requestAnimationFrame(passo); }
  function decidi() {
    cancelAnimationFrame(corsa);
    if (!pronto) return;
    if (Finestre.ferme()) return disegna(0);
    if (visibile && !document.hidden) { prima = performance.now(); corsa = requestAnimationFrame(passo); }
  }
  new ResizeObserver(() => { pronto = misura(); decidi(); }).observe(palazzo);
  new ResizeObserver(() => { if (pronto) { misura(); if (Finestre.ferme()) disegna(0); } }).observe(cielo);
  new IntersectionObserver(v => { visibile = v[v.length - 1].isIntersecting; decidi(); }).observe(palazzo);
  document.addEventListener('visibilitychange', decidi);
  Finestre.ascolta(decidi);
  for (const im of [panni, palla, Vicini.foglio]) im.addEventListener('load', () => { if (Finestre.ferme() && pronto) disegna(0); });
})();
