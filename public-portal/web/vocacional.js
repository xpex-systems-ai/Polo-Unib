(() => {
'use strict';
const root = document.getElementById('vocacional');
const TYPES={gestao:'Gestão e negócios',financas:'Finanças e contabilidade',digital:'Tecnologia e sistemas',educacao:'Educação e aprendizagem',pessoas:'Pessoas e liderança',comunicacao:'Comunicação e marketing',operacoes:'Operações e logística',publico:'Gestão pública',agro:'Agro e campo',esporte:'Esporte e qualidade de vida'};
const question=[
 {title:'Qual é o seu momento de estudo?',help:'Assim podemos mostrar opções de formação mais adequadas.',options:[['primeira','Quero iniciar minha primeira graduação'],['graduado','Já tenho graduação e quero me especializar ou estudar outra área'],['curto','Quero um curso livre ou de extensão'],['explorar','Ainda estou explorando as possibilidades']]},
 {title:'Qual tema mais desperta sua curiosidade?',help:'Escolha aquele que você gostaria de conhecer melhor.',options:[['digital','Programação, tecnologia e inteligência artificial'],['educacao','Ensino, leitura e aprendizagem'],['gestao','Negócios, organização e gestão'],['financas','Números, orçamento e planejamento financeiro'],['agro','Produção rural e agronegócio'],['esporte','Atividade física, esporte e bem-estar'],['pessoas','Pessoas, equipes e desenvolvimento humano'],['comunicacao','Redes sociais, marketing e criatividade'],['operacoes','Transportes, estoques e processos'],['publico','Serviços públicos e comunidade'],['indeciso','Ainda não sei']]},
 {title:'Qual atividade você gostaria de experimentar?',help:'Imagine uma atividade de aprendizado, sem obrigação de experiência prévia.',options:[['digital','Criar um aplicativo ou resolver um problema com código'],['educacao','Preparar uma aula ou ajudar alguém a aprender'],['gestao','Montar um plano de negócios'],['financas','Analisar contas e organizar um orçamento'],['agro','Planejar uma operação no campo'],['esporte','Organizar uma atividade esportiva'],['pessoas','Apoiar uma equipe e desenvolver talentos'],['comunicacao','Criar uma campanha de divulgação'],['operacoes','Organizar uma entrega e melhorar uma operação'],['publico','Planejar uma iniciativa para melhorar serviços públicos'],['indeciso','Quero conhecer várias atividades']]},
 {title:'Em qual ambiente você se imagina estudando ou trabalhando?',help:'Não existe resposta certa ou errada.',options:[['digital','Laboratório de tecnologia ou escritório digital'],['educacao','Escola, biblioteca ou espaço educativo'],['gestao','Empresa ou negócio próprio'],['financas','Área de finanças ou contabilidade'],['agro','Fazenda, cooperativa ou agroindústria'],['esporte','Academia, pista ou espaço esportivo'],['pessoas','Ambiente de formação e trabalho em equipe'],['comunicacao','Estúdio criativo ou agência'],['operacoes','Centro de distribuição ou logística'],['publico','Instituição pública ou projeto comunitário'],['indeciso','Ainda não consigo escolher']]},
 {title:'O que você quer desenvolver durante a formação?',help:'Esta escolha ajuda a refinar as sugestões.',options:[['digital','Raciocínio lógico e soluções digitais'],['educacao','Didática, compreensão e aprendizagem'],['gestao','Estratégia e tomada de decisão'],['financas','Análise de dados financeiros'],['agro','Planejamento e tecnologia rural'],['esporte','Conhecimentos de movimento e treinamento'],['pessoas','Liderança e comunicação com equipes'],['comunicacao','Criatividade e comunicação digital'],['operacoes','Eficiência de operações e organização'],['publico','Planejamento institucional e impacto social'],['indeciso','Prefiro conversar com alguém para decidir']]}
];
// Índices vinculados ao catálogo local, nunca a ofertas externas.
const mapping=[
 {name:'Administração',tags:['gestao','publico','operacoes']},
 {name:'Análise e Desenvolvimento de Sistemas',tags:['digital']},
 {name:'Gestão de Recursos Humanos',tags:['pessoas','gestao']},
 {name:'Pedagogia',tags:['educacao','pessoas']},
 {name:'Administração',tags:['gestao','financas','publico']},
 {name:'Pedagogia',tags:['educacao','pessoas']},
 {name:'Psicopedagogia e Gestão Escolar',tags:['educacao','pessoas','gestao']},
 {name:'Psicopedagogia',tags:['educacao','pessoas']},
 {name:'Literatura, Leitura e Aprendizagem',tags:['educacao','comunicacao']},
 {name:'Ciências Contábeis',tags:['financas','gestao']},
 {name:'Processos Gerenciais',tags:['gestao','operacoes']},
 {name:'Marketing Digital',tags:['comunicacao','digital']},
 {name:'Logística',tags:['operacoes','gestao']},
 {name:'Gestão Financeira',tags:['financas','gestao']},
 {name:'Gestão Pública',tags:['publico','gestao']},
 {name:'Ciência da Computação',tags:['digital']},
 {name:'Gestão do Agronegócio',tags:['agro','gestao']},
 {name:'Educação Física',tags:['esporte']}
];
function recommend(answers, data){
 if(answers.length!==5 || !question.every((q,i)=>q.options.some(o=>o[0]===answers[i])))return [];
 const stage=answers[0], score={};
 answers.slice(1).forEach((x,i)=>{if(TYPES[x])score[x]=(score[x]||0)+[4,3,2,2][i];});
 if(!Object.keys(score).length)return [];
 const graduate=c=>c[2]==='segunda-graduacao'||c[2]==='pos-graduacao';
 const isShort=c=>c[2]==='extensao-universitaria-e-cursos-livres';
 let pool=data.map((c,i)=>({c,i,m:mapping[i]})).filter(x=>x.m&&x.m.name===x.c[0]);
 if(stage==='primeira')pool=pool.filter(x=>!graduate(x.c)&&!isShort(x.c));
 if(stage==='explorar')pool=pool.filter(x=>!graduate(x.c));
 if(stage==='curto')pool=pool.filter(x=>isShort(x.c));
 return pool.map(({c,i,m})=>{
  const affinity=m.tags.reduce((a,t,j)=>a+(score[t]||0)*(j===0?5:1.5),0);
  return {i,c,affinity,rank:affinity+(affinity>0&&stage==='graduado'&&graduate(c)?2:0),reason:m.tags.filter(t=>score[t]).map(t=>TYPES[t])}
 }).filter(x=>x.affinity>0).sort((a,b)=>b.rank-a.rank||a.i-b.i).slice(0,3);
}
function contactQuiz(c){const msg='Olá, professora Kelle! Vim pelo orientador vocacional do portal Polo UniBF Cristalina-GO. Quero conversar sobre '+(c?c[0]+' ('+c[1]+')':'as opções de formação')+'. Poderia confirmar disponibilidade e requisitos?';return 'https://wa.me/5561982367003?text='+encodeURIComponent(msg);}
if(typeof module!=='undefined'&&module.exports)module.exports={recommend,question,mapping,contactQuiz};
if(!root)return;
const $=s=>root.querySelector(s);
let step=0,answers=[];
const title=$('#voc-question-title'),help=$('#voc-question-help'),options=$('#voc-options'),next=$('#voc-next'),back=$('#voc-back'),form=$('#voc-form'),result=$('#voc-result'),cards=$('#voc-cards'),progress=$('#voc-progress');
function make(tag,text,cls){const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el;}
function render(focus=false){const q=question[step];form.hidden=false;result.hidden=true;title.textContent=q.title;help.textContent=q.help;$('#voc-count').textContent='Pergunta '+(step+1)+' de '+question.length;progress.value=step+1;progress.max=question.length;options.replaceChildren();for(const [value,label] of q.options){const l=make('label',null,'voc-choice');const input=make('input');input.type='radio';input.name='voc-answer';input.value=value;input.checked=answers[step]===value;input.addEventListener('change',()=>{answers[step]=value;next.disabled=false});l.append(input,make('span',label));options.append(l)};next.disabled=!answers[step];next.textContent=step===question.length-1?'Ver minhas sugestões':'Continuar →';back.disabled=step===0;if(focus)title.focus();}
function showResults(){const recommendations=recommend(answers,courses);form.hidden=true;result.hidden=false;cards.replaceChildren();$('#voc-result-copy').textContent=recommendations.length?'Veja opções ligadas aos interesses que você escolheu. Não é uma avaliação psicológica; compare os cursos e confirme sua elegibilidade e disponibilidade com a professora.':'Você pode conversar com a equipe para explorar possibilidades, sem precisar decidir agora. O catálogo pode não conter opções correspondentes a todas as respostas.';for(const r of recommendations){const article=make('article',null,'voc-card');const image=make('div',null,'coursebanner cover cover-'+r.i);image.setAttribute('role','img');image.setAttribute('aria-label','Foto ilustrativa de '+r.c[0]);article.append(image);const body=make('div',null,'voc-card-body');body.append(make('small',r.c[1],'voc-type'),make('h3',r.c[0]),make('p',r.c[3]),make('p','Por que apareceu: '+r.reason.join(', ')+'.','voc-why'));const buttons=make('div',null,'voc-card-actions');const a=make('a','Tenho interesse • WhatsApp','btn primary');a.href=contactQuiz(r.c);a.target='_blank';a.rel='noopener';const detail=make('button','Ver no catálogo','btn outline');detail.type='button';detail.addEventListener('click',()=>{choose('');document.querySelector('#search').value=r.c[0];document.querySelector('#search').dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#cursos').scrollIntoView({behavior:'smooth'});document.querySelector('#search').focus({preventScroll:true})});buttons.append(a,detail);body.append(buttons);article.append(body);cards.append(article)}$('#voc-general').href=contactQuiz(null);$('#voc-result-title').focus();}
form.addEventListener('submit',e=>{e.preventDefault();if(!answers[step])return;if(step<question.length-1){step++;render(true)}else showResults()});
back.addEventListener('click',()=>{if(step>0){step--;render(true)}});
$('#voc-reset').addEventListener('click',()=>{step=0;answers=[];render(true)});
render();
})();
