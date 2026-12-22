(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const dock = el('agent-panel');
  if (!dock) return;
  let courseContext = null, sectionName = 'Conhecendo o polo', lastFocus = null;
  const normText = v => String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const contextName = () => courseContext === null ? sectionName : courses[courseContext][0] + ' • ' + courses[courseContext][1];
  function addMessage(who, message, links = []) {
    const p = document.createElement('div');
    p.className = 'agent-message ' + who;
    const span = document.createElement('p'); span.textContent = message; p.appendChild(span);
    links.forEach(({text,href}) => {
      const a = document.createElement('a'); a.href=href; a.textContent=text;
      if(href.startsWith('https://')) {a.target='_blank';a.rel='noopener noreferrer';}
      p.appendChild(a);
    });
    el('agent-log').appendChild(p);
    el('agent-log').scrollTop=el('agent-log').scrollHeight;
  }
  const link = (text,href) => ({text,href});
  function open(i = null) {
    lastFocus = document.activeElement;
    if(i !== null && Number.isInteger(i) && i>=0 && i<courses.length) courseContext=i;
    dock.hidden=false; el('agent-launch').setAttribute('aria-expanded','true');
    renderContext();
    el('agent-input').focus();
  }
  function close() {
    dock.hidden=true;el('agent-launch').setAttribute('aria-expanded','false');
    if(lastFocus && document.contains(lastFocus)) lastFocus.focus();
    else el('agent-launch').focus();
  }
  function showCareer(i) {
    const selector=el('career-course');
    if(selector&&Number.isInteger(i)&&i>=0&&i<courses.length){
      selector.value=String(i); selector.dispatchEvent(new Event('change',{bubbles:true}));
    }
    el('carreira').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function renderContext() {
    el('agent-context').textContent=contextName();
    const topics=courseContext!==null ?
      ['O que vou estudar?','Como me inscrevo?','Como a IA se aplica?','Quanto custa?'] :
      ['Onde fica o polo?','Como me inscrevo?','Conhecer os cursos','Falar com a professora Kelle'];
    el('agent-suggestions').replaceChildren(...topics.map(t=>{
      const b=document.createElement('button');b.type='button';b.textContent=t;b.addEventListener('click',()=>submitQuestion(t));return b;
    }));
  }
  function makeReply(raw) {
    const s=normText(raw);
    const current = courseContext===null ? null : courses[courseContext];
    const courseLabel = current ? current[0]+' ('+current[1]+')' : 'a formação';
    if(/(?:senha|cpf|rg|cartao|pix|prontuario|documento pessoal)/.test(s)){
      return {text:'Não compartilhe números de documentos, senhas ou dados financeiros. Para ingressar, peça orientação pelo canal oficial do polo.',links:[link('Atendimento humano',contact('documentação de ingresso'))]};
    }
    if(/onde|localiza|endereco|mapa|marajo|campos lindos/.test(s)){
      return {text:'O Polo UniBF Cristalina-GO está na região de Campos Lindos / Marajó. O diretório institucional informa Rua Sem Nome, Quadra 1, Lote 25, Sala 2, Setor D, Campo Lindo, S/N. Confirme antes de se deslocar.',links:[link('Ver o polo','#polo'),link('Confirmar com a equipe',contact('localização'))]};
    }
    if(/quanto|valor|preco|mensal|desconto|bolsa|pagamento|custa/.test(s)){
      return {text:'Os valores e condições de '+courseLabel+' variam conforme a oferta. A professora Kelle pode confirmar os valores atuais, sem compromisso.',links:[link('Consultar valores com a equipe',contact('condições de '+courseLabel))]};
    }
    if(/matricul|inscri|inscrev|ingress|vestibul|document/.test(s)){
      return {text:'Para iniciar '+courseLabel+', consulte os requisitos oficiais e confirme a documentação, modalidade e disponibilidade com o polo. Não envie documentos neste guia.',links:[link('Inscrições oficiais',base+'/matricular'),link('Falar com a equipe',contact(courseLabel))]};
    }
    if(/\bia\b|inteligencia artificial|video|tecnologia.*profiss/.test(s)){
      return {text:'Veja a trilha de IA aplicada '+(current?'a esta formação':'às profissões')+'. Ela reúne aplicações práticas, vídeos selecionados e um desafio fictício. É conteúdo educativo, não certificação.',links:[link('Ir para IA e carreira','#carreira')],career:true};
    }
    if(/whats|professor|atend|telefone|contat|humano/.test(s)){
      return {text:'A equipe do polo atende pelo (61) 98236-7003. Você pode abrir o WhatsApp e decidir se deseja enviar a mensagem.',links:[link('WhatsApp da equipe',contact(courseLabel))]};
    }
    if(current&&/estudar|duracao|curso|formacao|disciplina|detalh|grade/.test(s)){
      return {text:current[0]+': '+current[3]+' Duração informada no catálogo: '+current[4]+'. Consulte a matriz e as condições atualizadas na página oficial.',links:[link('Informação oficial do curso',base+current[5]),link('IA aplicada à carreira','#carreira')]};
    }
    const fallback=answer(raw);
    if(fallback[0].startsWith('Ainda não tenho')){
      return {text:'Não tenho uma resposta confirmada neste guia. A integração com ChatGPT está em preparação. A equipe humana pode esclarecer a dúvida.',links:[link('Atendimento humano',contact(courseLabel))]};
    }
    return {text:fallback[0],links:[link(fallback[2],fallback[1])]};
  }
  function submitQuestion(raw) {
    const q=String(raw).trim().slice(0,300); if(!q) return;
    el('agent-input').value='';
    const sensitive=/(?:\b\d{3}\.\d{3}\.\d{3}-\d{2}\b|\b\d{11}\b|\b\d{16}\b|\S+@\S+\.\S+)/.test(q);
    if(sensitive){addMessage('bot','Não envie informações pessoais neste guia. Para uma orientação segura, fale com a equipe do polo.',[link('Atendimento humano',contact('orientação'))]);return;}
    addMessage('user',q);
    const r=makeReply(q);
    addMessage('bot',r.text,r.links);
    if(r.career && courseContext!==null) {
      const select=el('career-course');
      select.value=String(courseContext);select.dispatchEvent(new Event('change',{bubbles:true}));
    }
  }
  el('agent-launch').addEventListener('click',()=>dock.hidden?open():close());
  el('agent-close').addEventListener('click',close);
  el('agent-form').addEventListener('submit',e=>{e.preventDefault();submitQuestion(el('agent-input').value);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dock.hidden){close();}});
  el('results').addEventListener('click',e=>{
    const ask=e.target.closest('[data-agent-course]');
    if(ask){open(Number(ask.dataset.agentCourse));return;}
    const career=e.target.closest('[data-career-course]');
    if(career){showCareer(Number(career.dataset.careerCourse));return;}
    const detail=e.target.closest('[data-detail]');
    if(detail){courseContext=Number(detail.dataset.detail);renderContext();}
  });
  document.querySelectorAll('.kelly-questions span').forEach(s=>{
    const b=document.createElement('button');b.type='button';b.textContent=s.textContent;
    b.addEventListener('click',()=>{courseContext=null;open();submitQuestion(b.textContent);});s.replaceWith(b);
  });
  const names={midias:'UniBF TV e vídeos',cursos:'Catálogo de cursos',carreira:'IA aplicada às profissões',kelle:'Atendimento virtual',polo:'Localização e contato',faq:'Dúvidas frequentes',servicos:'Serviços institucionais'};
  if('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(x=>x.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
      if(!visible) return;
      sectionName=names[visible.target.id]||'Conhecendo o polo';
      if(visible.target.id!=='cursos'&&dock.hidden)courseContext=null;
      renderContext();
    },{rootMargin:'-20% 0px -40% 0px',threshold:0});
    Object.keys(names).forEach(id=>{let x=el(id);if(x)observer.observe(x);});
  }
  renderContext();
})();
