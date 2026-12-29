export type Language = 'en' | 'pt';

const en = {
  htmlLang: 'en',
  meta: {
    title: 'Beatriz Francelino · Backend Engineer',
    description: 'Software engineer with a Quality Engineering background and Backend Engineering as her primary focus, with complementary interests in Cloud and Data Engineering.',
  },
  nav: {
    skip: 'Skip to content', label: 'Main navigation', menu: 'Menu', language: 'Language',
    links: { about: 'About', journey: 'Journey', focus: 'Focus', projects: 'Projects', toolkit: 'Toolkit', contact: 'Contact' },
  },
  hero: {
    role: 'Backend Engineer',
    statement: 'Thinking in systems, building beyond the expected.',
    description: 'Software engineer with a background in Quality Engineering, exploring backend systems, software architecture and data engineering.',
    labels: ['Backend Engineering', 'Java', 'Cloud', 'Data Engineering'],
    primary: 'Explore my work', secondary: "Let's connect",
  },
  about: {
    eyebrow: 'about', title: 'From Quality Engineering to Backend Engineering',
    blocks: [
      { title: 'The background', text: [
        'I have a professional background in Quality Engineering, working with test automation, API testing, integrations and software quality in financial systems.',
        'This experience helped me develop an analytical mindset, attention to system behavior, and an understanding of reliability, edge cases and the impact of software failures.'] },
      { title: 'The transition', text: [
        'Over time, my interest expanded beyond validating software behavior.',
        'I became increasingly interested in understanding how applications are designed and built: business rules, architecture, persistence, communication between services and technical decisions.'] },
      { title: 'The direction', text: [
        'My current professional focus is Backend Engineering. I am developing my knowledge of Java, Spring Boot, REST APIs, SQL, database modeling and software architecture.',
        'I also have complementary interests in Cloud, DevOps, distributed systems, observability and Data Engineering.'] },
    ],
  },
  journey: {
    eyebrow: 'journey', title: 'How I got here',
    steps: [
      { tag: 'Professional experience', title: 'Quality Engineering', items: ['Test automation', 'API testing', 'Integration testing', 'Software reliability', 'Investigating unexpected system behavior'] },
      { tag: 'The turning point', title: 'Thinking beyond testing', items: ['Growing interest in software architecture', 'Understanding application internals', 'Backend logic and business rules', 'System reliability and technical decision-making'] },
      { tag: 'Current focus · learning', title: 'Backend Engineering', items: ['Java and Object-Oriented Programming', 'Spring Boot', 'REST APIs', 'SQL and database modeling', 'Application development'] },
      { tag: 'Exploring', title: 'Exploring the ecosystem', items: ['AWS and Cloud infrastructure', 'Docker and CI/CD', 'Distributed systems', 'Observability', 'Data Engineering'] },
    ],
  },
  focus: {
    eyebrow: 'engineering focus', title: "What I'm building toward",
    areas: [
      { level: 'Primary focus', title: 'Backend Engineering', description: 'Building applications, designing business logic, developing APIs, and understanding the architectural decisions behind reliable software.', topics: ['Java', 'Spring Boot', 'REST APIs', 'SQL', 'Database modeling', 'Object-Oriented Programming', 'Software Architecture'] },
      { level: 'Complementary interests', title: 'Cloud & Distributed Systems', description: 'Understanding how applications are deployed, monitored, scaled, and maintained in production environments.', topics: ['AWS', 'Docker', 'CI/CD', 'Observability', 'OpenTelemetry', 'Distributed Systems'] },
      { level: 'Exploring', title: 'Data Engineering', description: 'Exploring data ingestion, transformation, quality, and the systems that make data reliable and useful.', topics: ['Python', 'SQL', 'ETL', 'Data Pipelines', 'Data Quality', 'Apache Kafka'] },
    ],
  },
  projects: {
    eyebrow: 'projects', title: "Projects I'm working on",
    intro: 'Both projects are in the planning stage: their repositories document scope and architecture, and there is no code yet.',
    status: 'Planned', stack: 'Planned stack', overview: 'Technical overview',
    problem: 'Problem', why: 'Why it exists', structure: 'Planned structure', decisions: 'Design decisions',
    repo: 'View on GitHub', repoLabel: 'repository on GitHub (opens in a new tab)',
    items: [
      { name: 'StintLab', url: 'https://github.com/ibtriz/stintlab', category: 'Backend Engineering',
        summary: 'A race strategy simulator inspired by motorsport: a Java backend designed to import public racing data and compare tyre and pit stop strategies.',
        stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'OpenAPI', 'JUnit 5', 'Docker'],
        problem: 'Comparing race strategies depends on lap times, tyre degradation and pit stop losses that interact with each other.',
        why: 'To practice backend engineering, domain modeling, data integration and software quality on one concrete domain.',
        structure: 'A modular monolith: public APIs, data integration and normalization, PostgreSQL, then a strategy engine behind a REST API.',
        decisions: ['Start with a simplified, deterministic and explainable simulation model', 'Keep imported data distinguishable from modeled estimates', 'Keep business rules independent from integrations and persistence'] },
      { name: 'LedgerLens', url: 'https://github.com/ibtriz/LedgerLens', category: 'Data Engineering',
        summary: 'An educational financial data platform designed to process synthetic transactions, validate data quality and expose indicators through an API.',
        stack: ['Python', 'SQL', 'Pandas', 'Parquet', 'Java', 'Spring Boot', 'PostgreSQL'],
        problem: 'Turning large volumes of transactional data into reliable, traceable and useful information.',
        why: 'To explore data ingestion, contracts, quality rules and reconciliation without any real customer or bank data.',
        structure: 'Batch pipeline: synthetic generator, Python ingestion and validation, Bronze, Silver and Gold layers, then a Java API.',
        decisions: ['Use only synthetic data', 'Batch processing before streaming', 'Python processes the data; Java exposes it', 'Cloud only after the local pipeline is validated'] },
    ],
  },
  toolkit: {
    eyebrow: 'toolkit', title: 'Technologies',
    note: 'Groups describe the kind of exposure, not a proficiency score.',
    groups: [
      { title: 'Hands-on experience', description: 'Used professionally', skills: ['Robot Framework', 'Appium', 'Postman', 'GitHub Actions'] },
      { title: 'Technical familiarity', description: 'Worked with or been exposed to', skills: ['SQL', 'Swagger', 'Datadog', 'Splunk', 'Dynatrace', 'Cypress', 'Cucumber / BDD', 'AWS Device Farm'] },
      { title: 'Currently learning', description: 'Active study', skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'AWS'] },
      { title: 'Exploring', description: 'Early curiosity', skills: ['Python', 'Apache Kafka', 'OpenTelemetry'] },
    ],
    milestonesTitle: 'Learning & milestones',
    milestones: [
      { name: 'GitHub Foundations', detail: '2025', status: 'completed', label: 'Completed' },
      { name: 'AWS Cloud Practitioner', detail: 'Certification study', status: 'in-progress', label: 'In progress' },
      { name: 'AWS She Builds Mentorship Program', detail: '2026', status: 'development', label: 'Professional development' },
    ],
  },
  contact: {
    eyebrow: 'contact', title: "Let's connect",
    text: "I'm always glad to talk about software engineering, backend development and technology.",
    newTab: '(opens in a new tab)',
  },
  footer: 'From Quality Engineering to Backend Engineering.',
};

