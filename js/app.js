import { CERTIFICATIONS, I18N, POSTS, PROFILE, PROJECTS, STACK_LAYERS } from './data.js';
import { renderToolIcon } from './icons.js';
import { renderMarkdown } from './markdown.js';
import { TUX_ASCII_HTML } from './tux.js';

const STORAGE_LANG_KEY = 'pvmarcon_lang';
const STORAGE_THEME_KEY = 'pvmarcon_theme';
const postCache = new Map();

const DOWNLOAD_ICON_SVG = `<svg class="btn-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;

const VERIFIED_ICON_SVG = `<svg class="cert-check-icon" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`;

const state = {
  lang: 'en',
  theme: 'dark',
  route: 'home',
  postSlug: null,
  tagFilter: null,
};

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'pt') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'dark';
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#ffffff' : '#000000');
  }
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-pressed', String(theme === 'light'));
  }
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

function updateChrome() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';

  const activeNavRoute = state.route === 'post' ? 'writing' : state.route;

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
  const socialLinks = [
    `<a href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer" class="social-link">github <span class="social-arrow">↗</span></a>`,
    PROFILE.links.linkedin
      ? `<a href="${PROFILE.links.linkedin}" target="_blank" rel="noopener noreferrer" class="social-link">linkedin <span class="social-arrow">↗</span></a>`
      : null,
    PROFILE.links.email
      ? `<a href="${PROFILE.links.email}" class="social-link">email <span class="social-arrow">↗</span></a>`
      : null,
  ]
    .filter(Boolean)
    .join('');

  return `
    <section class="page-view home-view">
      <h1 class="page-title">${PROFILE.displayName}</h1>

      <div class="home-copy">
        <p>
          ${h.p1Prefix}<span class="inline-accent-linux">${h.p1Highlight1}</span>${h.p1Mid}<span class="inline-accent-java">${h.p1Highlight2}</span>${h.p1Mid2}<a href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer" class="editorial-link">${h.p1LinkText}</a>${h.p1Suffix}
        </p>
        <p>${h.p2}</p>
      </div>

      <div class="home-actions">
        <div class="resume-row">
          <a href="${PROFILE.resume.en.href}" download="${PROFILE.resume.en.filename}" class="resume-btn" id="resume-en-btn">
            ${DOWNLOAD_ICON_SVG}
            <span>${h.resumeEn}</span>
          </a>
          <a href="${PROFILE.resume.pt.href}" download="${PROFILE.resume.pt.filename}" class="resume-btn" id="resume-pt-btn">
            ${DOWNLOAD_ICON_SVG}
            <span>${h.resumePt}</span>
          </a>
        </div>
        <div class="home-socials" aria-label="Social links">
          ${socialLinks}
        </div>
      </div>

      <figure class="home-figure">
        <img
          src="./assets/flammarion-1888.jpg"
          alt="${h.artAlt}"
          class="home-artwork"
          width="1280"
          height="1072"
          decoding="async"
        />
        <figcaption class="home-figcaption">${h.artCaption}</figcaption>
      </figure>
    </section>
  `;
}

