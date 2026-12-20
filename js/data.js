/**
 * Centralized bilingual (EN default / PT-BR) configuration for portfolio & blog.
 */

export const PROFILE = {
  handle: 'pvmarcon',
  displayName: 'pedro marcon',
  location: {
    en: 'Marília, SP — Brazil',
    pt: 'Marília, SP — Brasil',
  },
  links: {
    github: 'https://github.com/pvmarcon',
    linkedin: 'https://www.linkedin.com/in/pedro-marcon-7283bb1b3/',
    email: 'mailto:pedro.marcon35@gmail.com',
  },
  resume: {
    en: {
      href: './assets/pedro-marcon-cv-en.pdf',
      filename: 'Pedro-Marcon-CV-EN.pdf',
    },
    pt: {
      href: './assets/pedro-marcon-cv-pt.pdf',
      filename: 'Pedro-Marcon-CV-PT.pdf',
    },
  },
  education: {
    en: [
      {
        prefix: 'pursuing a degree in systems analysis and development at ',
        school: 'unimar',
        url: 'https://oficial.unimar.br/',
        suffix: ' (2026 – 2028).',
      },
      {
        prefix: 'maintenance electrician technician at ',
        school: 'senai',
        url: 'https://www.sp.senai.br/',
        suffix: ' (2024 – 2025) — hardware, electronics, root cause analysis, and c++ with arduino/esp32.',
      },
    ],
    pt: [
      {
        prefix: 'cursando análise e desenvolvimento de sistemas na ',
        school: 'unimar',
        url: 'https://oficial.unimar.br/',
        suffix: ' (2026 – 2028).',
      },
      {
        prefix: 'técnico em eletricista de manutenção pelo ',
        school: 'senai',
        url: 'https://www.sp.senai.br/',
        suffix: ' (2024 – 2025) — hardware, eletrônica, análise de causa raiz e c++ com arduino/esp32.',
      },
    ],
  },
  experiences: {
    en: [
      {
        role: 'voluntary programming & electronics tutor',
        place: 'senai (2024 – 2025)',
        url: 'https://www.sp.senai.br/',
        past: true,
      },
      {
        role: 'java development & devops',
        place: 'open-source projects & linux homelab',
        url: 'https://github.com/pvmarcon',
        past: false,
      },
    ],
    pt: [
      {
        role: 'monitoria voluntária de programação e eletrônica',
        place: 'senai (2024 – 2025)',
        url: 'https://www.sp.senai.br/',
        past: true,
      },
      {
        role: 'desenvolvimento java e estudos em devops',
        place: 'projetos open-source e homelab linux',
        url: 'https://github.com/pvmarcon',
        past: false,
      },
    ],
  },
};

export const CERTIFICATIONS = [
  {
    id: 'lfs162',
    badgeImg: './assets/badges/lfs162.png',
    accent: 'linux',
    status: {
      en: 'verified credential',
      pt: 'credencial verificada',
    },
    title: {
      en: 'LFS162: Introduction to DevOps and Site Reliability Engineering',
      pt: 'LFS162: Introduction to DevOps and Site Reliability Engineering',
    },
    issuer: 'The Linux Foundation',
    credentialUrl: 'https://www.credly.com/badges/f9a4ddf8-5360-4425-8f26-cea62fb5e9b7/linked_in_profile',
    cta: {
      en: 'view on credly ↗',
      pt: 'ver no credly ↗',
    },
  },
  {
    id: 'cisco-network-technician',
    badgeImg: './assets/badges/cisco-net.png',
    accent: 'java',
    status: {
      en: 'verified credential',
      pt: 'credencial verificada',
    },
    title: {
      en: 'Network Technician Career Path',
      pt: 'Network Technician Career Path',
    },
    issuer: 'Cisco Networking Academy',
    credentialUrl: 'https://www.credly.com/badges/6d12662b-9cd1-476b-b25b-2a67e44ba172/linked_in_profile',
    cta: {
      en: 'view on credly ↗',
      pt: 'ver no credly ↗',
    },
  },
];

