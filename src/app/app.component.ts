import { Component, ChangeDetectionStrategy } from '@angular/core';


type Lang = 'pt' | 'en';
type ExpertiseGroup = { category: string; skills: string[] };
@Component({
    selector: 'app-root', imports: [],
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `
 <div class="grid-bg" aria-hidden="true"></div>
 <header class="topbar"><a class="logo" href="#home">ibtriz<span>.exe</span></a>
 <nav aria-label="Navegação"><a href="#about">{{pt?'sobre':'about'}}</a><a href="#journey">{{pt?'trajetória':'journey'}}</a><a href="#projects">{{pt?'projetos':'projects'}}</a><a href="#expertise">{{pt?'competências':'expertise'}}</a><a href="#exploring">{{pt?'em desenvolvimento':'exploring'}}</a><a href="#achievements">{{pt?'conquistas':'milestones'}}</a><a href="#contact">{{pt?'contato':'contact'}}</a></nav>
 <div class="language"><button [class.active]="pt" (click)="set('pt')" aria-label="Português">PT</button>/<button [class.active]="!pt" (click)="set('en')" aria-label="English">EN</button></div></header>
 <main id="home">
   <section class="hero section"><p class="eyebrow">QA ENGINEER · {{pt?'SP, BRASIL':'BRAZIL'}}</p><h1>Be<span>.</span></h1>
   <p class="role">QA Engineer · Backend & Data Engineering</p>
   <p class="lead">{{pt?'Minha atuação em engenharia é guiada pela experiência do cliente, análise de dados e compreensão dos sistemas por trás de cada solução.':'My approach to engineering is shaped by customer experience, data analysis and an understanding of the systems behind every solution.'}}</p>
   <div class="chips">@for (tag of (pt?['experiência do cliente','decisões orientadas por dados','visão sistêmica','backend','data engineering']:['customer experience','data-driven decisions','systems thinking','backend','data engineering']); track tag) {
     <span>{{tag}}</span>
   }</div>
   <div class="actions"><a class="primary" href="#contact">{{pt?'entrar em contato':'get in touch'}}</a><a class="secondary" href="#projects">{{pt?'explorar projetos':'explore projects'}}</a></div><p class="scroll">SCROLL TO EXPLORE ↓</p></section>
   <section id="about" class="section"><p class="eyebrow">// {{pt?'perspectiva':'perspective'}}</p><h2>{{pt?'beyond the implementation':'beyond the implementation'}}</h2>
   <div class="copy"><p class="intro">{{pt?'Minha trajetória em tecnologia começou em Quality Engineering, onde desenvolvi uma perspectiva orientada à experiência do cliente e ao uso de dados para apoiar decisões.':'My journey in technology began in Quality Engineering, where I developed a perspective focused on customer experience and the use of data to support decision-making.'}}</p>
   <p>{{pt?'Ao trabalhar com automação, APIs, integrações e sistemas financeiros, aprendi a conectar o comportamento técnico das aplicações aos impactos percebidos pelos usuários. Para mim, qualidade não se resume à identificação de falhas: envolve compreender jornadas, interpretar evidências e contribuir para decisões mais conscientes.':'Working with automation, APIs, integrations and financial systems taught me to connect technical application behavior with its impact on users. To me, quality goes beyond identifying defects: it involves understanding user journeys, interpreting evidence and contributing to better-informed decisions.'}}</p>
   <p>{{pt?'Hoje, amplio essa perspectiva por meio de Backend Engineering, Data Engineering e Cloud, explorando como sistemas são projetados, como dados são processados e como decisões de arquitetura influenciam as soluções.':'Today, I am expanding this perspective through Backend Engineering, Data Engineering and Cloud, exploring how systems are designed, how data is processed and how architectural decisions shape solutions.'}}</p></div>
   <div class="grid two">@for (p of pillars; track p) {
     <article class="panel"><h3>{{pt?p[0]:p[2]}}</h3><p>{{pt?p[1]:p[3]}}</p></article>
   }</div></section>
   <section id="journey" class="section"><p class="eyebrow">// {{pt?'trajetória':'journey'}}</p><h2>the journey so far</h2><div class="timeline">@for (item of journey; track item; let i = $index) {
   <article><b>0{{i+1}}</b><div><h3>{{pt?item[0]:item[2]}}</h3><p>{{pt?item[1]:item[3]}}</p></div></article>
 }</div></section>
 <section id="projects" class="section"><p class="eyebrow">// {{pt?'projetos selecionados':'selected projects'}}</p><h2>selected engineering work</h2><div class="grid two">
 <article class="panel project"><div class="project-top">01 / BACKEND <span>PLANNING</span></div><h3>StintLab</h3><p class="type">Backend Engineering · Race Strategy Simulator</p><p>{{pt?'Um projeto de Backend Engineering que explora estratégias de corrida por meio de modelagem de domínio, simulação e decisões orientadas por dados.':'A Backend Engineering project exploring race strategies through domain modeling, simulation and data-driven decisions.'}}</p><div class="chips"><span>Java</span><span>Spring Boot</span><span>REST API</span><span>Domain Modeling</span></div><a href="https://github.com/ibtriz/stintlab" target="_blank" rel="noopener">GitHub ↗</a></article>
 <article class="panel project"><div class="project-top">02 / DATA <span>PLANNING</span></div><h3>LedgerLens</h3><p class="type">Data Engineering · Financial Data Platform</p><p>{{pt?'Um projeto de Data Engineering voltado a pipelines de transações financeiras, validação da qualidade de dados e camadas analíticas.':'A Data Engineering project focused on financial transaction pipelines, data quality validation and analytical layers.'}}</p><div class="chips"><span>Python</span><span>SQL</span><span>ETL</span><span>Data Quality</span></div><a href="https://github.com/ibtriz/LedgerLens" target="_blank" rel="noopener">GitHub ↗</a></article></div><p class="note">{{pt?'Projetos em planejamento: escopo e implementação ainda em evolução.':'Projects are in the planning stage; scope and implementation are still evolving.'}}</p></section>
 <section id="expertise" class="section"><p class="eyebrow">// {{pt?'arsenal técnico':'technical toolkit'}}</p><h2>technical expertise</h2><div class="grid three">@for (group of expertise; track group) {
 <article class="panel"><h3>{{group.category}}</h3><div class="chips">@for (skill of group.skills; track skill) {
 <span>{{skill}}</span>
 }</div></article>
 }</div><p class="note">{{pt?'Tecnologias e práticas com diferentes níveis de experiência; a lista não representa proficiência equivalente em todos os itens.':'Technologies and practices reflect different levels of experience; this list does not imply equal proficiency across all items.'}}</p></section>
 <section id="exploring" class="section"><p class="eyebrow">// {{pt?'em desenvolvimento':'currently exploring'}}</p><h2>what's running in the background</h2><div class="grid two">@for (item of exploring; track item) {
 <article class="panel"><h3>{{pt?item[0]:item[2]}}</h3><p>{{pt?item[1]:item[3]}}</p></article>
 }</div></section>
 <section id="achievements" class="section"><p class="eyebrow">// {{pt?'aprendizado & marcos':'learning & milestones'}}</p><h2>learning & milestones</h2><div class="achievement panel"><div><h3>GitHub Foundations</h3><p>2025</p></div><span class="status done" data-status="completed">{{pt?'concluído':'completed'}}</span></div><div class="achievement panel"><div><h3>AWS Cloud Practitioner</h3><p>{{pt?'em andamento':'in progress'}}</p></div><span class="status" data-status="in-progress">{{pt?'em andamento':'in progress'}}</span></div><div class="achievement panel"><div><h3>AWS She Builds Mentorship Program</h3><p>2026</p></div><span class="status" data-status="development">{{pt?'desenvolvimento profissional':'professional development'}}</span></div></section>
 <section id="contact" class="section contact"><p class="eyebrow">// {{pt?'contato':'contact'}}</p><h2>let's connect</h2><p>{{pt?'Vamos conversar sobre engenharia, tecnologia e construção de soluções.':'Let’s connect and talk about engineering, technology and building meaningful solutions.'}}</p><div class="actions"><a class="primary" href="https://www.linkedin.com/in/beatriz-francelino/" target="_blank" rel="noopener">LinkedIn ↗</a><a class="secondary" href="https://github.com/ibtriz" target="_blank" rel="noopener">GitHub ↗</a></div></section></main>
 <footer><span>ibtriz.exe</span> · {{pt?'Experiência do cliente. Dados para decisões. Engenharia com visão sistêmica.':'Customer experience. Data for decisions. Engineering with a systems perspective.'}} · <span>SP, Brasil</span></footer>`
})
export class AppComponent{
 pt=true;
 pillars=[['Experiência do cliente','Avaliar soluções a partir das jornadas e necessidades reais dos usuários.','Customer experience','Evaluating solutions through real user journeys and needs.'],['Decisões orientadas por dados','Transformar métricas, evidências e resultados em informações acionáveis.','Data-driven decisions','Turning metrics, evidence and results into actionable insights.'],['Visão sistêmica','Compreender integrações, dependências e impactos das decisões técnicas.','Systems thinking','Understanding integrations, dependencies and technical impact.'],['Evolução contínua','Questionar, aprender e aprimorar soluções com base em evidências.','Continuous improvement','Questioning, learning and improving solutions based on evidence.']];
 journey=[['Quality Engineering','Experiência com automação, APIs, testes de integração e análise da experiência do cliente em sistemas financeiros.','Quality Engineering','Experience with automation, APIs, integration testing and customer experience analysis in financial systems.'],['Visão sistêmica & dados','Aprofundamento em comportamento de aplicações, observabilidade, análise de evidências e decisões orientadas por dados.','Systems thinking & data','Expanding knowledge of application behavior, observability, evidence analysis and data-informed decisions.'],['Backend & Data Engineering','Desenvolvimento prático em APIs, modelagem, processamento de dados e tecnologias Cloud.','Backend & Data Engineering','Hands-on development with APIs, modeling, data processing and Cloud technologies.']];
 expertise: ExpertiseGroup[]=[
  {category:'Quality Engineering',skills:['Robot Framework','Appium','Cypress','Selenium','API Testing','Postman']},
  {category:'Backend Development',skills:['Java','Spring Boot','REST APIs']},
  {category:'Data Engineering',skills:['Python','SQL','ETL','Data Quality']},
  {category:'Cloud & DevOps',skills:['AWS','Docker','GitHub Actions','CI/CD']},
  {category:'Observability',skills:['Datadog','Dynatrace','Splunk']}
 ];
 exploring=[['Backend Engineering','Java, Spring Boot, APIs e arquitetura de software.','Backend Engineering','Java, Spring Boot, APIs and software architecture.'],['Engenharia de Dados','Python, SQL, ETL e qualidade de dados.','Data Engineering','Python, SQL, ETL and data quality.'],['Cloud & DevOps','AWS, Docker, CI/CD e infraestrutura.','Cloud & DevOps','AWS, Docker, CI/CD and infrastructure.'],['Engenharia de IA','LLMs, integração e desenvolvimento assistido por IA.','AI Engineering','LLMs, integration and AI-assisted development.']];
 constructor(){if(typeof localStorage!=='undefined'){this.pt=localStorage.getItem('ibtriz-language')!=='en';}this.updateLang();}
 set(language:Lang){this.pt=language==='pt';if(typeof localStorage!=='undefined')localStorage.setItem('ibtriz-language',language);this.updateLang();}
 private updateLang(){if(typeof document!=='undefined')document.documentElement.lang=this.pt?'pt-BR':'en';}
}