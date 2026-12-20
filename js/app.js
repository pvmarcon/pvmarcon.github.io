import {
  I18N,
  PIPELINE_STAGES,
  PROFILE,
  PROJECTS,
  STACK_LAYERS,
  WORKFLOW_SNIPPET,
} from './data.js';
import { createTerminal } from './terminal.js';

const STORAGE_LANG_KEY = 'pvmarcon_lang';

const state = {
  lang: 'pt',
  filter: 'all',
  expandedProjects: new Set(['RotaSegura', 'cabeleleila']),
  workflowOpen: false,
};

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'pt';
}

function resolveKey(obj, path) {
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

function renderStaticTranslations() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';
  document.title = dict.pageTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.metaDescription);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = resolveKey(dict, key);
    if (typeof value === 'string') {
      el.textContent = value;
    }
  });

  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) menuToggle.setAttribute('aria-label', dict.nav.menuLabel);

  document.querySelectorAll('[data-lang-opt]').forEach((el) => {
    const opt = el.getAttribute('data-lang-opt');
    el.classList.toggle('is-current', opt === state.lang);
  });
}

function renderHero() {
  const h = I18N[state.lang].hero;
  const heroTitle = document.getElementById('hero-title');
  if (heroTitle) heroTitle.textContent = PROFILE.displayName;

  const p1 = document.getElementById('hero-p1');
  if (p1) {
    p1.innerHTML =
      `${h.p1Prefix}<span class="inline-accent-linux">${h.p1Highlight1}</span>` +
      `${h.p1Mid}<span class="inline-accent-java">${h.p1Highlight2}</span>${h.p1Suffix}`;
  }

  const linksEl = document.getElementById('hero-links');
  if (!linksEl) return;

  const linkItems = [
    { href: PROFILE.links.github, label: h.linkGithub, external: true, cls: 'editorial-link' },
    PROFILE.links.linkedin
      ? { href: PROFILE.links.linkedin, label: h.linkLinkedin, external: true, cls: 'editorial-link' }
      : null,
    PROFILE.links.email
      ? { href: PROFILE.links.email, label: h.linkEmail, external: false, cls: 'editorial-link editorial-link--java' }
      : null,
    { href: '#projetos', label: h.linkProjects, external: false, cls: 'editorial-link editorial-link--java' },
    { href: '#terminal', label: h.linkTerminal, external: false, cls: 'editorial-link editorial-link--muted' },
  ].filter(Boolean);

  linksEl.innerHTML = linkItems
    .map((item) => {
      const attrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${item.href}" class="${item.cls}"${attrs}>${item.label}</a>`;
    })
    .join('');
}

function renderFilters() {
  const container = document.getElementById('project-filters');
  if (!container) return;

  const filters = I18N[state.lang].projects.filters;
  const keys = ['all', 'devops', 'java', 'systems', 'automation'];

  container.innerHTML = keys
    .map((key) => {
      const count =
        key === 'all'
          ? PROJECTS.length
          : PROJECTS.filter((p) => p.categories.includes(key)).length;
      const isActive = state.filter === key;
      return `<button type="button" role="tab" aria-selected="${isActive}" class="filter-btn ${isActive ? 'is-active' : ''}" data-filter="${key}">${filters[key]} (${count})</button>`;
    })
    .join('');
}

