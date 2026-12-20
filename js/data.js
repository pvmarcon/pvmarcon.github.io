/**
 * Configuração centralizada e bilíngue (PT-BR / EN) do portfólio e blog.
 * - Para editar links pessoais, formação ou experiências: altere PROFILE.
 * - Para publicar um novo texto: crie `posts/<slug>.pt.md` e `posts/<slug>.en.md`
 *   e adicione uma entrada no array POSTS abaixo.
 */

export const PROFILE = {
  handle: 'pvmarcon',
  displayName: 'pedro marcon',
  location: {
    pt: 'Brasil',
    en: 'Brazil',
  },
  // Substitua pelas suas URLs reais quando desejar (deixe null para ocultar o link)
  links: {
    github: 'https://github.com/pvmarcon',
    linkedin: null, // ex: 'https://linkedin.com/in/seu-perfil'
    email: null, // ex: 'mailto:seu-email@dominio.com'
  },
  // Opcional: preencha com sua formação para exibir a seção "education" no about me
  education: {
    pt: null, // ex: 'ciência da computação na ...'
    en: null,
  },
  // Edite ou adicione suas experiências reais abaixo (past: true aplica riscado)
  experiences: {
    pt: [
      {
        role: 'desenvolvimento java e estudos em devops',
        place: 'projetos open-source e homelab linux',
        url: 'https://github.com/pvmarcon',
        past: false,
      },
    ],
    en: [
      {
        role: 'java development and devops',
        place: 'open-source projects & linux homelab',
        url: 'https://github.com/pvmarcon',
        past: false,
      },
    ],
  },
};

export const PROJECTS = [
  {
    id: 'RotaSegura',
    name: 'RotaSegura',
    repoUrl: 'https://github.com/pvmarcon/RotaSegura',
    description: {
      pt: 'rastreamento de transporte escolar com validação de crachá QR (HMAC-SHA256), outbox local em SQLite para operar offline, filas duráveis no RabbitMQ, estado ao vivo no Redis e dashboards Grafana + Loki em 7 containers Docker Compose',
      en: 'school bus tracking system with HMAC-SHA256 QR badge validation, local SQLite outbox for offline resilience, durable RabbitMQ queues, Redis live state, and provisioned Grafana + Loki dashboards across 7 Docker Compose containers',
    },
  },
  {
    id: 'cam',
    name: 'cam',
    repoUrl: 'https://github.com/pvmarcon/cam',
    description: {
      pt: 'cliente 100% local para câmeras IP V360 Pro sem dependência de nuvem — daemon em Go (~10 MB em imagem Docker FROM scratch) falando protocolo PPCS UDP na LAN, mux H.264 para fMP4 sem FFmpeg e APK Android nativo gerado via GitHub Actions',
      en: 'local-only client for V360 Pro IP cameras with no cloud dependency — Go daemon (~10 MB FROM scratch Docker image) speaking PPCS UDP over LAN, pure Go H.264 to fMP4 muxing without FFmpeg, and automated Android APK builds on GitHub Actions',
    },
  },
  {
    id: 'cabeleleila',
    name: 'cabeleleila',
    repoUrl: 'https://github.com/pvmarcon/cabeleleila',
    description: {
      pt: 'sistema web de agendamento de serviços construído com Java 17, Spring Boot 4, Spring MVC, Spring Data JPA, Spring Security, Bean Validation e contrato OpenAPI 3.1',
      en: 'service scheduling web application built with Java 17, Spring Boot 4, Spring MVC, Spring Data JPA, Spring Security, Bean Validation, and OpenAPI 3.1 contracts',
    },
  },
  {
    id: 'MoodleTracker',
    name: 'MoodleTracker',
    repoUrl: 'https://github.com/pvmarcon/MoodleTracker',
    description: {
      pt: 'CLI e pipeline em Python 3.12 que coleta materiais do Moodle (PDF, PPTX, HTML), exporta notas em Markdown e indexa embeddings no PostgreSQL 16 + pgvector (índice HNSW) rodando via Docker Compose',
      en: 'Python 3.12 CLI and ingestion pipeline that parses Moodle files (PDF, PPTX, HTML), exports partitioned Markdown notes, and indexes embeddings in PostgreSQL 16 + pgvector (HNSW) via Docker Compose',
    },
  },
  {
    id: 'axis',
    name: 'axis',
    repoUrl: 'https://github.com/pvmarcon/axis',
    description: {
      pt: 'hub pessoal self-hosted de estudos (notas, PDFs, prazos e revisão espaçada) unindo backend Go + SQLite em modo WAL e frontend React em um único container Docker multi-stage',
      en: 'self-hosted personal study hub (notes, PDFs, deadlines, spaced repetition) combining a Go + SQLite (WAL mode) backend and React frontend in a single multi-stage Docker container',
    },
  },
];

