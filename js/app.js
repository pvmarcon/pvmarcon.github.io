import { I18N, POSTS, PRINCIPLES, PROFILE, PROJECTS, STACK_LAYERS } from './data.js';
import { renderMarkdown } from './markdown.js';
import { TUX_ASCII_HTML } from './tux.js';

const STORAGE_LANG_KEY = 'pvmarcon_lang';
const postCache = new Map();

const state = {
  lang: 'pt',
  route: 'home',
  postSlug: null,
  projectFilter: 'all',
  tagFilter: null,
  expandedProjects: new Set(['RotaSegura', 'cabeleleila']),
};

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'pt';
}

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'home') {
    return { route: 'home', postSlug: null };
  }
  if (raw === 'about' || raw === 'sobre' || raw === 'projetos' || raw === 'stack') {
    return { route: 'about', postSlug: null };
  }
  if (raw === 'writing') {
    return { route: 'writing', postSlug: null };
  }
  if (raw.startsWith('writing/')) {
    const slug = decodeURIComponent(raw.slice('writing/'.length).replace(/\/+$/, ''));
    return { route: 'post', postSlug: slug || null };
  }
  return { route: 'home', postSlug: null };
}

function resolveKey(obj, path) {
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

function updateChrome() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';

  const activeNavRoute = state.route === 'post' ? 'writing' : state.route;

  // Dynamic document title per view
  if (state.route === 'about') {
    document.title = `${dict.about.title} — ${PROFILE.displayName}`;
  } else if (state.route === 'writing') {
    document.title = `${dict.writing.title} — ${PROFILE.displayName}`;
  } else if (state.route === 'post') {
    const post = POSTS.find((p) => p.slug === state.postSlug);
    document.title = post
      ? `${post.title[state.lang]} — ${PROFILE.displayName}`
      : `${dict.writing.title} — ${PROFILE.displayName}`;
  } else {
    document.title = dict.pageTitle;
  }

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.metaDescription);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = resolveKey(dict, key);
    if (typeof value === 'string') el.textContent = value;
  });

  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('data-route') === activeNavRoute);
  });

  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) menuToggle.setAttribute('aria-label', dict.nav.menuLabel);

  document.querySelectorAll('[data-lang-opt]').forEach((el) => {
    el.classList.toggle('is-current', el.getAttribute('data-lang-opt') === state.lang);
  });
}

function renderHomeView() {
  const h = I18N[state.lang].home;
  return `
    <section class="page-view home-view">
      <h1 class="page-title">${PROFILE.displayName}</h1>

      <div class="home-copy">
        <p>
          ${h.p1Prefix}<span class="inline-accent-linux">${h.p1Highlight1}</span>${h.p1Mid}<span class="inline-accent-java">${h.p1Highlight2}</span>${h.p1Mid2}<a href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer" class="editorial-link">${h.p1LinkText}</a>${h.p1Suffix}
        </p>
        <p>${h.p2}</p>
      </div>

      <div class="home-links" aria-label="Links rápidos">
        <a href="#/about" class="editorial-link">${h.linkAbout}</a>
        <a href="#/writing" class="editorial-link editorial-link--java">${h.linkWriting}</a>
        <a href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer" class="editorial-link editorial-link--muted">${h.linkGithub}</a>
      </div>
    </section>
  `;
}

function renderProjectsHtml() {
  const t = I18N[state.lang].about;
  const visible =
    state.projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(state.projectFilter));

  return visible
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

