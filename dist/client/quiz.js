// Each question is tied to one sense. Never guess alternatives from unrelated definitions.
function makeQuiz({rec, content, esc, playBtn, stop}){
 const source = `1496|Davanti|Dietro|Di lato|In mezzo|Da ’nnànze dìsce na còse e da rète ne fèsce n’aldùne.|Apertamente dice una cosa e in segreto ne fa un’altra.
1509|Una tisana|Un liquore|Uno sciroppo|Un brodo|Decòtte de màlve.|Decotto di malva.
1511|Far raffreddare|Far bollire|Far addensare|Far sciogliere|Mange, ca a menèstre s’è defreddète.|Sbrigati a mangiare, che la minestra si è raffreddata.
1512|Rinfrescare|Riscaldare|Asciugare|Inumidire|Defrìscke i muèrte, fàmme stu piacère.|A suffragio dei morti, fammi questo favore.
1517|Digerire|Masticare|Ingoiare|Assaggiare|A cùdde nò u deggerìsceche pròprj.|Quello non lo sopporto affatto.
1519|Piovere a dirotto|Tirare un forte vento|Nevicare fitto|Tuonare in lontananza|Dòppe ca s’ànne secchète tùtte còse, mò stè deluvièsce.|Dopo che si è seccato tutto, ora sta diluviando.
1521|Il dente|Il mento|Il labbro|Il palato|Jè prìme u dènde du parènde.|Si bada prima a sé stessi e poi ai parenti.
1789|Il fiele|Il sangue|La saliva|Il sudore|Ci bbève fèle, ne po’ sckutè mèle.|Chi ingoia bocconi amari non può mostrarsi sorridente.
1790a|Filare|Ricamare|Tessere|Rammendare|Ci fìleche nè tèsseche.|Se filo, non posso tessere.
1816|Sciocco|Testardo|Scontroso|Pauroso|Nò me pìgghj che fèsse.|Non mi prendi in giro, non sono uno sciocco.
1837|Un fischio|Uno schiocco|Un tonfo|Un fruscio|Me sènde nu fìscke de rècchj.|Mi sento fischiare le orecchie.
1883|Ingannare|Rimproverare|Minacciare|Perdonare|Ci me frìche na vòlde, nò me frìche chiù!|Se m’inganni una volta, non riuscirai più a farlo!
1900|Un piccolo animale|Un giovane albero|Un piccolo sasso|Un nido vuoto|Jè nu frùsckele.|È un furbacchione.
2001|Una grande quantità|Una porzione sola|Una quantità minima|Una mezza porzione|A cuscenète nu gradèle de pàste.|Ha cucinato una grande quantità di pasta.
2012|Grandinare|Gelare|Piovigginare|Nevicare|A granenète.|Ha grandinato.
2193|Una striscia di stoffa|Un rotolo di spago|Un gomitolo di lana|Una matassa di seta|Ci t’acciàffe, t’àgghia ffè lènze lenze.|Se t’afferro, ti ridurrò a brandelli.
2400|Un bastone|Un rastrello|Un badile|Un forcone|A màzza battùne.|Di corsa, a mazza battuta.
2415|Vicino a|Lontano da|Al di sopra di|Alle spalle di|’Mbàcce a chèse.|Vicino a casa.
2477|Indurire|Sbriciolare|Ammorbidire|Appiattire|Quànne l’à vìste jè ’mbetrìte.|Quando l’ha visto si è bloccato.
2479|Un impiastro|Un decotto|Una pillola|Un infuso|Sì nu ’mbiàstre.|Sei scocciante, fastidioso.
2539|La moglie|La sorella|La nuora|La suocera|A megghière jè mjìnze pène.|Con la moglie il pane va diviso.
2554|Il miele|Il mosto|Il malto|Il latte|Se pìgghjne chiù moskele che nu cucchière de mèle ca che na vòtte de fèle.|Si catturano più mosche con un cucchiaio di miele che con una botte di fiele.
2570|Lanciare|Raccogliere|Trascinare|Sollevare|Cùdde mène u pjìscke e ascònne a mène.|Quello lancia la pietra e nasconde la mano.
2594|Il rovescio|Il margine|Il centro|Il fondo|Jè na chèpe all’ammèrse.|È una testa calda.
2667|Un tafano|Un calabrone|Una libellula|Una cicala|Cùdde non se fèsce passè a mòschele da ’nnànze o nèse.|Quello non tollera che la mosca passi davanti al suo naso.
2681|Arrendersi|Ribellarsi|Ostinarsi|Vendicarsi|L’ànne abbuccuète e se jè muccuète.|Gli hanno concesso qualcosa e ha ceduto.
2722|Il mondo|Il paese|Il quartiere|Il vicinato|Se n’è sciùte all’àlde mùnne.|È morto.
2740|Lamentarsi|Rallegrarsi|Meravigliarsi|Vergognarsi|Nonge rùsce e nònge mùsce.|Non brontola e non si lamenta.
2749|Sporcare|Sciacquare|Strofinare|Strizzare|Non te scì muscetànne.|Non sporcarti.
2823|Il fidanzato|Il nonno|Il cognato|Il padrino|A màmme du nànne mìj.|La madre del mio fidanzato.
2826|Nascere|Crescere|Sposarsi|Invecchiare|Quànne nascjìve jì, la sventurate, pùre l’acque du mère jère chiatrète.|Quando nacqui, me sventurata, anche l’acqua del mare s’era ghiacciata.
2827|La narice|La guancia|La tempia|La fronte|Tène na bbòna nàske.|Ha un buon fiuto.
2832|Nuotare|Remare|Pescare|Galleggiare|Natèsce sott’àcque.|Agisce di nascosto.
2833|Natale|Pasqua|Carnevale|Capodanno|Natèle sìcche, massère rìcche.|Dicembre secco, massaio ricco.
2849|Un’anatra|Una rondine|Una quaglia|Un’oca|Jè na natrèdde.|È una donna bassina e grassoccia.
2894|Intestardirsi|Scoraggiarsi|Rassegnarsi|Distrarsi|S’è ’ncuccète.|Si è fissato, si è intestardito.
2901|Un taglio|Una piega|Un nodo|Una cucitura|’Nge à dète na ’ndàcche.|Ha dato un taglio.
2922|L’interesse|La caparra|La rata|Lo sconto|Dè i sòlde a ’nderèsse.|Prestare i soldi a interesse.
2930|Aggrovigliare|Districare|Rammendare|Avvolgere in ordine|Ci à ’ndramugghiète a matasse sa strucchjlàsse.|Chi ha aggrovigliato la matassa, la dipanasse.
3017|Folto|Rado|Spoglio|Secco|Cuss’àrve iè bèlle ’nfùlde.|Quest’albero è molto rigoglioso, folto.
3035|In gola|Sulla lingua|In bocca|Sul petto|’Ng’è ’ngappète ’ngànne.|Gli è andato di traverso.
3094|Verso|Dopo|Prima di|A partire da|’Nghète a sère.|Verso sera.
3096|Coprirsi di gingilli|Mettersi il cappello|Indossare un mantello|Legarsi i capelli|S’à ’ngengeleddète e iè assùte a passiè.|Si è ingioiellata ed è andata a passeggio.
3168|Avanti|Indietro|Accanto|Dentro|Stève ’nnànda nnànde e àgghj vìste tùtte còse.|Ero molto avanti e ho visto tutto.
3182|I nonni|Gli zii|I suoceri|I cugini|Vè da nonònne.|Vai dalla nonna.
3190|In abito elegante|In abito da lavoro|In abito da lutto|In abito da casa|S’è vestùte ’ntechètte.|Si è vestito con eleganza, secondo l’etichetta.
3243|In tasca|Nella manica|Sotto il cappello|Nella scarpa|U tègne ’nzàcche.|Ce l’ho in tasca.
3256|Racimolare|Distribuire|Sperperare|Prestare|S’à ’nzemelète ciò ca ’nge abbesògne e nè cèrche nùdde a nesciùne.|Ha accumulato ciò che gli serve e non chiede niente a nessuno.
3274|Fino a|A partire da|Dopo|Prima di|’Nzìgne a crè.|Fino a domani.
3303|L’unghia|Il pollice|Il dito|Il tallone|Tène l’ògna ’ncarnète e nònge po’ camenè.|Ha l’unghia incarnita e non può camminare.
3408|L’abbondanza|La carestia|Il risparmio|La miseria|Jè speccète a palantère.|È finito il periodo delle vacche grasse.
3421|Il colombo|Il passero|Il corvo|Il gabbiano|Palummjìdde.|Colombino.
3480|Un muro a secco|Un sentiero di campagna|Un fossato|Un cancello di legno|I parìte né tènene rècchj e sèntene.|I muri, anche se non hanno orecchie, sentono.
3545|Prendere|Lasciare|Perdere|Cedere|Pegghiè ’mbèsele.|Prendere di soppeso.
3585|Un pensiero|Un sogno|Un segreto|Un desiderio|A cangète penzjìre.|Ha cambiato idea.
3607|Peggio|Meglio|Altrettanto|Abbastanza|Pèsce che te.|Peggio per te.
3705|Un pelo|Un poro|Un neo|Un livido|U pìle jìndr’a l’uève.|Il pelo nell’uovo.
3800|Le percosse|Gli insulti|Le minacce|I rimproveri|Addò te vuèlde so pràscene.|Ovunque ti giri, prendi botte.
1507|Dio|Un angelo|Un santo|Un profeta|Sij azzètte a Ddìj!|Sia gradito a Dio!
2925|Irrigidirsi|Accovacciarsi|Stiracchiarsi|Inchinarsi|Iè ’ndesète.|Si è irrigidito.`.split('\n').map(line=>{
  const [number,answer,b,c,d,example,translation]=line.trim().split('|');
  const id='P'+number, row=rec.get(id);
  if(!row||row.a!==2||changes.get(id)?.review||textChanged(id)||(changes.has(id)&&changes.get(id).title!==initial.get(id)?.[1]))return null;
  return {id,title:row.t,answer,options:[answer,b,c,d],example,translation};
 }).filter(Boolean).filter((q,i,all)=>all.findIndex(v=>v.title===q.title)===i);
 const storage='abb.quiz.1',size=10,letters='ABCD';
 const shuffle=a=>{
   const copy=a.slice();
   for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
   }
   return copy;
 };
 let deck=[],at=0;
 function persist(){
  try{sessionStorage.setItem(storage,JSON.stringify({at,round:deck.map(q=>[q.id,q.order,q.pick])}))}catch{}
 }
 function restore(){
  try{
   const state=JSON.parse(sessionStorage.getItem(storage));
   if(!state||!Number.isInteger(state.at)||state.at<0||state.at>size||state.round.length!==size)return;
   const loaded=state.round.map(([id,order,pick],i)=>{
    const q=source.find(s=>s.id===id);
    if(!q||!Array.isArray(order)||order.slice().sort().join(',')!=='0,1,2,3'||!Number.isInteger(pick)||pick< -1||pick>3||i<state.at&&pick===-1||i>state.at&&pick!==-1)throw Error();
    return {...q,order,pick};
   });
   if(new Set(loaded.map(q=>q.id)).size===size){deck=loaded;at=state.at}
  }catch{}
 }
 function start(){
  const last=new Set(deck.map(q=>q.id)), pool=shuffle(source);
  const fresh=pool.filter(q=>!last.has(q.id));
  deck=fresh.concat(pool.filter(q=>last.has(q.id))).slice(0,size).map(q=>({...q,order:shuffle([0,1,2,3]),pick:-1}));
  at=0;persist();
 }
 const gloss={
 P1512:'Rinfrescare, suffragare.', P1517:'Digerire, anche nel senso di sopportare qualcuno.', P1837:'Fischio o ronzio.', P1900:'Piccolo animale. In senso figurato, un furbacchione.', P1790a:'Filare. Può anche significare incrinare.', P2415:'Vicino a, in faccia, alla faccia di.', P2479:'Impiastro, anche nel senso di persona fastidiosa.', P2594:'Il rovescio, il contrario.', P2722:'Mondo, grande quantità o stato sociale.', P2849:'Anatra. In senso figurato, donna di piccola statura e grassoccia.', P3035:'In gola, al collo o di fronte.', P3182:'Nonno e nonna.', P3480:'Parete, muro a secco che divide i poderi.', P3545:'Prendere. Per una pianta, attecchire.', P3585:'Pensiero, idea, mente.', P2925:'Irrigidirsi. In senso figurato, morire.'
 };
 const right=q=>q.pick===0,score=()=>deck.filter(right).length;
 const check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
 const cross='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>';
 function result(){
   const points=score();
   return '<div class="q-finish"><p class="q-caption">Risultato finale</p><h2 tabindex="-1" id="qFocus">'+points+' <i>su</i> '+size+'</h2><p>'+(points===10?'Le hai indovinate tutte!':points===1?'Hai indovinato una parola.':points===0?'Ripassa le parole e prova ancora.':'Hai indovinato '+points+' parole.')+'</p><button class="q-next" data-quiz="again">Gioca ancora</button></div>'+
   '<div class="q-summary"><h3>Le parole della partita</h3>'+deck.map(q=>
   '<div class="q-line"><span class="q-symbol '+(right(q)?'good':'bad')+'" aria-label="'+(right(q)?'Corretta':'Errata')+'">'+(right(q)?check:cross)+'</span><div><button class="q-link" data-open="'+q.id+'">'+esc(q.title)+'</button><p>'+esc(q.answer)+'</p>'+(!right(q)?'<small>Hai scelto «'+esc(q.options[q.pick])+'»</small>':'')+'</div>'+playBtn(q.id)+'</div>').join('')+'</div>';
 }
 function question(q){
  const done=q.pick!==-1;
  const ticks=deck.map((v,i)=>'<span class="'+(v.pick!==-1?(right(v)?'hit':'miss'):i===at?'now':'')+'"></span>').join('');
  const choices=q.order.map((n,i)=>{
   const marked=done&&(n===0||n===q.pick);
   const className=marked?(n===0?'good':'bad'):'';
   return '<button class="q-option '+className+'" data-answer="'+n+'" '+(done?'disabled':'')+'><span class="q-letter">'+letters[i]+'</span><span>'+esc(q.options[n])+'</span>'+(marked?(n===0?check:cross):'')+'</button>';
  }).join('');
  const feedback=done?'<section class="q-feedback" tabindex="-1" id="qFeedback" aria-labelledby="qVerdict"><div class="q-verdict"><h3 id="qVerdict" class="'+(right(q)?'good':'bad')+'">'+(right(q)?'Esatto! '+esc(q.answer)+'.':'La risposta giusta è «'+esc(q.answer)+'».')+'</h3><button class="q-next" data-quiz="next">'+(at===size-1?'Vedi il risultato':'Prossima parola')+'</button></div>'+
   (gloss[q.id]?'<p class="q-gloss">'+esc(gloss[q.id])+'</p>':'')+'<blockquote lang="it">«'+esc(q.example)+'»</blockquote><p>'+esc(q.translation)+'</p>'+
   '<button class="q-read" data-open="'+q.id+'">Leggi la definizione completa</button></section>':'';
  return '<div class="q-stats"><span>Domanda '+(at+1)+' di '+size+'</span><div class="q-ticks" aria-hidden="true">'+ticks+'</div><span class="q-score"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" fill="#ffcf62" aria-hidden="true"><path d="m12 2 3 6.5 7 .9-5.2 4.9 1.4 7.3L12 18l-6.2 3.6 1.4-7.3L2 9.4l7-.9Z"/></svg>'+score()+(score()===1?' punto':' punti')+'</span></div>'+
    '<div class="q-prompt"><h2 tabindex="-1" id="qFocus">'+esc(q.title)+'</h2>'+playBtn(q.id)+'</div>'+
    '<div class="q-choices" role="group" aria-label="Scegli il significato">'+choices+'</div>'+feedback;
 }
 function render(move=false){
  if(source.length<size){content.innerHTML='<div class="q-mast"><h1>Ce vòle dì?</h1><p>Non ci sono abbastanza voci verificate per una partita.</p><a href="#home">Torna al dizionario</a></div>';return}
  if(!deck.length)restore();
  if(!deck.length)start();
  const finished=at===size;
  content.innerHTML='<div class="q-mast"><h1>Ce vòle <em>dì?</em></h1>'+(finished?'':'<p>Scegli il significato della parola.</p>')+'</div><article class="q-paper">'+(finished?result():question(deck[at]))+'</article>';
  if(!move)return;
  const fb=document.getElementById('qFeedback');
  (fb||document.getElementById('qFocus')).focus({preventScroll:true});
  if(!fb)window.scrollTo(0,0);
  else if(fb.getBoundingClientRect().bottom>innerHeight-16)fb.scrollIntoView({block:'end'});
 }
 content.addEventListener('click',e=>{
   const btn=e.target.closest('[data-quiz],[data-answer]');if(!btn)return;
   const q=deck[at],action=btn.dataset.quiz;
   if(action==='again'&&at===size){stop();start()}
   else if(action==='next'&&q&&q.pick!==-1){stop();at++}
   else if(btn.dataset.answer!==undefined&&q&&q.pick===-1){q.pick=Number(btn.dataset.answer)}
   else return;
   persist();render(true);
 });
 return render;
}