function renderProjects() {
  const listEl = document.getElementById('project-list');
  if (!listEl) return;

  const t = I18N[state.lang].projects;
  const visible =
    state.filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(state.filter));

  listEl.innerHTML = visible
    .map((project) => {
      const expanded = state.expandedProjects.has(project.id);
      const accentClass = project.accent === 'java' ? 'project-row--java' : 'project-row--linux';
      const panelId = `highlights-${project.id}`;
      const tagsHtml = project.stack.map((tag) => `<span class="tech-tag">${tag}</span>`).join('');
      const highlightsHtml = project.highlights[state.lang]
        .map((item) => `<li>${item}</li>`)
        .join('');

      return `
        <article class="project-row ${accentClass}" data-project-id="${project.id}">
          <div class="project-top">
            <div class="project-heading-group">
              <span class="project-index">${project.index}</span>
              <h3 class="project-name">
                <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">${project.name}</a>
              </h3>
              <span class="project-role">${project.role[state.lang]}</span>
            </div>
            <a class="project-repo-link" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">${t.repoLink}</a>
          </div>

          <p class="project-summary">${project.summary[state.lang]}</p>

          <div class="project-tags">${tagsHtml}</div>

          <button
            type="button"
            class="project-details-toggle"
            data-toggle-project="${project.id}"
            aria-expanded="${expanded}"
            aria-controls="${panelId}"
          >
            <span>${expanded ? '−' : '+'}</span>
            <span>${expanded ? t.collapseBtn : t.expandBtn}</span>
          </button>

          <ul class="project-highlights" id="${panelId}" ${expanded ? '' : 'hidden'}>
            ${highlightsHtml}
          </ul>
        </article>
      `;
    })
    .join('');
}

function renderStack() {
  const matrixEl = document.getElementById('stack-matrix');
  if (!matrixEl) return;

  matrixEl.innerHTML = STACK_LAYERS.map((layer) => {
    const accentCls = layer.accent === 'java' ? 'stack-layer--java' : 'stack-layer--linux';
    const itemsHtml = layer.items.map((item) => `<span class="stack-item">${item}</span>`).join('');
    return `
      <div class="stack-layer ${accentCls}">
        <div class="stack-layer-meta">
          <span class="stack-layer-index">${layer.index} / ${layer.key}</span>
          <h3 class="stack-layer-title">${layer.title[state.lang]}</h3>
          <p class="stack-layer-sub">${layer.subtitle[state.lang]}</p>
        </div>
        <div class="stack-items">${itemsHtml}</div>
      </div>
    `;
  }).join('');
}

function renderPipeline() {
  const stagesEl = document.getElementById('pipeline-stages');
  if (stagesEl) {
    stagesEl.innerHTML = PIPELINE_STAGES.map(
      (stage) => `
      <li class="pipeline-stage">
        <span class="stage-step">step ${stage.step}</span>
        <h3 class="stage-name">${stage.name[state.lang]}</h3>
        <p class="stage-detail">${stage.detail[state.lang]}</p>
        <code class="stage-cmd">${stage.cmd}</code>
      </li>
    `
    ).join('');
  }

  const toggleBtn = document.getElementById('toggle-workflow-btn');
  const copyBtn = document.getElementById('copy-workflow-btn');
  const viewer = document.getElementById('workflow-viewer');
  const codeEl = document.getElementById('workflow-code-content');
  const t = I18N[state.lang].cicd;

  if (codeEl && !codeEl.textContent) {
    codeEl.textContent = WORKFLOW_SNIPPET;
  }

  if (toggleBtn) {
    toggleBtn.textContent = state.workflowOpen ? t.workflowToggleClose : t.workflowToggleOpen;
    toggleBtn.setAttribute('aria-expanded', String(state.workflowOpen));
  }

  if (viewer) {
    viewer.hidden = !state.workflowOpen;
  }

  if (copyBtn) {
    copyBtn.hidden = !state.workflowOpen;
    copyBtn.textContent = t.copyBtn;
  }
}

function renderAbout() {
  const container = document.getElementById('about-topics');
  if (!container) return;

  const t = I18N[state.lang].about;
  const exps = PROFILE.experiences[state.lang]
    .map(
      (exp) => `
      <p class="exp-item ${exp.past ? 'is-past' : ''}">
        ${exp.role} · <strong>${exp.place}</strong>
        <span class="exp-period">(${exp.period})</span>
      </p>
    `
    )
    .join('');

  const links = [
    `<a href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer" class="editorial-link">github</a>`,
    PROFILE.links.linkedin
      ? `<a href="${PROFILE.links.linkedin}" target="_blank" rel="noopener noreferrer" class="editorial-link">linkedin</a>`
      : null,
    PROFILE.links.email
      ? `<a href="${PROFILE.links.email}" class="editorial-link editorial-link--java">email</a>`
      : null,
  ]
    .filter(Boolean)
    .join('');

  container.innerHTML = `
    <div class="about-topic">
      <h3 class="about-topic-title">${t.whoTitle}</h3>
      <p class="about-topic-text">${t.whoBody}</p>
    </div>

    <div class="about-topic">
      <h3 class="about-topic-title">${t.focusTitle}</h3>
      <p class="about-topic-text">${t.focusBody}</p>
    </div>

    <div class="about-topic">
      <h3 class="about-topic-title">${t.expTitle}</h3>
      <div class="exp-list">${exps}</div>
    </div>

    <div class="about-topic">
      <h3 class="about-topic-title">${t.linksTitle}</h3>
      <div class="about-links-row">${links}</div>
    </div>
  `;
}

function setupScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute('data-section')))
    .filter(Boolean);

  if (sections.length === 0) return;

  function updateActiveNav() {
    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    let activeId = sections[0].id;
    if (scrollBottom >= docHeight - 24) {
      activeId = sections[sections.length - 1].id;
    } else {
      const offset = 140;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= offset) {
          activeId = sec.id;
        }
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('data-section') === activeId);
    });
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActiveNav();
        ticking = false;
      });
    },
    { passive: true }
  );

  updateActiveNav();
}

function init() {
  state.lang = getInitialLang();

  let terminalApi = null;

  function renderAll() {
    renderStaticTranslations();
    renderHero();
    renderFilters();
    renderProjects();
    renderStack();
    renderPipeline();
    renderAbout();
    if (terminalApi) terminalApi.refreshLanguage();
  }

  function setLang(nextLang) {
    if (nextLang !== 'pt' && nextLang !== 'en') return;
    state.lang = nextLang;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
    renderAll();
  }

  terminalApi = createTerminal({
    outputEl: document.getElementById('terminal-output'),
    inputEl: document.getElementById('terminal-input'),
    formEl: document.getElementById('terminal-form'),
    clearBtnEl: document.getElementById('term-clear-btn'),
    shortcutsEl: document.getElementById('terminal-shortcuts'),
    getLang: () => state.lang,
    setLang,
  });

  renderAll();
  setupScrollSpy();

  // Language toggle button
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      setLang(state.lang === 'pt' ? 'en' : 'pt');
    });
  }

  // Mobile navigation drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const nextOpen = mobileNav.hidden;
      mobileNav.hidden = !nextOpen;
      menuToggle.setAttribute('aria-expanded', String(nextOpen));
    });

    mobileNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Project filter clicks
  const filtersEl = document.getElementById('project-filters');
  if (filtersEl) {
    filtersEl.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-filter]');
      if (!btn) return;
      state.filter = btn.getAttribute('data-filter');
      renderFilters();
      renderProjects();
    });
  }

  // Project details expand/collapse
  const projectListEl = document.getElementById('project-list');
  if (projectListEl) {
    projectListEl.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-toggle-project]');
      if (!btn) return;
      const id = btn.getAttribute('data-toggle-project');
      if (state.expandedProjects.has(id)) {
        state.expandedProjects.delete(id);
      } else {
        state.expandedProjects.add(id);
      }
      renderProjects();
    });
  }

  // CI/CD workflow viewer toggle & copy
  const toggleWfBtn = document.getElementById('toggle-workflow-btn');
  const copyWfBtn = document.getElementById('copy-workflow-btn');

  if (toggleWfBtn) {
    toggleWfBtn.addEventListener('click', () => {
      state.workflowOpen = !state.workflowOpen;
      renderPipeline();
    });
  }

  if (copyWfBtn) {
    copyWfBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(WORKFLOW_SNIPPET);
        copyWfBtn.textContent = I18N[state.lang].cicd.copiedBtn;
        setTimeout(() => {
          copyWfBtn.textContent = I18N[state.lang].cicd.copyBtn;
        }, 1800);
      } catch {
        // Fallback when clipboard API is unavailable
      }
    });
  }

  // Press '/' anywhere outside inputs to jump directly into the Linux terminal
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    event.preventDefault();
    document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    terminalApi.focus();
  });
}

document.addEventListener('DOMContentLoaded', init);
