(function(){
const FLASHCARDS = [
  // Componentes (8)
  {
    id: 'f1',
    mat: 'Componentes',
    q: 'O que Louis Pasteur descobriu com a bactéria da cólera aviária (Pasteurella multocida) e por que isso mudou a imunologia?',
    a: 'Ao injetar uma cultura envelhecida (enfraquecida) de Pasteurella multocida em galinhas, elas tiveram apenas sinais leves e ficaram protegidas contra uma nova dose mortal da bactéria fresca. Em termos simples: treinar o corpo com um "inimigo enfraquecido" ensina a defesa a vencer o inimigo forte depois — assim nasceu a vacina viva atenuada.',
    src: { pdf: 'comp', page: 3 }
  },
  {
    id: 'f2',
    mat: 'Componentes',
    q: 'Quais são as 3 linhas de defesa do organismo e como elas trabalham em sequência?',
    a: '1) Barreiras físicas, químicas e biológicas (pele, mucosas, cílios, pH ácido, microbiota) impedem a entrada. 2) Imunidade inata age em minutos/horas de forma rápida contra sinais gerais de perigo, mas sem memória específica. 3) Imunidade adaptativa demora alguns dias na 1ª vez, mira exatamente aquele invasor (linfócitos T e B) e cria memória duradoura.',
    src: { pdf: 'comp', page: 4 }
  },
  {
    id: 'f3',
    mat: 'Componentes',
    q: 'Quais são as funções do sistema linfático e qual célula predomina na linfa?',
    a: 'O sistema linfático drena o excesso de líquido dos tecidos (evitando edema), absorve e transporta gorduras do intestino e leva invasores e células sentinelas até os linfonodos para disparar a defesa. Na linfa há grande predomínio de linfócitos (quase sem hemácias, ao contrário do sangue).',
    src: { pdf: 'comp', page: 6, ext: 'Componentes p. 6–7' }
  },
  {
    id: 'f4',
    mat: 'Componentes',
    q: 'Quais são os órgãos linfoides primários de acordo com cada espécie animal?',
    a: 'O Timo amadurece linfócitos T em todas as espécies. Para linfócitos B: nas aves é a Bursa de Fabricius; em primatas e roedores é a Medula Óssea; em ruminantes jovens (modelo clássico em cordeiros), as Placas de Peyer do íleo atuam como órgão primário até ~1 ano de idade (involuindo depois), enquanto as Placas de Peyer do jejuno atuam por toda a vida como órgão secundário (também descritas em suínos, equinos e cães, com variações experimentais entre espécies).',
    src: { pdf: 'comp', page: 15, ext: 'Componentes p. 12–15' }
  },
  {
    id: 'f5',
    mat: 'Componentes',
    q: 'Qual a diferença entre medula óssea vermelha e amarela, e o que significam CD34, Sca-1 e plasmócitos ali?',
    a: 'A medula vermelha é a "fábrica ativa" de células do sangue e defesa: abriga células-tronco hematopoiéticas (marcadas por CD34+ em mamíferos como cães/humanos e Sca-1+ no modelo murino) e também guarda plasmócitos de longa vida que produzem anticorpos (IgG) por anos. A medula amarela predomina em ossos longos de adultos, é rica em gordura (reserva) e pode voltar a virar vermelha em emergências.',
    src: { pdf: 'comp', page: 16 }
  },
  {
    id: 'f6',
    mat: 'Componentes',
    q: 'Como se dividem as regiões do linfonodo (córtex, paracórtex e medula) e quem mora em cada uma?',
    a: 'Pense no linfonodo como uma delegacia que filtra a linfa: no Córtex (parte externa) ficam os folículos de linfócitos B; no Paracórtex (meio) moram os linfócitos T e células dendríticas apresentando antígenos; na Medula (centro) ficam macrófagos e plasmócitos fabricando anticorpos. (Curiosidade: em suínos, essa estrutura é invertida!).',
    src: { pdf: 'comp', page: 19, ext: 'Tizard, 9ª ed. (arquitetura do linfonodo)' }
  },
  {
    id: 'f7',
    mat: 'Componentes',
    q: 'Qual a diferença entre polpa vermelha e polpa branca no baço?',
    a: 'O baço filtra o sangue (não a linfa). A polpa vermelha faz a "limpeza pesada" (hemocaterese): macrófagos removem hemácias velhas/defeituosas, plaquetas e restos, reciclando ferro. A polpa branca é a parte imune ao redor das arteríolas, com bainhas de linfócitos T (PALS) e folículos de linfócitos B prontos para reagir a micróbios que caíram no sangue.',
    src: { pdf: 'comp', page: 21 }
  },
  {
    id: 'f8',
    mat: 'Componentes',
    q: 'Como funciona a recirculação contínua dos linfócitos entre sangue e linfa?',
    a: 'Os linfócitos viajam pelo sangue, saem para os linfonodos atravessando vênulas especiais (HEVs), inspecionam os antígenos ali e, se não encontrarem o seu alvo, saem pela linfa eferente até o ducto torácico, voltando para o sangue. É como uma ronda policial contínua para aumentar a chance de o linfócito certo achar seu invasor.',
    src: { pdf: 'comp', page: 22 }
  },

  // Inata (8)
  {
    id: 'f9',
    mat: 'Inata',
    q: 'O que são PAMPs, DAMPs (Alarminas) e quais alvos reconhecem os TLRs 3, 4, 5, 7/8 e 9?',
    a: 'PAMPs são "uniformes exclusivos" de micróbios que nossas células não têm; DAMPs/Alarminas são sinais de socorro soltos quando nossas próprias células morrem por trauma/necrose. Os receptores TLRs (PRRs) reconhecem: TLR3 = dsRNA viral; TLR4 = LPS (parede de Gram-negativas); TLR5 = flagelina; TLR7/8 = ssRNA viral; TLR9 = DNA CpG (bacteriano/viral).',
    src: { pdf: 'inata', page: 3, ext: 'Tizard / Abbas (ligantes dos TLRs)' }
  },
  {
    id: 'f10',
    mat: 'Inata',
    q: 'Quais são os principais produtos liberados pelas células sentinelas (macrófagos, mastócitos e dendríticas) ao detectar perigo?',
    a: 'Elas disparam o alarme liberando: 1) Citocinas pró-inflamatórias (IL-1, IL-6 e TNF-α), que chamam reforços e geram febre; 2) Moléculas vasoativas (histamina, prostaglandinas), que dilatam vasos e trazem células/proteínas do sangue; e 3) Moléculas antimicrobianas (defensinas, lisozima) para atacar os invasores na hora.',
    src: { pdf: 'inata', page: 5, ext: 'Imunidade Inata p. 5–7' }
  },
  {
    id: 'f11',
    mat: 'Inata',
    q: 'Quais são os 5 sinais clássicos da inflamação e o que acontece no "comportamento doentio" (cérebro, músculo e fígado)?',
    a: 'Os 5 sinais locais são: Calor, Rubor (vermelhidão), Inchaço/Edema (tumor), Dor e Perda da função. No corpo todo, IL-1, IL-6 e TNF-α causam o comportamento doentio: no Cérebro dão febre, apatia e falta de apetite (poupa energia); no Músculo quebram proteínas (dão fraqueza para fornecer aminoácidos); no Fígado mandam fabricar proteínas de fase aguda (PCR, fibrinogênio).',
    src: { pdf: 'inata', page: 6, ext: 'Imunidade Inata p. 6 e 8' }
  },
  {
    id: 'f12',
    mat: 'Inata',
    q: 'Como a febre é produzida pela via COX-2 e quais são seus benefícios para a defesa?',
    a: 'As citocinas IL-1, IL-6 e TNF-α avisam o hipotálamo (o termostato do cérebro), que ativa a enzima COX-2 para produzir prostaglandinas (PGE2), subindo a temperatura corporal. Benefícios: o calor atrapalha a multiplicação de vários vírus e bactérias e acelera a velocidade de trabalho dos fagócitos e linfócitos.',
    src: { pdf: 'inata', page: 17 }
  },
  {
    id: 'f13',
    mat: 'Inata',
    q: 'Quais são as etapas da diapedese (saída dos neutrófilos do vaso sanguíneo para o tecido)?',
    a: '1) Marginação e Rolamento: o neutrófilo encosta na parede do vaso e "rola" devagar preso por SELECTINAS. 2) Adesão firme: sinais inflamatórios ativam INTEGRINAS, que travam o neutrófilo no endotélio. 3) Migração/Diapedese: ele se espreme entre as células do vaso e sai. 4) Quimiotaxia: segue a trilha química (como C5a) até o foco da lesão.',
    src: { pdf: 'inata', page: 10 }
  },
  {
    id: 'f14',
    mat: 'Inata',
    q: 'Como ocorre a fagocitose e qual o papel das opsoninas (receptores CD32 e CD35)?',
    a: 'Na fagocitose, o neutrófilo ou macrófago gruda no alvo, engole formando o fagossomo, junta com lisossomos (fagolisossomo) e destrói com enzimas e radicais livres. As opsoninas são "etiquetas" que facilitam a captura: anticorpos IgG (encaixam em receptores Fcγ como FcγRI e FcγRII/CD32) e fragmento C3b do complemento (encaixa no receptor CR1 / CD35).',
    src: { pdf: 'inata', page: 12, ext: 'Tizard, 9ª ed. (receptores Fcγ/CD32 e CD35)' }
  },
  {
    id: 'f15',
    mat: 'Inata',
    q: 'Quais são os nomes específicos dos macrófagos residentes no fígado, pulmão, cérebro, tecido conjuntivo e osso?',
    a: 'Cada órgão dá um apelido ao seu macrófago fixo: Fígado = Células de Kupffer; Pulmão = Macrófago alveolar; Cérebro (SNC) = Micróglia; Tecido conjuntivo = Histiócito; Osso = Osteoclasto.',
    src: { pdf: 'inata', page: 14, ext: 'Tizard, 9ª ed. (macrófagos teciduais)' }
  },
  {
    id: 'f16',
    mat: 'Inata',
    q: 'Quais são as 3 vias de ativação do sistema complemento e o que fazem C3a/C5a, C3b e MAC (C5b-C9)?',
    a: 'As 3 vias são: Alternativa (hidrólise espontânea de C3 em fase fluida gera C3(H2O), que se liga ao Fator B clivado pelo Fator D formando C3(H2O)Bb e deposita C3b na superfície microbiana para gerar C3bBb), Clássica (complexo IgG/IgM ativa tipicamente C1) e Lectina (lectinas como MBL ligam-se a açúcares/manose do micróbio). Todas convergem para: C3a e C5a (inflamam e chamam células por quimiotaxia), C3b (opsonização) e MAC C5b-C9 (perfura a membrana causando lise).',
    src: { pdf: 'inata', page: 21 }
  },

  // Adaptativa (8)
  {
    id: 'f17',
    mat: 'Adaptativa',
    q: 'Quando a imunidade adaptativa entra em ação e qual a diferença entre como o Linfócito T e o Linfócito B reconhecem antígenos?',
    a: 'Ela é ativada quando a inata não resolve sozinha ou precisa de reforço específico: células dendríticas levam antígenos aos linfonodos. O Linfócito B reconhece o antígeno nativo diretamente (via BCR); já o Linfócito T só reconhece peptídeos processados apresentados no MHC por uma APC (exigindo coestimulação para ativação completa).',
    src: { pdf: 'adapt', page: 2 }
  },
  {
    id: 'f18',
    mat: 'Adaptativa',
    q: 'Quais são as siglas do MHC (Complexo Principal de Histocompatibilidade) em cães, coelhos, bovinos, equinos e suínos?',
    a: 'É só lembrar da inicial da espécie em inglês + LA (Leukocyte Antigen): Cães = DLA (Dog); Coelhos = RLA (Rabbit); Bovinos = BoLA (Bovine); Equinos = ELA (Equine); Suínos = SLA (Swine).',
    src: { pdf: 'adapt', page: 3 }
  },
  {
    id: 'f19',
    mat: 'Adaptativa',
    q: 'Diferencie MHC Classe I, MHC Classe II e MHC Classe III.',
    a: 'MHC Classe I fica em quase todas as células nucleadas e apresenta antígenos endógenos (vírus, tumores) para o T CD8+. MHC Classe II predomina nas APCs profissionais (dendríticas, macrófagos, linfócitos B) e apresenta peptídeos exógenos fagocitados para o T CD4+. MHC Classe III não apresenta antígenos: codifica proteínas solúveis de defesa como C4, C2, Fator B e TNF-α.',
    src: { pdf: 'adapt', page: 4 }
  },
  {
    id: 'f20',
    mat: 'Adaptativa',
    q: 'O que faz a Célula NK (Natural Killer) e como ela decide matar uma célula usando o MHC-I?',
    a: 'A NK representa uma fração menor dos linfócitos circulantes (~5–10% em humanos/modelos clássicos) e pertence à imunidade inata (não tem TCR nem BCR). O MHC-I normal envia um sinal inibitório que freia a NK; quando um vírus ou tumor reduz o MHC-I, esse freio cessa e, na presença de ligantes ativadores, favorece a citotoxicidade da NK (além de atuar por ADCC).',
    src: { pdf: 'adapt', page: 8, ext: 'Adaptativa p. 7–8' }
  },
  {
    id: 'f21',
    mat: 'Adaptativa',
    q: 'O que são TCR, BCR e por que o marcador CD3+ identifica todos os linfócitos T?',
    a: 'TCR é a antena do linfócito T para ler peptídeo+MHC; BCR é a antena do linfócito B (um anticorpo preso na membrana). Como o TCR tem cauda curta, ele sempre anda grudado ao complexo CD3+, que manda o sinal de ativação para dentro da célula. Por isso, todo linfócito T maduro é CD3+.',
    src: { pdf: 'adapt', page: 10 }
  },
  {
    id: 'f22',
    mat: 'Adaptativa',
    q: 'Quais são as funções e citocinas dos 4 subtipos de Linfócito T CD4+ (Th1, Th2, Th17 e Treg)?',
    a: 'O CD4+ é o "maestro" que escolhe a estratégia: Th1 (IFN-γ) ativa macrófagos contra micróbios intracelulares; Th2 (IL-4, IL-5, IL-13) puxa IgE e eosinófilos contra helmintos e gera alergia; Th17 (IL-17, IL-22) recruta neutrófilos contra bactérias extracelulares e fungos; Treg (IL-10) freia a inflamação e garante autotolerância.',
    src: { pdf: 'adapt', page: 18, ext: 'Abbas / Tizard (citocinas Th1, Th2, Th17, Treg)' }
  },
  {
    id: 'f23',
    mat: 'Adaptativa',
    q: 'Qual é o papel do Linfócito T CD8+ citotóxico?',
    a: 'Ele é o "atirador de elite" da resposta adaptativa. Quando seu TCR reconhece um peptídeo viral ou tumoral exibido no MHC-I de qualquer célula nucleada, o T CD8+ libera perforinas (abrem poros) e granzimas (ativam apoptose), destruindo a célula infectada ou cancerosa antes que o problema se espalhe.',
    src: { pdf: 'adapt', page: 21 }
  },
  {
    id: 'f24',
    mat: 'Adaptativa',
    q: 'Como o Linfócito B é ativado (papel de B7 e citocinas) e como a resposta primária difere da secundária?',
    a: 'Primeiro a APC usa B7 para coestimular o T CD4+, que então ajuda o B (CD40L + citocinas). O B vira plasmócito (fábrica de anticorpos) ou célula B de memória. Na resposta primária demora mais, o pico é menor e sai mais IgM que IgG; na secundária (com memória), é super rápida, com pico enorme e predomínio de IgG de alta afinidade.',
    src: { pdf: 'adapt', page: 23 }
  },

  // Anticorpos (8)
  {
    id: 'f25',
    mat: 'Anticorpos',
    q: 'O que são os anticorpos e qual sua relação com o BCR?',
    a: 'Anticorpos (imunoglobulinas) são proteínas em forma de Y secretadas pelos plasmócitos. Na prática, eles são a versão solúvel ("destacada e multiplicada") do BCR que ficava preso na membrana do linfócito B, viajando pelo sangue e fluidos para neutralizar invasores e toxinas.',
    src: { pdf: 'antic', page: 2 }
  },
  {
    id: 'f26',
    mat: 'Anticorpos',
    q: 'Qual é a ordem de concentração dos 5 isótipos de anticorpos no soro sanguíneo e onde eles são produzidos?',
    a: 'Da maior para a menor quantidade no sangue: IgG > IgM > IgA > IgD / IgE (IgG é a campeã absoluta no sangue; IgE circula em traços porque fica grudada em mastócitos). Anticorpos sistêmicos (IgG/IgM) são produzidos principalmente no baço, linfonodos e medula óssea; IgA é produzida sobretudo na lâmina própria das mucosas.',
    src: { pdf: 'antic', page: 3 }
  },
  {
    id: 'f27',
    mat: 'Anticorpos',
    q: 'Compare a estrutura e as funções da IgM e da IgG.',
    a: 'IgM é um "pentâmero" gigante (5 Ys unidos por uma cadeia J, com 10 pontas de agarre): é a primeira a aparecer na fase aguda e é a melhor ativadora do complemento (via clássica). IgG é um "monômero" pequeno (1 Y): domina na fase crônica e memória, sai fácil dos vasos, faz ótima opsonização, ativa complemento e protege o feto/neonato (via placenta em humanos ou colostro nos domésticos).',
    src: { pdf: 'antic', page: 5, ext: 'Anticorpos p. 5–7' }
  },
  {
    id: 'f28',
    mat: 'Anticorpos',
    q: 'Como a IgA protege as mucosas (cadeia J + componente secretor) e onde ela atua?',
    a: 'Nas secreções (saliva, lágrimas, leite, muco intestinal e respiratório), a IgA sai como dímero (2 Ys unidos pela cadeia J) e ganha um "escudo" chamado componente secretor para não ser digerida por enzimas. Ela faz neutralização (exclusão imune), impedindo micróbios de grudar na mucosa sem gerar inflamação.',
    src: { pdf: 'antic', page: 8, ext: 'Anticorpos p. 5 e 8' }
  },
  {
    id: 'f29',
    mat: 'Anticorpos',
    q: 'Qual é o papel da IgE e da IgD?',
    a: 'A IgE é estimulada pela resposta Th2 e funciona como gatilho preso em mastócitos, basófilos e eosinófilos: protege contra vermes (helmintos) e dispara reações alérgicas rápidas (coceira, edema, anafilaxia). A IgD quase não circula no soro: fica na superfície de linfócitos B maduros virgens agindo como receptor BCR.',
    src: { pdf: 'antic', page: 9, ext: 'Anticorpos p. 9–10' }
  },
  {
    id: 'f30',
    mat: 'Anticorpos',
    q: 'Quais são as 4 principais funções efetoras dos anticorpos (incluindo FcγRI/CD32, ADCC e MAC)?',
    a: '1) Neutralização: bloqueia vírus e toxinas para não entrarem nas células. 2) Opsonização: IgG reveste o invasor e encaixa em receptores Fcγ (como FcγRI e FcγRII/CD32) dos fagócitos para facilitar a fagocitose. 3) ADCC: célula NK reconhece o alvo coberto de IgG e o destrói. 4) Ativação do complemento: IgM/IgG ligam C1 e geram inflamação, C3b e poros do MAC.',
    src: { pdf: 'antic', page: 12 }
  },
  {
    id: 'f31',
    mat: 'Anticorpos',
    q: 'Como interpretar juntos os exames de PCR, IgM e IgG ao longo de uma infecção?',
    a: 'No início (dependendo do agente, da amostra e do momento da coleta), a carga do patógeno sobe e o PCR pode dar positivo antes da soroconversão. Em seguida tende a subir a IgM (marcador de fase aguda/recente) e depois declina. A IgG sobe mais tarde, mantém-se elevada na fase crônica ou pós-cura como memória (uma IgG+ isolada sem clínica/PCR não confirma infecção ativa).',
    src: { pdf: 'antic', page: 17 }
  },
  {
    id: 'f32',
    mat: 'Anticorpos',
    q: 'Como tendem a se comportar as plaquetas e a IgG nos 3 estágios da Erliquiose Canina (Ehrlichia canis)?',
    a: '1) Agudo: bactéria detectável (PCR+ conforme fase/amostra), tendência à queda brusca de plaquetas (trombocitopenia) e início da subida de IgG. 2) Subclínico: o cão parece bem e as plaquetas tendem a subir/normalizar, mas o agente pode persistir com IgG elevada. 3) Crônico: comprometimento medular, nova queda grave de plaquetas (e pancitopenia) mantendo IgG alta.',
    src: { pdf: 'antic', page: 19 }
  },

  // Vacinação WSAVA 2024 (8)
  {
    id: 'f33',
    mat: 'Vacinação',
    q: 'Quais são as vacinas essenciais para cães e gatos segundo a WSAVA 2024?',
    a: 'Cães: CDV (cinomose), CAV (adenovírus, usando cepa CAV-2), CPV (parvovirose) + Raiva (onde endêmica/obrigatória) + Leptospirose (onde for endêmica, com sorogrupos conhecidos e vacina adequada disponível). Gatos: FPV (panleucopenia), FCV (calicivírus), FHV-1 (rinotraqueíte) + Raiva (onde endêmica) + FeLV (essencial em áreas endêmicas/prevalentes para todos <1 ano e adultos com acesso à rua/risco contínuo).',
    src: { pdf: 'wsava', page: 12, ext: 'WSAVA 2024 Tab. 1 (p. 12) e Tab. 2 (p. 17–18)' }
  },
  {
    id: 'f34',
    mat: 'Vacinação',
    q: 'Diferencie os 5 tipos de tecnologia de vacinas (VVM, inativada, subunidade, vetor Canarypox e DNA/RNA).',
    a: 'VVM (viva modificada): agente vivo enfraquecido, gera imunidade forte e duradoura sem adjuvante, mas geralmente contraindicada em gestantes/imunossuprimidos. Inativada: agente morto, mais segura, geralmente exige adjuvante e mais doses (há opções sem adjuvante em gatos). Subunidade: só pedaços purificados do agente. Vetor Canarypox: vírus aviário entrega genes de CDV/FeLV (segura e sem adjuvante). DNA/RNA: instrução genética (ainda limitada em cães/gatos).',
    src: { pdf: 'wsava', page: 7 }
  },
  {
    id: 'f35',
    mat: 'Vacinação',
    q: 'Como funciona a proteção pelos anticorpos maternos (MDA) do colostro e o que é a Janela de Suscetibilidade?',
    a: 'O filhote absorve ~95% dos anticorpos maternos (MDA) pelo colostro nas primeiras 4–24 horas de vida, e eles têm meia-vida de ~9–10 dias. No começo, os MDA protegem contra doenças, mas também bloqueiam a vacina. A Janela de Suscetibilidade é o período perigoso em que os MDA já estão baixos demais para proteger contra o vírus da rua, mas ainda altos o bastante para neutralizar a vacina.',
    src: { pdf: 'wsava', page: 8, ext: 'WSAVA 2024 Fig. 1 (p. 8) e p. 30' }
  },
  {
    id: 'f36',
    mat: 'Vacinação',
    q: 'Qual é o protocolo vacinal de filhotes recomendado pela WSAVA 2024 (série inicial, 26 semanas e sorologia)?',
    a: 'Começar entre 6–8 semanas e aplicar doses a cada 3–4 semanas (ou 2–3 sem em alto risco) até >=16 semanas (ou 20 semanas em alto risco). Se só puder dar uma dose essencial, que seja >=16 semanas. Depois, recomenda-se revacinar às 26 semanas (~6 meses) — em vez de esperar 12–16 meses — OU testar sorologia >=4 semanas após a última dose (>=20 semanas de idade).',
    src: { pdf: 'wsava', page: 12, ext: 'WSAVA 2024 p. 10, 12 e 17' }
  },
  {
    id: 'f37',
    mat: 'Vacinação',
    q: 'Por que as vacinas essenciais VVM são reforçadas a cada 3 anos (trienal) e a leptospirose é anual?',
    a: 'Vacinas virais vivas modificadas essenciais (CDV, CAV, CPV e FPV) geram imunidade de longa duração (DOI >=3 anos), então adultos imunizados só precisam de reforço trienal (enquanto FHV-1 e FCV, também virais essenciais felinas, podem exigir reforço anual em alto risco). Já bacterinas como Leptospirose (e Bordetella) induzem proteção mais curta (~1 ano), exigindo reforço anual.',
    src: { pdf: 'wsava', page: 16, ext: 'WSAVA 2024 p. 15–17 e 30' }
  },
  {
    id: 'f38',
    mat: 'Vacinação',
    q: 'Quais vacinas são NÃO recomendadas pela WSAVA 2024 e por que a CAV-2 substituiu a CAV-1?',
    a: 'Não recomendadas por falta de evidência suficiente de proteção relevante: Coronavírus entérico canino (CCoV), Giardia spp., Microsporum canis e PIF (peritonite infecciosa felina). A CAV-2 substituiu a CAV-1 porque vacinas de CAV-1 causavam "olho azul" (uveíte/edema de córnea por imunocomplexos) e lesão renal; a CAV-2 protege de forma cruzada contra a hepatite (CAV-1) sem esses efeitos.',
    src: { pdf: 'wsava', page: 21, ext: 'WSAVA 2024 p. 16, 21 e 30' }
  },
  {
    id: 'f39',
    mat: 'Vacinação',
    q: 'Como funciona a vacinação em abrigos (WSAVA 2024) e qual cuidado fatal existe com a vacina de Bordetella?',
    a: 'Em abrigos, deve-se vacinar imediatamente na admissão com VVM; filhotes começam já com 4 semanas (1 mês) e repetem a cada 2–3 semanas até 5 meses (20 semanas). Vacinas respiratórias são essenciais em abrigos caninos. Alerta crítico: a vacina intranasal de Bordetella bronchiseptica NUNCA pode ser injetada por via subcutânea, pois causa hepatopatia grave (necrose hepática aguda) e pode matar o cão.',
    src: { pdf: 'wsava', page: 22, ext: 'WSAVA 2024 Tab. 3 (p. 22–23) e p. 29' }
  },
  {
    id: 'f40',
    mat: 'Vacinação',
    q: 'Quais são as regras de conservação/dose e como prevenir e investigar o Sarcoma de Sítio de Injeção Felino (SSIF)?',
    a: 'Conservar entre 2–8 °C, NUNCA congelar e NUNCA aplicar meia dose em cães pequenos. Em gatos, para prevenir/manejar o SSIF: evitar região interescapular, aplicar via SC em membros distais (joelho ou abaixo; cauda distal é alternativa em estudo) e registrar o local exato. Qualquer nódulo segue a Regra 3-2-1: presente aos 3 meses, >2 cm ou crescendo após 1 mês → fazer biópsia incisional!',
    src: { pdf: 'wsava', page: 25, ext: 'WSAVA 2024 p. 24–25, 27 e 32' }
  }
];

const RELAMPAGO = [
  // Componentes (5)
  {
    mat: 'Componentes',
    q: 'Um cordeiro de 4 meses e um camundongo adulto estão amadurecendo seus linfócitos B. Em qual órgão primário isso está ocorrendo em cada um?',
    opts: [
      'Placas de Peyer do íleo no cordeiro; medula óssea no camundongo',
      'Bursa de Fabricius no cordeiro; placas de Peyer jejunais no camundongo',
      'Medula óssea vermelha no cordeiro; timo cortical no camundongo',
      'Placas de Peyer do jejuno no cordeiro; linfonodo mesentérico no camundongo'
    ],
    ok: 0,
    dicaErro: 'Compare a maturação B entre roedores e ruminantes jovens, diferenciando o segmento intestinal que atua como órgão primário até ~1 ano.',
    exp: 'Acertou! Roedores (e primatas) maturam linfócitos B na medula óssea, enquanto cordeiros (ruminantes jovens até ~1 ano) usam as Placas de Peyer do íleo como órgão linfoide primário.',
    src: { pdf: 'comp', page: 15, ext: 'Componentes p. 12 e 15' }
  },
  {
    mat: 'Componentes',
    q: 'Um cão com trauma esplênico precisa passar por esplenectomia. Qual função principal de remoção de hemácias velhas ocorria na polpa vermelha desse órgão?',
    opts: [
      'Diferenciação exclusiva de linfócitos T virgens em T reguladores',
      'Hemocaterese realizada por macrófagos esplênicos residentes',
      'Maturação inicial de células B a partir de precursores CD34+',
      'Absorção de quilomícrons intestinais pelos capilares linfáticos'
    ],
    ok: 1,
    dicaErro: 'Diferencie as duas regiões esplênicas: uma realiza resposta adaptativa periarteriolar e a outra filtra eritrócitos senescentes.',
    exp: 'Exato! Na polpa vermelha do baço, os macrófagos fazem a hemocaterese, fagocitando hemácias envelhecidas ou alteradas para reciclar ferro.',
    src: { pdf: 'comp', page: 21 }
  },
  {
    mat: 'Componentes',
    q: 'Ao analisar uma amostra de linfa coletada do vaso linfático eferente de um cão saudável, qual é o perfil celular esperado?',
    opts: [
      'Predomínio de neutrófilos segmentados e fragmentos de plaquetas',
      'Grande predomínio de eritrócitos anucleados e poucos monócitos',
      'Grande predomínio de linfócitos recirculantes entre linfa e sangue',
      'Predomínio de mastócitos teciduais e eosinófilos maduros'
    ],
    ok: 2,
    dicaErro: 'Pense em qual população leucocitária realiza patrulha contínua entre vênulas endoteliais altas, linfonodos e ducto torácico.',
    exp: 'Isso aí! A linfa eferente apresenta grande predomínio de linfócitos recirculantes (praticamente sem hemácias, ao contrário do sangue).',
    src: { pdf: 'comp', page: 7 }
  },
  {
    mat: 'Componentes',
    q: 'Em uma biópsia de linfonodo reativo de um cão com infecção bacteriana, observa-se intensa formação de centros germinativos ricos em linfócitos B. Em qual região anatômica do linfonodo típico isso ocorre?',
    opts: [
      'Na camada do paracórtex junto às vênulas pós-capilares',
      'Nos seios sanguíneos periféricos da polpa vermelha',
      'Na porção medular central junto aos cordões de plasmócitos',
      'Nos folículos localizados no córtex externo do linfonodo'
    ],
    ok: 3,
    dicaErro: 'No linfonodo típico (cães, gatos, humanos), lembre como as populações B, T e plasmócitos se distribuem de fora para dentro.',
    exp: 'Perfeito! No linfonodo clássico, o córtex externo abriga os folículos de linfócitos B (centros germinativos), o paracórtex abriga os T e a medula abriga plasmócitos e macrófagos.',
    src: { pdf: 'comp', page: 19, ext: 'Tizard, 9ª ed.' }
  },
  {
    mat: 'Componentes',
    q: 'Após uma hemorragia aguda severa, um cão adulto precisa expandir rapidamente a hematopoiese. O que pode ocorrer com a medula óssea amarela de seus ossos longos?',
    opts: [
      'Pode se reconverter em medula vermelha hematopoiética ativa',
      'Transforma-se imediatamente em tecido linfoide semelhante à Bursa',
      'Passa a armazenar apenas plasmócitos sem produzir hemácias',
      'Sofre fibrose definitiva para conter a perda sanguínea na diáfise'
    ],
    ok: 0,
    dicaErro: 'Compare o papel de reserva adiposa da medula amarela adulta com a plasticidade medular frente à perda sanguínea aguda.',
    exp: 'Boa! Em anemias severas ou grandes demandas hematopoiéticas, a medula amarela pode se reconverter em medula vermelha funcional (com precursores CD34+).',
    src: { pdf: 'comp', page: 16 }
  },

  // Inata (5)
  {
    mat: 'Inata',
    q: 'Um cão desenvolve endotoxemia por Escherichia coli (bactéria Gram-negativa rica em LPS na membrana externa). Qual receptor TLR das células sentinelas reconhece esse LPS?',
    opts: [
      'Receptor TLR3 endossomal',
      'Receptor TLR4 de superfície',
      'Receptor TLR5 flagelar',
      'Receptor TLR9 de CpG'
    ],
    ok: 1,
    dicaErro: 'Diferencie os TLRs de membrana plasmática que detectam componentes externos bacterianos daqueles internos especializados em ácidos nucleicos.',
    exp: 'Na mosca! O complexo TLR4–MD-2 na membrana reconhece o lipopolissacarídeo (LPS) das bactérias Gram-negativas e dispara intensa liberação de citocinas pró-inflamatórias.',
    src: { pdf: 'inata', page: 3, ext: 'Tizard / Abbas' }
  },
  {
    mat: 'Inata',
    q: 'Um gato com abscesso na pata apresenta sinais cardinais da inflamação local, além de apatia, febre e anorexia. Qual trio de citocinas das células sentinelas induz essa resposta sistêmica?',
    opts: [
      'IL-1, IL-6 e TNF-α pró-inflamatórias',
      'IgE, histamina e leucotrienos mastocitários',
      'IL-10, TGF-β e IL-4 imunorreguladoras',
      'Perforina, granzima B e IFN-γ citotóxicos'
    ],
    ok: 0,
    dicaErro: 'Busque o trio clássico de citocinas produzidas por macrófagos ativados que sinalizam ao hipotálamo, ao músculo e ao fígado.',
    exp: 'Isso mesmo! IL-1, IL-6 e TNF-α induzem COX-2 e PGE2 no hipotálamo (febre), apatia/anorexia e síntese hepática de proteínas de fase aguda.',
    src: { pdf: 'inata', page: 6, ext: 'Imunidade Inata p. 6 e 17' }
  },
  {
    mat: 'Inata',
    q: 'Durante a saída do neutrófilo do vaso sanguíneo para o tecido inflamado (diapedese), quais moléculas medeiam o rolamento inicial e a adesão firme no endotélio, nessa ordem?',
    opts: [
      'Integrinas no rolamento inicial e Selectinas na adesão firme',
      'Receptores CD35 no rolamento e IgA na adesão firme',
      'Selectinas no rolamento e Integrinas na adesão firme',
      'Molécula C1q no rolamento e CD3+ na adesão firme'
    ],
    ok: 2,
    dicaErro: 'Primeiro ocorre uma interação fraca de desaceleração ("deslizar/rolar"), seguida pelo travamento firme antes da passagem entre células endoteliais.',
    exp: 'Mandou bem! Primeiro as selectinas promovem o rolamento; depois quimiocinas ativam as integrinas, que garantem a adesão firme antes da transmigração.',
    src: { pdf: 'inata', page: 10 }
  },
  {
    mat: 'Inata',
    q: 'Um cão apresenta deficiência congênita de C3 do sistema complemento, mantendo produção normal de anticorpos. Qual par de funções efetoras na cascata canônica fica gravemente comprometido?',
    opts: [
      'Apresentação via MHC-I e seleção positiva de timócitos',
      'Opsonização por C3b e quimiotaxia/inflamação por C3a/C5a',
      'Secreção de IgA dimérica com componente secretor mucoso',
      'Reconhecimento de dsRNA viral pelo receptor TLR3 endossomal'
    ],
    ok: 1,
    dicaErro: 'C3 é o ponto de convergência das três vias canônicas do complemento, originando tanto uma opsonina quanto os fragmentos quimiotáticos e a convertase de C5.',
    exp: 'Perfeito! Na cascata canônica, sem C3 não há formação de C3b (opsonização via CD35/CR1), nem C3a/C5a (inflamação e forte quimiotaxia por C5a), nem MAC (C5b-C9).',
    src: { pdf: 'inata', page: 21 }
  },
  {
    mat: 'Inata',
    q: 'Um gato inala esporos fúngicos que alcançam os alvéolos pulmonares. Qual macrófago residente atua primeiro no pulmão e qual é o seu equivalente residente no fígado?',
    opts: [
      'Micróglia no pulmão; Osteoclasto nos sinusoides hepáticos',
      'Histiócito no pulmão; Micróglia nos sinusoides hepáticos',
      'Osteoclasto no pulmão; Histiócito nos sinusoides hepáticos',
      'Macrófago alveolar no pulmão; Célula de Kupffer no fígado'
    ],
    ok: 3,
    dicaErro: 'O macrófago pulmonar recebe o nome da estrutura respiratória onde reside; o hepático leva um epônimo anatômico clássico.',
    exp: 'Correto! Os macrófagos teciduais incluem macrófago alveolar (pulmão), célula de Kupffer (fígado), micróglia (SNC), histiócito (conjuntivo) e osteoclasto (osso).',
    src: { pdf: 'inata', page: 14, ext: 'Tizard, 9ª ed.' }
  },

  // Adaptativa (5)
  {
    mat: 'Adaptativa',
    q: 'Um vírus reduz drasticamente a expressão de MHC-I na célula epitelial infectada para escapar dos linfócitos T CD8+. Qual célula detecta a perda desse sinal inibitório e favorece a lise da célula infectada?',
    opts: [
      'Célula NK (Natural Killer)',
      'Linfócito B de memória esplênico',
      'Linfócito T CD4+ regulador (Treg)',
      'Plasmócito residente na medula óssea'
    ],
    ok: 0,
    dicaErro: 'Existe um linfócito da imunidade inata cujo equilíbrio de ativação depende justamente da presença normal de MHC-I como freio inibitório.',
    exp: 'Show! As células NK usam o MHC-I normal como sinal inibitório; quando o vírus reduz o MHC-I, a perda desse freio associada a ligantes ativadores favorece a citotoxicidade pela NK.',
    src: { pdf: 'adapt', page: 8 }
  },
  {
    mat: 'Adaptativa',
    q: 'Um cão com parasitismo intenso por helmintos intestinais desenvolve eosinofilia e elevação de IgE. Qual subpopulação de T CD4+ e quais citocinas coordenam essa resposta?',
    opts: [
      'Th1 secretando IFN-γ e IL-2',
      'Th2 secretando IL-4, IL-5 e IL-13',
      'Th17 secretando IL-17 e IL-22',
      'Treg secretando IL-10 e TGF-β'
    ],
    ok: 1,
    dicaErro: 'Diferencie os quatro perfis auxiliares: intracelulares/macrófagos, helmintos/alergias, neutrófilos/fungos e imunorregulação.',
    exp: 'Isso! O perfil Th2 secreta IL-4, IL-5 e IL-13, promovendo troca para IgE e recrutamento/ativação de eosinófilos e mastócitos contra helmintos.',
    src: { pdf: 'adapt', page: 19, ext: 'Abbas / Tizard' }
  },
  {
    mat: 'Adaptativa',
    q: 'Um laboratório veterinário realiza tipagem genética de histocompatibilidade (MHC) em amostras de cães e de bovinos. Quais siglas identificam o MHC dessas duas espécies?',
    opts: [
      'BoLA em cães e DLA em bovinos',
      'SLA em cães e ELA em bovinos',
      'DLA em cães e BoLA em bovinos',
      'RLA em cães e SLA em bovinos'
    ],
    ok: 2,
    dicaErro: 'Relacione a abreviação de cada espécie doméstica em inglês ao sufixo "LA" (Leukocyte Antigen).',
    exp: 'Acertou! DLA significa Dog Leukocyte Antigen (cães) e BoLA significa Bovine Leukocyte Antigen (bovinos).',
    src: { pdf: 'adapt', page: 3 }
  },
  {
    mat: 'Adaptativa',
    q: 'Na citometria de fluxo de um cão, utiliza-se o marcador de superfície CD3+ para quantificar todos os linfócitos T circulantes. Qual é a função do complexo CD3+?',
    opts: [
      'Secretar imunoglobulina IgM pentamérica diretamente no plasma',
      'Apresentar peptídeos exógenos extracelulares às células NK',
      'Mediar adesão de neutrófilos ao endotélio via integrinas',
      'Transduzir para o interior do linfócito T o sinal do TCR'
    ],
    ok: 3,
    dicaErro: 'O receptor TCR liga-se ao complexo peptídeo-MHC externamente, mas precisa de uma proteína associada para enviar o sinal intracelular.',
    exp: 'Exato! O complexo CD3+ acopla-se ao TCR e transmite para o citoplasma o sinal de ativação após o reconhecimento antigênico; todo linfócito T é CD3+.',
    src: { pdf: 'adapt', page: 10 }
  },
  {
    mat: 'Adaptativa',
    q: 'Um cão apresenta infecção cutânea por fungos e bactérias extracelulares com intenso recrutamento de neutrófilos. Qual subpopulação de T CD4+ comanda essa resposta?',
    opts: [
      'Th17 (via IL-17 e IL-22)',
      'T CD8+ citotóxico (via MHC-I)',
      'Th2 (via IL-4 e IgE)',
      'Treg (via IL-10 e FoxP3)'
    ],
    ok: 0,
    dicaErro: 'Esse subtipo auxiliar promove inflamação rica em neutrófilos nas barreiras mucosas e cutâneas contra fungos e bactérias extracelulares.',
    exp: 'Boa! As células Th17 liberam IL-17 e IL-22 para recrutar neutrófilos e reforçar a defesa contra bactérias extracelulares e fungos.',
    src: { pdf: 'adapt', page: 20, ext: 'Abbas / Tizard' }
  },

  // Anticorpos (5)
  {
    mat: 'Anticorpos',
    q: 'Um cão apresenta febre, prostração e trombocitopenia acentuada 10 dias após parasitismo por carrapatos, com PCR positiva para Ehrlichia canis e IgG ainda inicial/baixa. Qual é o estágio mais compatível?',
    opts: [
      'Estágio crônico com aplasia medular e pancitopenia',
      'Estágio agudo inicial da erliquiose canina',
      'Estágio subclínico de portador assintomático',
      'Memória sorológica pós-cura sem agente ativo'
    ],
    ok: 1,
    dicaErro: 'Correlacione o curto intervalo pós-infecção (10 dias), a detecção molecular direta do agente e os títulos ainda baixos/iniciais de IgG.',
    exp: 'Acertou! Na fase aguda (semanas 1–3), os sinais surgem, as plaquetas tendem a cair e a IgG inicia sua ascensão enquanto a PCR já detecta a bactéria.',
    src: { pdf: 'antic', page: 19 }
  },
  {
    mat: 'Anticorpos',
    q: 'Qual classe de imunoglobulina atua nas secreções intestinais e respiratórias em formato dimérico (com cadeia J e componente secretor) realizando neutralização não inflamatória?',
    opts: [
      'IgM pentamérica sérica',
      'IgE monomérica tecidual',
      'IgA dimérica secretora',
      'IgD de membrana B'
    ],
    ok: 2,
    dicaErro: 'Ela recebe um "escudo" epitelial chamado componente secretor que a protege da degradação enzimática nas superfícies mucosas.',
    exp: 'Exato! A IgA dimérica ganha o componente secretor ao atravessar o epitélio e realiza exclusão imune nas mucosas sem causar inflamação.',
    src: { pdf: 'antic', page: 8, ext: 'Anticorpos p. 5 e 8' }
  },
  {
    mat: 'Anticorpos',
    q: 'Por que a IgM produzida precocemente na infecção aguda consegue ativar a via clássica do sistema complemento com eficiência tão elevada?',
    opts: [
      'Forma pentâmero (10 sítios Fab) e expõe regiões Fc para C1q',
      'É monômero pequeno que atravessa barreiras epiteliais livremente',
      'Fixa-se em mastócitos via Fcε liberando histamina quimiotática',
      'É o isótipo mais abundante do soro crônico superando a IgG'
    ],
    ok: 0,
    dicaErro: 'Lembre-se de que Fab liga o antígeno em múltiplos pontos, enquanto a região Fc recruta a subunidade C1q para iniciar a via clássica.',
    exp: 'Perfeito! Sendo um pentâmero unido pela cadeia J (10 sítios Fab de ligação ao antígeno), a IgM ligada expõe regiões Fc que recrutam C1q e ativam a via clássica com máxima eficiência.',
    src: { pdf: 'antic', page: 5, ext: 'Anticorpos p. 5–6' }
  },
  {
    mat: 'Anticorpos',
    q: 'Uma célula infectada por vírus é recoberta por anticorpos IgG específicos e destruída por uma célula NK que reconhece a porção Fc desses anticorpos. Como se denomina esse mecanismo?',
    opts: [
      'Exclusão imune em mucosas',
      'Neutralização simples de toxina',
      'Ativação da via das lectinas',
      'Citotoxicidade dependente de anticorpo (ADCC)'
    ],
    ok: 3,
    dicaErro: 'Trata-se de uma morte celular executada por célula efetora (NK) guiada pelo anticorpo ligado à célula-alvo.',
    exp: 'Isso mesmo! Na ADCC, a célula NK utiliza receptores Fc para reconhecer células-alvo opsonizadas por IgG e induzir sua apoptose.',
    src: { pdf: 'antic', page: 12 }
  },
  {
    mat: 'Anticorpos',
    q: 'Um cão desenvolve urticária generalizada e edema facial 15 minutos após picada de inseto. Qual isótipo de anticorpo sensibiliza mastócitos e basófilos nessa reação alérgica imediata?',
    opts: [
      'IgG1 monomérica sérica',
      'IgE ligada a receptores Fcε',
      'IgD de linfócitos B',
      'IgA dimérica secretora'
    ],
    ok: 1,
    dicaErro: 'É o isótipo de menor concentração sérica, induzido por IL-4/Th2, que permanece ancorado em mastócitos e basófilos.',
    exp: 'Acertou! A IgE liga-se a mastócitos e basófilos e, ao cruzar com o alérgeno, dispara degranulação rápida de histamina (hipersensibilidade Tipo I).',
    src: { pdf: 'antic', page: 9 }
  },

  // Vacinação WSAVA 2024 (5)
  {
    mat: 'Vacinação',
    q: 'Um filhote recebeu vacinas essenciais às 6, 9 e 12 semanas de idade, mas o tutor pergunta se o protocolo primário já está completo. Segundo a WSAVA 2024, o que ainda é necessário?',
    opts: [
      'Aplicar meia dose imediata por causa do baixo peso corporal',
      'Dose >=16 semanas e reforço às 26 sem (ou sorologia >=4 sem pós-dose)',
      'Encerrar o esquema, pois três doses até 12 semanas fecham a janela',
      'Substituir as próximas doses por vacina contra Giardia spp.'
    ],
    ok: 1,
    dicaErro: 'Anticorpos maternos (MDA) podem persistir além de 12 semanas em alguns filhotes; verifique a idade mínima final da série primária e o intervalo até a sorologia ou revacinação.',
    exp: 'Mandou bem! Pela WSAVA 2024, a série inicial deve ir até >=16 semanas, com revacinação recomendada às 26 semanas (6 meses) ou sorologia >=4 semanas após a última dose (>=20 sem).',
    src: { pdf: 'wsava', page: 12, ext: 'WSAVA 2024 p. 10, 12 e 17' }
  },
  {
    mat: 'Vacinação',
    q: 'Qual é o risco clínico imediato caso uma vacina viva atenuada intranasal contra Bordetella bronchiseptica seja inadvertidamente injetada por via subcutânea em um cão?',
    opts: [
      'Imunidade de mucosa mais rápida sem qualquer reação local',
      'Proteção cruzada imediata contra adenovírus canino tipo 1',
      'Reação local grave, hepatopatia aguda (necrose) e risco de morte',
      'Soroconversão discreta equivalente à formulação oral'
    ],
    ok: 2,
    dicaErro: 'Vacinas vivas de mucosa são formuladas exclusivamente para administração intranasal ou oral; aplicá-las por via parenteral pode desencadear evento adverso grave.',
    exp: 'Atenção salva-vidas! A injeção subcutânea da vacina intranasal viva de Bordetella pode causar reação local grave, hepatopatia grave (necrose hepática) e morte.',
    src: { pdf: 'wsava', page: 29, ext: 'WSAVA 2024 p. 13 e 29' }
  },
  {
    mat: 'Vacinação',
    q: 'Três meses após receber vacina antirrábica na região interescapular, uma gata apresenta nódulo firme de 2,5 cm no local. Pela Regra 3-2-1 da WSAVA 2024, qual é a conduta imediata?',
    opts: [
      'Acompanhar mensalmente por 6 meses com mensuração seriada por paquímetro',
      'Puncionar para citologia aspirativa repetida e infiltrar corticoide local',
      'Aplicar compressa morna e observar regressão espontânea após 4 semanas',
      'Realizar biópsia incisional imediata para investigar possível SSIF'
    ],
    ok: 3,
    dicaErro: 'Pela Regra 3-2-1, massa ainda presente aos 3 meses ou maior que 2 cm indica investigação histopatológica sem comprometer margem cirúrgica radical futura.',
    exp: 'Correto! Pela Regra 3-2-1 (presente aos 3 meses, >2 cm ou crescendo após 1 mês), indica-se biópsia incisional (não excisional) para diagnosticar SSIF antes de cirurgia radical.',
    src: { pdf: 'wsava', page: 25 }
  },
  {
    mat: 'Vacinação',
    q: 'Um abrigo recebe um filhote de cão de 5 semanas sem histórico vacinal, em ambiente de alta rotatividade. Qual conduta segue a Tabela 3 da WSAVA 2024?',
    opts: [
      'Vacinar na admissão com VVM (4 sem a 5 meses) + intranasal respiratória',
      'Manter quarentena de 2 semanas sem vacinas até completar 12 semanas',
      'Administrar apenas vacinas inativadas combinadas após 8 semanas de idade',
      'Aplicar vacina VVM semanalmente até que o filhote complete 16 semanas'
    ],
    ok: 0,
    dicaErro: 'Em abrigos o risco de exposição é imediato, mas revacinações semanais não são recomendadas; lembre os intervalos corretos para VVM parenteral e mucosa.',
    exp: 'Isso aí! Em abrigos, inicia-se VVM na admissão a partir de 1 mês (4 semanas) a cada 2–3 semanas até 5 meses, além de Bordetella + CPiV intranasal na admissão (p. 22–23 e 29).',
    src: { pdf: 'wsava', page: 22, ext: 'WSAVA 2024 Tab. 3 (p. 22–23)' }
  },
  {
    mat: 'Vacinação',
    q: 'Um tutor pede para aplicar apenas meia dose da vacina polivalente em seu Pinscher de 1,8 kg e congelar a metade restante para o reforço. Qual orientação está correta pela WSAVA 2024?',
    opts: [
      'Reduzir a dose para 0,5 mL apenas em raças toy com histórico alérgico',
      'Manter dose completa da bula e conservar entre 2 e 8 °C sem congelar',
      'Fracionar a dose somente em vacinas VVM que contenham cepa CAV-2',
      'Manter dose cheia apenas na antirrábica, dividindo a polivalente'
    ],
    ok: 1,
    dicaErro: 'Considere tanto a recomendação da WSAVA sobre dose padrão em cães pequenos quanto a temperatura segura da cadeia fria.',
    exp: 'Perfeito! A WSAVA 2024 não recomenda dar menos que a dose completa em cães pequenos/muito pequenos e exige armazenamento entre 2 e 8 °C sem congelamento.',
    src: { pdf: 'wsava', page: 24, ext: 'WSAVA 2024 p. 24, 27 e 32' }
  }
];

const OBJETIVAS = [
  // =========================================================================
  // SIMULADO 1 (12 questões: 4 mc, 3 vf, 3 caso, 2 topografia)
  // =========================================================================
  {
    id: 'o1', sim: 1, mat: 'Componentes', tipo: 'mc', especie: 'Comparada (Aves e Mamíferos)',
    q: 'Sobre a localização dos órgãos linfoides primários de maturação dos linfócitos B e T nas espécies domésticas, assinale a alternativa CORRETA:',
    opts: [
      'Em aves, os linfócitos B amadurecem na medula óssea e os linfócitos T na Bursa de Fabricius.',
      'Em primatas e roedores, os linfócitos T amadurecem na medula óssea e os B no timo.',
      'Em todas as espécies mamíferas, as Placas de Peyer do jejuno regridem até ~1 ano de vida.',
      'Em cordeiros (ruminantes jovens), as Placas de Peyer ileais maturam células B até ~1 ano.'
    ],
    ok: 3,
    dicaErro: 'Diferencie o órgão primário universal dos linfócitos T daqueles locais espécie-específicos onde ocorre a maturação dos linfócitos B.',
    explicacaoOpcoes: [
      'Nas aves ocorre o inverso: linfócitos B maturam na Bursa de Fabricius e linfócitos T maturam no timo.',
      'Inverteu os órgãos: T sempre matura no timo; em primatas e roedores, B matura na medula óssea.',
      'As Placas de Peyer do jejuno permanecem por toda a vida adulta atuando como órgão linfoide secundário; quem regride até ~1 ano são as do íleo.',
      'Em ruminantes jovens (modelo clássico em cordeiros), até ~90% das Placas de Peyer ficam no íleo atuando como órgão primário B até ~1 ano de idade (também descritas em suínos, equinos e cães, com variações experimentais).'
    ],
    exp: 'Enquanto o timo matura linfócitos T em todas as espécies, a maturação B ocorre na Bursa (aves), medula óssea (primatas/roedores) e Placas de Peyer do íleo até ~1 ano (modelo clássico em cordeiros).',
    src: { pdf: 'comp', page: 15, ext: 'Componentes p. 12–15' }
  },
  {
    id: 'o2', sim: 1, mat: 'Componentes', tipo: 'topografia', especie: 'Mamíferos Domésticos',
    contexto: 'Durante uma aula prática de histologia comparada, você observa uma lâmina de órgão linfoide secundário encapsulado conectado a vasos linfáticos aferentes e eferentes. Na zona periférica externa aparecem folículos ricos em linfócitos B; na zona intermediária, linfócitos T e células dendríticas; e na porção central, cordões com plasmócitos e macrófagos.',
    q: 'Qual estrutura anatômica e respectiva característica funcional correspondem exatamente à peça analisada?',
    opts: [
      'Linfonodo clássico — intercepta e filtra antígenos transportados pela linfa regional.',
      'Baço típico — filtra o sangue circulante na polpa vermelha e realiza hemocaterese.',
      'Timo juvenil — realiza seleção positiva dos timócitos na zona medular externa.',
      'Linfonodo suíno invertido — apresenta folículos de células B na zona periférica.'
    ],
    ok: 0,
    dicaErro: 'Observe a via de chegada dos antígenos (vasos linfáticos) e a distribuição anatômica de fora para dentro das populações B e T.',
    explicacaoOpcoes: [
      'O linfonodo clássico (cão, gato, bovino, equino) filtra a linfa e dispõe folículos B no córtex externo, linfócitos T no paracórtex e plasmócitos/macrófagos na medula.',
      'O baço não possui vasos linfáticos aferentes nem se organiza em córtex/paracórtex/medula; ele filtra sangue por polpa branca e polpa vermelha.',
      'O timo é um órgão linfoide primário sem vasos linfáticos aferentes e sem folículos B corticais.',
      'No suíno o linfonodo é invertido (folículos corticais no interior e medula na periferia), exatamente o oposto da disposição externa descrita.'
    ],
    exp: 'A presença de vasos linfáticos aferentes associada a córtex externo (B), paracórtex (T) e medula central (plasmócitos/macrófagos) identifica o linfonodo clássico.',
    src: { pdf: 'comp', page: 19, ext: 'Tizard, 9ª ed. (linfonodo clássico vs suíno)' }
  },
  {
    id: 'o3', sim: 1, mat: 'Componentes', tipo: 'vf',
    q: 'Julgue as afirmativas sobre história da imunologia, linhas de defesa e sistema linfático:',
    afirmacoes: [
      'No experimento de Louis Pasteur com Pasteurella multocida, galinhas inoculadas com cultura envelhecida desenvolveram proteção ativa contra desafio letal posterior.',
      'As três linhas de defesa operam em sequência: barreiras físicas/químicas/biológicas, imunidade inata rápida sem memória clássica e imunidade adaptativa específica.',
      'A linfa transporta lipídios absorvidos no intestino e drena líquido intersticial em excesso, apresentando grande predomínio celular de linfócitos.',
      'A medula óssea amarela concentra tecido hematopoiético ativo (CD34+ em cães; Sca-1+ no modelo murino), sendo o único local com plasmócitos de longa vida.'
    ],
    opts: [
      'Apenas I, II e III estão corretas.',
      'Apenas I, III e IV estão corretas.',
      'Apenas II e IV estão corretas.',
      'Todas as afirmativas estão corretas.'
    ],
    ok: 0,
    dicaErro: 'Revise a diferença funcional entre medula óssea vermelha e medula óssea amarela nos ossos longos de animais adultos.',
    explicacaoOpcoes: [
      'As afirmativas I, II e III reproduzem fielmente os slides de Pasteur (p. 3), linhas de defesa (p. 4) e linfa/sistema linfático (p. 6–7), enquanto a IV inverte medula vermelha e amarela.',
      'A afirmativa IV é falsa porque quem possui tecido hematopoiético ativo (CD34+ em mamíferos e Sca-1+ em modelo murino) e aloja plasmócitos é a medula vermelha, não a amarela (adiposa).',
      'A afirmativa I é verdadeira (base da atenuação vacinal) e a IV é falsa por trocar medula vermelha por amarela.',
      'A afirmativa IV invalida o conjunto ao atribuir atividade hematopoiética primária à medula amarela.'
    ],
    exp: 'I, II e III estão corretas; na IV, a medula amarela é tecido adiposo de reserva, enquanto a hematopoiese (CD34+ / Sca-1+ murino) e o abrigo de plasmócitos ocorrem na medula vermelha.',
    src: { pdf: 'comp', page: 16, ext: 'Componentes p. 3–7 e 16' }
  },
  {
    id: 'o7', sim: 1, mat: 'Inata', tipo: 'topografia',
    contexto: 'Na triagem celular da imunidade inata, macrófagos e células dendríticas expressam diferentes receptores de reconhecimento de padrões (TLRs) na membrana plasmática e em endossomos internos para identificar ameaças distintas.',
    q: 'Qual associação identifica CORRETAMENTE todos os cinco pares receptor TLR ↔ ligante microbiano (PAMP)?',
    opts: [
      'TLR3 → flagelina; TLR4 → DNA CpG; TLR5 → dsRNA; TLR7/8 → LPS; TLR9 → ssRNA viral.',
      'TLR3 → dsRNA; TLR4 → LPS; TLR5 → flagelina; TLR7/8 → ssRNA; TLR9 → DNA CpG.',
      'TLR3 → lipoproteína; TLR4 → manose; TLR5 → ssRNA; TLR7/8 → flagelina; TLR9 → LPS.',
      'TLR3 → LPS; TLR4 → ssRNA; TLR5 → DNA CpG; TLR7/8 → dsRNA; TLR9 → flagelina.'
    ],
    ok: 1,
    dicaErro: 'Separe os receptores que ficam em endossomos internos (ligando ácidos nucleicos) daqueles de superfície voltados a estruturas da parede ou locomoção bacteriana.',
    explicacaoOpcoes: [
      'Trocou os alvos: TLR3 vê dsRNA viral, TLR4 vê LPS, TLR5 vê flagelina, TLR7/8 vê ssRNA e TLR9 vê DNA CpG.',
      'Todos os cinco pares clássicos estão corretos: TLR3 (dsRNA), TLR4 (LPS), TLR5 (flagelina), TLR7/8 (ssRNA) e TLR9 (DNA CpG).',
      'Lipoproteínas/lipopeptídeos bacterianos são ligantes clássicos de TLR2, manose liga lectinas (MBL) e os demais alvos foram trocados.',
      'Inverteu completamente ligantes de superfície (LPS/flagelina) e ácidos nucleicos endossomais.'
    ],
    exp: 'Os receptores TLRs de superfície reconhecem LPS (TLR4) e flagelina (TLR5), enquanto os endossomais reconhecem dsRNA (TLR3), ssRNA (TLR7/8) e DNA CpG (TLR9).',
    src: { pdf: 'inata', page: 3, ext: 'Tizard / Abbas (TLRs)' }
  },
  {
    id: 'o8', sim: 1, mat: 'Inata', tipo: 'vf',
    q: 'Sobre a resposta inflamatória aguda, o mecanismo da febre e o comportamento doentio (sickness behavior), analise as afirmativas:',
    afirmacoes: [
      'Os cinco sinais cardinais da inflamação local são calor, rubor, tumor (edema), dor e perda da função.',
      'IL-1, IL-6 e TNF-α estimulam a expressão de COX-2 no hipotálamo e a produção de prostaglandinas, elevando o ponto de ajuste térmico.',
      'No comportamento doentio, o músculo aumenta a síntese proteica anabólica e o fígado interrompe a produção de proteínas de fase aguda.',
      'A febre moderada favorece o amadurecimento de células dendríticas e dificulta a replicação de diversos patógenos sensíveis ao calor.'
    ],
    opts: [
      'Apenas I e III estão corretas.',
      'Apenas I, II e IV estão corretas.',
      'Apenas II e III estão corretas.',
      'Todas as afirmativas estão corretas.'
    ],
    ok: 1,
    dicaErro: 'Avalie cuidadosamente o comportamento metabólico do músculo e do fígado sob ação sistêmica de IL-1, IL-6 e TNF-α.',
    explicacaoOpcoes: [
      'A afirmativa III inverte os efeitos no músculo e no fígado, enquanto II e IV também são verdadeiras.',
      'Correta: I (5 sinais cardinais), II (via IL-1/IL-6/TNF-α → COX-2 → PGE2) e IV (benefícios imunológicos da febre) estão exatas.',
      'A afirmativa III é falsa porque no comportamento doentio o músculo sofre catabolismo proteico (fadiga) e o fígado PRODUZ proteínas de fase aguda (PCR, fibrinogênio).',
      'A afirmativa III invalida o conjunto ao inverter o metabolismo muscular e hepático na inflamação sistêmica.'
    ],
    exp: 'As afirmativas I, II e IV estão corretas; a III erra porque o comportamento doentio provoca catabolismo proteico muscular e estímulo hepático à síntese de proteínas de fase aguda.',
    src: { pdf: 'inata', page: 17, ext: 'Imunidade Inata p. 6, 8 e 17' }
  },
  {
    id: 'o9', sim: 1, mat: 'Inata', tipo: 'caso', especie: 'Canina',
    contexto: 'Um cão sofre uma mordedura contaminada no membro pélvico. Em poucas horas, ocorre intenso extravasamento de neutrófilos da corrente sanguínea para a derme lesionada, seguido pela captura e digestão das bactérias opsonizadas no foco infeccioso.',
    q: 'Qual alternativa descreve corretamente a sequência da diapedese e os receptores envolvidos na fagocitose opsonizada?',
    opts: [
      'Integrinas no rolamento e selectinas na adesão firme; IgG liga CR1 (CD35) e C3b liga FcγR.',
      'Quimiotaxia por C5a antes do rolamento endotelial; C3b opsoniza exclusivamente via CD32.',
      'Selectinas (rolamento), integrinas (adesão), transmigração e C5a; IgG via CD32 e C3b via CD35.',
      'Selectinas travam a transmigração até que plasmócitos locais secretem IgD opsonizante.'
    ],
    ok: 2,
    dicaErro: 'Ordene cronologicamente as etapas vasculares/teciduais da saída do neutrófilo e relacione cada opsonina (anticorpo vs complemento) ao seu receptor no fagócito.',
    explicacaoOpcoes: [
      'Inverteu selectinas/integrinas e trocou CR1/CD35 (receptor de C3b) por receptores Fcγ (como FcγRI e FcγRII/CD32 para IgG).',
      'A quimiotaxia direciona o neutrófilo após a transmigração vascular; além disso, C3b liga-se ao receptor CR1 (CD35).',
      'Correta: rolamento (selectinas) → adesão firme (integrinas) → transmigração → quimiotaxia (C5a), com opsonização por IgG (FcγRI / CD32) e C3b (CR1 / CD35).',
      'Selectinas facilitam (não bloqueiam) a saída dos neutrófilos, e IgD não atua como opsonina.'
    ],
    exp: 'Na diapedese, o neutrófilo rola via selectinas, adere via integrinas, realiza transmigração e segue quimiotaxia (C5a); na fagocitose, IgG liga receptores Fcγ (FcγRI/CD32) e C3b liga CR1 (CD35).',
    src: { pdf: 'inata', page: 12, ext: 'Imunidade Inata p. 10, 12 + Tizard' }
  },
  {
    id: 'o13', sim: 1, mat: 'Adaptativa', tipo: 'mc',
    q: 'Sobre o reconhecimento de antígenos por linfócitos T e B e as funções das três classes do MHC, assinale a alternativa CORRETA:',
    opts: [
      'Linfócitos B reconhecem apenas peptídeos no MHC-I, enquanto linfócitos T ligam antígenos solúveis.',
      'MHC-II é expresso em hemácias anucleadas de mamíferos para apresentar vírus às células NK.',
      'O marcador CD3+ identifica exclusivamente linfócitos B produtores de anticorpos e macrófagos.',
      'MHC-I apresenta a T CD8+, MHC-II (APCs) apresenta a T CD4+ e MHC-III codifica C4, C2, Fator B e TNF-α.'
    ],
    ok: 3,
    dicaErro: 'Diferencie quem exige apresentação por APC (linfócito T) de quem reconhece o antígeno nativo diretamente (linfócito B), e lembre que MHC-III não apresenta antígenos.',
    explicacaoOpcoes: [
      'Inverteu T e B: o BCR do linfócito B reconhece o antígeno diretamente, enquanto o TCR do linfócito T exige apresentação no MHC por uma APC.',
      'Hemácias de mamíferos são anucleadas e não expressam MHC-II; ademais, antígenos intracelulares vão pelo MHC-I.',
      'CD3+ é a proteína sinalizadora acoplada ao TCR, presente em todos os linfócitos T (nunca em linfócitos B ou macrófagos).',
      'Correta: MHC-I fica em quase todas as células nucleadas (apresenta endógenos a T CD8+), MHC-II predomina nas APCs profissionais (apresenta exógenos a T CD4+) e MHC-III codifica C4, C2, Fator B e TNF-α.'
    ],
    exp: 'O MHC-I (células nucleadas) apresenta peptídeos intracelulares a T CD8+, o MHC-II (APCs) apresenta peptídeos fagocitados a T CD4+ e o MHC-III codifica moléculas solúveis (C4, C2, Fator B e TNF-α).',
    src: { pdf: 'adapt', page: 4, ext: 'Adaptativa p. 2, 4 e 10' }
  },
  {
    id: 'o14', sim: 1, mat: 'Adaptativa', tipo: 'vf',
    q: 'Considere as subpopulações efetoras de linfócitos T CD4+ auxiliares e suas funções:',
    afirmacoes: [
      'Linfócitos Th1 produzem IFN-γ e ativam macrófagos para eliminar patógenos intracelulares.',
      'Linfócitos Th2 liberam IL-4, IL-5 e IL-13, estimulando resposta contra helmintos, IgE e eosinófilos.',
      'Linfócitos Th17 secretam IL-17 e IL-22 para recrutar neutrófilos contra bactérias extracelulares e fungos.',
      'Linfócitos Treg produzem grande quantidade de perforinas para destruir células tumorais sem MHC-I.'
    ],
    opts: [
      'Apenas I e IV estão corretas.',
      'Apenas II, III e IV estão corretas.',
      'Apenas I, II e III estão corretas.',
      'Todas as afirmativas estão corretas.'
    ],
    ok: 2,
    dicaErro: 'Verifique qual célula realmente usa perforinas na ausência de MHC-I e qual é a verdadeira função imunorreguladora (IL-10/TGF-β) das células Treg.',
    explicacaoOpcoes: [
      'A afirmativa IV é incorreta (descreve células NK), enquanto II e III também estão corretas.',
      'A afirmativa IV é falsa e a I é verdadeira.',
      'Estão corretas I (Th1/IFN-γ), II (Th2/IL-4,5,13) e III (Th17/IL-17,22); a IV erra ao atribuir função citotóxica de NK às células Treg.',
      'A afirmativa IV é falsa porque Treg secretam IL-10 e TGF-β para supressão imune e autotolerância.'
    ],
    exp: 'Th1 (IFN-γ), Th2 (IL-4/5/13) e Th17 (IL-17/22) estão corretos; já as Treg atuam na imunorregulação e autotolerância (IL-10/TGF-β), sem ação citotóxica via perforinas contra ausência de MHC-I.',
    src: { pdf: 'adapt', page: 18, ext: 'Adaptativa p. 18–20 + Abbas' }
  },
  {
    id: 'o19', sim: 1, mat: 'Anticorpos', tipo: 'mc',
    q: 'Sobre a natureza bioquímica das imunoglobulinas, seus locais de síntese e a ordem decrescente de concentração no soro sanguíneo, assinale a alternativa CORRETA:',
    opts: [
      'São glicoproteínas de plasmócitos; ordem sérica: IgM > IgG > IgA > IgE > IgD.',
      'São glicoproteínas de plasmócitos; ordem sérica: IgG > IgM > IgA > IgD / IgE.',
      'São proteínas hepáticas de fase aguda; ordem sérica: IgG > IgA > IgM > IgD / IgE.',
      'São glicoproteínas secretadas por células T; ordem sérica: IgA > IgG > IgM > IgE > IgD.'
    ],
    ok: 1,
    dicaErro: 'Confirme tanto a célula efetora produtora de anticorpos solúveis quanto qual isótipo predomina em maior concentração no soro.',
    explicacaoOpcoes: [
      'Embora sejam glicoproteínas secretadas por plasmócitos, a IgG (não a IgM) tem a maior concentração sérica.',
      'Correta: imunoglobulinas são glicoproteínas (BCRs solúveis) secretadas por plasmócitos, com ordem decrescente no soro IgG > IgM > IgA > IgD / IgE.',
      'O fígado produz proteínas do complemento e de fase aguda (PCR, fibrinogênio), não imunoglobulinas.',
      'Linfócitos T expressam TCR (não secretam imunoglobulinas), e a ordem no soro começa por IgG.'
    ],
    exp: 'Anticorpos são glicoproteínas secretadas por plasmócitos (forma solúvel do BCR), cuja concentração sérica obedece à ordem IgG > IgM > IgA > IgD / IgE.',
    src: { pdf: 'antic', page: 3, ext: 'Anticorpos p. 2–3' }
  },
  {
    id: 'o20', sim: 1, mat: 'Anticorpos', tipo: 'mc',
    q: 'Assinale a alternativa que associa CORRETAMENTE os cinco isótipos de imunoglobulinas às suas respectivas conformações estruturais e papéis biológicos:',
    opts: [
      'IgM monômero crônico; IgG pentâmero mucoso; IgA dímero sérico; IgE de BCR; IgD alérgica.',
      'IgM dímero secretor; IgG monômero alérgico; IgA pentâmero agudo; IgE sérica alta; IgD hepática.',
      'IgM pentâmero agudo; IgG monômero sérico; IgA dímero mucoso; IgE alérgica; IgD receptor BCR.',
      'IgM monômero sérico; IgG dímero mucoso; IgA pentâmero agudo; IgE receptor BCR; IgD opsonizante.'
    ],
    ok: 2,
    dicaErro: 'Confira cada par: quem tem formato pentamérico (5 Ys) na fase aguda, quem é dímero com componente secretor nas mucosas e quem atua como BCR.',
    explicacaoOpcoes: [
      'Inverteu completamente IgM (pentâmero de fase aguda) e IgG (monômero sistêmico), além de trocar IgE e IgD.',
      'IgA não é pentâmero, IgE circula em traços ligada a mastócitos/basófilos e IgD não é produzida pelo fígado.',
      'Correta: resume com precisão IgM (pentâmero + cadeia J), IgG (monômero sistêmico/crônico), IgA (dímero + componente secretor), IgE (alergia/helmintos) e IgD (BCR).',
      'Embaralhou todas as estruturas e funções entre IgM, IgG, IgA, IgE e IgD.'
    ],
    exp: 'IgM (pentâmero, cadeia J) lidera a fase aguda; IgG (monômero) domina o soro e a memória; IgA (dímero + componente secretor) protege mucosas; IgE atua em alergias/helmintos e IgD atua como BCR.',
    src: { pdf: 'antic', page: 5, ext: 'Anticorpos p. 5–10' }
  },
  {
    id: 'o25', sim: 1, mat: 'Vacinação', tipo: 'caso', especie: 'Cães e Gatos',
    contexto: 'Em uma clínica no Brasil (região endêmica para raiva, leptospirose e FeLV, com vacinas comerciais adequadas aos sorogrupos locais), chegam dois pacientes para atualização vacinal: um cão jovem adulto domiciliado e uma gata de 9 meses com acesso supervisionado ao quintal e contato ocasional com gatos da vizinhança.',
    q: 'De acordo com as diretrizes WSAVA 2024, quais vacinas são consideradas ESSENCIAIS para esses dois pacientes, respectivamente?',
    opts: [
      'Cão: CDV, CAV-2, CPV, Raiva e Leptospirose; Gata: FPV, FCV, FHV-1, Raiva e FeLV.',
      'Cão: apenas Raiva e CCoV parenteral; Gata: apenas FPV inativada e vacina contra PIF intranasal.',
      'Cão: CAV-1 vivo modificado e bacterina contra Giardia; Gata: apenas FCV intranasal após 1 ano.',
      'Cão: apenas Bordetella intranasal e CPV; Gata: FPV, Microsporum canis e FIV com adjuvante.'
    ],
    ok: 0,
    dicaErro: 'Considere quais doenças são classificadas como essenciais em áreas endêmicas segundo as Tabelas 1 e 2 da WSAVA 2024, incluindo as particularidades etárias felinas.',
    explicacaoOpcoes: [
      'Correta: na WSAVA 2024, em áreas endêmicas com vacinas adequadas aos sorogrupos locais, cães recebem CDV, CAV-2, CPV, Raiva e Leptospirose; gatos <1 ano em áreas endêmicas recebem FPV, FCV, FHV-1, Raiva e FeLV (somente FeLV negativos).',
      'CCoV e PIF são vacinas NÃO recomendadas pela WSAVA 2024 por ausência de evidência clínica suficiente.',
      'CAV-1 foi substituído por CAV-2, e a vacina contra Giardia não é recomendada.',
      'Microsporum canis não é recomendada e FIV não é essencial (nem licenciada na maior parte do mundo).'
    ],
    exp: 'A WSAVA 2024 define como essenciais em regiões endêmicas: CDV, CAV-2, CPV, Raiva e Leptospirose (com sorogrupos adequados) para cães; e FPV, FCV, FHV-1, Raiva e FeLV (<1 ano ou risco em áreas prevalentes) para gatos.',
    src: { pdf: 'wsava', page: 12, ext: 'WSAVA 2024 Tab. 1 (p. 12) e Tab. 2 (p. 17–20)' }
  },
  {
    id: 'o26', sim: 1, mat: 'Vacinação', tipo: 'caso', especie: 'Canina',
    contexto: 'Um filhote de cão que mamou colostro normalmente nas primeiras horas de vida inicia sua série vacinal essencial com 8 semanas, recebendo doses às 8, 12 e 16 semanas de idade. O tutor pergunta se só precisa retornar daqui a 12 meses.',
    q: 'Pelas diretrizes WSAVA 2024 sobre anticorpos maternos (MDA) e janela de suscetibilidade, qual é a orientação CORRETA?',
    opts: [
      'Dispensar retorno até 12 meses, pois 95% dos MDA decaem com meia-vida de apenas 12 horas.',
      'Manter retorno só aos 16 meses, já que na janela de suscetibilidade os MDA permitem vacinação plena.',
      'Reiniciar doses anuais de VVM por toda a vida adulta para compensar a baixa duração da memória B.',
      'Revacinar às 26 semanas (~6 meses) ou realizar sorologia >=4 sem após a última dose.'
    ],
    ok: 3,
    dicaErro: 'Pense na duração real da meia-vida dos MDA colostrais e na idade recomendada pela WSAVA 2024 para estreitar a janela de suscetibilidade pós-16 semanas.',
    explicacaoOpcoes: [
      'Os MDA (~95% absorvidos nas primeiras 4–24h do colostro) têm meia-vida de ~9 a 10 dias (não 12 horas) e podem bloquear vacinas até >12–16 semanas.',
      'Na janela de suscetibilidade ocorre o oposto: os MDA já estão baixos para proteger contra o vírus da rua, mas ainda altos para neutralizar a vacina.',
      'Vacinas VVM essenciais induzem memória de longa duração, sendo revacinadas em adultos a cada >=3 anos (trienal).',
      'Correta: a WSAVA 2024 recomenda revacinar às 26 semanas (~6 meses) em vez de esperar 12–16 meses — ou testar sorologia >=4 semanas após a última dose (>=20 semanas).'
    ],
    exp: 'Os MDA (meia-vida de 9–10 dias) podem persistir até >=16 semanas; por isso a WSAVA 2024 recomenda reforço às 26 semanas (~6 meses) ou sorologia >=4 semanas pós-dose >=16 semanas.',
    src: { pdf: 'wsava', page: 8, ext: 'WSAVA 2024 p. 8, 10, 12 e 30' }
  },

  // =========================================================================
  // SIMULADO 2 (12 questões: 4 mc, 3 vf, 3 caso, 2 topografia)
  // =========================================================================
  {
    id: 'o4', sim: 2, mat: 'Componentes', tipo: 'mc',
    q: 'Sobre a medula óssea vermelha e amarela e o processo contínuo de recirculação dos linfócitos, assinale a alternativa CORRETA:',
    opts: [
      'A medula óssea amarela é a principal sede de células-tronco hematopoiéticas CD34+ e plasmócitos.',
      'Linfócitos T virgens que entram no linfonodo permanecem retidos ali sem nunca retornar ao sangue.',
      'Na medula óssea vermelha ocorre apenas reserva lipídica, sem diferenciação celular imune.',
      'Medula vermelha abriga CD34+ e plasmócitos; linfócitos recirculam por HEVs e ducto torácico.'
    ],
    ok: 3,
    dicaErro: 'Associe a medula vermelha à função hematopoiética/imune e lembre que os linfócitos patrulham continuamente do sangue para os linfonodos e de volta pela linfa.',
    explicacaoOpcoes: [
      'Inverteu medula amarela (adiposa/reserva) com medula vermelha (hematopoiética ativa e depósito de plasmócitos).',
      'Linfócitos que não encontram seu antígeno específico saem pela linfa eferente e retornam à circulação sanguínea pelo ducto torácico.',
      'Quem armazena gordura é a medula amarela; a vermelha produz células sanguíneas e imunes.',
      'Correta: a medula vermelha abriga precursores hematopoiéticos (CD34+ em mamíferos; Sca-1+ murino) e plasmócitos de longa vida, enquanto linfócitos recirculam sangue → HEVs → linfonodo → linfa eferente → ducto torácico → sangue.'
    ],
    exp: 'A medula óssea vermelha origina linhagens hematopoiéticas (CD34+ / Sca-1+ murino) e aloja plasmócitos de longa duração, enquanto os linfócitos recirculam entre sangue, HEVs, linfonodos e ducto torácico.',
    src: { pdf: 'comp', page: 16, ext: 'Componentes p. 16 e 22' }
  },
  {
    id: 'o5', sim: 2, mat: 'Componentes', tipo: 'topografia', especie: 'Suína',
    contexto: 'Na necropsia de um suíno jovem, o patologista secciona um linfonodo mesentérico e observa que o tecido nodular denso (folículos de linfócitos B) está concentrado na porção mais interna do órgão, enquanto o tecido semelhante à medula e os seios drenantes localizam-se na periferia.',
    q: 'Qual particularidade anatômica explica esse achado e qual função geral do sistema linfático esse órgão mantém?',
    opts: [
      'Linfonodo suíno de arquitetura invertida — mantém drenagem da linfa e apresentação antigênica.',
      'Inversão patológica por linfoma — ocorre porque suínos não possuem linfonodos encapsulados.',
      'Polpa branca do baço suíno — bombeia linfa arterializada realizando hemocaterese cortical.',
      'Atrofia da medula amarela suína — substitui completamente o timo e as Placas de Peyer locais.'
    ],
    ok: 0,
    dicaErro: 'Tizard destaca uma espécie doméstica clássica cujo linfonodo possui córtex interno e medula periférica como variação anatômica fisiológica.',
    explicacaoOpcoes: [
      'Correta: os suínos apresentam linfonodos de arquitetura invertida fisiologicamente (córtex interno e medula periférica), preservando filtração linfática e ativação imune.',
      'Suínos possuem linfonodos normalmente; essa disposição interna-externa é anatômica normal da espécie, não neoplasia.',
      'O baço filtra sangue (polpa branca e vermelha) e não possui córtex/medula linfonodais.',
      'Suínos mantêm timo juvenil, Placas de Peyer e linfonodos funcionais; medula amarela é apenas reserva adiposa.'
    ],
    exp: 'Em suínos (e poucos outros mamíferos), o linfonodo apresenta arquitetura invertida normal, com folículos/córtex no interior e tecido medular na periferia, mantendo sua função de filtração da linfa.',
    src: { pdf: 'comp', page: 19, ext: 'Tizard, 9ª ed. (linfonodo invertido suíno)' }
  },
  {
    id: 'o10', sim: 2, mat: 'Inata', tipo: 'mc',
    q: 'Sobre as três vias de ativação do sistema complemento e seus principais produtos efetores, assinale a alternativa CORRETA:',
    opts: [
      'Via Clássica por hidrólise de C3; Alternativa por IgG/IgM + C1; Lectinas por receptores TLR4.',
      'Via Alternativa (hidrólise de C3), Clássica (IgG/IgM + C1) e Lectinas (ex.: MBL + manose).',
      'Complexo MAC (C1, C2 e C4) abre poros nucleares, enquanto C3b atua como citocina anti-inflamatória.',
      'Fragmento C3b promove broncoconstrição anafilática, enquanto C5a bloqueia a diapedese neutrofílica.'
    ],
    ok: 1,
    dicaErro: 'Diferencie o gatilho de cada uma das três vias do complemento (hidrólise espontânea, imunocomplexo ou carboidrato microbiano) e as funções de C3b versus C5a.',
    explicacaoOpcoes: [
      'Inverteu as vias: hidrólise espontânea de C3 pertence à via Alternativa, enquanto a Clássica depende tipicamente de complexos IgG/IgM ligados a C1 (e TLR4 não inicia o complemento).',
      'Correta: identifica os gatilhos típicos das três vias (Alternativa = hidrólise de C3; Clássica = IgG/IgM + C1; Lectinas = lectinas como MBL ligando manose), gerando C3b, C3a/C5a e MAC.',
      'O MAC é formado pelos componentes terminais C5b-C9 na membrana do patógeno, causando lise osmótica.',
      'C3b é a principal opsonina (liga-se a CD35), e C5a é uma anafilatoxina quimiotática que ATRAI neutrófilos.'
    ],
    exp: 'As vias Alternativa (C3), Clássica (IgG/IgM + C1) e das Lectinas (MBL/ficolinas + açúcares) convergem para gerar C3b (opsonização), C3a/C5a (inflamação/quimiotaxia) e MAC C5b-C9 (lise osmótica).',
    src: { pdf: 'inata', page: 21, ext: 'Imunidade Inata p. 21 e 23–26' }
  },
  {
    id: 'o11', sim: 2, mat: 'Inata', tipo: 'vf',
    q: 'Avalie as afirmativas sobre macrófagos residentes teciduais e cinética celular na inflamação aguda:',
    afirmacoes: [
      'Monócitos circulantes migram por diapedese para os tecidos e diferenciam-se em macrófagos recrutados, chegando horas após os neutrófilos.',
      'Macrófagos morrem obrigatoriamente após uma única fagocitose sem jamais englobar neutrófilos apoptóticos.',
      'Macrófagos residentes nos tecidos (muitos de origem embrionária) incluem células de Kupffer no fígado e macrófagos alveolares nos pulmões.',
      'No sistema nervoso central, os macrófagos residentes são chamados de micróglia; no tecido conjuntivo, histiócitos; e no osso, osteoclastos.'
    ],
    opts: [
      'Apenas I e II estão corretas.',
      'Apenas II e III estão corretas.',
      'Apenas I, III e IV estão corretas.',
      'Todas as afirmativas estão corretas.'
    ],
    ok: 2,
    dicaErro: 'Compare a capacidade de sobrevivência e limpeza tecidual do macrófago em relação ao neutrófilo após a chegada ao foco inflamatório.',
    explicacaoOpcoes: [
      'A afirmativa II é falsa, enquanto III e IV descrevem corretamente os macrófagos teciduais residentes.',
      'A afirmativa II é incorreta e I e IV são verdadeiras.',
      'Correta: I (monócitos recrutados após neutrófilos), III (Kupffer/alveolar, incluindo origem embrionária dos residentes) e IV (micróglia/histiócito/osteoclasto) estão exatas.',
      'A afirmativa II invalida o conjunto porque macrófagos realizam fagocitose repetidamente e fagocitam neutrófilos apoptóticos.'
    ],
    exp: 'I, III e IV estão corretas (monócitos recrutados chegam após neutrófilos e residentes têm nomes específicos por órgão); a II erra porque macrófagos fagocitam repetidamente e removem neutrófilos apoptóticos.',
    src: { pdf: 'inata', page: 15, ext: 'Imunidade Inata p. 14–15 + Tizard' }
  },
  {
    id: 'o15', sim: 2, mat: 'Adaptativa', tipo: 'vf',
    q: 'Analise as proposições sobre células Natural Killer (NK), linfócitos T CD8+ e nomenclatura do MHC veterinário:',
    afirmacoes: [
      'As células NK pertencem à imunidade adaptativa e expressam receptores TCR clonais e imunoglobulinas de superfície.',
      'Quando um vírus reduz o MHC-I da célula infectada, a perda desse sinal inibitório junto a ligantes ativadores favorece a citotoxicidade pela NK.',
      'O linfócito T CD8+ citotóxico libera perforinas e granzimas após reconhecer peptídeos intracelulares exibidos no MHC-I.',
      'As siglas espécie-específicas do MHC são: DLA (bovinos), BoLA (cães), ELA (suínos), SLA (equinos) e RLA (aves).'
    ],
    opts: [
      'Apenas I e IV estão corretas.',
      'Apenas II e III estão corretas.',
      'Apenas I, II e III estão corretas.',
      'Apenas II, III e IV estão corretas.'
    ],
    ok: 1,
    dicaErro: 'Avalie a origem inata versus adaptativa das células NK e traduza as iniciais em inglês das siglas do MHC veterinário.',
    explicacaoOpcoes: [
      'Tanto I (NK é inata, sem TCR/BCR) quanto IV (embaralhou as siglas das espécies) são falsas.',
      'Correta: II (perda de MHC-I + ligantes ativadores favorecem ação da NK) e III (T CD8+ com perforinas/granzimas via MHC-I) são verdadeiras.',
      'A afirmativa I é falsa porque células NK pertencem à imunidade inata e não possuem TCR nem BCR.',
      'A afirmativa IV é falsa porque o correto é DLA (cães), RLA (coelhos), BoLA (bovinos), ELA (equinos) e SLA (suínos).'
    ],
    exp: 'II e III estão corretas; I erra ao classificar NK como adaptativa (sem TCR/BCR, NK é inata), e IV embaralha DLA (cães), RLA (coelhos), BoLA (bovinos), ELA (equinos) e SLA (suínos).',
    src: { pdf: 'adapt', page: 8, ext: 'Adaptativa p. 3, 7–8 e 21' }
  },
  {
    id: 'o16', sim: 2, mat: 'Adaptativa', tipo: 'mc',
    q: 'Sobre a ativação coestimulada do linfócito B e as diferenças cinéticas entre resposta humoral primária e secundária, assinale a alternativa CORRETA:',
    opts: [
      'Na resposta primária, o pico sérico de anticorpos é mais alto e mais rápido que na secundária, predominando IgG desde o dia 1.',
      'APC usa B7 para coestimular T auxiliar, que ativa B (plasmócito/memória); a resposta secundária é mais rápida e rica em IgG.',
      'Linfócitos B ativados diferenciam-se apenas em neutrófilos de vida curta, sem gerar células B de memória.',
      'A resposta secundária é mais lenta que a primária porque todas as células de memória retornam ao timo para nova seleção.'
    ],
    ok: 1,
    dicaErro: 'Compare a primeira exposição (fase de latência maior, pico menor, IgM inicial) com a reexposição mediada por células de memória.',
    explicacaoOpcoes: [
      'Inverteu as duas curvas: a resposta primária é mais lenta, menor e inicialmente dominada por IgM; a secundária é rápida, alta e dominada por IgG.',
      'Correta: descreve a coestimulação (B7 na APC + citocinas do T auxiliar → plasmócitos e memória) e o perfil rápido/elevado de IgG na secundária.',
      'Linfócitos B diferenciam-se em plasmócitos secretores e células B de memória, nunca em neutrófilos.',
      'A resposta secundária é muito mais rápida justamente porque células B de memória já existem nos órgãos secundários.'
    ],
    exp: 'A ativação ótima do B requer coestimulação T-dependente (B7 + citocinas), gerando plasmócitos e memória; na reexposição, a resposta secundária é rápida, intensa e dominada por IgG de alta afinidade.',
    src: { pdf: 'adapt', page: 23 }
  },
  {
    id: 'o21', sim: 2, mat: 'Anticorpos', tipo: 'mc',
    q: 'Sobre os mecanismos efetores desencadeados pelos anticorpos, qual associação dupla está CORRETA?',
    opts: [
      'Neutralização: abre poros MAC no vírus; ADCC: plasmócito fagocita bactéria ligada à IgD.',
      'Opsonização: IgA ativa via das lectinas; Neutralização: célula NK lisa enterócitos via IgE alérgica.',
      'Opsonização: IgG liga FcγRI (CD64) e FcγRII (CD32); ADCC: NK lisa alvos com IgG.',
      'ADCC: complemento C1q perfura o patógeno; Opsonização: IgM liga TCR de neutrófilos.'
    ],
    ok: 2,
    dicaErro: 'Diferencie quem facilita a fagocitose via receptores Fcγ nos fagócitos de quem recruta células NK para lisar células infectadas.',
    explicacaoOpcoes: [
      'Neutralização apenas impede adesão/entrada viral ou ação de toxina (quem forma poros é o MAC); plasmócitos não fagocitam.',
      'Via das lectinas depende de MBL/ficolinas (não IgA), e neutralização não envolve lise por células NK.',
      'Correta: na opsonização, a porção Fc da IgG liga-se a receptores Fcγ (como FcγRI/CD64 e FcγRII/CD32) dos fagócitos; na ADCC, células NK lisam alvos cobertos por anticorpo.',
      'C1q inicia a via clássica do complemento (não ADCC), e neutrófilos não possuem TCR.'
    ],
    exp: 'Anticorpos atuam por neutralização (bloqueio), opsonização (via receptores FcγRI/CD64 e FcγRII/CD32 em fagócitos), ADCC (lise por célula NK) e ativação da via clássica do complemento.',
    src: { pdf: 'antic', page: 12, ext: 'Anticorpos p. 12–14' }
  },
  {
    id: 'o22', sim: 2, mat: 'Anticorpos', tipo: 'caso', especie: 'Canina',
    contexto: 'Um cão tratado parcialmente meses atrás retorna para reavaliação sorológica e hematológica de Ehrlichia canis. No momento, está clinicamente ativo, sem febre ou hemorragias, com plaquetas dentro da referência, porém apresenta título elevado de IgG anti-Ehrlichia.',
    q: 'Com base nos perfis dos três estágios da Erliquiose Canina, qual é a interpretação clínica CORRETA?',
    opts: [
      'Estágio agudo inicial, que tipicamente cursa com plaquetopenia acentuada e IgG ainda ausente.',
      'Estágio crônico terminal, caracterizado por aplasia medular grave e pancitopenia persistente.',
      'Cicatriz vacinal de rotina contra cinomose, sem relação sorológica com Ehrlichia canis.',
      'Quadro compatível com estágio subclínico (ou IgG residual pós-tratamento), exigindo PCR se suspeita.'
    ],
    ok: 3,
    dicaErro: 'Considere tanto a aparência clínica saudável com plaquetas normais e IgG alta quanto o limite de uma sorologia IgG isolada após terapia prévia.',
    explicacaoOpcoes: [
      'No estágio agudo (semanas 1–3) há tendência à queda acentuada de plaquetas, sinais clínicos evidentes e IgG em ascensão inicial.',
      'No estágio crônico ocorre nova queda grave das plaquetas (pancitopenia) e risco de morte, diferente do hemograma atual.',
      'A IgG dosada é específica para Ehrlichia canis e não reflete imunidade contra cinomose.',
      'Correta: o perfil (ausência de sinais + plaquetas recuperadas + IgG alta) é típico do estágio subclínico, embora IgG elevada isolada também possa persistir após depuração recente, exigindo PCR/acompanhamento.'
    ],
    exp: 'Na erliquiose canina, normalização plaquetária sem sinais e IgG alta são compatíveis com a fase subclínica (podendo também refletir anticorpos residuais pós-tratamento; PCR ajuda a confirmar persistência).',
    src: { pdf: 'antic', page: 19 }
  },
  {
    id: 'o23', sim: 2, mat: 'Anticorpos', tipo: 'topografia',
    contexto: 'Ao interpretar a curva temporal diagnóstica clássica de uma infecção viral (comparando viremia detectável por PCR, curva de IgM e curva de IgG na primeira exposição e em uma reexposição posterior), o clínico precisa escolher o exame adequado a cada janela.',
    q: 'Qual leitura descreve CORRETAMENTE a cinética dos marcadores ao longo da infecção primária e da reexposição?',
    opts: [
      'PCR positivo inicial; IgM dá pico agudo (~7–14 d); IgG sobe depois e explode na reexposição.',
      'Na infecção aguda inicial, a IgG atinge pico máximo antes mesmo de o PCR detectar o agente viral.',
      'A IgM permanece em títulos máximos pela vida toda após a cura, enquanto a IgG cai em 48 horas.',
      'Uma dosagem única de IgG positiva confirma obrigatoriamente infecção viral aguda ativa no dia da coleta.'
    ],
    ok: 0,
    dicaErro: 'Considere a ordem cronológica entre detecção molecular do agente (conforme amostra/coleta) e surgimento sequencial dos dois isótipos sorológicos.',
    explicacaoOpcoes: [
      'Correta: reproduz a cinética clássica (p. 17): PCR precoce (dependendo do agente/amostra) → pico transitório de IgM (~7–14 d) → elevação/persistência de IgG → resposta rápida e alta de IgG na reexposição.',
      'A soroconversão demora dias; na fase aguda precoce o PCR detecta o patógeno antes da subida de IgG.',
      'Inverteu o comportamento de IgM (transitória na fase aguda) e IgG (persistente como memória).',
      'IgG isolada pode representar cicatriz sorológica de infecção antiga ou vacinação, exigindo correlação com clínica/PCR/pareamento.'
    ],
    exp: 'A cinética diagnóstica mostra PCR positivo na viremia inicial (conforme agente e momento da coleta), pico transitório de IgM na fase aguda e subida posterior e persistente de IgG (mais rápida/alta na reexposição).',
    src: { pdf: 'antic', page: 17 }
  },
  {
    id: 'o27', sim: 2, mat: 'Vacinação', tipo: 'vf',
    q: 'Julgue as afirmativas sobre tecnologias vacinais na WSAVA 2024 e a substituição de CAV-1 por CAV-2:',
    afirmacoes: [
      'Vacinas vivas modificadas (VVM) são altamente imunogênicas, dispensam adjuvante e costumam induzir imunidade celular e humoral duradoura.',
      'Vacinas inativadas são geralmente mais seguras em gestantes, porém costumam exigir adjuvantes e múltiplas doses para imunizar.',
      'Vacinas com vetor Canarypox entregam genes de patógenos (como CDV ou FeLV) sem se replicar plenamente em mamíferos, dispensando adjuvante em gatos.',
      'Vacinas modernas usam CAV-2 em vez de CAV-1 porque a CAV-1 causava edema corneano ("olho azul"), enquanto CAV-2 dá proteção cruzada segura.'
    ],
    opts: [
      'Apenas I e III estão corretas.',
      'Apenas II e IV estão corretas.',
      'Apenas I, II e III estão corretas.',
      'Todas as afirmativas estão corretas.'
    ],
    ok: 3,
    dicaErro: 'Verifique com cuidado cada tecnologia vacinal (inclusive se existem exceções quanto a adjuvantes) e o motivo histórico da troca de CAV-1 para CAV-2.',
    explicacaoOpcoes: [
      'Tanto II (inativadas geralmente exigem adjuvantes/múltiplas doses) quanto IV (CAV-2 vs CAV-1) também estão corretas.',
      'I (VVM) e III (Canarypox) também estão corretas conforme a página 7 e Tabela 2 (p. 18 e 20).',
      'A afirmativa IV também é verdadeira: na p. 30 a WSAVA explica exatamente que CAV-2 protege de forma cruzada contra CAV-1 sem causar "olhos azuis".',
      'Todas as quatro afirmações estão corretas (p. 7, 17, 20 e 30), inclusive preservando que inativadas geralmente (nem todas, há opções felinas sem adjuvante) usam adjuvante.'
    ],
    exp: 'Todas estão corretas: VVM são potentes sem adjuvante; inativadas geralmente exigem adjuvante/doses múltiplas; Canarypox é vetor seguro sem adjuvante; e CAV-2 protege contra CAV-1 evitando "olho azul".',
    src: { pdf: 'wsava', page: 7, ext: 'WSAVA 2024 p. 7, 17, 20 e 30' }
  },
  {
    id: 'o28', sim: 2, mat: 'Vacinação', tipo: 'caso', especie: 'Canina (Abrigo)',
    contexto: 'Você assume a responsabilidade técnica de um abrigo municipal com alta rotatividade de cães de rua e ninhadas de filhotes a partir de 4 semanas de idade. Um auxiliar sugere esperar 14 dias de quarentena antes de vacinar e diluir a vacina intranasal para injetá-la por via subcutânea nos cães agitados.',
    q: 'Segundo as diretrizes de abrigo da WSAVA 2024, qual é a conduta CORRETA?',
    opts: [
      'Aguardar 14 dias de quarentena sem vacinação para evitar interferência de estresse ambiental.',
      'Vacinar na admissão com VVM (4 sem a 5 meses) + intranasal respiratória, proibindo via SC.',
      'Aplicar metade da dose em cada filhote e administrar Bordetella intranasal por via subcutânea.',
      'Utilizar exclusivamente vacinas inativadas na entrada do abrigo por gerarem proteção em 24 horas.'
    ],
    ok: 1,
    dicaErro: 'Avalie o risco imediato de surto na admissão em abrigos e a segurança de via das vacinas vivas de mucosa respiratória.',
    explicacaoOpcoes: [
      'Aguardar 14 dias em abrigo expõe animais suscetíveis a surtos graves de cinomose, parvovirose e complexo respiratório.',
      'Correta: WSAVA Tab. 3 (p. 22–23) recomenda VVM imediata na admissão (a partir de 1 mês/4 sem a cada 2–3 sem até 5 meses) + Bordetella/CPiV intranasal (nunca parenteral, p. 29).',
      'Nunca se reduz a dose vacinal e injetar Bordetella viva intranasal SC causa reação local grave, hepatopatia e óbito.',
      'Vacinas inativadas demoram mais e exigem duas doses para induzir proteção, sendo inferiores às VVM/intranasais em abrigos.'
    ],
    exp: 'Em abrigos (WSAVA 2024), aplica-se VVM imediatamente na admissão (filhotes desde 4 sem a cada 2–3 sem até 5 meses) e vacina respiratória intranasal (desde 3 sem), jamais injetando a intranasal por via SC.',
    src: { pdf: 'wsava', page: 22, ext: 'WSAVA 2024 Tab. 3 (p. 22–23) e p. 29' }
  },
  {
    id: 'o29', sim: 2, mat: 'Vacinação', tipo: 'caso', especie: 'Felina',
    contexto: 'Na rotina felina de uma clínica, um refrigerador antigo congelou na prateleira superior a -2 °C os frascos ali guardados. Além disso, uma gata vacinada há 4 meses no espaço interescapular retornou com massa firme de 1,8 cm que persistiu desde a aplicação.',
    q: 'Qual conjunto de decisões técnicas atende rigorosamente às diretrizes WSAVA 2024?',
    opts: [
      'Usar as vacinas descongeladas lentamente e aguardar a massa atingir 3 cm antes de biopsiar.',
      'Conservar entre -2 °C e 2 °C e realizar excisão simples imediata sem biópsia prévia.',
      'Descartar lotes congelados (manter 2–8 °C), evitar escápula e fazer biópsia incisional.',
      'Reconstituir as vacinas do dia pela manhã e aplicar sempre na escápula indolor.'
    ],
    ok: 2,
    dicaErro: 'Considere os limites térmicos da cadeia fria (sem congelamento) e os critérios de persistência e modalidade diagnóstica da Regra 3-2-1.',
    explicacaoOpcoes: [
      'Vacinas que congelaram perdem potência e segurança (devem ser descartadas), e a massa que persistiu aos 4 meses já atende ao critério de 3 meses da Regra 3-2-1.',
      'Congelar (-2 °C) inutiliza vacinas e a biópsia deve ser incisional (pois excisão curativa de SSIF precisa ser radical após diagnóstico).',
      'Correta: cadeia fria deve ficar entre 2–8 °C sem congelar; nunca aplicar SC interescapular em gatos; e massa persistente aos 4 meses (>=3 meses) exige biópsia incisional (não excisional) para investigar SSIF.',
      'Reconstituir vacinas em lote faz perder potência (especialmente CDV) e a região interescapular é contraindicada em gatos.'
    ],
    exp: 'Lotes que congelaram devem ser descartados (manter 2–8 °C, p. 24 e 27); em gatos, evita-se a região interescapular e aplica-se a Regra 3-2-1 (presente aos 3 meses, >2 cm ou crescendo após 1 mês → biópsia incisional, p. 25).',
    src: { pdf: 'wsava', page: 25, ext: 'WSAVA 2024 p. 24–25 e 27' }
  },

  // =========================================================================
  // SIMULADO 3 (12 questões: 4 mc, 3 vf, 3 caso, 2 topografia)
  // =========================================================================
  {
    id: 'o6', sim: 3, mat: 'Componentes', tipo: 'caso', especie: 'Canina',
    contexto: 'Um cão submetido a cirurgia extensa na região inguinal desenvolve fibrose cicatricial que obstrui os vasos linfáticos aferentes do membro pélvico direito, evoluindo com edema acentuado do membro e menor drenagem de células dendríticas daquela região.',
    q: 'Qual par de funções fisiológicas do sistema linfático explica diretamente esse quadro clínico-imunológico?',
    opts: [
      'Drenagem de líquido intersticial excedente e condução de antígenos aos linfonodos regionais.',
      'Reabsorção venosa de proteínas plasmáticas e filtração de hemácias velhas nos capilares linfáticos.',
      'Recirculação arterial de linfócitos virgens e produção medular direta de anticorpos IgG.',
      'Transporte exclusivo de plaquetas esplênicas e absorção gástrica de aminoácidos essenciais.'
    ],
    ok: 0,
    dicaErro: 'Relacione o acúmulo de fluido intersticial (linfedema) ao papel anatômico dos vasos aferentes até o órgão secundário regional.',
    explicacaoOpcoes: [
      'Correta: vasos linfáticos drenam o excesso de fluido intersticial (prevenindo edema) e transportam antígenos/células dendríticas até os linfonodos regionais.',
      'Hemácias senescentes são removidas pelo baço (hemocaterese na polpa vermelha), não por capilares linfáticos periféricos.',
      'Anticorpos IgG sistêmicos são secretados por plasmócitos na medula/órgãos secundários, não pelos vasos linfáticos.',
      'A linfa drena líquido intersticial, transporta lipídios intestinais e células imunes, sem transportar plaquetas esplênicas.'
    ],
    exp: 'A obstrução linfática impede a drenagem do líquido intersticial (gerando linfedema) e reduz o transporte de antígenos e células sentinelas até os linfonodos regionais.',
    src: { pdf: 'comp', page: 6, ext: 'Componentes p. 6 e 19' }
  },
  {
    id: 'o31', sim: 3, mat: 'Componentes', tipo: 'vf',
    q: 'Avalie as afirmativas sobre seleção tímica dos linfócitos T e evolução etária dos órgãos linfoides primários:',
    afirmacoes: [
      'No córtex do timo ocorre a seleção positiva, na qual sobrevivem timócitos capazes de reconhecer o MHC próprio sem afinidade excessiva.',
      'Na junção corticomedular e na medula (ou mesmo no córtex para antígenos ubíquos) ocorre seleção negativa contra peptídeo próprio–MHC, gerando deleção clonal ou Treg.',
      'Em mamíferos adultos, após a involução do timo, a Bursa de Fabricius assume a maturação contínua de linfócitos B na pelve.',
      'Com o envelhecimento, o timo e a Bursa de Fabricius (nas aves) diminuem de tamanho e são parcialmente substituídos por tecido adiposo.'
    ],
    opts: [
      'Apenas I, II e IV estão corretas.',
      'Apenas II e III estão corretas.',
      'Apenas I e III estão corretas.',
      'Todas as afirmativas estão corretas.'
    ],
    ok: 0,
    dicaErro: 'Avalie qual classe animal realmente possui Bursa de Fabricius e confira o destino fisiológico dos órgãos primários no envelhecimento.',
    explicacaoOpcoes: [
      'Correta: I (seleção positiva cortical), II (seleção negativa contra peptídeo próprio–MHC com apoptose/Treg) e IV (involução etária de timo e Bursa aviária) estão exatas.',
      'A afirmativa III é incorreta e I e IV são verdadeiras.',
      'A afirmativa III é falsa porque mamíferos não possuem Bursa de Fabricius (exclusiva de aves); além disso, II e IV são verdadeiras.',
      'A afirmativa III invalida o conjunto ao atribuir Bursa de Fabricius a mamíferos.'
    ],
    exp: 'I, II e IV estão corretas (seleção positiva/negativa no timo contra peptídeo próprio–MHC, com geração de Treg e involução etária); III erra porque a Bursa de Fabricius é exclusiva das aves.',
    src: { pdf: 'comp', page: 13, ext: 'Componentes p. 13–14 + Tizard/Abbas' }
  },
  {
    id: 'o12', sim: 3, mat: 'Inata', tipo: 'caso', especie: 'Canina',
    contexto: 'Um cão sofre uma queimadura térmica estéril (sem contaminação bacteriana) no dorso. Após algumas horas, desenvolve edema e rubor intensos, infiltrado neutrofílico local e elevação hepática de proteína C reativa (PCR) no soro.',
    q: 'Qual mecanismo da imunidade inata explica o disparo da inflamação mesmo na ausência de microrganismos?',
    opts: [
      'Ativação da via das lectinas pela manose normalmente exposta na superfície de queratinócitos intactos.',
      'Reconhecimento de peptídeos próprios por TCR de linfócitos T CD8+ citotóxicos na epiderme superficial.',
      'Ativação imediata da via clássica por complexos de IgE e complemento na derme reticular.',
      'Liberação de DAMPs (alarminas) por células lesionadas, ativando PRRs e IL-1, IL-6 e TNF-α.'
    ],
    ok: 3,
    dicaErro: 'Diferencie moléculas endógenas liberadas por necrose/estresse tecidual das vias adaptativas mediadas por anticorpos ou TCR.',
    explicacaoOpcoes: [
      'A via das lectinas reconhece resíduos de manose característicos de microrganismos, não de células saudáveis intactas.',
      'A resposta inflamatória hiperaguda de uma queimadura estéril é iniciada pela imunidade inata, não por ativação clonal de T CD8+.',
      'A IgE não ativa eficazmente a via clássica do complemento e participa de hipersensibilidade Tipo I alérgica.',
      'Correta: células danificadas liberam DAMPs/alarminas que ativam PRRs das sentinelas, liberando IL-1, IL-6 e TNF-α (inflamação + PCR hepática).'
    ],
    exp: 'Mesmo sem infecção, o dano tecidual libera DAMPs (alarminas), ativando células sentinelas via PRRs para produzir citocinas inflamatórias (IL-1, IL-6, TNF-α) e proteínas de fase aguda.',
    src: { pdf: 'inata', page: 3, ext: 'Imunidade Inata p. 3, 6 e 18' }
  },
  {
    id: 'o32', sim: 3, mat: 'Inata', tipo: 'mc',
    q: 'Sobre os componentes enzimáticos e funções homeostáticas do sistema complemento nos mamíferos, assinale a alternativa CORRETA:',
    opts: [
      'Na via Alternativa, C3(H2O)Bb inicia em fase fluida e C3bBb atua como convertase na superfície.',
      'Na via das Lectinas, anticorpos IgM ativam o complexo C1qrs independentemente de açúcares da parede fúngica.',
      'Em animais saudáveis sem infecção, todas as 30 proteínas do complemento circulam continuamente na forma lítica ativa.',
      'O sistema complemento limita-se à lise de bactérias, sem participar da remoção de imunocomplexos nem do reparo tecidual.'
    ],
    ok: 0,
    dicaErro: 'Distinga a convertase inicial solúvel da via alternativa daquela ancorada na membrana microbiana, e considere o estado basal em animais saudáveis.',
    explicacaoOpcoes: [
      'Correta: na via Alternativa, a hidrólise espontânea de C3 forma a convertase inicial em fase fluida C3(H2O)Bb; na superfície microbiana, C3b + Fator B (clivado por D) forma C3bBb.',
      'A via das Lectinas é ativada pela ligação de lectinas (como MBL) a açúcares microbianos; quem depende de IgM/IgG + C1 é a via Clássica.',
      'As cerca de 30 proteínas do complemento circulam de forma inativa em animais saudáveis (p. 20 e 22).',
      'Além da defesa, o complemento remove imunocomplexos, remove células danificadas e auxilia a regeneração tecidual (p. 22).'
    ],
    exp: 'Na via Alternativa, C3 hidrolisada forma C3(H2O)Bb em fase fluida e C3bBb na superfície microbiana; além de lise/opsonização, o complemento remove imunocomplexos e auxilia o reparo.',
    src: { pdf: 'inata', page: 23, ext: 'Imunidade Inata p. 20, 22 e 23' }
  },
  {
    id: 'o17', sim: 3, mat: 'Adaptativa', tipo: 'mc',
    q: 'Um cão desenvolve doença autoimune com destruição de folículos tireoidianos por linfócitos autorreativos. A falha de qual população de T CD4+ e de qual citocina está diretamente associada à perda da autotolerância periférica?',
    opts: [
      'Linfócitos Th17 e citocina pró-inflamatória IL-17.',
      'Linfócitos Treg e citocina supressora IL-10.',
      'Linfócitos Th2 e citocina eosinofílica IL-5.',
      'Linfócitos T CD8+ e enzima lítica granzima B.'
    ],
    ok: 1,
    dicaErro: 'Entre os quatro subtipos de T CD4+, apenas um atua freando respostas exageradas e mantendo a autotolerância imunológica.',
    explicacaoOpcoes: [
      'Th17 (IL-17/IL-22) promove recrutamento neutrofílico e inflamação, agravando processos inflamatórios em vez de contê-los.',
      'Correta: células T reguladoras (Treg, FoxP3+) secretam IL-10 e TGF-β para suprimir linfócitos autorreativos e preservar a autotolerância.',
      'Th2 (IL-5) recruta eosinófilos contra helmintos e participa de reações alérgicas.',
      'T CD8+ atua na citotoxicidade celular via granzimas/perforinas, não na supressão regulatória.'
    ],
    exp: 'As células Treg (CD4+ reguladoras) produzem IL-10 e TGF-β para suprimir respostas inflamatórias e manter a autotolerância, prevenindo autoimunidade.',
    src: { pdf: 'adapt', page: 20, ext: 'Adaptativa p. 15–20 + Tizard' }
  },
  {
    id: 'o18', sim: 3, mat: 'Adaptativa', tipo: 'topografia', especie: 'Equina',
    contexto: 'Um equino adulto apresenta infecção viral aguda nas células epiteliais da mucosa traqueal. O vírus replica-se no citoplasma dessas células epiteliais (células somáticas nucleadas), gerando peptídeos endógenos que são processados e exibidos na membrana plasmática para reconhecimento específico.',
    q: 'Qual combinação de molécula apresentadora espécie-específica e mecanismo efetor elimina diretamente a célula epitelial infectada?',
    opts: [
      'ELA Classe II exibindo LPS bacteriano ao linfócito B para produção imediata de IgD solúvel na mucosa.',
      'MHC Classe III exibindo dsRNA viral diretamente à célula NK para desencadear fagocitose epitelial.',
      'SLA Classe I exibindo peptídeo viral ao linfócito Th2 para indução rápida de histamina e eosinófilos.',
      'ELA Classe I exibindo peptídeo viral ao T CD8+ citotóxico (via perforinas e granzimas).'
    ],
    ok: 3,
    dicaErro: 'Verifique a sigla do MHC para equinos (Equine), lembre qual classe de MHC existe em células epiteliais nucleadas e qual linfócito T lê essa classe.',
    explicacaoOpcoes: [
      'Epitélio respiratório não é APC profissional (não usa MHC-II normalmente), vírus não possui LPS e IgD não é secretada para lise.',
      'MHC-III codifica proteínas solúveis (C4, C2, Fator B, TNF-α), não apresenta antígenos, e NK não realiza fagocitose.',
      'SLA é a sigla do MHC de suínos (Swine), não de equinos, e MHC-I não ativa Th2.',
      'Correta: equinos possuem MHC denominado ELA; células epiteliais nucleadas usam ELA Classe I para apresentar antígenos virais intracelulares ao T CD8+ (perforinas/granzimas).'
    ],
    exp: 'Nas células epiteliais nucleadas do equino, peptídeos virais intracelulares são apresentados via ELA Classe I aos linfócitos T CD8+ citotóxicos, que induzem apoptose por perforinas e granzimas.',
    src: { pdf: 'adapt', page: 3, ext: 'Adaptativa p. 3–5 e 21' }
  },
  {
    id: 'o33', sim: 3, mat: 'Adaptativa', tipo: 'vf',
    q: 'Sobre as reações de hipersensibilidade (Gell & Coombs) e suas manifestações clássicas na Medicina Veterinária, julgue as afirmativas:',
    afirmacoes: [
      'Na hipersensibilidade Tipo I (mediada por IgE), o principal órgão de choque no cão envolve fígado/TGI, e no gato envolve pulmão e TGI.',
      'Na hipersensibilidade Tipo IV (tardia), como no teste da tuberculina (PPD) em bovinos, a reação ocorre em 15 minutos via mastócitos.',
      'Na hipersensibilidade Tipo II (citotóxica, IgG/IgM), incluem-se a Isoeritrólise Neonatal em potros/gatinhos e a AHIM.',
      'Na hipersensibilidade Tipo III (imunocomplexos), ocorre o "olho azul" da Hepatite Infecciosa Canina (CAV-1), além de glomerulonefrite.'
    ],
    opts: [
      'Apenas I e II estão corretas.',
      'Apenas II e IV estão corretas.',
      'Apenas I, III e IV estão corretas.',
      'Todas as afirmativas estão corretas.'
    ],
    ok: 2,
    dicaErro: 'Compare o tempo de manifestação e os mediadores celulares da hipersensibilidade tardia em relação às reações anafiláticas imediatas.',
    explicacaoOpcoes: [
      'A afirmativa II descreve Tipo I (imediata em minutos por IgE/mastócitos), não Tipo IV.',
      'A afirmativa II é falsa e I e III são verdadeiras.',
      'Correta: I (órgãos de choque na Tipo I), III (Isoeritrólise Neonatal e AHIM na Tipo II) e IV ("olho azul"/glomerulonefrite na Tipo III) estão exatas.',
      'A afirmativa II erra ao atribuir o teste da tuberculina (Tipo IV, celular, 24–72 h, sem anticorpos) à degranulação mastocitária em 15 minutos.'
    ],
    exp: 'Tipos I (IgE; fígado/TGI no cão e pulmão/TGI no gato), II (IgG/IgM; IN e AHIM) e III (imunocomplexos; olho azul/glomerulonefrite) estão corretos; Tipo IV (PPD) é celular (24–72 h).',
    src: { pdf: 'wsava', page: 32, ext: 'Tizard, 9ª ed. (Hipersensibilidades I–IV)' }
  },
  {
    id: 'o24', sim: 3, mat: 'Anticorpos', tipo: 'mc',
    q: 'Após se recuperar de uma enterite viral aguda, um cão passa a produzir localmente anticorpos que impedem nova adesão do vírus às células epiteliais do intestino sem desencadear inflamação local. Qual mecanismo e estrutura correspondem a essa proteção?',
    opts: [
      'IgG1 monomérica transudada do soro para o lúmen intestinal ativando fortemente o MAC C5b-C9.',
      'IgA dimérica da lâmina própria (via TGF-β/BAFF), ligada a cadeia J e componente secretor.',
      'IgM pentamérica ligada a receptor Fcε de eosinófilos subepiteliais promovendo degranulação.',
      'IgD de membrana secretada na bile para opsonizar o capsídeo viral via receptor CR1.'
    ],
    ok: 1,
    dicaErro: 'Identifique o isótipo especializado em mucosas, seu formato estrutural polimérico e sua peça protetora contra proteases digestivas.',
    explicacaoOpcoes: [
      'IgG1 sistêmica e ativação do MAC promovem inflamação; na mucosa intestinal predomina exclusão imune não inflamatória.',
      'Correta: nas mucosas, TGF-β/BAFF/APRIL induzem troca para IgA, que é secretada como dímero (com cadeia J e componente secretor) realizando exclusão imune sem inflamar.',
      'IgM ativa complemento (inflamatório), e o receptor Fcε liga IgE (não IgM).',
      'IgD é BCR de membrana e não é secretada na bile para opsonizar via CR1.'
    ],
    exp: 'A IgA secretora dimérica (cadeia J + componente secretor) protege as mucosas por neutralização não inflamatória, após troca de isótipo estimulada por TGF-β/BAFF/APRIL.',
    src: { pdf: 'antic', page: 11, ext: 'Anticorpos p. 8 e 11' }
  },
  {
    id: 'o34', sim: 3, mat: 'Anticorpos', tipo: 'mc',
    q: 'Sobre a troca de isótipo mediada por linfócitos T CD4+ (CD40L-CD40) e o papel da neutralização na infecção viral tecidual, assinale a alternativa CORRETA:',
    opts: [
      'IL-4 induz troca para IgA mucosa, enquanto TGF-β induz troca exclusiva para IgE em mastócitos.',
      'IFN-γ favorece IgG opsonizante (ex.: IgG2a murina), IL-4 induz IgE e anticorpos bloqueiam disseminação.',
      'A troca de isótipo ocorre no timo sem participação de citocinas nem contato CD40L-CD40.',
      'A neutralização exige montagem do MAC (C5b-C9) para impedir a saída do vírus da célula.'
    ],
    ok: 1,
    dicaErro: 'Relacione cada citocina do linfócito T auxiliar ao isótipo induzido (dependendo da subclasse por espécie) e lembre que neutralização independe de complemento.',
    explicacaoOpcoes: [
      'Inverteu IL-4 (que induz IgE contra helmintos/alergia) e TGF-β/BAFF (que induz IgA nas mucosas).',
      'Correta: reproduz os slides ilustrados p. 11 e p. 13–14 — IFN-γ direciona subclasses de IgG (ex.: IgG2a em camundongos), IL-4 induz IgE e neutralização bloqueia infecção célula-a-célula.',
      'A troca de isótipo ocorre nos órgãos linfoides secundários pela interação B–T auxiliar (CD40-CD40L + citocinas).',
      'A neutralização bloqueia fisicamente espículas/ligantes virais sem precisar de complemento ou MAC.'
    ],
    exp: 'Na interação CD40-CD40L, IFN-γ favorece subclasses de IgG (ex.: IgG2a murina), IL-4 induz IgE e TGF-β/BAFF induzem IgA; anticorpos neutralizantes também bloqueiam disseminação entre células.',
    src: { pdf: 'antic', page: 14, ext: 'Anticorpos p. 11, 13 e 14' }
  },
  {
    id: 'o30', sim: 3, mat: 'Vacinação', tipo: 'caso', especie: 'Cães e Gatos',
    contexto: 'Um filhote de cão vacinado com VVM às 9 semanas desenvolve enterite hemorrágica por parvovírus (CPV-2) às 10 semanas de idade. Na mesma consulta, o tutor traz um cão adulto (4 anos) e uma gata adulta (3 anos), ambos saudáveis e nunca vacinados anteriormente.',
    q: 'Qual interpretação sobre o filhote e qual esquema inicial adulto estão CORRETOS segundo a WSAVA 2024?',
    opts: [
      'Falha por reversão viral da VVM; cão adulto e gata adulta exigem série completa de 4 doses VVM.',
      'Falha por dose cheia em cão jovem; cão adulto dispensa Leptospira mesmo em área endêmica.',
      'Erro de via subcutânea; gata adulta não vacinada recebe apenas dose única inativada de FPV.',
      'Incubação prévia ou janela de suscetibilidade; cão adulto toma 1 dose VVM e gata 2 doses VVM.'
    ],
    ok: 3,
    dicaErro: 'Avalie os dois motivos mais comuns de doença dias após vacinar um filhote e compare o número de doses VVM recomendado para cães vs gatos adultos sem histórico.',
    explicacaoOpcoes: [
      'A doença dias após vacinar decorre tipicamente de incubação prévia ou janela de suscetibilidade (não reversão universal), e adultos sem MDA não fazem 4 doses.',
      'Nunca se reduz a dose vacinal em cães, e em áreas endêmicas o cão adulto não vacinado recebe 2 doses de Leptospira.',
      'VVM essenciais são aplicadas por via parenteral (SC), e a gata adulta não vacinada tem recomendação de 2 doses VVM (intervalo 2–4 sem, p. 30).',
      'Correta: p. 32 explica incubação prévia ou infecção na janela de suscetibilidade; p. 12, 17 e 30 indicam 1 dose VVM essencial no cão adulto (mais raiva e 2 de Leptospira se endêmica) e 2 doses VVM (2–4 sem) na gata adulta.'
    ],
    exp: 'Doença dias após vacinar indica incubação prévia ou infecção na janela de suscetibilidade (p. 32). Em adultos sem histórico, a WSAVA 2024 indica 1 dose VVM no cão (mais 2 de Leptospira se endêmica) e 2 doses VVM no gato (p. 30).',
    src: { pdf: 'wsava', page: 32, ext: 'WSAVA 2024 p. 12, 17, 30 e 32' }
  },
  {
    id: 'o35', sim: 3, mat: 'Vacinação', tipo: 'topografia', especie: 'Felina',
    contexto: 'Você precisa estabelecer o protocolo anatômico de aplicação de vacinas subcutâneas em felinos para prevenir e diagnosticar precocemente o Sarcoma de Sítio de Injeção Felino (SSIF) conforme a WSAVA 2024.',
    q: 'Qual combinação de sítio anatômico estabelecido, registro e critério diagnóstico da Regra 3-2-1 está CORRETA?',
    opts: [
      'Aplicar na região interescapular alternando lados e fazer biópsia excisional após 6 meses.',
      'Aplicar por via intramuscular no dorso lombar e acompanhar nódulos de até 4 cm sem biopsiar.',
      'Usar membros distais (cauda distal em estudo), alternar/registrar e biopsiar incisionalmente (3-2-1).',
      'Aplicar na região cervical dorsal com adjuvante e biopsiar somente após ulceração cutânea.'
    ],
    ok: 2,
    dicaErro: 'Distinga a abordagem anatômica padrão-ouro estabelecida (incluindo documentação no prontuário) da alternativa ainda em estudo e da técnica de biópsia indicada.',
    explicacaoOpcoes: [
      'A região interescapular é formalmente contraindicada (cirurgia radical raramente tem sucesso), e a biópsia indicada é incisional.',
      'A via IM dificulta a detecção precoce de massas em comparação à via SC, e nódulos >2 cm já preenchem critério de biópsia.',
      'Correta: WSAVA p. 25 endossa membros distais (joelho ou abaixo) como padrão-ouro (citando cauda distal como alternativa promissora em estudo), com alternância e registro em prontuário e biópsia incisional se presente aos 3 meses, >2 cm ou crescendo após 1 mês.',
      'WSAVA recomenda favorecer vacinas sem adjuvante quando disponíveis e investigar nódulos antes da ulceração pela Regra 3-2-1.'
    ],
    exp: 'Para manejo do SSIF, evita-se a região interescapular e prefere-se via SC em membros distais (cauda distal ainda em estudo), alternando/registrando locais e fazendo biópsia incisional pela Regra 3-2-1 (aos 3 meses, >2 cm ou crescendo após 1 mês).',
    src: { pdf: 'wsava', page: 25 }
  },
  {
    id: 'o36', sim: 3, mat: 'Vacinação', tipo: 'vf',
    q: 'Julgue as recomendações práticas específicas presentes nas diretrizes WSAVA 2024 para cães e gatos:',
    afirmacoes: [
      'Não se deve interromper a revacinação trienal de vacinas essenciais VVM em cães idosos apenas pela idade avançada.',
      'Vacinas contra coronavírus entérico canino (CCoV), Giardia spp., Microsporum canis e PIF não são recomendadas pela WSAVA 2024.',
      'Se um animal receber apenas a 1ª dose de vacina de 2 doses (ex.: Leptospira ou FeLV) e atrasar >6 semanas para a 2ª dose, deve-se reiniciar o esquema de duas doses.',
      'Se um cão adulto atrasar além de 3 anos uma vacina essencial VVM, é obrigatório reiniciar duas doses; além disso, recomenda-se aerossolizar VVM de FHV/FCV.'
    ],
    opts: [
      'Apenas I e IV estão corretas.',
      'Apenas II e IV estão corretas.',
      'Todas as afirmativas estão corretas.',
      'Apenas I, II e III estão corretas.'
    ],
    ok: 3,
    dicaErro: 'Verifique como o protocolo de atraso difere entre vacinas de duas doses (bacterinas/FeLV) e vacinas VVM essenciais em adultos previamente imunizados.',
    explicacaoOpcoes: [
      'A afirmativa IV tem dois erros graves (p. 29), enquanto II e III estão corretas.',
      'A afirmativa I é verdadeira e a IV está incorreta.',
      'A afirmativa IV erra ao exigir 2 doses em atraso de VVM adulto (basta 1 dose, p. 29) e ao estimular aerossolização de FHV/FCV (risco de doença ocular/respiratória, p. 29).',
      'Correta: I (idosos mantêm trienal vitalícia, p. 30), II (vacinas não recomendadas, p. 16 e 21) e III (reiniciar Leptospira/FeLV se atraso >6 sem, p. 29) são exatas.'
    ],
    exp: 'I, II e III refletem fielmente as diretrizes WSAVA 2024 (p. 16, 21, 29–30); na IV, atraso de VVM essencial em adulto exige apenas 1 dose e deve-se EVITAR aerossolizar vacinas vivas de FHV/FCV.',
    src: { pdf: 'wsava', page: 29, ext: 'WSAVA 2024 p. 16, 21 e 29–30' }
  }
];

const DISSERTATIVAS = [
  // SIMULADO 1 (d1, d3, d5)
  {
    id: 'd1', sim: 1, mat: 'Componentes',
    titulo: 'Questão Dissertativa 1 — Órgãos Linfoides, Células Sentinelas e Cascata Inflamatória',
    enunciado: 'Um cão sofre uma perfuração contaminada por bactérias Gram-negativas na pata e rapidamente desenvolve calor, rubor, edema, dor, febre e aumento do linfonodo regional.',
    src: { pdf: 'comp', page: 15, ext: 'Componentes p. 15–19 e Imunidade Inata p. 3–17' },
    itens: [
      {
        letra: 'A',
        pergunta: 'Explique como as células sentinelas locais detectam a bactéria (citando PAMPs, DAMPs e o TLR específico para LPS) e quais mediadores elas liberam.',
        espelho: 'Células sentinelas (macrófagos, células dendríticas e mastócitos) possuem receptores PRRs (como os TLRs). Elas reconhecem PAMPs exclusivos dos invasores — especificamente o LPS de bactérias Gram-negativas pelo receptor TLR4 — além de DAMPs/alarminas liberados pelas células próprias lesionadas no trauma. Ativadas, liberam citocinas pró-inflamatórias (IL-1, IL-6 e TNF-α), moléculas vasoativas (histamina, prostaglandinas) e moléculas antimicrobianas.',
        criterios: [
          'Diferenciou PAMPs (microrganismos) de DAMPs/alarminas (lesão tecidual) e ligou LPS ao TLR4',
          'Citou os produtos das sentinelas: IL-1, IL-6, TNF-α, moléculas vasoativas e antimicrobianas'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Descreva o mecanismo da febre induzida por essas citocinas (incluindo COX-2 e prostaglandinas) e cite dois benefícios fisiológicos da febre e os efeitos do comportamento doentio no músculo e no fígado.',
        espelho: 'IL-1, IL-6 e TNF-α atuam no hipotálamo ativando a enzima COX-2 e aumentando a síntese de prostaglandinas (PGE2), o que eleva o ponto de ajuste térmico (febre). Benefícios: dificulta a replicação de patógenos e acelera a ação de enzimas e células imunes. No comportamento doentio: no cérebro causa febre, apatia e anorexia; no músculo promove catabolismo proteico (liberando aminoácidos); no fígado estimula a produção de proteínas de fase aguda (como PCR e fibrinogênio).',
        criterios: [
          'Explicou a via IL-1/IL-6/TNF-α → hipotálamo → COX-2 → prostaglandinas e citou benefícios da febre',
          'Descreveu efeitos do comportamento doentio no cérebro, músculo (catabolismo) e fígado (proteínas de fase aguda)'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Explique passo a passo como os neutrófilos saem dos vasos sanguíneos até o foco da ferida (diapedese).',
        espelho: '1) Marginação e rolamento: o neutrófilo encosta na parede do vaso e rola devagar mediado por selectinas. 2) Adesão firme: quimiocinas ativam integrinas no neutrófilo, que se prende firmemente ao endotélio. 3) Migração transendotelial (diapedese): atravessa entre as células endoteliais para o tecido. 4) Quimiotaxia: migra orientado por sinais químicos (como C5a) até as bactérias.',
        criterios: [
          'Citou rolamento mediado por selectinas e adesão firme mediada por integrinas',
          'Citou migração transendotelial/diapedese e quimiotaxia até o foco'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Explique por que o linfonodo regional aumenta de tamanho e identifique o que é encontrado no seu córtex, paracórtex e medula — comparando com o papel da medula óssea vermelha e das Placas de Peyer do íleo vs jejuno (modelo clássico em ruminantes jovens).',
        espelho: 'O linfonodo drena a linfa (rica em linfócitos, antígenos e células dendríticas vindas da pata) e inicia a proliferação de linfócitos. Nele: o córtex abriga folículos de linfócitos B; o paracórtex abriga linfócitos T e células dendríticas; a medula abriga plasmócitos e macrófagos. Já a medula óssea vermelha (com precursores CD34+ em mamíferos e Sca-1+ no modelo murino, além de plasmócitos de longa vida) produz todas as células imunes, enquanto em ruminantes jovens (modelo clássico em cordeiros) as Placas de Peyer do íleo funcionam como órgão linfoide primário B até ~1 ano (e as do jejuno como secundário por toda a vida; descritas também em suínos, equinos e cães com variações experimentais).',
        criterios: [
          'Identificou corretamente córtex (B), paracórtex (T) e medula (plasmócitos/macrófagos) no linfonodo',
          'Relacionou medula óssea vermelha (CD34+, plasmócitos; Sca-1+ murino) e Placas de Peyer do íleo (<1 ano, cordeiros) vs jejuno (secundário por toda a vida)'
        ]
      }
    ]
  },
  {
    id: 'd3', sim: 1, mat: 'Adaptativa',
    titulo: 'Questão Dissertativa 3 — Apresentação por MHC, Células NK, Linfócitos T e Ativação B',
    enunciado: 'A imunidade adaptativa coordena respostas específicas contra ameaças intracelulares e extracelulares, trabalhando em parceria com células NK da imunidade inata.',
    src: { pdf: 'adapt', page: 4, ext: 'Adaptativa p. 2–10 e 18–23' },
    itens: [
      {
        letra: 'A',
        pergunta: 'Diferencie a forma como o Linfócito T e o Linfócito B reconhecem antígenos e compare MHC Classe I, MHC Classe II e MHC Classe III.',
        espelho: 'O Linfócito B reconhece antígenos diretamente na forma nativa usando seu BCR (imunoglobulina de membrana); o Linfócito T só reconhece peptídeos processados apresentados no MHC por uma APC (TCR associado ao complexo CD3+, marcador de todos os T, exigindo coestimulação para ativação plena). MHC Classe I (quase todas as células nucleadas) apresenta antígenos intracelulares a T CD8+; MHC Classe II (predominante em APCs: dendríticas, macrófagos, B) apresenta antígenos extracelulares a T CD4+; MHC Classe III codifica moléculas solúveis (C4, C2, Fator B do complemento e TNF-α).',
        criterios: [
          'Diferenciou reconhecimento direto pelo B (BCR) vs dependente de APC+MHC pelo T (TCR/CD3+)',
          'Diferenciou corretamente MHC-I (nucleadas → T CD8+), MHC-II (APCs → T CD4+) e MHC-III (C4, C2, Fator B, TNF-α)'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Explique como atuam as Células NK (Natural Killer) quando um vírus faz a célula infectada esconder o MHC-I, e compare essa ação com a do Linfócito T CD8+ citotóxico.',
        espelho: 'As células NK (fração minoritária dos linfócitos sanguíneos, ~5–10% em modelos clássicos, pertencentes à imunidade inata) usam o MHC-I normal como sinal inibitório. Se um vírus reduz o MHC-I da célula, a perda desse freio associada a ligantes ativadores favorece a citotoxicidade pela NK (perforinas e granzimas). Já o Linfócito T CD8+ citotóxico faz o oposto complementar: precisa que o MHC-I ESTEJA presente exibindo o peptídeo viral para reconhecer e lisar a célula infectada ou tumoral.',
        criterios: [
          'Explicou que a NK usa MHC-I normal como sinal inibitório e que a perda de MHC-I (+ ligantes ativadores) favorece sua citotoxicidade',
          'Explicou que o T CD8+ reconhece peptídeo intracelular ligado ao MHC-I para lisar células infectadas/cancerosas'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Resuma o papel e as principais citocinas dos 4 subtipos de Linfócitos T CD4+: Th1, Th2, Th17 e Treg.',
        espelho: 'Th1 (IFN-γ): ativa macrófagos e resposta celular contra patógenos intracelulares. Th2 (IL-4, IL-5, IL-13): estimula IgE, mastócitos e eosinófilos para combater helmintos e media alergias. Th17 (IL-17, IL-22): recruta neutrófilos para combater bactérias extracelulares e fungos. Treg (IL-10 e TGF-β): suprime respostas excessivas e mantém a autotolerância.',
        criterios: [
          'Acertou Th1 (IFN-γ/intracelulares) e Th2 (IL-4/5/13, helmintos/IgE/alergia)',
          'Acertou Th17 (IL-17/22, neutrófilos/bactérias extracelulares/fungos) e Treg (IL-10/autotolerância)'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Descreva a ativação do Linfócito B (papel de B7 e citocinas) e compare a resposta humoral primária com a secundária.',
        espelho: 'APCs ativam o T CD4+ via MHC-II + coestimulação por B7 (CD80/86 com CD28); o T auxiliar então coestimula e fornece citocinas ao Linfócito B que capturou o antígeno, diferenciando-o em plasmócitos (secretores de anticorpos) e células B de memória. Na resposta primária, o início é mais lento, o pico é menor e predomina IgM antes de IgG; na secundária, as células de memória respondem muito mais rápido, atingindo pico bem maior e duradouro, com amplo predomínio de IgG de maior afinidade.',
        criterios: [
          'Descreveu coestimulação (B7 + citocinas) e geração de plasmócitos e células B de memória',
          'Comparou primária (lenta, pico menor, IgM>IgG) vs secundária (rápida, pico maior, IgG de alta afinidade)'
        ]
      }
    ]
  },
  {
    id: 'd5', sim: 1, mat: 'Vacinação',
    titulo: 'Questão Dissertativa 5 — Diretrizes WSAVA 2024: Essenciais, MDA e Protocolo de Filhotes/Adultos',
    enunciado: 'Uma tutora adota um filhote de cão de 7 semanas e uma gata adulta que tem acesso livre ao quintal e à rua. Ambos nunca foram vacinados.',
    src: { pdf: 'wsava', page: 12, ext: 'WSAVA 2024 p. 8, 12, 16–21 e 30' },
    itens: [
      {
        letra: 'A',
        pergunta: 'Liste as vacinas essenciais para o cão e para a gata segundo a WSAVA 2024 (incluindo o critério para Raiva, Leptospirose e FeLV, além do motivo de usarmos CAV-2 em vez de CAV-1).',
        espelho: 'Cão: CDV (cinomose), CAV (adenovírus, utilizando CAV-2 na vacina), CPV (parvovirose) + Raiva (onde endêmica/exigida) + Leptospirose (onde for endêmica, com sorogrupos conhecidos e vacina adequada disponível). Usamos CAV-2 porque dá proteção cruzada segura contra a hepatite infecciosa canina (CAV-1), evitando o "olho azul" (edema corneano transitório por imunocomplexos) que a vacina antiga de CAV-1 causava. Gata: FPV (panleucopenia), FCV (calicivírus), FHV-1 (rinotraqueíte) + Raiva (onde endêmica) + FeLV (essencial em áreas endêmicas/prevalentes para todos os gatos <1 ano e para adultos com acesso à rua/risco contínuo, sempre após teste negativo).',
        criterios: [
          'Listou essenciais do cão (CDV, CAV-2, CPV + raiva/leptospirose endêmicas) e explicou CAV-2 vs CAV-1 (olho azul)',
          'Listou essenciais do gato (FPV, FCV, FHV-1 + raiva + FeLV em áreas endêmicas para <1 ano ou risco, testando antes)'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Explique o que são os anticorpos maternos (MDA), quando e quanto o filhote absorve do colostro, qual sua meia-vida aproximada e o que é a "Janela de Suscetibilidade".',
        espelho: 'Os MDA são anticorpos passados pela mãe principalmente via colostro (~95% absorvidos nas primeiras 4 a 24 horas de vida), com meia-vida de cerca de 9 a 10 dias. Embora protejam o recém-nascido, eles neutralizam o antígeno da vacina. A Janela de Suscetibilidade é a fase crítica em que os títulos de MDA já caíram abaixo do nível mínimo para proteger contra o vírus da rua, mas ainda estão altos o bastante para bloquear a resposta à vacina.',
        criterios: [
          'Citou absorção de ~95% no colostro (4–24h) e meia-vida de 9–10 dias',
          'Definiu corretamente a Janela de Suscetibilidade (baixo para proteger contra campo, alto para bloquear vacina)'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Monte o cronograma completo do filhote de cão até os 6 meses segundo a WSAVA 2024 (idade de início, intervalo, idade da última dose primária, reforço das 26 semanas e opção de sorologia).',
        espelho: 'Iniciar entre 6 e 8 semanas de idade, aplicando doses essenciais a cada 3 a 4 semanas (ou 2–3 sem em alto risco) até pelo menos 16 semanas (ou 20 semanas em alto risco). Para garantir proteção mesmo nos filhotes que ainda tinham MDA às 16 semanas, recomenda-se uma revacinação às 26 semanas (~6 meses) — em vez de esperar 12–16 meses — OU realizar sorologia pós-vacinal >=4 semanas após a última dose administrada às >=16 semanas (ou seja, a partir de ~20 semanas).',
        criterios: [
          'Descreveu série inicial: >=6 sem, intervalo 3–4 sem (2–3 sem se alto risco), última dose >=16 sem (ou 20 sem)',
          'Incluiu revacinação às 26 semanas (~6 meses) ou sorologia >=4 sem após a última dose (>=20 sem)'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Explique como devem ser os reforços futuros em adultos (diferenciando VVM essenciais de leptospirose) e cite 3 vacinas consideradas NÃO recomendadas pela WSAVA 2024.',
        espelho: 'Após a imunização primária e o reforço de 26 semanas/1 ano, as vacinas virais essenciais VVM (CDV, CAV, CPV e FPV) têm longa duração da imunidade (DOI) e devem ser reforçadas a cada 3 anos (trienal); já as essenciais respiratórias felinas (FHV-1/FCV) têm frequência ajustada ao risco (trienal em baixo risco, até anual em alto risco). Bacterinas como Leptospirose (e Bordetella) têm proteção mais curta (~1 ano), exigindo reforço anual. Vacinas não recomendadas (evidência insuficiente): Coronavírus entérico canino (CCoV), Giardia spp., Microsporum canis e PIF.',
        criterios: [
          'Diferenciou revacinação trienal (VVM essenciais) de anual (leptospirose/não essenciais)',
          'Citou ao menos 3 vacinas não recomendadas (CCoV, Giardia, M. canis, PIF)'
        ]
      }
    ]
  },

  // SIMULADO 2 (d2, d4, d6)
  {
    id: 'd2', sim: 2, mat: 'Inata',
    titulo: 'Questão Dissertativa 2 — Fagocitose, Macrófagos Teciduais e Sistema Complemento',
    enunciado: 'Mesmo antes de a imunidade adaptativa fabricar anticorpos específicos, o sistema complemento e os fagócitos teciduais já atuam de forma integrada para conter infecções.',
    src: { pdf: 'inata', page: 21, ext: 'Imunidade Inata p. 12–15 e 20–26' },
    itens: [
      {
        letra: 'A',
        pergunta: 'Descreva as etapas da fagocitose e explique como as opsoninas (anticorpos e C3b) aumentam a eficiência desse processo (citando CD32 e CD35).',
        espelho: 'Na fagocitose, o fagócito (neutrófilo ou macrófago) encontra o patógeno (quimiotaxia), adere a ele, o engloba formando um fagossomo, funde-o com lisossomos (fagolisossomo) e o destrói com enzimas hidrolíticas e explosão oxidativa (radicais livres). Opsoninas funcionam como "etiquetas de aderência" que recobrem o patógeno: anticorpos IgG ligam-se a receptores Fcγ (como FcγRI e FcγRII/CD32) e o fragmento C3b do complemento liga-se ao receptor CR1 (CD35) na superfície do fagócito, multiplicando a captura.',
        criterios: [
          'Descreveu as etapas da fagocitose (adesão, englobamento/fagossomo, fagolisossomo, digestão)',
          'Explicou opsonização por anticorpos (FcγRI/CD32) e por complemento C3b (CD35/CR1)'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Nomeie os 5 macrófagos teciduais residentes no fígado, pulmão, cérebro, tecido conjuntivo e osso.',
        espelho: 'Fígado: Células de Kupffer; Pulmão: Macrófagos alveolares; Cérebro (SNC): Micróglia; Tecido conjuntivo: Histiócitos; Osso: Osteoclastos.',
        criterios: [
          'Acertou Kupffer (fígado), alveolar (pulmão) e micróglia (cérebro)',
          'Acertou histiócito (conjuntivo) e osteoclasto (osso)'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Compare os gatilhos das 3 vias de ativação do sistema complemento: Alternativa, Clássica e das Lectinas.',
        espelho: 'Via Alternativa: inicia-se por hidrólise espontânea de C3 em fase fluida formando C3(H2O), que se liga ao Fator B clivado pelo Fator D para gerar C3(H2O)Bb; este cliva C3 e deposita C3b na superfície microbiana formando C3bBb (sem depender de anticorpos). Via Clássica: ativa-se tipicamente quando a proteína C1 reconhece complexos antígeno-anticorpo formados por IgG ou IgM. Via das Lectinas: inicia-se quando lectinas ligadoras de carboidratos — como a lectina ligadora de manose (MBL) ou ficolinas — ligam-se a açúcares (ex.: manose) na superfície de microrganismos.',
        criterios: [
          'Explicou via Alternativa (hidrólise espontânea de C3 em fase fluida → C3b na superfície microbiana)',
          'Explicou via Clássica (IgG/IgM + C1) e via das Lectinas (manose/MBL ou ficolinas)'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Indique as funções biológicas dos produtos C3a/C5a, C3b e do complexo MAC (C5b-C9).',
        espelho: 'C3a e C5a são anafilatoxinas que promovem inflamação (degranulação de mastócitos e aumento de permeabilidade vascular) e quimiotaxia (principalmente C5a atraindo neutrófilos). C3b atua como potente opsonina marcando patógenos para fagocitose (via CD35). O MAC (Complexo de Ataque à Membrana, C5b-C9) insere poros na membrana do microrganismo causando lise osmótica.',
        criterios: [
          'Associou C3a/C5a a inflamação/quimiotaxia e C3b a opsonização',
          'Associou MAC (C5b-C9) à formação de poros e lise osmótica'
        ]
      }
    ]
  },
  {
    id: 'd4', sim: 2, mat: 'Anticorpos',
    titulo: 'Questão Dissertativa 4 — Isótipos de Anticorpos, Funções Efetoras e Leitura Sorológica',
    enunciado: 'Na rotina diagnóstica veterinária, compreender a estrutura dos anticorpos e a cinética de PCR, IgM e IgG evita erros graves de interpretação clínica.',
    src: { pdf: 'antic', page: 5, ext: 'Anticorpos p. 3–12, 17 e 19' },
    itens: [
      {
        letra: 'A',
        pergunta: 'Liste os 5 isótipos de imunoglobulinas em ordem decrescente de concentração no soro e diferencie estrutural e funcionalmente IgM, IgG e IgA.',
        espelho: 'Ordem no soro: IgG > IgM > IgA > IgD / IgE. IgM é um pentâmero unido por cadeia J, primeiro anticorpo da resposta aguda/primária e o mais eficiente em ativar o complemento. IgG é um monômero (mais abundante no sangue), predomina na fase crônica/secundária, opsoniza muito bem, ativa complemento e protege o neonato (colostro/placenta conforme espécie). IgA forma um dímero com cadeia J e ganha o componente secretor nas mucosas (saliva, leite, intestino), fazendo neutralização sem causar inflamação.',
        criterios: [
          'Indicou ordem correta (IgG > IgM > IgA > IgD/IgE)',
          'Diferenciou IgM (pentâmero/cadeia J/aguda), IgG (monômero/crônica/opsonização) e IgA (dímero/cadeia J + componente secretor/mucosas)'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Explique as funções de IgE e IgD, e defina as 4 principais funções efetoras dos anticorpos (neutralização, opsonização via FcγRI, ADCC e ativação do complemento).',
        espelho: 'IgE (ligada à resposta Th2) fixa-se em mastócitos, basófilos e eosinófilos, atuando contra helmintos e causando alergias imediatas. IgD atua como BCR na superfície de linfócitos B maduros virgens. Funções efetoras: 1) Neutralização (bloqueia entrada de vírus e ação de toxinas); 2) Opsonização (IgG reveste o alvo e liga-se a receptores Fcγ como FcγRI e FcγRII/CD32 de fagócitos); 3) ADCC (células NK reconhecem alvo com IgG via receptor Fc e o matam); 4) Ativação do complemento (IgM/IgG iniciam a via clássica até o MAC).',
        criterios: [
          'Definiu IgE (Th2, mastócitos/eosinófilos/basófilos, alergia/helmintos) e IgD (BCR em B maduros)',
          'Explicou neutralização, opsonização (FcγRI/CD32), ADCC (NK) e ativação do complemento'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Explique como variam PCR, IgM e IgG desde os primeiros dias após uma infecção viral até a fase de recuperação/memória.',
        espelho: 'Nos primeiros dias (dependendo do agente, do tipo de amostra e do momento da coleta), a carga viral costuma estar elevada e a PCR pode detectar o material genético antes da soroconversão. Em seguida tende a surgir a IgM (pico agudo ~7–14 d e queda posterior). A IgG sobe mais devagar, atinge títulos elevados na fase crônica ou pós-aguda e persiste como memória (uma IgG positiva isolada não diferencia infecção ativa de exposição antiga ou vacina sem correlação clínica).',
        criterios: [
          'Relacionou PCR positivo precoce à carga viral inicial (conforme agente/amostra) e IgM à fase aguda',
          'Relacionou IgG à subida mais tardia, fase crônica e persistência como memória'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Descreva a tendência das plaquetas e da IgG nos 3 estágios clínicos da Erliquiose Canina (agudo, subclínico e crônico).',
        espelho: '1) Estágio agudo: multiplicação bacteriana (PCR+ conforme fase/amostra), tendência à queda acentuada das plaquetas (trombocitopenia) e início da produção de IgG (ainda baixa/subindo). 2) Estágio subclínico: cão aparentemente saudável com plaquetas tendendo a subir/normalizar, porém podendo manter persistência bacteriana e IgG elevada. 3) Estágio crônico: comprometimento da medula óssea, tendência à nova queda grave de plaquetas (e pancitopenia/hemorragias) mantendo IgG elevada.',
        criterios: [
          'Descreveu agudo (queda de plaquetas + início de IgG) e subclínico (plaquetas sobem/normais + IgG alta)',
          'Descreveu crônico (nova queda grave de plaquetas + IgG alta)'
        ]
      }
    ]
  },
  {
    id: 'd6', sim: 2, mat: 'Vacinação',
    titulo: 'Questão Dissertativa 6 — Tecnologias Vacinais, Abrigos, Conservação e SSIF (Regra 3-2-1)',
    enunciado: 'Um médico-veterinário assume a responsabilidade técnica por um abrigo de cães e gatos e precisa padronizar tecnologia vacinal, cadeia fria, via de aplicação e vigilância de eventos adversos.',
    src: { pdf: 'wsava', page: 22, ext: 'WSAVA 2024 p. 7 e 22–29' },
    itens: [
      {
        letra: 'A',
        pergunta: 'Compare as principais tecnologias vacinais citadas na WSAVA 2024: VVM, inativada, subunidade, vetor Canarypox e ácidos nucleicos (DNA/RNA).',
        espelho: 'VVM (viva modificada): agente atenuado que replica levemente, dá resposta rápida e longa sem adjuvante, mas geralmente contraindicada em gestantes/imunossuprimidos. Inativada: agente morto, mais segura, porém geralmente exige adjuvante e mais doses (há opções sem adjuvante em gatos). Subunidade: usa apenas antígenos purificados específicos. Vetor recombinante (Canarypox): vírus aviário entrega genes de CDV/FeLV sem replicar plenamente em mamíferos, dispensando adjuvante em gatos. DNA/RNA: entrega material genético, com disponibilidade ainda limitada em cães e gatos.',
        criterios: [
          'Diferenciou VVM (imunogênica, sem adjuvante, risco em gestantes) de inativada (segura, adjuvante, múltiplas doses) e subunidade',
          'Explicou vetor Canarypox (seguro, sem adjuvante em gatos) e DNA/RNA (disponibilidade limitada)'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Descreva o protocolo WSAVA 2024 para abrigos (momento da admissão, esquema em filhotes e proteção respiratória) e o risco fatal envolvendo a vacina de Bordetella.',
        espelho: 'Em abrigos, animais devem receber vacinas essenciais VVM imediatamente na admissão. Filhotes podem começar já com 1 mês (4 semanas), repetindo a cada 2–3 semanas até os 5 meses (20 semanas). Vacinas contra doenças respiratórias (como Bordetella intranasal a partir de 3 semanas + parainfluenza) são consideradas essenciais em cães de abrigo. Cuidado crítico: a vacina intranasal de Bordetella NUNCA pode ser injetada por via subcutânea, pois causa reação local grave, hepatopatia aguda (necrose hepática) e morte.',
        criterios: [
          'Citou admissão imediata com VVM, início a partir de 1 mês (4 sem) a cada 2–3 sem até 5 meses e respiratórias essenciais',
          'Destacou que Bordetella intranasal NUNCA deve ser injetada por via SC (hepatopatia grave/necrose e morte)'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Quais cuidados são obrigatórios quanto à temperatura de conservação, congelamento e fracionamento de dose em cães de raças pequenas?',
        espelho: 'Vacinas devem ser conservadas em geladeira entre 2 °C e 8 °C, protegidas da luz, e NUNCA devem ser congeladas (o congelamento rompe adjuvantes e inativa vacinas vivas). Além disso, NUNCA se deve aplicar meia dose (ou 1/4 de dose) em cães de porte pequeno: o volume completo da bula é necessário para garantir resposta eficaz, e reduzir a dose não é recomendado pela WSAVA (risco de EAPV liga-se mais à raça e excipientes/múltiplas vacinas).',
        criterios: [
          'Citou conservação entre 2–8 °C e proibição absoluta de congelar',
          'Explicou proibição de meia dose em cães pequenos (usar dose padrão completa da bula)'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Explique onde aplicar (e onde NÃO aplicar) vacinas em gatos para prevenir/manejar o Sarcoma de Sítio de Injeção Felino (SSIF) e descreva a Regra 3-2-1 com a conduta diagnóstica indicada.',
        espelho: 'Deve-se evitar a região interescapular (onde a cirurgia radical raramente tem sucesso caso surja sarcoma) e aplicar via SC nos membros distais (joelho ou abaixo, padrão-ouro estabelecido; a aplicação no terço distal da cauda dorsal é uma alternativa promissora ainda em estudo), alternando e registrando o local exato no prontuário. Pela Regra 3-2-1, deve-se investigar qualquer massa pós-vacinal que: permaneça presente aos 3 meses após a vacinação, tenha mais de 2 cm de diâmetro em qualquer momento, ou ainda esteja aumentando de tamanho após 1 mês. Ocorrendo qualquer um desses critérios, indica-se biópsia incisional (não excisional).',
        criterios: [
          'Indicou evitar região interescapular e preferir membros distais (cauda distal em estudo), com alternância e registro',
          'Descreveu a Regra 3-2-1 (presente aos 3 meses, >2 cm ou crescendo após 1 mês) e conduta de biópsia incisional'
        ]
      }
    ]
  },

  // SIMULADO 3 (d7, d8, d9)
  {
    id: 'd7', sim: 3, mat: 'Componentes',
    titulo: 'Questão Dissertativa 7 — Anatomia Comparada dos Órgãos Linfoides, Seleção Tímica e Recirculação',
    enunciado: 'Um médico-veterinário compara peças anatômicas e lâminas de órgãos linfoides de aves, cães, cordeiros e suínos para correlacionar morfologia, tolerância imunológica e patrulha linfocitária.',
    src: { pdf: 'comp', page: 13, ext: 'Componentes p. 12–22 + Tizard, 9ª ed.' },
    itens: [
      {
        letra: 'A',
        pergunta: 'Explique os processos de seleção positiva e seleção negativa dos timócitos no timo (indicando as regiões anatômicas envolvidas) e o que ocorre com esse órgão no animal adulto.',
        espelho: 'No córtex tímico ocorre a seleção positiva: sobrevivem os timócitos cujo TCR reconhece o MHC próprio com afinidade moderada (os incapazes morrem por apoptose). Na junção corticomedular e na medula (ou também no córtex para antígenos próprios ubíquos), ocorre a seleção negativa: timócitos com afinidade excessiva por complexos peptídeo próprio–MHC (apresentados por células dendríticas e epiteliais medulares) sofrem deleção clonal (apoptose) ou diferenciam-se em uma fração de células Treg. Com a idade, o timo involui e é substituído por tecido adiposo, mantendo pequenas ilhas funcionais.',
        criterios: [
          'Explicou seleção positiva no córtex (reconhecimento moderado de MHC próprio)',
          'Explicou seleção negativa contra peptídeo próprio–MHC (deleção clonal ou diferenciação em Treg) e involução etária'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Compare a maturação de linfócitos B em aves, roedores/primatas e ruminantes jovens (destacando a diferença entre íleo e jejuno).',
        espelho: 'Nas aves, os linfócitos B maturam na Bursa de Fabricius (dorsal à cloaca, que também involui com a idade). Em primatas e roedores, maturam na medula óssea vermelha. Em ruminantes jovens (modelo clássico bem estabelecido em cordeiros), as Placas de Peyer do íleo funcionam como órgão linfoide primário para linfócitos B até cerca de 1 ano de idade (regredindo depois), enquanto as Placas de Peyer do jejuno permanecem por toda a vida como órgão secundário (descritas também em suínos, equinos e cães nos slides, com ressalvas experimentais em suínos).',
        criterios: [
          'Diferenciou Bursa (aves), medula óssea (primatas/roedores) e Placas de Peyer ileais (modelo clássico em cordeiros)',
          'Diferenciou íleo (primário até ~1 ano) de jejuno (secundário por toda a vida)'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Diferencie a arquitetura do linfonodo clássico da do linfonodo suíno e compare a função do linfonodo com as duas polpas do baço.',
        espelho: 'O linfonodo intercepta antígenos trazidos pela linfa: no modelo clássico, o córtex externo tem folículos B, o paracórtex tem linfócitos T e a medula central tem plasmócitos/macrófagos; já nos suínos essa organização é invertida (tecido folicular/córtex interno e medula periférica). O baço não tem linfa aferente e filtra o sangue: a polpa vermelha faz hemocaterese de hemácias velhas e recicla ferro, enquanto a polpa branca (bainhas T/PALS e folículos B) monta respostas imunes contra patógenos circulantes.',
        criterios: [
          'Diferenciou linfonodo clássico (córtex B/paracórtex T/medula) do linfonodo invertido suíno',
          'Diferenciou baço (filtra sangue: polpa vermelha = hemocaterese vs polpa branca = T/B)'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Descreva o trajeto completo de recirculação dos linfócitos entre sangue, HEVs, linfa e ducto torácico e explique sua vantagem imunológica.',
        espelho: 'Linfócitos virgens saem dos órgãos primários pelo sangue e entram nos linfonodos atravessando vênulas endoteliais altas (HEVs). Ali inspecionam antígenos apresentados pelas APCs; se não encontram seu alvo específico, saem pelos vasos linfáticos eferentes, seguem pelo ducto torácico e retornam ao sangue venoso. Essa ronda contínua aumenta drasticamente a probabilidade de um raro linfócito específico encontrar seu antígeno invasor.',
        criterios: [
          'Traçou sangue → HEVs → linfonodo → linfa eferente → ducto torácico → sangue',
          'Explicou que aumenta a chance de encontro entre linfócitos específicos e antígenos'
        ]
      }
    ]
  },
  {
    id: 'd8', sim: 3, mat: 'Anticorpos',
    titulo: 'Questão Dissertativa 8 — Troca de Isótipo, Hipersensibilidades I–IV na Veterinária e Sorologia',
    enunciado: 'Os anticorpos e linfócitos T também podem gerar lesões imunopatológicas quando respostas são desproporcionais ou direcionadas contra alvos inadequados (hipersensibilidades I a IV).',
    src: { pdf: 'antic', page: 11, ext: 'Anticorpos p. 11–17 + Tizard, 9ª ed. (Gell & Coombs)' },
    itens: [
      {
        letra: 'A',
        pergunta: 'Explique como ocorre a troca de isótipo no linfócito B (citando CD40L-CD40) e indique qual citocina direciona a produção de IgG, IgE e IgA.',
        espelho: 'Após reconhecer o antígeno e receber ajuda do linfócito T auxiliar CD4+ (ligação CD40L no T ao CD40 no B, além de coestimulação B7-CD28), citocinas específicas orientam a troca de classe da cadeia pesada: IFN-γ induz troca para subclasses de IgG opsonizantes/fixadoras de complemento (ex.: IgG2a em camundongos, variando por espécie); IL-4 induz troca para IgE (helmintos e alergias); TGF-β, BAFF e APRIL em mucosas induzem troca para IgA.',
        criterios: [
          'Citou interação CD40L–CD40 entre T CD4+ e linfócito B',
          'Associou IFN-γ → subclasses de IgG, IL-4 → IgE e TGF-β/BAFF/APRIL → IgA'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Descreva a Hipersensibilidade Tipo I (mediador e células) e cite os principais órgãos de choque anafilático no cão, no gato/bovino e no equino.',
        espelho: 'A Tipo I (imediata/anafilática) ocorre em minutos pela ligação cruzada de alérgenos a moléculas de IgE ancoradas em receptores Fcε de mastócitos e basófilos, liberando histamina e mediadores lipídicos. Órgãos de choque anafilático por espécie: no cão são o fígado/veias hepáticas e o trato gastrointestinal (congestão hepática, vômito/diarreia, colapso); no gato e no bovino predominam o pulmão/vias aéreas e o trato gastrointestinal no gato (broncoconstrição, edema, vômito/diarreia); no equino os órgãos de choque incluem trato respiratório/pulmão e trato gastrointestinal (além de sinais cutâneos como urticária).',
        criterios: [
          'Explicou mecanismo Tipo I (IgE em mastócitos/basófilos → histamina)',
          'Diferenciou órgãos de choque: fígado/TGI (cão), pulmão/TGI (gato) ou pulmão (bovino), e pulmão/TGI além de urticária cutânea (equino)'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Diferencie as Hipersensibilidades Tipo II, Tipo III e Tipo IV quanto aos mediadores e dê 1 exemplo veterinário clássico de cada tipo.',
        espelho: 'Tipo II (citotóxica): mediada por IgG e IgM contra antígenos na superfície celular (lise por complemento, opsonização ou ADCC); ex.: Isoeritrólise Neonatal em potros/gatinhos ou AHIM/TIM. Tipo III (imunocomplexos): depósitos de complexos Ag-Ac (IgG) em vasos, glomérulos ou córnea ativando complemento e neutrófilos; ex.: "olho azul" por CAV-1, glomerulonefrite ou reação de Arthus. Tipo IV (tardia/celular, 24–72 h): sem anticorpos, mediada por linfócitos T e macrófagos; ex.: teste da tuberculina (PPD) em bovinos ou dermatite alérgica de contato.',
        criterios: [
          'Diferenciou mediadores: Tipo II (IgG/IgM celular), Tipo III (imunocomplexos) e Tipo IV (linfócitos T/macrófagos, sem Ac)',
          'Citou exemplos veterinários válidos para cada um dos três tipos'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Compare os resultados de IgM, IgG e PCR em um animal na infecção primária aguda versus um animal protegido em nova exposição ao mesmo vírus.',
        espelho: 'Na infecção primária aguda precoce (conforme agente, amostra e momento da coleta), a PCR pode positivar antes da soroconversão devido à carga viral elevada; em seguida surge o pico transitório de IgM (~7–14 dias), e a IgG sobe mais tarde permanecendo após a resolução. Já na reexposição de um animal com memória, as células B de memória respondem muito mais rápido: a IgG sobe abruptamente a títulos bem mais altos (contendo a replicação viral), enquanto a IgM apresenta pico menor ou discreto.',
        criterios: [
          'Descreveu primária aguda (PCR precoce conforme amostra/momento → pico IgM → subida posterior de IgG)',
          'Descreveu reexposição (subida rápida e muito mais elevada de IgG com menor pico de IgM)'
        ]
      }
    ]
  },
  {
    id: 'd9', sim: 3, mat: 'Vacinação',
    titulo: 'Questão Dissertativa 9 — Condutas Clínicas Especiais na WSAVA 2024',
    enunciado: 'Durante um plantão de clínica médica de pequenos animais, chegam quatro situações vacinais distintas que exigem decisão imediata conforme as diretrizes WSAVA 2024.',
    src: { pdf: 'wsava', page: 29, ext: 'WSAVA 2024 p. 25, 29–30 e 32' },
    itens: [
      {
        letra: 'A',
        pergunta: 'Compare o protocolo inicial recomendado pela WSAVA 2024 para um cão adulto (>16 sem) nunca vacinado versus um gato adulto (>16 sem) nunca vacinado (inclusive quanto a Leptospirose e FeLV).',
        espelho: 'Cão adulto nunca vacinado: 1 dose única da vacina essencial VVM (CDV, CAV-2, CPV) e 1 dose de Raiva (onde endêmica) geralmente bastam; porém, em áreas endêmicas, a vacina inativada contra Leptospirose exige 2 doses com intervalo de 2–4 semanas (depois reforço anual). Gato adulto nunca vacinado: recomenda-se 2 doses da vacina essencial VVM (FPV, FCV, FHV-1) com intervalo de 2–4 semanas + Raiva (se endêmica); se tiver risco (acesso à rua/contato em área endêmica), testar para FeLV e, sendo negativo, aplicar 2 doses de FeLV (intervalo 3–4 sem).',
        criterios: [
          'Indicou 1 dose VVM + 2 doses Leptospira no cão adulto não vacinado',
          'Indicou 2 doses VVM no gato adulto não vacinado + teste prévio e 2 doses se risco de FeLV'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Qual é a conduta quando um cão atrasa >6 semanas a 2ª dose de Leptospirose (ou gato com FeLV) versus quando um cão adulto atrasa >3 anos o reforço da vacina essencial VVM?',
        espelho: 'Para vacinas que exigem duas doses para imunização inicial (como Leptospirose ou FeLV), se o paciente não receber a 2ª dose em até 6 semanas após a 1ª, assume-se falta de imunidade e o esquema deve ser reiniciado (2 doses com intervalo de 2–4 sem). Já para vacinas essenciais VVM previamente bem aplicadas em adultos que atrasaram mais de 3 anos, NÃO é necessário reiniciar duas doses: uma única dose de VVM basta para estimular a memória.',
        criterios: [
          'Explicou reinício completo de 2 doses para Leptospira/FeLV se intervalo >6 semanas',
          'Explicou que VVM essencial atrasada >3 anos em adulto exige apenas 1 dose'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Explique como manejar a vacinação de cães idosos, de gatos positivos para FIV/FeLV e quais cuidados evitam doença respiratória ao aplicar VVM injetável de FHV/FCV.',
        espelho: 'Cães idosos não devem ter a vacinação interrompida pela idade: mantêm VVM essenciais trienais vitalícias (e Leptospirose anual se em risco). Gatos infectados por retrovírus podem ter doenças graves se coinfectados: sugeriu-se revacinação anual para FPV/FHV/FCV mesmo em gatos FeLV+ 100% internos (sujeita à avaliação clínica individual) e em FIV+ com acesso à rua (FIV+ 100% internos podem ser trienais; inativadas podem ser preferíveis em alguns casos). Ao aplicar VVM parenteral de FHV/FCV, não se deve aerossolizar (evitar bater na seringa) nem deixar vazar no pelo sem limpar com papel seco + antisséptico, pois contato com mucosas pode causar doença respiratória.',
        criterios: [
          'Explicou manutenção da vacinação trienal em cães idosos e conduta em gatos FIV+/FeLV+',
          'Explicou prevenção da aerossolização/contaminação de pelo nas vacinas VVM de FHV/FCV'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Um tutor relata que seu filhote vacinado contra CPV às 9 semanas adoeceu com parvovirose às 10 semanas e pergunta também se há risco de repetir VVM em cães de raças pequenas com dose cheia. Como responder tecnicamente?',
        espelho: 'A causa mais comum de doença dias após vacinar é que o filhote já estava incubando o vírus antes da consulta ou foi infectado durante a janela de suscetibilidade (quando os MDA já não protegiam contra o vírus da rua, mas ainda neutralizavam a vacina). Quanto ao porte: cães pequenos têm maior risco de EAPVs (especialmente <5 kg recebendo múltiplas vacinas por visita e certas raças), mas a WSAVA NÃO recomenda meia dose ou 1/4 de dose (deve-se manter a dose completa da bula, preferindo formulações modernas de volume menor/baixo excipiente e reduzindo aplicações simultâneas se necessário).',
        criterios: [
          'Explicou incubação prévia ou infecção na janela de suscetibilidade no filhote de 9–10 semanas',
          'Explicou que cães pequenos não devem receber meia dose, mas requerem atenção a raça/múltiplas vacinas simultâneas'
        ]
      }
    ]
  }
];

window.IMUNO_DATA = { FLASHCARDS, RELAMPAGO, OBJETIVAS, DISSERTATIVAS };
})();
