'use strict';
async function startDictionary(){
const {items,editions,editor,unavailable}=await readArchive();
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const paths={
search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
save:'<path d="M6 3.5Q6 2 7.5 2h9Q18 2 18 3.5V22l-6-4-6 4Z"/>',
menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
close:'<path d="m5 5 14 14m0-14L5 19"/>',
book:'<path d="M12 6C9 4 5 4 2 4.5v14Q7 17.5 12 20q5-2.5 10-1.5v-14Q16 3 12 6v14"/>',
sound:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',
day:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.2 2.2m11.2 11.2 2.2 2.2m0-15.6-2.2 2.2M6.4 17.6l-2.2 2.2"/>',
wave:'<path stroke-width="2.1" d="M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4"/>',
refresh:'<path d="M20 6v5h-5M4 18v-5h5M4.3 8a8.6 8.6 0 0 1 15.3 2M4.4 14a8.6 8.6 0 0 0 15.3 2"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/>',
shuffle:'<path d="m3 7 3 0c5 0 7 10 12 10h3M3 17h3c2 0 3-2 4-3m4-5c1-1 2-2 4-2h3M18 4l3 3-3 3m0 4 3 3-3 3"/>'
};
const ico=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[k]+'</svg>';
$$('[data-icon]').forEach(x=>x.innerHTML=ico(x.dataset.icon));
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['‘’ʼ`]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const tidy=x=>x.replace(/(\p{Ll})- (\p{Ll})/gu,'$1$2').replace(/([.,;:!?])(?=\p{L})/gu,'$1 ').replace(/\( +/g,'(').replace(/\)(?=\p{L})/gu,') ').replace(/\s+([,;.])/g,'$1').replace(/,\s*;/g,';').replace(/\s+/g,' ').trim();
const fmt=n=>n.toLocaleString('it-IT');
const words=new Map(), byId=new Map(), rec=new Map();
for(const [id,title,body,audio] of items.map(r=>[r.id,r.title,r.body,r.audio])){
 const t=title.replace(/['‘]/g,'’').trim(),key=t.toLowerCase();
 if(!words.has(key))words.set(key,{id,t,n:norm(t),letter:norm(t).charAt(0).toUpperCase(),senses:[]});
 const w=words.get(key),s={id,t,d:changes.has(id)?body:tidy(body),a:audio};
 w.senses.push(s);if(audio&&!w.a)w.a=id;
 byId.set(id,w);rec.set(id,s)
}
const all=[...words.values()].sort((a,b)=>a.n.localeCompare(b.n,'it')||a.t.localeCompare(b.t,'it'));
const aside={'P0060':'a bell bell a belle belle','P0687':'a bell bell a belle belle','P2175':'lauro','P1982':'nodo in gola','P2069':'jammò gambetta','P1512':'defriscke i muerte','P2585':'menza legne menza pugnette'};
all.forEach((w,i)=>{w.index=i;w.d=norm(w.senses.map(s=>s.d).join(' '));w.alias=norm(aside[w.id]||'');w.compact=w.n.replaceAll(' ','')});
const totAudio=items.filter(r=>r.audio).length,verified=items.filter(r=>r.audio===2).length;
$('footer .wrap>span').textContent=fmt(items.length)+' schede · '+fmt(totAudio)+' pronunce';
if($('#manage'))$('#manage').hidden=!editor;
if(unavailable)$('#offline').hidden=false;
const input=$('#q'),content=$('#content'),modal=$('#detail'),toast=$('#toast'),player=new Audio();
let saved=new Set(),current='',route='',arg='',page=0,onlyAudio=false,shuffleIndex=0,toastTimer,dialogOpener;
try{saved=new Set(JSON.parse(localStorage.getItem('abb.preferite')||'[]').filter(id=>byId.has(id)))}catch{}
const dayData=[
['P1982','sost. m.','Gomitolo.','Tègne nu gnuèmmere ’ngànne.','Ho un nodo alla gola.'],
['P2594','sost. f.','Inverso, rovescio.','Jè na chèpe all’ammèrse.','È una testa calda.'],
['P1512','ver. tr.','Rinfrescare, suffragare.','Defrìscke i muèrte, fàmme stu piacère.','A suffragio dei morti, fammi questo favore.'],
['P1521','sost. m.','Dente.','Jè prìme u dènde du parènde.','Si bada prima a sé stessi e poi ai parenti.'],
['P0815','sost. m.','Caffè, bar.','Pàsse u tjìmbe o cafè.','Passa il suo tempo al bar.'],
['P0840','ver. tr.','Calcolare, stimare, apprezzare.','No u scì calculànne.','Non gli badare.'],
['P0715','agg. f.','Buona, brava.','Stàtte bòne!','Stai bene, ciao!']];
const phrases=[...dayData.map(([id,,,a,b])=>[id,a,b]),['P0407','I uèj vènene a cavàdde e se ne vòne all’appète.','I guai arrivano a cavallo e se ne vanno a piedi.'],['P3035','’Ng’è ’ngappète ’ngànne.','Gli è andato di traverso, il piano è andato a vuoto.'],['P0799','L’anemèle se càccene ca scòpe, i crestiène ca màla cère.','Gli animali si cacciano con la scopa, le persone con uno sguardo malevolo.'],['P1895','Stè o frìscke.','Sta in galera.'],['P3480','I parìte né tènene rècchj e sèntene.','I muri, anche se non hanno orecchie, sentono.'],['P2069','Ci né tène a chèpe, à tenè i jàmme.','Se la testa non funziona, dovranno sopperire le gambe.'],['P0997','Né mòre u carucchière, ci né nàsce u sciambagnòne.','Non muore lo spilorcio se non nasce lo spendaccione.'],['P1521','Quànne u dènde tuculèsce, te l’à terè.','Quando il dente dondola, bisogna toglierlo.']];
const published=editions.filter(r=>r.published);
const listening=[['P1765','Favonio, vento caldo e soffocante'],['P1768','Focaccia'],['P1079','Rosato, color ciliegia'],['P2719','Chiocciola'],['P1101','La sommità croccante del pane'],['P1886','Friselle'],['P0736','Mazzo di fiori'],['P0923','Graticcio di canne'],['P0815','Caffè, bar'],['P0703','Bianco'],['P1895','Fresco'],['P0687','Piano piano']];
const date=new Date(),today=Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-Date.UTC(2026,11,24))/86400000);
let origin=today;
try{const key='abb.primoGiorno';if(localStorage.getItem(key)===null)localStorage.setItem(key,String(today));origin=Number(localStorage.getItem(key));if(!Number.isFinite(origin))origin=today}catch{}
const feature=dayData[((today-origin)%dayData.length+dayData.length)%dayData.length];
function say(msg){clearTimeout(toastTimer);(modal.open?modal:document.body).append(toast);toast.textContent=msg;toastTimer=setTimeout(()=>toast.textContent='',2600)}
function playBtn(id){
 if(!id||!rec.get(id)?.a)return '';
 const on=current===id,txt=(on?'Pausa':'Ascolta')+' · '+rec.get(id).t;
 return `<button class="play ${on?'on':''}" data-play="${id}" title="${esc(txt)}" aria-label="${esc(txt)}">${ico(on?'pause':'sound')}</button>`
}
function saveBtn(id){
 const b=byId.get(id),on=saved.has(b.id),txt=(on?'Rimuovi dalle salvate':'Salva')+' · '+b.t;
 return `<button data-save="${b.id}" title="${esc(txt)}" aria-label="${esc(txt)}" aria-pressed="${on}" class="save ${on?'active':''}">${ico('save')}</button>`
}
function stop(){if(!current)return;player.pause();current='';updateAudio()}
function updateAudio(){$$('[data-play]').forEach(el=>{const on=el.dataset.play===current;el.classList.toggle('on',on);el.innerHTML=ico(on?'pause':'sound');el.title=(on?'Pausa':'Ascolta')+' · '+rec.get(el.dataset.play).t;el.setAttribute('aria-label',el.title)})}
function play(id){
 if(current===id){stop();return}
 stop();player.src=audioPath(id);current=id;updateAudio();
 player.play().catch(e=>{if(e.name!=='AbortError'&&current===id){stop();say('Audio non disponibile. Riprova tra poco.')}})
}
player.onended=stop;
function toggleSave(id){
 if(saved.has(id))saved.delete(id);else saved.add(id);
 let msg=saved.has(id)?'Voce salvata':'Voce rimossa dalle salvate';
 try{localStorage.setItem('abb.preferite',JSON.stringify([...saved]))}catch{msg='Modifica valida solo per questa visita'}
 if(route==='salvate')renderList();
 $$('[data-save="'+id+'"]').forEach(el=>{let b=document.createElement('div');b.innerHTML=saveBtn(id);for(let a of b.firstChild.attributes)el.setAttribute(a.name,a.value)});
 say(msg)
}
function miniList(){
 const available=listening.filter(l=>l[0]!==feature[0]);
 return [0,1,2].map(n=>{const [id,label]=available[(shuffleIndex+n)%available.length];return `<div class="mini">${playBtn(id)}<button class="head" data-open="${id}"><strong>${esc(rec.get(id).t)}</strong><small>${textChanged(id)?esc(rec.get(id).d.slice(0,75)):label}</small></button>${saveBtn(id)}</div>`}).join('')
}
function home(){
 const [id,gram,def,ex,tr]=feature;const updated=textChanged(id);
 content.innerHTML=`<div class="homegrid"><section class="wordday">
 <div class="row"><div class="label">${ico('day')}Parola del giorno</div>${saveBtn(id)}</div>
 <div class="feature">
 <div class="playPair"><h2><button class="titlelink" data-open="${id}">${esc(rec.get(id).t)}</button></h2>${playBtn(id)}</div>
 <p><em class="gram">${updated?"":gram}</em>${updated?esc(rec.get(id).d.slice(0,160))+(rec.get(id).d.length>160?"…":""):def}</p>
 ${updated?"":"<blockquote><p>«"+ex+"»</p><span>"+tr+"</span></blockquote>"}</div>
 <button class="more" data-open="${id}">Leggi la voce</button></section>
 <section class="listen"><div class="row"><div class="label">${ico('wave')}Da ascoltare</div><button id="shuffle" class="plain">${ico('refresh')} Altre parole</button></div><div id="minis">${miniList()}</div></section></div>`;
}
function rank(w,n,q){
 if(w.t.toLowerCase()===q.toLowerCase())return 0;
 if(w.n===n||w.compact===n.replaceAll(' ',''))return 1;
 if(w.alias.includes(n))return 2;
 if(w.n.startsWith(n))return 3;
 if(w.d.replace(/^(sost|agg|ver|loc|avv)\s+(?:m |f |tr |intr |avv )?(?:(?:lat|gr) \w+ )?/,'').startsWith(n+' ')||w.d.endsWith(' '+n)&&w.d.length<n.length+28)return 3.5;
 if((' '+w.n+' ').includes(' '+n+' '))return 4;
 if(w.n.includes(n))return 5;
 if((' '+w.d+' ').includes(' '+n+' '))return 6+Math.min(.9,w.d.indexOf(n)/500);
 if(w.d.includes(n))return 8;
 return 99
}
function excerpt(w,n){
 const txt=w.senses.map(s=>s.d).join(' · ');
 if(txt.length<=170)return txt;
 const pos=n?norm(txt).indexOf(n):-1;
 const start=pos>135?Math.max(0,txt.lastIndexOf(' ',pos-46)):0;
 return (start?'… ':'')+txt.slice(start,start+168).trim()+(txt.length>start+168?'…':'')
}
// La finestra del palazzo in cima alla pagina di ogni lettera: scheda, disegno (largo 440), altezza, grammatica, definizione, esempio, traduzione.
const windows={
A:['P0156','finestraA.webp',623,'sost. m.','Uccello.','Ci tùtte l’acèddere canuscèvene u grène!','Se tutti gli uccelli conoscessero il grano, non ce ne sarebbe per nessun altro.'],
B:['P0640','finestraB.webp',623,'sost. m.','Baccalà, merluzzo salato. In senso figurato, uomo da nulla, stupido.','',''],
C:['P0857','finestraC.webp',623,'sost. f.','Campana.','Pèchera pàsce e cambèna sòne.','Le pecore pascolano e la campana suona. Si dice di chi non si preoccupa di nulla.'],
D:['P1544','finestraD.webp',623,'sost. m.','Peperoncino piccante.','',''],
E:['P1631','finestraE.webp',757,'sost. f.','Edera.','',''],
F:['P1772','finestraF.webp',623,'sost. m.','Fichi d’India.','',''],
G:['P2018','finestraG.webp',623,'sost. f.','Grappolo.','Vuljìsse na gràppe d’uva malvasìj che dàrle all’amòre mìj.','Vorrei un grappolo d’uva malvasia per darlo all’amor mio.'],
J:['P2099','finestraJ.webp',722,'sost. f.','Gatto.','Ci jè fìgghj de jàtte à ’ngappè i sùrge.','Se è figlia di gatta darà la caccia ai topi.'],
L:['P2154','finestraL.webp',623,'sost. f.','Lampada, di solito a olio, che si accendeva di fronte alle immagini sacre o a quelle dei defunti.','Làmba, làmbe, ci mòre e ci càmbe.','Ci sia o manchi la luce della lampada, c’è chi muore e chi sopravvive.'],
M:['P2335','finestraM.webp',623,'sost. f.','Rana.','',''],
N:['P3011','finestraN.webp',623,'sost. m.','Pipistrello.','',''],
O:['P3314','finestraO.webp',623,'sost. f.','Ora.','Sò do jòre ca t’aspètte.','Ti aspetto da due ore.'],
P:['P3526','finestraP.webp',623,'sost. f.','Pecora.','A pèchera zòppe u jàzze l’aspètte.','La pecora zoppa, malconcia, può trovare asilo solo nell’ovile.'],
Q:['P4010','finestraQ.webp',623,'sost. f.','Plenilunio, quindicesimo giorno dopo il novilunio.','Nònge po’ scì Crìste o sebbùlche ci nò fèsce quintadèceme a lùne de marze.','Il giovedì santo coincide con il plenilunio di marzo.'],
R:['P4182','finestraR.webp',623,'sost. f.','Grossa brocca di creta per il trasporto e la conservazione dei liquidi.','',''],
S:['P4589','finestraS.webp',729,'sost. m.','Serpente.','',''],
T:['P5195','finestraT.webp',623,'sost. f.','Ragno, molto temuto dai contadini per la puntura che, secondo la tradizione popolare, produce il tarantolismo, o ballo di San Vito.','Père ca t’à pezzechète a taràntele.','Sembra che ti abbia punto la tarantola. Si dice di una persona irrequieta, soprattutto dei bambini.'],
U:['P5511','finestraU.webp',623,'sost. m.','Uovo.','Non se scòrde mèj l’uève o fuèche.','Non si distrae mai da ciò che gli interessa.'],
V:['P5742','finestraV.webp',623,'sost. f.','Volpe.','Chìdde so vùlpe de sètte vennègne.','Quelle volpi hanno fatto sette vendemmie: sono molto esperte, astute.'],
Z:['P5836','finestraZ.webp',623,'sost. f.','Zappa, vanga.','L’èche jè chiù pesànde da zàppe.','Chi cuce svolge un lavoro più pesante di quello dello zappatore.']};
function letterWindow(){
 const row=route==='indice'&&page===0&&windows[arg];if(!row)return '';
 const [id,image,height,gram,def,ex,tr]=row,w=byId.get(id);if(!w)return '';
 const updated=textChanged(id);
 return `<section class="letterWord"><button class="letterPane" data-open="${id}" tabindex="-1" aria-hidden="true"><img src="${image}" width="440" height="${height}" alt=""></button>
 <div class="letterText"><div class="playPair"><h2><button class="titlelink" data-open="${id}">${esc(w.t)}</button></h2>${playBtn(w.a)}</div>
 <p>${updated?esc(excerpt(w,'')):`<em class="gram">${gram}</em> ${def}`}</p>
 ${updated||!ex?'':`<blockquote><p>«${ex}»</p><span>${tr}</span></blockquote>`}</div></section>`;
}
function renderList(){
 const n=norm(arg);let rows=onlyAudio?all.filter(w=>w.a):all;
 let title='Tutte le parole';
 if(route==='cerca'&&arg){title='Risultati per «'+esc(arg)+'»';rows=n?rows.map(w=>[w,rank(w,n,arg)]).filter(x=>x[1]<99).sort((a,b)=>a[1]-b[1]).map(x=>x[0]):[]}
 if(route==='indice'&&arg){rows=rows.filter(w=>w.letter===arg);title='Lettera '+esc(arg)}
 if(route==='salvate'){title='Parole salvate';rows=rows.filter(w=>saved.has(w.id))}
 const size=24,np=Math.max(1,Math.ceil(rows.length/size));page=Math.max(0,Math.min(page,np-1));
 let line=rows.length===1?'1 risultato':fmt(rows.length)+' risultati';
 const cards=rows.slice(page*size,(page+1)*size).map(w=>`<article class="result"><button class="head" data-open="${w.id}"><strong>${esc(w.t)}</strong><small>${esc(excerpt(w,route==='cerca'?n:''))}</small></button>${playBtn(w.a)}${saveBtn(w.id)}</article>`).join('');
 const empty=route==='salvate'&&!saved.size?'<h2>Qui ritroverai le tue parole.</h2><p>Usa il segnalibro accanto a una voce per salvarla in questo browser.</p>':'<h2>Nessuna voce trovata</h2><p>'+(onlyAudio?'Prova a disattivare il filtro audio.':'Prova una sola parola, anche senza accenti.')+'</p>';
 content.innerHTML=`<div class="topline"><h1>${title}</h1><div class="tools"><label><input id="audioOnly" type="checkbox" ${onlyAudio?'checked':''}>Solo con audio</label><button class="plain" id="random">${ico('shuffle')} A caso</button></div>${letterWindow()}</div>
 <div role="status" class="small">${line}${route==='salvate'&&saved.size?' · Su questo browser':''}</div>
 <div class="results">${cards||'<div class="empty">'+empty+'<a class="more" href="#home">Torna al dizionario</a></div>'}</div>
 ${np>1?`<div class="navpages"><button data-page="-1" ${page===0?'disabled':''}>Precedente</button><span>${page+1} di ${np}</span><button data-page="1" ${page===np-1?'disabled':''}>Successiva</button></div>`:''}`;
}
function about(){
 content.innerHTML=`<article class="essay"><div class="label">Il progetto</div><h1>A bell bell</h1>
 <p>«A bèlle bèlle» vuol dire «piano piano». Ci piace pensare che quest’espressione rifletta un’intera concezione del mondo: le cose fatte con calma sono belle già per questo, al contrario di quelle fatte <button class="inText" data-open="P4464">a fùsce e scàppe</button>.</p>
 <div class="actions">${playBtn('P0060')}<button class="more" data-open="P0060">A bèlle bèlle</button></div>
 <p>Alcuni autori hanno sostenuto che la lingua determina il modo di pensare di chi la parla. Questa ipotesi audace convince oggi pochi studiosi. Noi sentiamo l’evidenza di un’ipotesi molto più umile: le parole e i modi di dire di una comunità raccontano come vive e che cosa le sta a cuore, cioè la sua cultura.</p>
 <p>Crediamo anche che questa cultura possa arricchire la vita di ognuno di noi. Per questo abbiamo deciso di comporre un dizionario del nostro dialetto, il castellanetano.</p>
 <p>Buona lettura, <i>a bell bell!</i></p>
 <h2>Come consultarlo</h2>
 <p class="small">Cerca una parola anche senza accenti, il significato in italiano o un’espressione. La ricerca comprende le definizioni e gli esempi. Le voci con la stessa grafia sono raccolte insieme. Il segnalibro conserva le tue scelte in questo browser.</p>
 <h2>Le registrazioni</h2><p class="small">Questa edizione di prova comprende ${fmt(items.length)} schede e ${fmt(totAudio)} registrazioni. Abbinamenti confermati: ${fmt(verified)}. Da verificare: ${fmt(totAudio-verified)}. Le grafie e le definizioni del testo di partenza sono in corso di revisione.</p></article>`
}
const showQuiz=makeQuiz({rec,content,esc,playBtn,stop});
function section(){
 if(route==='quiz')return showQuiz();
 if(route==='home')home();
 else if(route==='progetto')about();
 else if(route==='modi')content.innerHTML='<div class="topline"><h1>Modi di dire</h1><button class="plain" id="randomPhrase">'+ico('shuffle')+' Un modo di dire a caso</button></div><p class="small" style="margin-bottom:24px">Espressioni e proverbi dal dizionario. Quando disponibile, l’audio riproduce la parola indicata.</p>'+phrases.map(([id,a,b],i)=>`<article class="phrase" id="frase${i}"><div><h2>«${a}»</h2><p>${b}</p><button class="more" data-open="${id}">${esc(rec.get(id).t)}</button></div>${playBtn(byId.get(id).a)}${saveBtn(id)}</article>`).join('');
 else renderList()
}
function openWord(id){
 const w=byId.get(id);if(!w)return;
 if(!modal.open)dialogOpener=document.activeElement;
 else if(location.hash.startsWith('#voce/'))history.replaceState(null,'','#voce/'+id);
 stop();toast.textContent='';
 const related=w.id==='P0060'?'P0687':w.id==='P0687'?'P0060':null;
 const data=dayData.find(x=>x[0]===w.id);
 const inside=w.senses.map((s,i)=>{
 let t=esc(s.d);
 if(data&&w.id==='P1982'&&!textChanged(s.id))t='sost. m. (lat. <i>glomus, eris</i>) Gomitolo.<blockquote><p>«Tègne nu gnuèmmere ’ngànne.»</p><span>Ho un nodo alla gola.</span></blockquote><i>Ci te l’à dìtte a tè ca né tègne dòte? Tègne nu gnuèmmere d’àzza strefelète.</i> Chi l’ha detto a te che non ho dote? Ho un gomitolo di cotone sfilato, già usato.<br>Plurale <i>i gnòmmere</i>, i gomitoli.';
 return `<section class="sense">${w.senses.length>1?`<div class="label">Accezione ${i+1}${playBtn(s.a?s.id:null)}</div>`:''}<div class="meaning">${t}</div>
 ${editor?'<a class="editword" href="gestione.html#voci/'+s.id+'">Modifica scheda</a>':''}
 ${s.a===1?'<p class="small">Abbinamento audio da verificare.</p>':''}</section>`
 }).join('');
 const prev=all[(w.index+all.length-1)%all.length],next=all[(w.index+1)%all.length];
 document.body.append(toast);
 modal.innerHTML=`<div class="inside"><div class="row"><div class="label">Dizionario</div><div class="actions">${saveBtn(w.id)}<button id="copy" class="save" aria-label="Copia link alla voce" title="Copia link alla voce" data-id="${w.id}">${ico('copy')}</button><button id="shut" class="round" aria-label="Chiudi">${ico('close')}</button></div></div>
 <div class="modalTitle"><div class="playPair"><h2 id="entryTitle">${esc(w.t)}</h2>${w.senses.length===1?playBtn(w.a):''}</div></div>${inside}
 ${related?'<div class="actions" style="margin-top:20px">Vedi anche <button class="more" data-open="'+related+'">'+esc(rec.get(related).t)+'</button>'+playBtn(byId.get(related).a)+'</div>':''}
 ${published.filter(r=>byId.get(r.word)===w).map(r=>`<section class="sense"><h3>${esc(r.title)}</h3><div class="meaning">${esc(r.body)}</div></section>`).join('')}
 <div class="nextword"><button data-open="${prev.id}" aria-keyshortcuts="ArrowLeft"><small><kbd aria-hidden="true">←</kbd>Precedente</small>${esc(prev.t)}</button><button data-open="${next.id}" aria-keyshortcuts="ArrowRight"><small>Successiva<kbd aria-hidden="true">→</kbd></small>${esc(next.t)}</button></div></div>`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;const suona=modal.querySelector('.modalTitle [data-play],.sense [data-play]'),titolo=$('#entryTitle');titolo.tabIndex=-1;(suona||titolo).focus({preventScroll:true})
}
modal.addEventListener('close',()=>{stop();document.body.append(toast);toast.textContent='';if(dialogOpener?.isConnected)dialogOpener.focus({preventScroll:true});if(location.hash.startsWith('#voce/'))history.replaceState(null,'','#home')});
modal.onclick=e=>{if(e.target===modal&&e.clientX!==0)modal.close()};
function menu(show){$('#nav').classList.toggle('open',show);$('#menu').setAttribute('aria-expanded',show);$('#menu').setAttribute('aria-label',show?'Chiudi menu':'Apri menu');$('#menu').innerHTML=ico(show?'close':'menu')}
function draw(typing=false){
 const parts=location.hash.slice(1).split('/');let value='';
 try{value=decodeURIComponent(parts.slice(1).join('/'))}catch{}
 const deep=parts[0]==='voce'&&byId.has(value);
 route=['cerca','indice','modi','quiz','salvate','progetto'].includes(parts[0])?parts[0]:'home';
 arg=route==='indice'&&/^[A-Z]$/.test(value)?value:route==='cerca'?value:'';
 if(!typing){if(modal.open)modal.close();onlyAudio=false;input.value=route==='cerca'?arg:'';menu(false);window.scrollTo(0,0)}
 page=0;stop();
 $('#clear').hidden=!input.value;$('kbd').hidden=!!input.value;
 document.body.classList.toggle('playing',route==='quiz');
 document.title=route==='quiz'?'Ce vòle dì? · Quiz · A bell bell':'A bell bell · Dizionario castellanetano';
 document.body.classList.toggle('compact',route!=='home');
 $('[data-area="home"]').href='#home';
 $$('[data-area]').forEach(a=>{const current=(route==='indice'||route==='cerca')?'home':route;if(a.dataset.area===current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $$('.letters a').forEach(l=>l.classList.toggle('chosen',route==='indice'&&l.dataset.letter===arg));
 section();if(deep)openWord(value);
}
function search(live){
 const val=input.value.trim(),target=val?'#cerca/'+encodeURIComponent(val):'#home';
 if(location.hash!==target)history[live&&route==='cerca'?'replaceState':'pushState'](null,'',target);
 if(!val)onlyAudio=false;
 draw(true);window.scrollTo(0,0)
}
$('#letters').innerHTML='<a href="#indice" class="index" data-letter="" aria-label="Indice completo">'+ico('book')+'Indice A–Z</a>'+[...new Set(all.map(w=>w.letter))].map(l=>'<a href="#indice/'+l+'" data-letter="'+l+'">'+l+'</a>').join('');
input.oninput=()=>search(true);
$('#form').onsubmit=e=>{e.preventDefault();if(!input.value.trim()){input.focus();return}search(false);input.blur()};
$('#clear').onclick=()=>{input.value='';search(false);input.focus({preventScroll:true})};
window.onhashchange=()=>draw();
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a');
 if(!e.target.closest('nav,#menu')&&$('#nav').classList.contains('open'))menu(false);
 if(!b)return;
 if(b.matches('a')&&b.hash===location.hash){menu(false);window.scrollTo(0,0)}
 if(b.dataset.open)openWord(b.dataset.open);
 else if(b.dataset.save)toggleSave(b.dataset.save);
 else if(b.dataset.play)play(b.dataset.play);
 else if(b.dataset.page){stop();page+=Number(b.dataset.page);renderList();window.scrollTo(0,0)}
 else switch(b.id){
 case 'menu':menu(!$('#nav').classList.contains('open'));break;
 case 'shut':modal.close();break;
 case 'copy':{const url=location.href.split('#')[0]+'#voce/'+b.dataset.id;try{await navigator.clipboard.writeText(url);say('Link copiato')}catch{prompt('Copia il link alla voce',url)}break}
 case 'shuffle':stop();shuffleIndex+=3;$('#minis').innerHTML=miniList();break;
 case 'random':{const list=all.filter(w=>(!onlyAudio||w.a)&&(route!=='salvate'||saved.has(w.id))&&(route!=='indice'||!arg||w.letter===arg)&&(route!=='cerca'||rank(w,norm(arg),arg)<99));if(list.length)openWord(list[Math.floor(Math.random()*list.length)].id);else say('Nessuna parola disponibile');break}
 case 'randomPhrase':$('#frase'+Math.floor(Math.random()*phrases.length)).scrollIntoView({block:'center'});break
 }
});
document.addEventListener('change',e=>{if(e.target.id==='audioOnly'){onlyAudio=e.target.checked;page=0;stop();renderList();$('#audioOnly').focus({preventScroll:true})}});
// Barra spaziatrice: ascolta la parola della scheda aperta (sui pulsanti fa quello che fa il pulsante).
modal.addEventListener('keydown',e=>{
 if(e.key!==' '||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('button,a,input,textarea,select'))return;
 const suona=modal.querySelector('.modalTitle [data-play],.sense [data-play]');
 if(suona){e.preventDefault();suona.click()}
});
modal.addEventListener('keydown',e=>{
 if(!modal.open||e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
 if(e.target.isContentEditable||e.target.closest('input,textarea,select,audio,video,[role="slider"],[role="textbox"]'))return;
 const control=modal.querySelector('.nextword [aria-keyshortcuts="'+e.key+'"]');
 if(!control)return;
 e.preventDefault();
 openWord(control.dataset.open);
});
// Le fasce in alto si stringono appena si scende (vedi body.giu in stile.css).
let liscia=0;
const stringi=()=>{const b=document.body.classList,giu=window.scrollY>=64&&b.contains('compact');if(giu===b.contains('giu'))return;
 // Il movimento serve solo qui: cambiando pagina le fasce prendono subito la loro misura.
 b.add('liscia');clearTimeout(liscia);liscia=setTimeout(()=>b.remove('liscia'),260);b.toggle('giu',giu)};
addEventListener('scroll',stringi,{passive:true});stringi();
document.onkeydown=e=>{if(modal.open)return;if(route!=='quiz'&&e.key==='/'&&e.target!==input&&!e.metaKey&&!e.ctrlKey){e.preventDefault();input.focus();input.select()}if(e.key==='Escape'){menu(false);if(e.target===input){input.value='';search(false);input.blur()}}};
draw();

}
startDictionary();
