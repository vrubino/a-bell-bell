const essays=[
['P0060','A bèlle bèlle','Per dire «piano piano» si ripete la parola che ricorda il bello. A noi piace sentirci un invito a prendere tempo, a godere del gesto mentre lo si compie.'],
['P1982','Gnuèmmere','In italiano ci viene un nodo alla gola. A Castellaneta può salirci un gomitolo intero. Viene da chiedersi quale filo tirare per riuscire a parlare.'],
['P1512','Defresckè','Con lo stesso verbo si può dare refrigerio e offrire suffragio. In «Defrìscke i muèrte» il sollievo che si augura ai morti è quasi fisico.'],
['P2185','Lèmete','Il confine tra due campi dà un luogo preciso alla parola «limite». Lo si può raggiungere a piedi, riconoscere e attraversare.'],
['P2594','Mmèrse','Si può mettere qualcosa alla rovescia. Ma se a essere all’ammèrse è una testa, allora si sta parlando di una persona che si accende facilmente.'],
['P3035','’Ngànne','Come un boccone rimasto in gola, anche un progetto può andare di traverso. Il racconto di un contrattempo comincia da una sensazione familiare.']];
const changes=new Map(),initial=new Map(entries.map(row=>[row[0],row]));
function textChanged(id){return changes.has(id)&&changes.get(id).body!==initial.get(id)?.[2]}
function audioPath(id){const r=changes.get(id);return r?.file?'/api/audio/'+id+'?v='+r.rev:'audio/'+id+'.mp3'}
async function readArchive(){
 let data={editor:false,records:[],unavailable:true};
 try{
  const res=await fetch('/api/archivio',{cache:'no-store',signal:AbortSignal.timeout(12000)});
  if(res.ok){const j=await res.json();if(Array.isArray(j.records))data=j}
 }catch{}
 const base=new Map(entries.map(([id,title,body,audio])=>[id,{id,title,body,audio,rev:0}]));
 const notes=new Map(essays.map(([word,title,body],i)=>['S'+i,{id:'S'+i,word,title,body,story:true,published:true,rev:0}]));
 changes.clear();
 for(const r of data.records){changes.set(r.id,r);(r.story?notes:base).set(r.id,r)}
 return {editor:data.editor,unavailable:data.unavailable,items:[...base.values()],editions:[...notes.values()].sort((a,b)=>(b.updated||0)-(a.updated||0))};
}