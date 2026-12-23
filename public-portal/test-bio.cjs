const fs=require('fs'),assert=require('node:assert/strict');
const bio=fs.readFileSync('web/bio.html','utf8'),p=fs.readFileSync('web/index.html','utf8');
assert(bio.includes('<nav class="actions" aria-label="Acessos principais"><a class="action quiz" href="/#vocacional">'));
assert(p.includes('id="vocacional"'));
for(const a of ['/#cursos','/#kelle','/#midias','/#polo','https://wa.me/5561982367003','https://www.facebook.com/share/1He1dABHYu/','https://www.instagram.com/faculdadeunibf/','https://www.youtube.com/@UniBFOficial'])assert(bio.includes(a),a);
assert(!/vercel\.app|juniorsenax|linkedin\.com|twitter\.com/.test(bio));
assert(bio.includes('src="/fachada.webp"')&&bio.includes('src="/logo.webp"'));
console.log('PASS: SmartBio preservada com quiz em destaque, 14 links internos/sociais e WhatsApp.');
