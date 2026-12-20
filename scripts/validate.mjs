#!/usr/bin/env node
/**
 * Script de validação contínua (CI) do portfólio e blog pvmarcon.github.io.
 * Executa sem dependências externas no Node.js 22+.
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CERTIFICATIONS, I18N, POSTS, PROFILE, PROJECTS, STACK_LAYERS } from '../js/data.js';

const ROOT = resolve(import.meta.dirname, '..');
const errors = [];

function assert(condition, message) {
  if (!condition) {
    errors.push(message);
  }
}

// 1. Verificar arquivos obrigatórios
const requiredFiles = [
  'index.html',
  'css/styles.css',
  'js/data.js',
  'js/icons.js',
  'js/markdown.js',
  'js/tux.js',
  'js/app.js',
  'assets/favicon.svg',
  'assets/flammarion-1888.jpg',
  'assets/pedro-marcon-cv-en.pdf',
  'assets/pedro-marcon-cv-pt.pdf',
  'assets/badges/lfs162.png',
  'assets/badges/cisco-net.png',
  'assets/diagrams/rotasegura-arch.svg',
  'assets/diagrams/cam-arch.svg',
  'assets/diagrams/homelab-arch.svg',
  '.nojekyll',
  '.github/workflows/deploy.yml',
];

for (const rel of requiredFiles) {
  assert(existsSync(resolve(ROOT, rel)), `Arquivo obrigatório ausente: ${rel}`);
}

// 2. Validar sintaxe JavaScript dos módulos
for (const jsFile of ['js/data.js', 'js/icons.js', 'js/markdown.js', 'js/tux.js', 'js/app.js']) {
  try {
    execFileSync(process.execPath, ['--check', resolve(ROOT, jsFile)], { stdio: 'pipe' });
  } catch (err) {
    errors.push(`Erro de sintaxe em ${jsFile}: ${err.stderr?.toString() || err.message}`);
  }
}

// 3. Validar HTML semântico e referências locais de assets
const html = readFileSync(resolve(ROOT, 'index.html'), 'utf8');
const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
assert(h1Matches.length === 1, `Esperado exatamente 1 <h1> em index.html, encontrados: ${h1Matches.length}`);
assert(/<title>.+<\/title>/i.test(html), 'Tag <title> ausente ou vazia em index.html');
assert(/<meta\s+name="description"\s+content="[^"]+"/i.test(html), 'Meta description ausente em index.html');

const localAssetRefs = [...html.matchAll(/(?:href|src)="(\.\/[^"]+)"/g)].map((m) => m[1]);
for (const ref of localAssetRefs) {
  const diskPath = resolve(ROOT, ref);
  assert(existsSync(diskPath), `Asset local referenciado em index.html não existe: ${ref}`);
}

// 4. Validar paridade bilíngue (EN <-> PT-BR)
function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

const enKeys = collectKeys(I18N.en);
const ptKeys = collectKeys(I18N.pt);
const missingInPt = enKeys.filter((k) => !ptKeys.includes(k));
const missingInEn = ptKeys.filter((k) => !enKeys.includes(k));

assert(missingInPt.length === 0, `Chaves ausentes em I18N.pt: ${missingInPt.join(', ')}`);
assert(missingInEn.length === 0, `Chaves ausentes em I18N.en: ${missingInEn.join(', ')}`);

// 5. Validar currículo, educação, certificações, projetos, stack e artigos Markdown
assert(existsSync(resolve(ROOT, PROFILE.resume.en.href)), 'PDF do currículo EN ausente');
assert(existsSync(resolve(ROOT, PROFILE.resume.pt.href)), 'PDF do currículo PT ausente');
assert(
  Array.isArray(PROFILE.education.en) &&
    Array.isArray(PROFILE.education.pt) &&
    PROFILE.education.en.length === PROFILE.education.pt.length &&
    PROFILE.education.en.length >= 1,
  'Educação incompleta em PROFILE'
);
assert(CERTIFICATIONS.length >= 1, 'Lista de certificações vazia');
for (const cert of CERTIFICATIONS) {
  assert(existsSync(resolve(ROOT, cert.badgeImg)), `Badge de certificação ausente: ${cert.badgeImg}`);
}

assert(PROJECTS.length >= 5, `Esperados pelo menos 5 projetos curados, encontrados: ${PROJECTS.length}`);
for (const project of PROJECTS) {
  assert(project.repoUrl.startsWith('https://github.com/'), `URL inválida no projeto ${project.id}`);
  assert(project.description.en && project.description.pt, `Descrição bilíngue incompleta em ${project.id}`);
}

assert(STACK_LAYERS.length === 4, `Esperadas 4 camadas de stack, encontradas: ${STACK_LAYERS.length}`);
for (const layer of STACK_LAYERS) {
  assert(layer.items.length > 0, `Camada de stack vazia: ${layer.key}`);
  for (const item of layer.items) {
    assert(item.name && item.icon, `Item de stack sem nome ou ícone em ${layer.key}`);
  }
}

assert(POSTS.length >= 1, 'Esperado pelo menos 1 artigo em POSTS');
for (const post of POSTS) {
  assert(post.title.en && post.title.pt, `Título bilíngue ausente no post ${post.slug}`);
  assert(post.summary.en && post.summary.pt, `Resumo bilíngue ausente no post ${post.slug}`);
  assert(post.tags.length > 0, `Tags ausentes no post ${post.slug}`);
  for (const lang of ['en', 'pt']) {
    const mdPath = resolve(ROOT, `posts/${post.slug}.${lang}.md`);
    assert(existsSync(mdPath), `Arquivo Markdown ausente: posts/${post.slug}.${lang}.md`);
    if (existsSync(mdPath)) {
      const md = readFileSync(mdPath, 'utf8');
      const imgRefs = [...md.matchAll(/!\[[^\]]*\]\((\.\/[^)\s]+)\)/g)].map((m) => m[1]);
      for (const imgRef of imgRefs) {
        assert(existsSync(resolve(ROOT, imgRef)), `Imagem/diagrama referenciado em ${post.slug}.${lang}.md não existe: ${imgRef}`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('CI validation failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(
  `CI validation passed: ${requiredFiles.length} core files, ${localAssetRefs.length} local assets, ${enKeys.length} i18n keys (EN/PT), ${CERTIFICATIONS.length} certifications, ${PROJECTS.length} projects, ${POSTS.length} long-form bilingual articles.`
);
