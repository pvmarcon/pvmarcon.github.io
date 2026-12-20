/**
 * Configuração centralizada e bilíngue (PT-BR / EN) do portfólio e blog.
 * - Para editar links pessoais ou experiências: altere PROFILE.
 * - Para adicionar um novo post no blog: crie `posts/<slug>.pt.md` e `posts/<slug>.en.md`
 *   e adicione uma entrada no array POSTS abaixo.
 */

export const PROFILE = {
  handle: 'pvmarcon',
  displayName: 'pedro marcon',
  hostname: 'linux',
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
  // Edite ou adicione suas experiências reais abaixo (past: true aplica texto riscado)
  experiences: {
    pt: [
      {
        role: 'desenvolvimento java & estudos de engenharia devops',
        place: 'projetos open-source & homelab linux',
        period: 'atual',
        past: false,
      },
    ],
    en: [
      {
        role: 'java development & devops engineering',
        place: 'open-source projects & linux homelab',
        period: 'present',
        past: false,
      },
    ],
  },
};

export const PRINCIPLES = {
  pt: [
    {
      title: 'entender abaixo da abstração',
      body: 'frameworks aceleram entregas, mas entender redes TCP/UDP, processos Linux, memória da JVM e filas evita diagnósticos no escuro quando algo falha.',
    },
    {
      title: 'infraestrutura reproduzível',
      body: 'se um serviço exige passos manuais ocultos para subir, ele está frágil. Docker multi-stage, Compose declarativo e CI automatizado são linha de base.',
    },
    {
      title: 'observabilidade desde o início',
      body: 'logs centralizados, métricas e dashboards provisionados como código fazem parte da arquitetura, não de um remendo pós-incidente.',
    },
    {
      title: 'simplicidade e baixo acoplamento',
      body: 'arquitetura boa reduz carga cognitiva: contratos claros, fronteiras bem definidas entre domínio e infraestrutura e o mínimo de dependências móveis.',
    },
  ],
  en: [
    {
      title: 'understand beneath the abstraction',
      body: 'frameworks accelerate delivery, yet knowing TCP/UDP networking, Linux processes, JVM memory, and queues prevents guessing in the dark when systems fail.',
    },
    {
      title: 'reproducible infrastructure',
      body: 'if a service relies on hidden manual steps to boot, it is fragile. Multi-stage Dockerfiles, declarative Compose stacks, and automated CI are baseline habits.',
    },
    {
      title: 'observability from day one',
      body: 'centralized logs, metrics, and dashboards provisioned as code belong in the architecture itself, not as an afterthought following an outage.',
    },
    {
      title: 'simplicity and low coupling',
      body: 'good software architecture lowers cognitive load: explicit contracts, clear boundaries between domain and infrastructure, and minimal moving parts.',
    },
  ],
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
      pt: 'DevOps · Arquitetura Distribuída · Observabilidade',
      en: 'DevOps · Distributed Architecture · Observability',
    },
    summary: {
      pt: 'Plataforma de rastreamento escolar orientada a eventos, com persistência offline-first (Outbox), mensageria assíncrona e stack completa de observabilidade containerizada.',
      en: 'Event-driven school bus tracking platform featuring offline-first persistence (Outbox), async messaging, and a full containerized observability stack.',
    },
    highlights: {
      pt: [
        'Orquestração multi-container com Docker Compose rodando 7 serviços integrados (API, Worker, PostgreSQL, RabbitMQ, Redis, Grafana e Loki)',
        'Dashboards do Grafana e datasources provisionados como código (IaC) com agregação de logs via Loki',
        'Padrão Outbox local em SQLite + fila durável no RabbitMQ garantindo zero perda de embarques mesmo offline',
        'Estado ao vivo e anti-replay de crachás QR (HMAC-SHA256) no Redis, além de gerador de carga integrado',
      ],
      en: [
        'Multi-container Docker Compose orchestration running 7 integrated services (API, Worker, PostgreSQL, RabbitMQ, Redis, Grafana, and Loki)',
        'Grafana dashboards and datasources provisioned as code (IaC) paired with Loki log aggregation',
        'Local SQLite Outbox pattern + durable RabbitMQ queue ensuring zero lost boarding events even offline',
        'Real-time state and HMAC-SHA256 QR anti-replay in Redis, plus built-in load testing generator',
      ],
    },
    stack: ['Docker Compose', 'RabbitMQ', 'Redis', 'PostgreSQL', 'Grafana', 'Loki', 'FastAPI', 'Outbox'],
  },
  {
    id: 'cam',
    index: '02',
    name: 'cam',
    repoUrl: 'https://github.com/pvmarcon/cam',
    categories: ['devops', 'systems'],
    accent: 'linux',
    role: {
      pt: 'Linux & Redes · Containers Enxutos · CI/CD',
      en: 'Linux & Networking · Minimal Containers · CI/CD',
    },
    summary: {
      pt: 'Daemon ultra-leve em Go (binário único ~10 MB, zero FFmpeg) para câmeras IP via protocolo UDP PPCS em rede local, empacotado em container FROM scratch com CI/CD completo.',
      en: 'Ultra-lightweight Go daemon (~10 MB single binary, zero FFmpeg) speaking local-LAN PPCS UDP directly to IP cameras, shipped in a FROM scratch container with full CI/CD.',
    },
    highlights: {
      pt: [
        'Esteira GitHub Actions com testes concorrentes (go test -race), cross-compile estático Linux (CGO_ENABLED=0) e verificação de build Docker',
        'Imagem Docker minimalista FROM scratch (~10 MB) configurada com network_mode: host para broadcast UDP na porta 32108',
        'Muxer H.264 → fMP4 puro em Go (MSE no navegador) e áudio bidirecional G.711A sem dependência de nuvem',
        'Release automatizado de APK Android nativo (Kotlin + MediaCodec) minificado via R8 (~1.5 MB)',
      ],
      en: [
        'GitHub Actions CI/CD running race-detector tests (go test -race), static Linux cross-compilation (CGO_ENABLED=0), and Docker build verification',
        'Minimal FROM scratch Docker image (~10 MB) using network_mode: host for LAN UDP broadcast discovery on port 32108',
        'Pure Go H.264 → fMP4 muxer (browser MSE) and G.711A two-way audio with zero cloud dependency',
        'Automated release pipeline building a native Kotlin Android APK (MediaCodec, R8-minified ~1.5 MB)',
      ],
    },
    stack: ['Go', 'Docker scratch', 'GitHub Actions', 'Linux UDP', 'Docker Compose', 'Kotlin'],
  },
  {
    id: 'cabeleleila',
    index: '03',
    name: 'cabeleleila',
    repoUrl: 'https://github.com/pvmarcon/cabeleleila',
    categories: ['java'],
    accent: 'java',
    role: {
      pt: 'Java 17 · Spring Boot 4 · API REST & Segurança',
      en: 'Java 17 · Spring Boot 4 · REST API & Security',
    },
    summary: {
      pt: 'Sistema de agendamentos em Java 17 e Spring Boot 4 com arquitetura em camadas, autenticação via Spring Security, validações declarativas e contrato OpenAPI 3.1.',
      en: 'Scheduling web system built with Java 17 and Spring Boot 4 featuring layered architecture, Spring Security authentication, Bean Validation, and OpenAPI 3.1 contracts.',
    },
    highlights: {
      pt: [
        'Stack Java moderna: Java 17, Spring Boot 4.1.1, Spring MVC, Spring Data JPA e Spring Security',
        'Documentação interativa de endpoints gerada automaticamente com springdoc OpenAPI 3.1 (Swagger UI)',
        'Build reproduzível via Maven Wrapper (./mvnw) com testes automatizados usando banco H2 isolado em memória',
        'Separação clara de responsabilidades (controllers, services, repositories, DTOs e regras de negócio)',
      ],
      en: [
        'Modern Java stack: Java 17, Spring Boot 4.1.1, Spring MVC, Spring Data JPA, and Spring Security',
        'Interactive API contract automatically generated via springdoc OpenAPI 3.1 (Swagger UI)',
        'Reproducible Maven Wrapper (./mvnw) builds with automated tests backed by an isolated in-memory H2 database',
        'Clean layered separation across controllers, services, repositories, DTOs, and domain rules',
      ],
    },
    stack: ['Java 17', 'Spring Boot 4', 'Spring Security', 'Spring Data JPA', 'OpenAPI 3.1', 'Maven'],
  },
  {
    id: 'MoodleTracker',
    index: '04',
    name: 'MoodleTracker',
    repoUrl: 'https://github.com/pvmarcon/MoodleTracker',
    categories: ['devops', 'automation'],
    accent: 'linux',
    role: {
      pt: 'Pipelines · PostgreSQL pgvector · Automação',
      en: 'Pipelines · PostgreSQL pgvector · Automation',
    },
    summary: {
      pt: 'Pipeline automatizado de ingestão e indexação semântica (RAG) que monitora disciplinas do Moodle, gera base em Markdown e indexa vetores em PostgreSQL 16 + pgvector.',
      en: 'Automated ingestion and semantic indexing (RAG) pipeline that monitors Moodle courses, exports a Markdown knowledge base, and indexes vectors in PostgreSQL 16 + pgvector.',
    },
    highlights: {
      pt: [
        'Banco vetorial containerizado com Docker Compose rodando PostgreSQL 16 + extensão pgvector e índice HNSW',
        'CLI própria (moodletracker) com etapas desacopladas: db init, run, scheduler e API HTTP + UI dark',
        'Parsers para PDF, PPTX e HTML com saída particionada em Markdown compatível com Git/Obsidian',
        'Arquitetura extensível documentada (docs/ARCHITECTURE.md) com suíte de testes automatizados',
      ],
      en: [
        'Containerized vector database via Docker Compose running PostgreSQL 16 + pgvector extension with HNSW index',
        'Dedicated CLI (moodletracker) with decoupled stages: db init, run, scheduler, HTTP API, and dark UI',
        'PDF, PPTX, and HTML parsers generating Git/Obsidian-ready partitioned Markdown notes',
        'Documented extensible architecture (docs/ARCHITECTURE.md) backed by an automated test suite',
      ],
    },
    stack: ['Docker Compose', 'PostgreSQL 16', 'pgvector', 'Python 3.12', 'CLI', 'RAG Pipeline'],
  },
  {
    id: 'axis',
    index: '05',
    name: 'axis',
    repoUrl: 'https://github.com/pvmarcon/axis',
    categories: ['devops', 'systems'],
    accent: 'linux',
    role: {
      pt: 'Self-Hosted · Single Container Docker · Go + CI',
      en: 'Self-Hosted · Single Docker Container · Go + CI',
    },
    summary: {
      pt: 'Hub pessoal multiplataforma self-hosted empacotado em um único container Docker multi-stage com backend Go + SQLite (modo WAL) e build automatizado via GitHub Actions.',
      en: 'Self-hosted cross-platform personal hub packaged into a single multi-stage Docker container with a Go + SQLite (WAL mode) backend and GitHub Actions build automation.',
    },
    highlights: {
      pt: [
        'Build multi-stage em Dockerfile único unificando frontend React/TS e binário Go com persistência em volume Docker',
        'Backend Go sem CGO (modernc.org/sqlite em modo WAL) com streaming HTTP de arquivos PDF',
        'Workflow de CI no GitHub Actions (build-android.yml) para empacotamento mobile via Capacitor',
        'Operação 100% self-hosted com um único comando docker compose up --build -d',
      ],
      en: [
        'Single multi-stage Dockerfile bundling the React/TS frontend and Go binary with persistent Docker volume storage',
        'CGO-free Go backend (modernc.org/sqlite in WAL mode) with HTTP PDF streaming',
        'GitHub Actions CI workflow (build-android.yml) automating Capacitor mobile builds',
        '100% self-hosted deployment via a single docker compose up --build -d command',
      ],
    },
    stack: ['Docker', 'Go', 'SQLite WAL', 'GitHub Actions', 'TypeScript', 'Self-Hosted'],
  },
];