export const PROJECTS = [
  {
    id: 'RotaSegura',
    name: 'RotaSegura',
    repoUrl: 'https://github.com/pvmarcon/RotaSegura',
    description: {
      en: 'school bus tracking system with HMAC-SHA256 QR badge validation, local SQLite outbox for offline resilience, durable RabbitMQ queues, Redis live state, and provisioned Grafana + Loki dashboards across 7 Docker Compose containers',
      pt: 'rastreamento de transporte escolar com validação de crachá QR (HMAC-SHA256), outbox local em SQLite para operar offline, filas duráveis no RabbitMQ, estado ao vivo no Redis e dashboards Grafana + Loki em 7 containers Docker Compose',
    },
  },
  {
    id: 'cam',
    name: 'cam',
    repoUrl: 'https://github.com/pvmarcon/cam',
    description: {
      en: 'local-only client for V360 Pro IP cameras with no cloud dependency — Go daemon (~10 MB FROM scratch Docker image) speaking PPCS UDP over LAN, pure Go H.264 to fMP4 muxing without FFmpeg, and automated Android APK builds on GitHub Actions',
      pt: 'cliente 100% local para câmeras IP V360 Pro sem dependência de nuvem — daemon em Go (~10 MB em imagem Docker FROM scratch) falando protocolo PPCS UDP na LAN, mux H.264 para fMP4 sem FFmpeg e APK Android nativo gerado via GitHub Actions',
    },
  },
  {
    id: 'cabeleleila',
    name: 'cabeleleila',
    repoUrl: 'https://github.com/pvmarcon/cabeleleila',
    description: {
      en: 'service scheduling web application built with Java 17, Spring Boot 4, Spring MVC, Spring Data JPA, Spring Security, Bean Validation, and OpenAPI 3.1 contracts',
      pt: 'sistema web de agendamento de serviços construído com Java 17, Spring Boot 4, Spring MVC, Spring Data JPA, Spring Security, Bean Validation e contrato OpenAPI 3.1',
    },
  },
  {
    id: 'MoodleTracker',
    name: 'MoodleTracker',
    repoUrl: 'https://github.com/pvmarcon/MoodleTracker',
    description: {
      en: 'Python 3.12 CLI and ingestion pipeline that parses Moodle files (PDF, PPTX, HTML), exports partitioned Markdown notes, and indexes embeddings in PostgreSQL 16 + pgvector (HNSW) via Docker Compose',
      pt: 'CLI e pipeline em Python 3.12 que coleta materiais do Moodle (PDF, PPTX, HTML), exporta notas em Markdown e indexa embeddings no PostgreSQL 16 + pgvector (índice HNSW) rodando via Docker Compose',
    },
  },
  {
    id: 'axis',
    name: 'axis',
    repoUrl: 'https://github.com/pvmarcon/axis',
    description: {
      en: 'self-hosted personal study hub (notes, PDFs, deadlines, spaced repetition) combining a Go + SQLite (WAL mode) backend and React frontend in a single multi-stage Docker container',
      pt: 'hub pessoal self-hosted de estudos (notas, PDFs, prazos e revisão espaçada) unindo backend Go + SQLite em modo WAL e frontend React em um único container Docker multi-stage',
    },
  },
];