export type Content = typeof en;

const pt: Content = {
  htmlLang: 'pt-BR',
  meta: {
    title: 'Beatriz Francelino · Engenheira de Software | Backend',
    description: 'Engenheira de software com experiência em Quality Engineering e foco principal em Backend, com interesses complementares em Cloud e Engenharia de Dados.',
  },
  nav: {
    skip: 'Ir para o conteúdo', label: 'Navegação principal', menu: 'Menu', language: 'Idioma',
    links: { about: 'Sobre', journey: 'Trajetória', focus: 'Foco', projects: 'Projetos', toolkit: 'Ferramentas', contact: 'Contato' },
  },
  hero: {
    role: 'Engenheira de Software | Backend',
    statement: 'Pensando em sistemas, construindo além do esperado.',
    description: 'Engenheira de software com experiência em Quality Engineering, explorando sistemas backend, arquitetura de software e engenharia de dados.',
    labels: ['Engenharia Backend', 'Java', 'Cloud', 'Engenharia de Dados'],
    primary: 'Conheça meu trabalho', secondary: 'Vamos conversar',
  },
  about: {
    eyebrow: 'sobre', title: 'De Quality Engineering para Backend',
    blocks: [
      { title: 'De onde venho', text: [
        'Minha experiência profissional é em Quality Engineering, com automação de testes, testes de API, integrações e qualidade de software em sistemas financeiros.',
        'Com isso, desenvolvi um olhar analítico, atenção ao comportamento dos sistemas e uma boa noção de confiabilidade, casos de borda e do impacto que uma falha pode ter.'] },
      { title: 'A transição', text: [
        'Com o tempo, meu interesse foi além de validar o comportamento do software.',
        'Passei a querer entender como as aplicações são projetadas e construídas: regras de negócio, arquitetura, persistência, comunicação entre serviços e decisões técnicas.'] },
      { title: 'Para onde vou', text: [
        'Hoje meu foco profissional é Backend. Estou aprofundando meus conhecimentos em Java, Spring Boot, APIs REST, SQL, modelagem de dados e arquitetura de software.',
        'Também tenho interesses complementares em Cloud, DevOps, sistemas distribuídos, observabilidade e Engenharia de Dados.'] },
    ],
  },
  journey: {
    eyebrow: 'trajetória', title: 'Como cheguei até aqui',
    steps: [
      { tag: 'Experiência profissional', title: 'Quality Engineering', items: ['Automação de testes', 'Testes de API', 'Testes de integração', 'Confiabilidade de software', 'Investigação de comportamentos inesperados'] },
      { tag: 'O ponto de virada', title: 'Além dos testes', items: ['Interesse crescente por arquitetura de software', 'Entender as aplicações por dentro', 'Lógica de backend e regras de negócio', 'Confiabilidade e decisões técnicas'] },
      { tag: 'Foco atual · em aprendizado', title: 'Engenharia Backend', items: ['Java e Programação Orientada a Objetos', 'Spring Boot', 'APIs REST', 'SQL e modelagem de dados', 'Desenvolvimento de aplicações'] },
      { tag: 'Explorando', title: 'Explorando o ecossistema', items: ['AWS e infraestrutura em nuvem', 'Docker e CI/CD', 'Sistemas distribuídos', 'Observabilidade', 'Engenharia de Dados'] },
    ],
  },
  focus: {
    eyebrow: 'foco em engenharia', title: 'O que estou construindo',
    areas: [
      { level: 'Foco principal', title: 'Engenharia Backend', description: 'Construir aplicações, modelar regras de negócio, desenvolver APIs e entender as decisões de arquitetura por trás de um software confiável.', topics: ['Java', 'Spring Boot', 'APIs REST', 'SQL', 'Modelagem de dados', 'Orientação a Objetos', 'Arquitetura de Software'] },
      { level: 'Interesses complementares', title: 'Cloud e Sistemas Distribuídos', description: 'Entender como as aplicações são implantadas, monitoradas, escaladas e mantidas em produção.', topics: ['AWS', 'Docker', 'CI/CD', 'Observabilidade', 'OpenTelemetry', 'Sistemas Distribuídos'] },
      { level: 'Explorando', title: 'Engenharia de Dados', description: 'Explorar ingestão, transformação e qualidade de dados, e os sistemas que os tornam confiáveis e úteis.', topics: ['Python', 'SQL', 'ETL', 'Pipelines de dados', 'Qualidade de dados', 'Apache Kafka'] },
    ],
  },
  projects: {
    eyebrow: 'projetos', title: 'Projetos em que estou trabalhando',
    intro: 'Os dois projetos estão em planejamento: os repositórios documentam escopo e arquitetura, e ainda não há código.',
    status: 'Planejado', stack: 'Stack planejada', overview: 'Visão técnica',
    problem: 'Problema', why: 'Por que existe', structure: 'Estrutura planejada', decisions: 'Decisões de projeto',
    repo: 'Ver no GitHub', repoLabel: 'repositório no GitHub (abre em nova aba)',
    items: [
      { name: 'StintLab', url: 'https://github.com/ibtriz/stintlab', category: 'Engenharia Backend',
        summary: 'Um simulador de estratégia de corrida inspirado no automobilismo: um backend em Java pensado para importar dados públicos e comparar estratégias de pneus e pit stops.',
        stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'OpenAPI', 'JUnit 5', 'Docker'],
        problem: 'Comparar estratégias depende de tempos de volta, desgaste de pneus e perdas em pit stop, que influenciam uns aos outros.',
        why: 'Para praticar backend, modelagem de domínio, integração de dados e qualidade de software em um domínio concreto.',
        structure: 'Monólito modular: APIs públicas, integração e normalização dos dados, PostgreSQL e um motor de estratégia exposto por uma API REST.',
        decisions: ['Começar com um modelo de simulação simples, determinístico e explicável', 'Separar dados importados de estimativas calculadas', 'Manter as regras de negócio independentes das integrações e da persistência'] },
      { name: 'LedgerLens', url: 'https://github.com/ibtriz/LedgerLens', category: 'Engenharia de Dados',
        summary: 'Uma plataforma educacional de dados financeiros, pensada para processar transações sintéticas, validar a qualidade dos dados e expor indicadores por API.',
        stack: ['Python', 'SQL', 'Pandas', 'Parquet', 'Java', 'Spring Boot', 'PostgreSQL'],
        problem: 'Transformar grandes volumes de dados transacionais em informação confiável, rastreável e útil.',
        why: 'Para explorar ingestão, contratos, regras de qualidade e conciliação sem nenhum dado real de clientes ou de bancos.',
        structure: 'Pipeline em batch: gerador sintético, ingestão e validação em Python, camadas Bronze, Silver e Gold e uma API em Java.',
        decisions: ['Usar apenas dados sintéticos', 'Processamento em batch antes de streaming', 'Python processa os dados; Java os disponibiliza', 'Nuvem só depois de validar o pipeline local'] },
    ],
  },
  toolkit: {
    eyebrow: 'ferramentas', title: 'Tecnologias',
    note: 'Os grupos indicam o tipo de contato com cada tecnologia, não uma nota de proficiência.',
    groups: [
      { title: 'Experiência prática', description: 'Uso profissional', skills: ['Robot Framework', 'Appium', 'Postman', 'GitHub Actions'] },
      { title: 'Familiaridade técnica', description: 'Já utilizei ou tive contato', skills: ['SQL', 'Swagger', 'Datadog', 'Splunk', 'Dynatrace', 'Cypress', 'Cucumber / BDD', 'AWS Device Farm'] },
      { title: 'Aprendendo agora', description: 'Estudo ativo', skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'AWS'] },
      { title: 'Explorando', description: 'Primeiros contatos', skills: ['Python', 'Apache Kafka', 'OpenTelemetry'] },
    ],
    milestonesTitle: 'Aprendizado e marcos',
    milestones: [
      { name: 'GitHub Foundations', detail: '2025', status: 'completed', label: 'Concluído' },
      { name: 'AWS Cloud Practitioner', detail: 'Estudo para certificação', status: 'in-progress', label: 'Em andamento' },
      { name: 'AWS She Builds Mentorship Program', detail: '2026', status: 'development', label: 'Desenvolvimento profissional' },
    ],
  },
  contact: {
    eyebrow: 'contato', title: 'Vamos conversar',
    text: 'Será um prazer trocar ideias sobre engenharia de software, desenvolvimento backend e tecnologia.',
    newTab: '(abre em nova aba)',
  },
  footer: 'De Quality Engineering para Backend.',
};

export const CONTENT: Record<Language, Content> = { en, pt };
