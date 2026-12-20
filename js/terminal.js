import { I18N, PIPELINE_STAGES, PROFILE, PROJECTS, STACK_LAYERS } from './data.js';

const BASE_COMMANDS = [
  'help',
  'neofetch',
  'whoami',
  'uname -a',
  'ls',
  'ls projects',
  'cat stack.yml',
  'cat pipeline.yml',
  'cat about.txt',
  'lang pt',
  'lang en',
  'clear',
];

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatNeofetch(lang) {
  const isPt = lang === 'pt';
  return [
    `<span class="term-key">pvmarcon</span>@<span class="term-key">linux</span>`,
    `<span class="term-muted">──────────────────────────────</span>`,
    `<span class="term-key">role</span>      :: ${isPt ? 'DevOps &amp; Java Developer' : 'DevOps &amp; Java Developer'}`,
    `<span class="term-key">location</span>  :: ${escapeHtml(PROFILE.location[lang])}`,
    `<span class="term-key-java">java</span>      :: Java 17 · Spring Boot 4 · Security · JPA · OpenAPI`,
    `<span class="term-key">devops</span>    :: Linux · Docker · Compose · GitHub Actions · IaC`,
    `<span class="term-key">telemetry</span> :: Grafana · Loki · RabbitMQ · Redis · PostgreSQL`,
    `<span class="term-key">projects</span>  :: ${PROJECTS.length} curated repos (${PROJECTS.map((p) => p.name).join(', ')})`,
    `<span class="term-key">deploy</span>    :: GitHub Pages (OIDC · auto-deploy on push to main)`,
    `<span class="term-key">github</span>    :: <a class="term-link" href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer">${PROFILE.links.github}</a>`,
  ].join('\n');
}

function formatProjectsList(lang) {
  const header = `<span class="term-muted">drwxr-xr-x  pvmarcon  ~/projects (${PROJECTS.length})</span>`;
  const rows = PROJECTS.map((p) => {
    const tagClass = p.accent === 'java' ? 'term-key-java' : 'term-key';
    return `  <span class="${tagClass}">${escapeHtml(p.name.padEnd(15, ' '))}</span>  <span class="term-muted">[${escapeHtml(p.stack.slice(0, 3).join(', '))}]</span>\n                   ${escapeHtml(p.role[lang])}`;
  });
  const tip =
    lang === 'pt'
      ? `\n<span class="term-muted">Dica: execute 'cat RotaSegura' ou 'open cabeleleila'</span>`
      : `\n<span class="term-muted">Tip: run 'cat RotaSegura' or 'open cabeleleila'</span>`;
  return [header, ...rows, tip].join('\n');
}

function formatProjectDetails(project, lang) {
  const tagClass = project.accent === 'java' ? 'term-key-java' : 'term-key';
  const bullets = project.highlights[lang]
    .map((h) => `  <span class="${tagClass}">›</span> ${escapeHtml(h)}`)
    .join('\n');
  return [
    `<span class="term-strong">${escapeHtml(project.name)}</span>  <span class="${tagClass}">(${escapeHtml(project.role[lang])})</span>`,
    `${escapeHtml(project.summary[lang])}`,
    ``,
    bullets,
    ``,
    `<span class="term-muted">stack:</span> ${escapeHtml(project.stack.join(' · '))}`,
    `<span class="term-muted">repo :</span> <a class="term-link" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">${project.repoUrl}</a>`,
  ].join('\n');
}

function formatStackYaml(lang) {
  const lines = ['<span class="term-muted"># stack.yml — DevOps &amp; Java engineering layers</span>'];
  for (const layer of STACK_LAYERS) {
    const keyClass = layer.accent === 'java' ? 'term-key-java' : 'term-key';
    lines.push(`<span class="${keyClass}">${escapeHtml(layer.key)}:</span>  <span class="term-muted"># ${escapeHtml(layer.title[lang])}</span>`);
    for (const item of layer.items) {
      lines.push(`  - ${escapeHtml(item)}`);
    }
  }
  return lines.join('\n');
}

