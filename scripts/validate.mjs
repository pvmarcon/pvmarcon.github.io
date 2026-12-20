#!/usr/bin/env node
/**
 * Script de validação contínua (CI) do portfólio pvmarcon.github.io.
 * Executa sem dependências externas no Node.js 22+.
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { I18N, PIPELINE_STAGES, PROJECTS, STACK_LAYERS } from '../js/data.js';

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
  'js/terminal.js',
  'js/app.js',
  'assets/favicon.svg',
  '.nojekyll',
  '.github/workflows/deploy.yml',
];

for (const rel of requiredFiles) {
  assert(existsSync(resolve(ROOT, rel)), `Arquivo obrigatório ausente: ${rel}`);
}

// 2. Validar sintaxe JavaScript dos módulos
for (const jsFile of ['js/data.js', 'js/terminal.js', 'js/app.js']) {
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

// 4. Validar paridade bilíngue (PT-BR <-> EN)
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

const ptKeys = collectKeys(I18N.pt);
const enKeys = collectKeys(I18N.en);
const missingInEn = ptKeys.filter((k) => !enKeys.includes(k));
const missingInPt = enKeys.filter((k) => !ptKeys.includes(k));

assert(missingInEn.length === 0, `Chaves ausentes em I18N.en: ${missingInEn.join(', ')}`);
assert(missingInPt.length === 0, `Chaves ausentes em I18N.pt: ${missingInPt.join(', ')}`);

// 5. Validar estrutura dos projetos, stack e pipeline
assert(PROJECTS.length >= 5, `Esperados pelo menos 5 projetos curados, encontrados: ${PROJECTS.length}`);
for (const project of PROJECTS) {
  assert(project.repoUrl.startsWith('https://github.com/'), `URL inválida no projeto ${project.id}`);
  assert(project.role.pt && project.role.en, `Role bilíngue incompleta em ${project.id}`);
  assert(project.summary.pt && project.summary.en, `Summary bilíngue incompleto em ${project.id}`);
  assert(
    project.highlights.pt.length > 0 && project.highlights.en.length > 0,
    `Highlights bilíngues ausentes em ${project.id}`
  );
}

assert(STACK_LAYERS.length === 4, `Esperadas 4 camadas de stack, encontradas: ${STACK_LAYERS.length}`);
assert(PIPELINE_STAGES.length === 4, `Esperados 4 estágios de CI/CD, encontrados: ${PIPELINE_STAGES.length}`);

if (errors.length > 0) {
  console.error('CI validation failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(
  `CI validation passed: ${requiredFiles.length} core files, ${localAssetRefs.length} local assets, ${ptKeys.length} i18n keys (PT/EN), ${PROJECTS.length} curated projects.`
);
