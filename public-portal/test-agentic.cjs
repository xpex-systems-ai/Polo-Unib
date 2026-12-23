const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class Element{
 constructor(id){this.id=id;this.children=[];this.events={};this.attrs={};this.value='';this.textContent='';this.hidden=false;this.scrollHeight=0;}
 appendChild(x){this.children.push(x);return x;}
 replaceChildren(...xs){this.children=xs;}
 addEventListener(name,fn){this.events[name]=fn;}
 setAttribute(k,v){this.attrs[k]=v;}
 focus(){doc.activeElement=this;}
 dispatchEvent(e){this.events[e.type]?.(e);}
 scrollIntoView(){this.scrolled=true;}
 replaceWith(){}
 click(){this.events.click?.({preventDefault(){}});}
}
const els={};const e=id=>els[id]??(els[id]=new Element(id));const doc={getElementById:e,activeElement:e('agent-launch'),createElement:id=>new Element(id),querySelectorAll:()=>[],addEventListener(){},contains:()=>true};
e('agent-panel').hidden=true;
const source=fs.readFileSync('web/app.js','utf8'), catalog=JSON.parse(source.split('const {base,cats,courses,faq}=')[1].split(';\nconst wa=')[0]);
const context={document:doc,window:{},Event:class{constructor(type){this.type=type}},courses:catalog.courses,base:catalog.base,contact:s=>'https://wa.me/5561982367003?text='+encodeURIComponent(s),answer:()=>['Ainda não tenho uma resposta confirmada','#faq','FAQ']};
vm.runInNewContext(fs.readFileSync('web/agentic.js','utf8'),context);
const openCourse=i=>e('results').events.click({target:{closest:s=>s==='[data-agent-course]'?{dataset:{agentCourse:String(i)}}:null}});
const ask=q=>{e('agent-input').value=q;e('agent-form').events.submit({preventDefault(){}});return e('agent-log').children.at(-1)};
for(let i=0;i<catalog.courses.length;i++){
 openCourse(i);assert.equal(e('agent-panel').hidden,false);assert(e('agent-context').textContent.includes(catalog.courses[i][0]));
 assert(ask('O que vou estudar?').children[0].textContent.startsWith(catalog.courses[i][0]));
 assert(ask('Quanto custa?').children[0].textContent.includes('valores e condições'));
 assert(ask('Como a IA se aplica?').children[0].textContent.includes('trilha de IA'));assert.equal(e('career-course').value,String(i));
}
assert(ask('Onde fica o polo?').children[0].textContent.includes('Quadra 1'));
assert(ask('Como me inscrevo?').children[0].textContent.includes('requisitos oficiais'));
assert(ask('Falar com a professora Kelle').children[0].textContent.includes('98236-7003'));
assert(ask('12345678901').children[0].textContent.includes('Não envie informações pessoais'));
assert(ask('Qual a capital de Marte?').children[0].textContent.includes('Não tenho uma resposta confirmada'));
const fallback=ask('Qual a capital de Marte?');assert(fallback.children[0].textContent.includes('em preparação'));assert(fallback.children[1].href.includes('wa.me/'));assert.equal(fallback.children.length,2);
e('agent-close').click();assert.equal(e('agent-panel').hidden,true);
assert.equal(catalog.courses.length,18); for(let i=9;i<18;i++){assert(fs.statSync('web/cover-'+i+'.webp').size>3000);assert(fs.readFileSync('web/agentic.css','utf8').includes('cover-'+i+'.webp'));} assert(source.includes('Tenho interesse • WhatsApp'));
const html=fs.readFileSync('web/index.html','utf8');
assert(html.includes('id="agent-panel"')&&html.includes('id="kelly-chatgpt-link"'));
assert(!html.includes('Prévia privada para validação')&&html.includes('Portal de atendimento do Polo UniBF Cristalina-GO'));
assert(html.includes('Kelle AI no ChatGPT — Em breve')&&html.includes('disabled aria-disabled="true"')&&!html.includes('chatgpt.com/plugins'));
assert(source.includes('data-agent-course')&&source.includes('data-career-course')&&source.includes('cover-'));
console.log('PASS: 18 contextos, 54 respostas contextuais, localização, inscrição, atendimento, dados pessoais, fallback e fechamento.');