function renderAboutView() {
  const t = I18N[state.lang].about;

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

  const principlesHtml = PRINCIPLES[state.lang]
    .map(
      (item, idx) => `
      <li class="principle-item">
        <span class="principle-index">0${idx + 1}</span>
        <div>
          <h3 class="principle-title">${item.title}</h3>
          <p class="principle-body">${item.body}</p>
        </div>
      </li>
    `
    )
    .join('');

  const stackHtml = STACK_LAYERS.map((layer) => {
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

  const filterKeys = ['all', 'devops', 'java', 'systems', 'automation'];
  const filtersHtml = filterKeys
    .map((key) => {
      const count =
        key === 'all'
          ? PROJECTS.length
          : PROJECTS.filter((p) => p.categories.includes(key)).length;
      const isActive = state.projectFilter === key;
      return `<button type="button" role="tab" aria-selected="${isActive}" class="filter-btn ${isActive ? 'is-active' : ''}" data-filter="${key}">${t.filters[key]} (${count})</button>`;
    })
    .join('');

  const expsHtml = PROFILE.experiences[state.lang]
    .map(
      (exp) => `
      <p class="exp-item ${exp.past ? 'is-past' : ''}">
        ${exp.role} · <strong>${exp.place}</strong>
        <span class="exp-period">(${exp.period})</span>
      </p>
    `
    )
    .join('');

  return `
    <section class="page-view about-view">
      <h1 class="page-title">${t.title}</h1>

      <div class="about-topics">
        <div class="about-topic">
          <h2 class="about-topic-title">${t.linksTitle}</h2>
          <div class="about-links-row">${links}</div>
        </div>

        <div class="about-topic">
          <h2 class="about-topic-title">${t.whoTitle}</h2>
          <div class="about-prose">
            <p>${t.whoP1}</p>
            <p>${t.whoP2}</p>
          </div>
        </div>

        <div class="about-topic">
          <h2 class="about-topic-title">${t.principlesTitle}</h2>
          <ul class="principle-list">${principlesHtml}</ul>
        </div>

        <div class="about-topic">
          <h2 class="about-topic-title">${t.stackTitle}</h2>
          <div class="stack-matrix">${stackHtml}</div>
        </div>

        <div class="about-topic">
          <h2 class="about-topic-title">${t.projectsTitle}</h2>
          <p class="about-topic-sub">${t.projectsSubtitle}</p>
          <div class="filter-bar" id="project-filters" role="tablist" aria-label="Filtrar projetos">
            ${filtersHtml}
          </div>
          <div class="project-list" id="project-list">${renderProjectsHtml()}</div>
        </div>

        <div class="about-topic">
          <h2 class="about-topic-title">${t.expTitle}</h2>
          <div class="exp-list">${expsHtml}</div>
        </div>
      </div>
    </section>
  `;
}

function renderWritingIndexView() {
  const t = I18N[state.lang].writing;
  const filteredPosts = state.tagFilter
    ? POSTS.filter((p) => p.tags.includes(state.tagFilter))
    : POSTS;

  const activeFilterBar = state.tagFilter
    ? `
      <div class="writing-active-filter">
        <span>${t.filteredBy} <strong>${state.tagFilter}</strong></span>
        <button type="button" class="clear-tag-btn" data-clear-tag="true">${t.clearTag} ×</button>
      </div>
    `
    : '';

  const postsHtml = filteredPosts
    .map((post) => {
      const tagsHtml = post.tags
        .map(
          (tag) =>
            `<button type="button" class="post-tag-pill ${state.tagFilter === tag ? 'is-selected' : ''}" data-post-tag="${tag}">${tag}</button>`
        )
        .join('');

      return `
        <article class="post-item">
          <h2 class="post-item-title">
            <a href="#/writing/${post.slug}">${post.title[state.lang]}</a>
          </h2>
          <p class="post-item-summary">${post.summary[state.lang]}</p>
          <p class="post-item-date">${t.publishedAt} ${post.publishedAt}</p>
          <div class="post-tags">${tagsHtml}</div>
        </article>
      `;
    })
    .join('');

  return `
    <section class="page-view writing-view">
      <h1 class="page-title">${t.title}</h1>
      <p class="writing-intro">${t.intro}</p>
      ${activeFilterBar}
      <div class="post-list">${postsHtml}</div>
    </section>
  `;
}

async function renderPostView(rootEl) {
  const t = I18N[state.lang].writing;
  const post = POSTS.find((p) => p.slug === state.postSlug);

  if (!post) {
    rootEl.innerHTML = `
      <section class="page-view article-view">
        <a href="#/writing" class="back-link">${t.backLink}</a>
        <h1 class="article-title">${t.notFoundTitle}</h1>
        <p class="writing-intro">${t.notFoundBody}</p>
      </section>
    `;
    return;
  }

  const tagsHtml = post.tags
    .map((tag) => `<span class="post-tag-pill">${tag}</span>`)
    .join('');

  rootEl.innerHTML = `
    <article class="page-view article-view">
      <a href="#/writing" class="back-link">${t.backLink}</a>
      <header class="article-header">
        <h1 class="article-title">${post.title[state.lang]}</h1>
        <p class="article-meta">${t.publishedAt} ${post.publishedAt} · ${post.readTime[state.lang]}</p>
        <div class="post-tags">${tagsHtml}</div>
      </header>
      <div class="article-body" id="article-body">
        <p class="article-loading">${t.loading}</p>
      </div>
    </article>
  `;

  const cacheKey = `${post.slug}.${state.lang}`;
  let mdText = postCache.get(cacheKey);
  if (!mdText) {
    try {
      const resp = await fetch(`./posts/${post.slug}.${state.lang}.md`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      mdText = await resp.text();
      postCache.set(cacheKey, mdText);
    } catch {
      mdText = `> ${t.notFoundBody}`;
    }
  }

  // Guard against stale async fetch if user navigated away
  if (state.route !== 'post' || state.postSlug !== post.slug) return;
  const bodyEl = document.getElementById('article-body');
  if (bodyEl) {
    bodyEl.innerHTML = renderMarkdown(mdText);
  }
}

function renderCurrentRoute(scrollTop = false) {
  const rootEl = document.getElementById('view-root');
  if (!rootEl) return;

  updateChrome();

  if (state.route === 'about') {
    rootEl.innerHTML = renderAboutView();
  } else if (state.route === 'writing') {
    rootEl.innerHTML = renderWritingIndexView();
  } else if (state.route === 'post') {
    renderPostView(rootEl);
  } else {
    rootEl.innerHTML = renderHomeView();
  }

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function init() {
  state.lang = getInitialLang();

  // Mount high-fidelity Tux ASCII background
  const tuxEl = document.getElementById('tux-ascii');
  if (tuxEl) {
    tuxEl.innerHTML = TUX_ASCII_HTML;
  }

  const parsed = parseHash();
  state.route = parsed.route;
  state.postSlug = parsed.postSlug;

  renderCurrentRoute(false);

  window.addEventListener('hashchange', () => {
    const next = parseHash();
    state.route = next.route;
    state.postSlug = next.postSlug;
    renderCurrentRoute(true);
  });

  // Bilingual toggle
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      state.lang = state.lang === 'pt' ? 'en' : 'pt';
      try {
        localStorage.setItem(STORAGE_LANG_KEY, state.lang);
      } catch {
        // Ignore storage errors
      }
      renderCurrentRoute(false);
    });
  }

  // Mobile nav drawer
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

  // Delegated interactions inside #view-root (project filters, project expand, post tag filters)
  const rootEl = document.getElementById('view-root');
  if (rootEl) {
    rootEl.addEventListener('click', (event) => {
      const filterBtn = event.target.closest('[data-filter]');
      if (filterBtn) {
        state.projectFilter = filterBtn.getAttribute('data-filter');
        renderCurrentRoute(false);
        return;
      }

      const toggleProjBtn = event.target.closest('[data-toggle-project]');
      if (toggleProjBtn) {
        const id = toggleProjBtn.getAttribute('data-toggle-project');
        if (state.expandedProjects.has(id)) {
          state.expandedProjects.delete(id);
        } else {
          state.expandedProjects.add(id);
        }
        renderCurrentRoute(false);
        return;
      }

      const postTagBtn = event.target.closest('[data-post-tag]');
      if (postTagBtn) {
        const tag = postTagBtn.getAttribute('data-post-tag');
        state.tagFilter = state.tagFilter === tag ? null : tag;
        renderCurrentRoute(false);
        return;
      }

      const clearTagBtn = event.target.closest('[data-clear-tag]');
      if (clearTagBtn) {
        state.tagFilter = null;
        renderCurrentRoute(false);
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', init);
