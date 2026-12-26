// Build the read-only public site in a new directory, without the Worker or editorial tools.
import { mkdirSync, copyFileSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const src = 'dist/client';
const out = process.argv[2] || '_site';
mkdirSync(out);
mkdirSync(join(out, 'audio'));
const read = name => readFileSync(join(src, name), 'utf8');
const copy = name => copyFileSync(join(src, name), join(out, name));
for (const name of [
  'ab.svg', 'marchio.svg', 'palazzo.webp', 'panni.webp', 'palla.webp', 'disegni.webp',
  'sans.woff2', 'serif.woff2', 'serifi.woff2', 'sans-OFL.txt', 'serif-OFL.txt',
  'stile.css', 'quiz.css', 'voci.js', 'archivio.js', 'quiz.js', 'app.js', 'finestre.js', 'vento.js'
]) copy(name);

const html = read('index.html').replace('src="archivio.js"', 'data-static src="archivio.js"')
  .replace(/<a id="manage"[^>]*>[^<]*<\/a>/, '');
assert(html.includes('data-static src="archivio.js"') && !html.includes('gestione.html'));
writeFileSync(join(out, 'index.html'), html);
const context = { document: { currentScript: { hasAttribute: key => key === 'data-static' } } };
const data = await runInNewContext(read('voci.js') + '\n' + read('archivio.js') +
  '\nreadArchive().then(r=>({...r, paths:r.items.filter(i=>i.audio).map(i=>audioPath(i.id))}))', context);
assert(!data.unavailable && !data.editor && data.items.length && data.paths.length);
assert.equal(new Set(data.paths).size, data.paths.length);
for (const path of data.paths) {
  assert(/^audio\/P[0-9]+[a-z]?\.mp3$/.test(path), path);
  assert(statSync(join(src, path)).size > 0, path);
  copy(path);
}
console.log(data.items.length, 'schede,', data.paths.length, 'pronunce');
