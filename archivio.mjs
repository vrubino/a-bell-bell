// The immutable dictionary lives in client/. Only editorial changes go to D1.
const original = __ORIGINAL__;
const editorHash = 'cc5d3534c9db74735f9295e874fa4ae4bff83dc2e4babcd3a744eee2f574b299';
const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
async function isEditor(request){
 const email=request.headers.get('oai-authenticated-user-email')?.trim().toLowerCase();
 if(!email||!request.headers.get('oai-authenticated-user-id'))return false;
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(email));
 return Array.from(new Uint8Array(digest),c=>c.toString(16).padStart(2,'0')).join('')===editorHash;
}
const fileKey=(id,file)=>'pronunce/'+id+'/'+file+'.mp3';
const bad=(msg,status=400)=>json({error:msg},status);
const get=async(db,id)=>db.prepare('SELECT dati,versione FROM redazione WHERE id=?').bind(id).first();
const text=(v,max)=>typeof v==='string'&&v.trim()&&v.length<=max;
const key=/^(P\d{4}[a-z]?|[NE][a-f0-9-]{36}|S[0-5])$/;
async function save(req,env){
 if(!req.headers.get('content-type')?.startsWith('multipart/form-data')||Number(req.headers.get('content-length'))>11000000)return bad('Invia un MP3 di massimo 10 MB.');
 const form=await req.formData();
 let x;
 try{x=JSON.parse(form.get('record'))}catch{}
 if(!x||!key.test(x.id)||!text(x.title,110)||!text(x.body,12000)||!Number.isInteger(x.rev))return bad('Controlla il titolo e il testo.');
 const id=x.id, story=/^[ES]/.test(id),prev=await get(env.DB,id),before=prev?JSON.parse(prev.dati):null;
 if(id.startsWith('P')&&!Object.hasOwn(original,id))return bad('Voce sconosciuta.');
 const conflict=()=>bad('Scheda già aggiornata. Copia le modifiche e ricarica la pagina prima di riprovare.',409);
 if(x.rev!==(prev?.versione||0))return conflict();
 const record={id,title:x.title.trim(),body:x.body.trim(),rev:x.rev+1,story,updated:Date.now()};
 const file=form.get('audio');
 if(story){
   if(!key.test(x.word)||/^[ES]/.test(x.word)||!(Object.hasOwn(original,x.word)||await get(env.DB,x.word)))return bad('Scegli una voce esistente.');
   record.word=x.word;record.published=x.published===true;
 }else{
   if(!/\p{L}/u.test(record.title))return bad('Scrivi la parola in castellanetano.');
   if(typeof x.note!=='string'||x.note.length>1500)return bad('Nota troppo lunga.');
   record.note=x.note.trim();record.review=x.review===true;
   record.file=x.restore?null:(before?.file||null);
   if(file){
     if(!file.size||file.size>10485760)return bad('Scegli un file MP3 fino a 10 MB.');
     const bytes=new Uint8Array(await file.arrayBuffer());
     if(!((bytes[0]===73&&bytes[1]===68&&bytes[2]===51)||(bytes[0]===255&&(bytes[1]&224)===224)))return bad('La registrazione deve essere in formato MP3.');
     record.file=crypto.randomUUID();
     await env.BUCKET.put(fileKey(id,record.file),bytes,{httpMetadata:{contentType:'audio/mpeg'}});
   }
   record.audio=(record.file||original[id])?(x.verified===true?2:1):0;
 }
 const data=JSON.stringify(record);
 const result=prev?await env.DB.prepare('UPDATE redazione SET dati=?,versione=? WHERE id=? AND versione=?').bind(data,record.rev,id,x.rev).run()
 :await env.DB.prepare('INSERT OR IGNORE INTO redazione (id,dati,versione) VALUES (?,?,1)').bind(id,data).run();
 if(!result.meta.changes)return conflict();
 return json(record);
}
export default {async fetch(req,env){
 try{
 const u=new URL(req.url),p=u.pathname;
 if(!p.startsWith('/api/')){
  if(p==='/'||p==='/index.html')return new Response(__HOME__,{headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'no-cache'}});
  if(p==='/gestione'||p==='/gestione.html')return new Response(__ADMIN__,{headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'no-cache'}});
  return env.ASSETS?env.ASSETS.fetch(req):new Response('Non trovato',{status:404});
 }
 const editor=await isEditor(req);
 if(p==='/api/archivio'&&req.method==='GET'){
  const {results}=await env.DB.prepare('SELECT dati FROM redazione ORDER BY rowid').all();
  const records=results.map(r=>JSON.parse(r.dati)).filter(r=>editor||!r.story||r.published);
  if(!editor)for(const r of records)delete r.note;
  return json({editor,records});
 }
 if(p==='/api/salva'&&req.method==='POST'){
  if(!editor||req.headers.get('X-Redazione')!=='1'||(req.headers.has('sec-fetch-site')&&req.headers.get('sec-fetch-site')!=='same-origin'))return bad('Accesso riservato al proprietario.',403);
  return await save(req,env);
 }
 if(p.startsWith('/api/audio/')&&req.method==='GET'){
  const id=p.split('/').pop();if(!key.test(id))return bad('Voce inesistente.',404);
  const row=await get(env.DB,id),file=row&&JSON.parse(row.dati).file;
  if(!file)return bad('File assente.',404);
  const obj=await env.BUCKET.get(fileKey(id,file),{range:req.headers});
  if(!obj)return bad('File assente.',404);
  const h=new Headers({'Content-Type':'audio/mpeg','Cache-Control':'private,no-cache','Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff'});
  const range=obj.range;
  if(range&&typeof range.offset==='number'&&typeof range.length==='number'){
   h.set('Content-Range','bytes '+range.offset+'-'+(range.offset+range.length-1)+'/'+obj.size);
   h.set('Content-Length',String(range.length));
   return new Response(obj.body,{status:206,headers:h});
  }
  h.set('Content-Length',String(obj.size));return new Response(obj.body,{headers:h});
 }
 return bad('Pagina non trovata.',404);
 }catch(e){console.error(e.message);return bad('Archivio non disponibile. Riprova tra poco.',500)}
}};