export const STACK_LAYERS = [
  {
    index: '01',
    key: 'linux',
    accent: 'linux',
    title: {
      pt: 'linux & sistemas',
      en: 'linux & systems',
    },
    subtitle: {
      pt: 'base operacional, redes e linha de comando',
      en: 'operating system foundation, networking & cli',
    },
    items: [
      'Linux (Ubuntu / Debian / Alpine)',
      'Bash & Shell Scripting',
      'Redes (TCP/UDP, DNS, HTTP, LAN)',
      'systemd & Processos',
      'SSH & Automação de Ambiente',
    ],
  },
  {
    index: '02',
    key: 'java',
    accent: 'java',
    title: {
      pt: 'java & engenharia backend',
      en: 'java & backend engineering',
    },
    subtitle: {
      pt: 'apis resilientes, tipagem forte e serviços enxutos',
      en: 'resilient apis, strong typing & lean services',
    },
    items: [
      'Java 17+',
      'Spring Boot 4',
      'Spring MVC & Data JPA',
      'Spring Security & Bean Validation',
      'Maven / OpenAPI 3.1 (Swagger)',
      'Go (net/http, binários estáticos)',
      'Python (FastAPI & CLIs)',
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
    subtitle: {
      pt: 'build reproduzível, entrega contínua e automação',
      en: 'reproducible builds, continuous delivery & automation',
    },
    items: [
      'Docker (multi-stage & FROM scratch)',
      'Docker Compose (orquestração multi-serviço)',
      'GitHub Actions (CI/CD & Releases)',
      'GitHub Pages (OIDC deploy)',
      'Git & Fluxo de Branches/PRs',
    ],
  },
  {
    index: '04',
    key: 'observability',
    accent: 'linux',
    title: {
      pt: 'dados, mensageria & observabilidade',
      en: 'data, messaging & observability',
    },
    subtitle: {
      pt: 'persistência confiável, filas assíncronas e telemetria',
      en: 'reliable persistence, async queues & telemetry',
    },
    items: [
      'PostgreSQL (incl. pgvector / HNSW)',
      'Redis (cache, estado real-time, anti-replay)',
      'RabbitMQ (filas duráveis & workers)',
      'SQLite (WAL & Outbox offline-first)',
      'Grafana (dashboards provisionados)',
      'Loki (agregação de logs)',
    ],
  },
];

export const POSTS = [
  {
    slug: 'outbox-rabbitmq-observabilidade',
    publishedAt: '2026-12-20',
    readTime: { pt: '4 min de leitura', en: '4 min read' },
    tags: ['architecture', 'rabbitmq', 'docker', 'observability'],
    title: {
      pt: 'Arquitetura offline-first com Outbox, RabbitMQ e Grafana + Loki',
      en: 'Offline-first architecture with Outbox, RabbitMQ, and Grafana + Loki',
    },
    summary: {
      pt: 'Como desacoplar eventos críticos da disponibilidade do banco principal e subir observabilidade provisionada como código no Docker Compose.',
      en: 'How to decouple critical write paths from primary database availability and ship observability-as-code in Docker Compose.',
    },
  },
  {
    slug: 'go-docker-from-scratch',
    publishedAt: '2026-12-15',
    readTime: { pt: '3 min de leitura', en: '3 min read' },
    tags: ['docker', 'linux', 'go', 'networking'],
    title: {
      pt: 'Empacotando um daemon Go em container Docker FROM scratch (~10 MB)',
      en: 'Packaging a Go daemon into a ~10 MB FROM scratch Docker container',
    },
    summary: {
      pt: 'Notas práticas sobre cross-compile estático sem CGO, imagens mínimas e broadcast UDP na rede local em containers Linux.',
      en: 'Practical notes on CGO-free static cross-compilation, minimal images, and LAN UDP broadcast discovery inside Linux containers.',
    },
  },
  {
    slug: 'homelab-linux-devops-java',
    publishedAt: '2026-12-08',
    readTime: { pt: '3 min de leitura', en: '3 min read' },
    tags: ['homelab', 'linux', 'devops', 'java'],
    title: {
      pt: 'Por que manter um homelab Linux acelera sua evolução em DevOps e Java',
      en: 'Why running a Linux homelab accelerates your growth in DevOps and Java',
    },
    summary: {
      pt: 'Operar serviços self-hosted em casa muda a maneira como você projeta configuração, memória da JVM, volumes e observabilidade.',
      en: 'Operating self-hosted services at home changes how you think about configuration, JVM memory, volumes, and observability.',
    },
  },
];

export const I18N = {
  pt: {
    pageTitle: 'pedro marcon — devops & java developer',
    metaDescription:
      'Portfólio e notas técnicas de Pedro Marcon (pvmarcon) sobre DevOps, Linux, Java / Spring Boot, arquitetura de software e homelab.',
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
      p1Highlight2: 'java / spring boot',
      p1Mid2: ', entusiasta de linux e open source, construindo backends resilientes, containers enxutos e fluxos automatizados no meu ',
      p1LinkText: 'github',
      p1Suffix: '.',
      p2: 'curto muito homelab, música, arquitetura de software, linux e construir ferramentas self-hosted.',
      linkAbout: 'sobre mim →',
      linkWriting: 'textos & notas →',
      linkGithub: 'github ↗',
    },
    about: {
      title: 'about',
      linksTitle: 'links',
      whoTitle: 'quem sou?',
      whoP1:
        'sou um desenvolvedor brasileiro focado na interseção entre desenvolvimento backend em Java (Spring Boot) e práticas de DevOps. gosto de acompanhar o ciclo completo do software — da modelagem do domínio e APIs bem testadas até o empacotamento em containers enxutos, mensageria e monitoramento em ambiente Linux.',
      whoP2:
        'fora do horário comercial, passo boa parte do tempo mexendo no meu homelab Linux (testando Docker Compose, serviços self-hosted, redes locais e observabilidade), estudando arquitetura de software e ouvindo música enquanto escrevo código.',
      principlesTitle: 'como penso engenharia',
      stackTitle: 'stack & arquitetura',
      projectsTitle: 'projetos em destaque',
      projectsSubtitle:
        'seleção dos meus repositórios mais relevantes para DevOps, sistemas Linux e desenvolvimento Java.',
      expTitle: 'trajetória',
      filters: {
        all: 'todos',
        devops: 'devops & infra',
        java: 'java & spring',
        systems: 'go & sistemas',
        automation: 'automação',
      },
      expandBtn: 'arquitetura & destaques',
      collapseBtn: 'ocultar detalhes',
      repoLink: 'repositório ↗',
    },
    writing: {
      title: 'writing',
      intro: 'Escrevo sobre engenharia de software, DevOps, arquitetura, Java, Linux e homelab. Aqui estão alguns dos meus textos:',
      publishedAt: 'Publicado em',
      clearTag: 'limpar filtro',
      filteredBy: 'filtrado por tag:',
      backLink: '← voltar para writing',
      loading: 'carregando artigo...',
      notFoundTitle: 'artigo não encontrado',
      notFoundBody: 'O texto solicitado não foi encontrado. Volte para a lista de publicações.',
    },
    footer: {
      left: 'pvmarcon · devops & java developer',
      right: 'linux · containers · spring boot',
    },
  },
  en: {
    pageTitle: 'pedro marcon — devops & java developer',
    metaDescription:
      'Portfolio and technical writing by Pedro Marcon (pvmarcon) covering DevOps, Linux, Java / Spring Boot, software architecture, and homelabs.',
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
      p1Highlight2: 'java / spring boot',
      p1Mid2: ', linux and open source enthusiast, building resilient backend systems, lean containers, and automated workflows over on ',
      p1LinkText: 'github',
      p1Suffix: '.',
      p2: 'i really love homelabs, music, software architecture, linux, and building self-hosted tools.',
      linkAbout: 'more about me →',
      linkWriting: 'writing & notes →',
      linkGithub: 'github ↗',
    },
    about: {
      title: 'about',
      linksTitle: 'links',
      whoTitle: 'who am i?',
      whoP1:
        'i am a brazilian developer working at the intersection of Java (Spring Boot) backend engineering and DevOps practices. i enjoy owning the full lifecycle of software — from clean domain modeling and well-tested APIs to lean container packaging, async messaging, and Linux observability.',
      whoP2:
        'outside of regular coding hours, you will usually find me tinkering with my Linux homelab (Docker Compose stacks, self-hosted tools, local networking, and telemetry), diving into software architecture, and listening to music while building things.',
      principlesTitle: 'engineering mindset',
      stackTitle: 'stack & architecture',
      projectsTitle: 'featured projects',
      projectsSubtitle:
        'curated selection of my most relevant repositories for DevOps, Linux systems, and Java backend development.',
      expTitle: 'experiences',
      filters: {
        all: 'all',
        devops: 'devops & infra',
        java: 'java & spring',
        systems: 'go & systems',
        automation: 'automation',
      },
      expandBtn: 'architecture & highlights',
      collapseBtn: 'hide details',
      repoLink: 'repository ↗',
    },
    writing: {
      title: 'writing',
      intro: 'I write about software engineering, DevOps, architecture, Java, Linux, and homelabs. Here are some of my latest posts:',
      publishedAt: 'Published at',
      clearTag: 'clear filter',
      filteredBy: 'filtered by tag:',
      backLink: '← back to writing',
      loading: 'loading post...',
      notFoundTitle: 'post not found',
      notFoundBody: 'The requested article could not be found. Return to the writing index.',
    },
    footer: {
      left: 'pvmarcon · devops & java developer',
      right: 'linux · containers · spring boot',
    },
  },
};
