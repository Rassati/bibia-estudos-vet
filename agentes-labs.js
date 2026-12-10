(function (global) {
  'use strict';

  const SUBJECTS = [
    {
      id: 'bact',
      nome: 'Bacteriologia',
      cor: '#0284c7',
      bg: '#e0f2fe',
      img: 'img/hero-bacteriologia.jpg',
      subtitulo: 'Formas 3D, parede Gram+ vs Gram-, endotoxina, corantes e oxigênio',
      lema: 'Entenda como uma bactéria funciona por fora e por dentro.'
    },
    {
      id: 'mico',
      nome: 'Micologia',
      cor: '#b45309',
      bg: '#fef3c7',
      img: 'img/hero-micologia.jpg',
      subtitulo: 'Leveduras vs bolores em 3D, esporotricose, criptococose e dermatófitos',
      lema: 'Fungos parecem plantas no formato, mas por dentro lembram células animais.'
    },
    {
      id: 'viro',
      nome: 'Virologia',
      cor: '#7c3aed',
      bg: '#ede9fe',
      img: 'img/hero-virologia.svg',
      subtitulo: 'Vírus em 3D, invasão da célula em 6 passos, fagos e doenças vet',
      lema: 'Vírus é um pendrive genético que sequestra a fábrica da célula.'
    },
    {
      id: 'para',
      nome: 'Parasitologia',
      cor: '#15803d',
      bg: '#dcfce7',
      img: 'img/hero-parasitologia.jpg',
      subtitulo: 'Quem é quem e os 5 ciclos animados passo a passo (onde entra e onde sai)',
      lema: 'Cada parasita tem uma porta de entrada, um caminho e um culpado diferente.'
    }
  ];

  const BACT_SHAPES = [
    { key: 'diplococo', grupo: 'Cocos (bolinhas)', nome: 'Diplococo', analogia: '2 bolinhas grudadas em dupla', desc: 'Cocos são bactérias redondas. Quando se dividem e ficam em duplas, chamamos de diplococos.' },
    { key: 'estreptococo', grupo: 'Cocos (bolinhas)', nome: 'Estreptococo', analogia: 'Colar de pérolas em fila', desc: 'Dividem-se sempre no mesmo plano formando uma corrente. Exemplo famoso na prova: Streptococcus sp.' },
    { key: 'tetrade', grupo: 'Cocos (bolinhas)', nome: 'Tétrade', analogia: '4 bolinhas em quadrado (2×2)', desc: 'Dividem-se em dois planos perpendiculares formando bloquinhos achatados de 4 células.' },
    { key: 'sarcina', grupo: 'Cocos (bolinhas)', nome: 'Sarcina', analogia: 'Cubo mágico 3D com 8 bolinhas (2×2×2)', desc: 'Dividem-se em 3 planos formando um pacotinho cúbico fechado.' },
    { key: 'estafilococo', grupo: 'Cocos (bolinhas)', nome: 'Estafilococo', analogia: 'Cacho de uvas bagunçado (S. aureus)', desc: 'Dividem-se em vários planos aleatórios formando cachos. Exemplo clássico dos slides: Staphylococcus aureus.' },
    { key: 'bacilo', grupo: 'Bacilos (bastonetes)', nome: 'Bacilo isolado', analogia: 'Cápsula de remédio cilíndrica', desc: 'Bactéria em formato de bastão/cilindro sozinha.' },
    { key: 'diplobacilo', grupo: 'Bacilos (bastonetes)', nome: 'Diplobacilo', analogia: '2 cápsulas enfileiradas', desc: 'Dois bastonetes ligados pelas pontas após a divisão.' },
    { key: 'estreptobacilo', grupo: 'Bacilos (bastonetes)', nome: 'Estreptobacilo', analogia: 'Trem de salsichas (E. coli)', desc: 'Vários bacilos em corrente. Exemplo de bacilo nos slides: Escherichia coli.' },
    { key: 'cocobacilo', grupo: 'Bacilos (bastonetes)', nome: 'Cocobacilo', analogia: 'Tic-Tac bem gordinho e curto', desc: 'Um bacilo tão curtinho que quase parece uma bolinha (coco).' },
    { key: 'vibriao', grupo: 'Espirilos (espiraladas)', nome: 'Vibrião', analogia: 'Formato de vírgula ou bumerangue', desc: 'Bastão encurvado em forma de vírgula.' },
    { key: 'espirilo', grupo: 'Espirilos (espiraladas)', nome: 'Espirilo', analogia: 'Onda curta e rígida', desc: 'Corpo espiralado mais grosso e firme.' },
    { key: 'espiroqueta', grupo: 'Espirilos (espiraladas)', nome: 'Espiroqueta', analogia: 'Saca-rolha fininho (Leptospira)', desc: 'Espiral longa e bem enrolada que gira como saca-rolha. Exemplo dos slides: Leptospira interrogans.' }
  ];

  const BACT_PARTS = [
    { key: 'capsula', nome: 'Cápsula (Camada Mucosa)', resumo: 'Capa gosmenta de polissacarídeos por fora de tudo.', prova: 'Funciona como reservatório de água/nutrientes e dá resistência a biocidas (desinfetantes).' },
    { key: 'parede', nome: 'Parede Celular', resumo: 'Armadura rígida feita de rede de peptidoglicano.', prova: 'Mantém a forma da bactéria, impede que ela estoure e ajuda na capacidade de causar doença.' },
    { key: 'membrana', nome: 'Membrana Celular', resumo: 'Porteiro seletivo (bicamada de fosfolipídeos + proteínas).', prova: 'Controla o que entra/sai (difusão, osmose por aquaporinas, excreção de H+). É rompida por álcoois, amônio quaternário e polimixinas.' },
    { key: 'flagelo', nome: 'Flagelo', resumo: 'Motor/chicote longo para nadar (ex.: Helicobacter pylori).', prova: 'Confere movimento à célula e costuma ser maior que o corpo da bactéria. Nem todas possuem.' },
    { key: 'fimbrias', nome: 'Fímbrias ou Pili', resumo: 'Pelinhos de velcro para grudar (ex.: Neisseria gonorrhoeae).', prova: 'PEGADINHA CLÁSSICA: NÃO servem para movimento! Servem para adesão (ligante) às mucosas.' },
    { key: 'nucleoide', nome: 'Nucleoide (DNA)', resumo: 'Manual principal da bactéria solto no citoplasma (sem núcleo).', prova: 'Único cromossomo de DNA fita dupla circular (~1 mm), sem membrana envoltória.' },
    { key: 'plasmideo', nome: 'Plasmídeo', resumo: 'Mini-anel de DNA extra que se copia sozinho.', prova: 'DNA menor que o genômico, com autoduplicação independente; muito usado em engenharia genética / biotecnologia.' },
    { key: 'ribossomos', nome: 'Ribossomos (70S)', resumo: 'Fábricas de proteínas (subunidades 30S + 50S).', prova: 'Alvo de antibióticos: estreptomicina e gentamicina travam a 30S; eritromicina e cloranfenicol travam a 50S.' },
    { key: 'endosporo', nome: 'Endosporo', resumo: 'Cápsula de sobrevivência extrema (bunker interno).', prova: 'Feito por Gram+ (Clostridium: tétano/botulismo; Bacillus: antraz) quando faltam nutrientes. Capa externa de ácido dipicolínico + cálcio.' }
  ];

  const OX_GROUPS = [
    { key: 'aero_ob', nome: 'Aeróbios obrigatórios', ex: 'Bacillus anthracis', tubo: 'top', enz: 'Possui catalase e SOD', desc: 'Só vivem onde tem bastante oxigênio — crescem grudados no TOPO do tubo. Têm as duas enzimas (catalase + SOD) para limpar toxinas do O₂.' },
    { key: 'anaero_fac', nome: 'Anaeróbios facultativos', ex: 'Escherichia coli', tubo: 'fac', enz: 'Possui catalase e SOD', desc: 'Topam tudo! Crescem em todo o tubo, mas rendem MAIS no topo (onde há O₂). Têm catalase e SOD.' },
    { key: 'anaero_ob', nome: 'Anaeróbios obrigatórios', ex: 'Clostridium sp.', tubo: 'bottom', enz: 'NÃO possui catalase nem SOD', desc: 'O oxigênio é veneno para eles! Crescem só no FUNDO do tubo porque não têm catalase nem SOD.' },
    { key: 'aero_tol', nome: 'Anaeróbios aerotolerantes', ex: 'Streptococcus sp.', tubo: 'even', enz: 'Possui apenas SOD', desc: 'Não usam oxigênio para respirar, mas também não morrem com ele (têm SOD). Crescem por IGUAL no tubo inteiro.' },
    { key: 'micro', nome: 'Microaerófilos', ex: 'Campylobacter sp.', tubo: 'mid', enz: 'Enzimas para baixo O₂', desc: 'Precisam de um pouquinho só de oxigênio (muito O₂ queima eles). Ficam numa faixa no MEIO do tubo.' }
  ];

  const FUNGI_SUBST = [
    { esp: 'Penicillium sp.', sub: 'Penicilina', tipo: 'Antibiótico clássico' },
    { esp: 'Cephalosporium', sub: 'Cefalosporina', tipo: 'Antibiótico' },
    { esp: 'Aspergillus fumigatus', sub: 'Dictopiprazinas', tipo: 'Micotoxina / metabólito' },
    { esp: 'Penicillium griseofulvum', sub: 'Griseofulvina', tipo: 'Antifúngico' },
    { esp: 'Aspergillus nidulans', sub: 'Anidulafungina', tipo: 'Antifúngico (equinocandina)' }
  ];

  const FUNGI_7_TRIGGERS = [
    'Imunossupressão',
    'Terapia antibiótica prolongada (mata bactérias boas e sobra espaço pro fungo)',
    'Incompetência imunológica',
    'Envelhecimento e desnutrição',
    'Umidade persistente',
    'Exposição a grande quantidade fúngica',
    'Lesão tecidual (porta de entrada na pele/mucosa)'
  ];

  const VIRUS_FAMILIES = [
    { fam: 'Parvoviridae', tipo: 'DNA fita simples, NÃO envelopado', doenca: 'Parvovirose canina', foco: 'Cães · Gastroentérico', tag: 'Cães' },
    { fam: 'Adenoviridae', tipo: 'DNA fita dupla, NÃO envelopado', doenca: 'Hepatite infecciosa canina', foco: 'Cães · Fígado', tag: 'Cães' },
    { fam: 'Herpesviridae', tipo: 'DNA fita dupla, envelopado', doenca: 'Meningoencefalite bovina', foco: 'Grandes · Neurológico', tag: 'Grandes' },
    { fam: 'Caliciviridae', tipo: 'RNA fita simples +, NÃO envelopado', doenca: 'Calicivírus felino', foco: 'Gatos · Respiratório', tag: 'Gatos' },
    { fam: 'Coronaviridae', tipo: 'RNA fita simples +, envelopado', doenca: 'Peritonite Infecciosa Felina (PIF)', foco: 'Gatos · Sistêmico', tag: 'Gatos' },
    { fam: 'Rhabdoviridae', tipo: 'RNA fita simples -, projétil, envelopado', doenca: 'Raiva (gênero Lyssavirus)', foco: 'Zoonose · Neurológico', tag: 'Zoonoses' },
    { fam: 'Bunyaviridae', tipo: 'RNA fita simples -, segmentado, envelopado', doenca: 'Hantavirose ("Rantavirose" nos slides)', foco: 'Zoonose · Roedores / Cardiopulmonar', tag: 'Zoonoses' },
    { fam: 'Retroviridae', tipo: 'RNA que produz DNA (transcrição reversa)', doenca: 'CAE (caprina), FIV e FeLV (felinos)', foco: 'Gatos & Grandes', tag: 'Gatos' },
    { fam: 'Reoviridae', tipo: 'RNA fita dupla, NÃO envelopado', doenca: 'Gastroenterite (várias espécies)', foco: 'Várias espécies', tag: 'Cães' }
  ];

  const VIRUS_STEPS = [
    { n: 1, nome: 'Adsorção (Ancoragem)', desc: 'O vírus "encaixa a chave na fechadura": suas espículas ou proteínas do capsídeo grudam em receptores específicos da célula. É essa afinidade que decide quais células o vírus invade!' },
    { n: 2, nome: 'Penetração', desc: 'Hora de entrar: vírus não envelopados entram por endocitose (a célula engole o vírus); vírus envelopados podem fundir sua capa direto na membrana celular (fusão direta) ou entrar por endocitose.' },
    { n: 3, nome: 'Desnudamento (Descapsidação)', desc: 'O vírus tira o "casaco" (capsídeo) e solta seu material genético (DNA ou RNA) dentro da célula.' },
    { n: 4, nome: 'Biossíntese', desc: 'Sequestro total da fábrica! A célula hospedeira usa seu próprio ATP e ribossomos para transcrever, fabricar proteínas virais e copiar o genoma do vírus.' },
    { n: 5, nome: 'Montagem', desc: 'As peças novas (genomas + proteínas do capsídeo) se juntam formando vários vírus inteiros prontinhos.' },
    { n: 6, nome: 'Liberação', desc: 'Envelopado sai por BROTAMENTO (rouba um pedaço da membrana celular como capa sem estourar de cara). Não envelopado sai por RUPTURA DA MEMBRANA (lise celular — explode a célula!).' }
  ];

  const CYCLES = {
    ancylostoma: {
      titulo: 'Ancylostoma caninum (Nematelminto — verme cilíndrico)',
      infectante: 'Larva L3 (pele, oral, paratênicos ou leite)',
      diagnostico: 'Ovos nas fezes (período pré-patente: 15 a 18 dias)',
      pegadinha: 'Na cadela, L3 que chegam aos pulmões dormem nos músculos esqueléticos e acordam na prenhez, saindo no leite por ~3 semanas pós-parto (via TRANSMAMÁRIA)! Em humanos causa Larva Migrans Cutânea.',
      rotas: {
        pele: [
          { t: '1. L3 no ambiente', d: 'Os ovos saem nas fezes do cão e em 5–7 dias viram larvas L3 infectantes no solo.' },
          { t: '2. Penetração na pele', d: 'A L3 fura a pele do cão (ou é ingerida por via oral / hospedeiros paratênicos como roedores e répteis).' },
          { t: '3. Viagem ao pulmão (L4)', d: 'Pela circulação sanguínea a larva vai até os pulmões, vira L4 nos brônquios e sobe pela traqueia.' },
          { t: '4. Intestino delgado', d: 'O cão tosse e engole a larva; ela desce para o intestino delgado, vira adulta e bota ovos (15–18 dias).' }
        ],
        leite: [
          { t: '1. Chegada ao pulmão', d: 'Na fêmea adulta, parte das larvas L3 que atingem os pulmões NÃO vai para o intestino.' },
          { t: '2. Latência no músculo', d: 'Essas L3 migram para os músculos esqueléticos e ficam "dormindo" (latentes).' },
          { t: '3. Prenhez desperta as larvas', d: 'Quando a cadela fica prenhe, os hormônios reativam as L3 adormecidas.' },
          { t: '4. Via transmamária (~3 sem.)', d: 'As L3 saem pelo leite por cerca de 3 semanas após o parto, infectando filhotes recém-nascidos!' }
        ]
      }
    },
    dirofilaria: {
      titulo: 'Dirofilaria immitis ("Verme do Coração" — Nematelminto)',
      infectante: 'Larva L3 inoculada pela picada do mosquito',
      diagnostico: 'Microfilárias circulando no sangue periférico (cães e gatos)',
      pegadinha: 'No mosquito, a microfilária vira L1 e depois L3 dentro dos TÚBULOS DE MALPIGHI antes de migrar para a probóscide. Adultos vivem 5 a 10 anos no coração/artérias pulmonares.',
      steps: [
        { t: '1. Adultos no coração', d: 'Fêmeas (230–310 mm) e machos (120–190 mm) vivem de 5 a 10 anos no coração e artérias pulmonares do cão/gato.' },
        { t: '2. Microfilárias no sangue', d: 'As fêmeas produzem microfilárias que circulam no sangue periférico (é aqui que o veterinário fecha o diagnóstico na lâmina!).' },
        { t: '3. Mosquito (Túbulos de Malpighi)', d: 'O mosquito pica, ingere a microfilária e ela evolui para L1 e depois L3 nos túbulos de Malpighi.' },
        { t: '4. Nova picada infectante', d: 'A L3 migra para a cabeça/probóscide do mosquito e infecta outro cão, gato (ou acidentalmente humano, gerando lesão pulmonar).' }
      ]
    },
    fasciola: {
      titulo: 'Fasciola hepatica (Platelminto Trematóide — formato de folha)',
      infectante: 'Metacercária encistada em plantas aquáticas (ingestão)',
      diagnostico: 'Ovos não embrionados nas fezes; adultos nos ductos biliares',
      pegadinha: '1 caramujo infectado pode gerar MAIS DE 600 metacercárias! Longevidade: dura ANOS em ovinos não tratados, mas MENOS DE 1 ANO em bovinos.',
      steps: [
        { t: '1. Ovos na água (9 dias)', d: 'Ovos saem nas fezes do ruminante/humano e embrionam na água por cerca de 9 dias (22–26 °C), liberando o miracídio.' },
        { t: '2. Caramujo (fábrica >600×)', d: 'O miracídio penetra o caramujo e passa por esporocisto → rédia → cercária. Um único caramujo gera +600 metacercárias!' },
        { t: '3. Metacercária na planta', d: 'A cercária nada até plantas aquáticas e vira um cisto resistente (metacercária) — essa é a forma infectante.' },
        { t: '4. Ductos biliares', d: 'O boi/ovelha (ou humano) come a planta; o parasita desencista no duodeno e vai para os ductos biliares do fígado.' }
      ]
    },
    dipylidium: {
      titulo: 'Dipylidium caninum ("Verme da Pulga" — Platelminto Cestóide em fita)',
      infectante: 'Ingestão de pulga adulta contendo cisticercoide',
      diagnostico: 'Proglotes grávidas ("grãos de arroz") ou pacotes de ovos nas fezes',
      pegadinha: 'Quem come os ovos NÃO é a pulga adulta — é a LARVA da pulga! Na pulga o ovo/oncosfera vira cisticercoide. O cão (ou criança) se infecta engolindo a pulga adulta.',
      steps: [
        { t: '1. Adulto no intestino', d: 'O verme achatado em fita fixa seu escólex (com ventosas) no intestino delgado de cães, gatos (e humanos acidentais).' },
        { t: '2. Proglotes nas fezes', d: 'Pedaços cheios de ovos (proglotes grávidas, que parecem grãos de arroz) saem intactos nas fezes ou região perianal.' },
        { t: '3. Larva da pulga come', d: 'As proglotes se rompem e soltam pacotes de ovos (oncosferas), que são ingeridos pela LARVA da pulga no ambiente.' },
        { t: '4. Cisticercoide → Pulga → Cão', d: 'Dentro da pulga vira cisticercoide. Quando o cão se coça mordiscando e engole a pulga adulta, pega o verme.' }
      ]
    },
    giardia: {
      titulo: 'Giardia spp. (Protozoário — unicelular, zoonose)',
      infectante: 'Ingestão oral de cistos (água, alimentos, fezes — bastam 10 cistos!)',
      diagnostico: 'Cistos nas fezes (cão elimina ~10.000 cistos/g) ou trofozoíto',
      pegadinha: 'Só o CISTO sobrevive no ambiente! No estômago ocorre DESENCISTAMENTO (pH, temp., suco gástrico). Quem gruda no intestino e causa diarreia/sintomas é o TROFOZOÍTO.',
      steps: [
        { t: '1. Ingestão de cistos (10 já infectam)', d: 'O cão ou humano engole cistos na água, comida ou ambiente. Apenas 10 cistos já bastam para infectar (risco zoonótico!).' },
        { t: '2. Estômago: Desencistamento', d: 'O pH ácido, a temperatura e o suco gástrico do estômago abrem a casca do cisto e liberam os trofozoítos.' },
        { t: '3. Intestino: Trofozoíto (sintomas)', d: 'O trofozoíto adere à parede do intestino e é o responsável direto pelos sintomas clínicos.' },
        { t: '4. Encistamento e saída nas fezes', d: 'Sem estrutura de adesão, ele se fecha de novo em cisto e sai nas fezes (~10.000 cistos/g). Só o cisto sobrevive lá fora!' }
      ]
    }
  };

  const LESSONS = [
    // ==================== BACTERIOLOGIA (5) ====================
    {
      id: 'b_formas', subject: 'bact', titulo: 'Formas e Arranjos em 3D',
      src: [{ pdf: 'bact', page: 2 }, { pdf: 'bact', page: 3 }, { pdf: 'bact', page: 4 }, { pdf: 'bact', page: 5 }],
      render: (host) => {
        let cur = BACT_SHAPES[4];
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Pra quem não é de Vet</span>
            <h3>Bactérias têm 3 formatos básicos — e o "arranjo" é só como elas ficam grudadas depois de se dividir</h3>
            <p>Imagine bolinhas (<strong>Cocos</strong>), bastões/cápsulas de remédio (<strong>Bacilos</strong>) e molas/vírgulas (<strong>Espirilos</strong>). Clique em qualquer botão abaixo e gire o modelo 3D com o mouse ou com o dedo!</p>
          </div>
          <div class="lab-split">
            <div>
              <div class="lab-stage-wrap">
                <div class="lab-3d-canvas" id="stage-3d"></div>
                <div class="lab-3d-bar">
                  <span id="stage-label">Arraste para girar · Scroll para zoom</span>
                  <div class="button-row" style="gap:6px;">
                    <button class="button secondary lab-mini-btn" id="z-in">+</button>
                    <button class="button secondary lab-mini-btn" id="z-out">−</button>
                    <button class="button secondary lab-mini-btn" id="z-rst">Reset</button>
                  </div>
                </div>
              </div>
              <div class="lab-callout" id="shape-info" style="margin-top:12px;"></div>
            </div>
            <div>
              <div class="lab-group-btns" id="shape-btns"></div>
            </div>
          </div>
        `;
        const btns = host.querySelector('#shape-btns');
        const grupos = ['Cocos (bolinhas)', 'Bacilos (bastonetes)', 'Espirilos (espiraladas)'];
        btns.innerHTML = grupos.map(g => {
          const list = BACT_SHAPES.filter(s => s.grupo === g);
          return `<div class="lab-subhead">${g}</div><div class="lab-chip-grid">${list.map(s => `<button class="ag-chip ${s.key === cur.key ? 'active' : ''}" data-shape="${s.key}">${s.nome}</button>`).join('')}</div>`;
        }).join('');

        let inst = null;
        function selectShape(key) {
          cur = BACT_SHAPES.find(s => s.key === key);
          btns.querySelectorAll('.ag-chip').forEach(b => b.classList.toggle('active', b.dataset.shape === key));
          host.querySelector('#shape-info').innerHTML = `
            <strong>${cur.nome}</strong> · <em>Analogia: ${cur.analogia}</em>
            <p style="margin:6px 0 0;">${cur.desc}</p>
          `;
          inst = global.Agentes3D.mount(host.querySelector('#stage-3d'), key, { distance: 5.2 });
        }
        btns.querySelectorAll('.ag-chip').forEach(b => b.addEventListener('click', () => selectShape(b.dataset.shape)));
        host.querySelector('#z-in').addEventListener('click', () => inst && inst.zoom(-0.6));
        host.querySelector('#z-out').addEventListener('click', () => inst && inst.zoom(0.6));
        host.querySelector('#z-rst').addEventListener('click', () => inst && inst.resetView());
        selectShape(cur.key);
      }
    },
    {
      id: 'b_anatomia', subject: 'bact', titulo: 'Por Dentro da Bactéria em 3D',
      src: [{ pdf: 'bact', page: 6 }, { pdf: 'bact', page: 20 }, { pdf: 'bact', page: 24 }, { pdf: 'bact', page: 26 }],
      render: (host) => {
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Anatomia 3D Interativa</span>
            <h3>Explore cada peça da célula bacteriana</h3>
            <p>Clique nas peças ao lado para acender só aquela estrutura dentro da bactéria 3D e descobrir o que ela faz (e onde os antibióticos e desinfetantes atacam!).</p>
          </div>
          <div class="lab-split">
            <div>
              <div class="lab-stage-wrap">
                <div class="lab-3d-canvas" id="stage-3d"></div>
                <div class="lab-3d-bar">
                  <span>Arraste para girar · Clique nas peças ao lado</span>
                  <button class="button secondary lab-mini-btn" id="btn-all-parts">Ver tudo junto</button>
                </div>
              </div>
              <div class="lab-callout" id="part-info" style="margin-top:12px;">
                <strong>Visão geral da bactéria</strong>
                <p style="margin:6px 0 0;">Bactérias são procariontes: não têm núcleo nem organelas membranosas. Clique em qualquer peça ao lado para dar zoom mental nela.</p>
              </div>
            </div>
            <div class="lab-chip-grid" id="part-btns">
              ${BACT_PARTS.map(p => `<button class="ag-chip" data-part="${p.key}">${p.nome}</button>`).join('')}
            </div>
          </div>
        `;
        const inst = global.Agentes3D.mount(host.querySelector('#stage-3d'), 'bacteria_anatomia', { distance: 5.8 });
        const btns = host.querySelector('#part-btns');
        btns.querySelectorAll('.ag-chip').forEach(b => {
          b.addEventListener('click', () => {
            const k = b.dataset.part;
            btns.querySelectorAll('.ag-chip').forEach(x => x.classList.toggle('active', x.dataset.part === k));
            if (inst) inst.highlightPart(k);
            const p = BACT_PARTS.find(x => x.key === k);
            host.querySelector('#part-info').innerHTML = `
              <strong>${p.nome}</strong> — ${p.resumo}
              <p style="margin:6px 0 0;color:#0f5132;"><strong>Cai na prova:</strong> ${p.prova}</p>
            `;
          });
        });
        host.querySelector('#btn-all-parts').addEventListener('click', () => {
          btns.querySelectorAll('.ag-chip').forEach(x => x.classList.remove('active'));
          if (inst) inst.highlightPart('todas');
          host.querySelector('#part-info').innerHTML = '<strong>Visão geral da bactéria</strong><p style="margin:6px 0 0;">Todas as camadas visíveis ao mesmo tempo.</p>';
        });
      }
    },
    {
      id: 'b_paredes', subject: 'bact', titulo: 'Raio-X das 4 Paredes (+ Endotoxina)',
      src: [{ pdf: 'bact', page: 11 }, { pdf: 'bact', page: 15 }, { pdf: 'bact', page: 17 }, { pdf: 'bact', page: 18 }],
      render: (host) => {
        let wall = 'gram_neg';
        let dead = false;
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Tema #1 de Prova</span>
            <h3>As 4 "armaduras" das bactérias — e por que matar Gram-negativa pode dar choque</h3>
            <p>Alterne entre os 4 tipos de parede abaixo. Na <strong>Gram-negativa</strong>, aperte o botão vermelho para ver o que acontece quando ela morre no paciente!</p>
          </div>
          <div class="lab-chip-grid" id="wall-tabs" style="margin-bottom:14px;">
            <button class="ag-chip" data-wall="gram_pos">1. Gram-positiva (Armadura Grossa)</button>
            <button class="ag-chip active" data-wall="gram_neg">2. Gram-negativa (Duas Capas + LPS)</button>
            <button class="ag-chip" data-wall="myco">3. Mycoplasma (Sem Parede!)</button>
            <button class="ag-chip" data-wall="baar">4. Mycobacterium / BAAR (Cera de Ác. Micólico)</button>
          </div>
          <div id="wall-stage"></div>
        `;
        function drawWall() {
          const st = host.querySelector('#wall-stage');
          if (wall === 'gram_pos') {
            st.innerHTML = `
              <div class="lab-svg-box">
                <svg viewBox="0 0 640 220" width="100%" aria-label="Parede Gram-positiva">
                  <rect x="20" y="25" width="600" height="82" rx="10" fill="#7c3aed" opacity="0.9"/>
                  <text x="320" y="60" text-anchor="middle" fill="#fff" font-size="16" font-weight="700">PEPTIDOGLICANO ESPESSO (várias camadas)</text>
                  <text x="320" y="84" text-anchor="middle" fill="#ede9fe" font-size="13">Segura o corante roxo e aguenta pressão!</text>
                  <line x1="120" y1="20" x2="120" y2="125" stroke="#fbbf24" stroke-width="8" stroke-dasharray="10,5"/>
                  <line x1="510" y1="20" x2="510" y2="165" stroke="#f97316" stroke-width="8" stroke-dasharray="10,5"/>
                  <text x="120" y="16" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700">Ácido teicoico</text>
                  <text x="510" y="16" text-anchor="middle" fill="#c2410c" font-size="12" font-weight="700">Ácido lipoteicoico</text>
                  <rect x="20" y="114" width="600" height="18" rx="4" fill="#dbeafe"/>
                  <text x="320" y="127" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="700">Espaço periplasmático (enzimas + transporte)</text>
                  <rect x="20" y="138" width="600" height="36" rx="8" fill="#facc15"/>
                  <text x="320" y="161" text-anchor="middle" fill="#713f12" font-size="14" font-weight="700">Membrana Celular (Bicamada de Fosfolipídeos)</text>
                </svg>
              </div>
              <div class="lab-callout">
                <strong>Resumo fácil da Gram-positiva:</strong> Tem um "muro" bem grosso de <strong>peptidoglicano</strong> atravessado por <strong>ácido teicoico e ácido lipoteicoico</strong>. Não tem membrana externa! Por isso o álcool-acetona NÃO consegue lavar o corante roxo.
              </div>`;
          } else if (wall === 'gram_neg') {
            st.innerHTML = `
              <div class="lab-svg-box">
                <svg viewBox="0 0 640 245" width="100%" aria-label="Parede Gram-negativa">
                  ${dead ? `
                    <g opacity="0.95">
                      <circle cx="95" cy="36" r="11" fill="#dc2626"/><circle cx="195" cy="24" r="13" fill="#ef4444"/>
                      <circle cx="320" cy="20" r="14" fill="#dc2626"/><circle cx="445" cy="26" r="12" fill="#ef4444"/>
                      <circle cx="545" cy="34" r="11" fill="#dc2626"/>
                      <text x="320" y="54" text-anchor="middle" fill="#b91c1c" font-size="14" font-weight="800">LIPÍDEO A LIBERADO (ENDOTOXINA) → Febre · Vasodilatação · Choque · Coágulos!</text>
                    </g>
                  ` : `
                    <rect x="20" y="28" width="600" height="44" rx="8" fill="#ec4899"/>
                    <text x="320" y="48" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">MEMBRANA EXTERNA + LPS (Polissacarídeos + LIPÍDEO A)</text>
                    <text x="320" y="64" text-anchor="middle" fill="#fce7f3" font-size="12">Barra penicilina, lisozima, detergentes e sais biliares · Porinas deixam passar nutrientes (vit. B12, ferro, aa)</text>
                  `}
                  <rect x="20" y="84" width="600" height="24" rx="6" fill="#a855f7"/>
                  <text x="320" y="100" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">PEPTIDOGLICANO FINO (mais suscetível ao rompimento mecânico)</text>
                  <rect x="20" y="116" width="600" height="26" rx="6" fill="#dbeafe"/>
                  <text x="320" y="133" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">Espaço periplasmático + Lipoproteínas</text>
                  <rect x="20" y="150" width="600" height="36" rx="8" fill="#facc15"/>
                  <text x="320" y="173" text-anchor="middle" fill="#713f12" font-size="14" font-weight="700">Membrana Celular Interna (Fosfolipídeos)</text>
                </svg>
                <div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
                  <button class="button ${dead ? 'secondary' : 'danger'}" id="btn-kill-gn">${dead ? '↺ Restaurar Membrana Externa' : '💀 Simular Morte da Gram-negativa'}</button>
                  <span class="ag-muted">${dead ? 'Viu? Ao morrer, ela solta o Lipídeo A do LPS!' : 'Clique para ver o que o Lipídeo A faz quando a bactéria morre.'}</span>
                </div>
              </div>
              <div class="lab-callout">
                <strong>Pegadinha clássica da prova:</strong> A camada de peptidoglicano da Gram- é <strong>FINA</strong>, e por fora ela tem uma <strong>membrana externa com LPS e porinas</strong>. Quando morre, libera o <strong>Lipídeo A (endotoxina)</strong>, causando <strong>febre, dilatação de vasos sanguíneos, choque e coágulos sanguíneos</strong>.
              </div>`;
            st.querySelector('#btn-kill-gn').addEventListener('click', () => { dead = !dead; drawWall(); });
          } else if (wall === 'myco') {
            st.innerHTML = `
              <div class="lab-svg-box">
                <svg viewBox="0 0 640 190" width="100%" aria-label="Mycoplasma sem parede">
                  <rect x="40" y="30" width="560" height="32" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="6,6"/>
                  <text x="320" y="51" text-anchor="middle" fill="#64748b" font-size="13" font-weight="700">SEM PAREDE CELULAR! (Por isso antibiótico que ataca parede não funciona aqui)</text>
                  <rect x="40" y="80" width="560" height="65" rx="14" fill="#f59e0b"/>
                  <text x="320" y="108" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">MEMBRANA COM ESTERÓIS (ex.: COLESTEROL)</text>
                  <text x="320" y="130" text-anchor="middle" fill="#fef3c7" font-size="13">O colesterol deixa a membrana mais resistente mesmo sem parede</text>
                </svg>
              </div>
              <div class="lab-callout">
                <strong>Exemplo dos slides:</strong> <em>Mycoplasma</em> sp. (como <strong><em>Mycoplasma haemofelis</em></strong>). Não tem parede celular e usa <strong>esteróis (colesterol)</strong> na membrana para ficar firme.
              </div>`;
          } else {
            st.innerHTML = `
              <div class="lab-svg-box">
                <svg viewBox="0 0 640 215" width="100%" aria-label="Mycobacterium BAAR">
                  <rect x="30" y="20" width="580" height="32" rx="8" fill="#fed7aa"/>
                  <text x="320" y="41" text-anchor="middle" fill="#9a3412" font-size="13" font-weight="700">Cápsula de glicolipídios</text>
                  <rect x="30" y="60" width="580" height="48" rx="8" fill="#16a34a"/>
                  <text x="320" y="82" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">ÁCIDOS MICÓLICOS (Mycomembrana)</text>
                  <text x="320" y="99" text-anchor="middle" fill="#dcfce7" font-size="12">Camada de "cera" que barra a entrada de corantes comuns!</text>
                  <rect x="30" y="116" width="580" height="24" rx="6" fill="#cbd5e1"/>
                  <text x="320" y="132" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">Peptidoglicano + Arabinogalactana</text>
                  <rect x="30" y="148" width="580" height="32" rx="8" fill="#facc15"/>
                  <text x="320" y="169" text-anchor="middle" fill="#713f12" font-size="13" font-weight="700">Membrana citoplasmática</text>
                </svg>
              </div>
              <div class="lab-callout">
                <strong>BAAR (Bacilo Álcool-Ácido Resistente):</strong> <em>Mycobacterium</em> sp. (<em>M. tuberculosis, M. bovis, Complexo M. avium-intracellulare</em>). Tem <strong>ácidos micólicos</strong>, por isso precisa da coloração especial de <strong>Ziehl-Neelsen</strong>. Formas clínicas: tubérculos internos, nódulos cutâneos (lepromatosos) e formas subcutâneas disseminadas.
              </div>`;
          }
        }
        host.querySelectorAll('#wall-tabs .ag-chip').forEach(b => {
          b.addEventListener('click', () => {
            wall = b.dataset.wall;
            dead = false;
            host.querySelectorAll('#wall-tabs .ag-chip').forEach(x => x.classList.toggle('active', x.dataset.wall === wall));
            drawWall();
          });
        });
        drawWall();
      }
    },
    {
      id: 'b_gram', subject: 'bact', titulo: 'Bancada da Coloração de Gram (+ Ziehl-Neelsen)',
      src: [{ pdf: 'bact', page: 16 }, { pdf: 'bact', page: 18 }],
      render: (host) => {
        let step = 0;
        const STEPS = [
          { t: 'Lâmina sem corante', gp: '#cbd5e1', gn: '#cbd5e1', msg: 'As bactérias na lâmina estão transparentes. Clique no Passo 1 (Cristal Violeta) para começar!' },
          { t: '1. Cristal Violeta (1 min)', gp: '#6d28d9', gn: '#6d28d9', msg: 'Todas as bactérias (Gram+ e Gram-) ficam ROXAS com o corante primário.' },
          { t: '2. Lugol (1 min)', gp: '#4c1d95', gn: '#4c1d95', msg: 'O Lugol age como mordente (cola/fixa o cristal violeta lá dentro).' },
          { t: '3. Álcool-Acetona (gotejar)', gp: '#4c1d95', gn: '#f1f5f9', msg: 'A MÁGICA ACONTECE AQUI! Na Gram+ o muro grosso segura o roxo. Na Gram- o álcool rompe a camada de LPS e lava tudo — ela fica transparente de novo!' },
          { t: '4. Fucsina (30 s)', gp: '#4c1d95', gn: '#ec4899', msg: 'Resultado final: Gram+ continua ROXA e Gram- absorve a fucsina e fica ROSA!' }
        ];
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Simulador de Laboratório</span>
            <h3>Aplique os 4 reagentes na lâmina e veja por que cada bactéria muda de cor</h3>
            <p>Clique nos 4 frascos em ordem (com lavagem entre as etapas finais) para acompanhar o que acontece no microscópio.</p>
          </div>
          <div class="lab-chip-grid" id="gram-btns" style="margin-bottom:14px;">
            <button class="ag-chip active" data-gs="0">0. Início</button>
            <button class="ag-chip" data-gs="1">1. Cristal Violeta (1 min)</button>
            <button class="ag-chip" data-gs="2">2. Lugol (1 min)</button>
            <button class="ag-chip" data-gs="3">3. Álcool-Acetona (gotejar)</button>
            <button class="ag-chip" data-gs="4">4. Fucsina (30 s)</button>
          </div>
          <div class="lab-svg-box" id="gram-slide"></div>
          <div class="lab-callout" style="margin-top:12px;">
            <strong>E quando é BAAR (<em>Mycobacterium</em>)? Usa Ziehl-Neelsen!</strong>
            <p style="margin:6px 0 0;">Sequência de <strong>Ziehl-Neelsen</strong>: <strong>1) Fucsina de Ziehl + aquecimento</strong> (calor amolece a cera de ácidos micólicos) → <strong>2) Álcool-HCl</strong> (descora o resto, menos o BAAR) → <strong>3) Azul de metileno</strong> (fundo azul, BAAR fica rosa/vermelho).</p>
          </div>
        `;
        function drawGram() {
          const s = STEPS[step];
          host.querySelectorAll('#gram-btns .ag-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.gs) === step));
          host.querySelector('#gram-slide').innerHTML = `
            <svg viewBox="0 0 640 190" width="100%">
              <rect x="20" y="15" width="285" height="150" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
              <text x="162" y="38" text-anchor="middle" fill="#334155" font-size="14" font-weight="700">GRAM-POSITIVA (Cocos)</text>
              <circle cx="115" cy="95" r="18" fill="${s.gp}" stroke="#64748b"/><circle cx="145" cy="85" r="18" fill="${s.gp}" stroke="#64748b"/>
              <circle cx="170" cy="108" r="18" fill="${s.gp}" stroke="#64748b"/><circle cx="132" cy="118" r="18" fill="${s.gp}" stroke="#64748b"/>
              <circle cx="195" cy="88" r="18" fill="${s.gp}" stroke="#64748b"/>
              <rect x="335" y="15" width="285" height="150" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
              <text x="477" y="38" text-anchor="middle" fill="#334155" font-size="14" font-weight="700">GRAM-NEGATIVA (Bacilos)</text>
              <rect x="385" y="72" width="68" height="22" rx="11" fill="${s.gn}" stroke="#64748b" transform="rotate(-12 419 83)"/>
              <rect x="475" y="82" width="68" height="22" rx="11" fill="${s.gn}" stroke="#64748b" transform="rotate(18 509 93)"/>
              <rect x="420" y="114" width="68" height="22" rx="11" fill="${s.gn}" stroke="#64748b" transform="rotate(5 454 125)"/>
            </svg>
            <div style="margin-top:8px;font-weight:600;color:#1e293b;">${s.t}: <span style="font-weight:400;">${s.msg}</span></div>
          `;
        }
        host.querySelectorAll('#gram-btns .ag-chip').forEach(b => {
          b.addEventListener('click', () => { step = Number(b.dataset.gs); drawGram(); });
        });
        drawGram();
      }
    },
    {
      id: 'b_oxigenio', subject: 'bact', titulo: 'Tubos de Oxigênio + Plasmólise',
      src: [{ pdf: 'bact', page: 29 }, { pdf: 'bact', page: 31 }],
      render: (host) => {
        let curOx = OX_GROUPS[2];
        let salty = false;
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Simulador Visual</span>
            <h3>Onde a bactéria cresce no tubo de ensaio? E o que o sal faz com ela?</h3>
            <p>Clique nos 5 tubos para ver o nível de oxigênio favorito de cada grupo — e depois teste jogar sal no simulador de plasmólise logo abaixo.</p>
          </div>
          <div class="lab-ox-row" id="ox-tubes"></div>
          <div class="lab-callout" id="ox-info" style="margin-top:12px;"></div>
          <div class="lab-svg-box" id="plasmo-box" style="margin-top:16px;"></div>
        `;
        function drawOx() {
          host.querySelector('#ox-tubes').innerHTML = OX_GROUPS.map(g => {
            let dots = '';
            if (g.tubo === 'top') dots = '<circle cx="32" cy="30" r="3"/><circle cx="44" cy="34" r="3"/><circle cx="38" cy="25" r="3"/><circle cx="26" cy="35" r="3"/><circle cx="50" cy="28" r="3"/>';
            else if (g.tubo === 'fac') dots = '<circle cx="30" cy="28" r="3"/><circle cx="44" cy="30" r="3"/><circle cx="38" cy="36" r="3"/><circle cx="26" cy="34" r="3"/><circle cx="50" cy="32" r="3"/><circle cx="34" cy="60" r="2.3"/><circle cx="46" cy="82" r="2.3"/><circle cx="30" cy="105" r="2.3"/><circle cx="42" cy="122" r="2.3"/>';
            else if (g.tubo === 'bottom') dots = '<circle cx="30" cy="122" r="3"/><circle cx="42" cy="126" r="3"/><circle cx="49" cy="118" r="3"/><circle cx="35" cy="114" r="3"/>';
            else if (g.tubo === 'even') dots = '<circle cx="28" cy="32" r="2.7"/><circle cx="48" cy="40" r="2.7"/><circle cx="34" cy="62" r="2.7"/><circle cx="46" cy="82" r="2.7"/><circle cx="30" cy="100" r="2.7"/><circle cx="45" cy="120" r="2.7"/>';
            else dots = '<circle cx="28" cy="70" r="3"/><circle cx="38" cy="74" r="3"/><circle cx="48" cy="68" r="3"/><circle cx="34" cy="80" r="3"/><circle cx="44" cy="78" r="3"/>';
            return `
              <button class="lab-tube-btn ${g.key === curOx.key ? 'active' : ''}" data-ox="${g.key}">
                <svg viewBox="0 0 76 145" width="68" height="126">
                  <rect x="18" y="12" width="40" height="122" rx="18" fill="#fef3c7" stroke="#64748b" stroke-width="2.5"/>
                  <rect x="20" y="14" width="36" height="12" fill="#e0f2fe" opacity="0.6"/>
                  <g fill="#7c3aed">${dots}</g>
                </svg>
                <span>${g.nome}</span>
              </button>
            `;
          }).join('');
          host.querySelectorAll('[data-ox]').forEach(b => b.addEventListener('click', () => {
            curOx = OX_GROUPS.find(x => x.key === b.dataset.ox);
            drawOx();
          }));
          host.querySelector('#ox-info').innerHTML = `
            <strong>${curOx.nome}</strong> · Exemplo: <em>${curOx.ex}</em> · Enzimas: <strong>${curOx.enz}</strong>
            <p style="margin:6px 0 0;">${curOx.desc}</p>
          `;
        }
        function drawPlasmo() {
          host.querySelector('#plasmo-box').innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
              <strong>Simulador de Pressão Osmótica (Por que sal conserva alimentos?)</strong>
              <button class="button ${salty ? 'secondary' : ''}" id="btn-salt">${salty ? '↺ Voltar ao meio normal' : '🧂 Jogar Sal (Meio Hipertônico)'}</button>
            </div>
            <svg viewBox="0 0 640 135" width="100%">
              <rect x="15" y="12" width="610" height="110" rx="14" fill="${salty ? '#fef9c3' : '#e0f2fe'}" stroke="#94a3b8"/>
              <rect x="180" y="30" width="280" height="74" rx="37" fill="none" stroke="#f97316" stroke-width="5"/>
              ${salty
                ? `<rect x="215" y="46" width="210" height="42" rx="20" fill="#a855f7" opacity="0.85"/>
                   <text x="320" y="72" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">PLASMÓLISE (Citoplasma encolheu!)</text>
                   <text x="95" y="72" text-anchor="middle" fill="#b45309" font-size="13" font-weight="700">← H₂O saindo</text>
                   <text x="545" y="72" text-anchor="middle" fill="#b45309" font-size="13" font-weight="700">H₂O saindo →</text>`
                : `<rect x="186" y="36" width="268" height="62" rx="31" fill="#38bdf8" opacity="0.8"/>
                   <text x="320" y="72" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700">Célula normal (pH ideal: 6,5 a 7,5)</text>`
              }
            </svg>
            <p class="ag-muted" style="margin:8px 0 0;"><strong>Nutrientes químicos dos slides:</strong> Carbono (esqueleto), Nitrogênio (grupo amino/proteínas), Enxofre (aa sulfurados + vitaminas tiamina/biotina), Fósforo (DNA/RNA + fosfolipídeos) e Fatores orgânicos.</p>
          `;
          host.querySelector('#btn-salt').addEventListener('click', () => { salty = !salty; drawPlasmo(); });
        }
        drawOx();
        drawPlasmo();
      }
    },

    // ==================== MICOLOGIA (4) ====================
    {
      id: 'm_formas3d', subject: 'mico', titulo: 'Levedura vs Filamentoso em 3D',
      src: [{ pdf: 'mico', page: 6 }, { pdf: 'mico', page: 7 }, { pdf: 'mico', page: 9 }, { pdf: 'mico', page: 12 }],
      render: (host) => {
        const M_MODELS = [
          { key: 'levedura', nome: 'Levedura brotando', desc: 'Unicelular, oval, colônia cremosa/mucoide/pastosa. A bolinha menor nascendo em cima é a GÊMULA, separada pelo SEPTO. Reproduz por brotamento e fissão binária.' },
          { key: 'hifa_septada', nome: 'Hifa Septada', desc: 'Multicelular (bolor/cogumelo). Tubo dividido por "paredinhas" (septos) com núcleos separados em cada compartimento. Conjunto de hifas = MICÉLIO.' },
          { key: 'hifa_cenocitica', nome: 'Hifa Cenocítica', desc: 'Tubo contínuo SEM septos! Vários núcleos ficam soltos juntos no mesmo citoplasma.' },
          { key: 'conidios', nome: 'Conídios (Aspergillus)', desc: 'Reprodução ASSEXUADA com esporos externos em leque (conídios saindo de fiálides na ponta do conidióforo).' },
          { key: 'esporangiosporo', nome: 'Esporangiósporo (Rhizopus)', desc: 'Reprodução ASSEXUADA com esporos guardados DENTRO de uma bolsinha (esporângio). Sexuada forma zigósporos (ex.: R. nigricans).' }
        ];
        let cur = M_MODELS[0];
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Fungo em 3D</span>
            <h3>Levedura (bolinha cremosa) vs Bolor/Filamentoso (algodonoso com hifas)</h3>
            <p>A parede celular dos fungos tem <strong>oligossacarídeo, manoproteína, quitina e glucano</strong> — e o metabolismo deles é mais parecido com o das <strong>células animais</strong> do que com o das plantas!</p>
          </div>
          <div class="lab-split">
            <div>
              <div class="lab-stage-wrap">
                <div class="lab-3d-canvas" id="stage-3d"></div>
                <div class="lab-3d-bar"><span>Arraste para girar · Scroll para zoom</span></div>
              </div>
              <div class="lab-callout" id="mico-info" style="margin-top:12px;"></div>
            </div>
            <div class="lab-chip-grid" id="mico-btns">
              ${M_MODELS.map(m => `<button class="ag-chip ${m.key === cur.key ? 'active' : ''}" data-mm="${m.key}">${m.nome}</button>`).join('')}
            </div>
          </div>
        `;
        function selectM(key) {
          cur = M_MODELS.find(x => x.key === key);
          host.querySelectorAll('#mico-btns .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.mm === key));
          host.querySelector('#mico-info').innerHTML = `<strong>${cur.nome}</strong><p style="margin:6px 0 0;">${cur.desc}</p>`;
          global.Agentes3D.mount(host.querySelector('#stage-3d'), key, { distance: 5.2 });
        }
        host.querySelectorAll('#mico-btns .ag-chip').forEach(b => b.addEventListener('click', () => selectM(b.dataset.mm)));
        selectM(cur.key);
      }
    },
    {
      id: 'm_micoses', subject: 'mico', titulo: 'Micoses, 7 Gatilhos e Antibióticos dos Fungos',
      src: [{ pdf: 'mico', page: 14 }, { pdf: 'mico', page: 16 }, { pdf: 'mico', page: 17 }, { pdf: 'mico', page: 18 }],
      render: (host) => {
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Mapa Rápido</span>
            <h3>Onde os fungos atacam, o que abre a porta para eles e quais remédios eles mesmos fabricam</h3>
            <p>Fungos disputam território secretando antibióticos e micotoxinas (proteção do substrato). Veja os 3 níveis de micose e os 7 gatilhos:</p>
          </div>
          <div class="lab-cards-3">
            <div class="lab-mini-card" style="border-top:4px solid #f59e0b;">
              <strong>1. Superficiais e Cutâneas</strong>
              <p>Pele, estruturas queratinizadas (pelos/unhas) e mucosas.</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #ea580c;">
              <strong>2. Subcutâneas</strong>
              <p>Derme e tecidos subcutâneos (ex.: após trauma/espinho/arranhão).</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #dc2626;">
              <strong>3. Sistêmicas e Oportunistas</strong>
              <p>Trato digestório, respiratório e outros sistemas internos.</p>
            </div>
          </div>
          <div class="lab-callout" style="margin-top:14px;">
            <strong>7 Fatores que predispõem à invasão fúngica:</strong>
            <div class="lab-pill-wrap" style="margin-top:8px;">
              ${FUNGI_7_TRIGGERS.map((t, i) => `<span class="ag-tag ag-mico">${i + 1}. ${t}</span>`).join('')}
            </div>
          </div>
          <div class="lab-callout" style="margin-top:14px;background:#f8fafc;">
            <strong>Fábrica de Substâncias (Proteção do Substrato) + Fatores Físicos:</strong>
            <div class="lab-cards-3" style="margin-top:10px;">
              ${FUNGI_SUBST.map(s => `<div class="lab-mini-card"><em>${s.esp}</em><div style="font-size:1.03rem;font-weight:800;color:var(--blue);margin:3px 0;">→ ${s.sub}</div><span class="ag-muted">${s.tipo}</span></div>`).join('')}
            </div>
            <p class="ag-muted" style="margin:10px 0 0;"><strong>Fatores físicos:</strong> Sensíveis à luz solar (radiação UV). Temperatura: Psicrófilos (&le;20 °C), Mesófilos (15–40 °C), Termófilos (&ge;20 °C). pH: bolores (2 a 11) e leveduras (2 a 8).</p>
          </div>
        `;
      }
    },
    {
      id: 'm_sporothrix', subject: 'mico', titulo: 'Termômetro Vivo: Sporothrix schenckii',
      src: [{ pdf: 'mico', page: 25 }, { pdf: 'mico', page: 26 }],
      render: (host) => {
        let temp = 27;
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Fungo Dimórfico + Zoonose</span>
            <h3>Arraste o termômetro: como o Sporothrix muda de forma entre o ambiente e o gato!</h3>
            <p>"Dimórfico" significa ter <strong>duas formas</strong>. No mato/espinho/madeira (25–30 °C) ele é bolor filamentoso. Quando entra no corpo do gato ou humano (37 °C), vira levedura!</p>
          </div>
          <div class="lab-svg-box">
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px;">
              <label for="sporo-slider" style="font-weight:700;">Temperatura: <span id="sporo-temp" style="color:var(--blue);font-size:1.15rem;">27 °C</span></label>
              <input id="sporo-slider" type="range" min="25" max="37" value="27" style="flex:1;min-width:180px;accent-color:var(--teal);" />
              <button class="button secondary lab-mini-btn" id="sporo-env">Ambiente (27 °C)</button>
              <button class="button lab-mini-btn" id="sporo-body">Corpo (37 °C)</button>
            </div>
            <div id="sporo-view"></div>
          </div>
          <div class="lab-callout" style="margin-top:12px;">
            <strong>Resumo de prova (<em>Sporothrix schenckii</em>):</strong>
            <ul style="margin:6px 0 0;padding-left:18px;">
              <li>Habitat: vegetação morta e em decomposição (espinhos, flores, madeiras, feno) em regiões úmidas.</li>
              <li>Transmissão: <strong>inoculação direta</strong> por arranhaduras, mordedura ou pequenos traumas.</li>
              <li><strong>Felinos</strong> têm papel epidemiológico central na propagação — e é <strong>ZOONOSE</strong>!</li>
            </ul>
          </div>
        `;
        const slider = host.querySelector('#sporo-slider');
        function drawSporo() {
          host.querySelector('#sporo-temp').textContent = temp + ' °C';
          slider.value = temp;
          const isBody = temp >= 34;
          host.querySelector('#sporo-view').innerHTML = `
            <svg viewBox="0 0 640 165" width="100%">
              <rect x="10" y="10" width="620" height="145" rx="14" fill="${isBody ? '#fff1f2' : '#ecfdf5'}" stroke="${isBody ? '#fda4af' : '#6ee7b7'}"/>
              ${isBody ? `
                <ellipse cx="140" cy="82" rx="34" ry="18" fill="#7c3aed" opacity="0.85" transform="rotate(-15 140 82)"/>
                <ellipse cx="205" cy="70" rx="28" ry="15" fill="#8b5cf6" opacity="0.85" transform="rotate(20 205 70)"/>
                <ellipse cx="170" cy="112" rx="30" ry="14" fill="#a855f7" opacity="0.85"/>
                <text x="415" y="65" text-anchor="middle" fill="#9f1239" font-size="17" font-weight="800">FORMA LEVEDURIFORME (37 °C)</text>
                <text x="415" y="90" text-anchor="middle" fill="#be123c" font-size="13">No corpo do gato/humano — lesões ulceradas</text>
                <text x="415" y="114" text-anchor="middle" fill="#881337" font-size="12" font-weight="700">Transmissão por arranhadura / mordedura (ZOONOSE)</text>
              ` : `
                <path d="M50 110 Q120 45 210 95 T265 65" fill="none" stroke="#059669" stroke-width="6" stroke-linecap="round"/>
                <path d="M120 75 L155 40" fill="none" stroke="#059669" stroke-width="5" stroke-linecap="round"/>
                <circle cx="155" cy="36" r="7" fill="#f59e0b"/><circle cx="144" cy="43" r="6" fill="#f59e0b"/><circle cx="166" cy="44" r="6" fill="#f59e0b"/>
                <text x="430" y="65" text-anchor="middle" fill="#065f46" font-size="17" font-weight="800">FORMA FILAMENTOSA (25–30 °C)</text>
                <text x="430" y="90" text-anchor="middle" fill="#047857" font-size="13">No meio ambiente: espinhos, madeiras, feno, solo</text>
                <text x="430" y="114" text-anchor="middle" fill="#064e3b" font-size="12">Entra por pequenos traumas na pele</text>
              `}
            </svg>
          `;
        }
        slider.addEventListener('input', () => { temp = Number(slider.value); drawSporo(); });
        host.querySelector('#sporo-env').addEventListener('click', () => { temp = 27; drawSporo(); });
        host.querySelector('#sporo-body').addEventListener('click', () => { temp = 37; drawSporo(); });
        drawSporo();
      }
    },
    {
      id: 'm_outros3', subject: 'mico', titulo: 'Dermatófitos, Malassezia e Cryptococcus',
      src: [{ pdf: 'mico', page: 19 }, { pdf: 'mico', page: 21 }, { pdf: 'mico', page: 23 }],
      render: (host) => {
        let tab = 'dermato';
        let dStep = 0;
        let malHot = false;
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">3 Vilões Fúngicos</span>
            <h3>Compare visualmente quem come pelo, quem dá otite e quem vem das fezes de pombo</h3>
          </div>
          <div class="lab-chip-grid" id="f3-tabs" style="margin-bottom:14px;">
            <button class="ag-chip active" data-f3="dermato">1. Dermatófitos (Microsporum / Trichophyton)</button>
            <button class="ag-chip" data-f3="malassezia">2. Malassezia pachydermatis</button>
            <button class="ag-chip" data-f3="crypto">3. Cryptococcus neoformans</button>
          </div>
          <div id="f3-stage"></div>
        `;
        function drawF3() {
          const st = host.querySelector('#f3-stage');
          if (tab === 'dermato') {
            const D_STEPS = [
              '1. O fungo filamentoso queratinófilo (Microsporum ou Trichophyton) encosta na pele e começa a digerir a queratina do talo e folículo piloso.',
              '2. O pelo fica cheio de ARTRÓSPOROS por dentro e muito fragilizado.',
              '3. O pelo se rompe com facilidade e espalha os esporos pelo sofá, cama e chão — onde ficam VIÁVEIS POR MESES!'
            ];
            st.innerHTML = `
              <div class="lab-svg-box">
                <div class="lab-chip-grid" style="margin-bottom:10px;">
                  <button class="ag-chip ${dStep === 0 ? 'active' : ''}" data-ds="0">Passo 1: Invade folículo</button>
                  <button class="ag-chip ${dStep === 1 ? 'active' : ''}" data-ds="1">Passo 2: Enche de artrósporos</button>
                  <button class="ag-chip ${dStep === 2 ? 'active' : ''}" data-ds="2">Passo 3: Quebra e contamina</button>
                </div>
                <svg viewBox="0 0 640 155" width="100%">
                  <rect x="20" y="95" width="600" height="45" rx="8" fill="#fed7aa"/>
                  <text x="80" y="122" fill="#9a3412" font-size="13" font-weight="700">Pele + Folículo</text>
                  <rect x="295" y="${dStep === 2 ? '58' : '15'}" width="24" height="${dStep === 2 ? '70' : '115'}" rx="8" fill="#78350f"/>
                  ${dStep >= 1 ? '<circle cx="307" cy="70" r="5" fill="#fde047"/><circle cx="307" cy="84" r="5" fill="#fde047"/><circle cx="307" cy="98" r="5" fill="#fde047"/>' : ''}
                  ${dStep === 2 ? '<circle cx="240" cy="40" r="6" fill="#fde047" stroke="#ca8a04"/><circle cx="370" cy="35" r="6" fill="#fde047" stroke="#ca8a04"/><circle cx="420" cy="60" r="6" fill="#fde047" stroke="#ca8a04"/><text x="480" y="50" fill="#b45309" font-size="13" font-weight="700">Viáveis por MESES!</text>' : ''}
                </svg>
                <p style="margin:8px 0 0;">${D_STEPS[dStep]}</p>
              </div>
              <div class="lab-callout">
                <strong>3 gêneros anamórficos dos slides:</strong> <em>Microsporum</em> sp., <em>Trichophyton</em> sp. e <em>Epidermophyton</em> sp. (esse último é de <strong>medicina humana</strong>!).
              </div>`;
            st.querySelectorAll('[data-ds]').forEach(b => b.addEventListener('click', () => { dStep = Number(b.dataset.ds); drawF3(); }));
          } else if (tab === 'malassezia') {
            st.innerHTML = `
              <div class="lab-svg-box">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
                  <strong>Zonas com muitas glândulas sebáceas (comensal normal):</strong>
                  <button class="button ${malHot ? 'secondary' : ''}" id="btn-mal-hot">${malHot ? '↺ Voltar ao normal' : '🌡️ Simular Umidade + Calor + pH alterado'}</button>
                </div>
                <svg viewBox="0 0 640 165" width="100%">
                  <rect x="20" y="18" width="140" height="125" rx="14" fill="${malHot ? '#fee2e2' : '#f1f5f9'}" stroke="${malHot ? '#ef4444' : '#cbd5e1'}"/>
                  <text x="90" y="55" text-anchor="middle" font-size="28">👂</text>
                  <text x="90" y="88" text-anchor="middle" font-size="13" font-weight="700">Conduto Auditivo</text>
                  <text x="90" y="108" text-anchor="middle" font-size="11" fill="#64748b">${malHot ? 'OTITE EXTERNA!' : 'Normal em baixa qtd'}</text>
                  <rect x="175" y="18" width="140" height="125" rx="14" fill="${malHot ? '#fee2e2' : '#f1f5f9'}" stroke="${malHot ? '#ef4444' : '#cbd5e1'}"/>
                  <text x="245" y="55" text-anchor="middle" font-size="28">👄</text>
                  <text x="245" y="88" text-anchor="middle" font-size="13" font-weight="700">Lábios / Dobras</text>
                  <text x="245" y="108" text-anchor="middle" font-size="11" fill="#64748b">${malHot ? 'DERMATITE!' : 'Comensal'}</text>
                  <rect x="330" y="18" width="140" height="125" rx="14" fill="${malHot ? '#fee2e2' : '#f1f5f9'}" stroke="${malHot ? '#ef4444' : '#cbd5e1'}"/>
                  <text x="400" y="55" text-anchor="middle" font-size="28">🐾</text>
                  <text x="400" y="88" text-anchor="middle" font-size="13" font-weight="700">Interdígito (patas)</text>
                  <text x="400" y="108" text-anchor="middle" font-size="11" fill="#64748b">${malHot ? 'Lambi / inflamou!' : 'Comensal'}</text>
                  <rect x="485" y="18" width="140" height="125" rx="14" fill="${malHot ? '#fee2e2' : '#f1f5f9'}" stroke="${malHot ? '#ef4444' : '#cbd5e1'}"/>
                  <text x="555" y="55" text-anchor="middle" font-size="28">🐕</text>
                  <text x="555" y="88" text-anchor="middle" font-size="13" font-weight="700">Região Anal</text>
                  <text x="555" y="108" text-anchor="middle" font-size="11" fill="#64748b">${malHot ? 'Proliferou!' : 'Comensal'}</text>
                </svg>
              </div>
              <div class="lab-callout">
                <strong><em>Malassezia pachydermatis</em>:</strong> Levedura redonda/oval de compartimento único. Vive normalmente na pele de mamíferos e aves; vira problema como agente <strong>secundário e oportunista</strong> quando mudam <strong>pH, umidade e temperatura</strong>.
              </div>`;
            st.querySelector('#btn-mal-hot').addEventListener('click', () => { malHot = !malHot; drawF3(); });
          } else {
            st.innerHTML = `
              <div class="lab-svg-box">
                <svg viewBox="0 0 640 155" width="100%">
                  <rect x="15" y="20" width="175" height="115" rx="12" fill="#f1f5f9" stroke="#cbd5e1"/>
                  <text x="102" y="56" text-anchor="middle" font-size="28">🕊️💩</text>
                  <text x="102" y="88" text-anchor="middle" font-size="13" font-weight="700">Fezes de pombos/aves</text>
                  <text x="102" y="110" text-anchor="middle" font-size="11" fill="#475569">Aves excretam sem adoecer</text>
                  <text x="212" y="82" font-size="24" fill="#3b82f6">→</text>
                  <rect x="240" y="20" width="165" height="115" rx="12" fill="#e0f2fe" stroke="#7dd3fc"/>
                  <text x="322" y="56" text-anchor="middle" font-size="28">🌬️👃</text>
                  <text x="322" y="88" text-anchor="middle" font-size="13" font-weight="700">Inalação</text>
                  <text x="322" y="110" text-anchor="middle" font-size="11" fill="#0369a1">Entra pelas vias aéreas</text>
                  <text x="425" y="82" font-size="24" fill="#3b82f6">→</text>
                  <rect x="450" y="20" width="175" height="115" rx="12" fill="#ede9fe" stroke="#c4b5fd"/>
                  <text x="537" y="56" text-anchor="middle" font-size="28">🛡️</text>
                  <text x="537" y="88" text-anchor="middle" font-size="13" font-weight="700">Cápsula Antifagocítica</text>
                  <text x="537" y="110" text-anchor="middle" font-size="11" fill="#5b21b6">+ cresce em temp. corpórea</text>
                </svg>
              </div>
              <div class="lab-cards-3" style="margin-top:12px;">
                <div class="lab-mini-card"><strong>Felinos</strong><p>Infecções respiratórias, cutâneas, nervosas e oculares.</p></div>
                <div class="lab-mini-card"><strong>Cães</strong><p>Neurológicas e oculares.</p></div>
                <div class="lab-mini-card"><strong>Bovinos &amp; Equinos</strong><p>Bovinos: mastite e granuloma nasal. Equinos: granuloma nasal, sinusite, cutâneas, pneumonia, meningoencefalite e aborto.</p></div>
              </div>`;
          }
        }
        host.querySelectorAll('#f3-tabs .ag-chip').forEach(b => {
          b.addEventListener('click', () => {
            tab = b.dataset.f3;
            host.querySelectorAll('#f3-tabs .ag-chip').forEach(x => x.classList.toggle('active', x.dataset.f3 === tab));
            drawF3();
          });
        });
        drawF3();
      }
    },

    // ==================== VIROLOGIA (4) ====================
    {
      id: 'v_3d', subject: 'viro', titulo: 'Galeria 3D: Como são os Vírus por Dentro',
      src: [{ pdf: 'viro', page: 2 }, { pdf: 'viro', page: 6 }, { pdf: 'viro', page: 9 }, { pdf: 'viro', page: 11 }],
      render: (host) => {
        const V_MODELS = [
          { key: 'virus_poliedrico', nome: 'Poliédrico (ex.: HPV / Parvovírus)', desc: 'Capsídeo geométrico com várias faces triangulares feito de subunidades chamadas CAPSÔMEROS. Protege o DNA ou RNA.' },
          { key: 'virus_helicoidal', nome: 'Helicoidal / Projétil (ex.: H1N1 / Raiva)', desc: 'Proteínas enroladas em espiral protegendo o material genético em hélice lá dentro.' },
          { key: 'virus_envelopado', nome: 'Envelopado com Espículas (ex.: Corona / PIF)', desc: 'Tem uma capa extra de fosfolipídeos + glicoproteínas com ESPÍCULAS (as "chaves" vermelhas que encaixam nos receptores das células).' },
          { key: 'bacteriofago', nome: 'Complexo: Bacteriófago', desc: 'Vírus que infecta BACTÉRIAS! Parece uma nave espacial com cabeça poliédrica e pernas para pousar.' }
        ];
        let cur = V_MODELS[2];
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Vírus em 3D</span>
            <h3>Vírus não é célula: é só um "pendrive genético" (DNA OU RNA) dentro de uma cápsula</h3>
            <p>Eles são <strong>parasitas intracelulares obrigatórios</strong> (não respiram, não crescem sozinhos, usam o ATP e nutrientes da célula hospedeira). Nunca têm DNA e RNA juntos!</p>
          </div>
          <div class="lab-split">
            <div>
              <div class="lab-stage-wrap">
                <div class="lab-3d-canvas" id="stage-3d"></div>
                <div class="lab-3d-bar"><span>Arraste para girar o vírus em 3D</span></div>
              </div>
              <div class="lab-callout" id="v3d-info" style="margin-top:12px;"></div>
            </div>
            <div class="lab-chip-grid" id="v3d-btns">
              ${V_MODELS.map(v => `<button class="ag-chip ${v.key === cur.key ? 'active' : ''}" data-vm="${v.key}">${v.nome}</button>`).join('')}
            </div>
          </div>
        `;
        function selectV(key) {
          cur = V_MODELS.find(x => x.key === key);
          host.querySelectorAll('#v3d-btns .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.vm === key));
          host.querySelector('#v3d-info').innerHTML = `<strong>${cur.nome}</strong><p style="margin:6px 0 0;">${cur.desc}</p>`;
          global.Agentes3D.mount(host.querySelector('#stage-3d'), key, { distance: 5.0 });
        }
        host.querySelectorAll('#v3d-btns .ag-chip').forEach(b => b.addEventListener('click', () => selectV(b.dataset.vm)));
        selectV(cur.key);
      }
    },
    {
      id: 'v_replicacao', subject: 'viro', titulo: 'Animação das 6 Etapas da Invasão Viral',
      src: [{ pdf: 'viro', page: 16 }, { pdf: 'viro', page: 18 }, { pdf: 'viro', page: 19 }],
      render: (host) => {
        let step = 0;
        let env = true;
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Passo a Passo Animado</span>
            <h3>Como o vírus sequestra a célula animal em 6 etapas</h3>
            <p>Alterne entre <strong>Envelopado</strong> e <strong>Não Envelopado</strong> para enxergar a grande diferença na hora da saída (Etapa 6)!</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
            <button class="ag-chip active" id="v-env-btn">Vírus ENVELOPADO</button>
            <button class="ag-chip" id="v-naked-btn">Vírus NÃO ENVELOPADO</button>
            <button class="button teal lab-mini-btn" id="v-play">▶ Reproduzir 1→6</button>
          </div>
          <div class="lab-chip-grid" id="v-step-btns" style="margin-bottom:12px;">
            ${VIRUS_STEPS.map((s, i) => `<button class="ag-chip ${i === 0 ? 'active' : ''}" data-vs="${i}">${s.n}. ${s.nome.split(' ')[0]}</button>`).join('')}
          </div>
          <div class="lab-svg-box" id="v-rep-stage"></div>
        `;
        function drawRep() {
          if (!document.body.contains(host)) { clearActiveTimer(); return; }
          const st = VIRUS_STEPS[step];
          host.querySelectorAll('#v-step-btns .ag-chip').forEach(b => b.classList.toggle('active', Number(b.dataset.vs) === step));
          host.querySelector('#v-env-btn').classList.toggle('active', env);
          host.querySelector('#v-naked-btn').classList.toggle('active', !env);
          const labels = ['Adsorção', 'Penetração', 'Desnudamento', 'Biossíntese', 'Montagem', env ? 'Brotamento!' : 'Ruptura / Lise!'];
          host.querySelector('#v-rep-stage').innerHTML = `
            <svg viewBox="0 0 640 185" width="100%">
              <rect x="40" y="55" width="560" height="118" rx="20" fill="#eff6ff" stroke="#3b82f6" stroke-width="4" stroke-dasharray="${step === 5 && !env ? '12,10' : 'none'}"/>
              <text x="320" y="158" text-anchor="middle" fill="#1e40af" font-size="12" font-weight="700">CITOPLASMA DA CÉLULA HOSPEDEIRA</text>
              ${step === 0 ? `<circle cx="150" cy="36" r="18" fill="${env ? '#ef4444' : '#8b5cf6'}"/><path d="M135 55 L165 55" stroke="#0f766e" stroke-width="6"/><text x="340" y="38" fill="#0f172a" font-size="14" font-weight="700">1. Espículas/proteínas encaixam nos receptores!</text>` : ''}
              ${step === 1 ? `<circle cx="190" cy="82" r="18" fill="${env ? '#ef4444' : '#8b5cf6'}"/><text x="360" y="92" fill="#0f172a" font-size="14" font-weight="700">${env ? '2. Fusão direta ou endocitose para entrar' : '2. Endocitose (célula engole o vírus)'}</text>` : ''}
              ${step === 2 ? `<path d="M180 95 Q210 75 240 95 T280 95" fill="none" stroke="#dc2626" stroke-width="5"/><text x="415" y="98" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="700">3. Solta o genoma viral (DNA ou RNA)!</text>` : ''}
              ${step === 3 ? `<path d="M160 95 Q190 78 220 95" fill="none" stroke="#dc2626" stroke-width="5"/><path d="M240 112 Q270 95 300 112" fill="none" stroke="#dc2626" stroke-width="5"/><circle cx="350" cy="95" r="10" fill="#10b981"/><circle cx="378" cy="112" r="10" fill="#10b981"/><text x="495" y="102" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700">4. Copia genoma + proteínas</text>` : ''}
              ${step === 4 ? `<circle cx="240" cy="100" r="16" fill="#8b5cf6"/><circle cx="290" cy="108" r="16" fill="#8b5cf6"/><circle cx="340" cy="96" r="16" fill="#8b5cf6"/><text x="485" y="105" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700">5. Monta novos vírions!</text>` : ''}
              ${step === 5 ? (env
                ? `<circle cx="480" cy="42" r="20" fill="#ef4444" stroke="#3b82f6" stroke-width="4"/><circle cx="410" cy="36" r="20" fill="#ef4444" stroke="#3b82f6" stroke-width="4"/><text x="210" y="105" text-anchor="middle" fill="#0f766e" font-size="15" font-weight="800">6. BROTAMENTO: sai levando envelope da membrana!</text>`
                : `<circle cx="460" cy="28" r="15" fill="#8b5cf6"/><circle cx="515" cy="42" r="15" fill="#8b5cf6"/><circle cx="540" cy="80" r="15" fill="#8b5cf6"/><text x="230" y="105" text-anchor="middle" fill="#b91c1c" font-size="15" font-weight="800">6. RUPTURA DE MEMBRANA (Lise celular!)</text>`) : ''}
              <text x="320" y="140" text-anchor="middle" fill="#334155" font-size="12">Etapa ativa: ${labels[step]}</text>
            </svg>
            <div class="lab-callout" style="margin-top:10px;">
              <strong>Etapa ${st.n}: ${st.nome}</strong>
              <p style="margin:6px 0 0;">${st.desc}</p>
            </div>
          `;
        }
        host.querySelectorAll('#v-step-btns .ag-chip').forEach(b => b.addEventListener('click', () => {
          clearActiveTimer();
          step = Number(b.dataset.vs);
          drawRep();
        }));
        host.querySelector('#v-env-btn').addEventListener('click', () => { env = true; drawRep(); });
        host.querySelector('#v-naked-btn').addEventListener('click', () => { env = false; drawRep(); });
        host.querySelector('#v-play').addEventListener('click', () => {
          clearActiveTimer();
          step = 0;
          drawRep();
          activeTimer = setInterval(() => {
            if (!document.body.contains(host)) { clearActiveTimer(); return; }
            step++;
            if (step >= VIRUS_STEPS.length) { clearActiveTimer(); return; }
            drawRep();
          }, 1500);
        });
        drawRep();
      }
    },
    {
      id: 'v_fago', subject: 'viro', titulo: 'Bacteriófago: Ciclo Lítico vs Lisogênico (Toxinas!)',
      src: [{ pdf: 'viro', page: 20 }, { pdf: 'viro', page: 21 }, { pdf: 'viro', page: 22 }],
      render: (host) => {
        let mode = 'liso';
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Cai Muito na Prova</span>
            <h3>Quando um vírus entra numa bactéria, ela pode morrer OU virar uma superbactéria toxigênica</h3>
          </div>
          <div class="lab-chip-grid" style="margin-bottom:14px;">
            <button class="ag-chip ${mode === 'litico' ? 'active' : ''}" id="fago-lit">Ciclo Lítico (Mata a bactéria)</button>
            <button class="ag-chip ${mode === 'liso' ? 'active' : ''}" id="fago-liso">Ciclo Lisogênico (Integra sem matar → Toxinas!)</button>
          </div>
          <div class="lab-svg-box" id="fago-stage"></div>
          <div class="lab-callout" style="margin-top:12px;">
            <strong>As 3 bactérias dos slides que SÓ produzem toxinas quando têm o genoma do bacteriófago:</strong>
            <div class="lab-pill-wrap" style="margin-top:8px;">
              <span class="ag-tag ag-viro">Corynebacterium diphtheriae</span>
              <span class="ag-tag ag-viro">Clostridium botulinum</span>
              <span class="ag-tag ag-viro">Escherichia coli</span>
            </div>
          </div>
        `;
        function drawFago() {
          host.querySelector('#fago-lit').classList.toggle('active', mode === 'litico');
          host.querySelector('#fago-liso').classList.toggle('active', mode === 'liso');
          host.querySelector('#fago-stage').innerHTML = mode === 'litico' ? `
            <svg viewBox="0 0 640 140" width="100%">
              <rect x="40" y="25" width="220" height="90" rx="45" fill="#fee2e2" stroke="#dc2626" stroke-width="4" stroke-dasharray="10,8"/>
              <text x="150" y="75" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="800">LISE CELULAR (MORTE)</text>
              <text x="450" y="60" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="700">DNA viral comanda tudo → monta fagos → explode a bactéria!</text>
              <text x="450" y="88" text-anchor="middle" fill="#64748b" font-size="13">Ciclo lítico = morte celular.</text>
            </svg>
          ` : `
            <svg viewBox="0 0 640 140" width="100%">
              <rect x="30" y="25" width="170" height="90" rx="45" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
              <circle cx="115" cy="70" r="26" fill="none" stroke="#334155" stroke-width="5"/>
              <path d="M115 44 A26 26 0 0 1 141 70" fill="none" stroke="#ec4899" stroke-width="6"/>
              <rect x="230" y="25" width="170" height="90" rx="45" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
              <circle cx="315" cy="70" r="24" fill="none" stroke="#334155" stroke-width="5"/>
              <path d="M315 46 A24 24 0 0 1 339 70" fill="none" stroke="#ec4899" stroke-width="6"/>
              <text x="520" y="58" text-anchor="middle" fill="#0f766e" font-size="14" font-weight="800">SEM MORTE CELULAR</text>
              <text x="520" y="80" text-anchor="middle" fill="#334155" font-size="12">DNA do fago (rosa) costura no cromossomo</text>
              <text x="520" y="98" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700">Bactéria divide e fica + patogênica!</text>
            </svg>
          `;
        }
        host.querySelector('#fago-lit').addEventListener('click', () => { mode = 'litico'; drawFago(); });
        host.querySelector('#fago-liso').addEventListener('click', () => { mode = 'liso'; drawFago(); });
        drawFago();
      }
    },
    {
      id: 'v_familias', subject: 'viro', titulo: 'Painel Visual: Famílias Virais ↔ Doenças Vet',
      src: [{ pdf: 'viro', page: 7 }, { ext: 'Tabela clínica de famílias virais (aula Profª Paula Irusta)' }],
      render: (host) => {
        let filtro = 'Todos';
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Decoreba Facilitada</span>
            <h3>Qual família viral causa qual doença na Veterinária?</h3>
            <p>Filtre por espécie para revisar exatamente as anotações que a Profª Paula colocou nos slides.</p>
          </div>
          <div class="lab-chip-grid" id="vf-btns" style="margin-bottom:14px;">
            ${['Todos', 'Cães', 'Gatos', 'Grandes', 'Zoonoses'].map(f => `<button class="ag-chip ${f === 'Todos' ? 'active' : ''}" data-vf="${f}">${f}</button>`).join('')}
          </div>
          <div class="lab-cards-3" id="vf-grid"></div>
        `;
        function drawVF() {
          host.querySelectorAll('#vf-btns .ag-chip').forEach(b => b.classList.toggle('active', b.dataset.vf === filtro));
          const list = filtro === 'Todos' ? VIRUS_FAMILIES : VIRUS_FAMILIES.filter(v => v.tag === filtro);
          host.querySelector('#vf-grid').innerHTML = list.map(v => `
            <div class="lab-mini-card" style="border-left:4px solid #7c3aed;">
              <span class="ag-tag ag-viro">${v.foco}</span>
              <div style="font-size:1.08rem;font-weight:800;margin:6px 0 3px;"><em>${v.fam}</em></div>
              <div style="font-weight:700;color:#1e293b;">→ ${v.doenca}</div>
              <div class="ag-muted" style="margin-top:4px;font-size:.82rem;">${v.tipo}</div>
            </div>
          `).join('');
        }
        host.querySelectorAll('#vf-btns .ag-chip').forEach(b => b.addEventListener('click', () => { filtro = b.dataset.vf; drawVF(); }));
        drawVF();
      }
    },

    // ==================== PARASITOLOGIA (6) ====================
    {
      id: 'p_mapa', subject: 'para', titulo: 'Mapa Visual: Quem é Quem nos Parasitas',
      src: [{ pdf: 'para', page: 3 }, { pdf: 'para', page: 4 }, { pdf: 'para', page: 10 }],
      render: (host) => {
        host.innerHTML = `
          <div class="lab-explainer">
            <span class="lab-badge">Visão Geral</span>
            <h3>Antes dos ciclos: bata o olho no formato de cada grupo</h3>
            <p>Ectoparasita vive por fora (ex.: carrapato <em>Amblyomma cajennense</em>). Endoparasitas vivem por dentro e se dividem em Helmintos (vermes) e Protozoários (uma célula só).</p>
          </div>
          <div class="lab-cards-3">
            <div class="lab-mini-card" style="border-top:4px solid #16a34a;">
              <strong>Nematelmintos (Cilíndricos)</strong>
              <svg viewBox="0 0 180 60" width="100%"><path d="M20 35 Q60 12 100 35 T160 28" fill="none" stroke="#d97706" stroke-width="8" stroke-linecap="round"/></svg>
              <p>Corpo cilíndrico que afina nas pontas; machos menores que fêmeas. Ex.: <em>Ancylostoma</em>, <em>Strongyloides</em>, <em>Dirofilaria</em>.</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #0284c7;">
              <strong>Platelmintos — Cestóides (Fita)</strong>
              <svg viewBox="0 0 180 60" width="100%"><rect x="20" y="22" width="26" height="16" rx="4" fill="#0ea5e9" stroke="#0369a1"/><rect x="48" y="22" width="26" height="16" rx="4" fill="#38bdf8" stroke="#0369a1"/><rect x="76" y="22" width="26" height="16" rx="4" fill="#0ea5e9" stroke="#0369a1"/><rect x="104" y="22" width="26" height="16" rx="4" fill="#38bdf8" stroke="#0369a1"/><circle cx="145" cy="30" r="10" fill="#0284c7"/></svg>
              <p>Achatados, em forma de fita e <strong>segmentados</strong>, com escólex/ventosas. Ex.: <em>Dipylidium caninum</em>.</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #7c3aed;">
              <strong>Platelmintos — Trematóides (Folha)</strong>
              <svg viewBox="0 0 180 60" width="100%"><ellipse cx="90" cy="30" rx="52" ry="18" fill="#a78bfa" stroke="#5b21b6"/><circle cx="55" cy="30" r="5" fill="#fff"/><circle cx="80" cy="30" r="5" fill="#fff"/></svg>
              <p>Achatados em forma de folha, sem segmentação, com ventosas. Ex.: <em>Fasciola hepatica</em>.</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #dc2626;">
              <strong>Protozoários (1 célula só)</strong>
              <svg viewBox="0 0 180 60" width="100%"><ellipse cx="90" cy="30" rx="22" ry="16" fill="#fb7185"/><circle cx="82" cy="28" r="4" fill="#fff"/><circle cx="98" cy="28" r="4" fill="#fff"/><path d="M110 34 Q135 45 155 32" fill="none" stroke="#e11d48" stroke-width="3"/></svg>
              <p>Seres unicelulares microscópicos. Ex.: <em>Giardia</em> spp. (cisto resistente vs trofozoíto ativo).</p>
            </div>
            <div class="lab-mini-card" style="border-top:4px solid #64748b;">
              <strong>Ectoparasita (Por fora)</strong>
              <svg viewBox="0 0 180 60" width="100%"><ellipse cx="90" cy="32" rx="18" ry="14" fill="#475569"/><line x1="72" y1="26" x2="52" y2="18" stroke="#334155" stroke-width="3"/><line x1="72" y1="34" x2="50" y2="38" stroke="#334155" stroke-width="3"/><line x1="108" y1="26" x2="128" y2="18" stroke="#334155" stroke-width="3"/><line x1="108" y1="34" x2="130" y2="38" stroke="#334155" stroke-width="3"/></svg>
              <p>Vive na superfície do hospedeiro. Exemplo dos slides: carrapato <em>Amblyomma cajennense</em>.</p>
            </div>
          </div>
        `;
      }
    }
  ];

  // Adiciona dinamicamente as 5 lições de ciclos animados (Ancylostoma, Dirofilaria, Fasciola, Dipylidium, Giardia)
  function makeCycleLesson(id, shortTitle, key, src) {
    return {
      id,
      subject: 'para',
      titulo: shortTitle,
      src,
      render: (host) => {
        const c = CYCLES[key];
        let rota = key === 'ancylostoma' ? 'pele' : null;
        let idx = 0;

        function getSteps() { return rota ? c.rotas[rota] : c.steps; }

        function draw() {
          if (!document.body.contains(host)) { clearActiveTimer(); return; }
          const steps = getSteps();
          host.innerHTML = `
            <div class="lab-explainer">
              <span class="lab-badge">Ciclo Animado Passo a Passo</span>
              <h3>${c.titulo}</h3>
              <p>Clique nos passos (ou aperte <strong>▶ Animar Ciclo</strong>) para acompanhar exatamente onde o parasita entra, por onde viaja e como sai.</p>
            </div>
            ${rota ? `
              <div class="lab-chip-grid" style="margin-bottom:12px;">
                <button class="ag-chip ${rota === 'pele' ? 'active' : ''}" data-rota="pele">Rota 1: Pele → Pulmão (L4) → Intestino</button>
                <button class="ag-chip ${rota === 'leite' ? 'active' : ''}" data-rota="leite">Rota 2: Transmamária (Músculo → Leite!)</button>
              </div>
            ` : ''}
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
              <button class="button teal lab-mini-btn" id="cyc-play">▶ Animar Ciclo</button>
              ${steps.map((s, i) => `<button class="ag-chip ${i === idx ? 'active' : ''}" data-cs="${i}">${s.t}</button>`).join('')}
            </div>
            <div class="lab-svg-box">
              <div class="lab-cycle-track">
                ${steps.map((s, i) => `
                  <div class="lab-cycle-node ${i === idx ? 'active' : ''}">
                    <div class="lab-cycle-num">${i + 1}</div>
                    <strong>${s.t.replace(/^\d+\.\s*/, '')}</strong>
                  </div>
                `).join('')}
              </div>
              <div class="lab-callout" style="margin-top:14px;">
                <strong>${steps[idx].t}</strong>
                <p style="margin:6px 0 0;font-size:.98rem;">${steps[idx].d}</p>
              </div>
            </div>
            <div class="lab-cards-3" style="margin-top:14px;">
              <div class="lab-mini-card"><strong>Forma Infectante</strong><p>${c.infectante}</p></div>
              <div class="lab-mini-card"><strong>Diagnóstico</strong><p>${c.diagnostico}</p></div>
              <div class="lab-mini-card" style="background:#fff7e5;border-color:#fde68a;"><strong>Pegadinha de Prova</strong><p>${c.pegadinha}</p></div>
            </div>
          `;
          host.querySelectorAll('[data-rota]').forEach(b => b.addEventListener('click', () => {
            clearActiveTimer();
            rota = b.dataset.rota; idx = 0; draw();
          }));
          host.querySelectorAll('[data-cs]').forEach(b => b.addEventListener('click', () => {
            clearActiveTimer();
            idx = Number(b.dataset.cs); draw();
          }));
          host.querySelector('#cyc-play').addEventListener('click', () => {
            clearActiveTimer();
            idx = 0; draw();
            activeTimer = setInterval(() => {
              if (!document.body.contains(host)) { clearActiveTimer(); return; }
              idx++;
              if (idx >= getSteps().length) { clearActiveTimer(); return; }
              draw();
            }, 1700);
          });
        }
        draw();
      }
    };
  }

  LESSONS.push(
    makeCycleLesson('p_ancylostoma', 'Ciclo 1: Ancylostoma caninum (Pele & Leite)', 'ancylostoma', [{ pdf: 'para', page: 5 }, { pdf: 'para', page: 6 }]),
    makeCycleLesson('p_dirofilaria', 'Ciclo 2: Dirofilaria immitis (Coração & Mosquito)', 'dirofilaria', [{ pdf: 'para', page: 7 }]),
    makeCycleLesson('p_fasciola', 'Ciclo 3: Fasciola hepatica (Fígado & Caramujo)', 'fasciola', [{ pdf: 'para', page: 11 }]),
    makeCycleLesson('p_dipylidium', 'Ciclo 4: Dipylidium caninum (Verme da Pulga)', 'dipylidium', [{ pdf: 'para', page: 4 }, { pdf: 'para', page: 12 }]),
    makeCycleLesson('p_giardia', 'Ciclo 5: Giardia spp. (Cisto vs Trofozoíto)', 'giardia', [{ pdf: 'para', page: 14 }])
  );

  let currentSubject = 'bact';
  let currentLessonId = 'b_formas';
  let rootContainer = null;
  let appState = null;
  let appSave = null;
  let activeTimer = null;

  function clearActiveTimer() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  function countDone(subjId) {
    const list = LESSONS.filter(l => l.subject === subjId);
    const done = list.filter(l => appState.checks[l.id]).length;
    return { done, total: list.length };
  }

  function updateDoneUI() {
    if (!rootContainer || !appState) return;
    const subjLessons = LESSONS.filter(l => l.subject === currentSubject);
    const lessonIdx = subjLessons.findIndex(l => l.id === currentLessonId);
    if (lessonIdx < 0) return;
    const curLesson = subjLessons[lessonIdx];
    const isDone = Boolean(appState.checks[curLesson.id]);

    const totalDone = LESSONS.filter(l => appState.checks[l.id]).length;
    const totalPct = Math.round((totalDone / LESSONS.length) * 100);
    const totalBadge = rootContainer.querySelector('#labs-total-badge');
    if (totalBadge) {
      totalBadge.textContent = `${totalDone} / ${LESSONS.length} lições entendidas (${totalPct}%)`;
    }

    const subjCount = countDone(currentSubject);
    const subjBadge = rootContainer.querySelector(`[data-subj-count="${currentSubject}"]`);
    if (subjBadge) {
      subjBadge.textContent = `${subjCount.done}/${subjCount.total}`;
    }

    const pill = rootContainer.querySelector(`.lab-lesson-pill[data-lid="${curLesson.id}"]`);
    if (pill) {
      pill.classList.toggle('done', isDone);
      const span = pill.querySelector('span');
      if (span) {
        span.textContent = `${isDone ? '✓ ' : `${lessonIdx + 1}. `}${curLesson.titulo}`;
      }
    }

    const markBtn = rootContainer.querySelector('#btn-mark-done');
    if (markBtn) {
      markBtn.className = `button ${isDone ? 'secondary' : 'teal'}`;
      markBtn.setAttribute('aria-pressed', String(isDone));
      markBtn.textContent = isDone
        ? '✓ Tópico marcado como entendido (clique para desmarcar)'
        : 'Entendi esse tópico ✓';
    }
  }

  function renderStudio() {
    clearActiveTimer();
    if (!rootContainer) return;
    if (global.Agentes3D) global.Agentes3D.dispose();

    const subjLessons = LESSONS.filter(l => l.subject === currentSubject);
    if (!subjLessons.some(l => l.id === currentLessonId)) {
      currentLessonId = subjLessons[0].id;
    }
    const lessonIdx = subjLessons.findIndex(l => l.id === currentLessonId);
    const curLesson = subjLessons[lessonIdx];
    const isDone = !!appState.checks[curLesson.id];

    const totalDone = LESSONS.filter(l => appState.checks[l.id]).length;
    const totalPct = Math.round((totalDone / LESSONS.length) * 100);
    const srcHtml = (curLesson.src && typeof global.renderSourceBadges === 'function')
      ? global.renderSourceBadges(curLesson.src)
      : '';

    rootContainer.innerHTML = `
      <div class="card ag-card">
        <div class="ag-head">
          <div>
            <h2 style="margin:0;">Estúdio Visual 3D — Clique na matéria para explorar</h2>
            <p class="ag-muted" style="margin:4px 0 0;">Sem paredão de texto: clique nas lições abaixo para girar modelos 3D, testar reagentes e animar ciclos.</p>
          </div>
          <span class="ag-tag ag-geral" id="labs-total-badge">${totalDone} / ${LESSONS.length} lições entendidas (${totalPct}%)</span>
        </div>
        <div class="lab-subj-grid">
          ${SUBJECTS.map(s => {
            const c = countDone(s.id);
            return `
              <button class="lab-subj-card ${s.id === currentSubject ? 'active' : ''}" data-subj="${s.id}">
                <div class="lab-hero-img"><img src="${s.img}" alt="${s.nome}" loading="lazy"></div>
                <div class="lab-subj-body">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong>${s.nome}</strong>
                    <span class="ag-tag" data-subj-count="${s.id}" style="background:${s.bg};color:${s.cor};">${c.done}/${c.total}</span>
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
            <button class="lab-lesson-pill ${l.id === currentLessonId ? 'active' : ''} ${appState.checks[l.id] ? 'done' : ''}" data-lid="${l.id}">
              <span>${appState.checks[l.id] ? '✓ ' : `${i + 1}. `}${l.titulo}</span>
            </button>
          `).join('')}
        </div>
        <div id="lesson-stage" style="margin-top:16px;"></div>
        ${srcHtml ? `<div id="lesson-sources" style="margin-top:14px;">${srcHtml}</div>` : ''}
        <div class="lab-lesson-footer">
          <button class="button ${isDone ? 'secondary' : 'teal'}" id="btn-mark-done" aria-pressed="${isDone}">
            ${isDone ? '✓ Tópico marcado como entendido (clique para desmarcar)' : 'Entendi esse tópico ✓'}
          </button>
          <div class="button-row">
            ${lessonIdx > 0 ? '<button class="button secondary" id="btn-prev-lesson">← Anterior</button>' : ''}
            ${lessonIdx < subjLessons.length - 1 ? '<button class="button" id="btn-next-lesson">Próxima lição →</button>' : ''}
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

    rootContainer.querySelector('#btn-mark-done').addEventListener('click', () => {
      appState.checks[curLesson.id] = !appState.checks[curLesson.id];
      appSave();
      updateDoneUI();
    });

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
    if (rootContainer && appState) {
      renderStudio();
    }
    return true;
  }

  function init(containerEl, state, saveFn, opts) {
    rootContainer = containerEl;
    appState = state;
    appSave = saveFn;
    if (!opts || !opts.deferRender) {
      renderStudio();
    }
  }

  function setHeroImage(subjectId, path) {
    const s = SUBJECTS.find(x => x.id === subjectId);
    if (s) s.img = path;
  }

  global.AgentesLabs = { init, renderStudio, openLesson, setHeroImage, stopTimers: clearActiveTimer, LESSONS };
})(window);
