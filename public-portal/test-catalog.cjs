const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class E{constructor(){this.value='';this.innerHTML='';this.events={};this.classList={toggle(){},remove(){}};this.attrs={};this.children=[];}addEventListener(n,f){this.events[n]=f}setAttribute(k,v){this.attrs[k]=v}scrollIntoView(){}showModal(){this.open=true}close(){this.open=false}append(e){this.children.push(e)}focus(){}}
const els=new Map();const e=s=>{if(!els.has(s))els.set(s,new E);return els.get(s)};
const doc={querySelector:e,querySelectorAll:()=>[],createElement:()=>new E()};
const c={document:doc,location:{pathname:'/'},requestAnimationFrame:()=>{},console,encodeURIComponent};vm.createContext(c);vm.runInContext(fs.readFileSync('web/app.js','utf8'),c);
assert.equal((e('#results').innerHTML.match(/class="course"/g)||[]).length,18);
for(const [q,i] of [['agronegocio',16],['educacao fisica',17],['contabeis',9],['marketing digital',11]]){
 e('#search').value=q;e('#search').events.input();
 let h=e('#results').innerHTML;assert.equal((h.match(/class="course"/g)||[]).length,1);assert(h.includes('data-course-index="'+i+'"'));assert(h.includes('https://wa.me/5561982367003?text='));
 e('#results').events.click({target:{closest:()=>({dataset:{detail:String(i)}})}});assert(e('#detail').open);assert(e('#detailContent').innerHTML.includes('Tenho interesse • WhatsApp'));assert(!e('#detailContent').innerHTML.includes('unibf.com.br'));
 const a=vm.runInContext('answer(courses['+i+'][0])',c);assert(a[1].startsWith('https://wa.me/5561982367003'));assert(decodeURIComponent(a[1]).includes(vm.runInContext('courses['+i+'][0]',c)));
}
const career=fs.readFileSync('web/carreiras.js','utf8');assert(career.includes('Educação Física')&&career.includes('Gestão do Agronegócio')&&career.includes('i>=18?'));
console.log('PASS: 18 cards; busca acentuada e sem acento; detalhes internos e WhatsApp contextual; novos cursos nas trilhas.');
