'use strict';
const essays=[
['P0060','A bèlle bèlle','Per dire «piano piano» si ripete la parola che ricorda il bello. A noi piace sentirci un invito a prendere tempo, a godere del gesto mentre lo si compie.'],
['P1982','Gnuèmmere','In italiano ci viene un nodo alla gola. A Castellaneta può salirci un gomitolo intero. Viene da chiedersi quale filo tirare per riuscire a parlare.'],
['P1512','Defresckè','Con lo stesso verbo si può dare refrigerio e offrire suffragio. In «Defrìscke i muèrte» il sollievo che si augura ai morti è quasi fisico.'],
['P2185','Lèmete','Il confine tra due campi dà un luogo preciso alla parola «limite». Lo si può raggiungere a piedi, riconoscere e attraversare.'],
['P2594','Mmèrse','Si può mettere qualcosa alla rovescia. Ma se a essere all’ammèrse è una testa, allora si sta parlando di una persona che si accende facilmente.'],
['P3035','’Ngànne','Come un boccone rimasto in gola, anche un progetto può andare di traverso. Il racconto di un contrattempo comincia da una sensazione familiare.']];
const $=s=>document.querySelector(s),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'‘’ʼ]/g,'').trim();
const num=n=>n.toLocaleString('it-IT',{useGrouping:'always'});
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+({
 plus:'<path d="M12 4v16M4 12h16"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',edit:'<path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',pause:'<path d="M9 5v14M15 5v14" stroke-width="3"/>'})[name]+'</svg>';
const modal=$('#edit'),find=$('#find'),player=new Audio();
let items=[],editions=[],story=false,filter=0,page=0,dirty=false,saving=false,blob,active,timeout;
const filters=()=>story?[['Tutti',()=>true],['Pubblicati',r=>r.published],['Bozze',r=>!r.published]]:[
 ['Tutte le schede',()=>true],['Da correggere',r=>r.review],['Audio da verificare',r=>r.audio===1],['Senza audio',r=>!r.audio],['Audio confermato',r=>r.audio===2],['Modificate',r=>r.rev>0]];