export const STACK_LAYERS = [
  {
    index: '01',
    key: 'linux',
    accent: 'linux',
    title: {
      pt: 'linux & sistema',
      en: 'linux & system',
    },
    items: [
      { name: 'Linux', icon: 'linux', tone: 'linux' },
      { name: 'Bash / Shell', icon: 'bash', tone: 'linux' },
      { name: 'TCP / UDP & LAN', icon: 'network', tone: 'neutral' },
      { name: 'systemd', icon: 'systemd', tone: 'neutral' },
      { name: 'SSH', icon: 'ssh', tone: 'neutral' },
    ],
  },
  {
    index: '02',
    key: 'java',
    accent: 'java',
    title: {
      pt: 'java & backend',
      en: 'java & backend',
    },
    items: [
      { name: 'Java 17+', icon: 'java', tone: 'java' },
      { name: 'Spring Boot 4', icon: 'spring', tone: 'linux' },
      { name: 'Spring Security', icon: 'security', tone: 'linux' },
      { name: 'Spring Data JPA', icon: 'postgres', tone: 'java' },
      { name: 'Maven', icon: 'maven', tone: 'java' },
      { name: 'OpenAPI 3.1', icon: 'openapi', tone: 'neutral' },
      { name: 'Go', icon: 'go', tone: 'cyan' },
      { name: 'Python / FastAPI', icon: 'python', tone: 'cyan' },
    ],
  },
  {
    index: '03',
    key: 'containers',
    accent: 'linux',
    title: {
      pt: 'containers & ci/cd',
      en: 'containers & ci/cd',
    },
    items: [
      { name: 'Docker', icon: 'docker', tone: 'cyan' },
      { name: 'Docker Compose', icon: 'compose', tone: 'cyan' },
      { name: 'GitHub Actions', icon: 'actions', tone: 'linux' },
      { name: 'Git', icon: 'git', tone: 'java' },
    ],
  },
  {
    index: '04',
    key: 'data',
    accent: 'linux',
    title: {
      pt: 'dados, filas & observabilidade',
      en: 'data, queues & observability',
    },
    items: [
      { name: 'PostgreSQL / pgvector', icon: 'postgres', tone: 'cyan' },
      { name: 'Redis', icon: 'redis', tone: 'red' },
      { name: 'RabbitMQ', icon: 'rabbitmq', tone: 'java' },
      { name: 'SQLite (WAL)', icon: 'sqlite', tone: 'neutral' },
      { name: 'Grafana', icon: 'grafana', tone: 'java' },
      { name: 'Loki', icon: 'loki', tone: 'java' },
    ],
  },
];

export const POSTS = [
  {
    slug: 'outbox-rabbitmq-observabilidade',
    publishedAt: '2026-12-20',
    readTime: { pt: '8 min', en: '8 min' },
    tags: ['architecture', 'rabbitmq', 'docker', 'observability'],
    title: {
      pt: 'Outbox local com SQLite, RabbitMQ e Grafana + Loki no Docker Compose',
      en: 'Local SQLite Outbox, RabbitMQ, and Grafana + Loki in Docker Compose',
    },
    summary: {
      pt: 'Como desacoplar a gravação de eventos críticos usando SQLite em modo WAL, fila durável no RabbitMQ e observabilidade provisionada como código.',
      en: 'How to decouple critical write paths using SQLite WAL mode, a durable RabbitMQ queue, and observability provisioned as code.',
    },
  },
  {
    slug: 'go-docker-from-scratch',
    publishedAt: '2026-12-15',
    readTime: { pt: '7 min', en: '7 min' },
    tags: ['docker', 'linux', 'go', 'networking'],
    title: {
      pt: 'Empacotando um daemon Go em Docker FROM scratch (~10 MB) com broadcast UDP na LAN',
      en: 'Packaging a Go daemon in Docker FROM scratch (~10 MB) with LAN UDP broadcast',
    },
    summary: {
      pt: 'Compilação estática sem CGO, endurecimento de container (read_only, non-root), network_mode: host para descoberta UDP e CI no GitHub Actions.',
      en: 'CGO-free static compilation, container hardening (read_only, non-root), network_mode: host for UDP discovery, and GitHub Actions CI.',
    },
  },
  {
    slug: 'homelab-linux-devops-java',
    publishedAt: '2026-12-08',
    readTime: { pt: '7 min', en: '7 min' },
    tags: ['homelab', 'linux', 'devops', 'java'],
    title: {
      pt: 'Operando aplicações Java / Spring Boot e serviços self-hosted em um homelab Linux',
      en: 'Operating Java / Spring Boot apps and self-hosted services on a Linux homelab',
    },
    summary: {
      pt: 'Limites de memória da JVM sob cgroups, pools do HikariCP, configuração via variáveis de ambiente, rotação de logs e healthchecks no Docker Compose.',
      en: 'JVM memory sizing under cgroups, HikariCP pool limits, environment-driven config, log rotation, and healthchecks in Docker Compose.',
    },
  },
];