function formatPipelineYaml(lang) {
  const lines = [
    `<span class="term-muted"># .github/workflows/deploy.yml</span>`,
    `<span class="term-key">trigger:</span> push -> main | pull_request`,
    `<span class="term-key">stages:</span>`,
  ];
  for (const stage of PIPELINE_STAGES) {
    lines.push(
      `  <span class="term-strong">${stage.step}. ${escapeHtml(stage.name[lang])}</span>  <span class="term-muted">(${escapeHtml(stage.cmd)})</span>\n     ${escapeHtml(stage.detail[lang])}`
    );
  }
  return lines.join('\n');
}

function formatAboutTxt(lang) {
  const t = I18N[lang].about;
  return [
    `<span class="term-strong">${escapeHtml(PROFILE.displayName)}</span> (${escapeHtml(PROFILE.handle)})`,
    ``,
    `<span class="term-key">[${escapeHtml(t.whoTitle)}]</span>`,
    `${escapeHtml(t.whoBody)}`,
    ``,
    `<span class="term-key-java">[${escapeHtml(t.focusTitle)}]</span>`,
    `${escapeHtml(t.focusBody)}`,
    ``,
    `<span class="term-muted">github:</span> <a class="term-link" href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer">${PROFILE.links.github}</a>`,
  ].join('\n');
}

