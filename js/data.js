/**
 * Configuração centralizada e bilíngue (PT-BR / EN) do portfólio e blog.
 * - Para editar links pessoais ou experiências: altere PROFILE.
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
  // Edite ou adicione suas experiências reais abaixo (past: true aplica riscado)
  experiences: {
    pt: [
      {
        role: 'desenvolvimento java e estudos em devops',
        place: 'projetos open-source e homelab linux',
        period: 'atual',
        past: false,
      },
    ],
    en: [
      {
        role: 'java development and devops studies',
        place: 'open-source projects and linux homelab',
        period: 'present',
        past: false,
      },
    ],
  },
};

export const PROJECTS = [
  {
    id: 'RotaSegura',
    index: '01',
    name: 'RotaSegura',
    repoUrl: 'https://github.com/pvmarcon/RotaSegura',
    categories: ['devops', 'automation'],
    accent: 'linux',
    role: {
      pt: 'docker compose · mensageria · observabilidade',
      en: 'docker compose · messaging · observability',
    },
    summary: {
      pt: 'sistema de rastreamento de transporte escolar com leitura de crachá QR, outbox local em sqlite para operar offline, filas no rabbitmq e monitoramento com grafana + loki.',
      en: 'school bus tracking system with QR badge scanning, local sqlite outbox for offline resilience, rabbitmq queues, and grafana + loki monitoring.',
    },
    highlights: {
      pt: [
        '7 containers no docker compose: fastapi, worker, postgres, rabbitmq, redis, grafana e loki',
        'dashboards e datasources do grafana provisionados via arquivos yaml no repositório',
        'gravação local em sqlite (outbox) antes de publicar na fila student_events do rabbitmq',
        'estado das viagens e anti-replay dos tokens HMAC-SHA256 mantidos no redis',
      ],
      en: [
        '7 services in docker compose: fastapi, worker, postgres, rabbitmq, redis, grafana, and loki',
        'grafana dashboards and datasources provisioned via yaml files in the repo',
        'local sqlite outbox write before publishing to the student_events rabbitmq queue',
        'live trip state and HMAC-SHA256 token anti-replay stored in redis',
      ],
    },
    stack: ['Docker Compose', 'RabbitMQ', 'Redis', 'PostgreSQL', 'Grafana', 'Loki', 'FastAPI'],
  },
  {
    id: 'cam',
    index: '02',
    name: 'cam',
    repoUrl: 'https://github.com/pvmarcon/cam',
    categories: ['devops', 'systems'],
    accent: 'linux',
    role: {
      pt: 'go · docker from scratch · redes udp · ci/cd',
      en: 'go · docker from scratch · udp networking · ci/cd',
    },
    summary: {
      pt: 'cliente local para câmeras IP V360 Pro sem nuvem. fala protocolo PPCS UDP direto na LAN, faz mux de H.264 para fMP4 em Go puro (~10 MB) e gera APK Android via GitHub Actions.',
      en: 'local client for V360 Pro IP cameras with no cloud dependency. speaks PPCS UDP directly over LAN, muxes H.264 to fMP4 in pure Go (~10 MB), and builds an Android APK via GitHub Actions.',
    },
    highlights: {
      pt: [
        'binário estático em go compilado com CGO_ENABLED=0 e empacotado em imagem FROM scratch (~10 MB)',
        'descoberta LAN por broadcast UDP na porta 32108 usando network_mode: host no linux',
        'github actions rodando go test -race, build do binário linux, checagem da imagem docker e release do apk',
        'app android nativo em kotlin com decodificação via MediaCodec (~1.5 MB com R8)',
      ],
      en: [
        'static go binary built with CGO_ENABLED=0 and packaged into a FROM scratch image (~10 MB)',
        'LAN discovery via UDP broadcast on port 32108 using network_mode: host on linux',
        'github actions running go test -race, static linux build, docker image check, and apk release',
        'native kotlin android app decoding H.264 via MediaCodec (~1.5 MB with R8)',
      ],
    },
    stack: ['Go', 'Docker scratch', 'GitHub Actions', 'UDP', 'Docker Compose', 'Kotlin'],
  },
  {
    id: 'cabeleleila',
    index: '03',
    name: 'cabeleleila',
    repoUrl: 'https://github.com/pvmarcon/cabeleleila',
    categories: ['java'],
    accent: 'java',
    role: {
      pt: 'java 17 · spring boot 4 · spring security · jpa',
      en: 'java 17 · spring boot 4 · spring security · jpa',
    },
    summary: {
      pt: 'aplicação web de agendamento de serviços escrita em java 17 e spring boot 4, com spring security, bean validation, spring data jpa e documentação openapi 3.1.',
      en: 'service scheduling web application built with java 17 and spring boot 4, using spring security, bean validation, spring data jpa, and openapi 3.1 docs.',
    },
    highlights: {
      pt: [
        'java 17, spring boot 4.1.1, spring mvc, spring data jpa e spring security',
        'contrato da API documentado automaticamente via springdoc openapi 3.1 (swagger ui)',
        'maven wrapper (./mvnw) com testes usando H2 em memória e persistência em arquivo no dev local',
        'organização em camadas separando controllers, services, repositories, DTOs e validações',
      ],
      en: [
        'java 17, spring boot 4.1.1, spring mvc, spring data jpa, and spring security',
        'API contract automatically generated with springdoc openapi 3.1 (swagger ui)',
        'maven wrapper (./mvnw) with in-memory H2 tests and file-backed H2 for local dev',
        'layered layout separating controllers, services, repositories, DTOs, and validation',
      ],
    },
    stack: ['Java 17', 'Spring Boot 4', 'Spring Security', 'JPA', 'OpenAPI 3.1', 'Maven'],
  },
  {
    id: 'MoodleTracker',
    index: '04',
    name: 'MoodleTracker',
    repoUrl: 'https://github.com/pvmarcon/MoodleTracker',
    categories: ['devops', 'automation'],
    accent: 'linux',
    role: {
      pt: 'python 3.12 · postgres pgvector · cli',
      en: 'python 3.12 · postgres pgvector · cli',
    },
    summary: {
      pt: 'coletor e indexador em python que lê materiais do moodle (pdf, pptx, html), gera notas em markdown e indexa embeddings no postgresql 16 com pgvector.',
      en: 'python collector and indexer that parses moodle files (pdf, pptx, html), generates markdown notes, and indexes embeddings in postgresql 16 with pgvector.',
    },
    highlights: {
      pt: [
        'postgresql 16 + extensão pgvector (índice HNSW) rodando via docker compose',
        'CLI com subcomandos separados (db init, run, serve) e scheduler interno',
        'exportação em markdown com frontmatter YAML pronta para obsidian ou git',
        'API HTTP, interface web escura e suíte de testes automatizados',
      ],
      en: [
        'postgresql 16 + pgvector extension (HNSW index) running via docker compose',
        'CLI with separate subcommands (db init, run, serve) and built-in scheduler',
        'markdown output with YAML frontmatter ready for obsidian or git',
        'HTTP API, dark web UI, and automated test suite',
      ],
    },
    stack: ['Docker Compose', 'PostgreSQL 16', 'pgvector', 'Python 3.12', 'CLI'],
  },
  {
    id: 'axis',
    index: '05',
    name: 'axis',
    repoUrl: 'https://github.com/pvmarcon/axis',
    categories: ['devops', 'systems'],
    accent: 'linux',
    role: {
      pt: 'go · sqlite wal · container único · self-hosted',
      en: 'go · sqlite wal · single container · self-hosted',
    },
    summary: {
      pt: 'hub pessoal de estudos (notas, pdfs, prazos e revisão espaçada) com backend em go + sqlite em modo WAL e frontend react, empacotado em um único container docker.',
      en: 'personal study hub (notes, pdfs, deadlines, spaced repetition) with a go + sqlite (WAL mode) backend and react frontend bundled into a single docker container.',
    },
    highlights: {
      pt: [
        'dockerfile multi-stage empacotando o build do frontend e o binário go no mesmo container',
        'sqlite sem CGO (modernc.org/sqlite em modo WAL) com volume persistente em /data',
        'streaming HTTP de arquivos PDF e workflow de build android no github actions',
        'sobe localmente ou em servidor linux com um único docker compose up --build -d',
      ],
      en: [
        'multi-stage dockerfile bundling both the frontend build and go binary into one container',
        'CGO-free sqlite (modernc.org/sqlite in WAL mode) backed by a persistent /data volume',
        'HTTP PDF streaming and android build workflow on github actions',
        'runs locally or on a linux host with a single docker compose up --build -d',
      ],
    },
    stack: ['Docker', 'Go', 'SQLite WAL', 'GitHub Actions', 'TypeScript'],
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
    readTime: { pt: '4 min', en: '4 min' },
    tags: ['architecture', 'rabbitmq', 'docker', 'observability'],
    title: {
      pt: 'Outbox local com SQLite, RabbitMQ e Grafana + Loki no Docker Compose',
      en: 'Local SQLite Outbox, RabbitMQ, and Grafana + Loki in Docker Compose',
    },
    summary: {
      pt: 'Notas sobre como desacoplei a gravação de eventos de embarque no RotaSegura usando SQLite, fila durável no RabbitMQ e dashboards provisionados.',
      en: 'Notes on how I decoupled boarding event writes in RotaSegura using SQLite, a durable RabbitMQ queue, and provisioned Grafana dashboards.',
    },
  },
  {
    slug: 'go-docker-from-scratch',
    publishedAt: '2026-12-15',
    readTime: { pt: '3 min', en: '3 min' },
    tags: ['docker', 'linux', 'go', 'networking'],
    title: {
      pt: 'Empacotando um daemon Go em Docker FROM scratch (~10 MB)',
      en: 'Packaging a Go daemon in Docker FROM scratch (~10 MB)',
    },
    summary: {
      pt: 'Cross-compile estático com CGO_ENABLED=0, por que usar network_mode: host para broadcast UDP na LAN e o setup de CI no GitHub Actions.',
      en: 'Static cross-compilation with CGO_ENABLED=0, why UDP LAN broadcast needs network_mode: host on Linux, and the GitHub Actions CI setup.',
    },
  },
  {
    slug: 'homelab-linux-devops-java',
    publishedAt: '2026-12-08',
    readTime: { pt: '3 min', en: '3 min' },
    tags: ['homelab', 'linux', 'devops', 'java'],
    title: {
      pt: 'O que manter um homelab Linux ensina na prática sobre backend e DevOps',
      en: 'What running a Linux homelab actually teaches about backend and DevOps',
    },
    summary: {
      pt: 'Memória da JVM em container, volumes, redes locais e por que rodar seus próprios serviços muda a forma como você configura código.',
      en: 'JVM memory inside containers, persistent volumes, local networking, and why operating your own services changes how you write backend code.',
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
      artCaption: 'ordem, geometria e silêncio',
      artAlt: 'Gravura monocromática em bico de pena mostrando um poliedro geométrico envolvido por uma faixa de Möbius sobre um arco de pedra antigo entre árvores à noite',
    },
    about: {
      title: 'about me',
      linksTitle: 'links',
      whoTitle: 'quem sou?',
      whoP1:
        'desenvolvedor focado em java (spring boot) e devops. gosto de entender como as coisas funcionam de verdade abaixo do framework: processos no linux, redes tcp/udp, filas, bancos de dados e containers.',
      whoP2:
        'no tempo livre mexo no meu homelab linux rodando serviços self-hosted com docker compose, estudo arquitetura de software, leio documentação de infra e ouço bastante música enquanto programo.',
      stackTitle: 'stack & ferramentas',
      projectsTitle: 'projetos',
      expTitle: 'experiências',
      filters: {
        all: 'todos',
        devops: 'devops & infra',
        java: 'java & spring',
        systems: 'go & sistemas',
        automation: 'automação',
      },
      expandBtn: 'detalhes técnicos',
      collapseBtn: 'ocultar detalhes',
      repoLink: 'repositório ↗',
    },
    writing: {
      title: 'writing',
      intro: 'Escrevo notas técnicas sobre arquitetura de software, DevOps, Linux, Java e homelab:',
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
      'Portfolio and technical notes by Pedro Marcon (pvmarcon) on DevOps, Linux, Java / Spring Boot, software architecture, and homelabs.',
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
      artCaption: 'order, geometry and silence',
      artAlt: 'Monochrome pen-and-ink engraving showing a geometric polyhedron wrapped in a Möbius ribbon above an ancient stone archway surrounded by trees at night',
    },
    about: {
      title: 'about me',
      linksTitle: 'links',
      whoTitle: 'who am i?',
      whoP1:
        'a developer focused on java (spring boot) and devops. i like knowing how things actually behave beneath the framework: linux processes, tcp/udp networking, message queues, databases, and containers.',
      whoP2:
        'outside work, i spend time on my linux homelab running self-hosted services via docker compose, studying software architecture, reading infrastructure docs, and listening to music while writing code.',
      stackTitle: 'stack & tools',
      projectsTitle: 'projects',
      expTitle: 'experiences',
      filters: {
        all: 'all',
        devops: 'devops & infra',
        java: 'java & spring',
        systems: 'go & systems',
        automation: 'automation',
      },
      expandBtn: 'technical details',
      collapseBtn: 'hide details',
      repoLink: 'repository ↗',
    },
    writing: {
      title: 'writing',
      intro: 'Technical notes on software architecture, DevOps, Linux, Java, and homelabs:',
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
