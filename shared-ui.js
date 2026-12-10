(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.BibiaUI = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const LAST_STUDY_KEY = 'bibia_last_study_v1';

  const PAGES = {
    hub: { id: 'hub', label: 'Início (Central)', href: 'index.html' },
    morfologia: { id: 'morfologia', label: 'Morfologia & Anatomia 3D', short: 'Morfologia 3D', href: 'morfologia-3d.html' },
    agentes: { id: 'agentes', label: 'Agentes Infecciosos 3D', short: 'Agentes 3D', href: 'agentes-infecciosos.html' },
    imunologia: { id: 'imunologia', label: 'Imunologia & Vacinação 3D', short: 'Imuno 3D', href: 'imunologia-3d.html' },
    biblioteca: { id: 'biblioteca', label: 'Biblioteca de PDFs (23)', short: 'PDFs (23)', href: 'biblioteca-pdfs.html' },
    caderno: { id: 'caderno', label: 'Caderno Clássico', short: 'Caderno Clássico', href: 'caderno-classico.html' }
  };

  const TAB_ALIASES = {
    estudo: 'estudar',
    estudar: 'estudar',
    flashcards: 'flashcards',
    relampago: 'relampago',
    provas: 'simulado',
    simulado: 'simulado'
  };

  const TAB_LABELS = {
    estudar: 'Estudar 3D',
    flashcards: 'Flashcards',
    relampago: 'Relâmpago',
    simulado: 'Provas & Simulados'
  };

  let storageChecked = false;
  let storageOk = true;

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showStorageWarning() {
    if (typeof document === 'undefined') return;
    const warn = document.getElementById('storage-warning');
    if (warn) warn.hidden = false;
  }

  function isStorageAvailable() {
    if (storageChecked) return storageOk;
    storageChecked = true;
    try {
      const testKey = '__bibia_storage_test__';
      localStorage.setItem(testKey, '1');
      localStorage.removeItem(testKey);
      storageOk = true;
    } catch (_) {
      storageOk = false;
      showStorageWarning();
    }
    return storageOk;
  }

  function safeReadJSON(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      showStorageWarning();
      return null;
    }
  }

  function safeWriteJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      showStorageWarning();
      return false;
    }
  }

  function announce(msg) {
    if (typeof document === 'undefined' || !msg) return;
    let el = document.getElementById('announcer');
    if (!el) {
      el = document.createElement('div');
      el.id = 'announcer';
      el.className = 'sr-only';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
  }

  function recordVisit(info) {
    if (!info || !info.href) return;
    const payload = {
      pageId: info.pageId || 'hub',
      title: info.title || 'Continuar estudo',
      subtitle: info.subtitle || '',
      href: info.href,
      updatedAt: Date.now()
    };
    safeWriteJSON(LAST_STUDY_KEY, payload);
  }

  function highlightActiveNav(pageId) {
    if (typeof document === 'undefined') return;
    const activePage = pageId || document.body?.dataset?.page || '';
    if (!activePage) return;

    document.querySelectorAll('.site-nav a, .subject-switch a').forEach(link => {
      const href = (link.getAttribute('href') || '').split('#')[0].split('?')[0];
      const pageMeta = PAGES[activePage];
      const isMatch =
        link.dataset.page === activePage ||
        (pageMeta && href === pageMeta.href);
      link.classList.toggle('active', Boolean(isMatch));
      if (isMatch) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function updateBreadcrumb(pageId, sectionLabel) {
    if (typeof document === 'undefined') return;
    const bc = document.querySelector('.topbar .breadcrumb');
    if (!bc) return;
    const pageMeta = PAGES[pageId] || PAGES.hub;
    if (pageMeta.id === 'hub') {
      bc.innerHTML = `<span class="breadcrumb-cur" aria-current="page">Início · Central de Estudos</span>`;
      return;
    }
    const parts = [
      `<a href="index.html">Início</a>`,
      `<span class="breadcrumb-sep" aria-hidden="true">›</span>`
    ];
    if (sectionLabel) {
      parts.push(`<a href="${escapeHtml(pageMeta.href)}">${escapeHtml(pageMeta.short || pageMeta.label)}</a>`);
      parts.push(`<span class="breadcrumb-sep" aria-hidden="true">›</span>`);
      parts.push(`<span class="breadcrumb-cur" aria-current="page">${escapeHtml(sectionLabel)}</span>`);
    } else {
      parts.push(`<span class="breadcrumb-cur" aria-current="page">${escapeHtml(pageMeta.label)}</span>`);
    }
    bc.innerHTML = parts.join(' ');
  }

  function parseTabHash(rawHash) {
    const clean = String(rawHash || '').replace(/^#/, '').trim();
    if (!clean) return { tab: null, subId: null };
    const slashIdx = clean.indexOf('/');
    const rawTab = slashIdx === -1 ? clean : clean.slice(0, slashIdx);
    const rawSub = slashIdx === -1 ? '' : clean.slice(slashIdx + 1);
    let subId = null;
    if (rawSub) {
      try {
        subId = decodeURIComponent(rawSub);
      } catch (_) {
        subId = rawSub;
      }
    }
    const canonical = TAB_ALIASES[rawTab] || null;
    return { tab: canonical, rawTab, subId };
  }

  function focusPanelSafely(panel) {
    if (!panel) return;
    const heading = panel.querySelector('h1, h2, h3');
    const target = heading || panel;
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
    }
    try {
      target.focus({ preventScroll: true });
    } catch (_) {
      target.focus();
    }
  }

  function initTabs(options) {
    const opts = options || {};
    const pageId = opts.pageId || document.body?.dataset?.page || '';
    const defaultTab = TAB_ALIASES[opts.defaultTab] || 'estudar';
    const onTabChange = typeof opts.onTabChange === 'function' ? opts.onTabChange : null;

    let currentTab = defaultTab;

    function applyTab(tabName, subId, shouldMoveFocus) {
      const resolved = TAB_ALIASES[tabName] || defaultTab;
      currentTab = resolved;

      document.querySelectorAll('#nav .nav-link').forEach(link => {
        const linkTab = TAB_ALIASES[link.dataset.tab] || link.dataset.tab;
        const isCur = linkTab === resolved;
        link.classList.toggle('active', isCur);
        if (isCur) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });

      let activePanel = null;
      document.querySelectorAll('.ag-panel').forEach(panel => {
        const isMatch = panel.id === 'tab-' + resolved;
        panel.classList.toggle('active', isMatch);
        panel.hidden = !isMatch;
        if (isMatch) activePanel = panel;
      });

      updateBreadcrumb(pageId, TAB_LABELS[resolved] || '');

      if (onTabChange) {
        onTabChange(resolved, subId || null, { moveFocus: Boolean(shouldMoveFocus) });
      }

      if (pageId && PAGES[pageId]) {
        const hashPart = subId ? `#${resolved}/${subId}` : `#${resolved}`;
        recordVisit({
          pageId,
          title: PAGES[pageId].label,
          subtitle: TAB_LABELS[resolved] || '',
          href: `${PAGES[pageId].href}${hashPart}`
        });
      }

      if (shouldMoveFocus && activePanel) {
        focusPanelSafely(activePanel);
        announce(`Aba ${TAB_LABELS[resolved] || resolved} aberta.`);
      }
    }

    document.querySelectorAll('#nav .nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const rawTab = link.dataset.tab || (link.getAttribute('href') || '').replace(/^#/, '');
        const resolved = TAB_ALIASES[rawTab];
        if (!resolved) return;
        e.preventDefault();
        const targetHash = '#' + (rawTab || resolved);
        if (location.hash !== targetHash) {
          history.pushState({ tab: resolved }, '', targetHash);
        }
        applyTab(resolved, null, true);
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      });
    });

    window.addEventListener('hashchange', () => {
      const parsed = parseTabHash(location.hash);
      if (parsed.tab) {
        applyTab(parsed.tab, parsed.subId, true);
      } else if (!String(location.hash || '').replace(/^#/, '').trim()) {
        applyTab(defaultTab, null, true);
      }
    });

    const initial = parseTabHash(location.hash);
    applyTab(initial.tab || defaultTab, initial.subId, false);

    return {
      getCurrentTab: () => currentTab,
      openTab: (tabName, subId, moveFocus = true) => {
        const resolved = TAB_ALIASES[tabName] || defaultTab;
        const nextHash = subId ? `#${resolved}/${encodeURIComponent(subId)}` : `#${resolved}`;
        if (location.hash !== nextHash) {
          history.pushState({ tab: resolved, subId }, '', nextHash);
        }
        applyTab(resolved, subId, moveFocus);
      }
    };
  }

  function readSubjectState(keys) {
    for (const key of keys) {
      const parsed = safeReadJSON(key);
      if (parsed && typeof parsed === 'object') {
        return { key, data: parsed };
      }
    }
    return { key: keys[0], data: null };
  }

  function countSubjectMetrics(raw, defaults) {
    if (!raw) {
      return {
        hasProgress: false,
        lessonsDone: 0,
        lessonsTotal: defaults.lessonsTotal,
        flashDone: 0,
        flashTotal: defaults.flashTotal,
        relBest: 0,
        examsGraded: 0,
        examsStarted: 0,
        pct: 0
      };
    }

    const checks = raw.checks && typeof raw.checks === 'object' ? raw.checks : {};
    const lessonsDone = Object.values(checks).filter(Boolean).length;

    const flash = raw.flash && typeof raw.flash === 'object' ? raw.flash : {};
    const flashDone = Object.values(flash).filter(v => v === 'ok').length;

    const relBest = Number(raw.relBest) || 0;

    let examsGraded = 0;
    let examsStarted = 0;
    if (raw.exams && typeof raw.exams === 'object') {
      Object.values(raw.exams).forEach(ex => {
        if (!ex || typeof ex !== 'object') return;
        const qCount = ex.qState ? Object.keys(ex.qState).length : 0;
        const dCount = ex.dissText ? Object.values(ex.dissText).filter(Boolean).length : 0;
        if (qCount > 0 || dCount > 0) examsStarted++;
        if (ex.graded) examsGraded++;
      });
    } else if (raw.simObjGraded || (raw.simObjAns && Object.keys(raw.simObjAns).length > 0)) {
      examsStarted = 1;
      if (raw.simObjGraded) examsGraded = 1;
    }

    const totalItems = defaults.lessonsTotal + defaults.flashTotal;
    const doneItems = Math.min(lessonsDone, defaults.lessonsTotal) + Math.min(flashDone, defaults.flashTotal);
    const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;
    const hasProgress = lessonsDone > 0 || flashDone > 0 || relBest > 0 || examsStarted > 0;

    return {
      hasProgress,
      lessonsDone,
      lessonsTotal: defaults.lessonsTotal,
      flashDone,
      flashTotal: defaults.flashTotal,
      relBest,
      examsGraded,
      examsStarted,
      pct
    };
  }

  function getProgressSummary() {
    const morfoRaw = readSubjectState(['bibia_morfo_v1', 'bibia-morfologia-3d-v1']);
    const agentesRaw = readSubjectState(['bibia_agentes_v1', 'bibia-agentes-infecciosos-v1']);
    const imunoRaw = readSubjectState(['bibia_imuno_v1', 'bibia-imunologia-3d-v1']);
    const cadernoRaw = readSubjectState(['bibia-estudos-vet-v1']);

    const morfo = countSubjectMetrics(morfoRaw.data, { lessonsTotal: 21, flashTotal: 44 });
    const agentes = countSubjectMetrics(agentesRaw.data, { lessonsTotal: 19, flashTotal: 36 });
    const imuno = countSubjectMetrics(imunoRaw.data, { lessonsTotal: 20, flashTotal: 40 });

    let cadernoMastered = 0;
    let cadernoSeen = 0;
    let cadernoActive = null;
    const cadernoTotal = 153;
    if (cadernoRaw.data && cadernoRaw.data.records) {
      const vals = Object.values(cadernoRaw.data.records);
      cadernoSeen = vals.filter(r => r && r.attempts > 0).length;
      cadernoMastered = vals.filter(r => r && r.lastScore === 1).length;
      if (cadernoRaw.data.active && !cadernoRaw.data.active.finished) {
        cadernoActive = cadernoRaw.data.active;
      }
    }
    const caderno = {
      hasProgress: cadernoSeen > 0 || Boolean(cadernoActive),
      mastered: cadernoMastered,
      seen: cadernoSeen,
      total: cadernoTotal,
      pct: Math.round((cadernoMastered / cadernoTotal) * 100),
      active: cadernoActive
    };

    let lastStudy = safeReadJSON(LAST_STUDY_KEY);
    if (!lastStudy || lastStudy.pageId === 'hub' || lastStudy.pageId === 'biblioteca') {
      if (cadernoActive) {
        lastStudy = {
          pageId: 'caderno',
          title: 'Caderno Clássico',
          subtitle: `${cadernoActive.label || 'Sessão em andamento'} (${(cadernoActive.index || 0) + 1}/${(cadernoActive.ids || []).length})`,
          href: 'caderno-classico.html#sessao'
        };
      } else if (morfo.hasProgress) {
        lastStudy = {
          pageId: 'morfologia',
          title: 'Morfologia & Anatomia 3D',
          subtitle: `${morfo.lessonsDone} lições entendidas · ${morfo.flashDone} flashcards`,
          href: 'morfologia-3d.html#estudar'
        };
      } else if (imuno.hasProgress) {
        lastStudy = {
          pageId: 'imunologia',
          title: 'Imunologia & Vacinação 3D',
          subtitle: `${imuno.lessonsDone} lições entendidas · ${imuno.flashDone} flashcards`,
          href: 'imunologia-3d.html#estudar'
        };
      } else if (agentes.hasProgress) {
        lastStudy = {
          pageId: 'agentes',
          title: 'Agentes Infecciosos 3D',
          subtitle: `${agentes.lessonsDone} lições entendidas · ${agentes.flashDone} flashcards`,
          href: 'agentes-infecciosos.html#estudar'
        };
      } else if (caderno.hasProgress) {
        lastStudy = {
          pageId: 'caderno',
          title: 'Caderno Clássico',
          subtitle: `${caderno.mastered} de ${caderno.total} exercícios dominados`,
          href: 'caderno-classico.html'
        };
      } else {
        lastStudy = null;
      }
    }

    return {
      morfologia: morfo,
      agentes,
      imunologia: imuno,
      caderno,
      lastStudy
    };
  }

  function initPage(config) {
    const cfg = config || {};
    const pageId = cfg.pageId || (typeof document !== 'undefined' ? document.body?.dataset?.page : 'hub') || 'hub';
    isStorageAvailable();
    highlightActiveNav(pageId);
    updateBreadcrumb(pageId, cfg.sectionLabel || '');

    if (cfg.recordSelfVisit !== false && pageId !== 'hub' && PAGES[pageId]) {
      recordVisit({
        pageId,
        title: PAGES[pageId].label,
        subtitle: cfg.sectionLabel || '',
        href: PAGES[pageId].href + (typeof location !== 'undefined' ? location.hash : '')
      });
    }

    if (cfg.enableTabs) {
      return initTabs({
        pageId,
        defaultTab: cfg.defaultTab || 'estudar',
        onTabChange: cfg.onTabChange
      });
    }
    return null;
  }

  return {
    PAGES,
    TAB_ALIASES,
    TAB_LABELS,
    escapeHtml,
    isStorageAvailable,
    showStorageWarning,
    safeReadJSON,
    safeWriteJSON,
    announce,
    recordVisit,
    highlightActiveNav,
    updateBreadcrumb,
    initTabs,
    getProgressSummary,
    initPage
  };
});