export function createTerminal({ outputEl, inputEl, formEl, clearBtnEl, shortcutsEl, getLang, setLang }) {
  const history = [];
  let historyIndex = -1;

  function scrollToBottom() {
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function appendEntry(cmd, html, isError = false) {
    const entry = document.createElement('div');
    entry.className = 'term-entry';

    if (cmd !== null) {
      const cmdLine = document.createElement('div');
      cmdLine.className = 'term-cmd-line';
      cmdLine.innerHTML = `<span class="term-prompt-echo"><strong>pvmarcon@linux</strong>:~$</span> <span class="term-cmd-text">${escapeHtml(cmd)}</span>`;
      entry.appendChild(cmdLine);
    }

    if (html) {
      const pre = document.createElement('pre');
      pre.className = isError ? 'term-output-pre term-error' : 'term-output-pre';
      pre.innerHTML = html;
      entry.appendChild(pre);
    }

    outputEl.appendChild(entry);
    scrollToBottom();
  }

  function findProject(query) {
    const q = query.toLowerCase().replace(/\.md$|\.yml$|\.txt$/, '');
    return PROJECTS.find((p) => p.id.toLowerCase() === q || p.name.toLowerCase() === q);
  }

  function execute(rawCommand) {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    history.push(trimmed);
    historyIndex = history.length;

    const lang = getLang();
    const t = I18N[lang].terminal;
    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    if (cmd === 'clear') {
      outputEl.innerHTML = '';
      return;
    }

    if (cmd === 'help') {
      const rows = t.helpLines
        .map(([c, desc]) => `  <span class="term-key">${escapeHtml(c.padEnd(16, ' '))}</span> ${escapeHtml(desc)}`)
        .join('\n');
      appendEntry(trimmed, `<span class="term-strong">${escapeHtml(t.helpHeader)}</span>\n${rows}`);
      return;
    }

    if (cmd === 'neofetch') {
      appendEntry(trimmed, formatNeofetch(lang));
      return;
    }

    if (cmd === 'whoami') {
      appendEntry(trimmed, `${PROFILE.handle} (${PROFILE.displayName}) — DevOps &amp; Java Developer`);
      return;
    }

    if (cmd === 'uname') {
      appendEntry(trimmed, 'Linux pvmarcon-portfolio 6.12.0-devops #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux');
      return;
    }

    if (cmd === 'ls') {
      if (!arg || arg === 'projects' || arg === './projects' || arg === '-la' || arg === '-l') {
        if (!arg || arg === '-la' || arg === '-l') {
          appendEntry(
            trimmed,
            `<span class="term-key">projects/</span>  stack.yml  pipeline.yml  about.txt\n\n${formatProjectsList(lang)}`
          );
        } else {
          appendEntry(trimmed, formatProjectsList(lang));
        }
        return;
      }
      appendEntry(trimmed, `ls: cannot access '${escapeHtml(arg)}': No such file or directory`, true);
      return;
    }

    if (cmd === 'cat') {
      if (!arg) {
        appendEntry(trimmed, escapeHtml(t.catUsage), true);
        return;
      }
      const lower = arg.toLowerCase();
      if (lower === 'stack.yml' || lower === 'stack') {
        appendEntry(trimmed, formatStackYaml(lang));
        return;
      }
      if (lower === 'pipeline.yml' || lower === 'deploy.yml' || lower === 'ci.yml' || lower === 'pipeline') {
        appendEntry(trimmed, formatPipelineYaml(lang));
        return;
      }
      if (lower === 'about.txt' || lower === 'about' || lower === 'sobre') {
        appendEntry(trimmed, formatAboutTxt(lang));
        return;
      }
      const project = findProject(arg);
      if (project) {
        appendEntry(trimmed, formatProjectDetails(project, lang));
        return;
      }
      appendEntry(trimmed, escapeHtml(t.catNotFound(arg)), true);
      return;
    }

    if (cmd === 'open') {
      if (!arg) {
        appendEntry(trimmed, escapeHtml(t.openUsage), true);
        return;
      }
      if (arg.toLowerCase() === 'github') {
        window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer');
        appendEntry(trimmed, escapeHtml(t.openedMsg('GitHub', PROFILE.links.github)));
        return;
      }
      const project = findProject(arg);
      if (project) {
        window.open(project.repoUrl, '_blank', 'noopener,noreferrer');
        appendEntry(trimmed, escapeHtml(t.openedMsg(project.name, project.repoUrl)));
        return;
      }
      appendEntry(trimmed, escapeHtml(t.catNotFound(arg)), true);
      return;
    }

    if (cmd === 'lang') {
      const next = arg.toLowerCase();
      if (next === 'pt' || next === 'en') {
        setLang(next);
        appendEntry(trimmed, `<span class="term-key">${escapeHtml(I18N[next].terminal.langChanged(next))}</span>`);
      } else {
        appendEntry(trimmed, escapeHtml(t.langInvalid), true);
      }
      return;
    }

    appendEntry(trimmed, escapeHtml(t.notFound(cmd)), true);
  }

  function renderInitialBanner() {
    const lang = getLang();
    outputEl.innerHTML = '';
    appendEntry('neofetch', formatNeofetch(lang));
    appendEntry(null, `<span class="term-muted">${escapeHtml(I18N[lang].terminal.welcomeHint)}</span>`);
  }

  function updatePlaceholder() {
    const lang = getLang();
    inputEl.placeholder = I18N[lang].terminal.promptHint;
  }

  formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = inputEl.value;
    inputEl.value = '';
    execute(value);
  });

  inputEl.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
      if (history.length === 0) return;
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      inputEl.value = history[historyIndex];
    } else if (event.key === 'ArrowDown') {
      if (history.length === 0) return;
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      inputEl.value = historyIndex === history.length ? '' : history[historyIndex];
    } else if (event.key === 'Tab') {
      const current = inputEl.value.trim().toLowerCase();
      if (!current) return;
      const dynamicCommands = [
        ...BASE_COMMANDS,
        ...PROJECTS.map((p) => `cat ${p.name}`),
        ...PROJECTS.map((p) => `open ${p.name}`),
      ];
      const match = dynamicCommands.find((c) => c.toLowerCase().startsWith(current));
      if (match) {
        event.preventDefault();
        inputEl.value = match;
      }
    }
  });

  clearBtnEl.addEventListener('click', () => {
    outputEl.innerHTML = '';
    inputEl.focus();
  });

  shortcutsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('.cmd-chip');
    if (!btn) return;
    const cmd = btn.getAttribute('data-cmd');
    if (cmd) {
      execute(cmd);
      inputEl.focus();
    }
  });

  outputEl.addEventListener('click', (event) => {
    if (event.target.closest('a')) return;
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) return;
    inputEl.focus();
  });

  updatePlaceholder();
  renderInitialBanner();

  return {
    refreshLanguage() {
      updatePlaceholder();
      if (history.length === 0) {
        renderInitialBanner();
      }
    },
    focus() {
      inputEl.focus();
    },
    execute,
  };
}
