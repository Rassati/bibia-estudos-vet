(function (global) {
  'use strict';

  const SUBJECTS = [
    {
      id: 'comp',
      nome: 'Componentes',
      cor: '#1d4ed8',
      bg: '#dbeafe',
      img: 'img/imuno-componentes.svg',
      subtitulo: 'Pasteur, 3 linhas de defesa, órgãos primários/secundários em 3D e circulação linfática',
      lema: 'Onde as células de defesa nascem, estudam e patrulham o corpo.'
    },
    {
      id: 'inata',
      nome: 'Imunidade Inata',
      cor: '#0f766e',
      bg: '#ccfbf1',
      img: 'img/imuno-inata.svg',
      subtitulo: 'PAMPs/DAMPs, TLRs, inflamação, febre, diapedese, opsonização e complemento 3D',
      lema: 'A linha de frente rápida que responde em minutos — e nada se desperdiça.'
    },
    {
      id: 'adapt',
      nome: 'Sistema Adaptativo',
      cor: '#4338ca',
      bg: '#e0e7ff',
      img: 'img/imuno-adaptativa.svg',
      subtitulo: 'MHC I/II/III, NK "missing self" em 3D, Th1/Th2/Th17/Treg, CD8+ e Linfócito B',
      lema: 'Resposta sob medida com memória de longo prazo para não cair no mesmo golpe.'
    },
    {
      id: 'antic',
      nome: 'Anticorpos & Humoral',
      cor: '#be185d',
      bg: '#fce7f3',
      img: 'img/imuno-anticorpos.svg',
      subtitulo: '5 isótipos em 3D, neutralização/opsonização/ADCC, PCR vs sorologia e Ehrlichiose',
      lema: 'Os mísseis guiados da imunidade: cada formato (Y, dímero, pentâmero) tem uma missão.'
    },
    {
      id: 'vac',
      nome: 'Vacinação WSAVA 2024',
      cor: '#b45309',
      bg: '#fef3c7',
      img: 'img/imuno-vacinas.svg',
      subtitulo: 'VVM/Subunidade/Vetor em 3D, janela MDA, cães/gatos/abrigos e Regra 3-2-1 (SSIF)',
      lema: 'Vacinar na hora certa, no lugar certo e com a vacina certa salva vidas.'
    }
  ];

  // -------------------- DADOS DAS LIÇÕES --------------------
  const PRIMARY_ORGANS = [
    {
      key: 'timo',
      nome: 'Timo',
      tag: 'Escola dos Linfócitos T',
      cor: '#2563eb',
      onde: 'Tórax cranial (mediastino anterior)',
      oq: 'Recebe precursores da medula óssea e treina os linfócitos T. Faz seleção positiva (reconhece MHC próprio) e seleção negativa (elimina os que atacariam o próprio corpo).',
      vet: 'É bem grande em filhotes e vai involuindo (virando gordura) após a puberdade.'
    },
    {
      key: 'bursa',
      nome: 'Bursa de Fabricius',
      tag: 'Exclusiva das Aves (Linfócitos B)',
      cor: '#0891b2',
      onde: 'Dorsal à cloaca das aves',
      oq: 'Órgão onde os linfócitos B amadurecem nas aves. Foi estudando a Bursa que os cientistas deram o nome de "célula B" (B de Bursa — e depois nos mamíferos de Bone marrow)!',
      vet: 'Se remover a Bursa de pintinhos recém-nascidos, eles não produzem anticorpos.'
    },
    {
      key: 'peyer',
      nome: 'Placas de Peyer',
      tag: 'Íleo (Primário) vs Jejuno (Secundário)',
      cor: '#0d9488',
      onde: 'Parede do intestino delgado (GALT)',
      oq: 'Íleo vs Jejuno: em ruminantes (destaque em CORDEIROS), suínos e cães, as Placas de Peyer do ÍLEO funcionam como órgão PRIMÁRIO até ~1 ano de idade (gerando repertório B) e depois regridem.',
      vet: 'Já as Placas de Peyer do JEJUNO ficam pela VIDA TODA atuando como órgão linfoide secundário (vigilância da mucosa intestinal).'
    },
    {
      key: 'medula',
      nome: 'Medula Óssea',
      tag: 'Fábrica Geral + Plasmócitos',
      cor: '#e11d48',
      onde: 'Interior dos ossos (vértebras, esterno, costelas, pelve, fêmur proximal)',
      oq: 'Medula VERMELHA fabrica todas as células do sangue e amadurece linfócitos B em mamíferos; Medula AMARELA é reserva de gordura. Células-tronco carregam os marcadores CD34 e Sca-1.',
      vet: 'Pegadinha boa: além de órgão primário, a medula óssea abriga PLASMÓCITOS de longa vida secretando anticorpos!'
    }
  ];

  const TLR_LIST = [
    { tlr: 'TLR1', local: 'Membrana (c/ TLR2)', ligante: 'Lipopeptídeos triacilados (bactérias)', pamp: 'Extracelular' },
    { tlr: 'TLR2', local: 'Membrana', ligante: 'Peptidoglicano, ác. lipoteicoico (Gram+), zymosan (fungos)', pamp: 'Extracelular' },
    { tlr: 'TLR3', local: 'Endossomo (interno)', ligante: 'dsRNA (RNA fita dupla de vírus)', pamp: 'Intracelular' },
    { tlr: 'TLR4', local: 'Membrana', ligante: 'LPS (endotoxina de bactérias Gram-negativas)', pamp: 'Extracelular' },
    { tlr: 'TLR5', local: 'Membrana', ligante: 'Flagelina (cauda de bactérias móveis)', pamp: 'Extracelular' },
    { tlr: 'TLR6', local: 'Membrana (c/ TLR2)', ligante: 'Lipopeptídeos diacilados (micoplasmas)', pamp: 'Extracelular' },
    { tlr: 'TLR7 / 8', local: 'Endossomo (interno)', ligante: 'ssRNA (RNA fita simples de vírus)', pamp: 'Intracelular' },
    { tlr: 'TLR9', local: 'Endossomo (interno)', ligante: 'DNA CpG não metilado (bactérias/vírus)', pamp: 'Intracelular' },
    { tlr: 'TLR11', local: 'Membrana/Endossomo', ligante: 'Profilina de Toxoplasma gondii (e bactérias uropatogênicas)', pamp: 'Intracelular / Protozoário' }
  ];

  const MACRO_NAMES = [
    { nome: 'Célula de Kupffer', tecido: 'Fígado', desc: 'Fica nos sinusoides hepáticos filtrando bactérias e toxinas vindas do intestino.' },
    { nome: 'Macrófago Alveolar', tecido: 'Pulmão', desc: 'Varre poeira, fungos e bactérias inaladas dentro dos alvéolos.' },
    { nome: 'Micróglia', tecido: 'Sistema Nervoso Central', desc: 'Guardiã residente do cérebro e medula espinhal.' },
    { nome: 'Histiócito', tecido: 'Tecido Conjuntivo / Pele', desc: 'Vigia residente espalhado pela derme e tecidos de sustentação.' },
    { nome: 'Osteoclasto', tecido: 'Osso', desc: 'Macrófago multinucleado especializado em remodelar e reabsorver matriz óssea.' }
  ];

  const TH_SUBSETS = [
    {
      key: 'th1', nome: 'Th1 (CD4+)', cor: '#2563eb', bg: '#dbeafe',
      indutor: 'IL-12 (da APC/dendrítica)',
      produz: 'IFN-γ e IL-2',
      alvo: 'Ativa macrófagos + ajuda LT CD8+ contra patógenos INTRACELULARES (vírus, micobactérias, Leishmania).'
    },
    {
      key: 'th2', nome: 'Th2 (CD4+)', cor: '#db2777', bg: '#fce7f3',
      indutor: 'IL-4',
      produz: 'IL-4, IL-5 e IL-13',
      alvo: 'Recruta eosinófilos/mastócitos e estimula troca para IgE. Defende contra HELMINTOS e participa das ALERGIAS.'
    },
    {
      key: 'th17', nome: 'Th17 (CD4+)', cor: '#d97706', bg: '#fef3c7',
      indutor: 'IL-6 + TGF-β / IL-23',
      produz: 'IL-17 e IL-22',
      alvo: 'Chama NEUTRÓFILOS em massa e reforça barreiras mucosas contra bactérias EXTRACELULARES e FUNGOS.'
    },
    {
      key: 'treg', nome: 'Treg (CD4+ Reguladora)', cor: '#059669', bg: '#d1fae5',
      indutor: 'TGF-β / IL-2 (FoxP3+)',
      produz: 'IL-10 e TGF-β',
      alvo: 'Freia a resposta imune depois que o perigo passa e garante AUTOTOLERÂNCIA (evita doenças autoimunes).'
    },
    {
      key: 'cd8', nome: 'LT CD8+ (Citotóxico)', cor: '#7c3aed', bg: '#ede9fe',
      indutor: 'MHC Classe I + peptídeo endógeno',
      produz: 'Perforinas + Granzimas',
      alvo: 'Assassino de precisão: fura a célula infectada por vírus (ou tumoral) e induz apoptose sem poupar o invasor.'
    }
  ];

  const ISOTYPES = [
    {
      key: 'igg', nome: 'IgG', forma: 'Monômero (1 Y)', pesada: 'Cadeia γ (gama)', extra: 'Sem cadeia J',
      papel: 'Mais abundante no soro (~75–80%) e maior meia-vida. Neutraliza vírus/toxinas, faz opsonização (FcγRI/CD32) e ativa complemento. Atravessa placenta em humanos/primatas; em cães/gatos/ruminantes vai principalmente no COLOSTRO.'
    },
    {
      key: 'igm', nome: 'IgM', forma: 'Pentâmero (5 Y em estrela)', pesada: 'Cadeia μ (mu)', extra: 'Possui Cadeia J unindo os 5 Y',
      papel: '1º anticorpo a aparecer na resposta primária (fase aguda!). Com 10 braços, é imbatível para aglutinar bactérias e ativar a Via Clássica do Complemento.'
    },
    {
      key: 'iga', nome: 'IgA', forma: 'Dímero nas mucosas (2 Y)', pesada: 'Cadeia α (alfa)', extra: 'Cadeia J + Componente Secretor (protege da digestão!)',
      papel: 'Guardiã das mucosas (intestino, respiratório, olhos, saliva, leite). Neutraliza patógenos sem causar inflamação destrutiva na mucosa.'
    },
    {
      key: 'ige', nome: 'IgE', forma: 'Monômero (1 Y)', pesada: 'Cadeia ε (épsilon)', extra: 'Sem cadeia J · Liga-se com altíssima afinidade em mastócitos/basófilos',
      papel: 'Menor concentração no sangue, mas efeito explosivo: dispara degranulação de histamina em alergias (hipersensibilidade tipo I) e combate helmintos com eosinófilos.'
    },
    {
      key: 'igd', nome: 'IgD', forma: 'Monômero (1 Y)', pesada: 'Cadeia δ (delta)', extra: 'Sem cadeia J',
      papel: 'Fica ancorada na membrana do linfócito B maduro virgem funcionando como receptor de antígeno (BCR) junto com IgM de superfície.'
    }
  ];

  let activeTimer = null;
  function clearActiveTimer() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  /**
   * Monta um palco 3D padronizado com controles de zoom/reset e fallback seguro.
   */
  function mount3DStage(containerEl, modelKey, opts, labelText) {
    const html = `
      <div class="lab-stage-wrap">
        <div class="lab-3d-canvas" id="stage-3d"></div>
        <div class="lab-3d-bar">
          <span id="stage-label">${labelText || 'Arraste para girar · Scroll para zoom'}</span>
          <div class="button-row" style="gap:6px;">
            <button class="button secondary lab-mini-btn" id="z-in">+</button>
            <button class="button secondary lab-mini-btn" id="z-out">−</button>
            <button class="button secondary lab-mini-btn" id="z-rst">Reset</button>
          </div>
        </div>
      </div>
    `;
    containerEl.innerHTML = html;
    const canvasHost = containerEl.querySelector('#stage-3d');
    let inst = null;
    if (global.Imuno3D && typeof global.Imuno3D.mount === 'function') {
      inst = global.Imuno3D.mount(canvasHost, modelKey, opts || { distance: 5.2 });
    } else {
      canvasHost.innerHTML = '<div style="display:grid;place-items:center;height:100%;color:#cbd5e1;padding:20px;text-align:center;">Modelo 3D (' + modelKey + ') aguardando window.Imuno3D.</div>';
    }
    containerEl.querySelector('#z-in').addEventListener('click', () => inst && inst.zoom && inst.zoom(-0.6));
    containerEl.querySelector('#z-out').addEventListener('click', () => inst && inst.zoom && inst.zoom(0.6));
    containerEl.querySelector('#z-rst').addEventListener('click', () => inst && inst.resetView && inst.resetView());
    return inst;
  }

  const LESSONS = [
    // ==================== 1. COMPONENTES (4) ====================
    {
      id: 'c_pasteur',
      subject: 'comp',
      titulo: 'Experimento de Pasteur & 3 Linhas de Defesa',
      src: [{ pdf: 'comp', page: 3 }, { pdf: 'comp', page: 4 }],
      render: (host) => {
        let grupo = 'velha';
        let lineIdx = 0;
        const LINES = [
          {
            n: '1ª Linha: Barreiras',
            cor: '#0284c7', bg: '#e0f2fe',
            titulo: 'Muros, ácido e flora do bem (bloqueio imediato)',
            desc: 'Pele íntegra, muco + cílios respiratórios, pH ácido do estômago, lisozima da lágrima e a microbiota normal que ocupa espaço dos invasores.'
          },
          {
            n: '2ª Linha: Imunidade Inata',
            cor: '#0d9488', bg: '#ccfbf1',
            titulo: 'Patrulha rápida (minutos a horas, sem memória)',
            desc: 'Se a barreira falhar, entram macrófagos, neutrófilos, células NK, febre, inflamação e o Sistema Complemento reconhecendo padrões gerais (PAMPs).'
          },
          {
            n: '3ª Linha: Imunidade Adaptativa',
            cor: '#4338ca', bg: '#e0e7ff',
            titulo: 'Atiradores de elite (dias para montar, mas cria MEMÓRIA)',
            desc: 'Linfócitos T e B reconhecem antígenos específicos com precisão cirúrgica, produzem anticorpos e guardam células de memória por anos.'
          }
        ];

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Pra quem não é de Vet</span>
            <h3>Como um descuido de laboratório inventou a vacina — e as 3 barreiras do corpo</h3>
            <p>Louis Pasteur esqueceu culturas da bactéria <em>Pasteurella multocida</em> (cólera aviária) envelhecendo nas férias. Clique nos dois grupos para comparar o resultado!</p>
          </div>
          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div class="lab-chip-grid" style="margin-bottom:12px;">
              <button class="ag-chip active" data-pg="velha">Grupo A: Cultura Envelhecida → Depois Fresca</button>
              <button class="ag-chip" data-pg="fresca">Grupo B: Cultura Fresca Direto (Controle)</button>
            </div>
            <div id="pasteur-stage"></div>
          </div>
          <div class="lab-svg-box">
            <div class="lab-subhead">As 3 Linhas de Defesa — Clique para explorar cada etapa</div>
            <div class="lab-chip-grid" id="lines-btns" style="margin-bottom:12px;">
              ${LINES.map((l, i) => `<button class="ag-chip ${i === 0 ? 'active' : ''}" data-line="${i}">${l.n}</button>`).join('')}
            </div>
            <div id="lines-stage"></div>
          </div>
        `;

        function drawPasteur() {
          host.querySelectorAll('[data-pg]').forEach(b => b.classList.toggle('active', b.dataset.pg === grupo));
          const ok = grupo === 'velha';
          host.querySelector('#pasteur-stage').innerHTML = `
            <svg viewBox="0 0 640 155" width="100%" aria-label="Experimento de Pasteur">
              <rect x="15" y="16" width="180" height="122" rx="14" fill="${ok ? '#ecfdf5' : '#fef2f2'}" stroke="${ok ? '#10b981' : '#ef4444'}" stroke-width="2"/>
              <text x="105" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="${ok ? '#065f46' : '#991b1b'}">${ok ? '1. Cultura ENVELHECIDA' : '1. Cultura FRESCA'}</text>
              <text x="105" y="68" text-anchor="middle" font-size="12" fill="#334155">${ok ? 'P. multocida enfraquecida' : 'P. multocida 100% virulenta'}</text>
              <text x="105" y="106" text-anchor="middle" font-size="28">${ok ? '🐔🧪' : '🐔💉'}</text>
              <text x="218" y="84" font-size="24" fill="#475569">→</text>
              <rect x="245" y="16" width="170" height="122" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
              <text x="330" y="45" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">${ok ? '2. Desafio FRESCO' : '2. Infecção Aguda'}</text>
              <text x="330" y="70" text-anchor="middle" font-size="12" fill="#475569">${ok ? 'Ave já treinou memória!' : 'Sem imunidade prévia'}</text>
              <text x="330" y="108" text-anchor="middle" font-size="28">${ok ? '🛡️⚡' : '🦠💥'}</text>
              <text x="438" y="84" font-size="24" fill="#475569">→</text>
              <rect x="465" y="16" width="160" height="122" rx="14" fill="${ok ? '#d1fae5' : '#fee2e2'}" stroke="${ok ? '#059669' : '#dc2626'}" stroke-width="2"/>
              <text x="545" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="${ok ? '#065f46' : '#991b1b'}">${ok ? 'SOBREVIVE!' : 'ADOECE / MORRE'}</text>
              <text x="545" y="80" text-anchor="middle" font-size="11.5" fill="#334155">${ok ? 'Imunidade ativa adquirida' : 'Cólera aviária fatal'}</text>
              <text x="545" y="114" text-anchor="middle" font-size="26">${ok ? '✅🐔' : '❌💀'}</text>
            </svg>
            <div class="lab-callout" style="margin-top:8px;">
              <strong>Moral da história:</strong> A cultura envelhecida perdeu a capacidade de matar, mas manteve os antígenos para treinar o sistema imune — nascia o conceito de <strong>vacina atenuada</strong>!
            </div>
          `;
        }

        function drawLines() {
          host.querySelectorAll('[data-line]').forEach(b => b.classList.toggle('active', Number(b.dataset.line) === lineIdx));
          const cur = LINES[lineIdx];
          host.querySelector('#lines-stage').innerHTML = `
            <div class="lab-cycle-track lab-cycle-3" style="margin-bottom:12px;">
              ${LINES.map((l, i) => `
                <div class="lab-cycle-node ${i === lineIdx ? 'active' : ''}" style="${i === lineIdx ? `border-color:${l.cor};background:${l.bg};` : ''}">
                  <div class="lab-cycle-num" style="${i === lineIdx ? `background:${l.cor};color:#fff;` : ''}">${i + 1}</div>
                  <strong>${l.n.split(': ')[1]}</strong>
                </div>
              `).join('')}
            </div>
            <div class="lab-callout" style="border-left:4px solid ${cur.cor};">
              <strong>${cur.n} — ${cur.titulo}</strong>
              <p style="margin:6px 0 0;">${cur.desc}</p>
            </div>
          `;
        }

        host.querySelectorAll('[data-pg]').forEach(b => b.addEventListener('click', () => { grupo = b.dataset.pg; drawPasteur(); }));
        host.querySelectorAll('[data-line]').forEach(b => b.addEventListener('click', () => { lineIdx = Number(b.dataset.line); drawLines(); }));
        drawPasteur();
        drawLines();
      }
    },
    {
      id: 'c_primarios',
      subject: 'comp',
      titulo: 'Órgãos Linfoides Primários Clicáveis',
      src: [{ pdf: 'comp', page: 12 }, { pdf: 'comp', page: 15 }, { pdf: 'comp', page: 16 }],
      render: (host) => {
        let cur = PRIMARY_ORGANS[0];
        let peyerMode = 'ileo';
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Onde as Células Nascem e Estudam</span>
            <h3>Órgãos Primários: a "escola" antes de ir para a guerra</h3>
            <p>Neles os linfócitos aprendem a reconhecer invasores sem atacar o próprio corpo. Clique nos 4 órgãos abaixo — com atenção especial para <strong>Placas de Peyer (Íleo × Jejuno)</strong> e <strong>Medula Óssea</strong>!</p>
          </div>
          <div class="lab-chip-grid" id="prim-tabs" style="margin-bottom:14px;">
            ${PRIMARY_ORGANS.map(o => `<button class="ag-chip ${o.key === cur.key ? 'active' : ''}" data-po="${o.key}">${o.nome}</button>`).join('')}
          </div>
          <div id="prim-stage"></div>
        `;

        function drawPrimary() {
          host.querySelectorAll('#prim-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.po === cur.key));
          let extraWidget = '';
          if (cur.key === 'peyer') {
            extraWidget = `
              <div class="lab-svg-box" style="margin-top:12px;">
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button class="ag-chip ${peyerMode === 'ileo' ? 'active' : ''}" data-py="ileo">Placas de Peyer do ÍLEO (até ~1 ano · Cordeiros)</button>
                  <button class="ag-chip ${peyerMode === 'jejuno' ? 'active' : ''}" data-py="jejuno">Placas de Peyer do JEJUNO (Vida toda)</button>
                </div>
                <svg viewBox="0 0 640 120" width="100%">
                  <rect x="20" y="16" width="600" height="88" rx="14" fill="${peyerMode === 'ileo' ? '#ccfbf1' : '#e0f2fe'}" stroke="${peyerMode === 'ileo' ? '#0d9488' : '#0284c7'}" stroke-width="2"/>
                  <text x="320" y="48" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">
                    ${peyerMode === 'ileo' ? 'ÍLEO = Órgão Linfoide PRIMÁRIO (regride ~1 ano de idade)' : 'JEJUNO = Órgão Linfoide SECUNDÁRIO (fica pela vida toda)'}
                  </text>
                  <text x="320" y="76" text-anchor="middle" font-size="13" fill="#334155">
                    ${peyerMode === 'ileo' ? 'Em cordeiros/ruminantes e suínos, gera a diversidade inicial de linfócitos B antes de involuir!' : 'Captura antígenos que chegam pela comida no intestino durante toda a vida adulta.'}
                  </text>
                </svg>
              </div>
            `;
          } else if (cur.key === 'medula') {
            extraWidget = `
              <div class="lab-cards-3" style="margin-top:12px;">
                <div class="lab-mini-card" style="border-top:4px solid #e11d48;">
                  <strong>Medula Vermelha</strong>
                  <p>Ativa! Produz hemácias, plaquetas, granulócitos, monócitos e matura linfócitos B.</p>
                </div>
                <div class="lab-mini-card" style="border-top:4px solid #f59e0b;">
                  <strong>Medula Amarela</strong>
                  <p>Rica em gordura (adipócitos). Substitui a vermelha com a idade, mas pode reativar em anemia grave.</p>
                </div>
                <div class="lab-mini-card" style="border-top:4px solid #2563eb;">
                  <strong>CD34 / Sca-1 + Plasmócitos</strong>
                  <p>Células-tronco têm marcadores <strong>CD34</strong> e <strong>Sca-1</strong>. Além disso, abriga <strong>plasmócitos</strong> de memória!</p>
                </div>
              </div>
            `;
          }

          host.querySelector('#prim-stage').innerHTML = `
            <div class="lab-svg-box">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <strong style="font-size:1.12rem;color:${cur.cor};">${cur.nome}</strong>
                <span class="ag-tag" style="background:#f1f5f9;color:#1e293b;">${cur.tag}</span>
              </div>
              <p style="margin:0 0 8px;"><strong>Onde fica:</strong> ${cur.onde}</p>
              <p style="margin:0;">${cur.oq}</p>
            </div>
            <div class="lab-callout" style="margin-top:12px;border-left:4px solid ${cur.cor};">
              <strong>Cai na prova:</strong> ${cur.vet}
            </div>
            ${extraWidget}
          `;
          host.querySelectorAll('[data-py]').forEach(b => b.addEventListener('click', () => { peyerMode = b.dataset.py; drawPrimary(); }));
        }

        host.querySelectorAll('#prim-tabs .ag-chip').forEach(b => b.addEventListener('click', () => {
          cur = PRIMARY_ORGANS.find(x => x.key === b.dataset.po);
          drawPrimary();
        }));
        drawPrimary();
      }
    },
    {
      id: 'c_sec_3d',
      subject: 'comp',
      titulo: 'Órgãos Secundários em 3D: Linfonodo & Baço',
      src: [{ pdf: 'comp', page: 19 }, { pdf: 'comp', page: 21 }],
      render: (host) => {
        let organ = 'linfonodo';
        const NODE_PARTS = [
          { key: 'todas', nome: 'Ver tudo junto', desc: 'O linfonodo funciona como um filtro estratégico da linfa vinda dos tecidos.' },
          { key: 'capsula', nome: 'Cápsula', desc: 'Capa fibrosa protetora externa que envia trabéculas para dentro dando sustentação ao linfonodo.' },
          { key: 'cortex', nome: 'Córtex (Zona B)', desc: 'Camada externa cheia de folículos linfoides onde moram os linfócitos B (que viram centros germinativos ao achar antígeno).' },
          { key: 'paracortex', nome: 'Paracórtex (Zona T)', desc: 'Logo abaixo do córtex! Rica em linfócitos T, células dendríticas e vênulas de endotélio alto (HEVs) por onde entram linfócitos.' },
          { key: 'medula', nome: 'Medula', desc: 'Região central com cordões medulares cheios de plasmócitos secretando anticorpos e macrófagos filtrando a linfa.' },
          { key: 'vasos', nome: 'Vasos Aferentes/Eferentes', desc: 'Muitos vasos linfáticos AFERENTES trazem linfa pela borda convexa; sai por 1 vaso EFERENTE no hilo (junto com artéria/veia).' }
        ];
        const SPLEEN_PARTS = [
          { key: 'todas', nome: 'Ver tudo junto', desc: 'O baço é o maior órgão linfoide secundário e funciona como filtro do SANGUE (não tem vasos linfáticos aferentes!).' },
          { key: 'polpa_vermelha', nome: 'Polpa Vermelha (Hemocaterese)', desc: 'Rica em sinusoides e macrófagos que fazem HEMOCATERESE (destroem hemácias velhas/defeituosas, reciclam ferro) e armazenam sangue/plaquetas.' },
          { key: 'polpa_branca', nome: 'Polpa Branca (Resposta Imune)', desc: 'Ilhotas de linfócitos T ao redor das arteríolas (PALS) + folículos de linfócitos B que montam defesa contra patógenos que caíram no sangue.' }
        ];

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Anatomia 3D Interativa</span>
            <h3>Os "quartéis-generais" onde APCs apresentam o invasor aos linfócitos</h3>
            <p>Alterne entre <strong>Linfonodo</strong> (filtra linfa) e <strong>Baço</strong> (filtra sangue), gire o modelo 3D e clique nas regiões para acendê-las!</p>
          </div>
          <div class="lab-chip-grid" id="sec-organ-tabs" style="margin-bottom:12px;">
            <button class="ag-chip active" data-org="linfonodo">Linfonodo 3D</button>
            <button class="ag-chip" data-org="baco">Baço 3D</button>
          </div>
          <div class="lab-split">
            <div>
              <div id="sec-stage-host"></div>
              <div class="lab-callout" id="sec-info" style="margin-top:12px;"></div>
            </div>
            <div class="lab-chip-grid" id="sec-parts"></div>
          </div>
        `;

        let inst = null;
        function loadOrgan(org) {
          organ = org;
          host.querySelectorAll('#sec-organ-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.org === org));
          const list = org === 'linfonodo' ? NODE_PARTS : SPLEEN_PARTS;
          inst = mount3DStage(host.querySelector('#sec-stage-host'), org, { distance: 5.4 }, `Arraste para girar o ${org === 'linfonodo' ? 'Linfonodo' : 'Baço'} 3D`);
          const partsBox = host.querySelector('#sec-parts');
          partsBox.innerHTML = list.map((p, i) => `<button class="ag-chip ${i === 0 ? 'active' : ''}" data-sp="${p.key}">${p.nome}</button>`).join('');
          function pickPart(k) {
            partsBox.querySelectorAll('.ag-chip').forEach(x => x.classList.toggle('active', x.dataset.sp === k));
            if (inst && inst.highlightPart) inst.highlightPart(k);
            const item = list.find(x => x.key === k);
            host.querySelector('#sec-info').innerHTML = `<strong>${item.nome}</strong><p style="margin:6px 0 0;">${item.desc}</p>`;
          }
          partsBox.querySelectorAll('.ag-chip').forEach(b => b.addEventListener('click', () => pickPart(b.dataset.sp)));
          pickPart('todas');
        }

        host.querySelectorAll('#sec-organ-tabs .ag-chip').forEach(b => b.addEventListener('click', () => loadOrgan(b.dataset.org)));
        loadOrgan('linfonodo');
      }
    },
    {
      id: 'c_circulacao',
      subject: 'comp',
      titulo: 'Circulação dos Linfócitos & Funções da Linfa',
      src: [{ pdf: 'comp', page: 6 }, { pdf: 'comp', page: 22 }],
      render: (host) => {
        let step = 0;
        const STOPS = [
          { t: '1. Medula Óssea / Timo', sub: 'Formação e maturação', d: 'Linfócitos B amadurecem na Medula Óssea (ou Bursa em aves); linfócitos T amadurecem no Timo. Saem "virgens" (naive) para patrulhar.' },
          { t: '2. Sangue & Linfa', sub: 'Estrada de patrulha', d: 'Circulam pelo sangue, entram nos linfonodos pelas vênulas (HEVs), saem pela linfa e voltam ao sangue pelo Ducto Torácico.' },
          { t: '3. Linfonodo / Baço', sub: 'Encontro com a APC', d: 'Se uma célula dendrítica trouxe um pedaço de invasor pela linfa, o linfócito específico reconhece, ativa e se multiplica (expansão clonal)!' },
          { t: '4. Tecidos & Mucosas', sub: 'Combate no foco', d: 'Já ativados (efetores), caem no sangue e migram exatamente para o tecido inflamado ou mucosa (MALT) para eliminar a infecção.' }
        ];

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Mapa Interativo</span>
            <h3>A rota sem fim dos linfócitos — e para que serve a linfa</h3>
            <p>Linfócitos não ficam parados esperando o perigo: eles circulam sem parar entre sangue, órgãos secundários e linfa. Clique nas paradas ou anime a rota!</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
            <button class="button teal lab-mini-btn" id="circ-play">▶ Animar Rota</button>
            ${STOPS.map((s, i) => `<button class="ag-chip ${i === 0 ? 'active' : ''}" data-cs="${i}">${s.t}</button>`).join('')}
          </div>
          <div class="lab-svg-box">
            <div class="lab-cycle-track" id="circ-track"></div>
            <div class="lab-callout" id="circ-desc" style="margin-top:14px;"></div>
          </div>
          <div class="lab-cards-3" style="margin-top:14px;">
            <div class="lab-mini-card" style="border-top:4px solid #10b981;">
              <strong>Função 1 da Linfa: Drenagem</strong>
              <p>Recolhe o excesso de líquido e proteínas que vazam dos capilares sanguíneos nos tecidos, evitando edema.</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #2563eb;">
              <strong>Função 2: Correio Imune</strong>
              <p>Leva antígenos e células dendríticas dos tecidos até os linfonodos para avisar os linfócitos T e B.</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #f59e0b;">
              <strong>Função 3: Absorção Lipídica</strong>
              <p>No intestino (vasos lactíferos), absorve gorduras e vitaminas lipossolúveis formando o quilo leitoso.</p>
            </div>
          </div>
        `;

        function drawCirc() {
          host.querySelectorAll('[data-cs]').forEach(b => b.classList.toggle('active', Number(b.dataset.cs) === step));
          host.querySelector('#circ-track').innerHTML = STOPS.map((s, i) => `
            <div class="lab-cycle-node ${i === step ? 'active' : ''}">
              <div class="lab-cycle-num">${i + 1}</div>
              <strong>${s.t.replace(/^\d+\.\s*/, '')}</strong>
              <div class="ag-muted" style="font-size:.75rem;margin-top:3px;">${s.sub}</div>
            </div>
          `).join('');
          host.querySelector('#circ-desc').innerHTML = `<strong>${STOPS[step].t}</strong><p style="margin:6px 0 0;">${STOPS[step].d}</p>`;
        }

        host.querySelectorAll('[data-cs]').forEach(b => b.addEventListener('click', () => {
          clearActiveTimer();
          step = Number(b.dataset.cs);
          drawCirc();
        }));
        host.querySelector('#circ-play').addEventListener('click', () => {
          clearActiveTimer();
          step = 0; drawCirc();
          activeTimer = setInterval(() => {
            if (!document.body.contains(host)) { clearActiveTimer(); return; }
            step++;
            if (step >= STOPS.length) { clearActiveTimer(); return; }
            drawCirc();
          }, 1600);
        });
        drawCirc();
      }
    },

    // ==================== 2. IMUNIDADE INATA (5) ====================
    {
      id: 'i_sensores',
      subject: 'inata',
      titulo: 'PAMPs vs DAMPs & Tabela Clicável de TLRs',
      src: [{ pdf: 'inata', page: 3 }, { ext: 'Tizard, Imunologia Veterinária 9ª ed. (TLRs 1–11)' }],
      render: (host) => {
        let mode = 'pamp_ext';
        let activeTlr = TLR_LIST[3]; // TLR4 LPS
        const DETECTORS = {
          pamp_ext: {
            titulo: 'PAMPs Extracelulares (Invasor do lado de fora)',
            cor: '#0d9488',
            itens: ['LPS (Parede de Gram-negativas)', 'Peptidoglicano (Gram-positivas)', 'Flagelina (bactérias com flagelo)', 'Zymosan / β-glucanas (fungos)'],
            texto: 'Detectados por receptores na MEMBRANA plasmática da célula sentinela (ex.: TLR1, TLR2, TLR4, TLR5, TLR6).'
          },
          pamp_int: {
            titulo: 'PAMPs Intracelulares (Vírus/bactéria já dentro da célula)',
            cor: '#4338ca',
            itens: ['dsRNA (RNA fita dupla viral)', 'ssRNA (RNA fita simples viral)', 'DNA CpG não metilado', 'Profilina de Toxoplasma'],
            texto: 'Detectados por sensores nos ENDOSSOMOS ou CITOPLASMA (ex.: TLR3, TLR7, TLR8, TLR9, NOD, RIG-I).'
          },
          damp_ext: {
            titulo: 'DAMPs Extracelulares (Célula do próprio corpo estourada)',
            cor: '#e11d48',
            itens: ['ATP extracelular (vazou de célula morta)', 'HMGB1 (proteína nuclear solta fora)', 'Cristais de ácido úrico', 'Fragmentos de matriz extracelular'],
            texto: 'Não há micróbio nenhum, mas houve trauma, queimadura ou necrose! O corpo solta "sinais de alarme" (DAMPs) que também ligam inflamação.'
          },
          damp_int: {
            titulo: 'DAMPs Intracelulares (Estresse / dano interno)',
            cor: '#b45309',
            itens: ['DNA mitocondrial solto no citosol', 'Proteínas de choque térmico (HSPs)', 'Espécies reativas de oxigênio (ROS) em excesso'],
            texto: 'Sinalizam dentro da própria célula que as organelas sofreram dano — ativando inflamassomas e liberação de IL-1β.'
          }
        };

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Radares da Imunidade Inata</span>
            <h3>Como a célula sentinela sabe que há invasor (PAMP) ou tecido machucado (DAMP)?</h3>
            <p>Células inatas usam <strong>PRRs</strong> (receptores padrão) como os <strong>TLRs</strong>. Alterne no detector abaixo e clique em qualquer TLR na tabela!</p>
          </div>
          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div class="lab-chip-grid" id="pd-btns" style="margin-bottom:12px;">
              <button class="ag-chip active" data-pd="pamp_ext">PAMPs Extracelulares</button>
              <button class="ag-chip" data-pd="pamp_int">PAMPs Intracelulares</button>
              <button class="ag-chip" data-pd="damp_ext">DAMPs Extracelulares</button>
              <button class="ag-chip" data-pd="damp_int">DAMPs Intracelulares</button>
            </div>
            <div id="pd-stage"></div>
          </div>
          <div class="lab-svg-box">
            <div class="lab-subhead">Tabela Clicável dos Receptores Toll-Like (TLRs)</div>
            <div class="lab-chip-grid" id="tlr-btns" style="margin-bottom:12px;">
              ${TLR_LIST.map(t => `<button class="ag-chip ${t.tlr === activeTlr.tlr ? 'active' : ''}" data-tlr="${t.tlr}">${t.tlr}</button>`).join('')}
            </div>
            <div id="tlr-info"></div>
          </div>
        `;

        function drawPD() {
          host.querySelectorAll('#pd-btns .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.pd === mode));
          const d = DETECTORS[mode];
          host.querySelector('#pd-stage').innerHTML = `
            <div class="lab-callout" style="border-left:4px solid ${d.cor};margin-bottom:10px;">
              <strong style="color:${d.cor};">${d.titulo}</strong>
              <p style="margin:6px 0 0;">${d.texto}</p>
            </div>
            <div class="lab-pill-wrap">
              ${d.itens.map(i => `<span class="ag-tag" style="background:#f1f5f9;color:#0f172a;">${i}</span>`).join('')}
            </div>
          `;
        }

        function drawTlr() {
          host.querySelectorAll('#tlr-btns .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.tlr === activeTlr.tlr));
          host.querySelector('#tlr-info').innerHTML = `
            <div class="lab-cards-3">
              <div class="lab-mini-card"><strong>Receptor</strong><p style="font-size:1.1rem;font-weight:800;color:#0f766e;">${activeTlr.tlr}</p></div>
              <div class="lab-mini-card"><strong>Onde fica</strong><p>${activeTlr.local} (${activeTlr.pamp})</p></div>
              <div class="lab-mini-card" style="background:#f0fdfa;border-color:#99f6e4;"><strong>O que ele detecta</strong><p><strong>${activeTlr.ligante}</strong></p></div>
            </div>
          `;
        }

        host.querySelectorAll('#pd-btns .ag-chip').forEach(b => b.addEventListener('click', () => { mode = b.dataset.pd; drawPD(); }));
        host.querySelectorAll('#tlr-btns .ag-chip').forEach(b => b.addEventListener('click', () => {
          activeTlr = TLR_LIST.find(x => x.tlr === b.dataset.tlr);
          drawTlr();
        }));
        drawPD();
        drawTlr();
      }
    },
    {
      id: 'i_inflamacao',
      subject: 'inata',
      titulo: '5 Sinais da Inflamação, Comportamento Doentio & Febre',
      src: [{ pdf: 'inata', page: 6 }, { pdf: 'inata', page: 8 }, { pdf: 'inata', page: 17 }],
      render: (host) => {
        let signIdx = 0;
        let sickIdx = 0;
        let feverStep = 2;

        const SIGNS = [
          { n: '1. Calor', d: 'Vasodilatação aumenta a chegada de sangue quentinho do centro do corpo para o local ferido.' },
          { n: '2. Rubor (Vermelhidão)', d: 'Os capilares dilatados e cheios de sangue deixam a região avermelhada.' },
          { n: '3. Edema (Inchaço)', d: 'A parede dos vasos fica mais permeável (histamina/bradicinina), deixando vazar plasma e células de defesa.' },
          { n: '4. Dor', d: 'O inchaço aperta terminações nervosas e mediadores (prostaglandinas + bradicinina) sensibilizam os nervos.' },
          { n: '5. Perda da Função', d: 'Com dor e inchaço, o animal poupa a pata ou órgão afetado para ajudar na cicatrização.' }
        ];
        const SICK = [
          { org: 'Cérebro (Hipotálamo)', cor: '#7c3aed', d: 'IL-1β, IL-6 e TNF-α causam febre, sonolência, apatia e perda de apetite — o animal economiza energia para o sistema imune!' },
          { org: 'Músculo & Tecido Adiposo', cor: '#d97706', d: 'TNF-α e IL-6 mobilizam proteínas e energia (catabolismo muscular) para sustentar a fabricação de células de defesa e anticorpos.' },
          { org: 'Fígado (Fase Aguda)', cor: '#0d9488', d: 'IL-6 ordena ao fígado produzir Proteínas de Fase Aguda (PCR, Amiloide Sérica A/SAA, Haptoglobina, Fibrinogênio) para opsonizar e conter infecção.' }
        ];
        const FEVER = [
          { t: '1. Citocinas Pirogênicas', d: 'Macrófagos liberam IL-1β, IL-6 e TNF-α que viajam pelo sangue até o hipotálamo.' },
          { t: '2. COX-2 → Prostaglandinas (PGE₂)', d: 'No hipotálamo, a enzima COX-2 fabrica Prostaglandina E₂ (PGE₂), subindo o "termostato" do corpo (febre!).' },
          { t: '3. Benefícios da Febre', d: 'A temperatura mais alta acelera a chegada de NEUTRÓFILOS, melhora a maturação de DENDRÍTICAS e turbina a ativação dos LINFÓCITOS T (além de frear micróbios).' }
        ];

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Alarme Sistêmico</span>
            <h3>Por que inflama, por que o animal fica quieto e por que a febre ajuda?</h3>
            <p>A tríade <strong>IL-1β, IL-6 e TNF-α</strong> comanda tanto os sinais locais quanto a reação do corpo inteiro.</p>
          </div>

          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div class="lab-subhead">Os 5 Sinais Cardinais da Inflamação (Clique em cada um)</div>
            <div class="lab-chip-grid" id="sig-btns" style="margin-bottom:10px;">
              ${SIGNS.map((s, i) => `<button class="ag-chip ${i === 0 ? 'active' : ''}" data-sg="${i}">${s.n}</button>`).join('')}
            </div>
            <div class="lab-callout" id="sig-info"></div>
          </div>

          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div class="lab-subhead">Comportamento Doentio (IL-1β / IL-6 / TNF-α no corpo todo)</div>
            <div class="lab-chip-grid" id="sick-btns" style="margin-bottom:10px;">
              ${SICK.map((s, i) => `<button class="ag-chip ${i === 0 ? 'active' : ''}" data-sk="${i}">${s.org}</button>`).join('')}
            </div>
            <div id="sick-info"></div>
          </div>

          <div class="lab-svg-box">
            <div class="lab-subhead">Cascata da Febre: COX-2 → Prostaglandinas → Imunidade Turbinada</div>
            <div class="lab-chip-grid" id="fev-btns" style="margin-bottom:10px;">
              ${FEVER.map((f, i) => `<button class="ag-chip ${i === feverStep ? 'active' : ''}" data-fv="${i}">${f.t}</button>`).join('')}
            </div>
            <div id="fev-stage"></div>
          </div>
        `;

        function drawAll() {
          host.querySelectorAll('#sig-btns .ag-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.sg) === signIdx));
          host.querySelector('#sig-info').innerHTML = `<strong>${SIGNS[signIdx].n}</strong><p style="margin:6px 0 0;">${SIGNS[signIdx].d}</p>`;

          host.querySelectorAll('#sick-btns .ag-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.sk) === sickIdx));
          const sk = SICK[sickIdx];
          host.querySelector('#sick-info').innerHTML = `<div class="lab-callout" style="border-left:4px solid ${sk.cor};"><strong>${sk.org}</strong><p style="margin:6px 0 0;">${sk.d}</p></div>`;

          host.querySelectorAll('#fev-btns .ag-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.fv) === feverStep));
          host.querySelector('#fev-stage').innerHTML = `
            <div class="lab-cycle-track lab-cycle-3" style="margin-bottom:10px;">
              ${FEVER.map((f, i) => `
                <div class="lab-cycle-node ${i === feverStep ? 'active' : ''}">
                  <div class="lab-cycle-num">${i + 1}</div>
                  <strong>${f.t.replace(/^\d+\.\s*/, '')}</strong>
                </div>
              `).join('')}
            </div>
            <div class="lab-callout"><strong>${FEVER[feverStep].t}</strong><p style="margin:6px 0 0;">${FEVER[feverStep].d}</p></div>
          `;
        }

        host.querySelectorAll('#sig-btns .ag-chip').forEach(b => b.addEventListener('click', () => { signIdx = Number(b.dataset.sg); drawAll(); }));
        host.querySelectorAll('#sick-btns .ag-chip').forEach(b => b.addEventListener('click', () => { sickIdx = Number(b.dataset.sk); drawAll(); }));
        host.querySelectorAll('#fev-btns .ag-chip').forEach(b => b.addEventListener('click', () => { feverStep = Number(b.dataset.fv); drawAll(); }));
        drawAll();
      }
    },
    {
      id: 'i_fagocitose',
      subject: 'inata',
      titulo: 'Diapedese, Fagocitose + Opsonização 3D & Macrófagos Teciduais',
      src: [{ pdf: 'inata', page: 10 }, { pdf: 'inata', page: 12 }, { ext: 'Tizard, Imunologia Veterinária 9ª ed. (CD32/CD35 e macrófagos teciduais)' }],
      render: (host) => {
        let diaStep = 0;
        const DIA = [
          { t: '1. Rolamento (Selectinas)', d: 'Selectinas do vaso inflamado dão "toquezinhos" no neutrófilo, fazendo ele frear e rolar encostado na parede.' },
          { t: '2. Adesão Firme (Integrinas)', d: 'Quimiocinas ativam as INTEGRINAS do neutrófilo, que travam firme nas moléculas de adesão (ICAM-1) do endotélio.' },
          { t: '3. Diapedese (Transmigração)', d: 'O neutrófilo se espreme entre duas células da parede do vaso e sai do sangue para o tecido!' },
          { t: '4. Quimiotaxia (Rastro de C5a)', d: 'Guiado pelo gradiente químico de C5a e quimiocinas, ele marcha direto até a bactéria para fagocitá-la.' }
        ];
        const OPSON_PARTS = [
          { k: 'todas', nome: 'Visão Geral', d: 'Sem opsoninas a bactéria escorrega; com IgG e C3b ela ganha "alças" para o fagócito agarrar!' },
          { k: 'igg_cd32', nome: 'IgG ↔ Receptor CD32 (FcγRII)', d: 'O braço Fab da IgG gruda na bactéria e a cauda Fc encaixa perfeitamente no receptor CD32 do fagócito.' },
          { k: 'c3b_cd35', nome: 'Complemento C3b ↔ Receptor CD35 (CR1)', d: 'Fragmentos C3b colam na superfície microbiana e se prendem ao receptor CD35, disparando o englobamento.' }
        ];

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Chegada &amp; Englobamento 3D</span>
            <h3>Como o neutrófilo sai do sangue (diapedese) e engole o invasor "temperado" (opsonizado)</h3>
          </div>

          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
              <button class="button teal lab-mini-btn" id="dia-play">▶ Animar Diapedese</button>
              ${DIA.map((s, i) => `<button class="ag-chip ${i === 0 ? 'active' : ''}" data-ds="${i}">${s.t}</button>`).join('')}
            </div>
            <div class="lab-cycle-track" id="dia-track"></div>
            <div class="lab-callout" id="dia-desc" style="margin-top:12px;"></div>
          </div>

          <div class="lab-split" style="margin-bottom:14px;">
            <div>
              <div id="fag-stage-host"></div>
            </div>
            <div>
              <div class="lab-subhead">Receptores de Opsonização (3D)</div>
              <div class="lab-chip-grid" id="fag-parts" style="margin-bottom:12px;">
                ${OPSON_PARTS.map((p, i) => `<button class="ag-chip ${i === 0 ? 'active' : ''}" data-fp="${p.k}">${p.nome}</button>`).join('')}
              </div>
              <div class="lab-callout" id="fag-info"></div>
            </div>
          </div>

          <div class="lab-svg-box">
            <div class="lab-subhead">Nomes Especiais dos Macrófagos em Cada Tecido (Cai na Prova!)</div>
            <div class="lab-cards-3">
              ${MACRO_NAMES.map(m => `
                <div class="lab-mini-card" style="border-left:4px solid #0d9488;">
                  <span class="ag-tag" style="background:#ccfbf1;color:#0f766e;">${m.tecido}</span>
                  <div style="font-weight:800;margin-top:6px;">${m.nome}</div>
                  <p>${m.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;

        const inst = mount3DStage(host.querySelector('#fag-stage-host'), 'fagocito_opson', { distance: 5.4 }, 'Fagócito + Opsoninas IgG (CD32) & C3b (CD35)');

        function drawDia() {
          host.querySelectorAll('[data-ds]').forEach(b => b.classList.toggle('active', Number(b.dataset.ds) === diaStep));
          host.querySelector('#dia-track').innerHTML = DIA.map((s, i) => `
            <div class="lab-cycle-node ${i === diaStep ? 'active' : ''}">
              <div class="lab-cycle-num">${i + 1}</div>
              <strong>${s.t.replace(/^\d+\.\s*/, '')}</strong>
            </div>
          `).join('');
          host.querySelector('#dia-desc').innerHTML = `<strong>${DIA[diaStep].t}</strong><p style="margin:6px 0 0;">${DIA[diaStep].d}</p>`;
        }

        function pickFag(k) {
          host.querySelectorAll('#fag-parts .ag-chip').forEach(x => x.classList.toggle('active', x.dataset.fp === k));
          if (inst && inst.highlightPart) inst.highlightPart(k);
          const item = OPSON_PARTS.find(x => x.k === k);
          host.querySelector('#fag-info').innerHTML = `<strong>${item.nome}</strong><p style="margin:6px 0 0;">${item.d}</p>`;
        }

        host.querySelectorAll('[data-ds]').forEach(b => b.addEventListener('click', () => {
          clearActiveTimer();
          diaStep = Number(b.dataset.ds);
          drawDia();
        }));
        host.querySelector('#dia-play').addEventListener('click', () => {
          clearActiveTimer();
          diaStep = 0; drawDia();
          activeTimer = setInterval(() => {
            if (!document.body.contains(host)) { clearActiveTimer(); return; }
            diaStep++;
            if (diaStep >= DIA.length) { clearActiveTimer(); return; }
            drawDia();
          }, 1600);
        });
        host.querySelectorAll('#fag-parts .ag-chip').forEach(b => b.addEventListener('click', () => pickFag(b.dataset.fp)));
        drawDia();
        pickFag('todas');
      }
    },
    {
      id: 'i_complemento_vias',
      subject: 'inata',
      titulo: 'As 3 Vias do Sistema Complemento Passo a Passo',
      src: [{ pdf: 'inata', page: 21 }, { pdf: 'inata', page: 23 }, { pdf: 'inata', page: 24 }, { pdf: 'inata', page: 25 }],
      render: (host) => {
        let via = 'alternativa';
        let step = 0;
        const VIAS = {
          alternativa: {
            nome: 'Via Alternativa (100% Inata, sem anticorpo)',
            cor: '#0d9488',
            passos: [
              { t: '1. Hidrólise espontânea de C3', d: 'O C3 no plasma sofre hidrólise espontânea lenta formando C3(H₂O) e pequenos C3b que encostam na superfície microbiana.' },
              { t: '2. Fator B + Fator D', d: 'O Fator B se liga ao C3b; o Fator D cliva o B formando a C3 convertase alternativa (C3bBb), estabilizada pela properdina.' },
              { t: '3. C3 → C5 Convertase', d: 'Gera mais C3b em cascata e forma C5 convertase (C3bBb3b), disparando C3a, C5a, opsonização e o poro MAC!' }
            ]
          },
          classica: {
            nome: 'Via Clássica (Ponte com Anticorpos)',
            cor: '#2563eb',
            passos: [
              { t: '1. IgG ou IgM + Complexo C1', d: 'Anticorpos IgM (1 pentâmero basta!) ou IgG ligados ao antígeno recrutam a proteína C1 (C1qrs).' },
              { t: '2. Clivagem de C4 e C2', d: 'C1 ativo cliva C4 (em C4b + C4a) e C2 (em C2a + C2b), montando a C3 convertase clássica: C4b2a.' },
              { t: '3. C3 → C5 Convertase', d: 'C4b2a cliva milhares de C3, monta C5 convertase (C4b2a3b) e converge para C3a, C5a, C3b e MAC!' }
            ]
          },
          lectina: {
            nome: 'Via das Lectinas (Açúcares de Patógenos)',
            cor: '#7c3aed',
            passos: [
              { t: '1. Manose + MBL', d: 'A proteína MBL (Lectina Ligante de Manose) reconhece açúcares típicos da parede de bactérias, fungos e vírus.' },
              { t: '2. Ativação via MASP → C4 e C2', d: 'MBL ativa enzimas MASP-1/2 que, igual à via clássica, clivam C4 e C2 formando a C3 convertase C4b2a.' },
              { t: '3. C3 → C5 Convertase', d: 'Cliva C3 em C3a + C3b, monta C5 convertase e dispara os mesmos 3 efeitos finais do Complemento!' }
            ]
          }
        };

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Efeito Dominó Protéico</span>
            <h3>3 caminhos diferentes que convergem na mesma cascata explosiva</h3>
            <p>Escolha uma das 3 vias abaixo e clique nos passos para ver como todas se encontram na <strong>C3 convertase → C5 convertase</strong>!</p>
          </div>
          <div class="lab-chip-grid" id="comp-vias-tabs" style="margin-bottom:12px;">
            <button class="ag-chip active" data-cv="alternativa">1. Via Alternativa (C3 + Fator B/D)</button>
            <button class="ag-chip" data-cv="classica">2. Via Clássica (IgG/IgM + C1/C2/C4)</button>
            <button class="ag-chip" data-cv="lectina">3. Via das Lectinas (Manose + MBL)</button>
          </div>
          <div class="lab-svg-box" id="comp-stage"></div>
        `;

        function drawComp() {
          host.querySelectorAll('#comp-vias-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.cv === via));
          const v = VIAS[via];
          host.querySelector('#comp-stage').innerHTML = `
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
              <button class="button teal lab-mini-btn" id="comp-play">▶ Animar Via</button>
              ${v.passos.map((p, i) => `<button class="ag-chip ${i === step ? 'active' : ''}" data-cps="${i}">${p.t}</button>`).join('')}
            </div>
            <div class="lab-cycle-track lab-cycle-3" style="margin-bottom:12px;">
              ${v.passos.map((p, i) => `
                <div class="lab-cycle-node ${i === step ? 'active' : ''}" style="${i === step ? `border-color:${v.cor};` : ''}">
                  <div class="lab-cycle-num" style="${i === step ? `background:${v.cor};color:#fff;` : ''}">${i + 1}</div>
                  <strong>${p.t.replace(/^\d+\.\s*/, '')}</strong>
                </div>
              `).join('')}
            </div>
            <div class="lab-callout" style="border-left:4px solid ${v.cor};margin-bottom:12px;">
              <strong>${v.nome} — ${v.passos[step].t}</strong>
              <p style="margin:6px 0 0;">${v.passos[step].d}</p>
            </div>
            <svg viewBox="0 0 640 120" width="100%" aria-label="Convergência do Complemento">
              <rect x="15" y="25" width="165" height="70" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
              <text x="97" y="55" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">C3 Convertase</text>
              <text x="97" y="76" text-anchor="middle" font-size="11" fill="#334155">Cliva C3 → C3a + C3b</text>
              <text x="196" y="66" font-size="22" fill="#475569">→</text>
              <rect x="220" y="25" width="165" height="70" rx="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
              <text x="302" y="55" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">C5 Convertase</text>
              <text x="302" y="76" text-anchor="middle" font-size="11" fill="#334155">Cliva C5 → C5a + C5b</text>
              <text x="402" y="66" font-size="22" fill="#475569">→</text>
              <rect x="425" y="10" width="200" height="30" rx="8" fill="#fef3c7" stroke="#d97706"/>
              <text x="525" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">C3a / C5a: Quimiotaxia</text>
              <rect x="425" y="46" width="200" height="30" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
              <text x="525" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">C3b: Opsonização</text>
              <rect x="425" y="82" width="200" height="30" rx="8" fill="#fee2e2" stroke="#dc2626"/>
              <text x="525" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">MAC (C5b–C9): Lise!</text>
            </svg>
          `;

          host.querySelectorAll('[data-cps]').forEach(b => b.addEventListener('click', () => {
            clearActiveTimer();
            step = Number(b.dataset.cps);
            drawComp();
          }));
          host.querySelector('#comp-play').addEventListener('click', () => {
            clearActiveTimer();
            step = 0; drawComp();
            activeTimer = setInterval(() => {
              if (!document.body.contains(host)) { clearActiveTimer(); return; }
              step++;
              if (step >= v.passos.length) { clearActiveTimer(); return; }
              drawComp();
            }, 1600);
          });
        }

        host.querySelectorAll('#comp-vias-tabs .ag-chip').forEach(b => b.addEventListener('click', () => {
          clearActiveTimer();
          via = b.dataset.cv;
          step = 0;
          drawComp();
        }));
        drawComp();
      }
    },
    {
      id: 'i_mac_3d',
      subject: 'inata',
      titulo: 'Poro MAC em 3D (C5b–C9) & "Nada se Desperdiça"',
      src: [{ pdf: 'inata', page: 21 }, { pdf: 'inata', page: 26 }],
      render: (host) => {
        const MAC_PARTS = [
          { k: 'todas', nome: 'Ver MAC completo', d: 'O Complexo de Ataque à Membrana (MAC = C5b-C6-C7-C8-poli-C9) abre um túnel na parede do patógeno, entra água/íons e a célula estoura (lise osmótica).' },
          { k: 'c5b_c8', nome: 'Complexo C5b–C8', d: 'C5b recruta C6 e C7 (que se ancoram na membrana lipídica) e depois C8, que perfura o início da camada para servir de base.' },
          { k: 'poli_c9', nome: 'Anel Poli-C9 (O Tubo)', d: 'Várias moléculas de C9 se polimerizam formando um barril/poro oco permanente — é o furo aberto por onde o patógeno vaza!' },
          { k: 'membrana', nome: 'Membrana do Patógeno', d: 'Bicamada fosfolipídica (especialmente vulnerável em bactérias Gram-negativas de membrana externa).' }
        ];

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Perfuração 3D</span>
            <h3>O Complexo de Ataque à Membrana (MAC) — e por que o corpo não joga nada fora</h3>
            <p>Gire o poro <strong>MAC</strong> perfurando a membrana e clique nas peças ao lado para destacar cada subunidade.</p>
          </div>
          <div class="lab-split" style="margin-bottom:14px;">
            <div>
              <div id="mac-stage-host"></div>
            </div>
            <div>
              <div class="lab-chip-grid" id="mac-parts" style="margin-bottom:12px;">
                ${MAC_PARTS.map((p, i) => `<button class="ag-chip ${i === 0 ? 'active' : ''}" data-mp="${p.k}">${p.nome}</button>`).join('')}
              </div>
              <div class="lab-callout" id="mac-info"></div>
            </div>
          </div>
          <div class="lab-callout" style="background:#f0fdfa;border-color:#99f6e4;">
            <strong>Regra de Ouro: no Sistema Complemento NADA se desperdiça!</strong>
            <div class="lab-cards-3" style="margin-top:10px;">
              <div class="lab-mini-card"><strong>Se virou MAC (C5b–C9)</strong><p>Fura diretamente a membrana e mata o invasor por lise.</p></div>
              <div class="lab-mini-card"><strong>C3b que sobrou na superfície</strong><p>Não foi perdido: vira etiqueta de <strong>OPSONIZAÇÃO</strong> (receptor CD35) para macrófagos comerem.</p></div>
              <div class="lab-mini-card"><strong>Fragmentos soltos (C3a / C5a)</strong><p>Viram <strong>QUIMIOTAXIA</strong> e anafilatoxinas para chamar neutrófilos e aumentar a inflamação local.</p></div>
            </div>
          </div>
        `;

        const inst = mount3DStage(host.querySelector('#mac-stage-host'), 'mac_poro', { distance: 5.2 }, 'Arraste para girar o poro MAC na membrana');
        function pickMac(k) {
          host.querySelectorAll('#mac-parts .ag-chip').forEach(x => x.classList.toggle('active', x.dataset.mp === k));
          if (inst && inst.highlightPart) inst.highlightPart(k);
          const item = MAC_PARTS.find(x => x.k === k);
          host.querySelector('#mac-info').innerHTML = `<strong>${item.nome}</strong><p style="margin:6px 0 0;">${item.d}</p>`;
        }
        host.querySelectorAll('#mac-parts .ag-chip').forEach(b => b.addEventListener('click', () => pickMac(b.dataset.mp)));
        pickMac('todas');
      }
    },

    // ==================== 3. SISTEMA ADAPTATIVO (4) ====================
    {
      id: 'a_mhc_3d',
      subject: 'adapt',
      titulo: 'MHC Classe I, II, III em 3D & Siglas das Espécies',
      src: [{ pdf: 'adapt', page: 3 }, { pdf: 'adapt', page: 4 }, { pdf: 'adapt', page: 5 }],
      render: (host) => {
        let mhcKey = 'mhc1_cd8';
        let spKey = 'DLA';
        const MHC_DATA = {
          mhc1_cd8: {
            titulo: 'MHC Classe I → Linfócito T CD8+',
            onde: 'TODAS as células nucleadas do corpo (praticamente qualquer célula!)',
            oque: 'Mostra peptídeos ENDÓGENOS (fabricados dentro da própria célula — ex.: proteínas de VÍRUS ou tumor).',
            acao: 'Se o peptídeo for viral, o LT CD8+ reconhece e MATA a célula infectada.'
          },
          mhc2_cd4: {
            titulo: 'MHC Classe II → Linfócito T CD4+',
            onde: 'APCs profissionais: Célula Dendrítica, Macrófago e Linfócito B',
            oque: 'Mostra peptídeos EXÓGENOS (que a APC engoliu/fagocitou de fora — ex.: bactérias, fungos, vacina).',
            acao: 'O LT CD4+ (auxiliar) recebe o aviso e coordena toda a resposta (Th1, Th2, Th17, ajuda B).'
          }
        };
        const SPECIES = [
          { sigla: 'DLA', esp: 'Cães', nome: 'Dog Leukocyte Antigen' },
          { sigla: 'RLA', esp: 'Coelhos', nome: 'Rabbit Leukocyte Antigen' },
          { sigla: 'BoLA', esp: 'Bovinos', nome: 'Bovine Leukocyte Antigen' },
          { sigla: 'ELA', esp: 'Equinos', nome: 'Equine Leukocyte Antigen' },
          { sigla: 'SLA', esp: 'Suínos', nome: 'Swine Leukocyte Antigen' }
        ];

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Bandejas de Apresentação 3D</span>
            <h3>MHC: a "bandeja" que mostra ao linfócito T o que está acontecendo</h3>
            <p>Linfócito T não enxerga antígeno solto: ele só lê pedacinhos servidos no <strong>MHC</strong>. Compare Classe I × Classe II em 3D — e veja o que o <strong>MHC Classe III</strong> faz!</p>
          </div>
          <div class="lab-chip-grid" id="mhc-tabs" style="margin-bottom:12px;">
            <button class="ag-chip active" data-mk="mhc1_cd8">MHC Classe I ↔ LT CD8+ (Vírus / Interno)</button>
            <button class="ag-chip" data-mk="mhc2_cd4">MHC Classe II ↔ LT CD4+ (Fagocitado / APC)</button>
          </div>
          <div class="lab-split" style="margin-bottom:14px;">
            <div id="mhc-stage-host"></div>
            <div>
              <div class="lab-callout" id="mhc-info"></div>
              <div class="lab-mini-card" style="margin-top:12px;border-left:4px solid #7c3aed;background:#f5f3ff;">
                <strong>E o MHC Classe III? (Pegadinha!)</strong>
                <p>NÃO apresenta antígenos! Essa região genética codifica proteínas do Sistema Complemento (<strong>C4, C2, Fator B</strong>) e a citocina inflamatória <strong>TNF-α</strong>.</p>
              </div>
            </div>
          </div>
          <div class="lab-svg-box">
            <div class="lab-subhead">Siglas do MHC por Espécie Veterinária (Clique para conferir)</div>
            <div class="lab-chip-grid" id="sp-btns" style="margin-bottom:10px;">
              ${SPECIES.map(s => `<button class="ag-chip ${s.sigla === spKey ? 'active' : ''}" data-sp="${s.sigla}">${s.sigla} · ${s.esp}</button>`).join('')}
            </div>
            <div class="lab-callout" id="sp-info"></div>
          </div>
        `;

        function loadMhc(k) {
          mhcKey = k;
          host.querySelectorAll('#mhc-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.mk === k));
          mount3DStage(host.querySelector('#mhc-stage-host'), k, { distance: 5.3 }, `Modelo 3D: ${k === 'mhc1_cd8' ? 'MHC-I + CD8+' : 'MHC-II + CD4+'}`);
          const d = MHC_DATA[k];
          host.querySelector('#mhc-info').innerHTML = `
            <strong>${d.titulo}</strong>
            <p style="margin:8px 0 4px;"><strong>Quem tem:</strong> ${d.onde}</p>
            <p style="margin:4px 0;"><strong>O que mostra:</strong> ${d.oque}</p>
            <p style="margin:4px 0 0;color:#4338ca;"><strong>Resultado:</strong> ${d.acao}</p>
          `;
        }
        function drawSp() {
          host.querySelectorAll('#sp-btns .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.sp === spKey));
          const s = SPECIES.find(x => x.sigla === spKey);
          host.querySelector('#sp-info').innerHTML = `<strong>${s.sigla}</strong> = <strong>${s.esp}</strong> (<em>${s.nome}</em>). Em humanos chama-se HLA!`;
        }

        host.querySelectorAll('#mhc-tabs .ag-chip').forEach(b => b.addEventListener('click', () => loadMhc(b.dataset.mk)));
        host.querySelectorAll('#sp-btns .ag-chip').forEach(b => b.addEventListener('click', () => { spKey = b.dataset.sp; drawSp(); }));
        loadMhc(mhcKey);
        drawSp();
      }
    },
    {
      id: 'a_nk_3d',
      subject: 'adapt',
      titulo: 'Célula NK em 3D: O Truque do "Missing Self"',
      src: [{ pdf: 'adapt', page: 7 }, { pdf: 'adapt', page: 8 }],
      render: (host) => {
        let nkMode = 'normal';
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Plano B Contra Vírus Espertos</span>
            <h3>Quando o vírus esconde o MHC-I para enganar o CD8+, a Célula NK percebe e ataca!</h3>
            <p>Alterne os dois modos abaixo para ver a reação da <strong>Célula NK</strong> em 3D!</p>
          </div>
          <div class="lab-chip-grid" id="nk-mode-btns" style="margin-bottom:12px;">
            <button class="ag-chip active" data-nkm="normal">Célula Normal (MHC-I OK)</button>
            <button class="ag-chip" data-nkm="infectada">Célula Infectada (Vírus desligou MHC-I → NK ATACA!)</button>
          </div>
          <div class="lab-split">
            <div id="nk-stage-host"></div>
            <div>
              <div class="lab-callout" id="nk-info"></div>
              <div class="lab-cards-3" style="grid-template-columns:1fr;margin-top:12px;">
                <div class="lab-mini-card">
                  <strong>Como a NK decide?</strong>
                  <p>Ela tem 2 botões: o <strong>Receptor Inibitório</strong> ("freio" que lê MHC-I = tudo bem!) e o <strong>Receptor Ativador</strong> ("acelerador" que lê sinais de estresse). Sem MHC-I, o freio solta e ela libera perforinas + granzimas!</p>
                </div>
              </div>
            </div>
          </div>
        `;

        const inst = mount3DStage(host.querySelector('#nk-stage-host'), 'celula_nk', { distance: 5.3 }, 'Célula NK vs Célula Alvo em 3D');

        function setNkMode(m) {
          nkMode = m;
          host.querySelectorAll('#nk-mode-btns .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.nkm === m));
          if (inst && typeof inst.setMode === 'function') inst.setMode(m);
          const isInf = m === 'infectada';
          host.querySelector('#nk-info').innerHTML = isInf
            ? `<strong style="color:#dc2626;">🚨 ALERTA! Vírus desligou o MHC-I (Missing Self)</strong><p style="margin:6px 0 0;">O receptor inibitório da NK não acha o MHC-I. Sem o freio, a NK dispara <strong>perforinas e granzimas</strong> e mata a célula infectada antes do vírus se multiplicar!</p>`
            : `<strong style="color:#059669;">✅ Célula Saudável (MHC-I presente)</strong><p style="margin:6px 0 0;">O receptor inibitório da NK lê o MHC-I normal na superfície da célula e aciona o FREIO: a NK segue caminho sem causar dano.</p>`;
        }

        host.querySelectorAll('#nk-mode-btns .ag-chip').forEach(b => b.addEventListener('click', () => setNkMode(b.dataset.nkm)));
        setNkMode('normal');
      }
    },
    {
      id: 'a_th_cd8',
      subject: 'adapt',
      titulo: 'Subpopulações CD4+ (Th1, Th2, Th17, Treg), CD8+ & Curva Clonal',
      src: [{ pdf: 'adapt', page: 15 }, { pdf: 'adapt', page: 18 }, { pdf: 'adapt', page: 21 }, { ext: 'Tizard, Imunologia Veterinária 9ª ed. (Treg & curva clonal)' }],
      render: (host) => {
        let cur = TH_SUBSETS[0];
        let phase = 1;
        const PHASES = [
          { n: '1. Reconhecimento', x: 90, desc: 'Poucos linfócitos T específicos acham o antígeno na APC.' },
          { n: '2. Expansão Clonal', x: 250, desc: 'Proliferam milhares de vezes (sob comando de IL-2) para montar um exército.' },
          { n: '3. Contração (Apoptose)', x: 420, desc: 'Após eliminar o invasor, ~90–95% morrem por apoptose (Treg ajuda a frear) para evitar gasto e autoimunidade.' },
          { n: '4. Memória Duradoura', x: 560, desc: 'Sobra um pelotão de células de memória prontas para responder muito mais rápido no próximo encontro.' }
        ];

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Maestros &amp; Soldados</span>
            <h3>O Linfócito T CD4+ escolhe a estratégia certa para cada tipo de inimigo</h3>
            <p>Clique nas subpopulações abaixo para ver qual citocina cada uma solta e quem ela combate — e explore o ciclo de vida na curva abaixo!</p>
          </div>
          <div class="lab-chip-grid" id="th-tabs" style="margin-bottom:12px;">
            ${TH_SUBSETS.map(s => `<button class="ag-chip ${s.key === cur.key ? 'active' : ''}" data-th="${s.key}">${s.nome}</button>`).join('')}
          </div>
          <div id="th-stage" style="margin-bottom:14px;"></div>

          <div class="lab-svg-box">
            <div class="lab-subhead">Cinética da Resposta T: Expansão Clonal → Contração → Memória</div>
            <div class="lab-chip-grid" id="ph-btns" style="margin-bottom:10px;">
              ${PHASES.map((p, i) => `<button class="ag-chip ${i === phase ? 'active' : ''}" data-ph="${i}">${p.n}</button>`).join('')}
            </div>
            <div id="ph-stage"></div>
          </div>
        `;

        function drawTh() {
          host.querySelectorAll('#th-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.th === cur.key));
          host.querySelector('#th-stage').innerHTML = `
            <div class="lab-cards-3">
              <div class="lab-mini-card" style="background:${cur.bg};border-color:${cur.cor};">
                <strong style="color:${cur.cor};">Estímulo / Polarização</strong>
                <p style="color:#0f172a;font-weight:600;">${cur.indutor}</p>
              </div>
              <div class="lab-mini-card">
                <strong>O que produz</strong>
                <p style="font-weight:700;color:${cur.cor};">${cur.produz}</p>
              </div>
              <div class="lab-mini-card">
                <strong>Missão &amp; Alvo</strong>
                <p>${cur.alvo}</p>
              </div>
            </div>
          `;
        }

        function drawCurve() {
          host.querySelectorAll('#ph-btns .ag-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.ph) === phase));
          const p = PHASES[phase];
          const ys = [132, 26, 102, 108];
          host.querySelector('#ph-stage').innerHTML = `
            <svg viewBox="0 0 640 165" width="100%" aria-label="Curva Expansão Clonal Contração Memória">
              <line x1="40" y1="140" x2="610" y2="140" stroke="#94a3b8" stroke-width="2"/>
              <line x1="40" y1="15" x2="40" y2="140" stroke="#94a3b8" stroke-width="2"/>
              <path d="M45 135 C120 135 190 22 250 22 C320 22 365 104 435 108 L600 108" fill="none" stroke="#4f46e5" stroke-width="4.5" stroke-linecap="round"/>
              <circle cx="${p.x}" cy="${ys[phase]}" r="9" fill="#e11d48" stroke="#fff" stroke-width="2.5"/>
              <text x="90" y="154" text-anchor="middle" font-size="11" fill="#475569">Reconhec.</text>
              <text x="250" y="154" text-anchor="middle" font-size="11" fill="#475569">Expansão Clonal</text>
              <text x="420" y="154" text-anchor="middle" font-size="11" fill="#475569">Contração</text>
              <text x="555" y="154" text-anchor="middle" font-size="11" fill="#475569">Memória</text>
            </svg>
            <div class="lab-callout"><strong>${p.n}:</strong> ${p.desc}</div>
          `;
        }

        host.querySelectorAll('#th-tabs .ag-chip').forEach(b => b.addEventListener('click', () => { cur = TH_SUBSETS.find(x => x.key === b.dataset.th); drawTh(); }));
        host.querySelectorAll('#ph-btns .ag-chip').forEach(b => b.addEventListener('click', () => { phase = Number(b.dataset.ph); drawCurve(); }));
        drawTh();
        drawCurve();
      }
    },
    {
      id: 'a_linf_b',
      subject: 'adapt',
      titulo: 'Linfócito B, Coestímulo & Resposta Primária vs Secundária',
      src: [{ pdf: 'adapt', page: 23 }, { pdf: 'adapt', page: 24 }, { pdf: 'antic', page: 17 }],
      render: (host) => {
        let resp = 'primaria';
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Fábrica de Anticorpos</span>
            <h3>O Linfócito B enxerga o invasor sozinho — mas precisa do Linfócito T para virar "elite"</h3>
            <p>Pelo receptor <strong>BCR</strong> ele reconhece o antígeno direto (sem MHC), mas para trocar de classe (IgM → IgG/IgA/IgE) e criar memória forte precisa do abraço do <strong>Th1/Th2</strong>!</p>
          </div>
          <div class="lab-svg-box" style="margin-bottom:14px;">
            <svg viewBox="0 0 640 135" width="100%" aria-label="Ativação T-dependente do Linfócito B">
              <rect x="15" y="20" width="165" height="95" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
              <text x="97" y="50" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">1. Linfócito B (BCR)</text>
              <text x="97" y="72" text-anchor="middle" font-size="11.5" fill="#334155">Reconhece antígeno direto</text>
              <text x="97" y="92" text-anchor="middle" font-size="11" fill="#0369a1">e apresenta no MHC-II</text>
              <text x="195" y="74" font-size="22" fill="#475569">+</text>
              <rect x="218" y="20" width="185" height="95" rx="14" fill="#ede9fe" stroke="#6366f1" stroke-width="2"/>
              <text x="310" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#4338ca">2. Ajuda Th1/Th2</text>
              <text x="310" y="70" text-anchor="middle" font-size="11.5" fill="#334155">Coestímulo (B7/CD28 e CD40)</text>
              <text x="310" y="90" text-anchor="middle" font-size="11" fill="#4338ca">+ Citocinas (IL-4, IFN-γ)</text>
              <text x="418" y="74" font-size="22" fill="#475569">→</text>
              <rect x="442" y="14" width="182" height="48" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
              <text x="533" y="36" text-anchor="middle" font-size="12.5" font-weight="800" fill="#166534">Plasmócito</text>
              <text x="533" y="52" text-anchor="middle" font-size="11" fill="#166534">Secreta milhares de Ig/seg</text>
              <rect x="442" y="72" width="182" height="48" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
              <text x="533" y="94" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">Célula B de Memória</text>
              <text x="533" y="110" text-anchor="middle" font-size="11" fill="#92400e">Pronta p/ próxima exposição</text>
            </svg>
          </div>
          <div class="lab-svg-box">
            <div class="lab-chip-grid" id="resp-tabs" style="margin-bottom:10px;">
              <button class="ag-chip active" data-rb="primaria">Resposta Primária (1º contato)</button>
              <button class="ag-chip" data-rb="secundaria">Resposta Secundária (2º contato / Reforço)</button>
            </div>
            <div id="resp-stage"></div>
          </div>
        `;

        function drawResp() {
          host.querySelectorAll('#resp-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.rb === resp));
          const isSec = resp === 'secundaria';
          host.querySelector('#resp-stage').innerHTML = `
            <div class="lab-cards-3">
              <div class="lab-mini-card">
                <strong>Velocidade (Latência)</strong>
                <p>${isSec ? '<strong>Ultra rápida (1–3 dias)!</strong> Células de memória já estão prontas.' : 'Mais lenta (<strong>7–14 dias</strong>) até achar e multiplicar o clone certo.'}</p>
              </div>
              <div class="lab-mini-card">
                <strong>Anticorpo Dominante</strong>
                <p>${isSec ? '<strong>IgG (e IgA/IgE) em pico gigantesco</strong> — com afinidade altíssima!' : 'Predomina <strong>IgM</strong> no começo, seguido por pouco IgG.'}</p>
              </div>
              <div class="lab-mini-card" style="background:${isSec ? '#ecfdf5' : '#f8fafc'};">
                <strong>Duração &amp; Altura</strong>
                <p>${isSec ? 'Título 10–100× maior e dura meses/anos. É por isso que damos dose de reforço!' : 'Pico mais baixo e cai rápido após limpar o antígeno.'}</p>
              </div>
            </div>
          `;
        }
        host.querySelectorAll('#resp-tabs .ag-chip').forEach(b => b.addEventListener('click', () => { resp = b.dataset.rb; drawResp(); }));
        drawResp();
      }
    },

    // ==================== 4. ANTICORPOS & HUMORAL (3) ====================
    {
      id: 'h_isotipos_3d',
      subject: 'antic',
      titulo: 'Galeria 3D dos 5 Isótipos (IgG, IgM, IgA, IgE, IgD)',
      src: [{ pdf: 'antic', page: 3 }, { pdf: 'antic', page: 5 }],
      render: (host) => {
        let cur = ISOTYPES[0];
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">5 Formatos em 3D</span>
            <h3>Por que temos 5 tipos de anticorpos (GAMED)?</h3>
            <p>Clique nos 5 botões para girar cada isótipo em 3D e ver sua <strong>cadeia pesada</strong>, presença de <strong>cadeia J / componente secretor</strong> e papel clínico!</p>
          </div>
          <div class="lab-chip-grid" id="iso-tabs" style="margin-bottom:12px;">
            ${ISOTYPES.map(x => `<button class="ag-chip ${x.key === cur.key ? 'active' : ''}" data-iso="${x.key}">${x.nome}</button>`).join('')}
          </div>
          <div class="lab-split">
            <div id="iso-stage-host"></div>
            <div id="iso-info"></div>
          </div>
        `;

        function loadIso(k) {
          cur = ISOTYPES.find(x => x.key === k);
          host.querySelectorAll('#iso-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.iso === k));
          mount3DStage(host.querySelector('#iso-stage-host'), k, { distance: 5.3 }, `Isótipo ${cur.nome} em 3D`);
          host.querySelector('#iso-info').innerHTML = `
            <div class="lab-callout" style="border-left:4px solid #be185d;">
              <strong style="font-size:1.15rem;">${cur.nome}</strong> · <em>${cur.forma}</em>
              <p style="margin:8px 0 4px;"><strong>Cadeia pesada:</strong> ${cur.pesada}</p>
              <p style="margin:4px 0;"><strong>Estrutura extra:</strong> ${cur.extra}</p>
              <p style="margin:8px 0 0;">${cur.papel}</p>
            </div>
          `;
        }
        host.querySelectorAll('#iso-tabs .ag-chip').forEach(b => b.addEventListener('click', () => loadIso(b.dataset.iso)));
        loadIso(cur.key);
      }
    },
    {
      id: 'h_funcoes',
      subject: 'antic',
      titulo: 'Simulador: Sem vs Com Anticorpo & 4 Mecanismos Efetores',
      src: [{ pdf: 'antic', page: 12 }, { pdf: 'antic', page: 13 }, { pdf: 'antic', page: 14 }],
      render: (host) => {
        let hasAb = true;
        let mech = 0;
        const MECHS = [
          { n: '1. Neutralização', desc: 'Anticorpos cobrem as espículas do vírus ou bloqueiam a toxina — ela nem consegue encostar na célula saudável!' },
          { n: '2. Opsonização (via FcγRI)', desc: 'IgG envolve a bactéria e encaixa sua haste Fc no receptor FcγRI (CD64) ou CD32 do macrófago/neutrófilo para devorar rápido.' },
          { n: '3. ADCC pela Célula NK', desc: 'Citotoxicidade Celular Dependente de Anticorpo: IgG marca célula infectada ou parasita, e a NK acopla pelo receptor Fc (CD16) e libera perforina/granzima!' },
          { n: '4. Ativação do Complemento', desc: 'IgM (pentâmero) ou dupla de IgG acionam C1 da Via Clássica → opsoniza com C3b e perfura a membrana via MAC!' }
        ];

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Simulador Visual</span>
            <h3>Anticorpo sozinho NÃO mata diretamente: ele marca, trava e chama reforços!</h3>
            <p>Alterne entre <strong>Sem Anticorpo</strong> vs <strong>Com Anticorpo</strong> e clique nos 4 mecanismos efetores para dominar cada um.</p>
          </div>
          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div class="lab-chip-grid" style="margin-bottom:10px;">
              <button class="ag-chip" id="ab-off">Sem Anticorpo (Célula vulnerável)</button>
              <button class="ag-chip active" id="ab-on">Com Anticorpo (Protegida!)</button>
            </div>
            <div id="ab-sim-svg"></div>
          </div>
          <div class="lab-svg-box">
            <div class="lab-subhead">Os 4 Mecanismos Efetores dos Anticorpos</div>
            <div class="lab-chip-grid" id="mech-tabs" style="margin-bottom:10px;">
              ${MECHS.map((m, i) => `<button class="ag-chip ${i === 0 ? 'active' : ''}" data-mc="${i}">${m.n}</button>`).join('')}
            </div>
            <div class="lab-callout" id="mech-info"></div>
          </div>
        `;

        function drawAb() {
          host.querySelector('#ab-off').classList.toggle('active', !hasAb);
          host.querySelector('#ab-on').classList.toggle('active', hasAb);
          host.querySelector('#ab-sim-svg').innerHTML = `
            <svg viewBox="0 0 640 140" width="100%" aria-label="Sem vs Com Anticorpo">
              <rect x="20" y="15" width="600" height="110" rx="14" fill="${hasAb ? '#ecfdf5' : '#fef2f2'}" stroke="${hasAb ? '#10b981' : '#ef4444'}" stroke-width="2"/>
              <circle cx="140" cy="70" r="30" fill="#e11d48"/>
              ${hasAb ? `
                <path d="M98 48 L112 58 M98 48 L92 60 M98 48 L108 40" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
                <path d="M182 48 L168 58 M182 48 L188 60 M182 48 L172 40" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
                <path d="M140 24 L140 38 M140 24 L130 16 M140 24 L150 16" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
                <text x="405" y="58" text-anchor="middle" font-size="15" font-weight="800" fill="#065f46">BLOQUEADO PELOS ANTICORPOS!</text>
                <text x="405" y="84" text-anchor="middle" font-size="12.5" fill="#047857">Espículas neutralizadas + pronto para fagocitose/complemento</text>
              ` : `
                <line x1="178" y1="70" x2="265" y2="70" stroke="#dc2626" stroke-width="4" stroke-dasharray="6,4"/>
                <rect x="275" y="34" width="110" height="72" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
                <text x="330" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">Célula Invadida!</text>
                <text x="505" y="64" text-anchor="middle" font-size="13.5" font-weight="800" fill="#991b1b">Sem trava alguma</text>
                <text x="505" y="86" text-anchor="middle" font-size="11.5" fill="#7f1d1d">Vírus entra fácil nos receptores</text>
              `}
            </svg>
          `;
          host.querySelectorAll('#mech-tabs .ag-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.mc) === mech));
          host.querySelector('#mech-info').innerHTML = `<strong>${MECHS[mech].n}</strong><p style="margin:6px 0 0;">${MECHS[mech].desc}</p>`;
        }

        host.querySelector('#ab-off').addEventListener('click', () => { hasAb = false; drawAb(); });
        host.querySelector('#ab-on').addEventListener('click', () => { hasAb = true; drawAb(); });
        host.querySelectorAll('#mech-tabs .ag-chip').forEach(b => b.addEventListener('click', () => { mech = Number(b.dataset.mc); drawAb(); }));
        drawAb();
      }
    },
    {
      id: 'h_dinamica',
      subject: 'antic',
      titulo: 'Dinâmica Temporal (PCR vs IgM vs IgG) & Ehrlichiose Canina',
      src: [{ pdf: 'antic', page: 17 }, { pdf: 'antic', page: 19 }],
      render: (host) => {
        let dia = 10;
        let reinf = true;
        let ehrPhase = 'aguda';
        const EHR = {
          aguda: {
            nome: '1. Fase Aguda (1–3 semanas)', cor: '#dc2626',
            desc: 'Febre, apatia, anorexia e linfadenomegalia. A bactéria (Ehrlichia canis) circula nos monócitos; plaquetas caem rápido (trombocitopenia) enquanto IgG ainda está começando a subir.'
          },
          subclinica: {
            nome: '2. Fase Subclínica (Meses a Anos)', cor: '#d97706',
            desc: 'O cão parece "saudável", mas o patógeno persiste escondido (baço/medula). Plaquetas podem ficar normais ou levemente baixas, porém o título de IgG fica ALTÍSSIMO!'
          },
          cronica: {
            nome: '3. Fase Crônica (Grave)', cor: '#7c3aed',
            desc: 'A medula óssea entra em falência (pancitopenia: caem plaquetas, leucócitos e hemácias), hemorragias, uveíte, insuficiência renal e IgG elevado.'
          }
        };

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Quando Pedir PCR ou Sorologia?</span>
            <h3>Arraste os dias da infecção para entender a janela do PCR vs IgM vs IgG</h3>
            <p>No começo (dias 1–7) o vírus já está lá (<strong>PCR positivo</strong>), mas o anticorpo ainda não apareceu (<strong>janela sorológica</strong>)!</p>
          </div>
          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;margin-bottom:10px;">
              <label style="font-weight:700;font-size:.92rem;">Dia pós-infecção: <strong id="dia-val" style="color:#1d4ed8;">Dia 10</strong>
                <input type="range" id="dia-slider" min="0" max="42" value="10" style="width:100%;max-width:220px;display:block;margin-top:6px;">
              </label>
              <button class="ag-chip active" id="btn-reinf">Simular Reinfecção no Dia 28 (Memória IgG)</button>
            </div>
            <div id="dyn-svg"></div>
            <div class="lab-callout" id="dyn-readout" style="margin-top:10px;"></div>
          </div>

          <div class="lab-svg-box">
            <div class="lab-subhead">Exemplo Clássico Vet: As 3 Fases da Ehrlichiose Canina (Plaquetas × IgG)</div>
            <div class="lab-chip-grid" id="ehr-tabs" style="margin-bottom:10px;">
              <button class="ag-chip active" data-eh="aguda">1. Fase Aguda</button>
              <button class="ag-chip" data-eh="subclinica">2. Fase Subclínica</button>
              <button class="ag-chip" data-eh="cronica">3. Fase Crônica</button>
            </div>
            <div id="ehr-stage"></div>
          </div>
        `;

        function pcrLevel(d) {
          const p1 = Math.exp(-Math.pow(d - 6, 2) / 22) * 90;
          const p2 = reinf ? Math.exp(-Math.pow(d - 31, 2) / 8) * 35 : 0;
          return Math.min(95, p1 + p2);
        }
        function igmLevel(d) {
          if (d < 4) return 0;
          const m1 = Math.exp(-Math.pow(d - 11, 2) / 36) * 70;
          const m2 = reinf && d >= 28 ? Math.exp(-Math.pow(d - 34, 2) / 25) * 30 : 0;
          return Math.min(80, m1 + m2);
        }
        function iggLevel(d) {
          if (d < 8) return 0;
          const base = d < 28 ? 55 / (1 + Math.exp(-(d - 14) / 2)) : 55;
          const boost = reinf && d >= 28 ? 42 / (1 + Math.exp(-(d - 31) / 1.2)) : 0;
          return Math.min(98, base + boost);
        }

        function drawDyn() {
          host.querySelector('#dia-val').textContent = `Dia ${dia}`;
          host.querySelector('#btn-reinf').classList.toggle('active', reinf);
          const xFor = (d) => 45 + (d / 42) * 565;
          const yFor = (v) => 145 - (v / 100) * 115;

          const pts = (fn) => Array.from({ length: 43 }, (_, d) => `${xFor(d).toFixed(1)},${yFor(fn(d)).toFixed(1)}`).join(' ');
          const cx = xFor(dia);
          const vPcr = Math.round(pcrLevel(dia));
          const vIgm = Math.round(igmLevel(dia));
          const vIgg = Math.round(iggLevel(dia));

          host.querySelector('#dyn-svg').innerHTML = `
            <svg viewBox="0 0 640 175" width="100%" aria-label="Gráfico PCR IgM IgG">
              ${reinf ? `<rect x="${xFor(28)}" y="20" width="8" height="125" fill="#fef08a"/><text x="${xFor(28) + 4}" y="15" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">Reinfecção</text>` : ''}
              <line x1="45" y1="145" x2="615" y2="145" stroke="#94a3b8" stroke-width="2"/>
              <polyline points="${pts(pcrLevel)}" fill="none" stroke="#dc2626" stroke-width="3.5"/>
              <polyline points="${pts(igmLevel)}" fill="none" stroke="#0d9488" stroke-width="3.5"/>
              <polyline points="${pts(iggLevel)}" fill="none" stroke="#2563eb" stroke-width="3.5"/>
              <line x1="${cx}" y1="20" x2="${cx}" y2="145" stroke="#0f172a" stroke-width="2" stroke-dasharray="4,4"/>
              <circle cx="${cx}" cy="${yFor(vPcr)}" r="5.5" fill="#dc2626"/>
              <circle cx="${cx}" cy="${yFor(vIgm)}" r="5.5" fill="#0d9488"/>
              <circle cx="${cx}" cy="${yFor(vIgg)}" r="5.5" fill="#2563eb"/>
              <text x="65" y="164" font-size="11" font-weight="700" fill="#dc2626">● PCR / Carga Viral</text>
              <text x="235" y="164" font-size="11" font-weight="700" fill="#0d9488">● IgM (Aguda)</text>
              <text x="380" y="164" font-size="11" font-weight="700" fill="#2563eb">● IgG (Crônica / Memória)</text>
            </svg>
          `;

          let msg = '';
          if (dia <= 6) msg = '<strong>Fase muito inicial (Janela Sorológica):</strong> O exame que dá positivo agora é o <strong>PCR</strong> (acha o patógeno direto). Sorologia IgM/IgG ainda pode dar falso-negativo!';
          else if (dia <= 16) msg = '<strong>Fase aguda de transição:</strong> <strong>IgM</strong> no pico avisando infecção recente; <strong>IgG</strong> começando a subir.';
          else if (dia < 28) msg = '<strong>Fase tardia / recuperação:</strong> Carga viral caiu, IgM sumindo e <strong>IgG</strong> alto garantindo proteção.';
          else msg = reinf ? '<strong>Reinfecção (Resposta Secundária):</strong> O IgG de memória explode em poucos dias e barra o patógeno antes dele fazer estrago!' : '<strong>Fase tardia / memória:</strong> IgG estável em circulação.';
          host.querySelector('#dyn-readout').innerHTML = `${msg} <span class="ag-muted">(Dia ${dia}: PCR ${vPcr}% · IgM ${vIgm}% · IgG ${vIgg}%)</span>`;
        }

        function drawEhr() {
          host.querySelectorAll('#ehr-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.eh === ehrPhase));
          const e = EHR[ehrPhase];
          const xMark = ehrPhase === 'aguda' ? 115 : ehrPhase === 'subclinica' ? 320 : 525;
          host.querySelector('#ehr-stage').innerHTML = `
            <svg viewBox="0 0 640 140" width="100%" aria-label="Fases da Ehrlichiose Canina">
              <rect x="25" y="15" width="180" height="105" rx="10" fill="${ehrPhase === 'aguda' ? '#fee2e2' : '#f8fafc'}" stroke="#cbd5e1"/>
              <rect x="230" y="15" width="180" height="105" rx="10" fill="${ehrPhase === 'subclinica' ? '#fef3c7' : '#f8fafc'}" stroke="#cbd5e1"/>
              <rect x="435" y="15" width="180" height="105" rx="10" fill="${ehrPhase === 'cronica' ? '#ede9fe' : '#f8fafc'}" stroke="#cbd5e1"/>
              <!-- Curva de Plaquetas (vermelha) -->
              <path d="M40 38 Q115 108 190 75 Q320 55 415 70 Q525 110 600 112" fill="none" stroke="#dc2626" stroke-width="3.5"/>
              <!-- Curva de IgG (azul) -->
              <path d="M40 112 Q145 92 225 45 Q340 28 450 32 Q540 34 600 36" fill="none" stroke="#2563eb" stroke-width="3.5"/>
              <circle cx="${xMark}" cy="65" r="7" fill="${e.cor}"/>
              <text x="115" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Aguda</text>
              <text x="320" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Subclínica</text>
              <text x="525" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Crônica</text>
              <text x="120" y="30" font-size="11" font-weight="700" fill="#dc2626">— Plaquetas</text>
              <text x="515" y="28" font-size="11" font-weight="700" fill="#2563eb">— IgG</text>
            </svg>
            <div class="lab-callout" style="border-left:4px solid ${e.cor};margin-top:8px;">
              <strong style="color:${e.cor};">${e.nome}</strong>
              <p style="margin:6px 0 0;">${e.desc}</p>
            </div>
          `;
        }

        host.querySelector('#dia-slider').addEventListener('input', (ev) => { dia = Number(ev.target.value); drawDyn(); });
        host.querySelector('#btn-reinf').addEventListener('click', () => { reinf = !reinf; drawDyn(); });
        host.querySelectorAll('#ehr-tabs .ag-chip').forEach(b => b.addEventListener('click', () => { ehrPhase = b.dataset.eh; drawEhr(); }));
        drawDyn();
        drawEhr();
      }
    },

    // ==================== 5. VACINAÇÃO WSAVA 2024 (4) ====================
    {
      id: 'v_tipos_3d',
      subject: 'vac',
      titulo: 'Tipos de Vacinas em 3D: VVM, Subunidade & Vetor (Canarypox)',
      src: [{ pdf: 'wsava', page: 7 }, { pdf: 'wsava', page: 30 }],
      render: (host) => {
        const V_TYPES = [
          {
            key: 'vacina_vvm', nome: 'VVM (Vírus Vivo Modificado)',
            pro: 'Replica nas células do animal sem causar doença → gera imunidade celular + humoral fortíssima (sem precisar de adjuvante!).',
            cuidado: 'NUNCA usar em gestantes ou pacientes muito imunossuprimidos; mais sensível ao calor/congelamento.'
          },
          {
            key: 'vacina_subunidade', nome: 'Subunidade (Antígeno Purificado)',
            pro: 'Contém só a "peça-chave" (ex.: proteína de superfície) do patógeno — impossível causar a doença!',
            cuidado: 'Não se replica: precisa de ADJUVANTE e doses de reforço para manter a resposta.'
          },
          {
            key: 'vacina_vetor', nome: 'Vetor Recombinante (Canarypox)',
            pro: 'Usa um vírus inofensivo de canário (Canarypox) carregando só 1 gene do patógeno (ex.: raiva ou FeLV felina). Entra na célula, gera ótima imunidade SEM precisar de adjuvante!',
            cuidado: 'Super estrela na medicina felina para reduzir o risco de sarcoma de sítio de aplicação (SSIF).'
          }
        ];
        let cur = V_TYPES[0];

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Plataformas Vacinais 3D</span>
            <h3>Do vírus enfraquecido ao "cavalo de Troia" Canarypox</h3>
            <p>Explore os 3 modelos 3D e compare também com vacinas <strong>Inativadas</strong> e de <strong>Ácidos Nucleicos (DNA/RNA)</strong>!</p>
          </div>
          <div class="lab-chip-grid" id="vt-tabs" style="margin-bottom:12px;">
            ${V_TYPES.map(v => `<button class="ag-chip ${v.key === cur.key ? 'active' : ''}" data-vt="${v.key}">${v.nome}</button>`).join('')}
          </div>
          <div class="lab-split" style="margin-bottom:14px;">
            <div id="vt-stage-host"></div>
            <div id="vt-info"></div>
          </div>
          <div class="lab-cards-3 lab-cards-2">
            <div class="lab-mini-card" style="border-top:4px solid #64748b;">
              <strong>Vacinas Inativadas ("Mortas")</strong>
              <p>Patógeno inteiro morto por química/calor. Não replica (muito segura em gestantes), mas exige <strong>adjuvante</strong> (atenção em gatos p/ SSIF!) e múltiplas doses.</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #7c3aed;">
              <strong>Ácidos Nucleicos (DNA / mRNA)</strong>
              <p>Entregam a "receita genética" para a própria célula do animal fabricar o antígeno — ativando tanto anticorpos quanto LT CD8+.</p>
            </div>
          </div>
        `;

        function loadVt(k) {
          cur = V_TYPES.find(x => x.key === k);
          host.querySelectorAll('#vt-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.vt === k));
          mount3DStage(host.querySelector('#vt-stage-host'), k, { distance: 5.2 }, `Plataforma 3D: ${cur.nome}`);
          host.querySelector('#vt-info').innerHTML = `
            <div class="lab-callout" style="border-left:4px solid #b45309;">
              <strong>${cur.nome}</strong>
              <p style="margin:8px 0 6px;color:#065f46;"><strong>Vantagem:</strong> ${cur.pro}</p>
              <p style="margin:0;color:#92400e;"><strong>Atenção / Limite:</strong> ${cur.cuidado}</p>
            </div>
          `;
        }
        host.querySelectorAll('#vt-tabs .ag-chip').forEach(b => b.addEventListener('click', () => loadVt(b.dataset.vt)));
        loadVt(cur.key);
      }
    },
    {
      id: 'v_mda',
      subject: 'vac',
      titulo: 'Simulador da Janela de Suscetibilidade (MDA) — WSAVA 2024',
      src: [{ pdf: 'wsava', page: 8 }, { pdf: 'wsava', page: 9 }, { pdf: 'wsava', page: 12 }],
      render: (host) => {
        let weeks = 10;

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Tema #1 WSAVA 2024</span>
            <h3>Por que filhotes tomam várias doses — e o perigo da Janela de Suscetibilidade</h3>
            <p>O filhote absorve <strong>~95% dos anticorpos maternos (MDA) pelo colostro nas primeiras 4–24h</strong> de vida (meia-vida de <strong>9–10 dias</strong>). Enquanto o MDA está alto, ele bloqueia a vacina! Arraste a idade abaixo:</p>
          </div>
          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:10px;">
              <label style="font-weight:700;font-size:.95rem;">Idade do filhote: <strong id="wk-val" style="color:#b45309;">10 semanas</strong>
                <input type="range" id="wk-slider" min="4" max="26" value="10" style="width:100%;max-width:230px;display:block;margin-top:6px;">
              </label>
              <div class="lab-chip-grid">
                <button class="ag-chip" data-wk="8">8 sem</button>
                <button class="ag-chip" data-wk="12">12 sem</button>
                <button class="ag-chip" data-wk="16">≥16 sem (Último reforço)</button>
                <button class="ag-chip" data-wk="20">≥20 sem (Sorologia)</button>
                <button class="ag-chip" data-wk="26">≥26 sem (Revacinação!)</button>
              </div>
            </div>
            <div id="mda-svg"></div>
            <div class="lab-callout" id="mda-status" style="margin-top:10px;"></div>
          </div>
          <div class="lab-cards-3">
            <div class="lab-mini-card" style="border-top:4px solid #2563eb;">
              <strong>Último Reforço ≥ 16 semanas</strong>
              <p>O MDA pode interferir até 14–16 semanas em alguns filhotes. Por isso a série inicial SÓ termina com <strong>≥ 16 semanas</strong> (doses a cada 2–4 sem).</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #0d9488;">
              <strong>Revacinação ≥ 26 semanas (6 meses)</strong>
              <p>Novidade WSAVA 2024: em vez de esperar 1 ano, recomenda-se revacinar aos <strong>6 meses (≥ 26 sem)</strong> para resgatar quem tinha MDA tardio.</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #be185d;">
              <strong>Sorologia ≥ 20 sem &amp; Não Respondedor</strong>
              <p>Testar IgG com <strong>≥ 20 semanas</strong> (4+ sem após último reforço). Se negativo: revacinar com outra marca/cepa e retestar; se persistir negativo = possível <strong>não respondedor genético</strong> (proteger via manejo/rebanho).</p>
            </div>
          </div>
        `;

        function mdaPct(w) {
          // Decaimento exponencial realista com meia-vida ~9-10 dias (~1.35 semanas)
          return 100 * Math.pow(0.5, (w - 1) / 1.85);
        }

        function drawMda() {
          host.querySelector('#wk-val').textContent = `${weeks} semanas`;
          host.querySelectorAll('[data-wk]').forEach(b => b.classList.toggle('active', Number(b.dataset.wk) === weeks));

          const xFor = (w) => 45 + ((w - 4) / 22) * 565;
          const yFor = (v) => 150 - (v / 100) * 120;
          const pts = Array.from({ length: 23 }, (_, i) => {
            const w = i + 4;
            return `${xFor(w).toFixed(1)},${yFor(mdaPct(w)).toFixed(1)}`;
          }).join(' ');

          const curMda = mdaPct(weeks);
          const cx = xFor(weeks);
          const cy = yFor(curMda);

          // Zona da janela de suscetibilidade: entre semana 8 e 14 onde MDA < 18% e > 2% (bloqueia vacina, mas não protege totalmente)
          const jx1 = xFor(8);
          const jx2 = xFor(14);

          host.querySelector('#mda-svg').innerHTML = `
            <svg viewBox="0 0 640 185" width="100%" aria-label="Janela de Suscetibilidade MDA">
              <!-- Zona rosa: Janela de Suscetibilidade -->
              <rect x="${jx1}" y="25" width="${jx2 - jx1}" height="125" fill="#fbcfe8" opacity="0.55"/>
              <text x="${(jx1 + jx2) / 2}" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#9d174d">JANELA DE SUSCETIBILIDADE</text>
              <line x1="45" y1="150" x2="615" y2="150" stroke="#94a3b8" stroke-width="2"/>
              <!-- Limiar de interferência vacinal -->
              <line x1="45" y1="${yFor(8)}" x2="615" y2="${yFor(8)}" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="5,4"/>
              <text x="530" y="${yFor(8) - 5}" font-size="10" font-weight="700" fill="#0f766e">Vacina pega abaixo daqui</text>
              <polyline points="${pts}" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
              <!-- Marcos 16, 20 e 26 sem -->
              <line x1="${xFor(16)}" y1="25" x2="${xFor(16)}" y2="150" stroke="#b45309" stroke-dasharray="3,3"/>
              <text x="${xFor(16)}" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">16s</text>
              <line x1="${xFor(20)}" y1="25" x2="${xFor(20)}" y2="150" stroke="#7c3aed" stroke-dasharray="3,3"/>
              <text x="${xFor(20)}" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">20s</text>
              <line x1="${xFor(26)}" y1="25" x2="${xFor(26)}" y2="150" stroke="#059669" stroke-dasharray="3,3"/>
              <text x="${xFor(26) - 6}" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">26s</text>
              <line x1="${cx}" y1="25" x2="${cx}" y2="150" stroke="#0f172a" stroke-width="2"/>
              <circle cx="${cx}" cy="${cy}" r="6.5" fill="#e11d48" stroke="#fff" stroke-width="2"/>
            </svg>
          `;

          let status = '';
          if (weeks < 8) status = `<strong>${weeks} semanas (MDA alto):</strong> Anticorpos da mãe ainda protegem, mas podem neutralizar a vacina se aplicados cedo demais.`;
          else if (weeks <= 14) status = `<strong style="color:#be185d;">${weeks} semanas (ZONA ROSA — Janela de Suscetibilidade!):</strong> O MDA já caiu demais para evitar a doença em exposição forte, mas ainda pode bloquear a vacina. Por isso vacinamos a cada 2–4 semanas e evitamos passear no chão!`;
          else if (weeks < 20) status = `<strong style="color:#b45309;">${weeks} semanas (Último reforço ≥ 16 sem):</strong> Na maioria absoluta dos filhotes o MDA zerou; essa dose consolida a imunidade inicial!`;
          else if (weeks < 26) status = `<strong style="color:#7c3aed;">${weeks} semanas (Janela ideal para Sorologia ≥ 20 sem):</strong> Já dá para dosar IgG sem confundir com anticorpos maternos.`;
          else status = `<strong style="color:#059669;">26 semanas (6 meses — Revacinação WSAVA 2024):</strong> Dose recomendada aos 6 meses (e não esperar 1 ano) para garantir cobertura total!`;
          host.querySelector('#mda-status').innerHTML = status;
        }

        host.querySelector('#wk-slider').addEventListener('input', (ev) => { weeks = Number(ev.target.value); drawMda(); });
        host.querySelectorAll('[data-wk]').forEach(b => b.addEventListener('click', () => { weeks = Number(b.dataset.wk); host.querySelector('#wk-slider').value = weeks; drawMda(); }));
        drawMda();
      }
    },
    {
      id: 'v_classificacao',
      subject: 'vac',
      titulo: 'Classificador WSAVA 2024: Cães, Gatos & Abrigos',
      src: [{ pdf: 'wsava', page: 11 }, { pdf: 'wsava', page: 17 }, { pdf: 'wsava', page: 21 }, { pdf: 'wsava', page: 23 }],
      render: (host) => {
        let sp = 'caes';
        const DATA = {
          caes: {
            ess: [
              'Cinomose (CDV) · Parvovirose (CPV-2) · Adenovírus Canino tipo 2 (CAV-2)',
              'Raiva (essencial em áreas endêmicas / exigência legal)',
              'NOVIDADE WSAVA 2024: Leptospira passou a ser ESSENCIAL em áreas endêmicas/de risco!'
            ],
            naoEss: ['Bordetella bronchiseptica (tosse dos canis)', 'Parainfluenza canina', 'Leishmaniose visceral (conforme risco epidemiológico)'],
            naoRec: ['Coronavírus entérico canino (CCoV)', 'Giardia spp. (não recomendada rotineiramente pela WSAVA)'],
            alerta: 'Por que CAV-2 substituiu CAV-1 na vacina? A vacina com CAV-1 (hepatite infecciosa) causava reação de hipersensibilidade tipo III ("olho azul" / edema de córnea e uveíte) e nefrite! O CAV-2 protege contra ambos sem dar olho azul.'
          },
          gatos: {
            ess: [
              'Panleucopenia Felina (FPV) · Herpesvírus Felino (FHV-1) · Calicivírus Felino (FCV)',
              'Raiva (áreas endêmicas / legislação)',
              'WSAVA 2024: FeLV é ESSENCIAL para todos gatos < 1 ano e adultos com acesso à rua / contato — SEMPRE fazer teste FIV/FeLV antes!'
            ],
            naoEss: ['Chlamydia felis (gatis com histórico)', 'Bordetella bronchiseptica (ambientes de alta densidade)'],
            naoRec: ['Microsporum canis (dermatofitose)', 'PIF / Coronavírus felino (não recomendada de rotina)'],
            alerta: 'Regra de ouro pré-vacinal de FeLV: faça sempre o teste rápido FIV/FeLV antes de vacinar — gato já positivo para FeLV não se beneficia da vacina!'
          },
          abrigos: {
            ess: [
              'Admissão IMEDIATA na entrada do abrigo com vacina VVM (viva modificada)!',
              'Em abrigos de risco: iniciar já com 1 mês (4 semanas) e repetir a cada 2 semanas até completar 5 meses (20 semanas)!',
              'Incluir vacina respiratória (ex.: Bordetella) na admissão conforme protocolo do abrigo.'
            ],
            naoEss: ['Leptospira e Raiva conforme risco local e saída/adoção.'],
            naoRec: ['Vacinas que exigem semanas para fazer efeito em surtos sem proteção imediata (preferir VVM no abrigo).'],
            alerta: 'ERRO FATAL DE PROVA E CLÍNICA: A vacina de Bordetella INTRANASAL é viva/bacteriana formulada só para mucosa — NUNCA injetar por via subcutânea (SC)! Se injetar SC causa abscesso grave, necrose e insuficiência hepática aguda fatal!'
          }
        };

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Diretrizes WSAVA 2024</span>
            <h3>O que é Essencial, o que é Opcional e o que NÃO é Recomendado</h3>
            <p>Alterne as abas entre <strong>Cães</strong>, <strong>Gatos</strong> e <strong>Abrigos</strong> para ver as atualizações quentes de prova!</p>
          </div>
          <div class="lab-chip-grid" id="cls-tabs" style="margin-bottom:14px;">
            <button class="ag-chip active" data-sp="caes">🐕 Cães</button>
            <button class="ag-chip" data-sp="gatos">🐈 Gatos</button>
            <button class="ag-chip" data-sp="abrigos">🏠 Abrigos (Protocolo Intensivo)</button>
          </div>
          <div id="cls-stage"></div>
        `;

        function drawCls() {
          host.querySelectorAll('#cls-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.sp === sp));
          const d = DATA[sp];
          host.querySelector('#cls-stage').innerHTML = `
            <div class="lab-cards-3" style="margin-bottom:12px;">
              <div class="lab-mini-card" style="border-top:4px solid #16a34a;background:#f0fdf4;">
                <strong style="color:#166534;">Essenciais (Core)</strong>
                <ul style="margin:8px 0 0;padding-left:18px;font-size:.86rem;">
                  ${d.ess.map(x => `<li style="margin-bottom:5px;">${x}</li>`).join('')}
                </ul>
              </div>
              <div class="lab-mini-card" style="border-top:4px solid #0284c7;">
                <strong style="color:#0369a1;">Não Essenciais (Risco)</strong>
                <ul style="margin:8px 0 0;padding-left:18px;font-size:.86rem;">
                  ${d.naoEss.map(x => `<li style="margin-bottom:5px;">${x}</li>`).join('')}
                </ul>
              </div>
              <div class="lab-mini-card" style="border-top:4px solid #dc2626;background:#fef2f2;">
                <strong style="color:#991b1b;">Não Recomendadas</strong>
                <ul style="margin:8px 0 0;padding-left:18px;font-size:.86rem;">
                  ${d.naoRec.map(x => `<li style="margin-bottom:5px;">${x}</li>`).join('')}
                </ul>
              </div>
            </div>
            <div class="lab-callout" style="background:#fff7ed;border-color:#fdba74;border-left:4px solid #ea580c;">
              <strong>Destaque Crítico:</strong> ${d.alerta}
            </div>
          `;
        }

        host.querySelectorAll('#cls-tabs .ag-chip').forEach(b => b.addEventListener('click', () => { sp = b.dataset.sp; drawCls(); }));
        drawCls();
      }
    },
    {
      id: 'v_ssif_eapv',
      subject: 'vac',
      titulo: 'Calculadora Regra 3-2-1 (SSIF), Locais em Gatos & Conservação',
      src: [{ pdf: 'wsava', page: 24 }, { pdf: 'wsava', page: 25 }, { pdf: 'wsava', page: 27 }, { pdf: 'wsava', page: 32 }],
      render: (host) => {
        const flags = { m3: false, c2: false, g1: false };
        let site = 'distal';

        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Segurança Clínica Felina &amp; Cadeia de Frio</span>
            <h3>Calculadora da Regra 3-2-1 (SSIF) — Quando fazer biópsia no nódulo pós-vacina?</h3>
            <p>Um caroçinho pequeno logo após vacinar pode ser reação inflamatória normal. Mas ative os critérios abaixo para testar a <strong>Regra 3-2-1 do Sarcoma de Sítio de Injeção Felino (SSIF)</strong>!</p>
          </div>

          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div class="lab-subhead">Calculadora Clínica 3-2-1 (Clique nos critérios presentes no paciente)</div>
            <div class="lab-chip-grid" id="r321-btns" style="margin-bottom:12px;">
              <button class="ag-chip" data-r="m3">3: Nódulo persiste &gt; 3 meses pós-vacina</button>
              <button class="ag-chip" data-r="c2">2: Diâmetro maior que 2 cm</button>
              <button class="ag-chip" data-r="g1">1: Crescendo 1 mês após a aplicação</button>
            </div>
            <div id="r321-result"></div>
          </div>

          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div class="lab-subhead">Onde Aplicar Vacinas em Gatos? (Clique para comparar)</div>
            <div class="lab-chip-grid" id="site-tabs" style="margin-bottom:10px;">
              <button class="ag-chip active" data-st="distal">✅ Membros Distais ou Cauda (Recomendado)</button>
              <button class="ag-chip" data-st="inter">❌ Região Interescapular (PROIBIDO!)</button>
            </div>
            <div id="site-stage"></div>
          </div>

          <div class="lab-cards-3">
            <div class="lab-mini-card" style="border-top:4px solid #0284c7;">
              <strong>Temperatura: 2 a 8 °C</strong>
              <p>Armazenar sempre na faixa de <strong>2–8 °C</strong> (prateleira central da geladeira, nunca na porta).</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #dc2626;">
              <strong>NUNCA Congelar</strong>
              <p>Congelar destrói o adjuvante e inativa vacinas — além de aumentar risco de reação local.</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #d97706;">
              <strong>NUNCA Meia Dose</strong>
              <p>Pinscher e São Bernardo recebem a <strong>mesma dose inteira</strong>! O volume estimula um único sistema imune, não depende de peso corporal.</p>
            </div>
          </div>
        `;

        function draw321() {
          host.querySelectorAll('#r321-btns .ag-chip').forEach(b => b.classList.toggle('active', !!flags[b.dataset.r]));
          const count = (flags.m3 ? 1 : 0) + (flags.c2 ? 1 : 0) + (flags.g1 ? 1 : 0);
          host.querySelector('#r321-result').innerHTML = count > 0 ? `
            <div class="lab-callout" style="background:#fef2f2;border-color:#fca5a5;border-left:5px solid #dc2626;">
              <strong style="color:#991b1b;font-size:1.05rem;">🚨 ALERTA (${count}/3 critério${count > 1 ? 's' : ''} ativo${count > 1 ? 's' : ''}): INDICADA BIÓPSIA INCISIONAL IMEDIATA!</strong>
              <p style="margin:6px 0 0;">Qualquer UM dos 3 critérios da Regra 3-2-1 já obriga realizar <strong>biópsia incisional</strong> (não remover "às cegas" sem margem cirúrgica oncológica, pois o SSIF é localmente muito invasivo!).</p>
            </div>
          ` : `
            <div class="lab-callout" style="background:#f0fdf4;border-color:#86efac;border-left:5px solid #16a34a;">
              <strong style="color:#166534;">✅ Nenhum critério 3-2-1 marcado no momento</strong>
              <p style="margin:6px 0 0;">Se for um nódulo recente (&lt; 3 meses), &le; 2 cm e sem crescimento, acompanhar clinicamente. Basta 1 critério acender para indicar biópsia incisional!</p>
            </div>
          `;
        }

        function drawSite() {
          host.querySelectorAll('#site-tabs .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.st === site));
          const ok = site === 'distal';
          host.querySelector('#site-stage').innerHTML = `
            <svg viewBox="0 0 640 135" width="100%" aria-label="Locais anatômicos de vacinação em gatos">
              <rect x="20" y="14" width="600" height="106" rx="14" fill="${ok ? '#ecfdf5' : '#fef2f2'}" stroke="${ok ? '#10b981' : '#ef4444'}" stroke-width="2"/>
              <text x="320" y="48" text-anchor="middle" font-size="15" font-weight="800" fill="${ok ? '#065f46' : '#991b1b'}">
                ${ok ? '✅ MEMBROS DISTAIS (abaixo do cotovelo/joelho) ou CAUDA' : '❌ REGIÃO INTERESCAPULAR ("cachaço" entre as escápulas)'}
              </text>
              <text x="320" y="76" text-anchor="middle" font-size="12.5" fill="#334155">
                ${ok ? 'Se surgir um SSIF maligno, a amputação do membro distal ou cauda com margem ampla pode CURAR o gato!' : 'NUNCA vacinar aqui! Se surgir um sarcoma entre as escápulas/coluna, é quase impossível operar com margem curativa.'}
              </text>
              <text x="320" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="${ok ? '#047857' : '#b91c1c'}">
                ${ok ? 'Dica WSAVA: anote sempre no prontuário QUAL vacina foi aplicada em QUAL membro!' : 'Proibido pela WSAVA 2024 em felinos!'}
              </text>
            </svg>
          `;
        }

        host.querySelectorAll('#r321-btns .ag-chip').forEach(b => b.addEventListener('click', () => {
          flags[b.dataset.r] = !flags[b.dataset.r];
          draw321();
        }));
        host.querySelectorAll('#site-tabs .ag-chip').forEach(b => b.addEventListener('click', () => { site = b.dataset.st; drawSite(); }));
        draw321();
        drawSite();
      }
    }
  ];

  let currentSubject = 'comp';
  let currentLessonId = 'c_pasteur';
  let rootContainer = null;
  let appState = null;
  let appSave = null;

  function ensureChecks() {
    if (!appState) appState = { checks: {} };
    if (!appState.checks) appState.checks = {};
  }

  function countDone(subjId) {
    ensureChecks();
    const list = LESSONS.filter(l => l.subject === subjId);
    const done = list.filter(l => appState.checks[l.id]).length;
    return { done, total: list.length };
  }

  function renderStudio() {
    if (!rootContainer) return;
    ensureChecks();
    clearActiveTimer();
    if (global.Imuno3D && typeof global.Imuno3D.dispose === 'function') {
      global.Imuno3D.dispose();
    }

    const subjLessons = LESSONS.filter(l => l.subject === currentSubject);
    if (!subjLessons.some(l => l.id === currentLessonId)) {
      currentLessonId = subjLessons[0].id;
    }
    const lessonIdx = subjLessons.findIndex(l => l.id === currentLessonId);
    const curLesson = subjLessons[lessonIdx];
    const isDone = !!appState.checks[curLesson.id];

    const totalDone = LESSONS.filter(l => appState.checks[l.id]).length;
    const totalPct = Math.round((totalDone / LESSONS.length) * 100);

    rootContainer.innerHTML = `
      <div class="card ag-card">
        <div class="ag-head">
          <div>
            <h2 style="margin:0;">Estúdio Visual 3D de Imunologia &amp; Vacinação — Clique para explorar</h2>
            <p class="ag-muted" style="margin:4px 0 0;">Zero paredão de texto: clique nas 5 matérias para girar órgãos, anticorpos e vacinas em 3D e testar simuladores.</p>
          </div>
          <span class="ag-tag ag-geral" id="labs-total-badge">${totalDone} / ${LESSONS.length} lições entendidas (${totalPct}%)</span>
        </div>
        <div class="lab-subj-grid">
          ${SUBJECTS.map(s => {
            const c = countDone(s.id);
            return `
              <button type="button" class="lab-subj-card ${s.id === currentSubject ? 'active' : ''}" data-subj="${s.id}">
                <div class="lab-hero-img"><img src="${s.img}" alt="${s.nome}" loading="lazy"></div>
                <div class="lab-subj-body">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong>${s.nome}</strong>
                    <span class="ag-tag" data-subj-badge="${s.id}" style="background:${s.bg};color:${s.cor};">${c.done}/${c.total}</span>
                  </div>
                  <p>${s.subtitulo}</p>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card ag-card">
        <div class="lab-lesson-nav" id="lesson-pills">
          ${subjLessons.map((l, i) => `
            <button type="button" class="lab-lesson-pill ${l.id === currentLessonId ? 'active' : ''} ${appState.checks[l.id] ? 'done' : ''}" data-lid="${l.id}">
              <span>${appState.checks[l.id] ? '✓ ' : `${i + 1}. `}${l.titulo}</span>
            </button>
          `).join('')}
        </div>
        <div id="lesson-stage" style="margin-top:16px;"></div>
        <div id="lesson-sources"></div>
        <div class="lab-lesson-footer">
          <button type="button" class="button ${isDone ? 'secondary' : 'teal'}" id="btn-mark-done" aria-pressed="${isDone}">
            ${isDone ? '✓ Tópico marcado como entendido (clique para desmarcar)' : 'Entendi esse tópico ✓'}
          </button>
          <div class="button-row">
            ${lessonIdx > 0 ? '<button type="button" class="button secondary" id="btn-prev-lesson">← Anterior</button>' : ''}
            ${lessonIdx < subjLessons.length - 1 ? '<button type="button" class="button" id="btn-next-lesson">Próxima lição →</button>' : ''}
          </div>
        </div>
      </div>
    `;

    rootContainer.querySelectorAll('[data-subj]').forEach(b => {
      b.addEventListener('click', () => {
        currentSubject = b.dataset.subj;
        currentLessonId = LESSONS.find(l => l.subject === currentSubject).id;
        renderStudio();
      });
    });

    rootContainer.querySelectorAll('[data-lid]').forEach(b => {
      b.addEventListener('click', () => {
        currentLessonId = b.dataset.lid;
        renderStudio();
      });
    });

    curLesson.render(rootContainer.querySelector('#lesson-stage'));

    const sourcesEl = rootContainer.querySelector('#lesson-sources');
    if (sourcesEl && typeof global.renderSourceBadges === 'function' && curLesson.src) {
      sourcesEl.innerHTML = global.renderSourceBadges(curLesson.src);
    }

    const markBtn = rootContainer.querySelector('#btn-mark-done');
    if (markBtn) {
      markBtn.addEventListener('click', () => {
        const nextDone = !appState.checks[curLesson.id];
        appState.checks[curLesson.id] = nextDone;
        if (typeof appSave === 'function') appSave();

        markBtn.className = 'button ' + (nextDone ? 'secondary' : 'teal');
        markBtn.setAttribute('aria-pressed', String(nextDone));
        markBtn.textContent = nextDone
          ? '✓ Tópico marcado como entendido (clique para desmarcar)'
          : 'Entendi esse tópico ✓';

        const pill = rootContainer.querySelector(`.lab-lesson-pill[data-lid="${curLesson.id}"]`);
        if (pill) {
          pill.classList.toggle('done', nextDone);
          const pillSpan = pill.querySelector('span');
          if (pillSpan) {
            pillSpan.textContent = (nextDone ? '✓ ' : `${lessonIdx + 1}. `) + curLesson.titulo;
          }
        }

        const subjBadge = rootContainer.querySelector(`[data-subj-badge="${curLesson.subject}"]`);
        if (subjBadge) {
          const c = countDone(curLesson.subject);
          subjBadge.textContent = `${c.done}/${c.total}`;
        }

        const totalBadge = rootContainer.querySelector('#labs-total-badge');
        if (totalBadge) {
          const doneNow = LESSONS.filter(l => appState.checks[l.id]).length;
          const pctNow = Math.round((doneNow / LESSONS.length) * 100);
          totalBadge.textContent = `${doneNow} / ${LESSONS.length} lições entendidas (${pctNow}%)`;
        }
      });
    }

    const prevBtn = rootContainer.querySelector('#btn-prev-lesson');
    if (prevBtn) prevBtn.addEventListener('click', () => { currentLessonId = subjLessons[lessonIdx - 1].id; renderStudio(); });
    const nextBtn = rootContainer.querySelector('#btn-next-lesson');
    if (nextBtn) nextBtn.addEventListener('click', () => { currentLessonId = subjLessons[lessonIdx + 1].id; renderStudio(); });
  }

  function openLesson(lessonId) {
    const found = LESSONS.find(l => l.id === lessonId);
    if (!found) return false;
    currentSubject = found.subject;
    currentLessonId = found.id;
    renderStudio();
    return true;
  }

  function init(containerEl, state, saveFn, opts) {
    rootContainer = containerEl;
    appState = state || { checks: {} };
    appSave = saveFn || function () {};
    if (!opts || !opts.deferRender) {
      renderStudio();
    }
  }

  function setHeroImage(subjectId, path) {
    const s = SUBJECTS.find(x => x.id === subjectId);
    if (s) s.img = path;
  }

  global.ImunoLabs = { init, renderStudio, openLesson, setHeroImage, stopTimers: clearActiveTimer, LESSONS };
})(window);
