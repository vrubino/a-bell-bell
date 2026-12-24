import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const entries=vm.runInNewContext(read('dist/client/voci.js')+';entries');
const original=Object.fromEntries(entries.map(([id,,,audio])=>[id,audio]));
for(const [id,a] of Object.entries(original))if(a&&!fs.existsSync('dist/client/audio/'+id+'.mp3'))throw Error(id);
const code=read('archivio.mjs').replace('__ORIGINAL__',()=>JSON.stringify(original)).replace('__HOME__',()=>JSON.stringify(read('dist/client/index.html'))).replace('__ADMIN__',()=>JSON.stringify(read('dist/client/gestione.html')));
fs.writeFileSync('dist/server/index.js',code);
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');