export const STACK_LAYERS = [
  {
    index: '01',
    key: 'linux',
    accent: 'linux',
    title: {
      en: 'linux & system',
      pt: 'linux & sistema',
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
      en: 'java & backend',
      pt: 'java & backend',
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
      en: 'containers & ci/cd',
      pt: 'containers & ci/cd',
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
      en: 'data, queues & observability',
      pt: 'dados, filas & observabilidade',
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
    readTime: { en: '8 min', pt: '8 min' },
    tags: ['architecture', 'rabbitmq', 'docker', 'observability'],
    title: {
      en: 'Local SQLite Outbox, RabbitMQ, and Grafana + Loki in Docker Compose',
      pt: 'Outbox local com SQLite, RabbitMQ e Grafana + Loki no Docker Compose',
    },
    summary: {
      en: 'How to decouple critical write paths using SQLite WAL mode, a durable RabbitMQ queue, and observability provisioned as code.',
      pt: 'Como desacoplar a gravação de eventos críticos usando SQLite em modo WAL, fila durável no RabbitMQ e observabilidade provisionada como código.',
    },
  },
  {
    slug: 'go-docker-from-scratch',
    publishedAt: '2026-12-15',
    readTime: { en: '7 min', pt: '7 min' },
    tags: ['docker', 'linux', 'go', 'networking'],
    title: {
      en: 'Packaging a Go daemon in Docker FROM scratch (~10 MB) with LAN UDP broadcast',
      pt: 'Empacotando um daemon Go em Docker FROM scratch (~10 MB) com broadcast UDP na LAN',
    },
    summary: {
      en: 'CGO-free static compilation, container hardening (read_only, non-root), network_mode: host for UDP discovery, and GitHub Actions CI.',
      pt: 'Compilação estática sem CGO, endurecimento de container (read_only, non-root), network_mode: host para descoberta UDP e CI no GitHub Actions.',
    },
  },
  {
    slug: 'homelab-linux-devops-java',
    publishedAt: '2026-12-08',
    readTime: { en: '7 min', pt: '7 min' },
    tags: ['homelab', 'linux', 'devops', 'java'],
    title: {
      en: 'Operating Java / Spring Boot apps and self-hosted services on a Linux homelab',
      pt: 'Operando aplicações Java / Spring Boot e serviços self-hosted em um homelab Linux',
    },
    summary: {
      en: 'JVM memory sizing under cgroups, HikariCP pool limits, environment-driven config, log rotation, and healthchecks in Docker Compose.',
      pt: 'Limites de memória da JVM sob cgroups, pools do HikariCP, configuração via variáveis de ambiente, rotação de logs e healthchecks no Docker Compose.',
    },
  },
];

export const I18N = {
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
      resumeEn: 'resume · en',
      resumePt: 'resume · pt',
      artCaption: 'flammarion engraving (paris, 1888)',
      artAlt: 'Historical 1888 Flammarion woodcut engraving depicting a scholar peering past the edge of the sky into the hidden mechanics of the universe',
    },
    about: {
      title: 'about me',
      linksTitle: 'links',
      whoTitle: 'who am i?',
      whoBody:
        'a developer focused on java (spring boot) and devops who enjoys understanding how systems behave beneath the framework — linux processes, tcp/udp networking, queues, databases, and containers. i run a linux homelab to test self-hosted services and monitoring for real, study software architecture, and listen to a lot of music while coding.',
      educationTitle: 'education',
      stackTitle: 'stack',
      certificationsTitle: 'certifications',
      expTitle: 'experiences',
      projectsTitle: 'projects',
      resumeEn: 'resume (en)',
      resumePt: 'resume (pt)',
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
      resumeEn: 'currículo · en',
      resumePt: 'currículo · pt',
      artCaption: 'flammarion engraving (paris, 1888)',
      artAlt: 'Xilogravura histórica de Flammarion (Paris, 1888) retratando um estudioso espiando além da borda do firmamento para observar a mecânica do cosmos',
    },
    about: {
      title: 'about me',
      linksTitle: 'links',
      whoTitle: 'who am i?',
      whoBody:
        'desenvolvedor focado em java (spring boot) e devops, curioso por entender como sistemas funcionam abaixo do framework — processos no linux, redes tcp/udp, filas, bancos de dados e containers. mantenho um homelab linux para testar serviços self-hosted e monitoramento na prática, estudo arquitetura de software e ouço bastante música enquanto programo.',
      educationTitle: 'education',
      stackTitle: 'stack',
      certificationsTitle: 'certifications',
      expTitle: 'experiences',
      projectsTitle: 'projects',
      resumeEn: 'currículo (en)',
      resumePt: 'currículo (pt)',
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
};
