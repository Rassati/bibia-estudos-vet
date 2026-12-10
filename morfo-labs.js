(function (global) {
  'use strict';

  const SUBJECTS = [
    {
      id: 'histo',
      nome: 'Histologia Básica',
      cor: '#2540bd',
      bg: '#e8edff',
      icon: '🔬',
      subtitulo: '4 tecidos básicos, preparo em HE e classificação de epitélios em 3D (urotélio e respiratório)',
      lema: 'A forma das células e o número de camadas revelam a função de cada órgão.'
    },
    {
      id: 'cardio',
      nome: 'Cardiovascular',
      cor: '#be185d',
      bg: '#fce7f3',
      icon: '🫀',
      subtitulo: 'Coração 3D, sulcos paraconal/subsinuoso, valvas, arco aórtico e dominância coronariana',
      lema: 'Entenda cada face cardíaca e o padrão de ramificação do tronco braquiocefálico por espécie.'
    },
    {
      id: 'resp',
      nome: 'Respiratório',
      cor: '#0b6e61',
      bg: '#d5f5ef',
      icon: '🫁',
      subtitulo: 'Planos nasais, laringe, brônquio traqueal (Ru/Su), lobos pulmonares e aves (siringe + 9 sacos)',
      lema: 'Da narina aos alvéolos e sacos aéreos: o que muda entre cão, bovino, equino, suíno e ave.'
    },
    {
      id: 'digest',
      nome: 'Digestório',
      cor: '#b45309',
      bg: '#fef3c7',
      icon: '🐄',
      subtitulo: 'Esôfago, monogástricos vs poligástricos, ceco equino vs cólon espiral, fígado e aves',
      lema: 'Margo plicatus, 4 câmaras dos ruminantes, ausência de vesícula no equino e moela aviária.'
    },
    {
      id: 'uri',
      nome: 'Urinário',
      cor: '#3730a3',
      bg: '#e0e7ff',
      icon: '🫘',
      subtitulo: 'Rim unipiramidal vs multipiramidal em 3D, néfron, barreira glomerular, JGA, bexiga e uretra',
      lema: 'Por que o bovino tem rim lobado sem pelve e o suíno tem rins simétricos com pelve.'
    },
    {
      id: 'gen_fem',
      nome: 'Genital Feminino',
      cor: '#9d174d',
      bg: '#fce7f3',
      icon: '🧬',
      subtitulo: 'Inversão ovariana na égua (fossa), útero comparado, 70–120 carúnculas, lig. largo e mama',
      lema: 'Fossa ovariana, anéis cervicais e placentomas explicados em 3D e esquemas comparados.'
    },
    {
      id: 'gen_masc',
      nome: 'Genital Masculino',
      cor: '#1e40af',
      bg: '#dbeafe',
      icon: '🩺',
      subtitulo: 'Descida testicular, termorregulação, pênis fibroelástico vs musculocavernoso e glândulas',
      lema: 'Plexo pampiniforme, flexura sigmoide, saca-rolhas do varrão e glândulas por espécie.'
    },
    {
      id: 'sentidos',
      nome: 'Olhos, Orelha & Prática',
      cor: '#854d0e',
      bg: '#fef3c7',
      icon: '👁️',
      subtitulo: '3 túnicas oculares + tapetum, ossículos + bolsas guturais e bancada "Identifique a Peça"',
      lema: 'Consolide os órgãos dos sentidos em 3D e treine com peças práticas dos roteiros FAM.'
    }
  ];

  // -------------------- GERENCIADOR ÚNICO DE TIMERS --------------------
  let activeTimer = null;
  function clearActiveTimer() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  // -------------------- HELPERS DE UI E PALCO 3D --------------------
  function esc(value) {
    if (global.BibiaUI && typeof global.BibiaUI.escapeHtml === 'function') {
      return global.BibiaUI.escapeHtml(value);
    }
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderSources(src) {
    if (!src || typeof global.renderSourceBadges !== 'function') return '';
    return global.renderSourceBadges(src) || '';
  }

  function mount3DStage(containerEl, modelKey, opts, labelText) {
    if (!containerEl) return null;
    containerEl.innerHTML = `
      <div class="lab-stage-wrap">
        <div class="lab-3d-canvas" id="stage-3d"></div>
        <div class="lab-3d-bar">
          <span id="stage-label">${esc(labelText || 'Arraste para girar · Clique nas peças para destacar')}</span>
          <div class="button-row" style="gap:6px;">
            <button type="button" class="button secondary lab-mini-btn" id="z-in" aria-label="Aproximar zoom">+</button>
            <button type="button" class="button secondary lab-mini-btn" id="z-out" aria-label="Afastar zoom">−</button>
            <button type="button" class="button secondary lab-mini-btn" id="z-rst">Reset</button>
          </div>
        </div>
      </div>
    `;
    const canvasHost = containerEl.querySelector('#stage-3d');
    let inst = null;
    if (global.Morfo3D && typeof global.Morfo3D.mount === 'function') {
      inst = global.Morfo3D.mount(canvasHost, modelKey, opts || { distance: 5.8 });
    } else {
      canvasHost.innerHTML = `<div style="display:grid;place-items:center;height:100%;color:#cbd5e1;padding:20px;text-align:center;">Modelo 3D (${esc(modelKey)}) aguardando window.Morfo3D.</div>`;
    }
    containerEl.querySelector('#z-in').addEventListener('click', () => inst && inst.zoom && inst.zoom(-0.6));
    containerEl.querySelector('#z-out').addEventListener('click', () => inst && inst.zoom && inst.zoom(0.6));
    containerEl.querySelector('#z-rst').addEventListener('click', () => inst && inst.resetView && inst.resetView());
    return inst;
  }

  function bindHotspots(host, inst, parts, infoBoxSelector, allLabel) {
    const btnsWrap = host.querySelector('#hotspot-btns');
    const infoBox = host.querySelector(infoBoxSelector);
    if (!btnsWrap || !infoBox) return;

    function selectPart(key) {
      btnsWrap.querySelectorAll('.ag-chip').forEach(b => {
        b.classList.toggle('active', b.dataset.part === key);
      });
      if (inst && typeof inst.highlight === 'function') {
        inst.highlight(key);
      }
      if (key === 'todas') {
        infoBox.innerHTML = `<strong>Visão geral 3D</strong><p style="margin:6px 0 0;">${esc(allLabel || 'Todas as estruturas visíveis ao mesmo tempo. Clique em um destaque ao lado para isolar.')}</p>`;
        return;
      }
      const item = parts.find(p => p.key === key);
      if (!item) return;
      infoBox.innerHTML = `
        <strong>${esc(item.nome)}</strong>${item.tag ? ` · <span class="ag-tag ag-morfo">${esc(item.tag)}</span>` : ''}
        <p style="margin:6px 0 0;">${esc(item.desc)}</p>
        ${item.prova ? `<p style="margin:6px 0 0;color:#0f5132;"><strong>Cai na prova:</strong> ${esc(item.prova)}</p>` : ''}
      `;
    }

    btnsWrap.innerHTML = [
      `<button type="button" class="ag-chip active" data-part="todas">Ver tudo junto</button>`,
      ...parts.map(p => `<button type="button" class="ag-chip" data-part="${esc(p.key)}">${esc(p.nome)}</button>`)
    ].join('');

    btnsWrap.querySelectorAll('.ag-chip').forEach(b => {
      b.addEventListener('click', () => selectPart(b.dataset.part));
    });
    selectPart('todas');
  }

  // -------------------- DADOS DIDÁTICOS COMPACTOS --------------------
  const HISTO_TISSUES = [
    {
      key: 'epitelial', nome: 'Tecido Epitelial', cor: '#2563eb',
      div: 'Epitélio de revestimento (folhetos) + Epitélio glandular (exócrino/endócrino)',
      desc: 'Células justapostas com pouquíssima matriz extracelular, avasculares, apoiadas sobre lâmina basal. Reveste cavidades, protege, absorve e secreta.'
    },
    {
      key: 'conjuntivo', nome: 'Tecido Conjuntivo', cor: '#d97706',
      div: 'Conjuntivo propriamente dito, cartilagem, osso e tecido adiposo (além de sangue)',
      desc: 'Rico em matriz extracelular (fibras colágenas/elásticas + substância fundamental) e vasos sanguíneos. Sustenta, nutre os epitélios e defende.'
    },
    {
      key: 'muscular', nome: 'Tecido Muscular', cor: '#dc2626',
      div: 'Estriado esquelético (voluntário), estriado cardíaco (discos intercalares) e liso (vísceras)',
      desc: 'Células alongadas ricas em actina e miosina especializadas em contração e geração de força ou peristaltismo.'
    },
    {
      key: 'nervoso', nome: 'Tecido Nervoso', cor: '#7c3aed',
      div: 'SNC (substância cinzenta = corpos neuronais; branca = axônios mielinizados) e SNP',
      desc: 'Neurônios e células da glia responsáveis por captar estímulos, processar informações e coordenar respostas.'
    }
  ];

  const HE_STEPS = [
    { n: 1, t: '1. Coleta & Corte do Fragmento', d: 'Retiram-se fragmentos pequenos de tecido para que os reagentes penetrem rapidamente até o centro da amostra.' },
    { n: 2, t: '2. Fixação (Formaldeído / Glutaraldeído)', d: 'Evita autólise (digestão por enzimas próprias), endurece o fragmento e preserva a arquitetura celular.' },
    { n: 3, t: '3. Desidratação, Inclusão & Microtomia', d: 'Álcool → xilol → parafina para permitir cortes finíssimos (micrômetros) no micrótomo e montagem na lâmina.' },
    { n: 4, t: '4. Coloração H&E (Hematoxilina + Eosina)', d: 'Hematoxilina (corante BÁSICO): cora núcleos/DNA ácidos em AZUL-VIOLETA (basofilia). Eosina (corante ÁCIDO): cora citoplasma/colágeno em ROSA (acidofilia).' }
  ];

  const EPITELIO_PARTS = [
    { key: 'membrana_basal', nome: 'Lâmina / Membrana Basal', tag: 'Apoio', desc: 'Tapete acelular de colágeno tipo IV e glicoproteínas que separa o epitélio do tecido conjuntivo subjacente e nutre por difusão.', prova: 'No epitélio pseudoestratificado, TODAS as células tocam a lâmina basal, mesmo que nem todas cheguem à superfície.' },
    { key: 'pavimentoso', nome: 'Simples Pavimentoso', tag: '1 camada achatada', desc: 'Células achatadas com núcleos alongados em 1 só camada. Facilita trocas gasosas, filtração e deslizamento sem atrito.', prova: 'Exemplos clássicos: Endotélio (vasos sanguíneos), Mesotélio (pleura, pericárdio, peritônio) e folheto parietal da cápsula de Bowman.' },
    { key: 'cubico', nome: 'Simples Cúbico', tag: '1 camada cúbica', desc: 'Altura e largura equivalentes, núcleo central arredondado. Comum em túbulos renais, ductos glandulares e superfície do ovário.', prova: 'Reveste túbulos contorcidos renais (com borda em escova no proximal) e folículos ovarianos primários.' },
    { key: 'colunar', nome: 'Simples Colunar (Prismático)', tag: 'Absorção / Secreção', desc: 'Células altas com núcleos elípticos deslocados para a base; frequentemente com microvilosidades e células caliciformes.', prova: 'Reveste estômago glandular, intestino delgado (enterócitos) e intestino grosso.' },
    { key: 'pseudoestratificado', nome: 'Pseudoestratificado Ciliado', tag: 'Epitélio Respiratório', desc: 'Única camada, mas núcleos em alturas diferentes dão falsa aparência de estratificação. Contém células ciliadas, basais e caliciformes.', prova: 'Reveste cavidade nasal, traqueia e brônquios. O batimento ciliar + muco das caliciformes formam o tapete mucociliar.' },
    { key: 'estratificado', nome: 'Estratificado Pavimentoso', tag: 'Proteção mecânica', desc: 'Múltiplas camadas celulares; a forma das células superficiais achatadas dá o nome. Pode ser queratinizado ou não queratinizado.', prova: 'Queratinizado: epiderme e região aglandular do estômago de equinos/rúmen. Não queratinizado: boca, esôfago (cão), vagina.' },
    { key: 'transicao', nome: 'Transição (Urotélio)', tag: 'Exclusivo Urinário', desc: 'Epitélio ESTRATIFICADO exclusivo das vias urinárias excretoras, com células superficiais abauladas ("em cúpula" / guarda-chuva), muitas vezes binucleadas.', prova: 'PEGADINHA CLÁSSICA: ao distender a bexiga ele fica mais fino, mas CONTINUA sendo estratificado (nunca pseudoestratificado!).' }
  ];

  const CORACAO_PARTS = [
    { key: 'ventriculos', nome: 'Ventrículos (VE e VD)', tag: 'Câmaras ejetoras', desc: 'O ventrículo esquerdo (VE) tem parede ~3× mais espessa e forma o ápice cônico do coração; o VD tem formato em meia-lua e não alcança o ápice.', prova: 'Ventrículo esquerdo ejeta na aorta (alta pressão sistêmica); VD ejeta no tronco pulmonar.' },
    { key: 'atrios', nome: 'Átrios & Aurículas', tag: 'Base cardíaca', desc: 'Recebem o retorno venoso (AD recebe veias cavas cranial, caudal e seio coronário; AE recebe veias pulmonares) e apresentam projeções chamadas aurículas.', prova: 'As aurículas ficam voltadas para a face auricular (esquerda), enquanto os átrios são bem visíveis na face atrial (direita).' },
    { key: 'sulcos', nome: 'Sulcos Coronário, Paraconal & Subsinuoso', tag: 'Referências NAV', desc: 'Sulco coronário separa átrios de ventrículos. Sulco interventricular paraconal fica na face auricular (esquerda); sulco subsinuoso fica na face atrial (direita).', prova: 'Em cães e ruminantes o ramo interventricular subsinuoso vem da coronária ESQUERDA; em equinos e suínos vem da coronária DIREITA!' },
    { key: 'valvas', nome: 'Valvas AV & Semilunares', tag: 'Fluxo unidirecional', desc: 'Valva AV direita (tricúspide) e AV esquerda (bicúspide/mitral) ancoradas por cordas tendíneas aos músculos papilares. Semilunares aórtica e pulmonar na saída arterial.', prova: 'A aorta e o tronco pulmonar NÃO têm cordas tendíneas; suas valvas semilunares fecham pelo refluxo diastólico.' },
    { key: 'trabecula', nome: 'Trabécula Septomarginal', tag: 'Faixa moderadora', desc: 'Ponte fibromuscular que cruza o lúmen do ventrículo direito do septo interventricular à parede marginal, conduzindo fibras de Purkinje.', prova: 'Evita a distensão excessiva do VD e acelera a despolarização da parede livre ventricular.' },
    { key: 'ligamentos', nome: 'Pericárdio & Ligamentos', tag: 'Fixação no mediastino', desc: 'Pericárdio fibroso + seroso (parietal e epicárdio) fixam o coração no mediastino médio.', prova: 'Ligamento ESTERNOPERICÁRDICO em equinos e ruminantes vs Ligamento FRENOPERICÁRDICO em carnívoros e suínos!' }
  ];

  const VASOS_PARTS = [
    { key: 'arco_aortico', nome: 'Arco Aórtico', tag: 'Aorta', desc: 'Continuação da aorta ascendente que curva dorsal e caudalmente sobre a base cardíaca rumo à aorta descendente torácica e abdominal.', prova: 'Do arco saem 2 vasos em carnívoros/suínos vs apenas 1 tronco comum em equinos e ruminantes.' },
    { key: 'tronco_braquiocefalico', nome: 'Tronco Braquiocefálico', tag: 'Ramo cranial', desc: 'Grande tronco arterial que segue cranialmente para irrigar cabeça, pescoço e membros torácicos.', prova: 'Em bovinos e equinos é o ÚNICO vaso que emerge do arco aórtico.' },
    { key: 'carotidas', nome: 'Carótidas Comuns & Tronco Bicarótico', tag: 'Pescoço/Cabeça', desc: 'Em cães as carótidas comuns D e E emergem separadas (sem tronco bicarótico); em suínos, bovinos e equinos formam um tronco bicarótico antes de bifurcar.', prova: 'Pegadinha clássica: CÃO não possui tronco bicarótico!' },
    { key: 'subclavias', nome: 'Artérias Subclávias (D e E)', tag: 'Membros torácicos', desc: 'Continuam-se como aa. axilares e braquiais para os membros torácicos. Em cães e suínos a subclávia esquerda sai direto do arco aórtico.', prova: 'Em bovinos e equinos até a subclávia esquerda nasce do tronco braquiocefálico!' },
    { key: 'cavas', nome: 'Veias Cavas Cranial & Caudal', tag: 'Retorno venoso', desc: 'Desembocam no átrio direito trazendo sangue venoso de cabeça/membros torácicos (cava cranial) e abdome/pelve/membros pélvicos (cava caudal).', prova: 'A veia ázigos drena a parede torácica para a veia cava cranial (ou átrio direito).' },
    { key: 'tronco_pulmonar', nome: 'Tronco & Artérias Pulmonares', tag: 'Pequena circulação', desc: 'Emerge do cone arterial do VD, passa sob o arco aórtico (ligamento arterioso) e bifurca em aa. pulmonares direita e esquerda.', prova: 'Transporta sangue venoso (pobre em O₂) do ventrículo direito aos pulmões.' }
  ];

  const RESP_SUP_PARTS = [
    { key: 'epiglote', nome: 'Epiglote', tag: 'Cartilagem elástica', desc: 'Cartilagem em forma de folha rostral à glote que protege a entrada da laringe durante a deglutição.', prova: 'Nas AVES a epiglote está AUSENTE!' },
    { key: 'tireoide', nome: 'Cartilagem Tireoide', tag: 'Maior da laringe', desc: 'Forma o escudo ventral e lateral da laringe, articulando-se com a cricoide e abrigando as pregas vocais.', prova: 'Cartilagem hialina em forma de canaleta aberta dorsalmente.' },
    { key: 'aritenoide', nome: 'Cartilagens Aritenoides', tag: 'Pares / Glote', desc: 'Cartilagens pares dorsais com processos corniculados e vocais; regulam a abertura da rima da glote.', prova: 'Na hemiplegia laríngea ("cavalo roncador"), falha a abdução da aritenoide esquerda.' },
    { key: 'cricoide', nome: 'Cartilagem Cricoide', tag: 'Anel em sinete', desc: 'Única cartilagem laríngea em anel completo (360°), conectada caudalmente ao primeiro anel traqueal.', prova: 'Lâmina dorsal larga + arco ventral estreito.' },
    { key: 'traqueia', nome: 'Traqueia (Anéis em "C")', tag: 'Porção condutora', desc: 'Tubo flexível com anéis de cartilagem hialina incompletos dorsalmente, fechados pelo m. traqueal, e mucosa com epitélio respiratório.', prova: 'Nas aves os anéis traqueais são COMPLETOS (fechados) e a traqueia desvia ligeiramente para a esquerda.' },
    { key: 'bronquio_traqueal', nome: 'Brônquio Traqueal (Ru e Su)', tag: 'PEGADINHA', desc: 'Ramo brônquico que emerge diretamente da parede direita da traqueia CRANIALMENTE à carina para ventilar o lobo cranial direito.', prova: 'Presente em RUMINANTES e SUÍNOS; ausente em cães, gatos e equinos! Intubação profunda oclui esse brônquio.' },
    { key: 'carina', nome: 'Carina & Brônquios Principais', tag: 'Bifurcação (~5ª costela)', desc: 'Crista cartilaginosa interna na bifurcação traqueal que divide o fluxo aéreo para os brônquios principais direito e esquerdo.', prova: 'Ponto de referência anatômico na broncoscopia.' }
  ];

  const PULMAO_PARTS = [
    { key: 'carnivoros', nome: 'Carnívoros (Cão/Gato)', tag: 'E: 2 | D: 4 lobos', desc: 'Fissuras interlobares muito profundas e sem septos interlobulares visíveis. Esquerdo: cranial (partes cranial e caudal) + caudal. Direito: cranial, médio, caudal e acessório.', prova: 'Alta mobilidade lobar facilita atelectasia seletiva ou torção de lobo pulmonar em cães.' },
    { key: 'bovino', nome: 'Bovino (Ruminantes)', tag: 'E: 2 | D: 4 lobos', desc: 'Lobulação externa bem marcada por septos interlobulares espessos. Lobo cranial direito é dividido em partes cranial e caudal e ventilado pelo brônquio traqueal.', prova: 'Septos conjuntivos grossos tendem a conter focos pneumônicos por lóbulo.' },
    { key: 'equino', nome: 'Equino', tag: 'E: 2 | D: 3 lobos', desc: 'Superfície lisa, SEM fissuras profundas externas e SEM lobo médio direito! Esquerdo: cranial + caudal; Direito: cranial, caudal e acessório.', prova: 'CLÁSSICA DE PROVA: equino NÃO possui lobo médio no pulmão direito.' },
    { key: 'suino', nome: 'Suíno', tag: 'E: 2 | D: 4 lobos', desc: 'Superfície com septos interlobulares nítidos ("mosaico") e fissuras bem evidentes; possui brônquio traqueal para o lobo cranial direito.', prova: 'Distribuição lobar semelhante aos carnívoros, porém com septação interlobular evidente como no bovino.' },
    { key: 'lobo_acessorio', nome: 'Lobo Acessório (Sempre Direito)', tag: 'Face mediastinal', desc: 'Lobo ímpar pertencente sempre ao pulmão direito, alojado medialmente em contato com a veia cava caudal (sulco da cava).', prova: 'Está presente nas 4 espécies domésticas (cão, bovino, equino e suíno).' },
    { key: 'fissuras', nome: 'Fissuras & Septos Interlobares', tag: 'Divisão anatômica', desc: 'Profundas em carnívoros/suínos/ruminantes; praticamente ausentes externamente no equino (apenas incisura cardíaca).', prova: 'Permite diferenciar rapidamente uma peça prática de pulmão equino vs bovino/canino.' }
  ];

  const AVES_RESP_PARTS = [
    { key: 'sem_diafragma', nome: 'Cavidade Celomática (Sem Diafragma)', tag: 'Diferença chave', desc: 'Aves não possuem diafragma muscular verdadeiro; os movimentos das costelas e do esterno comprimem/expandem os sacos aéreos como foles.', prova: 'A contenção torácica apertada impede a expansão celomática e asfixia a ave!' },
    { key: 'traqueia_aves', nome: 'Traqueia (Anéis Completos)', tag: 'Lado esquerdo', desc: 'Composta por anéis cartilaginosos completos (fechados em 360°), mais longa e desviada para o lado esquerdo cervical em algumas espécies.', prova: 'Use sonda endotraqueal SEM balonete (cuff) inflado para evitar necrose isquêmica da mucosa traqueal!' },
    { key: 'siringe', nome: 'Siringe (Órgão Fonador)', tag: 'Bifurcação traqueal', desc: 'Localizada distalmente na junção traqueobronquial (NÃO na laringe!), com pessulus e membranas timpaniformes vibrantes.', prova: 'A laringe das aves não produz som; apenas modula a passagem de ar.' },
    { key: 'pulmao_ave', nome: 'Pulmões Dorsais (Parabrônquios)', tag: 'Sulcos costais', desc: 'Pulmões pequenos, rígidos, não lobulados e aderidos às costelas (sulcos costais dorsais). Troca gasosa ocorre nos capilares aéreos parabronquiais.', prova: 'O pulmão aviário NÃO se expande nem colaba como o dos mamíferos.' },
    { key: 'sacos_aereos', nome: '9 Sacos Aéreos (Fluxo Unidirecional)', tag: '1 ímpar + 4 pares', desc: '1 clavicular ímpar + 2 cervicais + 2 torácicos craniais + 2 torácicos caudais + 2 abdominais. Estendem-se a ossos pneumáticos.', prova: 'NÃO fazem troca gasosa! Funcionam como foles garantindo ar oxigenado pelos pulmões na inspiração E na expiração.' }
  ];

  const ESTOMAGO_MONO_PARTS = [
    { key: 'cardia', nome: 'Cárdia & Esfíncter Cárdico', tag: 'Transição esofágica', desc: 'Entrada do esôfago no estômago. No equino forma um esfíncter muito espesso e oblíquo que praticamente impede o vômito.', prova: 'Ruptura gástrica em equinos ocorre antes do vômito devido ao tônus do cárdia.' },
    { key: 'fundo', nome: 'Fundo / Saco Cego (Saccus caecus)', tag: 'Aglandular no Eq', desc: 'Cúpula dorsal esquerda do estômago. No equino é revestida por epitélio estratificado pavimentoso aglandular (esbranquiçado).', prova: 'No suíno há o diverticulum ventriculi próximo ao fundo/cárdia.' },
    { key: 'margo_plicatus', nome: 'Margo Plicatus (Equino) vs Outros', tag: 'Limite mucoso', desc: 'Crista denteada nítida no estômago do equino que separa a mucosa aglandular (branca) da mucosa glandular (avermelhada).', prova: 'Cão/Gato = 100% glandular; Suíno = pequena zona aglandular ao redor da cárdia; Equino = metade aglandular delimitada pelo margo plicatus!' },
    { key: 'corpo', nome: 'Corpo Gástrico (Gl. Fúndicas)', tag: 'HCl + Pepsinogênio', desc: 'Maior porção glandular: células parietais secretam HCl, células principais secretam pepsinogênio e células G produzem gastrina.', prova: 'Sede principal da digestão química ácida em monogástricos.' },
    { key: 'piloro', nome: 'Antro Pilórico & Piloro', tag: 'Saída ao duodeno', desc: 'Controla o esvaziamento gástrico para o duodeno. Suínos e ruminantes (no abomaso) possuem uma saliência mucosa chamada torus pyloricus.', prova: 'Glândulas pilóricas produzem muco alcalino protetor.' }
  ];

  const ESTOMAGO_RUM_PARTS = [
    { key: 'rumen', nome: 'Rúmen (80% · Antímero Esquerdo)', tag: 'Fermentador', desc: 'Sacos dorsal, ventral, caudodorsal e caudoventral separados por sulcos externos e pilares musculares internos. Revestido por papilas ruminais.', prova: 'Papilas absorvem ácidos graxos voláteis (AGVs) produzidos pela fermentação microbiana da celulose.' },
    { key: 'reticulo', nome: 'Retículo (5% · "Favo de Mel")', tag: 'Cranial / Coração', desc: 'Câmara mais cranial, encostada no diafragma/processo xifoide (próximo ao coração). Mucosa aglandular em cristas hexagonais ("favo de mel").', prova: 'Objetos metálicos ingeridos param aqui e podem perfurar em direção ao pericárdio (reticulopericardite traumática).' },
    { key: 'omaso', nome: 'Omaso (8% · "Folhoso")', tag: 'Lado direito', desc: 'Possui dezenas de lâminas musculomucosas longitudinais em "folhas de livro" entre os óstios reticulomasal e omasoabomasal.', prova: 'Reduz tamanho das partículas e absorve grande quantidade de água e eletrólitos.' },
    { key: 'abomaso', nome: 'Abomaso (7% · Estômago Verdadeiro)', tag: 'Glandular', desc: 'Única câmara glandular (HCl e enzimas), situada ventralmente à direita com pregas espirais na mucosa e torus pyloricus no piloro.', prova: 'Em bezerros lactentes é proporcionalmente maior que o rúmen e suscetível a deslocamento à esquerda (DAE).' },
    { key: 'goteira_esofagica', nome: 'Goteira (Sulco) Esofágica', tag: 'Reflexo do lactente', desc: 'Sulco muscular da cárdia ao óstio reticulomasal que se fecha por reflexo ao mamar, desviando o leite direto para o abomaso.', prova: 'Evita fermentação inadequada do leite no rúmen imaturo de bezerros.' }
  ];

  const INTESTINO_FIG_PARTS = [
    { key: 'figado', nome: 'Fígado & Vesícula Biliar', tag: 'Lobação comparada', desc: 'Cão: 6 lobos profundos + processo papilar + vesícula. Suíno: lóbulos septados + vesícula, sem papilar. Bovino: compacto + vesícula. Equino: sem processo papilar e SEM vesícula!', prova: 'PEGADINHA CLÁSSICA: equinos (e pombos/psitacídeos) NÃO têm vesícula biliar!' },
    { key: 'veia_porta', nome: 'Veia Porta Hepática', tag: 'Circulação funcional', desc: 'Drena todo o sangue rico em nutrientes do TGI (vv. mesentéricas cranial e caudal, esplênica, gástricas) diretamente para os sinusoides hepáticos.', prova: 'Primeira passagem metabólica e destoxificação antes da veia cava caudal.' },
    { key: 'delgado', nome: 'Intestino Delgado (Duodeno/Jejuno/Íleo)', tag: 'Absorção', desc: 'Duodeno recebe ductos biliar e pancreático (papilas duodenais maior/menor); jejuno suspenso por longo mesojejuno; íleo ligado ao ceco pela prega ileocecal.', prova: 'Histologia: enterócitos com microvilosidades, células caliciformes e células de Paneth (lisozima/defensinas).' },
    { key: 'ceco_equino', nome: 'Ceco em Vírgula (Equino)', tag: 'Pós-gástrico', desc: 'Câmara fermentativa volumosa (~30 L) à direita em forma de vírgula (base, corpo, ápice) com 4 tênias e haustros; comunica-se com o cólon ventral direito.', prova: 'Segue para o cólon maior em ferradura: ventral D → flexura esternal → ventral E → flexura pélvica → dorsal E → flexura diafragmática → dorsal D!' },
    { key: 'colon_espiral', nome: 'Cólon Espiral (Bovino/Suíno)', tag: 'Giros planos', desc: 'Cólon ascendente enrolado em disco espiral compacto com alças centrípetas, flexura central e alças centrífugas.', prova: 'Diferencia imediatamente o intestino grosso de bovino/suíno do cólon maior saculado em ferradura do equino.' }
  ];

  const AVES_DIGEST_PARTS = [
    { key: 'bico', nome: 'Bico (Ranfoteca)', tag: 'Sem dentes', desc: 'Estrutura córnea que substitui lábios e dentes; formato varia conforme o hábito alimentar (granívoro, carnívoro, filtrador).', prova: 'Apreensão rápida; trituração mecânica fica para a moela.' },
    { key: 'esofago_ingluvio', nome: 'Esôfago & Inglúvio (Papo)', tag: 'Lado DIREITO', desc: 'Ao contrário dos mamíferos (esquerda), o esôfago cervical das aves desvia para o lado DIREITO e dilata-se no inglúvio (armazenamento/umidificação).', prova: 'Em columbídeos (pombos) produz o "leite de papo" rico em proteínas e lipídios.' },
    { key: 'proventriculo', nome: 'Proventrículo (Químico)', tag: 'Cranial / Glandular', desc: 'Estômago glandular cranial com paredes finas e papilas que secretam HCl, pepsinogênio e muco.', prova: 'Mais desenvolvido em aves carnívoras do que em granívoras.' },
    { key: 'moela', nome: 'Ventrículo / Moela (Mecânico)', tag: 'Cutícula Coilina', desc: 'Estômago muscular biconvexo caudal ligado a centro tendíneo; revestido internamente pela membrana coilina (complexo queratinoide protetor).', prova: 'Triture sementes com auxílio de pedriscos (grit); muito desenvolvida em granívoras.' },
    { key: 'cecos', nome: 'Cecos Pares & Intestino', tag: 'Tonsilas cecais', desc: 'Duas projeções cecas simétricas na junção íleo-cólica para fermentação, absorção de água e vigilância imune (tonsilas cecais).', prova: 'Bem desenvolvidos em galináceos; rudimentares ou ausentes em muitos psitacídeos e rapinantes.' },
    { key: 'cloaca', nome: 'Cloaca (Coprodeu/Urodeu/Proctodeu)', tag: '3 câmaras', desc: 'Câmara comum terminal: Coprodeu (fezes do reto), Urodeu (desembocadura de ureteres e ductos genitais) e Proctodeu (saída externa).', prova: 'Dorsalmente ao proctodeu em aves jovens fica a Bolsa (Bursa) de Fabricius!' }
  ];

  const RIM_ESPECIES_PARTS = [
    { key: 'cao_gato', nome: 'Cão & Gato', tag: 'Unipiramidal liso', desc: 'Formato de feijão liso; lobos medulares fundidos formando CRISTA RENAL única; possui pelve renal com recessos pélvicos (sem cálices).', prova: 'Cães ~500 mil néfrons/rim; Gatos ~200 mil néfrons/rim (veias subcapsulares estreladas evidentes no gato).' },
    { key: 'suino', nome: 'Suíno (Exceção Topográfica!)', tag: 'Liso + Multipiramidal', desc: 'Superfície externa LISA e achatada dorsoventralmente, mas internamente MULTIPIRAMIDAL com cálices e pelve renal verdadeira (modelo humano).', prova: 'PEGADINHA CLÁSSICA: é a única espécie doméstica onde os rins direito e esquerdo são praticamente SIMÉTRICOS (L1–L4)!' },
    { key: 'equino', nome: 'Equino', tag: 'Coração à D + Recessos', desc: 'Superfície lisa, unipiramidal; rim DIREITO em forma de coração e esquerdo em feijão/pirâmide; pelve renal com 2 longos recessos terminais.', prova: 'Os recessos terminais coletam o muco normal produzido pelas glândulas da pelve equina (urina turva fisiológica!).' },
    { key: 'bovino', nome: 'Bovino', tag: 'Lobado SEM Pelve!', desc: 'Superfície externa LOBULADA ("cacho de uvas"), multipiramidal com cálices menores e maiores, mas SEM pelve renal dilatada.', prova: 'O rúmen empurra o rim esquerdo ventralmente e para a direita da linha média. ~4 milhões de néfrons/rim.' }
  ];

  const NEFRON_PARTS = [
    { key: 'corpusculo', nome: 'Corpúsculo, Podócitos & Barreira 3 Camadas', tag: 'Filtração', desc: 'Glomérulo capilar envolvido pela cápsula de Bowman (folheto parietal pavimentoso + visceral de podócitos).', prova: 'Barreira de filtração em 3 camadas: 1) Endotélio capilar fenestrado + 2) Membrana basal + 3) Fendas de filtração entre pedicelos dos podócitos.' },
    { key: 'tubulos', nome: 'TCP → Alça de Henle → TCD → Coletor', tag: 'Reabsorção / Secreção', desc: 'TCP (epitélio cúbico com borda em escova) reabsorve ~65–70%; Alça de Henle gera gradiente osmótico medular; TCD e coletor fazem ajuste fino (aldosterona/ADH).', prova: 'TCD retorna ao polo vascular do próprio corpúsculo formando o aparelho justaglomerular.' },
    { key: 'ajg', nome: 'Aparelho Justaglomerular (JGA)', tag: 'Renina / PA', desc: 'Formado pela Mácula Densa (células colunares adensadas do TCD que medem NaCl) + Células Justaglomerulares (m. liso da arteríola aferente) + mesangiais extraglomerulares.', prova: 'Células justaglomerulares secretam RENINA, ativando o sistema renina-angiotensina-aldosterona!' },
    { key: 'ureter_intramural', nome: 'Ureter (Entrada Oblíqua Intramural)', tag: 'Antirrefluxo', desc: 'Tubo muscular retroperitoneal que penetra a parede dorsolateral da bexiga obliquamente (~2 cm intramural entre muscular e mucosa).', prova: 'Quando a bexiga enche, a própria pressão vesical comprime o túnel intramural impedindo refluxo vesicoureteral!' },
    { key: 'bexiga', nome: 'Bexiga, M. Detrusor & Trígono Vesical', tag: 'Urotélio', desc: 'Dividida em ápice, corpo e colo. Parede com músculo detrusor em 3 camadas e mucosa com epitélio de transição; trígono liga os 2 óstios ureterais ao óstio uretral interno.', prova: 'Sustentada pelos ligamentos laterais e ligamento mediano (peritônio).' }
  ];

  const GEN_FEM_PARTS = [
    { key: 'ovario_egua', nome: 'Ovário da Égua (Inversão + Fossa)', tag: 'Medula externa', desc: 'Forma de rim/feijão; arquitetura INVERTIDA com medula vascular externa e córtex folicular interno.', prova: 'A ovulação ocorre EXCLUSIVAMENTE na FOSSA OVARIANA (fossa de ovulação) e o corpo lúteo não faz protrusão evidente à palpação!' },
    { key: 'ovario_vaca', nome: 'Ovário da Vaca/Porca/Cadela', tag: 'Córtex externo', desc: 'Arquitetura padrão: córtex externo com folículos e corpo lúteo protruso palpável (vaca) ou aspecto em amora (porca).', prova: 'Na vaca é oval/elipsoide; na cadela fica envolto pela bolsa ovariana rica em gordura.' },
    { key: 'tuba', nome: 'Tuba Uterina (Infundíbulo/Ampola/Istmo)', tag: 'Fertilização', desc: 'Infundíbulo com fímbrias capta o oócito; a fertilização ocorre tipicamente na ampola; o istmo conecta ao corno uterino.', prova: 'Papila uterina na junção uterotubárica regula a passagem de espermatozoides e embriões.' },
    { key: 'utero', nome: 'Útero Comparado (Cornos, Corpo, Colo)', tag: 'Bicornuado', desc: 'Vaca: corpo curto + cornos em espiral ("chifre de carneiro"); Porca: cornos longuíssimos tipo alças intestinais; Cadela: cornos retos em V; Égua: corpo amplo e cornos curtos em T/Y.', prova: 'Parede em 3 camadas: Endométrio (mucosa) + Miométrio (m. liso) + Perimétrio (serosa).' },
    { key: 'carunculas', nome: 'Carúnculas (70–120 na Vaca)', tag: 'Placentomas', desc: 'Proeminências endometriais permanentes e AGLANDULARES exclusivas de ruminantes que se encaixam nos cotilédones fetais.', prova: 'Carúncula (materna) + Cotilédone (fetal) = Placentoma (placenta cotiledonária). Ausentes na égua (placenta difusa).' },
    { key: 'cervix', nome: 'Cérvix (Anéis Cervicais)', tag: 'Barreira uterina', desc: 'Vaca possui 3–4 anéis/pregas circulares densas; porca possui coxins cervicais em espiral ("saca-rolhas"); égua tem pregas longitudinais macias.', prova: 'Na inseminação artificial da vaca, a pipeta precisa transpor os anéis cervicais até o corpo do útero.' },
    { key: 'lig_largo', nome: 'Ligamento Largo (3 Porções)', tag: 'Sustentação', desc: 'Pregas peritoneais bilaterais divididas conforme o órgão sustentado: Mesovário (ovário), Mesossalpinge (tuba) e Mesométrio (útero).', prova: 'Por ele trafegam as artérias e veias ovarianas e uterinas.' }
  ];

  const GEN_MASC_PARTS = [
    { key: 'testiculo', nome: 'Testículo (Sertoli, Leydig & Mediastino)', tag: 'Gônada par', desc: 'Coberto por túnica vaginal + túnica albugínea que emite septos até o mediastino testicular dividindo em lóbulos com túbulos seminíferos.', prova: 'Células de SERTOLI (túbulo): nutrem e formam a barreira hematotesticular. Células de LEYDIG (interstício): produzem testosterona!' },
    { key: 'epididimo', nome: 'Epidídimo (Cabeça, Corpo, Cauda)', tag: 'Maturação', desc: 'Recebe os ductos eferentes na cabeça, promove maturação/motilidade no corpo e armazena espermatozoides férteis na cauda.', prova: 'A cauda do epidídimo continua diretamente como ducto deferente.' },
    { key: 'funiculo', nome: 'Funículo Espermático & Plexo Pampiniforme', tag: 'Termorregulação', desc: 'Passa pelo canal inguinal contendo ducto deferente, a. testicular, plexo pampiniforme (vv. testiculares) e m. cremaster.', prova: 'Plexo pampiniforme faz troca contracorrente de calor resfriando o sangue arterial de 37–38°C para ~33°C (4–6°C abaixo da corpórea).' },
    { key: 'glandulas_acessorias', nome: 'Glândulas Sexuais Acessórias', tag: 'Plasma seminal', desc: 'Ampolas, vesiculares, próstata e bulbouretrais variam drasticamente entre espécies domésticas.', prova: 'Touro/Garanhão: TODAS; Cão: só próstata + ampolas (SEM vesiculares/bulbouretrais); Gato: SEM vesiculares; Varrão: SEM ampolas, vesiculares maciças e bulbouretrais gigantes!' },
    { key: 'penis_comparado', nome: 'Pênis Fibroelástico vs Musculocavernoso', tag: 'Ereção comparada', desc: 'Fibroelástico (Touro, carneiro, bode, varrão): flexura sigmoide + mm. retratores, alonga por retificação. Musculocavernoso (Garanhão, cão, gato): muito corpo cavernoso, aumenta em diâmetro/comprimento.', prova: 'Varrão: ponta em saca-rolhas anti-horária; Touro: pequena glande espiralada + processo uretral; Cão/Gato: os penis (cão com bulbus glandis; gato com espículas).' }
  ];

  const OLHO_PARTS = [
    { key: 'tunica_fibrosa', nome: 'Túnica Fibrosa (Esclera & Córnea)', tag: 'Externa', desc: 'Esclera (branca, colágeno denso, inserção dos mm. extrínsecos) + Córnea (anterior, transparente, avascular e ricamente inervada).', prova: 'A transição entre córnea e esclera forma o limbo corneoescleral.' },
    { key: 'uvea', nome: 'Túnica Vasculosa / Úvea (+ Tapete Lúcido)', tag: 'Coroide/Ciliar/Íris', desc: 'Coroide (pigmentada e vascular), Corpo Ciliar (m. ciliar acomoda o cristalino + processos ciliares produzem humor aquoso) e Íris (pupila).', prova: 'Tapetum lucidum na coroide reflete luz para visão noturna: PRESENTE em cão, gato, ruminantes e equinos; AUSENTE em suínos e aves!' },
    { key: 'retina', nome: 'Túnica Interna (Retina & Nervo Óptico)', tag: 'Fotorreceptores', desc: 'Parte visual (com bastonetes = baixa luz/sem cor; cones = visão em cores) separada da parte cega pela ora serrata. Converge no disco/nervo óptico.', prova: 'Bastonetes predominam nos animais domésticos noturnos/crepusculares.' },
    { key: 'cristalino_camaras', nome: 'Cristalino & 3 Câmaras do Olho', tag: 'Meios refringentes', desc: 'Cristalino biconvexo suspenso por fibras zonulares. Câmaras anterior e posterior contêm humor aquoso; câmara postrema (vítrea) contém humor vítreo.', prova: 'Obstrução da drenagem do humor aquoso no ângulo iridocorneal eleva a pressão intraocular (glaucoma).' },
    { key: 'terceira_palpebra', nome: '3ª Pálpebra & Glândulas (Meibômio)', tag: 'Anexos', desc: 'Membrana nictitante no canto medial sustentada por cartilagem em T com glândula própria. Glândulas tarsais (Meibômio) produzem película lipídica.', prova: 'O prolapso da glândula da 3ª pálpebra ("olho de cereja") é comum em cães (ex.: Bulldog, Beagle).' },
    { key: 'musculos', nome: 'Músculos Extrínsecos (+ Retrator do Bulbo)', tag: 'Movimentação', desc: '4 músculos retos (dorsal, ventral, medial, lateral) + 2 oblíquos (dorsal, ventral) + m. retrator do bulbo.', prova: 'O retrator do bulbo puxa o olho para dentro da órbita permitindo o avanço passivo da 3ª pálpebra.' }
  ];

  const ORELHA_PARTS = [
    { key: 'orelha_externa', nome: 'Orelha Externa (Pina, Meato & Tímpano)', tag: 'Captação', desc: 'Pavilhão auricular (cartilagens auricular, anular e escutiforme), meato acústico externo em "L" (glândulas sebáceas/ceruminosas) e membrana timpânica.', prova: 'O canal em "L" (parte vertical + horizontal) exige inclinar a pina e alinhar o otoscópio em cães.' },
    { key: 'ossiculos', nome: 'Orelha Média: Ossículos & Bula Timpânica', tag: 'Amplificação 20×', desc: 'Cavidade na porção petrosa do temporal (bula timpânica ventral). Cadeia de lateral para medial: Martelo (malleus) → Bigorna (incus) → Estribo (stapes).', prova: 'AVES possuem apenas 1 ossículo em bastão chamado COLUMELA!' },
    { key: 'tuba_gutural', nome: 'Tuba Auditiva & Bolsas Guturais (Equino)', tag: 'Exclusivo Equídeos', desc: 'Tuba auditiva equaliza pressão entre orelha média e nasofaringe. Em equinos projeta-se formando as volumosas Bolsas Guturais (medial e lateral, divididas pelo estilo-hioide).', prova: 'Relação direta com a. carótida interna e nervos cranianos IX, X, XI e XII: micose gutural causa epistaxe fatal e disfagia!' },
    { key: 'coclea', nome: 'Orelha Interna: Cóclea (Audição)', tag: 'Labirinto coclear', desc: 'Espiral óssea e membranácea preenchida por perilinfa e endolinfa contendo o órgão espiral (de Corti) que converte vibrações em impulso nervoso (NC VIII).', prova: 'Vibração do estribo na janela oval (vestibular) propaga ondas até o helicotrema e janela redonda.' },
    { key: 'canais_semicirculares', nome: 'Vestíbulo & 3 Canais Semicirculares', tag: 'Equilíbrio', desc: '3 canais semicirculares ortogonais (cristas ampulares → aceleração angular/rotacional) + utrículo e sáculo (máculas com otocônias → aceleração linear e gravidade).', prova: 'Lesão vestibular causa inclinação da cabeça (head tilt), ataxia, rolamento e nistagmo.' }
  ];

  const PRACTICAL_BENCH = [
    {
      id: 'pr1', sistema: 'Cardiovascular', pdf: 'prat_drc', page: 33,
      pista: 'Peça de coração observada pela face ESQUERDA (auricular), onde as duas aurículas se projetam e um sulco oblíquo desce próximo ao cone arterial sem atingir o ápice.',
      pergunta: 'Qual sulco anatômico e qual artéria coronária principal passam nessa face?',
      opts: [
        'Sulco interventricular paraconal · ramo interventricular paraconal da a. coronária esquerda',
        'Sulco interventricular subsinuoso · ramo da a. coronária direita em todas as espécies',
        'Sulco coronário · veia cava cranial desembocando no ventrículo direito',
        'Sulco terminal · ramo circunflexo exclusivo do ventrículo esquerdo'
      ],
      ok: 0,
      exp: 'Na face auricular (esquerda) localiza-se o sulco interventricular paraconal, contendo o ramo interventricular paraconal da a. coronária esquerda e a veia cardíaca magna.'
    },
    {
      id: 'pr2', sistema: 'Cardiovascular', pdf: 'lista_uc', page: 2,
      pista: 'Coração removido com seu pericárdio mostrando um ligamento espesso prendendo o ápice pericárdico diretamente ao esterno (e NÃO ao diafragma).',
      pergunta: 'A qual grupo de espécies pertence essa peça?',
      opts: [
        'Equinos e ruminantes (ligamento esternopericárdico)',
        'Carnívoros e suínos (ligamento esternopericárdico)',
        'Apenas cães e gatos (ligamento frenopericárdico)',
        'Aves domésticas (saco aéreo clavicular)'
      ],
      ok: 0,
      exp: 'Ligamento esternopericárdico ocorre em equinos e ruminantes; carnívoros e suínos apresentam ligamento frenopericárdico (fixo ao diafragma).'
    },
    {
      id: 'pr3', sistema: 'Respiratório', pdf: 'resp', page: 33,
      pista: 'Traqueia aberta dorsalmente exibindo um brônquio acessório saindo da parede lateral direita ANTES (cranialmente) da carina/bifurcação principal.',
      pergunta: 'Que estrutura é essa e em quais espécies ela está presente?',
      opts: [
        'Brônquio traqueal · presente em ruminantes e suínos',
        'Brônquio traqueal · exclusivo de equinos e cães',
        'Siringe · presente apenas em aves e suínos',
        'Lobo acessório · presente em todas as espécies'
      ],
      ok: 0,
      exp: 'O brônquio traqueal emerge cranialmente à bifurcação traqueal em ruminantes e suínos para ventilar o lobo cranial direito (atenção na intubação!).'
    },
    {
      id: 'pr4', sistema: 'Respiratório', pdf: 'resp', page: 37,
      pista: 'Pulmão de superfície externa lisa, SEM fissuras interlobares profundas; pulmão direito com apenas 3 lobos (cranial, caudal e acessório — sem lobo médio).',
      pergunta: 'Qual é a espécie dessa peça pulmonar?',
      opts: [
        'Equino',
        'Bovino',
        'Cão',
        'Suíno'
      ],
      ok: 0,
      exp: 'O pulmão equino é o único entre os grandes/pequenos mamíferos domésticos com superfície lisa sem fissuras profundas e ausência de lobo médio direito (E=2, D=3).'
    },
    {
      id: 'pr5', sistema: 'Digestório', pdf: 'dig2', page: 23,
      pista: 'Estômago unicavitário aberto mostrando metade esquerda esbranquiçada (aglandular) separada por uma crista denteada nítida da metade direita avermelhada (glandular).',
      pergunta: 'Qual estrutura marca essa divisão e de qual espécie é a peça?',
      opts: [
        'Margo plicatus · Equino',
        'Torus pyloricus · Cão',
        'Prega ruminorreticular · Bovino',
        'Membrana coilina · Ave'
      ],
      ok: 0,
      exp: 'O margo plicatus é a crista característica do estômago do equino separando o saccus caecus aglandular da porção glandular.'
    },
    {
      id: 'pr6', sistema: 'Digestório', pdf: 'dig3', page: 32,
      pista: 'Fígado compacto com fissuras rasas, impressão renal no processo caudado, ausência de processo papilar e AUSÊNCIA de vesícula biliar na face visceral.',
      pergunta: 'Qual é a espécie desta peça hepática?',
      opts: [
        'Equino',
        'Cão',
        'Bovino',
        'Suíno'
      ],
      ok: 0,
      exp: 'Entre os mamíferos domésticos estudados, o equino é o único que NÃO possui vesícula biliar (além de não apresentar processo papilar no lobo caudado).'
    },
    {
      id: 'pr7', sistema: 'Urinário', pdf: 'prat_uri', page: 3,
      pista: 'Rim com superfície externa LISA e achatada dorsoventralmente; ao corte longitudinal revela várias pirâmides/papilas renais individuais abrindo em cálices e uma pelve renal verdadeira.',
      pergunta: 'Qual é a espécie desta peça (roteiro prático FAM)?',
      opts: [
        'Suíno (liso externamente, multipiramidal COM pelve renal)',
        'Bovino (lobado externamente, multipiramidal SEM pelve)',
        'Equino (em forma de coração, unipiramidal)',
        'Cão (formato de feijão, crista renal única)'
      ],
      ok: 0,
      exp: 'Pegadinha clássica de aula prática: o rim suíno é liso por fora como o do cão, porém multipiramidal por dentro com cálices e pelve renal!'
    },
    {
      id: 'pr8', sistema: 'Urinário', pdf: 'prat_uri', page: 7,
      pista: 'Rim oval irregular com superfície externa dividida por sulcos profundos em múltiplos lobos ("cacho de uvas"); internamente os cálices maiores confluem direto no ureter sem dilatação pélvica.',
      pergunta: 'Qual é a espécie e a característica interna marcante?',
      opts: [
        'Bovino · multipiramidal SEM pelve renal',
        'Suíno · multipiramidal COM pelve renal',
        'Equino · unipiramidal com recessos terminais',
        'Felino · unipiramidal com veias subcapsulares'
      ],
      ok: 0,
      exp: 'O rim bovino é o único doméstico externamente lobado ("cacho de uvas") e não possui pelve renal — cálices menores drenam em cálices maiores direto para o ureter.'
    },
    {
      id: 'pr9', sistema: 'Genital Feminino', pdf: 'gen_fem', page: 17,
      pista: 'Útero bicornuado aberto exibindo dezenas de projeções mucosas arredondadas permanentes (cerca de 70 a 120) no endométrio dos cornos e corpo.',
      pergunta: 'O que são essas projeções e qual sua função?',
      opts: [
        'Carúnculas uterinas (ruminantes) · unem-se aos cotilédones fetais formando placentomas',
        'Glândulas vestibulares · lubrificam o vestíbulo vaginal no parto',
        'Fímbrias do infundíbulo · captam o óvulo na fossa ovariana',
        'Anéis cervicais · impedem a entrada de microrganismos no útero'
      ],
      ok: 0,
      exp: 'As carúnculas endometriais aglandulares (~70–120 na vaca) unem-se aos cotilédones do córion fetal formando os placentomas.'
    },
    {
      id: 'pr10', sistema: 'Genital Masculino', pdf: 'gen_masc', page: 39,
      pista: 'Pênis fibroelástico delgado apresentando flexura sigmoide no corpo e extremidade livre retorcida em forma de saca-rolhas anti-horário.',
      pergunta: 'A qual espécie pertence essa peça e como ocorre a ereção?',
      opts: [
        'Varrão (suíno) · alongamento por retificação da flexura sigmoide',
        'Garanhão (equino) · ingurgitamento cavernoso sem flexura sigmoide',
        'Cão · presença de os penis e bulbus glandis',
        'Touro · glande plana sem flexura sigmoide'
      ],
      ok: 0,
      exp: 'O varrão possui pênis fibroelástico com flexura sigmoide e glande em saca-rolhas que se encaixa nas pregas cervicais da porca.'
    }
  ];

  // -------------------- DEFINIÇÃO DAS 21 LIÇÕES --------------------
  const LESSONS = [
    // ==================== 1. HISTOLOGIA BÁSICA (2) ====================
    {
      id: 'h_tecidos',
      subject: 'histo',
      titulo: '4 Tecidos Básicos & Preparo em H&E',
      src: [
        { pdf: 'histo', page: 5 },
        { pdf: 'histo', page: 16 },
        { pdf: 'histo', page: 18 },
        { pdf: 'histo', page: 19 },
        { ext: 'Junqueira & Carneiro — Histologia Básica' }
      ],
      render: (host) => {
        let curT = HISTO_TISSUES[0];
        let curStep = 3;
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Base da Morfologia</span>
            <h3>Os 4 Tecidos Fundamentais & Como Nasce uma Lâmina em H&amp;E</h3>
            <p>Todo órgão veterinário combina esses 4 tecidos. Clique neles e percorra a bancada histológica (da coleta à coloração Hematoxilina-Eosina).</p>
          </div>
          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div class="lab-subhead">Os 4 Tecidos Básicos — Clique para comparar</div>
            <div class="lab-chip-grid" id="ht-btns" style="margin-bottom:12px;">
              ${HISTO_TISSUES.map(t => `<button type="button" class="ag-chip ${t.key === curT.key ? 'active' : ''}" data-ht="${t.key}">${esc(t.nome)}</button>`).join('')}
            </div>
            <div id="ht-info"></div>
          </div>
          <div class="lab-svg-box">
            <div class="lab-subhead">Preparo Histológico (Fixação + H&amp;E)</div>
            <div class="lab-chip-grid" id="he-btns" style="margin-bottom:12px;">
              ${HE_STEPS.map((s, i) => `<button type="button" class="ag-chip ${i === curStep ? 'active' : ''}" data-hs="${i}">${esc(s.t)}</button>`).join('')}
            </div>
            <div class="lab-cycle-track" id="he-track"></div>
            <div class="lab-callout" id="he-info" style="margin-top:12px;"></div>
          </div>
        `;
        function drawHT() {
          host.querySelectorAll('#ht-btns .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.ht === curT.key));
          host.querySelector('#ht-info').innerHTML = `
            <div class="lab-callout" style="border-left:4px solid ${curT.cor};">
              <strong style="color:${curT.cor};">${esc(curT.nome)}</strong> · <span>${esc(curT.div)}</span>
              <p style="margin:6px 0 0;">${esc(curT.desc)}</p>
            </div>
          `;
        }
        function drawHE() {
          host.querySelectorAll('#he-btns .ag-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.hs) === curStep));
          host.querySelector('#he-track').innerHTML = HE_STEPS.map((s, i) => `
            <div class="lab-cycle-node ${i === curStep ? 'active' : ''}">
              <div class="lab-cycle-num">${s.n}</div>
              <strong>${esc(s.t.replace(/^\d+\.\s*/, ''))}</strong>
            </div>
          `).join('');
          const st = HE_STEPS[curStep];
          host.querySelector('#he-info').innerHTML = `<strong>${esc(st.t)}</strong><p style="margin:6px 0 0;">${esc(st.d)}</p>`;
        }
        host.querySelectorAll('#ht-btns .ag-chip').forEach(b => b.addEventListener('click', () => {
          curT = HISTO_TISSUES.find(x => x.key === b.dataset.ht);
          drawHT();
        }));
        host.querySelectorAll('#he-btns .ag-chip').forEach(b => b.addEventListener('click', () => {
          curStep = Number(b.dataset.hs);
          drawHE();
        }));
        drawHT();
        drawHE();
      }
    },
    {
      id: 'h_epitelios',
      subject: 'histo',
      titulo: 'Epitélios de Revestimento, Respiratório & Urotélio 3D',
      src: [
        { pdf: 'histo', page: 8 },
        { pdf: 'histo', page: 10 },
        { pdf: 'histo', page: 11 },
        { pdf: 'histo', page: 12 },
        { pdf: 'histo', page: 13 },
        { ext: 'Junqueira & Carneiro — Cap. 4' }
      ],
      render: (host) => {
        let urotelioState = 'contraido';
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Histologia 3D Interativa</span>
            <h3>Classificação dos Epitélios: Camadas × Forma da Célula Superficial</h3>
            <p>Gire os 6 blocos epiteliais em 3D e clique nas peças para acender cada tipo — com atenção às duas pegadinhas de prova: <strong>Pseudoestratificado</strong> vs <strong>Urotélio</strong>.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Estruturas &amp; Tipos em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Simulador: Urotélio Contraído × Distendido</div>
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button type="button" class="ag-chip active" data-uro="contraido">Bexiga Vazia (Contraído)</button>
                  <button type="button" class="ag-chip" data-uro="distendido">Bexiga Cheia (Distendido)</button>
                </div>
                <div id="uro-box"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_epitelios', { distance: 6.1 }, 'Arraste para girar os 6 epitélios em 3D');
        bindHotspots(host, inst, EPITELIO_PARTS, '#part-info', 'Os 6 blocos mostram epitélios simples (fila de trás) e complexos/estratificados (fila da frente) sobre a lâmina basal.');

        function drawUro() {
          host.querySelectorAll('[data-uro]').forEach(b => b.classList.toggle('active', b.dataset.uro === urotelioState));
          const isEmpty = urotelioState === 'contraido';
          host.querySelector('#uro-box').innerHTML = `
            <p style="margin:0;font-size:.87rem;">
              <strong>${isEmpty ? 'Contraído:' : 'Distendido:'}</strong>
              ${isEmpty
                ? 'Várias camadas visíveis com células superficiais arredondadas "em cúpula" (muitas binucleadas) impermeáveis à urina.'
                : 'Células deslizam e ficam mais achatadas, aparentando menos camadas — MAS <strong>continua sendo epitélio ESTRATIFICADO</strong> (não vira simples nem pseudoestratificado!).'}
            </p>
          `;
        }
        host.querySelectorAll('[data-uro]').forEach(b => b.addEventListener('click', () => {
          urotelioState = b.dataset.uro;
          drawUro();
        }));
        drawUro();
      }
    },

    // ==================== 2. CARDIOVASCULAR (2) ====================
    {
      id: 'c_coracao',
      subject: 'cardio',
      titulo: 'Coração 3D: Câmaras, Sulcos, Valvas & Fixação',
      src: [
        { pdf: 'lista_uc', page: 2 },
        { pdf: 'prat_drc', page: 30 },
        { pdf: 'prat_drc', page: 33 },
        { pdf: 'prat_drc', page: 35 },
        { ext: 'NAV 6ª ed. / König & Liebich' }
      ],
      render: (host) => {
        let domSp = 'cao_rum';
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Anatomia Cardíaca 3D</span>
            <h3>Face Auricular vs Atrial, Sulcos Paraconal &amp; Subsinuoso, Valvas e Pericárdio</h3>
            <p>Clique nos destaques ao lado para acender sulcos, trabécula septomarginal, valvas e ligamentos pericárdicos diretamente no coração 3D.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Peças Cardíacas em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Comparador de Espécie: Coronárias &amp; Fixação</div>
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button type="button" class="ag-chip active" data-dom="cao_rum">Cão &amp; Ruminantes</button>
                  <button type="button" class="ag-chip" data-dom="eq_sui">Equino &amp; Suíno</button>
                </div>
                <div id="dom-info"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_coracao', { distance: 5.5 }, 'Coração 3D · Arraste para ver face auricular e atrial');
        bindHotspots(host, inst, CORACAO_PARTS, '#part-info', 'Coração no mediastino médio: VD translúcido em azul, VE cônico em vermelho formando o ápice, sulcos em amarelo.');

        function drawDom() {
          host.querySelectorAll('[data-dom]').forEach(b => b.classList.toggle('active', b.dataset.dom === domSp));
          host.querySelector('#dom-info').innerHTML = domSp === 'cao_rum'
            ? `<p style="margin:0;font-size:.87rem;"><strong>Dominância Coronariana Esquerda:</strong> O ramo interventricular <strong>subsinuoso</strong> nasce do ramo circunflexo da <strong>a. coronária esquerda</strong>.<br><strong>Fixação:</strong> Cão = lig. frenopericárdico; Ruminantes = lig. esternopericárdico.</p>`
            : `<p style="margin:0;font-size:.87rem;"><strong>Dominância Coronariana Direita:</strong> O ramo interventricular <strong>subsinuoso</strong> nasce da <strong>a. coronária direita</strong>.<br><strong>Fixação:</strong> Suíno = lig. frenopericárdico; Equino = lig. esternopericárdico.</p>`;
        }
        host.querySelectorAll('[data-dom]').forEach(b => b.addEventListener('click', () => { domSp = b.dataset.dom; drawDom(); }));
        drawDom();
      }
    },
    {
      id: 'c_vasos',
      subject: 'cardio',
      titulo: 'Arco Aórtico, Tronco Braquiocefálico & Grandes Vasos 3D',
      src: [
        { pdf: 'cardio', page: 1 },
        { pdf: 'cardio', page: 3 },
        { pdf: 'cardio', page: 4 },
        { pdf: 'cardio', page: 6 },
        { pdf: 'cardio', page: 8 },
        { ext: 'Dyce, Sack & Wensing' }
      ],
      render: (host) => {
        let arcoSp = 'cao';
        const ARCO_DATA = {
          cao: {
            t: 'Cão (Carnívoros) — 2 ramos do arco · SEM tronco bicarótico',
            d: 'Do arco aórtico emergem 2 vasos: (1) Tronco braquiocefálico e (2) A. subclávia esquerda separada. As aa. carótidas comuns D e E nascem separadamente (não há tronco bicarótico).'
          },
          suino: {
            t: 'Suíno — 2 ramos do arco · COM tronco bicarótico curto',
            d: 'Do arco emergem (1) Tronco braquiocefálico e (2) A. subclávia esquerda. O tronco braquiocefálico emite a subclávia direita e um tronco bicarótico curto que se bifurca nas carótidas.'
          },
          bov_eq: {
            t: 'Equino & Bovino — 1 ÚNICO vaso do arco + Tronco Bicarótico',
            d: 'Do arco aórtico emerge APENAS o Tronco Braquiocefálico comum, que emite ambas as subclávias (E e D) e segue cranialmente como tronco bicarótico.'
          }
        };
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Circulação Comparada 3D</span>
            <h3>Lado Esquerdo (Cão/Suíno) × Lado Direito (Bovino/Equino) no Arco Aórtico</h3>
            <p>O modelo 3D coloca lado a lado os dois padrões de ramificação do arco aórtico! Clique nos vasos e compare as espécies.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Grandes Vasos em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Comparador de Espécies (Arco Aórtico)</div>
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button type="button" class="ag-chip active" data-as="cao">Cão</button>
                  <button type="button" class="ag-chip" data-as="suino">Suíno</button>
                  <button type="button" class="ag-chip" data-as="bov_eq">Bovino &amp; Equino</button>
                </div>
                <div id="as-info"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_vasos_arco', { distance: 6.2 }, 'Esquerda: Cão/Suíno (2 ramos) · Direita: Bovino/Equino (1 tronco)');
        bindHotspots(host, inst, VASOS_PARTS, '#part-info', 'Compare na esquerda a subclávia esquerda saindo direto do arco (Cão/Suíno) e na direita nascendo do tronco braquiocefálico (Bovino/Equino).');

        function drawAS() {
          host.querySelectorAll('[data-as]').forEach(b => b.classList.toggle('active', b.dataset.as === arcoSp));
          const x = ARCO_DATA[arcoSp];
          host.querySelector('#as-info').innerHTML = `<strong>${esc(x.t)}</strong><p style="margin:6px 0 0;font-size:.87rem;">${esc(x.d)}</p>`;
        }
        host.querySelectorAll('[data-as]').forEach(b => b.addEventListener('click', () => { arcoSp = b.dataset.as; drawAS(); }));
        drawAS();
      }
    },

    // ==================== 3. RESPIRATÓRIO (3) ====================
    {
      id: 'r_vias_sup',
      subject: 'resp',
      titulo: 'Planos Nasais, Laringe, Traqueia & Brônquio Traqueal 3D',
      src: [
        { pdf: 'resp', page: 8 },
        { pdf: 'resp', page: 15 },
        { pdf: 'resp', page: 25 },
        { pdf: 'resp', page: 29 },
        { pdf: 'resp', page: 33 },
        { pdf: 'prat_drc', page: 17 }
      ],
      render: (host) => {
        let planoSp = 'car';
        const PLANOS = {
          car: { t: 'Planum nasale (Cão, Gato, Ovino, Caprino)', d: 'Une o nariz externo ao lábio superior com sulco mediano (filtro / philtrum) evidente. Epiderme sem glândulas (umedecida pelo ducto nasolacrimal).' },
          bov: { t: 'Planum nasolabiale (Bovino)', d: 'Amplo espelho nasal que se estende até o lábio superior; mantido úmido por numerosas glândulas seromucosas (foveolae) — foco em febre/desidratação.' },
          sui: { t: 'Planum rostrale (Suíno)', d: 'Disco plano queratinizado em forma de botão adaptado para fuçar, sustentado internamente por um osso ímpar exclusivo: o os rostrale!' },
          eq:  { t: 'Plano Cutâneo (Equino)', d: 'A pele pilosa comum não se modifica em plano glabro; narinas amplas e flexíveis (com divertículo nasal / falsa narina).' }
        };
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Porção Condutora 3D</span>
            <h3>Laringe, Anéis Traqueais, Brônquio Traqueal (Ru/Su) &amp; Planos Nasais</h3>
            <p>Explore as 4 cartilagens principais da laringe, os anéis em "C" e o famoso <strong>brônquio traqueal</strong> em 3D.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Estruturas em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Planos Nasais por Espécie (NAV)</div>
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button type="button" class="ag-chip active" data-pl="car">Cão/Gato/Ov</button>
                  <button type="button" class="ag-chip" data-pl="bov">Bovino</button>
                  <button type="button" class="ag-chip" data-pl="sui">Suíno</button>
                  <button type="button" class="ag-chip" data-pl="eq">Equino</button>
                </div>
                <div id="pl-info"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_respiratorio_sup', { distance: 5.8 }, 'Laringe + Traqueia + Brônquio Traqueal (Ru/Su) + Carina');
        bindHotspots(host, inst, RESP_SUP_PARTS, '#part-info', 'Observe em laranja o brônquio traqueal emergindo à direita acima da carina (ruminantes e suínos).');

        function drawPL() {
          host.querySelectorAll('[data-pl]').forEach(b => b.classList.toggle('active', b.dataset.pl === planoSp));
          const p = PLANOS[planoSp];
          host.querySelector('#pl-info').innerHTML = `<strong>${esc(p.t)}</strong><p style="margin:6px 0 0;font-size:.87rem;">${esc(p.d)}</p>`;
        }
        host.querySelectorAll('[data-pl]').forEach(b => b.addEventListener('click', () => { planoSp = b.dataset.pl; drawPL(); }));
        drawPL();
      }
    },
    {
      id: 'r_pulmoes',
      subject: 'resp',
      titulo: 'Lobação Pulmonar Comparada em 3D (Cão, Bovino, Equino, Suíno)',
      src: [
        { pdf: 'resp', page: 36 },
        { pdf: 'resp', page: 37 },
        { pdf: 'resp', page: 38 },
        { pdf: 'resp', page: 39 },
        { pdf: 'prat_drc', page: 23 }
      ],
      render: (host) => {
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Comparação entre Espécies</span>
            <h3>Quantos Lobos Tem Cada Pulmão? (Olho no Lobo Médio do Equino!)</h3>
            <p>Clique nos 4 quadrantes pulmonares em 3D ou destaque o <strong>lobo acessório</strong> e as <strong>fissuras</strong>.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Espécies &amp; Estruturas em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="table-wrap" style="margin-top:14px;">
                <table>
                  <thead><tr><th>Espécie</th><th>Pulmão Esq.</th><th>Pulmão Dir.</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Cão / Gato</strong></td><td>2 (Cranial [cr+cd], Caudal)</td><td>4 (Cran., Médio, Caud., Acess.)</td></tr>
                    <tr><td><strong>Bovino</strong></td><td>2 (Cranial [cr+cd], Caudal)</td><td>4 (Cran. [cr+cd], Médio, Caud., Acess.)</td></tr>
                    <tr><td><strong>Suíno</strong></td><td>2 (Cranial [cr+cd], Caudal)</td><td>4 (Cran., Médio, Caud., Acess.)</td></tr>
                    <tr><td><strong>Equino</strong></td><td>2 (Cranial, Caudal)</td><td><strong>3</strong> (Cran., Caud., Acess. — <strong>sem médio</strong>)</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_pulmoes_lobos', { distance: 6.4 }, 'Quadrantes 3D: Carnívoros, Bovino, Equino e Suíno');
        bindHotspots(host, inst, PULMAO_PARTS, '#part-info', 'Compare as fissuras profundas de carnívoros/bovino/suíno contra a superfície lisa sem lobo médio do equino.');
      }
    },
    {
      id: 'r_aves',
      subject: 'resp',
      titulo: 'Respiração das Aves 3D: Siringe, Pulmão Costal & 9 Sacos Aéreos',
      src: [
        { pdf: 'resp', page: 43 },
        { pdf: 'resp', page: 44 },
        { pdf: 'resp', page: 45 },
        { pdf: 'resp', page: 47 },
        { pdf: 'resp', page: 48 },
        { pdf: 'resp', page: 49 }
      ],
      render: (host) => {
        let step = 0;
        const CYCLE = [
          { t: '1ª Inspiração', d: 'Ar novo desce pela traqueia e vai principalmente para os sacos aéreos CAUDAIS (torácicos caudais e abdominais), sem troca gasosa.' },
          { t: '1ª Expiração', d: 'Sacos caudais se comprimem e empurram o ar fresco UNIDIRECIONALMENTE através dos parabrônquios pulmonares (onde ocorre a troca gasosa!).' },
          { t: '2ª Inspiração', d: 'O ar já usado nos pulmões passa para os sacos aéreos CRANIAIS (clavicular, cervicais, torácicos craniais), enquanto novo ar enche os caudais.' },
          { t: '2ª Expiração', d: 'Sacos craniais expulsam o ar pobre em O₂ pela traqueia para fora. Resultado: ar oxigenado circula nos pulmões na insp E na exp!' }
        ];
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Anatomia Aviária 3D</span>
            <h3>Sem Diafragma, Anéis Completos, Siringe e 9 Sacos Aéreos Pulsantes</h3>
            <p>Veja os 9 sacos aéreos pulsando em 3D, destaque a siringe e entenda o fluxo aéreo unidirecional em 2 respirações.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Estruturas da Ave em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Fluxo Unidirecional (2 Ciclos)</div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
                  <button type="button" class="button teal lab-mini-btn" id="ave-play">▶ Animar Fluxo</button>
                  ${CYCLE.map((c, i) => `<button type="button" class="ag-chip ${i === 0 ? 'active' : ''}" data-ac="${i}">${esc(c.t)}</button>`).join('')}
                </div>
                <div id="ave-flow-info"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_aves_resp', { distance: 5.8 }, 'Ave 3D · 1 Saco Clavicular ímpar + 4 pares = 9 sacos aéreos');
        bindHotspots(host, inst, AVES_RESP_PARTS, '#part-info', 'Os sacos aéreos funcionam como foles na cavidade celomática (sem diafragma) e comunicam com ossos pneumáticos.');

        function drawCycle() {
          if (!document.body.contains(host)) { clearActiveTimer(); return; }
          host.querySelectorAll('[data-ac]').forEach(b => b.classList.toggle('active', Number(b.dataset.ac) === step));
          const c = CYCLE[step];
          host.querySelector('#ave-flow-info').innerHTML = `<strong>${esc(c.t)}</strong><p style="margin:6px 0 0;font-size:.87rem;">${esc(c.d)}</p>`;
        }
        host.querySelectorAll('[data-ac]').forEach(b => b.addEventListener('click', () => {
          clearActiveTimer();
          step = Number(b.dataset.ac);
          drawCycle();
        }));
        host.querySelector('#ave-play').addEventListener('click', () => {
          clearActiveTimer();
          step = 0; drawCycle();
          activeTimer = setInterval(() => {
            if (!document.body.contains(host)) { clearActiveTimer(); return; }
            step = (step + 1) % CYCLE.length;
            drawCycle();
          }, 1800);
        });
        drawCycle();
      }
    },

    // ==================== 4. DIGESTÓRIO (4) ====================
    {
      id: 'd_oral_mono',
      subject: 'digest',
      titulo: 'Cavidade Oral, Esôfago & Estômago Monogástrico 3D',
      src: [
        { pdf: 'prat_drc', page: 3 },
        { pdf: 'prat_drc', page: 5 },
        { pdf: 'dig2', page: 9 },
        { pdf: 'dig2', page: 17 },
        { pdf: 'dig2', page: 22 },
        { pdf: 'dig2', page: 23 }
      ],
      render: (host) => {
        let sp = 'eq';
        const SP_INFO = {
          cao: { t: 'Cão & Gato (Simples 100% Glandular)', d: 'Toda a mucosa interna é glandular (cárdica, fúndica/propriamente dita e pilórica). Grande capacidade de distensão pós-prandial.' },
          sui: { t: 'Suíno (Composto)', d: 'Possui pequena área aglandular ao redor da cárdia, um diverticulum ventriculi à esquerda e torus pyloricus na região pilórica.' },
          eq:  { t: 'Equino (Composto · Margo Plicatus)', d: 'Volume relativamente pequeno; o margo plicatus separa nitidamente o saco cego esquerdo aglandular da porção glandular ventral.' }
        };
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Digestório Cranial &amp; Monogástricos</span>
            <h3>Pulvino Dentário, Esôfago Cervical (Esquerda!) &amp; Estômago 3D</h3>
            <p>Nos ruminantes, os incisivos superiores são substituídos pelo <strong>pulvino dentário</strong>; nos mamíferos, o esôfago cervical desvia à <strong>esquerda</strong> da traqueia.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Regiões Gástricas em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Mucosa Aglandular × Glandular por Espécie</div>
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button type="button" class="ag-chip active" data-ms="eq">Equino</button>
                  <button type="button" class="ag-chip" data-ms="sui">Suíno</button>
                  <button type="button" class="ag-chip" data-ms="cao">Cão &amp; Gato</button>
                </div>
                <div id="ms-info"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_estomago_mono', { distance: 5.8 }, 'Equino (topo) + Miniaturas Suíno (esq) e Cão (dir)');
        bindHotspots(host, inst, ESTOMAGO_MONO_PARTS, '#part-info', 'O margo plicatus (anel amarelo) separa o saco cego aglandular esbranquiçado do corpo glandular.');

        function drawMS() {
          host.querySelectorAll('[data-ms]').forEach(b => b.classList.toggle('active', b.dataset.ms === sp));
          const x = SP_INFO[sp];
          host.querySelector('#ms-info').innerHTML = `<strong>${esc(x.t)}</strong><p style="margin:6px 0 0;font-size:.87rem;">${esc(x.d)}</p>`;
        }
        host.querySelectorAll('[data-ms]').forEach(b => b.addEventListener('click', () => { sp = b.dataset.ms; drawMS(); }));
        drawMS();
      }
    },
    {
      id: 'd_ruminantes',
      subject: 'digest',
      titulo: 'Estômago Policavitário dos Ruminantes 3D (4 Câmaras)',
      src: [
        { pdf: 'dig2', page: 24 },
        { pdf: 'dig2', page: 25 },
        { pdf: 'dig2', page: 27 },
        { pdf: 'dig2', page: 28 },
        { pdf: 'dig2', page: 29 },
        { pdf: 'dig2', page: 30 }
      ],
      render: (host) => {
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Poligástricos em 3D</span>
            <h3>Rúmen (80%), Retículo (5%), Omaso (8%) &amp; Abomaso (7%)</h3>
            <p>Clique nas 4 câmaras e na <strong>goteira esofágica</strong> em 3D para revisar topografia, mucosa e correlações clínicas.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Câmaras em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-cards-3" style="margin-top:14px;">
                <div class="lab-mini-card"><strong>Rúmen (80%)</strong><p>Antímero esquerdo; papilas absorvem AGVs.</p></div>
                <div class="lab-mini-card"><strong>Retículo (5%)</strong><p>Favo de mel; próximo ao coração/diafragma.</p></div>
                <div class="lab-mini-card"><strong>Omaso (8%)</strong><p>Lâminas em livro; absorve água e sais.</p></div>
                <div class="lab-mini-card"><strong>Abomaso (7%)</strong><p>Única câmara glandular (HCl + enzimas).</p></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_estomago_rum', { distance: 5.8 }, 'Rúmen (verde) · Retículo (laranja) · Omaso (roxo) · Abomaso (vermelho)');
        bindHotspots(host, inst, ESTOMAGO_RUM_PARTS, '#part-info', 'Os 3 pré-estômagos têm mucosa aglandular queratinizada; apenas o abomaso realiza digestão química glandular.');
      }
    },
    {
      id: 'd_int_fig',
      subject: 'digest',
      titulo: 'Intestinos, Ceco Equino vs Cólon Espiral, Fígado & Veia Porta 3D',
      src: [
        { pdf: 'dig3', page: 14 },
        { pdf: 'dig3', page: 19 },
        { pdf: 'dig3', page: 21 },
        { pdf: 'dig3', page: 29 },
        { pdf: 'dig3', page: 30 },
        { pdf: 'dig3', page: 37 },
        { pdf: 'dig3', page: 46 }
      ],
      render: (host) => {
        let figSp = 'eq';
        const FIG_SP = {
          cao: { t: 'Cão (Carnívoros)', d: '6 divisões profundas (LLE, LME, Quadrado, LMD, LLD, Caudado com proc. caudado E proc. papilar). Vesícula biliar PRESENTE.' },
          sui: { t: 'Suíno', d: 'Profundamente lobado com septos conjuntivos espessos ("em paralelepípedo"). Proc. papilar AUSENTE/indistinto. Vesícula biliar PRESENTE.' },
          bov: { t: 'Bovino', d: 'Compacto, deslocado à direita pelo rúmen; proc. caudado grande (impressão renal); proc. papilar pequeno/rudimentar. Vesícula biliar PRESENTE.' },
          eq:  { t: 'Equino — PEGADINHA CLÁSSICA!', d: 'Lobo esquerdo dividido (LLE/LME), direito indiviso, proc. papilar AUSENTE e VESÍCULA BILIAR AUSENTE (fluxo biliar contínuo ao duodeno!).' }
        };
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Intestinos &amp; Glândulas Anexas 3D</span>
            <h3>Ceco em Vírgula vs Cólon Espiral, Fígado por Espécie &amp; Sistema Porta</h3>
            <p>Compare em 3D o <strong>ceco equino</strong> (esquerda), as <strong>alças do delgado</strong> (centro), o <strong>cólon espiral bovino</strong> (direita) e o <strong>fígado + veia porta</strong> (topo).</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Órgãos em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Fígado Comparado (Vesícula &amp; Proc. Papilar)</div>
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button type="button" class="ag-chip active" data-fs="eq">Equino</button>
                  <button type="button" class="ag-chip" data-fs="cao">Cão</button>
                  <button type="button" class="ag-chip" data-fs="sui">Suíno</button>
                  <button type="button" class="ag-chip" data-fs="bov">Bovino</button>
                </div>
                <div id="fs-info"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_intestino_figado', { distance: 6.2 }, 'Fígado + Veia Porta + Delgado + Ceco Equino + Cólon Espiral Bovino');
        bindHotspots(host, inst, INTESTINO_FIG_PARTS, '#part-info', 'Contraste o ceco equino (fermentação pós-gástrica) com o cólon espiral dos ruminantes.');

        function drawFS() {
          host.querySelectorAll('[data-fs]').forEach(b => b.classList.toggle('active', b.dataset.fs === figSp));
          const f = FIG_SP[figSp];
          host.querySelector('#fs-info').innerHTML = `<strong>${esc(f.t)}</strong><p style="margin:6px 0 0;font-size:.87rem;">${esc(f.d)}</p>`;
        }
        host.querySelectorAll('[data-fs]').forEach(b => b.addEventListener('click', () => { figSp = b.dataset.fs; drawFS(); }));
        drawFS();
      }
    },
    {
      id: 'd_aves',
      subject: 'digest',
      titulo: 'Digestório das Aves 3D: Inglúvio, Proventrículo, Moela & Cloaca',
      src: [
        { pdf: 'dig2', page: 36 },
        { pdf: 'dig2', page: 38 },
        { pdf: 'dig2', page: 41 },
        { pdf: 'dig2', page: 42 },
        { pdf: 'dig3', page: 48 },
        { pdf: 'dig3', page: 49 },
        { pdf: 'dig3', page: 50 }
      ],
      render: (host) => {
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Digestório Aviário 3D</span>
            <h3>Do Bico à Cloaca: Inglúvio à Direita, Membrana Coilina &amp; 3 Câmaras Cloacais</h3>
            <p>Clique em cada compartimento ao lado para acendê-lo no modelo 3D e revisar as diferenças entre aves granívoras e carnívoras.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Trajeto Digestório Aviário em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-callout" style="margin-top:14px;background:#fff7e5;border-color:#fde68a;">
                <strong>Vesícula Biliar em Aves:</strong> O fígado aviário tem 2 lobos; em <strong>psitacídeos e avestruzes</strong> a vesícula biliar geralmente está <strong>ausente</strong>!
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_aves_digest', { distance: 5.8 }, 'Bico → Esôfago/Inglúvio → Proventrículo → Moela → 2 Cecos → Cloaca');
        bindHotspots(host, inst, AVES_DIGEST_PARTS, '#part-info', 'A digestão química (proventrículo) antecede a trituração mecânica (moela com coilina); tudo termina na cloaca (coprodeu → urodeu → proctodeu).');
      }
    },

    // ==================== 5. URINÁRIO (3) ====================
    {
      id: 'u_rins',
      subject: 'uri',
      titulo: 'Rins Comparados 3D: Unipiramidal vs Multipiramidal & Topografia',
      src: [
        { pdf: 'lista_uc', page: 1 },
        { pdf: 'uri_macro', page: 5 },
        { pdf: 'uri_macro', page: 14 },
        { pdf: 'uri_macro', page: 15 },
        { pdf: 'uri_macro', page: 20 },
        { pdf: 'uri_macro', page: 21 },
        { pdf: 'uri_macro', page: 22 },
        { pdf: 'uri_macro', page: 23 }
      ],
      render: (host) => {
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Macroscopia Renal 3D</span>
            <h3>Os 4 Tipos de Rins Domésticos (Superfície, Pirâmides, Cálices e Pelve)</h3>
            <p>Os rins são órgãos <strong>retroperitoneais</strong> e, em quase todas as espécies, o <strong>rim direito é mais cranial</strong> (alojado na impressão renal do fígado) — <strong>exceto no suíno</strong>!</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Espécies em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="table-wrap" style="margin-top:14px;">
                <table>
                  <thead><tr><th>Espécie</th><th>Externa</th><th>Interna</th><th>Pelve Renal</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Cão / Gato</strong></td><td>Lisa (feijão)</td><td>Unipiramidal (crista)</td><td>Sim (recessos pélvicos)</td></tr>
                    <tr><td><strong>Equino</strong></td><td>Lisa (D coração)</td><td>Unipiramidal (crista)</td><td>Sim (2 recessos terminais)</td></tr>
                    <tr><td><strong>Suíno</strong></td><td>Lisa (achatado)</td><td>Multipiramidal (cálices)</td><td>Sim</td></tr>
                    <tr><td><strong>Bovino</strong></td><td><strong>Lobada</strong></td><td>Multipiramidal (cálices)</td><td><strong>NÃO possui!</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_rim_especies', { distance: 6.2 }, 'Cão/Gato (sup. esq) · Suíno (sup. dir) · Equino (inf. esq) · Bovino (inf. dir)');
        bindHotspots(host, inst, RIM_ESPECIES_PARTS, '#part-info', 'Clique em cada espécie para isolar sua morfologia externa e interna (cálices, pelve ou recessos).');
      }
    },
    {
      id: 'u_nefron',
      subject: 'uri',
      titulo: 'Néfron, Barreira de 3 Camadas, JGA & Bexiga 3D',
      src: [
        { pdf: 'uri_micro', page: 1 },
        { pdf: 'uri_micro', page: 3 },
        { pdf: 'uri_micro', page: 4 },
        { pdf: 'uri_micro', page: 5 },
        { pdf: 'uri_macro', page: 25 },
        { pdf: 'uri_macro', page: 27 },
        { pdf: 'uri_macro', page: 30 }
      ],
      render: (host) => {
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Microscopia &amp; Vias Excretoras 3D</span>
            <h3>Do Corpúsculo Renal ao Trígono Vesical (Passando pelo JGA)</h3>
            <p>Veja o néfron completo à esquerda e o ureter entrando obliquamente na bexiga à direita.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Componentes em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-cards-3" style="margin-top:14px;">
                <div class="lab-mini-card"><strong>Barreira (3 camadas)</strong><p>1. Endotélio fenestrado · 2. Membrana basal · 3. Podócitos (pedicelos).</p></div>
                <div class="lab-mini-card"><strong>Mácula Densa</strong><p>Células do TCD sensíveis a NaCl no filtrado.</p></div>
                <div class="lab-mini-card"><strong>Células JG</strong><p>M. liso da arteríola aferente → secretam <strong>renina</strong>.</p></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_nefron_bexiga', { distance: 6.2 }, 'Néfron + Aparelho Justaglomerular (esq) · Ureter Intramural + Bexiga (dir)');
        bindHotspots(host, inst, NEFRON_PARTS, '#part-info', 'A arteríola aferente entra mais calibrosa que a eferente, gerando pressão de filtração no glomérulo.');
      }
    },
    {
      id: 'u_vias',
      subject: 'uri',
      titulo: 'Ureteres, Bexiga (Ligamentos) & Uretra Feminina vs Masculina',
      src: [
        { pdf: 'uri_macro', page: 25 },
        { pdf: 'uri_macro', page: 28 },
        { pdf: 'uri_macro', page: 29 },
        { pdf: 'uri_macro', page: 31 },
        { pdf: 'uri_macro', page: 32 },
        { pdf: 'uri_macro', page: 33 }
      ],
      render: (host) => {
        let sex = 'fem';
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Vias Urinárias Comparadas</span>
            <h3>Sustentação Vesical, Irrigação e Diferenças Críticas da Uretra</h3>
            <p>Alterne entre fêmea e macho para comparar trajeto, função e relações anatômicas da uretra.</p>
          </div>
          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div class="lab-chip-grid" style="margin-bottom:12px;">
              <button type="button" class="ag-chip active" data-ux="fem">Uretra Feminina</button>
              <button type="button" class="ag-chip" data-ux="masc">Uretra Masculina</button>
            </div>
            <div id="ux-info"></div>
          </div>
          <div class="lab-cards-3">
            <div class="lab-mini-card"><strong>Ligamentos da Bexiga</strong><p>2 ligamentos laterais (contêm remanescentes das aa. umbilicais = ligg. redondos) + 1 ligamento mediano ventral.</p></div>
            <div class="lab-mini-card"><strong>Músculo Detrusor</strong><p>3 camadas de músculo liso que se contraem na micção sob comando parassimpático.</p></div>
            <div class="lab-mini-card"><strong>Irrigação Principal</strong><p>Artérias vesicais caudais (ramos da a. vaginal na fêmea ou a. prostática no macho).</p></div>
          </div>
        `;
        function drawUX() {
          host.querySelectorAll('[data-ux]').forEach(b => b.classList.toggle('active', b.dataset.ux === sex));
          host.querySelector('#ux-info').innerHTML = sex === 'fem'
            ? `<div class="lab-callout" style="border-left:4px solid #db2777;"><strong>Uretra Feminina — Exclusivamente Urinária</strong><p style="margin:6px 0 0;">Mais curta e larga, projeta-se ventralmente ao trato reprodutor no assoalho pélvico e abre-se pelo óstio uretral externo na junção entre <strong>vagina e vestíbulo</strong> (em vacas/porcas há o divertículo suburetral — cuidado ao sondar!).</p></div>`
            : `<div class="lab-callout" style="border-left:4px solid #2563eb;"><strong>Uretra Masculina — Urinária E Reprodutiva</strong><p style="margin:6px 0 0;">Estende-se do óstio uretral interno (colo da bexiga) até a extremidade do pênis, dividindo-se em <strong>parte pélvica</strong> (envolvida pela próstata e onde desembocam ductos deferentes e glândulas acessórias) e <strong>parte peniana</strong> (envolvida pelo corpo esponjoso).</p></div>`;
        }
        host.querySelectorAll('[data-ux]').forEach(b => b.addEventListener('click', () => { sex = b.dataset.ux; drawUX(); }));
        drawUX();
      }
    },

    // ==================== 6. GENITAL FEMININO (2) ====================
    {
      id: 'gf_ovario_utero',
      subject: 'gen_fem',
      titulo: 'Ovário (Inversão na Égua!), Tuba, Útero & Carúnculas 3D',
      src: [
        { pdf: 'gen_fem', page: 3 },
        { pdf: 'gen_fem', page: 9 },
        { pdf: 'gen_fem', page: 11 },
        { pdf: 'gen_fem', page: 13 },
        { pdf: 'gen_fem', page: 15 },
        { pdf: 'gen_fem', page: 17 }
      ],
      render: (host) => {
        let uSp = 'vaca';
        const U_SP = {
          vaca: { t: 'Vaca (Ruminantes)', d: 'Corpo curto, cornos longos em espiral ("chifre de carneiro"), cérvix com 3–4 anéis fibrosos e 70–120 carúnculas endometriais aglandulares.' },
          egua: { t: 'Égua', d: 'Ovário em feijão com MEDULA EXTERNA e CÓRTEX INTERNO (ovula só na fossa ovariana). Útero com corpo amplo, cornos em T/Y sem carúnculas (placenta difusa) e cérvix curta/macia.' },
          porca: { t: 'Porca', d: 'Ovários em cacho ("amora"); cornos uterinos MUITO longos e sinuosos semelhantes a alças intestinais; cérvix longa com coxins interdigitantes em espiral.' },
          cadela: { t: 'Cadela', d: 'Ovário protegido pela bolsa ovariana; cornos uterinos longos e retos em "V" convergindo para corpo curto.' }
        };
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Reprodutor Feminino 3D</span>
            <h3>Inversão Ovariana da Égua × Carúnculas da Vaca em 3D</h3>
            <p>O modelo 3D compara o <strong>ovário da égua</strong> (fossa côncava, à esquerda) com o <strong>ovário da vaca</strong> (folículos + corpo lúteo protruso, à direita), além de tubas, útero, carúnculas e ligamento largo.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Estruturas em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Comparador de Útero &amp; Ovário</div>
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button type="button" class="ag-chip active" data-us="vaca">Vaca</button>
                  <button type="button" class="ag-chip" data-us="egua">Égua</button>
                  <button type="button" class="ag-chip" data-us="porca">Porca</button>
                  <button type="button" class="ag-chip" data-us="cadela">Cadela</button>
                </div>
                <div id="us-info"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_genital_fem', { distance: 5.8 }, 'Ovário Égua (esq) vs Vaca (dir) · Tubas · Útero · Carúnculas · Cérvix');
        bindHotspots(host, inst, GEN_FEM_PARTS, '#part-info', 'Clique nos destaques para isolar a fossa ovariana da égua, as carúnculas em laranja ou as 3 porções do ligamento largo.');

        function drawUS() {
          host.querySelectorAll('[data-us]').forEach(b => b.classList.toggle('active', b.dataset.us === uSp));
          const x = U_SP[uSp];
          host.querySelector('#us-info').innerHTML = `<strong>${esc(x.t)}</strong><p style="margin:6px 0 0;font-size:.87rem;">${esc(x.d)}</p>`;
        }
        host.querySelectorAll('[data-us]').forEach(b => b.addEventListener('click', () => { uSp = b.dataset.us; drawUS(); }));
        drawUS();
      }
    },
    {
      id: 'gf_foliculos_mama',
      subject: 'gen_fem',
      titulo: 'Foliculogênese, Vagina/Vestíbulo & Glândula Mamária',
      src: [
        { pdf: 'gen_fem', page: 4 },
        { pdf: 'gen_fem', page: 7 },
        { pdf: 'gen_fem', page: 8 },
        { pdf: 'gen_fem', page: 18 },
        { pdf: 'gen_fem', page: 19 },
        { pdf: 'gen_fem', page: 22 },
        { pdf: 'gen_fem', page: 23 }
      ],
      render: (host) => {
        let fIdx = 0;
        const FOL = [
          { t: '1. Primordial', d: 'Oócito envolvido por camada única de células foliculares (granulosas) achatadas.' },
          { t: '2. Primário', d: 'Células foliculares tornam-se cúbicas (uma ou mais camadas).' },
          { t: '3. Secundário', d: 'Epitélio estratificado da granulosa + zona pelúcida glicoproteica + coroa radiada + início da teca e do antro.' },
          { t: '4. Terciário (De Graaf)', d: 'Antro amplo cheio de líquido folicular, cumulus oophorus bem formado, teca interna (andrógenos) e teca externa.' },
          { t: '5. Ovulação → Corpo Lúteo', d: 'Rompe-se o folículo → corpo hemorrágico → proliferação de granulosa e teca forma o Corpo Lúteo (progesterona) → regressão em corpo albicans.' }
        ];
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Ciclo Ovariano &amp; Anexos</span>
            <h3>Do Folículo Primordial ao Corpo Lúteo · Vestíbulo · Glândula Mamária</h3>
            <p>Clique nos estágios foliculares e revise a fronteira anatômica entre vagina e vestíbulo + estrutura da mama.</p>
          </div>
          <div class="lab-svg-box" style="margin-bottom:14px;">
            <div class="lab-subhead">Estágios do Desenvolvimento Folicular</div>
            <div class="lab-chip-grid" id="fol-btns" style="margin-bottom:10px;">
              ${FOL.map((f, i) => `<button type="button" class="ag-chip ${i === 0 ? 'active' : ''}" data-fl="${i}">${esc(f.t)}</button>`).join('')}
            </div>
            <div class="lab-cycle-track" id="fol-track"></div>
            <div class="lab-callout" id="fol-info" style="margin-top:12px;"></div>
          </div>
          <div class="lab-cards-3">
            <div class="lab-mini-card"><strong>Vagina vs Vestíbulo</strong><p>Vagina: do óstio uterino externo até o <strong>óstio externo da uretra</strong> (só reprodutivo). Vestíbulo: do óstio uretral à vulva (via urinária + reprodutiva, com glândulas vestibulares).</p></div>
            <div class="lab-mini-card"><strong>Ligamento Largo</strong><p><strong>Mesovário</strong> (ovário) + <strong>Mesossalpinge</strong> (tuba) + <strong>Mesométrio</strong> (útero), suspendendo o trato ao teto abdominal/pélvico.</p></div>
            <div class="lab-mini-card"><strong>Glândula Mamária</strong><p>Alvéolos secretam leite; <strong>células mioepiteliais</strong> (ocitocina) contraem e ejetam o leite para os ductos → cisterna glandular → cisterna papilar → óstio papilar.</p></div>
          </div>
        `;
        function drawFol() {
          host.querySelectorAll('#fol-btns .ag-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.fl) === fIdx));
          host.querySelector('#fol-track').innerHTML = FOL.map((f, i) => `
            <div class="lab-cycle-node ${i === fIdx ? 'active' : ''}">
              <div class="lab-cycle-num">${i + 1}</div>
              <strong>${esc(f.t.replace(/^\d+\.\s*/, ''))}</strong>
            </div>
          `).join('');
          host.querySelector('#fol-info').innerHTML = `<strong>${esc(FOL[fIdx].t)}</strong><p style="margin:6px 0 0;">${esc(FOL[fIdx].d)}</p>`;
        }
        host.querySelectorAll('#fol-btns .ag-chip').forEach(b => b.addEventListener('click', () => { fIdx = Number(b.dataset.fl); drawFol(); }));
        drawFol();
      }
    },

    // ==================== 7. GENITAL MASCULINO (2) ====================
    {
      id: 'gm_testiculo',
      subject: 'gen_masc',
      titulo: 'Descida Testicular, Termorregulação & Testículo 3D',
      src: [
        { pdf: 'gen_masc', page: 4 },
        { pdf: 'gen_masc', page: 5 },
        { pdf: 'gen_masc', page: 6 },
        { pdf: 'gen_masc', page: 10 },
        { pdf: 'gen_masc', page: 11 },
        { pdf: 'gen_masc', page: 12 },
        { pdf: 'gen_masc', page: 18 }
      ],
      render: (host) => {
        let descSp = 'cao';
        const DESC = {
          bov: 'Bovino: descida completa já aos 3,5 a 4 meses de GESTAÇÃO (nasce escrotal). Eixo testicular VERTICAL.',
          sui: 'Suíno: descida completa aos ~90 dias de GESTAÇÃO (nasce escrotal). Eixo inclinado em direção ao ânus.',
          eq:  'Equino: descida tardia entre 9 e 11 meses de GESTAÇÃO (ou perinatal). Eixo HORIZONTAL; alta taxa de criptorquidismo.',
          cao: 'Cão & Gato: descida PÓS-NATAL! Cão ~5–10 dias após o nascimento; Gato ~2–5 dias após o nascimento. Criptorquidia predispõe a sertolioma e seminoma!'
        };
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Testículo &amp; Cordão Espermático 3D</span>
            <h3>Gubernáculo, Plexo Pampiniforme, Barreira Hematotesticular &amp; Sertoli vs Leydig</h3>
            <p>A espermatogênese exige temperatura <strong>4 a 6 °C menor que a corpórea</strong> (~33 °C). Explore em 3D o testículo, epidídimo e funículo espermático.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Estruturas em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Cronologia da Descida Testicular &amp; Eixo</div>
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button type="button" class="ag-chip active" data-ds="cao">Cão &amp; Gato</button>
                  <button type="button" class="ag-chip" data-ds="eq">Equino</button>
                  <button type="button" class="ag-chip" data-ds="bov">Bovino</button>
                  <button type="button" class="ag-chip" data-ds="sui">Suíno</button>
                </div>
                <div id="ds-info"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_genital_masc', { distance: 6.0 }, 'Testículo + Epidídimo + Funículo + Glândulas + Pênis Comparado');
        bindHotspots(host, inst, GEN_MASC_PARTS, '#part-info', 'Veja à esquerda o testículo com septos/mediastino, o epidídimo em laranja e o plexo pampiniforme azul enrolado na artéria testicular.');

        function drawDS() {
          host.querySelectorAll('[data-ds]').forEach(b => b.classList.toggle('active', b.dataset.ds === descSp));
          host.querySelector('#ds-info').innerHTML = `<p style="margin:0;font-size:.87rem;">${esc(DESC[descSp])}</p>`;
        }
        host.querySelectorAll('[data-ds]').forEach(b => b.addEventListener('click', () => { descSp = b.dataset.ds; drawDS(); }));
        drawDS();
      }
    },
    {
      id: 'gm_penis_glandulas',
      subject: 'gen_masc',
      titulo: 'Pênis Fibroelástico vs Musculocavernoso & Glândulas Acessórias',
      src: [
        { pdf: 'gen_masc', page: 29 },
        { pdf: 'gen_masc', page: 35 },
        { pdf: 'gen_masc', page: 39 },
        { pdf: 'gen_masc', page: 40 },
        { pdf: 'gen_masc', page: 42 },
        { pdf: 'gen_masc', page: 43 },
        { ext: 'NAV 6ª ed. / König & Liebich' }
      ],
      render: (host) => {
        let glSp = 'cao';
        const GL_SP = {
          cao: 'CÃO: Possui apenas PRÓSTATA (volumosa) e AMPOLAS dos ductos deferentes. NÃO possui glândulas vesiculares nem bulbouretrais! Pênis musculocavernoso com os penis e bulbus glandis.',
          gato: 'GATO: Possui ampolas, próstata pequena e glândulas bulbouretrais grandes. NÃO possui glândulas vesiculares! Pênis musculocavernoso dirigido caudalmente com espículas andrógeno-dependentes.',
          touro: 'TOURO: Conjunto COMPLETO (ampolas, vesiculares firmes/lobuladas, próstata com corpo + pars disseminata, bulbouretrais pequenas). Pênis fibroelástico com flexura sigmoide e processo uretral.',
          garanhao: 'GARANHÃO: Conjunto COMPLETO (ampolas proeminentes, vesiculares piriformes, próstata bilobada sem parte disseminada, bulbouretrais). Pênis musculocavernoso sem flexura sigmoide.',
          varrao: 'VARRÃO: AMPOLAS AUSENTES/RUDIMENTARES! Vesiculares maciças, próstata (corpo pequeno + extensa pars disseminata) e bulbouretrais muito longas/cilíndricas. Pênis fibroelástico com ponta em saca-rolhas.'
        };
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Comparativo Masculino 3D</span>
            <h3>Tabela Viva das Glândulas Acessórias &amp; Tipos de Pênis em 3D</h3>
            <p>Clique nas espécies abaixo e destaque <strong>Glândulas Acessórias</strong> e <strong>Pênis Comparado</strong> no palco 3D.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Destaques em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Glândulas Acessórias por Espécie (Cai Muito!)</div>
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button type="button" class="ag-chip active" data-gl="cao">Cão</button>
                  <button type="button" class="ag-chip" data-gl="gato">Gato</button>
                  <button type="button" class="ag-chip" data-gl="touro">Touro</button>
                  <button type="button" class="ag-chip" data-gl="garanhao">Garanhão</button>
                  <button type="button" class="ag-chip" data-gl="varrao">Varrão</button>
                </div>
                <div id="gl-info"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_genital_masc', { distance: 6.0, highlight: 'penis_comparado' }, 'Roxo: Fibroelástico (flexura sigmoide) · Vermelho: Musculocavernoso');
        bindHotspots(host, inst, GEN_MASC_PARTS, '#part-info', 'Compare o pênis fibroelástico com flexura sigmoide em "S" ao lado do pênis musculocavernoso.');
        // Destaca inicialmente o pênis comparado para esta lição
        const penBtn = host.querySelector('#hotspot-btns [data-part="penis_comparado"]');
        if (penBtn) penBtn.click();

        function drawGL() {
          host.querySelectorAll('[data-gl]').forEach(b => b.classList.toggle('active', b.dataset.gl === glSp));
          host.querySelector('#gl-info').innerHTML = `<p style="margin:0;font-size:.87rem;">${esc(GL_SP[glSp])}</p>`;
        }
        host.querySelectorAll('[data-gl]').forEach(b => b.addEventListener('click', () => { glSp = b.dataset.gl; drawGL(); }));
        drawGL();
      }
    },

    // ==================== 8. OLHOS, ORELHA & PRÁTICA (3) ====================
    {
      id: 's_olhos',
      subject: 'sentidos',
      titulo: 'Bulbo do Olho 3D: 3 Túnicas, Tapetum Lucidum & Músculos',
      src: [
        { pdf: 'olhos', page: 2 },
        { pdf: 'olhos', page: 3 },
        { pdf: 'olhos', page: 4 },
        { pdf: 'olhos', page: 6 },
        { pdf: 'olhos', page: 7 },
        { pdf: 'olhos', page: 9 },
        { pdf: 'olhos', page: 10 }
      ],
      render: (host) => {
        let tapSp = 'pres';
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Órgão da Visão 3D</span>
            <h3>As 3 Túnicas Oculares, Câmaras, 3ª Pálpebra &amp; Tapetum Lucidum</h3>
            <p>Clique nas camadas oculares para acender a úvea com o tapete lúcido iridescente, o cristalino, a 3ª pálpebra e os músculos extrínsecos.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Camadas &amp; Anexos em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-svg-box" style="margin-top:14px;">
                <div class="lab-subhead">Presença do Tapetum Lucidum por Espécie</div>
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button type="button" class="ag-chip active" data-tp="pres">Presente (Cão, Gato, Bov, Eq)</button>
                  <button type="button" class="ag-chip" data-tp="aus">Ausente (Suínos e Aves)</button>
                </div>
                <div id="tp-info"></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_olho', { distance: 5.5 }, 'Bulbo do Olho 3D · Esclera/Córnea · Úvea/Tapete · Retina · Músculos');
        bindHotspots(host, inst, OLHO_PARTS, '#part-info', 'De fora para dentro: Túnica Fibrosa → Túnica Vasculosa (Úvea) → Túnica Interna (Retina).');

        function drawTP() {
          host.querySelectorAll('[data-tp]').forEach(b => b.classList.toggle('active', b.dataset.tp === tapSp));
          host.querySelector('#tp-info').innerHTML = tapSp === 'pres'
            ? `<p style="margin:0;font-size:.87rem;"><strong>Tapete Lúcido Presente:</strong> Camada refletora dorsal da coroide que devolve os fótons através da retina, amplificando a visão em baixa luminosidade ("brilho nos olhos" à noite).</p>`
            : `<p style="margin:0;font-size:.87rem;"><strong>Tapete Lúcido Ausente:</strong> <strong>Suínos</strong> (e primatas/humanos e maioria das <strong>aves</strong>) NÃO possuem tapetum lucidum na coroide.</p>`;
        }
        host.querySelectorAll('[data-tp]').forEach(b => b.addEventListener('click', () => { tapSp = b.dataset.tp; drawTP(); }));
        drawTP();
      }
    },
    {
      id: 's_orelha',
      subject: 'sentidos',
      titulo: 'Orelha 3D: Ossículos, Bolsas Guturais & Labirinto Vestibular',
      src: [
        { pdf: 'orelha', page: 2 },
        { pdf: 'orelha', page: 6 },
        { pdf: 'orelha', page: 8 },
        { pdf: 'orelha', page: 9 },
        { pdf: 'orelha', page: 10 },
        { pdf: 'orelha', page: 11 },
        { pdf: 'orelha', page: 12 }
      ],
      render: (host) => {
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Órgão Vestibulococlear 3D</span>
            <h3>Orelha Externa, Média (Ossículos + Guturais) e Interna (Audição + Equilíbrio)</h3>
            <p>Explore o trajeto completo da onda sonora até a cóclea e entenda as <strong>bolsas guturais dos equinos</strong>.</p>
          </div>
          <div class="lab-split">
            <div>
              <div id="stage-host"></div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-subhead">Estruturas em 3D</div>
              <div class="lab-chip-grid" id="hotspot-btns"></div>
              <div class="lab-cards-3" style="margin-top:14px;">
                <div class="lab-mini-card"><strong>Canais Semicirculares</strong><p>Detectam <strong>aceleração angular/rotacional</strong> (cristas ampulares).</p></div>
                <div class="lab-mini-card"><strong>Utrículo &amp; Sáculo</strong><p>Detectam <strong>aceleração linear e gravidade</strong> (máculas + otocônias).</p></div>
              </div>
            </div>
          </div>
        `;
        const inst = mount3DStage(host.querySelector('#stage-host'), 'm_orelha', { distance: 5.8 }, 'Pina/Meato → Martelo/Bigorna/Estribo → Bolsas Guturais → Cóclea + Vestíbulo');
        bindHotspots(host, inst, ORELHA_PARTS, '#part-info', 'A orelha média comunica-se com a nasofaringe pela tuba auditiva (e forma as bolsas guturais nos equinos).');
      }
    },
    {
      id: 's_pratica',
      subject: 'sentidos',
      titulo: 'Bancada Prática: "Identifique a Peça" (Roteiros FAM)',
      src: [
        { pdf: 'prat_drc', page: 30 },
        { pdf: 'prat_drc', page: 33 },
        { pdf: 'prat_drc', page: 35 },
        { pdf: 'prat_uri', page: 3 },
        { pdf: 'prat_uri', page: 4 },
        { pdf: 'prat_uri', page: 5 },
        { pdf: 'prat_uri', page: 7 }
      ],
      render: (host) => {
        let sysFilter = 'Todos';
        let idx = 0;
        let answered = {};
        let score = 0;

        function getList() {
          return sysFilter === 'Todos'
            ? PRACTICAL_BENCH
            : PRACTICAL_BENCH.filter(item => item.sistema === sysFilter);
        }

        function drawBench() {
          const list = getList();
          if (idx >= list.length) idx = 0;
          const cur = list[idx];
          const chosen = answered[cur.id];
          const doneCount = list.filter(x => answered[x.id] !== undefined).length;

          host.innerHTML = `
            <div class="lab-explainer">
              <span class="lab-badge">Simulador de Prova Prática</span>
              <h3>Bancada "Identifique a Peça &amp; a Espécie" (Estilo Aula Prática FAM)</h3>
              <p>Leia a descrição da peça como se estivesse na bancada do laboratório, identifique a estrutura ou espécie e receba feedback imediato com link do PDF!</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
              <div class="lab-chip-grid" id="pr-filters">
                ${['Todos', 'Cardiovascular', 'Respiratório', 'Digestório', 'Urinário', 'Genital Feminino', 'Genital Masculino'].map(s =>
                  `<button type="button" class="ag-chip ${s === sysFilter ? 'active' : ''}" data-psys="${esc(s)}">${esc(s)}</button>`
                ).join('')}
              </div>
              <span class="ag-tag ag-morfo">Peça ${idx + 1} / ${list.length} · Acertos: ${score}/${doneCount || 0}</span>
            </div>
            <div class="lab-svg-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <span class="ag-tag ag-geral">${esc(cur.sistema)}</span>
                <span class="ag-muted">Estação Prática #${idx + 1}</span>
              </div>
              <div class="q-context-box"><strong>Achado na peça:</strong> ${esc(cur.pista)}</div>
              <p style="font-weight:700;margin:0 0 10px;">${esc(cur.pergunta)}</p>
              <div class="ag-opts">
                ${cur.opts.map((op, oi) => {
                  let cls = '';
                  if (chosen !== undefined) {
                    if (oi === cur.ok) cls = 'correct';
                    else if (oi === chosen) cls = 'wrong';
                  }
                  return `<button type="button" class="ag-opt ${cls}" data-propt="${oi}" ${chosen !== undefined ? 'disabled' : ''}><strong>${String.fromCharCode(65 + oi)})</strong> <span>${esc(op)}</span></button>`;
                }).join('')}
              </div>
              ${chosen !== undefined ? `
                <div class="ag-fb show ${chosen === cur.ok ? 'ok' : 'err'}" role="status">
                  <strong>${chosen === cur.ok ? 'Peça identificada!' : 'Atenção na bancada:'}</strong> ${esc(cur.exp)}
                  ${renderSources([{ pdf: cur.pdf, page: cur.page }])}
                </div>
              ` : ''}
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;flex-wrap:wrap;">
                <div class="button-row">
                  <button type="button" class="button secondary mini" id="pr-prev" ${idx === 0 ? 'disabled' : ''}>← Peça Anterior</button>
                  <button type="button" class="button mini" id="pr-next" ${idx >= list.length - 1 ? 'disabled' : ''}>Próxima Peça →</button>
                </div>
                <button type="button" class="button secondary mini" id="pr-reset">Reiniciar Bancada</button>
              </div>
            </div>
          `;

          host.querySelectorAll('[data-psys]').forEach(b => b.addEventListener('click', () => {
            sysFilter = b.dataset.psys;
            idx = 0;
            drawBench();
          }));
          host.querySelectorAll('[data-propt]').forEach(b => b.addEventListener('click', () => {
            if (answered[cur.id] !== undefined) return;
            const ch = Number(b.dataset.propt);
            answered[cur.id] = ch;
            if (ch === cur.ok) score++;
            drawBench();
          }));
          const prev = host.querySelector('#pr-prev');
          if (prev) prev.addEventListener('click', () => { if (idx > 0) { idx--; drawBench(); } });
          const next = host.querySelector('#pr-next');
          if (next) next.addEventListener('click', () => { if (idx < list.length - 1) { idx++; drawBench(); } });
          const rst = host.querySelector('#pr-reset');
          if (rst) rst.addEventListener('click', () => { answered = {}; score = 0; idx = 0; drawBench(); });
        }

        drawBench();
      }
    }
  ];

  // -------------------- CONTROLADOR DO ESTÚDIO --------------------
  let currentSubject = 'histo';
  let currentLessonId = 'h_tecidos';
  let rootContainer = null;
  let appState = null;
  let appSave = null;

  function ensureChecks() {
    if (!appState) appState = { checks: {} };
    if (!appState.checks || typeof appState.checks !== 'object') appState.checks = {};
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
    if (global.Morfo3D && typeof global.Morfo3D.dispose === 'function') {
      global.Morfo3D.dispose();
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
            <h2 style="margin:0;">Estúdio Visual 3D de Morfologia &amp; Anatomia — 8 Sistemas</h2>
            <p class="ag-muted" style="margin:4px 0 0;">Comparadores diretos entre cão, gato, bovino, equino, suíno e aves — com 16 modelos 3D e links exatos para os 14 PDFs.</p>
          </div>
          <span class="ag-tag ag-morfo" id="morfo-total-pill">${totalDone} / ${LESSONS.length} lições entendidas (${totalPct}%)</span>
        </div>
        <div class="lab-subj-grid morfo-subj-grid">
          ${SUBJECTS.map(s => {
            const c = countDone(s.id);
            return `
              <button type="button" class="lab-subj-card ${s.id === currentSubject ? 'active' : ''}" data-subj="${esc(s.id)}">
                <div class="lab-hero-banner" style="background:linear-gradient(135deg, ${s.bg} 0%, #ffffff 100%);border-bottom:1px solid var(--line);">
                  <span class="lab-hero-icon" aria-hidden="true">${s.icon}</span>
                  <span class="ag-tag" data-subj-count="${esc(s.id)}" style="background:${s.bg};color:${s.cor};border:1px solid rgba(20,36,65,0.08);">${c.done}/${c.total}</span>
                </div>
                <div class="lab-subj-body">
                  <strong>${esc(s.nome)}</strong>
                  <p>${esc(s.subtitulo)}</p>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card ag-card">
        <div class="lab-lesson-nav" id="lesson-pills">
          ${subjLessons.map((l, i) => `
            <button type="button" class="lab-lesson-pill ${l.id === currentLessonId ? 'active' : ''} ${appState.checks[l.id] ? 'done' : ''}" data-lid="${esc(l.id)}">
              <span>${appState.checks[l.id] ? '✓ ' : `${i + 1}. `}${esc(l.titulo)}</span>
            </button>
          `).join('')}
        </div>
        <div id="lesson-src-top">${renderSources(curLesson.src)}</div>
        <div id="lesson-stage" style="margin-top:14px;"></div>
        <div id="lesson-src-bottom">${renderSources(curLesson.src)}</div>
        <div class="lab-lesson-footer">
          <button type="button" class="button ${isDone ? 'secondary' : 'teal'}" id="btn-mark-done">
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

    // Preserva o palco 3D sem destruir #lesson-stage ao marcar/desmarcar a lição!
    const markBtn = rootContainer.querySelector('#btn-mark-done');
    if (markBtn) {
      markBtn.addEventListener('click', () => {
        appState.checks[curLesson.id] = !appState.checks[curLesson.id];
        if (typeof appSave === 'function') appSave();
        const nowDone = !!appState.checks[curLesson.id];

        markBtn.className = 'button ' + (nowDone ? 'secondary' : 'teal');
        markBtn.textContent = nowDone
          ? '✓ Tópico marcado como entendido (clique para desmarcar)'
          : 'Entendi esse tópico ✓';

        const activePill = rootContainer.querySelector(`.lab-lesson-pill[data-lid="${curLesson.id}"]`);
        if (activePill) {
          activePill.classList.toggle('done', nowDone);
          const span = activePill.querySelector('span');
          if (span) span.textContent = `${nowDone ? '✓ ' : `${lessonIdx + 1}. `}${curLesson.titulo}`;
        }

        const subjCountEl = rootContainer.querySelector(`[data-subj-count="${currentSubject}"]`);
        if (subjCountEl) {
          const c = countDone(currentSubject);
          subjCountEl.textContent = `${c.done}/${c.total}`;
        }

        const totalPill = rootContainer.querySelector('#morfo-total-pill');
        if (totalPill) {
          const td = LESSONS.filter(l => appState.checks[l.id]).length;
          const tp = Math.round((td / LESSONS.length) * 100);
          totalPill.textContent = `${td} / ${LESSONS.length} lições entendidas (${tp}%)`;
        }
      });
    }

    const prevBtn = rootContainer.querySelector('#btn-prev-lesson');
    if (prevBtn) prevBtn.addEventListener('click', () => { currentLessonId = subjLessons[lessonIdx - 1].id; renderStudio(); });
    const nextBtn = rootContainer.querySelector('#btn-next-lesson');
    if (nextBtn) nextBtn.addEventListener('click', () => { currentLessonId = subjLessons[lessonIdx + 1].id; renderStudio(); });
  }

  function openLesson(idOrSubject) {
    let matched = false;
    if (idOrSubject) {
      const byLesson = LESSONS.find(l => l.id === idOrSubject);
      if (byLesson) {
        currentSubject = byLesson.subject;
        currentLessonId = byLesson.id;
        matched = true;
      } else {
        const bySubj = SUBJECTS.find(s => s.id === idOrSubject);
        if (bySubj) {
          currentSubject = bySubj.id;
          const first = LESSONS.find(l => l.subject === bySubj.id);
          if (first) currentLessonId = first.id;
          matched = true;
        }
      }
    }
    renderStudio();
    return matched;
  }

  function init(containerEl, state, saveFn, opts) {
    rootContainer = containerEl;
    appState = state || { checks: {} };
    appSave = saveFn || function () {};
    if (!opts || !opts.deferRender) {
      renderStudio();
    }
  }

  global.MorfoLabs = {
    init,
    renderStudio,
    openLesson,
    stopTimers: clearActiveTimer,
    LESSONS,
    SUBJECTS
  };
})(window);
