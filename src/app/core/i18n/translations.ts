export type Language = 'en' | 'pt';

const en = {
  htmlLang: 'en',
  meta: {
    title: 'Beatriz Francelino · Software Engineer · Backend Java & Data',
    description: 'Beatriz Francelino\'s portfolio: Java backend, an interest in Data Engineering and projects in progress.',
  },
  nav: {
    skip: 'Skip to content', label: 'Main navigation', menu: 'Menu', language: 'Language',
    links: { about: 'About', journey: 'Journey', focus: 'Focus', projects: 'Projects', toolkit: 'Toolkit', contact: 'Contact' },
  },
  hero: {
    role: 'Software Engineer · Backend Java & Data',
    statement: 'Thinking in systems, building beyond the expected.',
    description: 'Building my foundation in Java backend, with a strong interest in data.',
    labels: ['Backend Engineering', 'Java', 'Data Engineering', 'Cloud'],
    primary: 'Explore my work', secondary: "Let's connect",
  },
  about: {
    eyebrow: 'about', title: 'What I want to build',
    blocks: [
      { title: 'Backend', text: ['Clear APIs, well-modelled business rules and reliable persistence. I\'m deepening my Java, Spring Boot and SQL.'] },
      { title: 'Data', text: ['I want to understand the path data takes: ingestion, transformation, quality and delivery.'] },
      { title: 'How I think', text: ['I think about failures, contracts and edge cases from the design stage.'] },
    ],
  },
  journey: {
    eyebrow: 'journey', title: 'How I got here',
    steps: [
      { tag: 'Professional experience', title: 'Software quality', text: 'Software quality at Banco PAN and Itaú: APIs, integrations and financial systems.' },
      { tag: 'Professional experience', title: 'Data analysis', text: 'Data analysis at Itaú: dashboards and reports.' },
      { tag: 'Current focus · learning', title: 'Backend Java', text: 'Today: building my Java backend foundation.' },
    ],
  },
  focus: {
    eyebrow: 'engineering focus', title: "What I'm building toward",
    areas: [
      { level: 'Primary focus', title: 'Backend Engineering', description: 'Building applications, designing business logic, developing APIs, and understanding the architectural decisions behind reliable software.', topics: ['Java', 'Spring Boot', 'REST APIs', 'SQL', 'Database modeling', 'Object-Oriented Programming', 'Software Architecture'] },
      { level: 'Strong interest', title: 'Data Engineering', description: 'A base in SQL and Python, studying data pipelines and data quality on AWS.', topics: ['Python', 'SQL', 'ETL', 'Data Pipelines', 'Data Quality', 'Apache Kafka'] },
      { level: 'Complementary', title: 'Cloud & Distributed Systems', description: 'Understanding how applications are deployed, monitored, scaled, and maintained in production environments.', topics: ['AWS', 'Docker', 'CI/CD', 'Observability', 'OpenTelemetry', 'Distributed Systems'] },
    ],
  },
  projects: {
    eyebrow: 'projects', title: "Projects I'm working on",
    intro: 'Two projects in planning, one backend and one data. The repositories document scope and architecture.',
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
      { title: 'Currently learning', description: 'Active study', skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'AWS'] },
      { title: 'Professional use', description: 'Used at work', skills: ['Python', 'Postman', 'GitHub Actions', 'SQL', 'Splunk', 'Datadog'] },
      { title: 'Exploring', description: 'Early curiosity', skills: ['Apache Kafka', 'OpenTelemetry'] },
      { title: 'Quality', description: 'Testing background', skills: ['Robot Framework', 'Appium', 'Cypress', 'BDD'] },
    ],
    milestonesTitle: 'Learning & milestones',
    milestones: [
      { name: 'GitHub Foundations', detail: '2025', status: 'completed', label: 'Completed' },
      { name: 'Data Engineering on AWS Learning Plans', detail: '2026', status: 'completed', label: 'Completed' },
      { name: 'AWS Cloud Practitioner', detail: 'Certification study', status: 'in-progress', label: 'In progress' },
      { name: 'AWS She Builds Mentorship Program', detail: '2026', status: 'development', label: 'Professional development' },
    ],
  },
  contact: {
    eyebrow: 'contact', title: "Let's connect",
    text: 'Let\'s talk about backend, data and software engineering.',
    newTab: '(opens in a new tab)',
  },
  footer: 'Java Backend & Data.',
};

export type Content = typeof en;

