(() => {
  'use strict';
  const tracks = {
    gestao: {name:'Administração e gestão', icon:'01', video:'REFwHxAw62g', source:'Sebrae SC', title:'Inteligência artificial nos pequenos negócios', uses:['Organizar informações e relatórios','Comparar cenários de despesas','Apoiar atendimento com revisão humana'], steps:['Fundamentos de gestão','Planilhas e organização de dados','IA para análise e comunicação'], situation:'Uma loja fictícia precisa prever a reposição de estoque. O relatório de IA contém números sem fonte.', choices:['Comprar tudo que a IA indicou','Conferir registros de vendas e validar os cálculos','Ignorar os registros e adivinhar'], answer:1, feedback:'Confira as fontes e compare a previsão com as vendas reais. A decisão final pertence à equipe.', action:'Comparar três opções de estoque fictício e registrar as premissas.'},
    rh: {name:'Recursos humanos', icon:'02', video:'G76tp-5wJ3s', source:'Sebrae', title:'5 dicas e 5 cuidados para empreender com IA', uses:['Organizar treinamentos','Resumir feedback não identificável','Apoiar descrição de vagas sem viés'], steps:['Gestão de pessoas','Privacidade e critérios justos','IA para comunicação e capacitação'], situation:'Uma equipe fictícia quer usar IA para organizar as capacitações do próximo mês.', choices:['Enviar documentos pessoais completos','Deixar o modelo decidir quem será demitido','Usar necessidades de treinamento agregadas e revisar com RH'],answer:2,feedback:'Use dados não identificáveis e revisão humana. IA não deve decidir sobre contratação ou demissão.',action:'Organizar um plano de capacitação com demandas fictícias, sem dados pessoais.'},
    tecnologia: {name:'Tecnologia e sistemas', icon:'03', video:'6IAiUZ-yak4', source:'C4AI USP', title:'IA generativa e assistentes de programação', uses:['Revisar código','Criar testes de software','Documentar sistemas e dados'], steps:['Lógica de programação','Dados e testes','IA aplicada a desenvolvimento'], situation:'Você recebeu código gerado por IA para calcular a média de três valores fictícios. O código não foi testado.', choices:['Criar testes e conferir resultados antes de usar','Publicar sem ler','Colocar senhas no prompt'], answer:0,feedback:'Revisão e testes demonstram o comportamento real; não envie segredos para ferramentas.',action:'Comparar resultados esperados e observados para três entradas de teste.'},
    educacao: {name:'Educação e pedagogia', icon:'04', video:'Kg-7XOE659w', source:'Conexão Filosófica • curso IFB', title:'A dimensão ética no uso da IA na educação profissional', uses:['Planejar atividades didáticas','Adaptar explicações por nível','Revisar materiais com o professor'], steps:['Fundamentos pedagógicos','Tecnologias de aprendizagem','Uso crítico e ético de IA'], situation:'A IA propõe uma atividade de leitura para uma turma fictícia.', choices:['Usar sem conferir o conteúdo','Revisar objetivos, fatos, linguagem e acessibilidade','Enviar nomes e notas das crianças'], answer:1,feedback:'O educador revisa conteúdo, adequação e inclusão. Não compartilhe informações dos alunos.',action:'Adaptar um exercício de leitura fictício para duas faixas de aprendizagem.'},
    agro: {name:'Agro e agronomia', icon:'05', video:'h10mEG-G1CU', source:'Embrapa', title:'Embrapa Agricultura Digital', uses:['Identificar padrões em imagens de lavouras','Organizar observações de campo','Apoiar monitoramento agrícola'], steps:['Ciências agrárias','Dados e sensoriamento','IA aplicada ao campo'], situation:'Um sistema de IA identifica uma possível falha de plantio em uma imagem fictícia de lavoura.', choices:['Aplicar um tratamento sem verificar','Descartar toda tecnologia','Inspecionar o campo e confrontar os dados com um agrônomo'], answer:2,feedback:'A imagem é uma pista. A verificação de campo e a avaliação profissional orientam a ação.',action:'Classificar observações sintéticas em prioridades para inspeção de campo.'},
    saude: {name:'Saúde e enfermagem', icon:'06', video:'BmLsxvvohmM', source:'Fiocruz Bahia', title:'IA e sua aplicação na pesquisa em saúde', uses:['Organizar materiais de estudo','Resumir indicadores agregados','Apoiar tarefas administrativas não clínicas'], steps:['Bases da profissão','Ética e proteção de dados','IA como apoio supervisionado'], situation:'Uma unidade fictícia quer organizar o material educativo sobre higiene das mãos.', choices:['Revisar o conteúdo institucional com a equipe de saúde','Pedir à IA para prescrever medicamentos','Inserir prontuários reais em um chatbot'], answer:0,feedback:'Use materiais institucionais e revisão profissional. A IA não substitui avaliação clínica nem prescrição.',action:'Organizar um checklist educacional de material fictício, com revisão da equipe.'}
  };
  const catalog = [
    ['Administração • Bacharelado EAD','gestao'],['Análise e Desenvolvimento de Sistemas','tecnologia'],['Gestão de Recursos Humanos','rh'],['Pedagogia • Licenciatura semipresencial','educacao'],['Administração • Segunda graduação','gestao'],['Pedagogia • Segunda graduação','educacao'],['Psicopedagogia e Gestão Escolar','educacao'],['Psicopedagogia','educacao'],['Literatura, Leitura e Aprendizagem','educacao'],
    ["Ciências Contábeis", "gestao"],["Processos Gerenciais", "gestao"],["Marketing Digital", "gestao"],["Logística", "gestao"],["Gestão Financeira", "gestao"],["Gestão Pública", "gestao"],["Ciência da Computação", "tecnologia"],["Gestão do Agronegócio", "agro"],["Educação Física", "saude"],
    ['Agro e agronomia • área de interesse','agro'],['Saúde e enfermagem • área de interesse','saude']
  ];
  const root = document.getElementById('carreira');
  if(!root) return;
  const $ = s=>root.querySelector(s);
  const safe = (tag,txt,css)=>{const el=document.createElement(tag);if(txt)el.textContent=txt;if(css)el.className=css;return el};
  const select=$('#career-course'), profile=$('#career-profile'), time=$('#career-time');
  catalog.forEach(([title,track],i)=>{let opt=new Option(title,String(i));select.add(opt)});
  let active;
  const render=()=>{
    const i=Number(select.value), t=tracks[catalog[i][1]]; active=t;
    $('#career-title').textContent=t.name;
    $('#career-track').textContent='TRILHA '+t.icon;
    $('#career-note').textContent=i>=18?'Área de interesse: confirme cursos e disponibilidade com o polo.':'Curso do catálogo selecionado; confirme matrícula e condições com o polo.';
    $('#career-uses').replaceChildren(...t.uses.map(x=>safe('li',x)));
    $('#career-steps').replaceChildren(...t.steps.map((x,i)=>safe('li',String(i+1).padStart(2,'0')+' • '+x)));
    const schedule={'30':'Divida o estudo em blocos curtos de 30 minutos.','60':'Estude em sessões de uma hora, com uma prática por semana.','120':'Reserve duas horas por sessão, alternando estudo e prática.'}[time.value];
    $('#career-plan').textContent=(profile.value==='inicio'?'Comece pelos conceitos e pela escolha do curso.':profile.value==='mudar'?'Aproveite suas experiências e mapeie competências transferíveis.':'Priorize as habilidades que complementam sua formação.')+' '+schedule;
    $('#career-question').textContent=t.situation;
    $('#career-options').replaceChildren(...t.choices.map((c,index)=>{let b=safe('button',c,'career-option');b.type='button';b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{for(const x of $('#career-options').children)x.setAttribute('aria-pressed',String(x===b));$('#career-result').textContent=(index===t.answer?'Boa escolha! ':'Revise a decisão. ')+t.feedback});return b}));
    $('#career-result').textContent='Escolha uma resposta para receber feedback.';
    $('#career-video-title').textContent=t.title;
    $('#career-video-source').textContent='Fonte: '+t.source;
    $('#career-video-link').href='https://www.youtube.com/watch?v='+t.video;
    $('#career-video-box').replaceChildren();
    $('#career-play').hidden=false;
    $('#career-lab').textContent=t.action;
    $('#career-contact').href='https://wa.me/5561982367003?text='+encodeURIComponent('Olá! Vim pelo portal do polo UniBF Cristalina-GO. Quero orientação sobre '+catalog[i][0]+'.');
  };
  $('#career-play').addEventListener('click',()=>{
    const f=document.createElement('iframe'); f.title=active.title; f.src='https://www.youtube-nocookie.com/embed/'+active.video;f.referrerPolicy='strict-origin-when-cross-origin';f.allow='encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;$('#career-video-box').replaceChildren(f);$('#career-play').hidden=true;
  });
  [select,profile,time].forEach(el=>el.addEventListener('change',render));
  render();
})();
