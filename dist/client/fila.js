// La fila di finestre del quiz: una per domanda. Le persiane si aprono solo se la risposta è giusta.
// I pezzi disegnati stanno in animaletti.webp; le facciate in fila*.webp.
const Fila = (() => {
  const M = {"disp":{"fila5":[856,238,[[92.0,216],[260.0,216],[428.0,216],[596.0,216],[764.0,216]]],"fila10":[1696,238,[[92.0,216],[260.0,216],[428.0,216],[596.0,216],[764.0,216],[932.0,216],[1100.0,216],[1268.0,216],[1436.0,216],[1604.0,216]]],"fila10t":[856,438,[[92.0,216],[260.0,216],[428.0,216],[596.0,216],[764.0,216],[92.0,416],[260.0,416],[428.0,416],[596.0,416],[764.0,416]]],"fila15":[2536,238,[[92.0,216],[260.0,216],[428.0,216],[596.0,216],[764.0,216],[932.0,216],[1100.0,216],[1268.0,216],[1436.0,216],[1604.0,216],[1772.0,216],[1940.0,216],[2108.0,216],[2276.0,216],[2444.0,216]]],"fila15t":[856,638,[[92.0,216],[260.0,216],[428.0,216],[596.0,216],[764.0,216],[92.0,416],[260.0,416],[428.0,416],[596.0,416],[764.0,416],[92.0,616],[260.0,616],[428.0,616],[596.0,616],[764.0,616]]]},"pezzi":{"tarantele":[0,0,120,226,-60,-231],"o1":[122,0,161,163,-80,-163],"o0":[285,0,162,155,-81,-156],"pv1":[449,0,66,150,-64,-147],"pb1":[517,0,66,149,-64,-146],"ilg1":[585,0,127,148,-64,-147],"pr1":[714,0,66,148,-64,-146],"ico1":[782,0,127,147,-64,-146],"iye1":[911,0,128,147,-64,-146],"isk1":[0,228,127,147,-63,-146],"icr1":[129,228,128,147,-64,-146],"ibl1":[259,228,127,147,-64,-146],"pv0":[388,228,66,142,-64,-139],"pb0":[456,228,66,142,-64,-139],"pr0":[524,228,66,142,-64,-139],"ico0":[592,228,128,140,-64,-139],"ilg0":[722,228,128,140,-64,-139],"iye0":[852,228,127,140,-64,-139],"isk0":[981,228,128,140,-64,-139],"icr0":[0,377,128,139,-64,-139],"ibl0":[130,377,128,139,-64,-139],"asino":[260,377,74,132,-36,-127],"scherzone":[336,377,97,117,-44,-97],"gallo":[435,377,121,112,-65,-112],"volpe":[558,377,88,108,-43,-103],"civetta":[648,377,83,106,-40,-104],"jatte":[733,377,71,99,-35,-95],"pulcino":[806,377,64,96,-31,-93],"nettevagghj":[872,377,125,81,-62,-114],"marajottele":[0,518,132,79,-65,-76],"acjidde":[134,518,120,78,-61,-78],"lumaca":[256,518,116,78,-61,-75],"coda":[374,518,36,74,22,-16],"pechere":[412,518,106,74,-47,-75],"riccio":[520,518,121,74,-57,-74],"baccale":[643,518,118,71,-57,-97]},"foglio":[1120,597],"fondo":{"jatte":"co","pechere":"lg","marajottele":"ye","volpe":"sk","acjidde":"cr","nettevagghj":"sk","scherzone":"cr","tarantele":"co","pulcino":"bl","baccale":"ye","civetta":"sk","riccio":"lg","gallo":"sk","asino":"ye","lumaca":"lg"}};
  const FOGLIO = 'animaletti.webp', FACCIATE = {fila5: 'fila5.webp', fila10: 'fila10.webp', fila10t: 'fila10t.webp', fila15: 'fila15.webp', fila15t: 'fila15t.webp'};
  const PERSIANE = 'vbrvrb', CALANO = ['scherzone', 'nettevagghj', 'tarantele'], animali = Object.keys(M.fondo);
  const stretto = matchMedia('(max-width:720px)'), mouse = matchMedia('(hover:hover) and (pointer:fine)'), quieto = matchMedia('(prefers-reduced-motion:reduce)');
  const ferme = () => !mouse.matches || quieto.matches;
  const nodo = document.createElement('div'); nodo.className = 'q-fila'; nodo.setAttribute('aria-hidden', 'true');
  let disposta = '', stato = null, finestre = [];

  const pezzo = (nome, dx = 0) => {
    const [x, y, w, h, a, b] = M.pezzi[nome];
    return `<svg x="${a + dx}" y="${b}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><image href="${FOGLIO}" width="${M.foglio[0]}" height="${M.foglio[1]}"/></svg>`;
  };
  // Il ritaglio nasconde chi è ancora sotto il davanzale (o sopra l'arco, per chi si cala dall'alto).
  const ARCO = 'M-63 0V-83A63 63 0 0 1 63 -83V0', RETTA = 'M-63 0V-138H63V0';
  const ritagli = `<defs><clipPath id="fArco"><path d="${ARCO}Z"/></clipPath><clipPath id="fRetta"><path d="${RETTA}Z"/></clipPath><clipPath id="fArcoGiu"><path d="${ARCO}V70H-63Z"/></clipPath><clipPath id="fRettaGiu"><path d="${RETTA}V70H-63Z"/></clipPath></defs>`;

  function disponi(size) {
    const nome = 'fila' + size + (stretto.matches && size > 5 ? 't' : '');
    if (nome === disposta) return false;
    disposta = nome;
    const [W, H, posti] = M.disp[nome], strati = ['', '', ''];
    posti.forEach(([x, y], i) => {
      const arco = i % 2 ? 0 : 1, anta = pezzo('p' + PERSIANE[i % 6] + arco, 63), qui = `transform="translate(${x} ${y})"`;
      strati[0] += `<g class="f-anello" ${qui}>${pezzo('o' + arco)}</g>`;
      strati[1] += `<g ${qui}><g class="f-dentro"></g><g class="f-ante"><g transform="translate(-63 0)"><g class="f-anta">${anta}</g></g><g transform="translate(63 0) scale(-1 1)"><g class="f-anta">${anta}</g></g></g></g>`;
      strati[2] += `<g ${qui}><g class="f-posto"><g class="f-chi"></g></g></g>`;
    });
    nodo.dataset.fila = size;
    nodo.innerHTML = `<svg viewBox="0 0 ${W} ${H}">${ritagli}<image href="${FACCIATE[nome]}" width="${W}" height="${H}"/>${strati.map(s => `<g>${s}</g>`).join('')}</svg>`;
    const tutti = c => [...nodo.querySelectorAll(c)], [anelli, dentro, ante, posto, chi] = ['.f-anello', '.f-dentro', '.f-ante', '.f-posto', '.f-chi'].map(tutti);
    finestre = posti.map((_, i) => ({arco: i % 2 === 0, anello: anelli[i], dentro: dentro[i], ante: ante[i], posto: posto[i], chi: chi[i], nome: '', aperta: false, timer: 0}));
    return true;
  }
  function abita(f, nome) {
    if (f.nome === nome) return;
    f.nome = nome;
    f.dentro.innerHTML = pezzo('i' + M.fondo[nome] + (f.arco ? 1 : 0));
    f.chi.innerHTML = (nome === 'jatte' ? `<g class="f-coda">${pezzo('coda')}</g>` : '') + pezzo(nome);
    f.chi.classList.toggle('f-cala', CALANO.includes(nome));
  }
  function ritaglia(f, si) {
    if (si || f.nome === 'tarantele') f.posto.setAttribute('clip-path', `url(#${f.arco ? 'fArco' : 'fRetta'}${f.nome === 'scherzone' ? 'Giu' : ''})`);
    else f.posto.removeAttribute('clip-path');
    f.posto.classList.toggle('f-libero', !si);
  }
  // stato: {size, animali, aperte: [true…], ora: indice o -1}; evento: {sbagliata: indice, festa: vero se tutte giuste}
  function mostra(nuovo, muovi = false, evento = {}) {
    stato = nuovo;
    const rifatta = disponi(nuovo.size), anima = muovi && !rifatta && !ferme();
    nodo.classList.toggle('f-muovi', anima);
    finestre.forEach((f, i) => {
      const apri = !!nuovo.aperte[i], nome = nuovo.animali[i];
      f.anello.classList.toggle('f-ora', i === nuovo.ora);
      if (f.aperta === apri && (f.nome === nome || f.timer && !apri)) return;
      clearTimeout(f.timer); f.timer = 0;
      const fine = () => { f.timer = 0; if (f.aperta) ritaglia(f, false); else { f.dentro.classList.remove('f-vista'); abita(f, stato.animali[i]); } };
      if (apri || !f.aperta) abita(f, nome);
      ritaglia(f, true);
      if (apri) { f.dentro.classList.add('f-vista'); if (anima) void f.chi.getBoundingClientRect(); }
      f.aperta = apri;
      f.ante.classList.toggle('f-aperta', apri); f.chi.classList.toggle('f-aperta', apri);
      if (anima) f.timer = setTimeout(fine, apri ? 1000 : 650); else fine();
    });
    if (!anima) return;
    const mossa = (el, classe, ritardo = 0) => { el.style.animationDelay = ritardo + 'ms'; el.classList.add(classe); el.addEventListener('animationend', () => { el.classList.remove(classe); el.style.animationDelay = ''; }, {once: true}); };
    if (evento.sbagliata >= 0) mossa(finestre[evento.sbagliata].ante, 'f-trema');
    if (evento.festa) finestre.forEach((f, i) => mossa(f.posto, 'f-salta', 250 + i * 90));
  }
  stretto.addEventListener('change', () => { if (stato) mostra(stato); });
  return {nodo, mostra, animali, ferme};
})();
