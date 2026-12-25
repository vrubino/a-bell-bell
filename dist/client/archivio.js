const staticArchive=document.currentScript?.hasAttribute('data-static');
const changes=new Map(),initial=new Map(entries.map(row=>[row[0],row]));
function textChanged(id){return changes.has(id)&&changes.get(id).body!==initial.get(id)?.[2]}
function audioPath(id){const r=changes.get(id);return r?.file?'/api/audio/'+id+'?v='+r.rev:'audio/'+id+'.mp3'}
async function readArchive(essays=[]){
 let data={editor:false,records:[],unavailable:true};
 if(staticArchive)data.unavailable=false;
 else try{
  const res=await fetch('/api/archivio',{cache:'no-store',signal:AbortSignal.timeout(12000)});
  if(res.ok){const j=await res.json();if(Array.isArray(j.records))data=j}
 }catch{}
 const base=new Map(entries.map(([id,title,body,audio])=>[id,{id,title,body,audio,rev:0}]));
 const notes=new Map(essays.map(([word,title,body],i)=>['S'+i,{id:'S'+i,word,title,body,story:true,published:false,rev:0}]));
 changes.clear();
 for(const r of data.records){changes.set(r.id,r);(r.story?notes:base).set(r.id,r)}
 return {editor:data.editor,unavailable:data.unavailable,items:[...base.values()],editions:[...notes.values()].sort((a,b)=>(b.updated||0)-(a.updated||0))};
}