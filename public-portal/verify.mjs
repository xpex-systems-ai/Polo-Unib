import f from 'node:fs';import crypto from 'node:crypto';import assert from 'node:assert/strict';
const manifest=JSON.parse(f.readFileSync('asset-manifest.json','utf8'));
for (const [name,sha] of Object.entries(manifest)) assert.equal(crypto.createHash('sha256').update(f.readFileSync(`web/${name}`)).digest('hex'),sha,name);
const html=f.readFileSync('web/index.html','utf8');assert(html.includes('Kelle AI no ChatGPT — Em breve'));assert(!html.includes('chatgpt.com/plugins/'));assert(!html.includes('Prévia privada para validação'));
console.log('PASS: integridade dos 23 arquivos públicos e status do plugin');
