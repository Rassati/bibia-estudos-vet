#!/usr/bin/env node
/**
 * Script automático de QA para Bibia Estudos Vet 2.0.
 * Valida sintaxe JS, HTML inline, assets/links internos, catálogo dos 23 PDFs,
 * MODEL_KEYS 3D (Morfo3D, Agentes3D, Imuno3D), bancos de questões (MORFO_DATA,
 * AGENTES_DATA, IMUNO_DATA), variedade/V-F/2ª chance, paridade Anti-Viés de
 * Tamanho e regressões críticas de CSS/timers/Cinomose.
 *
 * Uso: node qa-check.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const errors = [];
const warnings = [];
let checksPassed = 0;

function ok(msg) {
  checksPassed++;
  console.log(`  [OK] ${msg}`);
}
function fail(msg) {
  errors.push(msg);
  console.error(`  [ERRO] ${msg}`);
}
function warn(msg) {
  warnings.push(msg);
  console.warn(`  [AVISO] ${msg}`);
}

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

console.log('\n=== 1. Sintaxe JavaScript (.js e <script> inline) ===');
const jsFiles = [
  'app.js',
  'core.js',
  'content.js',
  'pdf-catalog.js',
  'shared-ui.js',
  'exam-engine.js',
  'morfo-data.js',
  'morfo-3d.js',
  'morfo-labs.js',
  'agentes-data.js',
  'agentes-3d.js',
  'agentes-labs.js',
  'imuno-data.js',
  'imuno-3d.js',
  'imuno-labs.js'
];

for (const file of jsFiles) {
  if (!exists(file)) {
    fail(`Arquivo JS ausente: ${file}`);
    continue;
  }
  try {
    new vm.Script(read(file), { filename: file });
    ok(`Sintaxe válida: ${file}`);
  } catch (err) {
    fail(`Erro de sintaxe em ${file}: ${err.message}`);
  }
}

const htmlFiles = [
  'index.html',
  'morfologia-3d.html',
  'agentes-infecciosos.html',
  'imunologia-3d.html',
  'biblioteca-pdfs.html',
  'caderno-classico.html'
];

for (const htmlFile of htmlFiles) {
  if (!exists(htmlFile)) {
    fail(`Página HTML ausente: ${htmlFile}`);
    continue;
  }
  const html = read(htmlFile);
  const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
  inlineScripts.forEach((m, i) => {
    try {
      new vm.Script(m[1], { filename: `${htmlFile}#script${i + 1}` });
      ok(`Sintaxe inline válida: ${htmlFile} (script #${i + 1})`);
    } catch (err) {
      fail(`Erro de sintaxe inline em ${htmlFile} #${i + 1}: ${err.message}`);
    }
  });
}

console.log('\n=== 2. Links internos, assets e Catálogo dos 23 PDFs ===');
for (const htmlFile of htmlFiles) {
  if (!exists(htmlFile)) continue;
  const html = read(htmlFile).replace(/<script[\s\S]*?<\/script>/gi, '');
  const refs = [...html.matchAll(/\b(?:href|src)="([^"]+)"/gi)].map(m => m[1]);
  for (const ref of refs) {
    if (/^(?:https?:|data:|mailto:|#)/i.test(ref)) continue;
    const cleanRef = ref.split('#')[0].split('?')[0];
    if (!cleanRef) continue;
    if (exists(cleanRef)) {
      ok(`${htmlFile} -> ${cleanRef}`);
    } else {
      fail(`Link/asset quebrado em ${htmlFile}: ${ref}`);
    }
  }
}

for (const labFile of ['agentes-labs.js', 'imuno-labs.js']) {
  const src = read(labFile);
  const imgMatches = [...src.matchAll(/['"](img\/[^'"]+)['"]/g)].map(m => m[1]);
  if (imgMatches.length === 0) fail(`Nenhuma imagem img/ encontrada em ${labFile}`);
  for (const imgPath of new Set(imgMatches)) {
    if (exists(imgPath)) ok(`${labFile} -> ${imgPath}`);
    else fail(`Imagem inexistente em ${labFile}: ${imgPath}`);
  }
}

const pdfSandbox = { window: {}, globalThis: {} };
pdfSandbox.window = pdfSandbox;
vm.runInNewContext(read('pdf-catalog.js'), pdfSandbox, { filename: 'pdf-catalog.js' });
const PDF_CATALOG = pdfSandbox.PDF_CATALOG || {};
const pdfIds = Object.keys(PDF_CATALOG);
if (pdfIds.length !== 23) {
  fail(`PDF_CATALOG deve ter 23 PDFs (achado ${pdfIds.length})`);
} else {
  ok(`PDF_CATALOG contém 23 PDFs`);
}

for (const id of pdfIds) {
  const entry = PDF_CATALOG[id];
  if (!entry || !entry.path || !exists(entry.path)) {
    fail(`PDF ausente em disco: ${id} -> ${entry && entry.path}`);
  }
  const baseName = path.basename(entry.path || '');
  if (!/^[a-z0-9-]+\.pdf$/.test(baseName)) {
    fail(`Nome de PDF fora do padrão URL-safe: ${entry.path}`);
  }
}
if (errors.length === 0) ok('Todos os 23 PDFs existem em disco com nomes ASCII URL-safe');

console.log('\n=== 3. Chaves 3D (MODEL_KEYS vs *-labs.js) ===');
function check3DPair(engineFile, labsFile, exportName) {
  const sandbox = { window: {}, globalThis: {} };
  sandbox.window = sandbox;
  sandbox.global = sandbox;
  vm.runInNewContext(read(engineFile), sandbox, { filename: engineFile });
  const mod = sandbox[exportName];
  if (!mod || !Array.isArray(mod.MODEL_KEYS)) {
    fail(`${engineFile} não exportou ${exportName}.MODEL_KEYS`);
    return;
  }
  if (typeof mod.mount !== 'function' || typeof mod.dispose !== 'function') {
    fail(`${engineFile} não exportou mount/dispose em ${exportName}`);
  }

  const labsSrc = read(labsFile);
  const usedKeys = new Set();
  for (const m of labsSrc.matchAll(/mount3DStage\([^,]+,\s*'([a-z0-9_]+)'/gi)) {
    usedKeys.add(m[1]);
  }
  for (const m of labsSrc.matchAll(/mount\([^,]+,\s*'([a-z0-9_]+)'/gi)) {
    if (mod.MODEL_KEYS.includes(m[1])) usedKeys.add(m[1]);
  }
  for (const m of labsSrc.matchAll(/\{\s*key:\s*'([a-z0-9_]+)'/gi)) {
    if (mod.MODEL_KEYS.includes(m[1])) usedKeys.add(m[1]);
  }
  for (const k of mod.MODEL_KEYS) {
    if (new RegExp(`['"]${k}['"]`).test(labsSrc)) usedKeys.add(k);
  }

  for (const k of usedKeys) {
    if (!mod.MODEL_KEYS.includes(k)) {
      fail(`${labsFile} usa modelo 3D '${k}' ausente de ${exportName}.MODEL_KEYS`);
    }
  }
  for (const k of mod.MODEL_KEYS) {
    if (!usedKeys.has(k)) {
      warn(`${exportName}.MODEL_KEYS possui chave '${k}' sem referência direta detectada em ${labsFile}`);
    }
  }
  ok(`${exportName}: ${mod.MODEL_KEYS.length} chaves 3D verificadas contra ${labsFile}`);
}

check3DPair('morfo-3d.js', 'morfo-labs.js', 'Morfo3D');
check3DPair('agentes-3d.js', 'agentes-labs.js', 'Agentes3D');
check3DPair('imuno-3d.js', 'imuno-labs.js', 'Imuno3D');

const imuno3dSrc = read('imuno-3d.js');
if (imuno3dSrc.includes("reg.register('igg_cd32'") && imuno3dSrc.includes("reg.register('c3b_cd35'")) {
  ok('imuno-3d.js registra chaves igg_cd32 e c3b_cd35 no fagócito');
} else {
  fail('imuno-3d.js precisa registrar igg_cd32 e c3b_cd35 em buildFagocitoOpson');
}

console.log('\n=== 4. Integridade dos bancos de questões & Anti-Viés de Tamanho ===');
function validateSrcField(src, label) {
  if (!src) {
    fail(`${label}: sem campo src`);
    return;
  }
  const items = Array.isArray(src) ? src : [src];
  let hasPdfOrExt = false;
  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    if (item.pdf) {
      const entry = PDF_CATALOG[item.pdf];
      if (!entry) {
        fail(`${label}: pdf '${item.pdf}' não existe em PDF_CATALOG`);
      } else {
        const pg = parseInt(item.page, 10);
        if (!Number.isFinite(pg) || pg < 1 || pg > entry.pages) {
          fail(`${label}: página inválida (${item.page}) para '${item.pdf}' (1..${entry.pages})`);
        }
        hasPdfOrExt = true;
      }
    }
    if (item.ext) hasPdfOrExt = true;
  }
  if (!hasPdfOrExt) fail(`${label}: src vazio ou inválido`);
}

function checkLengthParity(items, groupName) {
  if (!items.length) return;
  let strictLong = 0;
  let sumOk = 0;
  let sumWr = 0;
  let wrCount = 0;

  for (const item of items) {
    const lens = item.opts.map(o => String(o || '').trim().length);
    const okLen = lens[item.ok];
    const maxOther = Math.max(...lens.filter((_, idx) => idx !== item.ok));
    if (okLen > maxOther) strictLong++;
    sumOk += okLen;
    lens.forEach((l, idx) => {
      if (idx !== item.ok) {
        sumWr += l;
        wrCount++;
      }
    });
  }

  const maxAllowedLong = Math.floor(items.length / 3);
  const avgOk = sumOk / items.length;
  const avgWr = sumWr / Math.max(1, wrCount);
  const ratio = avgOk / Math.max(1, avgWr);

  if (strictLong > maxAllowedLong) {
    fail(`${groupName}: viés de tamanho — opção correta é a mais longa em ${strictLong}/${items.length} (máx permitido ${maxAllowedLong})`);
  }
  if (ratio < 0.80 || ratio > 1.18) {
    fail(`${groupName}: razão de caracteres avgOk/avgWr fora da faixa (${ratio.toFixed(3)}, esperado 0.80..1.18)`);
  }
  ok(`${groupName}: anti-viés OK (mais longa ${strictLong}/${items.length}, razão=${ratio.toFixed(3)})`);
}

function checkDataFile(file, exportKey, expected) {
  const sandbox = { window: {} };
  vm.runInNewContext(read(file), sandbox, { filename: file });
  const data = sandbox.window[exportKey];
  if (!data) {
    fail(`${file} não definiu window.${exportKey}`);
    return;
  }

  const { FLASHCARDS, RELAMPAGO, OBJETIVAS, DISSERTATIVAS } = data;
  if (FLASHCARDS.length !== expected.flash) fail(`${file}: esperado ${expected.flash} FLASHCARDS, achado ${FLASHCARDS.length}`);
  if (RELAMPAGO.length !== expected.rel) fail(`${file}: esperado ${expected.rel} RELAMPAGO, achado ${RELAMPAGO.length}`);
  if (OBJETIVAS.length !== expected.obj) fail(`${file}: esperado ${expected.obj} OBJETIVAS, achado ${OBJETIVAS.length}`);
  if (DISSERTATIVAS.length !== expected.diss) fail(`${file}: esperado ${expected.diss} DISSERTATIVAS, achado ${DISSERTATIVAS.length}`);

  for (const simNum of [1, 2, 3]) {
    const simObj = OBJETIVAS.filter(q => q.sim === simNum);
    const simDiss = DISSERTATIVAS.filter(d => d.sim === simNum);
    if (simObj.length !== 12) fail(`${file}: sim ${simNum} objetivas deve ter 12 (achado ${simObj.length})`);
    if (simDiss.length !== 3) fail(`${file}: sim ${simNum} dissertativas deve ter 3 (achado ${simDiss.length})`);

    const vfCount = simObj.filter(q => q.tipo === 'vf').length;
    const casoCount = simObj.filter(q => q.tipo === 'caso').length;
    const topoCount = simObj.filter(q => q.tipo === 'topografia').length;
    if (vfCount < 2 || casoCount < 2 || topoCount < 1) {
      fail(`${file} sim ${simNum}: variedade insuficiente (vf=${vfCount}, caso=${casoCount}, topo=${topoCount})`);
    }
    checkLengthParity(simObj, `${file} sim${simNum}`);
  }
  checkLengthParity(RELAMPAGO, `${file} RELAMPAGO`);

  FLASHCARDS.forEach((f, i) => {
    if (!f.q || !f.a || !f.mat) fail(`${file} FLASHCARDS[${i}] incompleto`);
    validateSrcField(f.src, `${file} FLASHCARDS[${i}]`);
  });

  RELAMPAGO.forEach((r, i) => {
    if (!Array.isArray(r.opts) || r.opts.length !== 4) fail(`${file} RELAMPAGO[${i}] precisa de 4 opções`);
    if (typeof r.ok !== 'number' || r.ok < 0 || r.ok >= r.opts.length) fail(`${file} RELAMPAGO[${i}] ok inválido`);
    if (!r.exp || r.exp.trim().length < 10) fail(`${file} RELAMPAGO[${i}] sem explicação`);
    if (!r.dicaErro || r.dicaErro.trim().length < 10) fail(`${file} RELAMPAGO[${i}] sem dicaErro`);
    validateSrcField(r.src, `${file} RELAMPAGO[${i}]`);
  });

  OBJETIVAS.forEach((q, i) => {
    if (!Array.isArray(q.opts) || q.opts.length !== 4) fail(`${file} OBJETIVAS[${i}] precisa ter 4 opções`);
    if (typeof q.ok !== 'number' || q.ok < 0 || q.ok >= q.opts.length) fail(`${file} OBJETIVAS[${i}] ok inválido`);
    if (!q.exp || q.exp.trim().length < 10) fail(`${file} OBJETIVAS[${i}] sem exp`);
    if (!q.dicaErro || q.dicaErro.trim().length < 10) fail(`${file} OBJETIVAS[${i}] sem dicaErro`);
    if (!Array.isArray(q.explicacaoOpcoes) || q.explicacaoOpcoes.length !== 4 || q.explicacaoOpcoes.some(e => !e || e.trim().length < 8)) {
      fail(`${file} OBJETIVAS[${i}] (${q.id}) precisa de explicacaoOpcoes[4] completo`);
    }
    if (!['mc', 'vf', 'caso', 'topografia'].includes(q.tipo)) {
      fail(`${file} OBJETIVAS[${i}] (${q.id}) tipo inválido: ${q.tipo}`);
    }
    if (q.tipo === 'vf' && (!Array.isArray(q.afirmacoes) || q.afirmacoes.length < 3)) {
      fail(`${file} OBJETIVAS[${i}] (${q.id}) tipo 'vf' sem afirmacoes[]`);
    }
    validateSrcField(q.src, `${file} OBJETIVAS[${i}] (${q.id})`);
  });

  DISSERTATIVAS.forEach((d, i) => {
    if (!Array.isArray(d.itens) || d.itens.length !== 4) fail(`${file} DISSERTATIVAS[${i}] precisa ter 4 itens (A-D)`);
    const letras = d.itens.map(it => it.letra).join('');
    if (letras !== 'ABCD') fail(`${file} DISSERTATIVAS[${i}] letras inválidas: ${letras}`);
    d.itens.forEach((it) => {
      if (!it.espelho || !Array.isArray(it.criterios) || it.criterios.length === 0) {
        fail(`${file} DISSERTATIVAS[${i}] item ${it.letra} sem espelho ou critérios`);
      }
    });
    validateSrcField(d.src, `${file} DISSERTATIVAS[${i}] (${d.id})`);
  });

  ok(`${file}: ${FLASHCARDS.length} flashcards, ${RELAMPAGO.length} relâmpago, ${OBJETIVAS.length} objetivas (sim 1–3), ${DISSERTATIVAS.length} dissertativas A–D`);
}

checkDataFile('morfo-data.js', 'MORFO_DATA', { flash: 44, rel: 25, obj: 36, diss: 9 });
checkDataFile('agentes-data.js', 'AGENTES_DATA', { flash: 36, rel: 25, obj: 36, diss: 9 });
checkDataFile('imuno-data.js', 'IMUNO_DATA', { flash: 40, rel: 25, obj: 36, diss: 9 });

console.log('\n=== 5. Regressões críticas (content.js, timers, estado e CSS) ===');
const contentSrc = read('content.js');
if (contentSrc.includes('["CDV","Cinomose canina"]') && !contentSrc.includes('"Cinose, adenovírus')) {
  ok('content.js grafia correta de "Cinomose" preservada');
} else {
  fail('content.js com regressão na grafia "Cinomose"');
}

for (const labFile of ['morfo-labs.js', 'agentes-labs.js', 'imuno-labs.js']) {
  const src = read(labFile);
  if (src.includes('stopTimers: clearActiveTimer')) ok(`${labFile} expõe stopTimers`);
  else fail(`${labFile} não expõe stopTimers`);

  if (/\blet timer\s*=/.test(src)) fail(`${labFile} possui timer local sem gerenciamento central (risco de leak)`);
  else ok(`${labFile} sem timers locais órfãos`);

  if (src.includes('renderSourceBadges')) ok(`${labFile} usa renderSourceBadges`);
  else fail(`${labFile} não chama renderSourceBadges`);
}

const cssSrc = read('styles.css') + '\n' + read('shared-ui.css');
for (const cls of ['.subject-switch', '.subject-pill', '.storage-warning', '.source-chip', '.exam-mode-bar', '.vf-list', '.opt-explain-list', '.hub-grid', '.pdf-lib-grid']) {
  if (cssSrc.includes(cls)) ok(`CSS contém ${cls}`);
  else fail(`CSS ausente: ${cls}`);
}

for (const page of ['morfologia-3d.html', 'agentes-infecciosos.html', 'imunologia-3d.html']) {
  const html = read(page);
  for (const token of ['id="storage-warning"', 'shared-ui.css', 'shared-ui.js', 'pdf-catalog.js', 'exam-engine.js', 'BibiaExamEngine.init', 'stopTimers()']) {
    if (html.includes(token)) ok(`${page} contém '${token}'`);
    else fail(`${page} está sem '${token}'`);
  }
  if (html.includes('Voltar para Imuno &amp; Vacina')) {
    fail(`${page} ainda contém topbar-link desatualizada`);
  }
}

console.log('\n-----------------------------------------');
console.log(`Resumo QA: ${checksPassed} verificações OK | ${warnings.length} avisos | ${errors.length} erros`);
if (errors.length > 0) {
  process.exit(1);
}
console.log('Tudo limpo! Zero erros encontrados.');
