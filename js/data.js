/**
 * Configuração centralizada e bilíngue (PT-BR / EN) do portfólio.
 * Para atualizar seus dados pessoais (LinkedIn, e-mail, formação ou experiências),
 * edite apenas o objeto PROFILE abaixo e faça `git push` para a branch `main`.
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
  // Edite ou adicione suas experiências reais abaixo (past: true aplica riscado estilo lanjoni.dev)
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
      pt: 'build reproduzível, entrega contínua e zero deploy manual',
      en: 'reproducible builds, continuous delivery & zero manual deploys',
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

export const PIPELINE_STAGES = [
  {
    step: '01',
    name: { pt: 'git push main', en: 'git push main' },
    detail: {
      pt: 'Dispara o workflow automaticamente em push ou PR',
      en: 'Triggers workflow automatically on push or PR',
    },
    cmd: 'on: [push, pull_request]',
  },
  {
    step: '02',
    name: { pt: 'validate & test', en: 'validate & test' },
    detail: {
      pt: 'Checa sintaxe JS, HTML semântico, assets e paridade PT/EN',
      en: 'Checks JS syntax, semantic HTML, assets & PT/EN parity',
    },
    cmd: 'node scripts/validate.mjs',
  },
  {
    step: '03',
    name: { pt: 'package artifact', en: 'package artifact' },
    detail: {
      pt: 'Empacota o site estático sem bloat para publicação',
      en: 'Packages zero-bloat static site artifact for release',
    },
    cmd: 'actions/upload-pages-artifact@v3',
  },
  {
    step: '04',
    name: { pt: 'deploy pages', en: 'deploy pages' },
    detail: {
      pt: 'Publicação atômica via OIDC em pvmarcon.github.io',
      en: 'Atomic OIDC publish to pvmarcon.github.io',
    },
    cmd: 'actions/deploy-pages@v4',
  },
];

export const WORKFLOW_SNIPPET = `name: CI/CD — Validate & Deploy GitHub Pages

on:
  push:
    branches: ["main"]
  pull_request:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
      - name: Validate HTML, JS syntax, assets & i18n parity
        run: node scripts/validate.mjs
      - name: Configure GitHub Pages
        if: github.event_name != 'pull_request'
        uses: actions/configure-pages@v5
      - name: Upload GitHub Pages artifact
        if: github.event_name != 'pull_request'
        uses: actions/upload-pages-artifact@v3
        with:
          path: "."

  deploy:
    if: github.event_name != 'pull_request'
    needs: validate
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4`;

export const I18N = {
  pt: {
    pageTitle: 'pedro marcon — devops & java developer',
    metaDescription:
      'Portfólio de Pedro Marcon (pvmarcon) focado em DevOps, Linux, Containers, CI/CD e desenvolvimento backend em Java / Spring Boot.',
    nav: {
      home: 'home',
      terminal: 'terminal',
      projects: 'projetos',
      stack: 'stack',
      cicd: 'ci/cd',
      about: 'sobre',
      menuLabel: 'abrir menu',
    },
    hero: {
      metaLine: 'brasil · devops & java/spring · deploy contínuo via github actions',
      p1Prefix: 'desenvolvedor focado em ',
      p1Highlight1: 'devops',
      p1Mid: ' e ',
      p1Highlight2: 'java / spring boot',
      p1Suffix:
        ', construindo sistemas backend resilientes, containers enxutos em linux e esteiras automatizadas de ci/cd sem intervenção manual.',
      p2: 'gosto de entender o que acontece abaixo da abstração — de redes udp, docker multi-stage e observabilidade com grafana/loki até APIs bem estruturadas em java 17 e go.',
      linkGithub: 'github',
      linkLinkedin: 'linkedin',
      linkEmail: 'email',
      linkProjects: 'ver projetos ↓',
      linkTerminal: 'ir para o terminal',
    },
    terminal: {
      sectionLabel: '01 / ambiente interativo',
      heading: 'terminal linux',
      subtitle: 'explore projetos, stack e pipeline direto pela linha de comando (pressione / para focar ou clique nos atalhos).',
      promptHint: "digite 'help'...",
      quickLabel: 'atalhos:',
      clearBtn: 'limpar',
      welcomeHint: "Sessão iniciada. Digite 'help' para listar comandos ou 'neofetch' para resumo do ambiente.",
      notFound: (cmd) => `bash: ${cmd}: comando não encontrado. Digite 'help' para ver os comandos disponíveis.`,
      helpHeader: 'Comandos disponíveis:',
      helpLines: [
        ['help', 'lista os comandos disponíveis'],
        ['neofetch', 'exibe resumo do perfil e ambiente técnico'],
        ['ls projects', 'lista os 5 projetos selecionados do GitHub'],
        ['cat <projeto>', 'mostra arquitetura e stack (ex: cat RotaSegura, cat cabeleleila)'],
        ['cat stack.yml', 'imprime a matriz de ferramentas DevOps & Java'],
        ['cat pipeline.yml', 'exibe o fluxo de CI/CD deste portfólio'],
        ['cat about.txt', 'exibe resumo de perfil e links'],
        ['uname -a', 'mostra assinatura do sistema'],
        ['lang <pt|en>', 'alterna o idioma do site'],
        ['open <projeto>', 'abre o repositório no GitHub em nova aba'],
        ['clear', 'limpa a saída do terminal'],
      ],
      catUsage: 'Uso: cat <RotaSegura | cam | cabeleleila | MoodleTracker | axis | stack.yml | pipeline.yml | about.txt>',
      catNotFound: (target) => `cat: ${target}: arquivo ou projeto não encontrado`,
      openUsage: 'Uso: open <RotaSegura | cam | cabeleleila | MoodleTracker | axis | github>',
      openedMsg: (name, url) => `Abrindo ${name} → ${url}`,
      langChanged: (next) => `Idioma alterado para: ${next.toUpperCase()}`,
      langInvalid: "Uso: lang pt | lang en",
    },
    projects: {
      sectionLabel: '02 / curadoria github',
      heading: 'projetos em destaque',
      subtitle: 'repositórios selecionados do meu github com foco direto em infraestrutura, observabilidade, sistemas linux e desenvolvimento java.',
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
    stack: {
      sectionLabel: '03 / arquitetura & ferramentas',
      heading: 'stack devops & java',
      subtitle: 'tecnologias utilizadas em projetos reais, organizadas por camada de engenharia.',
    },
    cicd: {
      sectionLabel: '04 / entrega contínua',
      heading: 'esteira ci/cd deste site',
      subtitle: 'nenhum deploy manual: cada alteração na branch main passa por validação automatizada em Node.js e sobe no GitHub Pages em segundos.',
      workflowToggleOpen: 'inspecionar .github/workflows/deploy.yml',
      workflowToggleClose: 'ocultar deploy.yml',
      copyBtn: 'copiar yaml',
      copiedBtn: 'copiado ✓',
      statusBadge: 'pipeline: github actions → pvmarcon.github.io',
    },
    about: {
      sectionLabel: '05 / perfil',
      heading: 'sobre',
      whoTitle: 'quem sou',
      whoBody:
        'desenvolvedor brasileiro focado na interseção entre engenharia de software em Java/Spring e cultura DevOps — automação de builds, containers enxutos, mensageria, Linux e observabilidade.',
      focusTitle: 'foco de carreira',
      focusBody:
        'atuar construindo e operando backends confiáveis em Java (Spring Boot) e ambientes Linux containerizados, reduzindo atrito entre código e produção com pipelines de CI/CD rápidas e verificáveis.',
      expTitle: 'trajetória',
      linksTitle: 'links',
      linksHint: 'links de LinkedIn e e-mail podem ser adicionados diretamente em js/data.js.',
    },
    footer: {
      left: 'pvmarcon · html/css/js sem bloat · estética inspirada em lanjoni.dev',
      right: 'deploy contínuo via github actions',
    },
  },
  en: {
    pageTitle: 'pedro marcon — devops & java developer',
    metaDescription:
      'Portfolio of Pedro Marcon (pvmarcon) focused on DevOps, Linux, Containers, CI/CD, and Java / Spring Boot backend engineering.',
    nav: {
      home: 'home',
      terminal: 'terminal',
      projects: 'projects',
      stack: 'stack',
      cicd: 'ci/cd',
      about: 'about',
      menuLabel: 'open menu',
    },
    hero: {
      metaLine: 'brazil · devops & java/spring · continuous deployment via github actions',
      p1Prefix: 'developer focused on ',
      p1Highlight1: 'devops',
      p1Mid: ' and ',
      p1Highlight2: 'java / spring boot',
      p1Suffix:
        ', building resilient backend services, lean linux containers, and automated ci/cd pipelines with zero manual deploys.',
      p2: 'i like understanding what happens beneath the abstraction — from udp networking, multi-stage docker builds, and grafana/loki observability to well-structured apis in java 17 and go.',
      linkGithub: 'github',
      linkLinkedin: 'linkedin',
      linkEmail: 'email',
      linkProjects: 'view projects ↓',
      linkTerminal: 'jump to terminal',
    },
    terminal: {
      sectionLabel: '01 / interactive shell',
      heading: 'linux terminal',
      subtitle: 'explore curated projects, stack, and pipeline from the command line (press / to focus or click a shortcut).',
      promptHint: "type 'help'...",
      quickLabel: 'shortcuts:',
      clearBtn: 'clear',
      welcomeHint: "Session started. Type 'help' to list commands or 'neofetch' for an environment summary.",
      notFound: (cmd) => `bash: ${cmd}: command not found. Type 'help' to see available commands.`,
      helpHeader: 'Available commands:',
      helpLines: [
        ['help', 'list available commands'],
        ['neofetch', 'display profile and technical environment summary'],
        ['ls projects', 'list the 5 curated GitHub repositories'],
        ['cat <project>', 'inspect architecture & stack (e.g. cat RotaSegura, cat cabeleleila)'],
        ['cat stack.yml', 'print the DevOps & Java tooling matrix'],
        ['cat pipeline.yml', 'show this portfolio CI/CD workflow'],
        ['cat about.txt', 'show bio summary and links'],
        ['uname -a', 'print system signature'],
        ['lang <pt|en>', 'switch interface language'],
        ['open <project>', 'open the GitHub repository in a new tab'],
        ['clear', 'clear terminal output'],
      ],
      catUsage: 'Usage: cat <RotaSegura | cam | cabeleleila | MoodleTracker | axis | stack.yml | pipeline.yml | about.txt>',
      catNotFound: (target) => `cat: ${target}: no such file or project`,
      openUsage: 'Usage: open <RotaSegura | cam | cabeleleila | MoodleTracker | axis | github>',
      openedMsg: (name, url) => `Opening ${name} → ${url}`,
      langChanged: (next) => `Language switched to: ${next.toUpperCase()}`,
      langInvalid: 'Usage: lang pt | lang en',
    },
    projects: {
      sectionLabel: '02 / github curation',
      heading: 'featured projects',
      subtitle: 'hand-picked repositories from my github highlighting infrastructure, observability, linux systems, and java backend engineering.',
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
    stack: {
      sectionLabel: '03 / architecture & tooling',
      heading: 'devops & java stack',
      subtitle: 'technologies applied across real repositories, organized by engineering layer.',
    },
    cicd: {
      sectionLabel: '04 / continuous delivery',
      heading: 'this site ci/cd pipeline',
      subtitle: 'zero manual deployment: every push to main runs automated Node.js validation checks and publishes to GitHub Pages in seconds.',
      workflowToggleOpen: 'inspect .github/workflows/deploy.yml',
      workflowToggleClose: 'hide deploy.yml',
      copyBtn: 'copy yaml',
      copiedBtn: 'copied ✓',
      statusBadge: 'pipeline: github actions → pvmarcon.github.io',
    },
    about: {
      sectionLabel: '05 / profile',
      heading: 'about',
      whoTitle: 'who am i?',
      whoBody:
        'brazilian developer focused on the intersection of Java/Spring software engineering and DevOps practices — build automation, lean containers, messaging, Linux, and observability.',
      focusTitle: 'career focus',
      focusBody:
        'building and operating reliable Java (Spring Boot) backends and containerized Linux environments, removing friction between code and production with fast, verifiable CI/CD pipelines.',
      expTitle: 'journey',
      linksTitle: 'links',
      linksHint: 'LinkedIn and email links can be configured directly inside js/data.js.',
    },
    footer: {
      left: 'pvmarcon · zero-bloat html/css/js · inspired by lanjoni.dev',
      right: 'continuous deployment via github actions',
    },
  },
};
