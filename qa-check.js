#!/usr/bin/env node
/**
 * Script automático de QA para Bibia Estudos (Vet).
 * Valida sintaxe JS, HTML inline, assets/links, MODEL_KEYS 3D,
 * bancos de questões (AGENTES_DATA & IMUNO_DATA), regras de simulado/Relâmpago e CSS crítico.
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

const htmlFiles = ['index.html', 'agentes-infecciosos.html', 'imunologia-3d.html'];
for (const htmlFile of htmlFiles) {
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

console.log('\n=== 2. Links internos e assets (HTML + Labs) ===');
for (const htmlFile of htmlFiles) {
  const html = read(htmlFile);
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

console.log('\n=== 3. Chaves 3D (MODEL_KEYS vs mount3DStage) ===');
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
  for (const m of labsSrc.matchAll(/\{\s*key:\s*'([a-z0-9_]+)'/gi)) {
    const k = m[1];
    if (mod.MODEL_KEYS.includes(k)) usedKeys.add(k);
  }
  if (labsFile === 'imuno-labs.js') {
    for (const m of labsSrc.matchAll(/V_TYPES\s*=\s*\[([\s\S]*?)\];/g)) {
      for (const km of m[1].matchAll(/key:\s*'([a-z0-9_]+)'/g)) usedKeys.add(km[1]);
    }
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

check3DPair('agentes-3d.js', 'agentes-labs.js', 'Agentes3D');
check3DPair('imuno-3d.js', 'imuno-labs.js', 'Imuno3D');

// Regressão crítica: i_fagocitose highlight keys
const imuno3dSrc = read('imuno-3d.js');
if (imuno3dSrc.includes("reg.register('igg_cd32'") && imuno3dSrc.includes("reg.register('c3b_cd35'")) {
  ok('imuno-3d.js registra chaves igg_cd32 e c3b_cd35 no fagócito');
} else {
  fail('imuno-3d.js precisa registrar igg_cd32 e c3b_cd35 em buildFagocitoOpson');
}

console.log('\n=== 4. Integridade dos bancos de dados (AGENTES_DATA & IMUNO_DATA) ===');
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

  const sim1Obj = OBJETIVAS.filter(q => q.sim === 1).length;
  const sim2Obj = OBJETIVAS.filter(q => q.sim === 2).length;
  const sim1Diss = DISSERTATIVAS.filter(d => d.sim === 1).length;
  const sim2Diss = DISSERTATIVAS.filter(d => d.sim === 2).length;
  if (sim1Obj !== 12 || sim2Obj !== 12) fail(`${file}: sim1/sim2 objetivas devem ter 12 cada (achado ${sim1Obj}/${sim2Obj})`);
  if (sim1Diss !== 3 || sim2Diss !== 3) fail(`${file}: sim1/sim2 dissertativas devem ter 3 cada (achado ${sim1Diss}/${sim2Diss})`);

  FLASHCARDS.forEach((f, i) => {
    if (!f.q || !f.a || !f.mat) fail(`${file} FLASHCARDS[${i}] incompleto`);
  });

  RELAMPAGO.forEach((r, i) => {
    if (!Array.isArray(r.opts) || r.opts.length < 3) fail(`${file} RELAMPAGO[${i}] opções inválidas`);
    if (typeof r.ok !== 'number' || r.ok < 0 || r.ok >= r.opts.length) fail(`${file} RELAMPAGO[${i}] ok inválido`);
    if (!r.exp || r.exp.trim().length < 10) fail(`${file} RELAMPAGO[${i}] sem explicação`);
    if (!r.dicaErro || r.dicaErro.trim().length < 10) fail(`${file} RELAMPAGO[${i}] sem dicaErro`);
  });

  OBJETIVAS.forEach((q, i) => {
    if (!Array.isArray(q.opts) || q.opts.length !== 4) fail(`${file} OBJETIVAS[${i}] precisa ter 4 opções`);
    if (typeof q.ok !== 'number' || q.ok < 0 || q.ok >= q.opts.length) fail(`${file} OBJETIVAS[${i}] ok inválido`);
    if (!q.exp || q.exp.trim().length < 10) fail(`${file} OBJETIVAS[${i}] sem explicação`);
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
  });

  ok(`${file}: ${FLASHCARDS.length} flashcards, ${RELAMPAGO.length} relâmpago c/ dicaErro, ${OBJETIVAS.length} objetivas, ${DISSERTATIVAS.length} dissertativas A–D`);
}

checkDataFile('agentes-data.js', 'AGENTES_DATA', { flash: 36, rel: 20, obj: 24, diss: 6 });
checkDataFile('imuno-data.js', 'IMUNO_DATA', { flash: 40, rel: 25, obj: 30, diss: 6 });

console.log('\n=== 5. Regressões críticas (content.js, timers, estado e CSS) ===');
const contentSrc = read('content.js');
if (contentSrc.includes('["CDV","Cinomose canina"]') && !contentSrc.includes('"Cinose, adenovírus')) {
  ok('content.js grafia correta de "Cinomose" aplicada');
} else {
  fail('content.js ainda possui grafia incorreta "Cinose" em tabela/opções');
}

for (const labFile of ['agentes-labs.js', 'imuno-labs.js']) {
  const src = read(labFile);
  if (src.includes('stopTimers: clearActiveTimer')) ok(`${labFile} expõe stopTimers`);
  else fail(`${labFile} não expõe stopTimers`);

  if (/\blet timer\s*=/.test(src)) fail(`${labFile} possui timer local sem gerenciamento central (risco de leak)`);
  else ok(`${labFile} sem timers locais órfãos`);
}

const cssSrc = read('styles.css');
for (const cls of ['.subject-switch', '.subject-pill', '.badge-new', '.storage-warning']) {
  if (cssSrc.includes(cls)) ok(`styles.css contém ${cls}`);
  else fail(`styles.css ausente: ${cls}`);
}

for (const page of ['agentes-infecciosos.html', 'imunologia-3d.html']) {
  const html = read(page);
  for (const token of ['id="storage-warning"', 'resetExamTimer', 'stopTimers()', 'dicaErro', 'grid-area: 1 / 1']) {
    if (html.includes(token)) ok(`${page} contém '${token}'`);
    else fail(`${page} está sem '${token}'`);
  }
  if (html.includes('Voltar para Imuno &amp; Vacina')) {
    fail(`${page} ainda contém topbar-link desatualizada "Voltar para Imuno & Vacina"`);
  }
}

console.log('\n-----------------------------------------');
console.log(`Resumo QA: ${checksPassed} verificações OK | ${warnings.length} avisos | ${errors.length} erros`);
if (errors.length > 0) {
  process.exit(1);
}
console.log('Tudo limpo! Zero erros encontrados.');