export const I18N = {
  pt: {
    pageTitle: 'pedro marcon',
    metaDescription:
      'Portfólio e textos técnicos de Pedro Marcon (pvmarcon) sobre DevOps, Linux, Java / Spring Boot, arquitetura de software e homelab.',
    nav: {
      home: 'home',
      about: 'about',
      writing: 'writing',
      menuLabel: 'abrir menu',
    },
    home: {
      p1Prefix: 'desenvolvedor focado em ',
      p1Highlight1: 'devops',
      p1Mid: ' e ',
      p1Highlight2: 'java',
      p1Mid2: ', entusiasta de linux e open source. escrevo backends com spring boot, empacoto serviços em docker e mantenho meus projetos no ',
      p1LinkText: 'github',
      p1Suffix: '.',
      p2: 'sou apaixonado por homelab, música, arquitetura de software, linux e construir ferramentas self-hosted.',
      artCaption: 'flammarion engraving (paris, 1888)',
      artAlt: 'Xilogravura histórica de Flammarion (Paris, 1888) retratando um estudioso espiando além da borda do firmamento para observar a mecânica do cosmos',
    },
    about: {
      title: 'about me',
      linksTitle: 'links',
      whoTitle: 'who am i?',
      whoBody:
        'desenvolvedor focado em java (spring boot) e devops, curioso por entender como sistemas funcionam abaixo do framework — processos no linux, redes tcp/udp, filas, bancos de dados e containers. mantenho um homelab linux para testar serviços self-hosted e monitoramento na prática, estudo arquitetura de software e ouço bastante música enquanto programo.',
      stackTitle: 'stack',
      educationTitle: 'education',
      expTitle: 'experiences',
      projectsTitle: 'projects',
    },
    writing: {
      title: 'writing',
      intro: 'Escrevo artigos técnicos sobre arquitetura de software, DevOps, Linux, Java e homelab:',
      publishedAt: 'Published at',
      clearTag: 'limpar filtro',
      filteredBy: 'tag:',
      backLink: '← voltar para writing',
      loading: 'carregando...',
      notFoundTitle: 'artigo não encontrado',
      notFoundBody: 'Não foi possível localizar esse texto. Volte para a lista de publicações.',
    },
  },
  en: {
    pageTitle: 'pedro marcon',
    metaDescription:
      'Portfolio and technical articles by Pedro Marcon (pvmarcon) on DevOps, Linux, Java / Spring Boot, software architecture, and homelabs.',
    nav: {
      home: 'home',
      about: 'about',
      writing: 'writing',
      menuLabel: 'open menu',
    },
    home: {
      p1Prefix: 'developer focused on ',
      p1Highlight1: 'devops',
      p1Mid: ' and ',
      p1Highlight2: 'java',
      p1Mid2: ', linux and open source enthusiast. i write spring boot backends, package services with docker, and publish my projects on ',
      p1LinkText: 'github',
      p1Suffix: '.',
      p2: 'i really love homelabs, music, software architecture, linux and building self-hosted tools.',
      artCaption: 'flammarion engraving (paris, 1888)',
      artAlt: 'Historical 1888 Flammarion woodcut engraving depicting a scholar peering past the edge of the sky into the hidden mechanics of the universe',
    },
    about: {
      title: 'about me',
      linksTitle: 'links',
      whoTitle: 'who am i?',
      whoBody:
        'a developer focused on java (spring boot) and devops who enjoys understanding how systems behave beneath the framework — linux processes, tcp/udp networking, queues, databases, and containers. i run a linux homelab to test self-hosted services and monitoring for real, study software architecture, and listen to a lot of music while coding.',
      stackTitle: 'stack',
      educationTitle: 'education',
      expTitle: 'experiences',
      projectsTitle: 'projects',
    },
    writing: {
      title: 'writing',
      intro: 'Technical articles on software architecture, DevOps, Linux, Java, and homelabs:',
      publishedAt: 'Published at',
      clearTag: 'clear filter',
      filteredBy: 'tag:',
      backLink: '← back to writing',
      loading: 'loading...',
      notFoundTitle: 'post not found',
      notFoundBody: 'Could not find the requested post. Go back to the writing index.',
    },
  },
};
