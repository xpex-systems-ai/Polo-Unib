const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const raw=fs.readFileSync('web/app.js','utf8');const catalog=JSON.parse(raw.split('const {base,cats,courses,faq}=')[1].split(';\nconst wa=')[0]).courses;
const source=fs.readFileSync('web/vocacional.js','utf8'),ctx={document:{getElementById:()=>null},module:{exports:{}},encodeURIComponent};
vm.runInNewContext(source,ctx);
const {recommend,question,mapping,contactQuiz}=ctx.module.exports;
assert.equal(catalog.length,18);assert.equal(mapping.length,18);for(let i=0;i<18;i++)assert.equal(mapping[i].name,catalog[i][0]);
const cases={digital:'Análise e Desenvolvimento de Sistemas',agro:'Gestão do Agronegócio',esporte:'Educação Física',financas:'Ciências Contábeis',pessoas:'Gestão de Recursos Humanos',educacao:'Pedagogia',comunicacao:'Marketing Digital',operacoes:'Logística',publico:'Gestão Pública',gestao:'Administração'};
for(const [type,name] of Object.entries(cases)){const r=recommend(['primeira',type,type,type,type],catalog);assert.equal(r[0].c[0],name);assert(r.length<=3);assert(r.every(x=>['graduacao-ead','graduacao-semipresencial'].includes(x.c[2])));for(const x of r)assert(decodeURIComponent(contactQuiz(x.c)).includes(x.c[0]));}
assert.equal(recommend(['graduado','educacao','educacao','educacao','educacao'],catalog)[0].c[2],'segunda-graduacao');
assert.equal(recommend(['curto','educacao','educacao','educacao','educacao'],catalog)[0].c[0],'Literatura, Leitura e Aprendizagem');
assert.equal(recommend(['curto','digital','digital','digital','digital'],catalog).length,0);
assert.equal(recommend(['explorar','indeciso','indeciso','indeciso','indeciso'],catalog).length,0);
assert.equal(recommend(['primeira','invalido','digital','digital','digital'],catalog).length,0);
assert(!/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/.test(source));
assert(contactQuiz(catalog[16]).startsWith('https://wa.me/5561982367003?text='));
assert(decodeURIComponent(contactQuiz(catalog[16])).includes('orientador vocacional'));
assert(fs.readFileSync('web/index.html','utf8').includes('id="vocacional"'));
console.log('PASS: 18 cursos vinculados, 10 perfis, elegibilidade, indecisão, privacidade e WhatsApp contextual.');