function renderAboutView() {
  const t = I18N[state.lang].about;

  const links = [
    `<a href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer" class="editorial-link">github</a>`,
    PROFILE.links.linkedin
      ? `<a href="${PROFILE.links.linkedin}" target="_blank" rel="noopener noreferrer" class="editorial-link">linkedin</a>`
      : null,
    PROFILE.links.email
      ? `<a href="${PROFILE.links.email}" class="editorial-link">email</a>`
      : null,
    `<a href="${PROFILE.resume.en.href}" download="${PROFILE.resume.en.filename}" class="editorial-link editorial-link--accent">${t.resumeEn}</a>`,
    `<a href="${PROFILE.resume.pt.href}" download="${PROFILE.resume.pt.filename}" class="editorial-link editorial-link--accent">${t.resumePt}</a>`,
  ]
    .filter(Boolean)
    .join('');

  const stackHtml = STACK_LAYERS.map((layer) => {
    const accentCls = layer.accent === 'java' ? 'stack-layer--java' : 'stack-layer--linux';
    const itemsHtml = layer.items
      .map(
        (item) => `
        <span class="stack-item stack-item--${item.tone}">
          ${renderToolIcon(item.icon)}
          <span>${item.name}</span>
        </span>
      `
      )
      .join('');
    return `
      <div class="stack-layer ${accentCls}">
        <div class="stack-layer-meta">
          <span class="stack-layer-index">${layer.index} / ${layer.key}</span>
          <h3 class="stack-layer-title">${layer.title[state.lang]}</h3>
        </div>
        <div class="stack-items">${itemsHtml}</div>
      </div>
    `;
  }).join('');

  const eduHtml = PROFILE.education[state.lang]
    .map(
      (edu) => `
      <p class="about-text">
        ${edu.prefix}<a href="${edu.url}" target="_blank" rel="noopener noreferrer" class="editorial-link">${edu.school}</a>${edu.suffix}
      </p>
    `
    )
    .join('');

  const certsHtml = CERTIFICATIONS.map(
    (cert) => `
      <a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="cert-card cert-card--${cert.accent}">
        <div class="cert-badge-box">
          <img src="${cert.badgeImg}" alt="${cert.title[state.lang]}" width="68" height="68" loading="lazy" />
        </div>
        <div class="cert-info">
          <span class="cert-status">${VERIFIED_ICON_SVG} ${cert.status[state.lang]}</span>
          <h3 class="cert-title">${cert.title[state.lang]}</h3>
          <p class="cert-issuer">${cert.issuer}</p>
        </div>
        <span class="cert-cta">${cert.cta[state.lang]}</span>
      </a>
    `
  ).join('');

  const expsHtml = PROFILE.experiences[state.lang]
    .map((exp) => {
      const placeHtml = exp.url
        ? `<a href="${exp.url}" target="_blank" rel="noopener noreferrer" class="editorial-link"><strong>${exp.place}</strong></a>`
        : `<strong>${exp.place}</strong>`;
      const content = `${exp.role} · ${placeHtml}`;
      return exp.past
        ? `<p class="exp-item is-past"><del>${content}</del></p>`
        : `<p class="exp-item"><strong>${content}</strong></p>`;
    })
    .join('');

  const projectsHtml = PROJECTS.map(
    (project) => `
      <li class="about-project-item">
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="editorial-link">${project.name}</a>: ${project.description[state.lang]}
      </li>
    `
  ).join('');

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
          <p class="about-text">${t.whoBody}</p>
        </div>

        <div class="about-topic">
          <h2 class="about-topic-title">${t.educationTitle}</h2>
          <div class="edu-list">${eduHtml}</div>
        </div>

        <div class="about-topic">
          <h2 class="about-topic-title">${t.stackTitle}</h2>
          <div class="stack-matrix">${stackHtml}</div>
        </div>

        <div class="about-topic">
          <h2 class="about-topic-title">${t.certificationsTitle}</h2>
          <div class="cert-list">${certsHtml}</div>
        </div>

        <div class="about-topic">
          <h2 class="about-topic-title">${t.expTitle}</h2>
          <div class="exp-list">${expsHtml}</div>
        </div>

        <div class="about-topic">
          <h2 class="about-topic-title">${t.projectsTitle}</h2>
          <ul class="about-project-list">${projectsHtml}</ul>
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
  applyTheme(getInitialTheme());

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

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'pt' : 'en';
      try {
        localStorage.setItem(STORAGE_LANG_KEY, state.lang);
      } catch {
        // Ignore storage errors
      }
      renderCurrentRoute(false);
    });
  }

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(STORAGE_THEME_KEY, nextTheme);
      } catch {
        // Ignore storage errors
      }
    });
  }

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

  const rootEl = document.getElementById('view-root');
  if (rootEl) {
    rootEl.addEventListener('click', (event) => {
      const tocLink = event.target.closest('[data-toc-target]');
      if (tocLink) {
        event.preventDefault();
        const targetId = tocLink.getAttribute('data-toc-target');
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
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
