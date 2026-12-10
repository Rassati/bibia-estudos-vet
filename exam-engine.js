(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.BibiaExamEngine = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  const DEFAULT_TAG_CLASSES = {
    // Morfologia
    'Histologia': 'ag-morfo',
    'Digestório': 'ag-bact',
    'Respiratório': 'ag-inata',
    'Cardiovascular': 'ag-antic',
    'Urinário': 'ag-adapt',
    'Genital Feminino': 'ag-antic',
    'Genital Masculino': 'ag-comp',
    'Olhos e Orelha': 'ag-vac',
    'Sentidos': 'ag-vac',
    // Agentes
    'Bacteriologia': 'ag-bact',
    'Micologia': 'ag-mico',
    'Virologia': 'ag-viro',
    'Parasitologia': 'ag-para',
    // Imunologia
    'Componentes': 'ag-comp',
    'Inata': 'ag-inata',
    'Adaptativa': 'ag-adapt',
    'Anticorpos': 'ag-antic',
    'Vacinação': 'ag-vac'
  };

  function escapeHtml(value) {
    if (window.BibiaUI && typeof window.BibiaUI.escapeHtml === 'function') {
      return window.BibiaUI.escapeHtml(value);
    }
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleCopy(arr) {
    const copy = Array.isArray(arr) ? arr.slice() : [];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderSourcesHtml(src) {
    if (!src || typeof window.renderSourceBadges !== 'function') return '';
    return window.renderSourceBadges(src) || '';
  }

  function fmtTime(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return h > 0 ? `${String(h).padStart(2, '0')}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function createInstance(config) {
    const cfg = config || {};
    const storageKey = cfg.storageKey || 'bibia_exam_v1';
    const legacyKeys = Array.isArray(cfg.legacyStorageKeys)
      ? cfg.legacyStorageKeys
      : storageKey === 'bibia_agentes_v1'
        ? ['bibia-agentes-infecciosos-v1']
        : storageKey === 'bibia_imuno_v1'
          ? ['bibia-imunologia-3d-v1']
          : storageKey === 'bibia_morfo_v1'
            ? ['bibia-morfologia-3d-v1']
            : [];

    const dataObj = cfg.data || (cfg.dataObjName ? window[cfg.dataObjName] : null) || {};
    const FLASHCARDS = Array.isArray(dataObj.FLASHCARDS) ? dataObj.FLASHCARDS : [];
    const RELAMPAGO = Array.isArray(dataObj.RELAMPAGO) ? dataObj.RELAMPAGO : [];
    const OBJETIVAS = Array.isArray(dataObj.OBJETIVAS) ? dataObj.OBJETIVAS : [];
    const DISSERTATIVAS = Array.isArray(dataObj.DISSERTATIVAS) ? dataObj.DISSERTATIVAS : [];

    const hasSim3 = OBJETIVAS.some(q => q.sim === 3) || DISSERTATIVAS.some(d => d.sim === 3);

    function tagClass(mat) {
      if (typeof cfg.tagClassFn === 'function') return cfg.tagClassFn(mat);
      if (DEFAULT_TAG_CLASSES[mat]) return DEFAULT_TAG_CLASSES[mat];
      return 'ag-geral';
    }

    function blankExamSlot() {
      return {
        randObjIds: [],
        randDissIds: [],
        qState: {},
        graded: false,
        dissText: {},
        dissCrit: {},
        dissOpen: {},
        timer: { elapsedMs: 0, runningSince: null }
      };
    }

    function defaultState() {
      return {
        checks: {},
        flash: {},
        relBest: 0,
        examMode: cfg.defaultExamMode || 'sim1',
        studyMode: 'estudo',
        exams: {}
      };
    }

    function migrateLegacyIntoState(parsed) {
      const hadExistingSlot = mode => Boolean(parsed && parsed.exams && parsed.exams[mode] && typeof parsed.exams[mode] === 'object');
      const base = Object.assign(defaultState(), parsed || {});
      if (!base.checks || typeof base.checks !== 'object') base.checks = {};
      if (!base.flash || typeof base.flash !== 'object') base.flash = {};
      if (!base.exams || typeof base.exams !== 'object') base.exams = {};
      if (!['estudo', 'seca'].includes(base.studyMode)) base.studyMode = 'estudo';

      // Migra formato antigo (simObjAns / simObjGraded / simDissText / simDissCrit / simRand* / simDissOpen)
      const legacyMode = ['sim1', 'sim2', 'sim3', 'rand'].includes(base.examMode) ? base.examMode : 'sim1';
      const hasLegacyData =
        (base.simObjAns && Object.keys(base.simObjAns).length > 0) ||
        base.simObjGraded ||
        (base.simDissText && Object.keys(base.simDissText).length > 0) ||
        (base.simDissCrit && Object.keys(base.simDissCrit).length > 0) ||
        (base.simDissOpen && Object.keys(base.simDissOpen).length > 0) ||
        (Array.isArray(base.simRandObjIds) && base.simRandObjIds.length > 0) ||
        (Array.isArray(base.simRandDissIds) && base.simRandDissIds.length > 0);

      if (hasLegacyData && !hadExistingSlot(legacyMode)) {
        const slot = blankExamSlot();
        slot.graded = Boolean(base.simObjGraded);
        slot.randObjIds = Array.isArray(base.simRandObjIds) ? base.simRandObjIds.slice() : [];
        slot.randDissIds = Array.isArray(base.simRandDissIds) ? base.simRandDissIds.slice() : [];
        slot.dissText = Object.assign({}, base.simDissText || {});
        slot.dissCrit = Object.assign({}, base.simDissCrit || {});
        slot.dissOpen = Object.assign({}, base.simDissOpen || {});
        const ans = base.simObjAns || {};
        Object.keys(ans).forEach(qid => {
          const chosen = Number(ans[qid]);
          const qObj = OBJETIVAS.find(q => q.id === qid);
          const isRight = qObj ? chosen === qObj.ok : false;
          slot.qState[qid] = {
            attempts: [chosen],
            wrongTried: (!isRight && slot.graded) ? [chosen] : [],
            chosen,
            finalized: Boolean(slot.graded),
            firstTryOk: Boolean(slot.graded && isRight),
            secondTryOk: false
          };
        });
        base.exams[legacyMode] = slot;
      }

      if (!base.exams.sim1) {
        base.exams.sim1 = blankExamSlot();
      }
      return base;
    }

    function showStorageWarn() {
      if (window.BibiaUI && typeof window.BibiaUI.showStorageWarning === 'function') {
        window.BibiaUI.showStorageWarning();
      } else {
        const w = document.getElementById('storage-warning');
        if (w) w.hidden = false;
      }
    }

    function loadInternalState() {
      const keysToTry = [storageKey, ...legacyKeys];
      let sawError = false;
      for (const k of keysToTry) {
        try {
          const raw = localStorage.getItem(k);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
              return migrateLegacyIntoState(parsed);
            }
          }
        } catch (_) {
          sawError = true;
        }
      }
      if (sawError) showStorageWarn();
      return migrateLegacyIntoState(defaultState());
    }

    let state = cfg.state ? migrateLegacyIntoState(cfg.state) : loadInternalState();
    if (cfg.state) {
      Object.assign(cfg.state, state);
      state = cfg.state;
    }

    function saveState() {
      if (typeof cfg.saveFn === 'function') {
        cfg.saveFn();
        return;
      }
      try {
        localStorage.setItem(storageKey, JSON.stringify(state));
      } catch (_) {
        showStorageWarn();
      }
    }

    function ensureExamSlot(examId) {
      const id = ['sim1', 'sim2', 'sim3', 'rand'].includes(examId) ? examId : 'sim1';
      if (!state.exams || typeof state.exams !== 'object') state.exams = {};
      if (!state.exams[id] || typeof state.exams[id] !== 'object') {
        state.exams[id] = blankExamSlot();
      }
      const slot = state.exams[id];
      if (!slot.qState) slot.qState = {};
      if (!slot.dissText) slot.dissText = {};
      if (!slot.dissCrit) slot.dissCrit = {};
      if (!slot.dissOpen) slot.dissOpen = {};
      if (!slot.timer) slot.timer = { elapsedMs: 0, runningSince: null };
      if (!Array.isArray(slot.randObjIds)) slot.randObjIds = [];
      if (!Array.isArray(slot.randDissIds)) slot.randDissIds = [];
      return slot;
    }

    // ==================== FLASHCARDS ====================
    let flashFilter = 'todas';
    let flashOnlyPending = false;
    let flashDeck = FLASHCARDS.slice();
    let flashIdx = 0;

    function ensureFlashSourceEl() {
      const backFace = document.querySelector('#flashcard-el .ag-back');
      if (!backFace) return null;
      let srcEl = document.getElementById('fc-src');
      if (!srcEl) {
        srcEl = document.createElement('div');
        srcEl.id = 'fc-src';
        const hint = backFace.lastElementChild;
        if (hint) backFace.insertBefore(srcEl, hint);
        else backFace.appendChild(srcEl);
      }
      return srcEl;
    }

    function updateFlashMastery() {
      const el = document.getElementById('flash-mastery');
      if (!el) return;
      const okCount = FLASHCARDS.filter(c => state.flash[c.id] === 'ok').length;
      el.textContent = `${okCount} / ${FLASHCARDS.length} dominados`;
    }

    function renderFlashcard() {
      updateFlashMastery();
      const fcEl = document.getElementById('flashcard-el');
      if (!fcEl) return;
      fcEl.classList.remove('flipped');
      const srcEl = ensureFlashSourceEl();

      const tagEl = document.getElementById('fc-tag');
      const posEl = document.getElementById('fc-pos');
      const qEl = document.getElementById('fc-q');
      const aEl = document.getElementById('fc-a');
      const statusEl = document.getElementById('fc-status');

      if (flashDeck.length === 0) {
        if (tagEl) {
          tagEl.className = 'ag-tag ag-para';
          tagEl.textContent = 'Concluído';
        }
        if (posEl) posEl.textContent = '0 / 0';
        if (qEl) qEl.textContent = 'Nenhuma carta pendente neste filtro! Tudo dominado.';
        if (aEl) aEl.textContent = 'Desative "Só pendentes" para revisar tudo novamente.';
        if (statusEl) statusEl.textContent = '—';
        if (srcEl) srcEl.innerHTML = '';
        return;
      }

      const card = flashDeck[flashIdx];
      if (tagEl) {
        tagEl.className = 'ag-tag ' + tagClass(card.mat);
        tagEl.textContent = card.mat;
      }
      if (posEl) posEl.textContent = `${flashIdx + 1} / ${flashDeck.length}`;
      if (qEl) qEl.textContent = card.q;
      if (aEl) aEl.textContent = card.a;
      if (statusEl) {
        const st = state.flash[card.id];
        statusEl.textContent = st === 'ok' ? 'Dominada ✓' : st === 'rev' ? 'Revisar ↻' : 'Pendente';
      }
      if (srcEl) {
        srcEl.innerHTML = renderSourcesHtml(card.src);
      }
    }

    function rebuildFlashDeck() {
      flashDeck = FLASHCARDS.filter(c => {
        if (flashFilter !== 'todas' && c.mat !== flashFilter) return false;
        if (flashOnlyPending && state.flash[c.id] === 'ok') return false;
        return true;
      });
      if (flashIdx >= flashDeck.length) flashIdx = 0;
      renderFlashcard();
    }

    function bindFlashcards() {
      const flashEl = document.getElementById('flashcard-el');
      if (!flashEl || !FLASHCARDS.length) return;

      flashEl.addEventListener('click', (e) => {
        if (e.target.closest('a.source-chip')) return;
        flashEl.classList.toggle('flipped');
      });
      flashEl.addEventListener('keydown', (e) => {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          flashEl.classList.toggle('flipped');
        }
      });

      document.querySelectorAll('#flash-filters .ag-chip').forEach(ch => {
        ch.addEventListener('click', () => {
          document.querySelectorAll('#flash-filters .ag-chip').forEach(x => x.classList.remove('active'));
          ch.classList.add('active');
          flashFilter = ch.dataset.mat || 'todas';
          flashIdx = 0;
          rebuildFlashDeck();
        });
      });

      const btnPending = document.getElementById('btn-flash-pending');
      if (btnPending) {
        btnPending.addEventListener('click', () => {
          flashOnlyPending = !flashOnlyPending;
          btnPending.classList.toggle('secondary', !flashOnlyPending);
          flashIdx = 0;
          rebuildFlashDeck();
        });
      }

      const btnShuffle = document.getElementById('btn-flash-shuffle');
      if (btnShuffle) {
        btnShuffle.addEventListener('click', () => {
          flashDeck = shuffleCopy(flashDeck);
          flashIdx = 0;
          renderFlashcard();
        });
      }

      const btnPrev = document.getElementById('btn-fc-prev');
      if (btnPrev) {
        btnPrev.addEventListener('click', () => {
          if (!flashDeck.length) return;
          flashIdx = (flashIdx - 1 + flashDeck.length) % flashDeck.length;
          renderFlashcard();
        });
      }

      const btnNext = document.getElementById('btn-fc-next');
      if (btnNext) {
        btnNext.addEventListener('click', () => {
          if (!flashDeck.length) return;
          flashIdx = (flashIdx + 1) % flashDeck.length;
          renderFlashcard();
        });
      }

      const btnOk = document.getElementById('btn-fc-ok');
      if (btnOk) {
        btnOk.addEventListener('click', () => {
          if (!flashDeck.length) return;
          const cur = flashDeck[flashIdx];
          state.flash[cur.id] = 'ok';
          saveState();
          if (flashOnlyPending) rebuildFlashDeck();
          else {
            flashIdx = (flashIdx + 1) % flashDeck.length;
            renderFlashcard();
          }
        });
      }

      const btnRev = document.getElementById('btn-fc-review');
      if (btnRev) {
        btnRev.addEventListener('click', () => {
          if (!flashDeck.length) return;
          const cur = flashDeck[flashIdx];
          state.flash[cur.id] = 'rev';
          saveState();
          flashIdx = (flashIdx + 1) % flashDeck.length;
          renderFlashcard();
        });
      }

      rebuildFlashDeck();
    }

    // ==================== RELÂMPAGO ====================
    let relDeck = [];
    let relIdx = 0;
    let relScore = 0;
    let relStreak = 0;
    let relAnswered = false;
    let relAttempts = 0;

    function initRelampago() {
      if (!RELAMPAGO.length) return;
      relDeck = shuffleCopy(RELAMPAGO).map(item => {
        const pairs = item.opts.map((txt, idx) => ({ txt, isOk: idx === item.ok }));
        const shuffled = shuffleCopy(pairs);
        return {
          mat: item.mat,
          q: item.q,
          opts: shuffled.map(p => p.txt),
          ok: shuffled.findIndex(p => p.isOk),
          dicaErro: item.dicaErro,
          exp: item.exp,
          src: item.src
        };
      });
      relIdx = 0;
      relScore = 0;
      relStreak = 0;
      relAnswered = false;
      relAttempts = 0;
      renderRelampago();
    }

    function renderRelampago() {
      const stage = document.getElementById('rel-stage');
      if (!stage) return;

      const bestEl = document.getElementById('rel-best');
      const scoreEl = document.getElementById('rel-score');
      const streakEl = document.getElementById('rel-streak');
      const posEl = document.getElementById('rel-pos');

      if (bestEl) bestEl.textContent = state.relBest || 0;
      if (scoreEl) scoreEl.textContent = relScore;
      if (streakEl) streakEl.textContent = relStreak;

      if (relIdx >= relDeck.length) {
        if (posEl) posEl.textContent = `${relDeck.length} / ${relDeck.length}`;
        stage.innerHTML = `
          <div style="text-align:center;padding:20px 10px;">
            <h3>Rodada Finalizada!</h3>
            <p>Você acertou <strong>${relScore} de ${relDeck.length}</strong> casos rápidos.</p>
            <button class="button" id="btn-rel-again" type="button">Jogar Novamente</button>
          </div>
        `;
        const againBtn = stage.querySelector('#btn-rel-again');
        if (againBtn) againBtn.addEventListener('click', initRelampago);
        return;
      }

      if (posEl) posEl.textContent = `${relIdx + 1} / ${relDeck.length}`;
      const cur = relDeck[relIdx];
      relAnswered = false;
      relAttempts = 0;

      stage.innerHTML = `
        <div style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="ag-tag ${tagClass(cur.mat)}">${escapeHtml(cur.mat)}</span>
          <span class="ag-muted">Até 2 tentativas · Dica fácil se errar a 1ª</span>
        </div>
        <p style="font-size:1.03rem;font-weight:700;margin:6px 0 12px;">${escapeHtml(cur.q)}</p>
        <div class="ag-opts">
          ${cur.opts.map((op, i) => `<button type="button" class="ag-opt" data-relopt="${i}"><strong>${String.fromCharCode(65 + i)})</strong> <span>${escapeHtml(op)}</span></button>`).join('')}
        </div>
        <div class="ag-fb" id="rel-fb" role="status"></div>
        <div style="margin-top:14px;display:flex;justify-content:flex-end;">
          <button type="button" class="button" id="btn-rel-next" style="display:none;">Próximo Caso →</button>
        </div>
      `;

      stage.querySelectorAll('.ag-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          if (relAnswered || btn.disabled) return;
          const chosen = Number(btn.dataset.relopt);
          const isOk = chosen === cur.ok;
          const fb = document.getElementById('rel-fb');
          relAttempts++;

          if (!isOk && relAttempts === 1) {
            btn.classList.add('wrong');
            btn.disabled = true;
            fb.className = 'ag-fb show warn';
            fb.innerHTML = `<strong>Ainda não! Mais 1 chance (dica):</strong> ${escapeHtml(cur.dicaErro || 'Releia o enunciado com atenção e tente outra alternativa.')}`;
            const nextOpt = stage.querySelector('.ag-opt:not([disabled])');
            if (nextOpt) nextOpt.focus({ preventScroll: true });
            return;
          }

          relAnswered = true;
          stage.querySelectorAll('.ag-opt').forEach((b, idx) => {
            b.disabled = true;
            if (idx === cur.ok) b.classList.add('correct');
            else if (idx === chosen) b.classList.add('wrong');
          });

          const srcHtml = renderSourcesHtml(cur.src);
          if (isOk) {
            fb.className = 'ag-fb show ok';
            fb.innerHTML = `<strong>${relAttempts === 1 ? 'Acertou de primeira!' : 'Boa! Acertou na 2ª chance!'}</strong> ${escapeHtml(cur.exp)}${srcHtml}`;
            relScore++;
            relStreak++;
            if (relScore > (state.relBest || 0)) {
              state.relBest = relScore;
              saveState();
            }
          } else {
            fb.className = 'ag-fb show err';
            fb.innerHTML = `<strong>Errou as 2 chances:</strong> ${escapeHtml(cur.exp)}${srcHtml}`;
            relStreak = 0;
          }

          if (scoreEl) scoreEl.textContent = relScore;
          if (streakEl) streakEl.textContent = relStreak;
          if (bestEl) bestEl.textContent = state.relBest || 0;
          const nextBtn = document.getElementById('btn-rel-next');
          if (nextBtn) {
            nextBtn.style.display = 'inline-flex';
            nextBtn.focus({ preventScroll: true });
          }
        });
      });

      const nextBtn = document.getElementById('btn-rel-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          relIdx++;
          renderRelampago();
        });
      }
    }

    function bindRelampago() {
      const btnRestart = document.getElementById('btn-rel-restart');
      if (btnRestart) btnRestart.addEventListener('click', initRelampago);
      initRelampago();
    }

    // ==================== PROVAS / SIMULADOS ====================
    let currentExamMode = ['sim1', 'sim2', 'sim3', 'rand'].includes(state.examMode) ? state.examMode : 'sim1';
    if (currentExamMode === 'sim3' && !hasSim3) currentExamMode = 'sim1';
    let currentObj = [];
    let currentDiss = [];
    let uiTimerInterval = null;

    function getExamElapsedMs(slot) {
      const t = slot.timer || { elapsedMs: 0, runningSince: null };
      const base = Number(t.elapsedMs) || 0;
      if (t.runningSince) {
        return base + Math.max(0, Date.now() - Number(t.runningSince));
      }
      return base;
    }

    function updateTimerDisplay() {
      const timerEl = document.getElementById('exam-timer');
      const toggleBtn = document.getElementById('btn-timer-toggle');
      const slot = ensureExamSlot(currentExamMode);
      if (timerEl) timerEl.textContent = fmtTime(getExamElapsedMs(slot));
      if (toggleBtn) {
        if (slot.graded) {
          toggleBtn.textContent = 'Tempo encerrado';
          toggleBtn.disabled = true;
        } else {
          toggleBtn.disabled = false;
          toggleBtn.textContent = slot.timer.runningSince
            ? 'Pausar Timer'
            : getExamElapsedMs(slot) > 0
              ? 'Retomar Timer'
              : 'Iniciar Timer';
        }
      }
    }

    function stopUiTimerInterval() {
      if (uiTimerInterval) {
        clearInterval(uiTimerInterval);
        uiTimerInterval = null;
      }
    }

    function ensureUiTimerInterval() {
      const slot = ensureExamSlot(currentExamMode);
      if (!slot.timer.runningSince || slot.graded) {
        stopUiTimerInterval();
        return;
      }
      if (!uiTimerInterval) {
        uiTimerInterval = setInterval(updateTimerDisplay, 500);
      }
    }

    function pauseExamTimer(saveNow = true) {
      const slot = ensureExamSlot(currentExamMode);
      if (slot.timer.runningSince) {
        slot.timer.elapsedMs = getExamElapsedMs(slot);
        slot.timer.runningSince = null;
        if (saveNow) saveState();
      }
      stopUiTimerInterval();
      updateTimerDisplay();
    }

    function startOrResumeExamTimer() {
      const slot = ensureExamSlot(currentExamMode);
      if (slot.graded) return;
      if (!slot.timer.runningSince) {
        slot.timer.runningSince = Date.now();
        saveState();
      }
      ensureUiTimerInterval();
      updateTimerDisplay();
    }

    function resetExamTimer() {
      const slot = ensureExamSlot(currentExamMode);
      slot.timer = { elapsedMs: 0, runningSince: null };
      stopUiTimerInterval();
      saveState();
      updateTimerDisplay();
    }

    function buildRandomExamQuestions(slot, forceNew) {
      if (!forceNew && (slot.randObjIds.length > 0 || slot.randDissIds.length > 0)) {
        const restoredObj = slot.randObjIds.map(id => OBJETIVAS.find(q => q.id === id)).filter(Boolean);
        const restoredDiss = slot.randDissIds.map(id => DISSERTATIVAS.find(d => d.id === id)).filter(Boolean);
        const objOk = !OBJETIVAS.length || restoredObj.length > 0;
        const dissOk = !DISSERTATIVAS.length || restoredDiss.length > 0;
        if (objOk && dissOk) {
          currentObj = restoredObj;
          currentDiss = restoredDiss;
          return;
        }
      }

      const objTarget = Math.min(12, OBJETIVAS.length);
      const mats = Array.from(new Set(OBJETIVAS.map(q => q.mat)));
      const perMat = Math.max(1, Math.floor(objTarget / Math.max(1, mats.length)));
      const picked = [];
      const leftovers = [];
      mats.forEach(m => {
        const pool = shuffleCopy(OBJETIVAS.filter(q => q.mat === m));
        picked.push(...pool.slice(0, perMat));
        leftovers.push(...pool.slice(perMat));
      });
      if (picked.length < objTarget) {
        picked.push(...shuffleCopy(leftovers).slice(0, objTarget - picked.length));
      }
      currentObj = shuffleCopy(picked.slice(0, objTarget));

      const dissTarget = Math.min(3, DISSERTATIVAS.length);
      const dissMats = Array.from(new Set(DISSERTATIVAS.map(d => d.mat)));
      const dPicked = [];
      const dLeftovers = [];
      shuffleCopy(dissMats).forEach(m => {
        const pool = shuffleCopy(DISSERTATIVAS.filter(d => d.mat === m));
        if (pool.length && dPicked.length < dissTarget) {
          dPicked.push(pool[0]);
          dLeftovers.push(...pool.slice(1));
        } else {
          dLeftovers.push(...pool);
        }
      });
      if (dPicked.length < dissTarget) {
        dPicked.push(...shuffleCopy(dLeftovers).slice(0, dissTarget - dPicked.length));
      }
      currentDiss = dPicked.slice(0, dissTarget);

      slot.randObjIds = currentObj.map(q => q.id);
      slot.randDissIds = currentDiss.map(d => d.id);
      saveState();
    }

    function buildExamQuestions(mode, forceNewRandom) {
      const slot = ensureExamSlot(mode);
      if (mode === 'sim1') {
        currentObj = OBJETIVAS.filter(q => q.sim === 1);
        currentDiss = DISSERTATIVAS.filter(d => d.sim === 1);
      } else if (mode === 'sim2') {
        currentObj = OBJETIVAS.filter(q => q.sim === 2);
        currentDiss = DISSERTATIVAS.filter(d => d.sim === 2);
      } else if (mode === 'sim3') {
        currentObj = OBJETIVAS.filter(q => q.sim === 3);
        currentDiss = DISSERTATIVAS.filter(d => d.sim === 3);
      } else {
        buildRandomExamQuestions(slot, Boolean(forceNewRandom));
      }
    }

    function getExamLabel(mode) {
      if (mode === 'sim1') return 'Simulado 1';
      if (mode === 'sim2') return 'Simulado 2';
      if (mode === 'sim3') return 'Simulado 3';
      return 'Prova Aleatória';
    }

    function getExamStatusBadge(mode) {
      const slot = state.exams?.[mode];
      if (!slot) return '';
      const qPool = mode === 'sim1'
        ? OBJETIVAS.filter(q => q.sim === 1)
        : mode === 'sim2'
          ? OBJETIVAS.filter(q => q.sim === 2)
          : mode === 'sim3'
            ? OBJETIVAS.filter(q => q.sim === 3)
            : (slot.randObjIds || []).map(id => OBJETIVAS.find(q => q.id === id)).filter(Boolean);
      const qs = slot.qState || {};
      const answered = qPool.filter(q => qs[q.id] && (qs[q.id].finalized || qs[q.id].chosen !== undefined && qs[q.id].chosen !== null)).length;
      if (slot.graded) {
        const right = qPool.filter(q => qs[q.id] && qs[q.id].chosen === q.ok).length;
        return `${right}/${qPool.length}`;
      }
      if (answered > 0) return `${answered}/${qPool.length}`;
      return '';
    }

    function ensureExamModeBar() {
      const simPanel = document.getElementById('tab-simulado');
      if (!simPanel) return;
      const topCard = simPanel.querySelector('.card.ag-card');
      if (!topCard) return;

      let bar = document.getElementById('exam-mode-bar');
      if (!bar) {
        // Esconde a fileira antiga de botões [data-exam] para substituir pela barra unificada
        const oldRow = topCard.querySelector('.button-row:has([data-exam])') ||
          Array.from(topCard.querySelectorAll('.button-row')).find(r => r.querySelector('[data-exam]'));
        if (oldRow) oldRow.hidden = true;

        bar = document.createElement('div');
        bar.id = 'exam-mode-bar';
        bar.className = 'exam-mode-bar';
        topCard.appendChild(bar);
      }

      const examsList = [
        { id: 'sim1', label: 'Simulado 1' },
        { id: 'sim2', label: 'Simulado 2' }
      ];
      if (hasSim3) examsList.push({ id: 'sim3', label: 'Simulado 3' });
      examsList.push({ id: 'rand', label: 'Prova Aleatória' });

      const isEstudo = state.studyMode !== 'seca';
      bar.innerHTML = `
        <div class="exam-selector-group" role="group" aria-label="Escolher prova">
          ${examsList.map(ex => {
            const active = currentExamMode === ex.id;
            const badge = getExamStatusBadge(ex.id);
            return `<button type="button" class="exam-pill-btn ${active ? 'active' : ''}" data-exam-select="${ex.id}" ${active ? 'aria-pressed="true"' : 'aria-pressed="false"'}>
              <span>${ex.label}</span>
              ${badge ? `<span class="exam-pill-badge">${badge}</span>` : ''}
            </button>`;
          }).join('')}
        </div>
        <div class="exam-style-group">
          <div class="exam-style-switch" role="group" aria-label="Modo de correção">
            <button type="button" class="exam-style-btn ${isEstudo ? 'active' : ''}" data-study-mode="estudo" aria-pressed="${isEstudo}">Modo Estudo (2ª Chance)</button>
            <button type="button" class="exam-style-btn ${!isEstudo ? 'active' : ''}" data-study-mode="seca" aria-pressed="${!isEstudo}">Modo Prova Seca</button>
          </div>
          <button type="button" class="button secondary mini" id="btn-exam-reset-current">Reiniciar esta prova</button>
        </div>
      `;

      let note = document.getElementById('exam-style-note');
      if (!note) {
        note = document.createElement('p');
        note.id = 'exam-style-note';
        note.className = 'exam-style-note';
        topCard.appendChild(note);
      }
      note.textContent = isEstudo
        ? 'Modo Estudo ativo (padrão): se errar uma alternativa na 1ª tentativa, você recebe uma dica e tem 2ª chance antes de ver o gabarito comentado de A/B/C/D e os links dos PDFs.'
        : 'Modo Prova Seca ativo: 1 escolha por questão sem dicas imediatas; o gabarito comentado de A/B/C/D e os links dos PDFs são revelados ao clicar em "Corrigir Objetivas".';

      bar.querySelectorAll('[data-exam-select]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextMode = btn.dataset.examSelect;
          if (nextMode === currentExamMode) return;
          pauseExamTimer(true);
          loadExam(nextMode, false);
        });
      });

      bar.querySelectorAll('[data-study-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextStyle = btn.dataset.studyMode === 'seca' ? 'seca' : 'estudo';
          if (state.studyMode === nextStyle) return;
          state.studyMode = nextStyle;
          saveState();
          ensureExamModeBar();
          renderExam();
        });
      });

      const resetBtn = document.getElementById('btn-exam-reset-current');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          const isRand = currentExamMode === 'rand';
          const msg = isRand
            ? 'Sortear uma nova Prova Aleatória e limpar as respostas desta prova?'
            : `Reiniciar todas as respostas e o timer de ${getExamLabel(currentExamMode)}?`;
          if (!confirm(msg)) return;
          state.exams[currentExamMode] = blankExamSlot();
          if (typeof cfg.onExamResetFn === 'function') cfg.onExamResetFn(currentExamMode);
          saveState();
          loadExam(currentExamMode, isRand);
        });
      }
    }

    function updateExamBanner() {
      const titleEl = document.getElementById('exam-mode-title');
      const scoreEl = document.getElementById('exam-score-text');
      const gradeBtn = document.getElementById('btn-grade-obj');
      const slot = ensureExamSlot(currentExamMode);
      const isEstudo = state.studyMode !== 'seca';

      if (titleEl) {
        titleEl.textContent = `${getExamLabel(currentExamMode)} · ${isEstudo ? 'Modo Estudo (2ª Chance)' : 'Modo Prova Seca'}`;
      }

      let totalCrit = 0;
      let okCrit = 0;
      currentDiss.forEach(d => {
        (d.itens || []).forEach(it => {
          (it.criterios || []).forEach((_, ci) => {
            totalCrit++;
            const k = `${d.id}_${it.letra}_${ci}`;
            if (slot.dissCrit[k]) okCrit++;
          });
        });
      });

      let firstOk = 0;
      let secondOk = 0;
      let finalizedCount = 0;
      let selectedCount = 0;
      const porMat = {};

      currentObj.forEach(q => {
        const qs = slot.qState[q.id];
        porMat[q.mat] = porMat[q.mat] || { ok: 0, tot: 0 };
        porMat[q.mat].tot++;
        if (qs) {
          if (qs.chosen !== null && qs.chosen !== undefined) selectedCount++;
          if (qs.finalized) {
            finalizedCount++;
            if (qs.chosen === q.ok) {
              porMat[q.mat].ok++;
              if (qs.secondTryOk) secondOk++;
              else firstOk++;
            }
          }
        }
      });

      const totalObj = currentObj.length;
      const totalCorrect = firstOk + secondOk;
      let objMsg = '';

      if (slot.graded || (isEstudo && finalizedCount > 0)) {
        const det = Object.entries(porMat).map(([m, v]) => `${m}: ${v.ok}/${v.tot}`).join(' · ');
        const tryDetail = isEstudo && secondOk > 0
          ? ` (${firstOk} de 1ª + ${secondOk} na 2ª chance)`
          : '';
        objMsg = slot.graded
          ? `Objetivas finalizadas: ${totalCorrect}/${totalObj}${tryDetail} — ${det}`
          : `Progresso: ${finalizedCount}/${totalObj} respondidas · ${totalCorrect} acertos${tryDetail}`;
      } else {
        objMsg = `${selectedCount}/${totalObj} marcadas · objetivas ainda não corrigidas`;
      }

      if (scoreEl) {
        scoreEl.textContent = `${objMsg} | Critérios dissertativos: ${okCrit}/${totalCrit}`;
      }

      if (gradeBtn) {
        gradeBtn.textContent = slot.graded
          ? `Objetivas Corrigidas (${totalCorrect}/${totalObj})`
          : isEstudo
            ? `Finalizar e Corrigir Restantes (${totalObj})`
            : `Corrigir ${totalObj} Objetivas`;
      }

      ensureExamModeBar();
      updateTimerDisplay();
    }

    function buildQuestionTypeTag(q) {
      const tipo = q.tipo || 'mc';
      if (tipo === 'vf') {
        const n = Array.isArray(q.afirmacoes) && q.afirmacoes.length ? q.afirmacoes.length : 4;
        const lastRoman = ROMAN[n - 1] || String(n);
        return `<span class="q-type-badge q-type-vf">V ou F · Afirmativas I–${lastRoman}</span>`;
      }
      if (tipo === 'caso') return '<span class="q-type-badge q-type-caso">🩺 Caso Clínico / Anatômico</span>';
      if (tipo === 'topografia') return '<span class="q-type-badge q-type-topo">🧭 Identificação Prática / Topografia</span>';
      return '';
    }

    function buildExplainListHtml(q, qs) {
      const attempts = qs ? (qs.attempts || []) : [];
      const expArr = Array.isArray(q.explicacaoOpcoes) ? q.explicacaoOpcoes : null;

      const items = q.opts.map((op, oi) => {
        const letra = String.fromCharCode(65 + oi);
        const isRight = oi === q.ok;
        const wasChosen = attempts.includes(oi) || (qs && qs.chosen === oi);
        const rawReason = expArr && expArr[oi]
          ? expArr[oi]
          : isRight
            ? q.exp
            : 'Alternativa incorreta — contraste este item com a justificativa da alternativa correta.';
        const statusIcon = isRight ? '✓ Correta' : '✗ Incorreta';
        const chosenTag = wasChosen ? '<span class="opt-explain-tag">Sua escolha</span>' : '';
        return `<li class="opt-explain-item ${isRight ? 'is-right' : 'is-wrong'} ${wasChosen ? 'is-chosen' : ''}">
          <strong>${letra}) ${statusIcon}</strong>${chosenTag}: ${escapeHtml(rawReason)}
        </li>`;
      }).join('');

      return `<ul class="opt-explain-list">${items}</ul>`;
    }

    function renderQuestionCardContent(cardEl, q, idx, slot) {
      const qs = slot.qState[q.id] || {
        attempts: [],
        wrongTried: [],
        chosen: null,
        finalized: false,
        firstTryOk: false,
        secondTryOk: false
      };
      const isEstudo = state.studyMode !== 'seca';
      const showFinal = Boolean(slot.graded || (isEstudo && qs.finalized));
      const wrongTried = Array.isArray(qs.wrongTried) ? qs.wrongTried : [];

      const typeTag = buildQuestionTypeTag(q);
      const especieTag = q.especie
        ? `<span class="q-type-badge">${escapeHtml(q.especie)}</span>`
        : '';

      const contextHtml = q.contexto
        ? `<div class="q-context-box">${escapeHtml(q.contexto)}</div>`
        : '';

      const vfHtml = q.tipo === 'vf' && Array.isArray(q.afirmacoes) && q.afirmacoes.length
        ? `<ol class="vf-list">${q.afirmacoes.map((af, ai) => `<li class="vf-item"><span class="vf-num">${ROMAN[ai] || ai + 1}</span><span>${escapeHtml(af)}</span></li>`).join('')}</ol>`
        : '';

      const optsHtml = q.opts.map((op, oi) => {
        const letra = String.fromCharCode(65 + oi);
        let cls = '';
        let disabled = false;

        if (showFinal) {
          disabled = true;
          if (oi === q.ok) cls = 'correct';
          else if (wrongTried.includes(oi) || qs.chosen === oi) cls = 'wrong';
        } else if (isEstudo && wrongTried.includes(oi)) {
          cls = 'wrong';
          disabled = true;
        } else if (!isEstudo && qs.chosen === oi) {
          cls = 'selected';
        }

        return `<button type="button" class="ag-opt ${cls}" data-qid="${escapeHtml(q.id)}" data-oi="${oi}" ${disabled ? 'disabled' : ''}><strong>${letra})</strong> <span>${escapeHtml(op)}</span></button>`;
      }).join('');

      let fbHtml = '';
      if (showFinal) {
        const acertou = qs.chosen === q.ok;
        const isBlank = qs.chosen === null || qs.chosen === undefined;
        let prefix = '';
        if (acertou) {
          prefix = qs.secondTryOk ? 'Boa! Acertou na 2ª chance!' : 'Correta!';
        } else if (isBlank) {
          prefix = 'Em branco!';
        } else if (isEstudo && wrongTried.length >= 2) {
          prefix = 'Errou as 2 tentativas — veja a explicação completa:';
        } else {
          prefix = 'Incorreta — entenda o porquê:';
        }
        const explainList = buildExplainListHtml(q, qs);
        const srcHtml = renderSourcesHtml(q.src);
        fbHtml = `<div class="ag-fb show ${acertou ? 'ok' : 'err'}" role="status">
          <strong>${prefix}</strong> ${escapeHtml(q.exp)}
          ${explainList}
          ${srcHtml}
        </div>`;
      } else if (isEstudo && wrongTried.length === 1) {
        const hint = q.dicaErro || 'Releia o enunciado com atenção e elimine os conceitos incompatíveis.';
        fbHtml = `<div class="ag-fb show warn" role="status">
          <strong>Essa alternativa está errada — você tem uma 2ª chance!</strong> ${escapeHtml(hint)}
        </div>`;
      }

      cardEl.innerHTML = `
        <div class="ag-head">
          <strong>Questão ${idx + 1}</strong>
          <div class="q-head-tags">
            ${typeTag}
            ${especieTag}
            <span class="ag-tag ${tagClass(q.mat)}">${escapeHtml(q.mat)}</span>
          </div>
        </div>
        ${contextHtml}
        <p style="margin:6px 0 10px;font-weight:650;">${escapeHtml(q.q)}</p>
        ${vfHtml}
        <div class="ag-opts">${optsHtml}</div>
        ${fbHtml}
      `;

      cardEl.querySelectorAll('.ag-opt').forEach(btn => {
        btn.addEventListener('click', () => handleObjectiveChoice(cardEl, q, idx, Number(btn.dataset.oi)));
      });
    }

    function handleObjectiveChoice(cardEl, q, idx, oi) {
      const slot = ensureExamSlot(currentExamMode);
      if (slot.graded) return;

      const qs = slot.qState[q.id] || {
        attempts: [],
        wrongTried: [],
        chosen: null,
        finalized: false,
        firstTryOk: false,
        secondTryOk: false
      };

      const isEstudo = state.studyMode !== 'seca';
      if (qs.finalized) return;
      if (isEstudo && qs.wrongTried.includes(oi)) return;

      if (!isEstudo) {
        qs.chosen = oi;
        qs.attempts = [];
        qs.wrongTried = [];
        qs.firstTryOk = false;
        qs.secondTryOk = false;
        slot.qState[q.id] = qs;
        saveState();
        renderQuestionCardContent(cardEl, q, idx, slot);
        const sameBtn = cardEl.querySelector(`.ag-opt[data-oi="${oi}"]`);
        if (sameBtn) sameBtn.focus({ preventScroll: true });
        updateExamBanner();
        return;
      }

      // Modo Estudo (2ª chance padrão)
      qs.attempts = Array.isArray(qs.attempts) ? qs.attempts : [];
      qs.wrongTried = Array.isArray(qs.wrongTried) ? qs.wrongTried : [];
      qs.attempts.push(oi);

      const isRight = oi === q.ok;
      const allowSecondChance = q.opts.length > 2;

      if (!isRight && qs.attempts.length === 1 && allowSecondChance) {
        if (!qs.wrongTried.includes(oi)) qs.wrongTried.push(oi);
        qs.chosen = oi;
        slot.qState[q.id] = qs;
        saveState();
        renderQuestionCardContent(cardEl, q, idx, slot);
        const firstEnabled = cardEl.querySelector('.ag-opt:not([disabled])');
        if (firstEnabled) firstEnabled.focus({ preventScroll: true });
        updateExamBanner();
        return;
      }

      // Finaliza questão (acertou na 1ª, acertou na 2ª, ou errou a 2ª)
      if (!isRight && !qs.wrongTried.includes(oi)) qs.wrongTried.push(oi);
      qs.chosen = oi;
      qs.finalized = true;
      qs.firstTryOk = isRight && qs.attempts.length === 1;
      qs.secondTryOk = isRight && qs.attempts.length >= 2;
      slot.qState[q.id] = qs;
      saveState();

      renderQuestionCardContent(cardEl, q, idx, slot);
      const fbEl = cardEl.querySelector('.ag-fb');
      if (fbEl) {
        fbEl.setAttribute('tabindex', '-1');
        fbEl.focus({ preventScroll: true });
      }
      updateExamBanner();
    }

    function renderDissertatives(slot) {
      const dissWrap = document.getElementById('exam-diss-list');
      if (!dissWrap) return;
      dissWrap.innerHTML = '';

      currentDiss.forEach((d, di) => {
        const card = document.createElement('div');
        card.className = 'card ag-card';

        const head = document.createElement('div');
        head.className = 'ag-head';
        head.innerHTML = `<strong>Dissertativa ${di + 1} — ${escapeHtml(d.titulo)}</strong><span class="ag-tag ${tagClass(d.mat)}">${escapeHtml(d.mat)}</span>`;
        card.appendChild(head);

        const enun = document.createElement('p');
        enun.className = 'ag-muted';
        enun.style.margin = '4px 0 8px';
        enun.textContent = d.enunciado || '';
        card.appendChild(enun);

        if (d.src) {
          const srcWrap = document.createElement('div');
          srcWrap.innerHTML = renderSourcesHtml(d.src);
          if (srcWrap.firstElementChild) card.appendChild(srcWrap.firstElementChild);
        }

        (d.itens || []).forEach(it => {
          const textKey = `${d.id}_${it.letra}`;
          const isOpen = Boolean(slot.dissOpen[textKey]);

          const sub = document.createElement('div');
          sub.className = 'ag-subitem';

          const qLine = document.createElement('div');
          qLine.innerHTML = `<strong>Item ${escapeHtml(it.letra)})</strong> ${escapeHtml(it.pergunta)}`;
          sub.appendChild(qLine);

          const ta = document.createElement('textarea');
          ta.dataset.dtext = textKey;
          ta.setAttribute('aria-label', `Resposta do Item ${it.letra}: ${it.pergunta || ''}`);
          ta.placeholder = `Resposta do Item ${it.letra}) (ou responda em voz alta e confira no espelho abaixo)...`;
          ta.value = slot.dissText[textKey] || '';
          ta.addEventListener('input', () => {
            slot.dissText[textKey] = ta.value;
            saveState();
          });
          sub.appendChild(ta);

          const btnWrap = document.createElement('div');
          btnWrap.style.marginTop = '8px';
          const toggleBtn = document.createElement('button');
          toggleBtn.type = 'button';
          toggleBtn.className = 'button secondary';
          toggleBtn.style.padding = '7px 12px';
          toggleBtn.style.fontSize = '.83rem';
          toggleBtn.dataset.toggleEspelho = `esp_${textKey}`;
          toggleBtn.textContent = isOpen ? 'Ocultar Espelho' : 'Revelar Espelho de Correção';
          btnWrap.appendChild(toggleBtn);
          sub.appendChild(btnWrap);

          const espBox = document.createElement('div');
          espBox.className = 'ag-espelho' + (isOpen ? ' show' : '');
          espBox.id = `esp_${textKey}`;

          const espAns = document.createElement('div');
          espAns.innerHTML = `<strong>Espelho de Resposta (Item ${escapeHtml(it.letra)}):</strong> ${escapeHtml(it.espelho)}`;
          espBox.appendChild(espAns);

          const critTitle = document.createElement('div');
          critTitle.style.marginTop = '8px';
          critTitle.style.fontWeight = '700';
          critTitle.textContent = 'Checklist de autoavaliação:';
          espBox.appendChild(critTitle);

          const critUl = document.createElement('ul');
          critUl.className = 'ag-crit';
          (it.criterios || []).forEach((c, ci) => {
            const ck = `${d.id}_${it.letra}_${ci}`;
            const li = document.createElement('li');
            const label = document.createElement('label');
            const inp = document.createElement('input');
            inp.type = 'checkbox';
            inp.dataset.crit = ck;
            inp.checked = Boolean(slot.dissCrit[ck]);
            inp.addEventListener('change', () => {
              slot.dissCrit[ck] = inp.checked;
              saveState();
              updateExamBanner();
            });
            const span = document.createElement('span');
            span.textContent = c;
            label.appendChild(inp);
            label.appendChild(span);
            li.appendChild(label);
            critUl.appendChild(li);
          });
          espBox.appendChild(critUl);

          toggleBtn.addEventListener('click', () => {
            const nowOpen = !espBox.classList.contains('show');
            espBox.classList.toggle('show', nowOpen);
            slot.dissOpen[textKey] = nowOpen;
            toggleBtn.textContent = nowOpen ? 'Ocultar Espelho' : 'Revelar Espelho de Correção';
            saveState();
          });

          sub.appendChild(espBox);
          card.appendChild(sub);
        });

        dissWrap.appendChild(card);
      });
    }

    function renderExam() {
      const slot = ensureExamSlot(currentExamMode);
      const objWrap = document.getElementById('exam-obj-list');
      if (objWrap) {
        objWrap.innerHTML = '';
        currentObj.forEach((q, idx) => {
          const card = document.createElement('div');
          card.className = 'card ag-card';
          card.id = `exam-q-${q.id}`;
          card.dataset.qid = q.id;
          renderQuestionCardContent(card, q, idx, slot);
          objWrap.appendChild(card);
        });
      }
      renderDissertatives(slot);
      updateExamBanner();
    }

    function loadExam(mode, forceNewRandom) {
      let validMode = ['sim1', 'sim2', 'sim3', 'rand'].includes(mode) ? mode : 'sim1';
      if (validMode === 'sim3' && !hasSim3) validMode = 'sim1';
      if (currentExamMode && currentExamMode !== validMode) {
        pauseExamTimer(false);
      }
      currentExamMode = validMode;
      state.examMode = validMode;
      buildExamQuestions(validMode, Boolean(forceNewRandom));
      saveState();
      renderExam();
      ensureUiTimerInterval();
    }

    function bindExamControls() {
      const btnTimer = document.getElementById('btn-timer-toggle');
      if (btnTimer) {
        btnTimer.addEventListener('click', () => {
          const slot = ensureExamSlot(currentExamMode);
          if (slot.graded) return;
          if (slot.timer.runningSince) pauseExamTimer(true);
          else startOrResumeExamTimer();
        });
      }

      const btnGrade = document.getElementById('btn-grade-obj');
      if (btnGrade) {
        btnGrade.addEventListener('click', () => {
          const slot = ensureExamSlot(currentExamMode);
          slot.graded = true;
          currentObj.forEach(q => {
            const qs = slot.qState[q.id] || {
              attempts: [],
              wrongTried: [],
              chosen: null,
              finalized: false,
              firstTryOk: false,
              secondTryOk: false
            };
            qs.finalized = true;
            slot.qState[q.id] = qs;
          });
          pauseExamTimer(false);
          saveState();
          renderExam();
          const banner = document.getElementById('exam-summary-banner');
          if (banner) {
            const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: Math.max(0, banner.offsetTop - 24), behavior: reduced ? 'auto' : 'smooth' });
          }
        });
      }

      const btnRevealAll = document.getElementById('btn-reveal-all-diss');
      if (btnRevealAll) {
        btnRevealAll.addEventListener('click', () => {
          const slot = ensureExamSlot(currentExamMode);
          currentDiss.forEach(d => {
            (d.itens || []).forEach(it => {
              slot.dissOpen[`${d.id}_${it.letra}`] = true;
            });
          });
          saveState();
          document.querySelectorAll('#exam-diss-list .ag-espelho').forEach(b => b.classList.add('show'));
          document.querySelectorAll('#exam-diss-list button[data-toggle-espelho]').forEach(btn => {
            btn.textContent = 'Ocultar Espelho';
          });
        });
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          pauseExamTimer(true);
        }
      });

      loadExam(currentExamMode, false);
    }

    function resetAllProgress() {
      state = defaultState();
      if (cfg.state) {
        Object.keys(cfg.state).forEach(k => delete cfg.state[k]);
        Object.assign(cfg.state, state);
        state = cfg.state;
      }
      saveState();
      resetExamTimer();
      if (typeof cfg.renderLabDoneFn === 'function') cfg.renderLabDoneFn(state);
      rebuildFlashDeck();
      initRelampago();
      loadExam(state.examMode || 'sim1', true);
    }

    bindFlashcards();
    bindRelampago();
    bindExamControls();

    return {
      getState: () => state,
      saveState,
      loadExam,
      renderExam,
      rebuildFlashDeck,
      initRelampago,
      resetExamTimer,
      pauseExamTimer,
      resetAllProgress
    };
  }

  return {
    init: createInstance
  };
});