const pool=()=>story?editions:items;
const notify=msg=>{clearTimeout(timeout);$('#toast').textContent=msg;timeout=setTimeout(()=>$('#toast').textContent='',3500)};
function stop(){player.pause();if(active){active.innerHTML=icon('sound');active.classList.remove('on');active.setAttribute('aria-label','Ascolta '+active.dataset.label);active=null}}
player.onended=stop;
function sidebar(){
 $('#filters').innerHTML=filters().map(([name,fn],i)=>'<button data-filter="'+i+'" aria-pressed="'+(filter===i)+'">'+name+'<span>'+num(pool().filter(fn).length)+'</span></button>').join('');
}
function badge(r){
 const [txt,c]=story?(r.published?['Pubblicato','green']:['Bozza','gold']):r.review?['Da correggere','red']:r.audio===2?['Confermato','green']:r.audio===1?['Da verificare','gold']:['Senza audio',''];
 return '<span class="badge '+c+'">'+txt+'</span>'
}
function rows(){
 stop();const q=norm(find.value);
 const rank=r=>!q?0:r.n===q?0:r.n.startsWith(q)?1:r.n.includes(q)?2:r.search.includes(q)?3:4;
 const matches=pool().filter(filters()[filter][1]).filter(r=>rank(r)<4).sort((a,b)=>rank(a)-rank(b)||($('#sort').value==='time'?(b.updated||0)-(a.updated||0):0)||a.n.localeCompare(b.n,'it',{ignorePunctuation:true}));
 const pages=Math.ceil(matches.length/20);
 page=Math.max(0,Math.min(pages-1,page));
 $('#amount').textContent=num(matches.length)+(matches.length===1?' risultato':' risultati');
 $('#list').innerHTML=matches.slice(page*20,page*20+20).map(r=>'<div class="line"><button class="entry" data-edit="'+r.id+'"><strong>'+esc(r.title)+'</strong><small>'+esc(r.review&&r.note?r.note:r.body)+'</small></button>'+badge(r)+(r.audio?'<button class="hear" aria-label="Ascolta '+esc(r.title)+'" data-label="'+esc(r.title)+'" data-play="'+r.id+'">'+icon('sound')+'</button>':'')+'<button class="pencil" data-edit="'+r.id+'" aria-label="Modifica '+esc(r.title)+'">'+icon('edit')+'</button></div>').join('')||'<div class="empty">Nessun risultato. <button class="more" id="reset">Mostra tutto</button></div>';
 $('#pages').innerHTML=pages>1?'<button data-page="-1" '+(!page?'disabled':'')+'>Precedente</button><span>'+(page+1)+' di '+pages+'</span><button data-page="1" '+(page+1===pages?'disabled':'')+'>Successiva</button>':'';
}
function tab(){
 const [section,id]=location.hash.slice(1).split('/');
 story=section==='storie';page=0;filter=0;find.value='';
 $('#words').toggleAttribute('aria-current',!story);$('#essays').toggleAttribute('aria-current',story);
 $('#new').innerHTML=icon('plus')+(story?'Nuovo testo':'Nuova voce');
 $('#sort').value=story?'time':'az';
 find.placeholder=story?'Cerca negli approfondimenti…':'Cerca parola, definizione o nota…';
 sidebar();rows();
 const target=pool().find(r=>r.id===id);if(target){history.replaceState(null,'','#'+section);edit(target)}
}
function closeForm(){
 if(saving||dirty&&!confirm('Chiudere senza salvare le modifiche?'))return;
 dirty=false;modal.close()
}
modal.addEventListener('cancel',e=>{e.preventDefault();closeForm()});
modal.onclose=()=>{modal.querySelector('audio')?.pause();if(blob)URL.revokeObjectURL(blob);blob=null;modal.innerHTML=''};
addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
function prepare(r){return {...r,n:norm(r.title),search:norm([r.id,r.body,r.note].join(' '))}}
function edit(r){
 stop();dirty=false;
 const isStory=story,fresh=!r;
 r=r||{id:(story?'E':'N')+crypto.randomUUID(),title:'',body:'',rev:0};
 let word=items.find(a=>a.id===r.word);
 const heading=story?(fresh?'Nuovo approfondimento':'Modifica approfondimento'):(fresh?'Nuova voce':'Modifica voce');
 const audioSection='<div class="upload"><label for="audio">'+(r.audio?'Sostituisci la pronuncia':'Aggiungi una pronuncia')+' · MP3 fino a 10 MB</label><input id="audio" type="file" accept=".mp3,audio/mpeg"><audio id="listen" controls preload="metadata" '+(r.audio?'src="'+audioPath(r.id)+'"':'hidden')+'></audio><button type="button" class="more" id="undo" hidden>Annulla selezione</button>'+(r.file?'<label class="check"><input type="checkbox" id="restore">'+(initial.get(r.id)?.[3]?'Ripristina l’audio originale':'Rimuovi l’audio aggiunto')+'</label>':'')+'<label class="check" id="confirmation" '+(!r.audio?'hidden':'')+'><input type="checkbox" id="verified" '+(r.audio===2?'checked':'')+'>Ho verificato che la pronuncia corrisponde alla voce</label></div><label class="check"><input type="checkbox" id="review" '+(r.review?'checked':'')+'>Da correggere</label><label for="note">Nota privata</label><textarea rows="2" id="note" maxlength="1500" placeholder="Es. La registrazione inizia troppo tardi.">'+esc(r.note)+'</textarea>';
 modal.innerHTML='<form><div class="row"><h2 id="heading">'+heading+'</h2><button class="x" type="button" aria-label="Chiudi">'+icon('close')+'</button></div>'+
 '<label for="title">'+(story?'Titolo':'Parola o espressione')+'</label><input type="text" required maxlength="110" id="title" value="'+esc(r.title)+'"><p class="fine" id="same"></p>'+
 '<label for="body">'+(story?'Testo':'Definizione ed esempi')+'</label><textarea id="body" required maxlength="12000" rows="'+(story?9:5)+'">'+esc(r.body)+'</textarea>'+
 (story?'<label for="word">Voce collegata</label><p class="fine">Il testo pubblicato apparirà nella scheda della voce scelta.</p><input id="word" required autocomplete="off" placeholder="Cerca e scegli una voce…" value="'+esc(word?.title)+'"><div id="matches"></div><p class="fine" id="chosen"></p>':audioSection)+
 '<p id="message" role="alert"></p><div class="bottom"><button type="button" class="cancel">Annulla</button>'+(story?'<button class="secondary" value="draft">'+(r.published?'Ritira e salva in bozza':'Salva bozza')+'</button><button class="primary" value="public">'+(r.published?'Aggiorna':'Pubblica')+'</button>':'<button class="primary">Salva voce</button>')+'</div></form>';
 const form=$('#edit form'),message=$('#message');
 form.oninput=()=>{dirty=true;message.textContent=''};
 $('.x').onclick=$('.cancel').onclick=closeForm;
 if(isStory){
   const show=()=>$('#chosen').textContent=word?'Collegata a '+word.title+' · '+word.body.slice(0,90):'';
   show();
   $('#word').oninput=()=>{
    word=null;show();const q=norm($('#word').value);
    const results=q?items.filter(a=>a.n.includes(q)).sort((a,b)=>Number(b.n===q)-Number(a.n===q)||a.n.indexOf(q)-b.n.indexOf(q)).slice(0,12):[];
    $('#matches').innerHTML=results.map(a=>'<button type="button" data-word="'+a.id+'">'+esc(a.title)+' · '+esc(a.body.slice(0,60))+'</button>').join('')||(q?'Nessuna voce trovata.':'');
   };
   $('#matches').onclick=e=>{const b=e.target.closest('[data-word]');if(!b)return;word=items.find(a=>a.id===b.dataset.word);$('#word').value=word.title;$('#matches').innerHTML='';show();dirty=true}
 }else{
   const duplicate=()=>{const same=items.filter(a=>a.id!==r.id&&a.n===norm($('#title').value));$('#same').textContent=same.length?'Esiste già una scheda con questa grafia. Salva solo se è un’accezione distinta.':''};
   $('#title').oninput=duplicate;duplicate();
   const file=$('#audio'),listen=$('#listen'),restore=$('#restore');
   function preview(){
    if(blob)URL.revokeObjectURL(blob);blob=null;
    const f=file.files[0];message.textContent='';
    if(f&&f.size>10485760){file.value='';preview();message.textContent='Scegli un MP3 fino a 10 MB.';return}
    const orig=initial.get(r.id)?.[3]||0;
    const src=f?(blob=URL.createObjectURL(f)):restore?.checked?(orig?'audio/'+r.id+'.mp3':''):r.audio?audioPath(r.id):'';
    listen.pause();if(src)listen.src=src;else listen.removeAttribute('src');listen.load();
    listen.hidden=$('#confirmation').hidden=!src;$('#verified').checked=!f&&(restore?.checked?orig===2:r.audio===2);
    $('#undo').hidden=!f;dirty=true;
   }
   file.onchange=()=>{if(restore)restore.checked=false;preview()};
   $('#undo').onclick=()=>{file.value='';preview()};
   if(restore)restore.onchange=()=>{file.value='';preview()};
   listen.onerror=()=>{if(listen.hasAttribute('src'))message.textContent='Audio non leggibile. Controlla il file prima di salvare.'}
 }
 modal.showModal();modal.scrollTop=0;$('#title').focus({preventScroll:true});
 form.onsubmit=async e=>{
  e.preventDefault();if(saving)return;
  const x={id:r.id,rev:r.rev,title:$('#title').value.trim(),body:$('#body').value.trim()};
  const data=new FormData();
  if(!x.title||!x.body){message.textContent='Completa entrambi i campi.';return}
  if(isStory){
   if(!word){message.textContent='Seleziona la voce dall’elenco.';return}
   x.word=word.id;x.published=e.submitter?.value==='public';
   if(r.published&&!x.published&&!confirm('Ritirare questo testo dalla scheda della voce?'))return;
  }else{
   if(fresh&&items.some(a=>a.n===norm(x.title))&&!confirm('Questa parola esiste già. Aggiungere una nuova accezione?'))return;
   x.note=$('#note').value;x.review=$('#review').checked;x.verified=$('#verified').checked;x.restore=!!$('#restore')?.checked;
   const f=$('#audio').files[0];if(f)data.append('audio',f);
  }
  data.append('record',JSON.stringify(x));
  saving=true;form.inert=true;message.textContent='Salvataggio in corso…';
  try{
   const res=await fetch('/api/salva',{method:'POST',headers:{'X-Redazione':'1'},body:data,signal:AbortSignal.timeout(60000)});
   const result=await res.json();
   if(!res.ok)throw Error(result.error||'Salvataggio non riuscito.');
   const list=isStory?editions:items,i=list.findIndex(a=>a.id===r.id);
   changes.set(result.id,result);if(i<0)list.push(prepare(result));else list[i]=prepare(result);
   dirty=false;modal.close();
   if(fresh){find.value='';filter=0;page=0;$('#sort').value='time'}
   sidebar();rows();notify(isStory?(result.published?'Approfondimento pubblicato':'Bozza salvata'):'Voce salvata');
  }catch(err){
   message.textContent=err.name==='Error'?err.message:'Non ho potuto confermare il salvataggio. Verifica la connessione e riprova.';
   message.scrollIntoView({block:'nearest'});
  }finally{saving=false;form.inert=false}
 }
}
async function boot(){
 const d=await readArchive(essays);
 if(!d.editor){$('#loading').innerHTML=(d.unavailable?'Archivio non disponibile. <a href="gestione.html">Riprova</a>':'La gestione è riservata al proprietario del dizionario. <a href="./">Torna al dizionario</a>');return}
 items=d.items.map(prepare);editions=d.editions.map(prepare);
 $('#loading').hidden=true;$('#desk').hidden=$('#new').hidden=false;
 $('#new').onclick=()=>edit();
 find.oninput=$('#sort').onchange=()=>{page=0;rows()};
 $('#desk').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.edit)edit(pool().find(a=>a.id===b.dataset.edit));
  if(b.dataset.filter||b.id==='reset'){filter=Number(b.dataset.filter||0);if(b.id==='reset')find.value='';page=0;sidebar();rows()}
  if(b.dataset.page){page+=Number(b.dataset.page);rows();$('.listing').scrollIntoView()}
  if(b.dataset.play){
    const was=active===b;stop();if(was)return;
    active=b;b.classList.add('on');b.setAttribute('aria-label','Pausa');b.innerHTML=icon('pause');player.src=audioPath(b.dataset.play);
    player.play().catch(()=>{if(active===b){stop();notify('Impossibile riprodurre questo audio.')}})
  }
 };
 addEventListener('hashchange',()=>{if(modal.open){history.replaceState(null,'',story?'#storie':'#voci');closeForm();return}tab()});
 tab()
}
boot();