const pt: Content = {
  htmlLang: 'pt-BR',
  meta: {
    title: 'Beatriz Francelino · Engenheira de Software · Backend Java & Dados',
    description: 'Portfólio de Beatriz Francelino: Backend Java, interesse em Engenharia de Dados e projetos em construção.',
  },
  nav: {
    skip: 'Ir para o conteúdo', label: 'Navegação principal', menu: 'Menu', language: 'Idioma',
    links: { about: 'Sobre', journey: 'Trajetória', focus: 'Foco', projects: 'Projetos', toolkit: 'Ferramentas', contact: 'Contato' },
  },
  hero: {
    role: 'Engenheira de Software · Backend Java & Dados',
    statement: 'Pensando em sistemas, construindo além do esperado.',
    description: 'Construindo minha base em Backend Java, com forte interesse em dados.',
    labels: ['Engenharia Backend', 'Java', 'Engenharia de Dados', 'Cloud'],
    primary: 'Conheça meu trabalho', secondary: 'Vamos conversar',
  },
  about: {
    eyebrow: 'sobre', title: 'O que eu quero construir',
    blocks: [
      { title: 'Backend', text: ['APIs claras, regras de negócio bem modeladas e persistência confiável. Estou aprofundando Java, Spring Boot e SQL.'] },
      { title: 'Dados', text: ['Quero entender o caminho do dado: ingestão, transformação, qualidade e disponibilização.'] },
      { title: 'Como penso', text: ['Penso em falhas, contratos e casos de borda desde o desenho.'] },
    ],
  },
  journey: {
    eyebrow: 'trajetória', title: 'Como cheguei até aqui',
    steps: [
      { tag: 'Experiência profissional', title: 'Qualidade de software', text: 'Qualidade de software no Banco PAN e no Itaú: APIs, integrações e sistemas financeiros.' },
      { tag: 'Experiência profissional', title: 'Análise de dados', text: 'Análise de dados no Itaú: dashboards e relatórios.' },
      { tag: 'Foco atual · em aprendizado', title: 'Backend Java', text: 'Hoje: construindo minha base em Backend Java.' },
    ],
  },
  focus: {
    eyebrow: 'foco em engenharia', title: 'O que estou construindo',
    areas: [
      { level: 'Foco principal', title: 'Engenharia Backend', description: 'Construir aplicações, modelar regras de negócio, desenvolver APIs e entender as decisões de arquitetura por trás de um software confiável.', topics: ['Java', 'Spring Boot', 'APIs REST', 'SQL', 'Modelagem de dados', 'Orientação a Objetos', 'Arquitetura de Software'] },
      { level: 'Forte interesse', title: 'Engenharia de Dados', description: 'Base em SQL e Python, com estudos de pipelines e qualidade de dados na AWS.', topics: ['Python', 'SQL', 'ETL', 'Pipelines de dados', 'Qualidade de dados', 'Apache Kafka'] },
      { level: 'Complementar', title: 'Cloud e Sistemas Distribuídos', description: 'Entender como as aplicações são implantadas, monitoradas, escaladas e mantidas em produção.', topics: ['AWS', 'Docker', 'CI/CD', 'Observabilidade', 'OpenTelemetry', 'Sistemas Distribuídos'] },
    ],
  },
  projects: {
    eyebrow: 'projetos', title: 'Projetos em que estou trabalhando',
    intro: 'Dois projetos em planejamento, um de backend e um de dados. Os repositórios documentam escopo e arquitetura.',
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
      { title: 'Aprendendo agora', description: 'Estudo ativo', skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'AWS'] },
      { title: 'Uso profissional', description: 'No trabalho', skills: ['Python', 'Postman', 'GitHub Actions', 'SQL', 'Splunk', 'Datadog'] },
      { title: 'Explorando', description: 'Primeiros contatos', skills: ['Apache Kafka', 'OpenTelemetry'] },
      { title: 'Qualidade', description: 'Experiência em testes', skills: ['Robot Framework', 'Appium', 'Cypress', 'BDD'] },
    ],
    milestonesTitle: 'Aprendizado e marcos',
    milestones: [
      { name: 'GitHub Foundations', detail: '2025', status: 'completed', label: 'Concluído' },
      { name: 'Data Engineering on AWS Learning Plans', detail: '2026', status: 'completed', label: 'Concluído' },
      { name: 'AWS Cloud Practitioner', detail: 'Estudo para certificação', status: 'in-progress', label: 'Em andamento' },
      { name: 'AWS She Builds Mentorship Program', detail: '2026', status: 'development', label: 'Desenvolvimento profissional' },
    ],
  },
  contact: {
    eyebrow: 'contato', title: 'Vamos conversar',
    text: 'Vamos trocar ideias sobre backend, dados e engenharia de software.',
    newTab: '(abre em nova aba)',
  },
  footer: 'Backend Java & Dados.',
};

export const CONTENT: Record<Language, Content> = { en, pt };
