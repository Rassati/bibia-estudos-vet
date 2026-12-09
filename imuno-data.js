(function(){
const FLASHCARDS = [
  // Componentes (8)
  {
    id: 'f1',
    mat: 'Componentes',
    q: 'O que Louis Pasteur descobriu com a bactéria da cólera aviária (Pasteurella multocida) e por que isso mudou a imunologia?',
    a: 'Ao injetar uma cultura envelhecida (enfraquecida) de Pasteurella multocida em galinhas, elas tiveram apenas sinais leves e ficaram protegidas contra uma nova dose mortal da bactéria fresca. Em termos simples: treinar o corpo com um "inimigo enfraquecido" ensina a defesa a vencer o inimigo forte depois — assim nasceu a vacina viva atenuada.'
  },
  {
    id: 'f2',
    mat: 'Componentes',
    q: 'Quais são as 3 linhas de defesa do organismo e como elas trabalham em sequência?',
    a: '1) Barreiras físicas, químicas e biológicas (pele, mucosas, cílios, pH ácido, microbiota) impedem a entrada. 2) Imunidade inata age em minutos/horas de forma rápida contra sinais gerais de perigo, mas sem memória específica. 3) Imunidade adaptativa demora alguns dias na 1ª vez, mira exatamente aquele invasor (linfócitos T e B) e cria memória duradoura.'
  },
  {
    id: 'f3',
    mat: 'Componentes',
    q: 'Quais são as funções do sistema linfático e qual célula predomina na linfa?',
    a: 'O sistema linfático drena o excesso de líquido dos tecidos (evitando edema), absorve e transporta gorduras do intestino e leva invasores e células sentinelas até os linfonodos para disparar a defesa. Na linfa há grande predomínio de linfócitos (quase sem hemácias, ao contrário do sangue).'
  },
  {
    id: 'f4',
    mat: 'Componentes',
    q: 'Quais são os órgãos linfoides primários de acordo com cada espécie animal?',
    a: 'O Timo amadurece linfócitos T em todas as espécies. Para linfócitos B: nas aves é a Bursa de Fabricius; em primatas e roedores é a Medula Óssea; já em ruminantes (especialmente cordeiros), suínos, equinos e caninos, as Placas de Peyer do íleo atuam como órgão primário até ~1 ano de idade (involuindo depois), enquanto as Placas de Peyer do jejuno funcionam a vida toda como órgão secundário.'
  },
  {
    id: 'f5',
    mat: 'Componentes',
    q: 'Qual a diferença entre medula óssea vermelha e amarela, e o que significam CD34, Sca-1 e plasmócitos ali?',
    a: 'A medula vermelha é a "fábrica ativa" de células do sangue e defesa: abriga células-tronco hematopoiéticas (identificadas por marcadores como CD34+ e Sca-1+) e também guarda plasmócitos de longa vida que produzem anticorpos (IgG) por anos. A medula amarela predomina em ossos longos de adultos, é rica em gordura (reserva) e pode voltar a virar vermelha em emergências.'
  },
  {
    id: 'f6',
    mat: 'Componentes',
    q: 'Como se dividem as regiões do linfonodo (córtex, paracórtex e medula) e quem mora em cada uma?',
    a: 'Pense no linfonodo como uma delegacia que filtra a linfa: no Córtex (parte externa) ficam os folículos de linfócitos B; no Paracórtex (meio) moram os linfócitos T e células dendríticas apresentando antígenos; na Medula (centro) ficam macrófagos e plasmócitos fabricando anticorpos. (Curiosidade: em suínos, essa estrutura é invertida!).'
  },
  {
    id: 'f7',
    mat: 'Componentes',
    q: 'Qual a diferença entre polpa vermelha e polpa branca no baço?',
    a: 'O baço filtra o sangue (não a linfa). A polpa vermelha faz a "limpeza pesada" (hemocaterese): macrófagos removem hemácias velhas/defeituosas, plaquetas e restos, reciclando ferro. A polpa branca é a parte imune ao redor das arteríolas, com bainhas de linfócitos T (PALS) e folículos de linfócitos B prontos para reagir a micróbios que caíram no sangue.'
  },
  {
    id: 'f8',
    mat: 'Componentes',
    q: 'Como funciona a recirculação contínua dos linfócitos entre sangue e linfa?',
    a: 'Os linfócitos viajam pelo sangue, saem para os linfonodos atravessando vênulas especiais (HEVs), inspecionam os antígenos ali e, se não encontrarem o seu alvo, saem pela linfa eferente até o ducto torácico, voltando para o sangue. É como uma ronda policial contínua para aumentar a chance de o linfócito certo achar seu invasor.'
  },

  // Inata (8)
  {
    id: 'f9',
    mat: 'Inata',
    q: 'O que são PAMPs, DAMPs (Alarminas) e quais alvos reconhecem os TLRs 3, 4, 5, 7/8 e 9?',
    a: 'PAMPs são "uniformes exclusivos" de micróbios que nossas células não têm; DAMPs/Alarminas são sinais de socorro soltos quando nossas próprias células morrem por trauma/necrose. Os receptores TLRs (PRRs) reconhecem: TLR3 = dsRNA viral; TLR4 = LPS (parede de Gram-negativas); TLR5 = flagelina; TLR7/8 = ssRNA viral; TLR9 = DNA CpG (bacteriano/viral).'
  },
  {
    id: 'f10',
    mat: 'Inata',
    q: 'Quais são os principais produtos liberados pelas células sentinelas (macrófagos, mastócitos e dendríticas) ao detectar perigo?',
    a: 'Elas disparam o alarme liberando: 1) Citocinas pró-inflamatórias (IL-1, IL-6 e TNF-α), que chamam reforços e geram febre; 2) Moléculas vasoativas (histamina, prostaglandinas), que dilatam vasos e trazem células/proteínas do sangue; e 3) Moléculas antimicrobianas (defensinas, lisozima) para atacar os invasores na hora.'
  },
  {
    id: 'f11',
    mat: 'Inata',
    q: 'Quais são os 5 sinais clássicos da inflamação e o que acontece no "comportamento doentio" (cérebro, músculo e fígado)?',
    a: 'Os 5 sinais locais são: Calor, Rubor (vermelhidão), Inchaço/Edema (tumor), Dor e Perda da função. No corpo todo, IL-1, IL-6 e TNF-α causam o comportamento doentio: no Cérebro dão febre, apatia e falta de apetite (poupa energia); no Músculo quebram proteínas (dão fraqueza para fornecer aminoácidos); no Fígado mandam fabricar proteínas de fase aguda (PCR, fibrinogênio).'
  },
  {
    id: 'f12',
    mat: 'Inata',
    q: 'Como a febre é produzida pela via COX-2 e quais são seus benefícios para a defesa?',
    a: 'As citocinas IL-1, IL-6 e TNF-α avisam o hipotálamo (o termostato do cérebro), que ativa a enzima COX-2 para produzir prostaglandinas (PGE2), subindo a temperatura corporal. Benefícios: o calor atrapalha a multiplicação de vários vírus e bactérias e acelera a velocidade de trabalho dos fagócitos e linfócitos.'
  },
  {
    id: 'f13',
    mat: 'Inata',
    q: 'Quais são as etapas da diapedese (saída dos neutrófilos do vaso sanguíneo para o tecido)?',
    a: '1) Marginação e Rolamento: o neutrófilo encosta na parede do vaso e "rola" devagar preso por SELECTINAS. 2) Adesão firme: sinais inflamatórios ativam INTEGRINAS, que travam o neutrófilo no endotélio. 3) Migração/Diapedese: ele se espreme entre as células do vaso e sai. 4) Quimiotaxia: segue a trilha química (como C5a) até o foco da lesão.'
  },
  {
    id: 'f14',
    mat: 'Inata',
    q: 'Como ocorre a fagocitose e qual o papel das opsoninas (receptores CD32 e CD35)?',
    a: 'Na fagocitose, o neutrófilo ou macrófago gruda no alvo, engole formando o fagossomo, junta com lisossomos (fagolisossomo) e destrói com enzimas e radicais livres. As opsoninas são "molhos/etiquetas" que deixam o micróbio fácil de agarrar: anticorpos IgG (encaixam no receptor Fc / CD32) e fragmento C3b do complemento (encaixa no receptor CR1 / CD35).'
  },
  {
    id: 'f15',
    mat: 'Inata',
    q: 'Quais são os nomes específicos dos macrófagos residentes no fígado, pulmão, cérebro, tecido conjuntivo e osso?',
    a: 'Cada órgão dá um apelido ao seu macrófago fixo: Fígado = Células de Kupffer; Pulmão = Macrófago alveolar; Cérebro (SNC) = Micróglia; Tecido conjuntivo = Histiócito; Osso = Osteoclasto.'
  },
  {
    id: 'f16',
    mat: 'Inata',
    q: 'Quais são as 3 vias de ativação do sistema complemento e o que fazem C3a/C5a, C3b e MAC (C5b-C9)?',
    a: 'As 3 vias são: Alternativa (C3 sofre hidrólise espontânea e gruda direto no micróbio), Clássica (complexo antígeno-anticorpo IgG/IgM ativa C1) e Lectina (proteína MBL liga-se à manose do micróbio). Todas geram: C3a e C5a (inflamam e chamam células por quimiotaxia), C3b (opsonização/etiqueta) e MAC C5b-C9 (perfura a membrana causando lise).'
  },

  // Adaptativa (8)
  {
    id: 'f17',
    mat: 'Adaptativa',
    q: 'Quando a imunidade adaptativa entra em ação e qual a diferença entre como o Linfócito T e o Linfócito B reconhecem antígenos?',
    a: 'Ela é ativada quando a inata não resolve sozinha ou precisa de reforço de precisão: células dendríticas levam pedaços do invasor aos linfonodos. A grande diferença: o Linfócito B enxerga o antígeno inteiro e solto diretamente (via BCR); já o Linfócito T só enxerga pedacinhos processados exibidos na "bandeja" do MHC por uma APC.'
  },
  {
    id: 'f18',
    mat: 'Adaptativa',
    q: 'Quais são as siglas do MHC (Complexo Principal de Histocompatibilidade) em cães, coelhos, bovinos, equinos e suínos?',
    a: 'É só lembrar da inicial da espécie em inglês + LA (Leukocyte Antigen): Cães = DLA (Dog); Coelhos = RLA (Rabbit); Bovinos = BoLA (Bovine); Equinos = ELA (Equine); Suínos = SLA (Swine).'
  },
  {
    id: 'f19',
    mat: 'Adaptativa',
    q: 'Diferencie MHC Classe I, MHC Classe II e MHC Classe III.',
    a: 'MHC Classe I fica em TODAS as células nucleadas e mostra problemas de dentro da célula (vírus, tumores) para o T CD8+. MHC Classe II fica só nas APCs profissionais (dendríticas, macrófagos, B) e mostra coisas engolidas de fora para o T CD4+. MHC Classe III não apresenta antígenos: codifica proteínas solúveis de defesa como C4, C2, Fator B e TNF-α.'
  },
  {
    id: 'f20',
    mat: 'Adaptativa',
    q: 'O que faz a Célula NK (Natural Killer) e como ela decide matar uma célula usando o MHC-I?',
    a: 'A NK representa 5–10% dos linfócitos do sangue, mas é da imunidade inata (não tem TCR nem BCR). O MHC-I normal funciona como um "crachá de célula saudável" que freia a NK. Se um vírus ou câncer esconde o MHC-I para fugir dos T CD8+, o freio solta e a NK mata essa célula sem crachá (além de matar alvos com anticorpos na ADCC).'
  },
  {
    id: 'f21',
    mat: 'Adaptativa',
    q: 'O que são TCR, BCR e por que o marcador CD3+ identifica todos os linfócitos T?',
    a: 'TCR é a antena do linfócito T para ler peptídeo+MHC; BCR é a antena do linfócito B (um anticorpo preso na membrana). Como o TCR tem cauda curta, ele sempre anda grudado ao complexo CD3+, que manda o sinal de ativação para dentro da célula. Por isso, todo linfócito T maduro é CD3+.'
  },
  {
    id: 'f22',
    mat: 'Adaptativa',
    q: 'Quais são as funções e citocinas dos 4 subtipos de Linfócito T CD4+ (Th1, Th2, Th17 e Treg)?',
    a: 'O CD4+ é o "maestro" que escolhe a estratégia: Th1 (IFN-γ) ativa macrófagos contra micróbios intracelulares; Th2 (IL-4, IL-5, IL-13) puxa IgE e eosinófilos contra helmintos e gera alergia; Th17 (IL-17, IL-22) recruta neutrófilos contra bactérias extracelulares e fungos; Treg (IL-10) freia a inflamação e garante autotolerância.'
  },
  {
    id: 'f23',
    mat: 'Adaptativa',
    q: 'Qual é o papel do Linfócito T CD8+ citotóxico?',
    a: 'Ele é o "atirador de elite" da resposta adaptativa. Quando seu TCR reconhece um peptídeo viral ou tumoral exibido no MHC-I de qualquer célula nucleada, o T CD8+ libera perforinas (abrem poros) e granzimas (ativam apoptose), destruindo a célula infectada ou cancerosa antes que o problema se espalhe.'
  },
  {
    id: 'f24',
    mat: 'Adaptativa',
    q: 'Como o Linfócito B é ativado (papel de B7 e citocinas) e como a resposta primária difere da secundária?',
    a: 'Primeiro a APC usa B7 para coestimular o T CD4+, que então ajuda o B (CD40L + citocinas). O B vira plasmócito (fábrica de anticorpos) ou célula B de memória. Na resposta primária demora mais, o pico é menor e sai mais IgM que IgG; na secundária (com memória), é super rápida, com pico enorme e predomínio de IgG de alta afinidade.'
  },

  // Anticorpos (8)
  {
    id: 'f25',
    mat: 'Anticorpos',
    q: 'O que são os anticorpos e qual sua relação com o BCR?',
    a: 'Anticorpos (imunoglobulinas) são proteínas em forma de Y secretadas pelos plasmócitos. Na prática, eles são a versão solúvel ("destacada e multiplicada") do BCR que ficava preso na membrana do linfócito B, viajando pelo sangue e fluidos para neutralizar invasores e toxinas.'
  },
  {
    id: 'f26',
    mat: 'Anticorpos',
    q: 'Qual é a ordem de concentração dos 5 isótipos de anticorpos no soro sanguíneo e onde eles são produzidos?',
    a: 'Da maior para a menor quantidade no sangue: IgG > IgM > IgA > IgD / IgE (IgG é a campeã absoluta no sangue; IgE circula em traços porque fica grudada em mastócitos). Anticorpos sistêmicos (IgG/IgM) são produzidos principalmente no baço, linfonodos e medula óssea; IgA é produzida sobretudo na lâmina própria das mucosas.'
  },
  {
    id: 'f27',
    mat: 'Anticorpos',
    q: 'Compare a estrutura e as funções da IgM e da IgG.',
    a: 'IgM é um "pentâmero" gigante (5 Ys unidos por uma cadeia J, com 10 pontas de agarre): é a primeira a aparecer na fase aguda e é a melhor ativadora do complemento (via clássica). IgG é um "monômero" pequeno (1 Y): domina na fase crônica e memória, sai fácil dos vasos, faz ótima opsonização, ativa complemento e protege o feto/neonato (via placenta em humanos ou colostro nos domésticos).'
  },
  {
    id: 'f28',
    mat: 'Anticorpos',
    q: 'Como a IgA protege as mucosas (cadeia J + componente secretor) e onde ela atua?',
    a: 'Nas secreções (saliva, lágrimas, leite, muco intestinal e respiratório), a IgA sai como dímero (2 Ys unidos pela cadeia J) e ganha um "escudo" chamado componente secretor para não ser digerida por enzimas. Ela faz neutralização (exclusão imune), impedindo micróbios de grudar na mucosa sem gerar inflamação.'
  },
  {
    id: 'f29',
    mat: 'Anticorpos',
    q: 'Qual é o papel da IgE e da IgD?',
    a: 'A IgE é estimulada pela resposta Th2 e funciona como gatilho preso em mastócitos, basófilos e eosinófilos: protege contra vermes (helmintos) e dispara reações alérgicas rápidas (coceira, edema, anafilaxia). A IgD quase não circula no soro: fica na superfície de linfócitos B maduros virgens agindo como receptor BCR.'
  },
  {
    id: 'f30',
    mat: 'Anticorpos',
    q: 'Quais são as 4 principais funções efetoras dos anticorpos (incluindo FcγRI, ADCC e MAC)?',
    a: '1) Neutralização: bloqueia vírus e toxinas para não entrarem nas células. 2) Opsonização: IgG reveste o invasor e encaixa no receptor FcγRI dos fagócitos para facilitar a fagocitose. 3) ADCC: célula NK reconhece o alvo coberto de IgG e o destrói. 4) Ativação do complemento: IgM/IgG ligam C1 e geram inflamação, C3b e poros do MAC.'
  },
  {
    id: 'f31',
    mat: 'Anticorpos',
    q: 'Como interpretar juntos os exames de PCR, IgM e IgG ao longo de uma infecção?',
    a: 'No início (fase aguda precoce), a carga do patógeno sobe rápido e o PCR já dá positivo, antes mesmo dos anticorpos aparecerem. Em seguida sobe a IgM (marca fase aguda/recente) e depois cai. A IgG sobe um pouco mais tarde, fica alta na fase crônica ou pós-cura e permanece como memória (uma única IgG+ sem clínica/PCR não prova infecção ativa).'
  },
  {
    id: 'f32',
    mat: 'Anticorpos',
    q: 'Como se comportam as plaquetas e a IgG nos 3 estágios da Erliquiose Canina (Ehrlichia canis)?',
    a: '1) Agudo: bactéria no sangue (PCR+), queda brusca de plaquetas (trombocitopenia) e início da subida de IgG. 2) Subclínico: o cão parece bem e as plaquetas sobem/normalizam, mas a bactéria segue escondida e a IgG fica bem alta. 3) Crônico: a medula óssea entra em falência, ocorre nova queda grave de plaquetas (e pancitopenia) com IgG ainda alta.'
  },

  // Vacinação WSAVA 2024 (8)
  {
    id: 'f33',
    mat: 'Vacinação',
    q: 'Quais são as vacinas essenciais para cães e gatos segundo a WSAVA 2024?',
    a: 'Cães: CDV (cinomose), CAV (adenovírus, usando cepa CAV-2), CPV (parvovirose) + Raiva (onde endêmica/obrigatória) + Leptospirose (onde for endêmica e houver vacina para os sorogrupos locais). Gatos: FPV (panleucopenia), FCV (calicivírus), FHV-1 (rinotraqueíte) + Raiva (onde endêmica) + FeLV (essencial para todos <1 ano e adultos com acesso à rua/risco em áreas endêmicas).'
  },
  {
    id: 'f34',
    mat: 'Vacinação',
    q: 'Diferencie os 5 tipos de tecnologia de vacinas (VVM, inativada, subunidade, vetor Canarypox e DNA/RNA).',
    a: 'VVM (viva modificada): agente vivo enfraquecido, gera imunidade forte e duradoura sem adjuvante, mas contraindicada em gestantes/imunossuprimidos. Inativada: agente morto, segura, precisa de adjuvante e mais doses. Subunidade: só pedaços purificados do agente. Vetor Canarypox: vírus inofensivo de canário entrega genes de CDV/FeLV (segura e sem adjuvante em gatos). DNA/RNA: entrega instrução genética (ainda limitada em cães/gatos).'
  },
  {
    id: 'f35',
    mat: 'Vacinação',
    q: 'Como funciona a proteção pelos anticorpos maternos (MDA) do colostro e o que é a Janela de Suscetibilidade?',
    a: 'O filhote absorve ~95% dos anticorpos maternos (MDA) pelo colostro nas primeiras 4–24 horas de vida, e eles têm meia-vida de ~9–10 dias. No começo, os MDA protegem contra doenças, mas também bloqueiam a vacina. A Janela de Suscetibilidade é o período perigoso em que os MDA já estão baixos demais para proteger contra o vírus da rua, mas ainda altos o bastante para neutralizar a vacina.'
  },
  {
    id: 'f36',
    mat: 'Vacinação',
    q: 'Qual é o protocolo vacinal de filhotes recomendado pela WSAVA 2024 (série inicial, 26 semanas e sorologia)?',
    a: 'Começar entre 6–8 semanas e aplicar doses a cada 2–4 semanas até pelo menos 16 semanas (ou 18–20 semanas em alto risco). Se só puder dar uma dose essencial, que seja >=16 semanas. Depois, recomenda-se uma revacinação às 26 semanas (6 meses) — para não esperar 1 ano caso houvesse MDA às 16 semanas — OU fazer sorologia >=20 semanas (>=4 sem após a última dose).'
  },
  {
    id: 'f37',
    mat: 'Vacinação',
    q: 'Por que as vacinas essenciais VVM são reforçadas a cada 3 anos (trienal) e a leptospirose é anual?',
    a: 'Vacinas virais vivas modificadas (CDV, CAV, CPV e FPV) geram células de memória de longa duração (DOI >=3 anos), então adultos imunizados só precisam de reforço trienal. Já bacterinas como Leptospirose (e Bordetella, ou FHV/FCV em alto risco) induzem imunidade mais curta (~1 ano), exigindo reforço anual.'
  },
  {
    id: 'f38',
    mat: 'Vacinação',
    q: 'Quais vacinas são NÃO recomendadas pela WSAVA 2024 e por que a CAV-2 substituiu a CAV-1?',
    a: 'Não recomendadas por falta de evidência suficiente de proteção relevante: Coronavírus entérico canino (CCoV), Giardia spp., Microsporum canis e PIF (peritonite infecciosa felina). A CAV-2 substituiu a CAV-1 porque vacinas de CAV-1 causavam "olho azul" (uveíte/edema de córnea por imunocomplexos) e lesão renal; a CAV-2 protege de forma cruzada contra a hepatite (CAV-1) sem esses efeitos.'
  },
  {
    id: 'f39',
    mat: 'Vacinação',
    q: 'Como funciona a vacinação em abrigos (WSAVA 2024) e qual cuidado fatal existe com a vacina de Bordetella?',
    a: 'Em abrigos, deve-se vacinar imediatamente na admissão com VVM; filhotes começam já com 4 semanas (1 mês) e repetem a cada 2–3 semanas até 5 meses (20 semanas). Vacinas respiratórias são essenciais em abrigos caninos. Alerta crítico: a vacina intranasal de Bordetella bronchiseptica NUNCA pode ser injetada por via subcutânea, pois causa necrose hepática aguda grave e pode matar o cão.'
  },
  {
    id: 'f40',
    mat: 'Vacinação',
    q: 'Quais são as regras de conservação/dose e como prevenir e investigar o Sarcoma de Sítio de Injeção Felino (SSIF)?',
    a: 'Conservar entre 2–8 °C, NUNCA congelar e NUNCA aplicar meia dose em cães pequenos. Em gatos, para prevenir/manejar o SSIF: evitar região interescapular, aplicar em membros distais (patas traseiras) ou cauda e anotar o local exato. Qualquer caroço pós-vacinal segue a Regra 3-2-1: persistiu >3 meses, tem >2 cm ou cresceu após 1 mês → fazer biópsia incisional!'
  }
];

const RELAMPAGO = [
  // Componentes (5)
  {
    mat: 'Componentes',
    q: 'Um cordeiro de 4 meses e um camundongo adulto estão amadurecendo seus linfócitos B. Em qual órgão primário isso está ocorrendo em cada um?',
    opts: [
      'Placas de Peyer do íleo no cordeiro; medula óssea no camundongo',
      'Bursa de Fabricius no cordeiro; timo no camundongo',
      'Medula óssea no cordeiro; baço no camundongo',
      'Placas de Peyer do jejuno no cordeiro; linfonodo no camundongo'
    ],
    ok: 0,
    dicaErro: 'Pense nas diferenças entre espécies: aves têm Bursa, primatas/roedores usam a medula, e ruminantes jovens usam uma estrutura no final do intestino delgado!',
    exp: 'Acertou! Como em uma escola com endereços diferentes por espécie, roedores (e primatas) treinam seus linfócitos B na medula óssea, enquanto cordeiros (ruminantes jovens até ~1 ano) usam as Placas de Peyer do íleo!'
  },
  {
    mat: 'Componentes',
    q: 'Um cão com trauma esplênico precisa retirar o baço (esplenectomia). Qual função principal de "reciclagem de hemácias velhas" ocorria na polpa vermelha desse órgão?',
    opts: [
      'Produção exclusiva de linfócitos T virgens',
      'Hemocaterese realizada por macrófagos esplênicos',
      'Maturação de células B a partir de células CD34+',
      'Absorção de gorduras intestinais pela linfa'
    ],
    ok: 1,
    dicaErro: 'Lembre-se de que o baço tem duas áreas: a polpa branca (defesa com linfócitos) e a polpa vermelha (limpeza de células sanguíneas envelhecidas). Qual é o nome dessa limpeza?',
    exp: 'Exato! A polpa vermelha funciona como um "ferro-velho" cuidadoso do sangue: os macrófagos fazem a hemocaterese, retirando hemácias velhas ou defeituosas para reaproveitar o ferro.'
  },
  {
    mat: 'Componentes',
    q: 'Ao analisar a amostra de líquido coletado de um vaso linfático eferente de um cão saudável, qual é o achado celular esperado?',
    opts: [
      'Ausência total de células e predomínio de plaquetas',
      'Grande predomínio de hemácias (eritrócitos)',
      'Grande predomínio de linfócitos circulantes',
      'Predomínio exclusivo de osteoclastos e células de Kupffer'
    ],
    ok: 2,
    dicaErro: 'A linfa não transporta oxigênio como o sangue; ela transporta principalmente os "patrulheiros" que acabaram de passar pelo linfonodo!',
    exp: 'Isso aí! A linfa é como o corredor de saída da delegacia (linfonodo): quase não tem hemácias e é lotada de linfócitos fazendo patrulha de volta até o sangue.'
  },
  {
    mat: 'Componentes',
    q: 'Em uma biópsia de linfonodo de um cão com infecção bacteriana, observa-se intensa multiplicação de linfócitos B formando grandes centros germinativos. Em qual região do linfonodo isso ocorre?',
    opts: [
      'No paracórtex',
      'Nos seios sanguíneos da polpa vermelha',
      'Na camada trabecular do timo',
      'No córtex do linfonodo'
    ],
    ok: 3,
    dicaErro: 'Lembre-se da ordem de fora para dentro do linfonodo: a camada mais externa guarda os folículos de células B; a do meio guarda células T.',
    exp: 'Perfeito! Pense no linfonodo como uma cebola: a casca externa (Córtex) abriga os folículos de linfócitos B; a camada do meio (Paracórtex) abriga os linfócitos T; e o miolo (Medula) tem plasmócitos e macrófagos.'
  },
  {
    mat: 'Componentes',
    q: 'Um cão sofre uma hemorragia aguda grave e precisa fabricar rapidamente novas hemácias e leucócitos. O que acontece com a medula óssea amarela de seus ossos longos?',
    opts: [
      'Ela pode se reconverter em medula vermelha ativa com células-tronco CD34+',
      'Ela se transforma imediatamente em tecido linfático tipo Bursa de Fabricius',
      'Ela se calcifica permanentemente para impedir a perda de sangue',
      'Ela passa a produzir apenas anticorpos IgE contra helmintos'
    ],
    ok: 0,
    dicaErro: 'A medula amarela em adultos é uma reserva de gordura, mas o organismo consegue "reativar a fábrica" em emergências!',
    exp: 'Boa! A medula amarela funciona como uma "fábrica em modo de espera" cheia de gordura: diante de anemia ou grande demanda, ela pode voltar a ser medula vermelha para produzir novas células.'
  },

  // Inata (5)
  {
    mat: 'Inata',
    q: 'Um cão desenvolve sepse após infecção por Escherichia coli (bactéria Gram-negativa) rica em LPS na parede externa. Qual receptor TLR das células sentinelas reconhece esse LPS?',
    opts: [
      'TLR3',
      'TLR4',
      'TLR5',
      'TLR9'
    ],
    ok: 1,
    dicaErro: 'Cada TLR tem um alvo clássico: TLR3 vê RNA duplo, TLR5 vê flagelo, TLR9 vê DNA bacteriano... qual número sobra para o famoso LPS das Gram-negativas?',
    exp: 'Na mosca! O TLR4 funciona como um detector de fumaça calibrado exatamente para o LPS das bactérias Gram-negativas — quando dispara, solta citocinas inflamatórias potentes.'
  },
  {
    mat: 'Inata',
    q: 'Um gato com ferida inflamada na pata apresenta calor, vermelhidão, edema, dor e dificuldade de apoiar o membro — além de estar apático, febril e sem apetite. Quais citocinas das células sentinelas explicam essa reação no cérebro?',
    opts: [
      'IL-1, IL-6 e TNF-α',
      'Apenas IgE e histamina no cérebro',
      'Apenas IL-10 e TGF-β de células Treg',
      'Somente perforinas e granzimas de T CD8+'
    ],
    ok: 0,
    dicaErro: 'São as três principais citocinas "mensageiras de incêndio" liberadas por macrófagos no foco da ferida que viajam pelo sangue até o hipotálamo.',
    exp: 'Isso mesmo! IL-1, IL-6 e TNF-α são como o "sinal de alerta nacional": avisam o hipotálamo para subir a febre (via COX-2 e prostaglandinas) e geram o comportamento doentio para economizar energia.'
  },
  {
    mat: 'Inata',
    q: 'Durante a resposta inflamatória inicial, um neutrófilo circulante primeiro desacelera rolando sobre o endotélio e depois "trava" firmemente na parede do vaso antes de sair. Quais moléculas fazem o rolamento e a adesão firme, nessa ordem?',
    opts: [
      'Integrinas primeiro, depois Selectinas',
      'Anticorpos IgA primeiro, depois MAC C5b-C9',
      'Selectinas primeiro (rolamento), depois Integrinas (adesão firme)',
      'Complemento C1 primeiro, depois receptor CD3+'
    ],
    ok: 2,
    dicaErro: 'Pense em "S" de deslizar/rolar suave antes de "I" de imobilizar firme no endotélio!',
    exp: 'Mandou bem! É como um carro estacionando: primeiro as SELECTINAS funcionam como um freio leve que faz o neutrófilo rolar na parede do vaso; depois as INTEGRINAS funcionam como um velcro forte que o trava para atravessar.'
  },
  {
    mat: 'Inata',
    q: 'Um cão tem deficiência genética de proteína C3 do complemento, mas produz anticorpos normalmente. Qual dupla de funções fica gravemente prejudicada pela falta de C3b e de C3a/C5a?',
    opts: [
      'Apresentação de antígeno via MHC-I e maturação no timo',
      'Opsonização por complemento (via CD35) e inflamação/quimiotaxia',
      'Produção de IgA secretora nas glândulas salivares',
      'Reconhecimento de dsRNA viral pelo TLR3'
    ],
    ok: 1,
    dicaErro: 'C3 é a peça central do complemento: quando quebra em C3a e C3b, um pedaço chama reforços inflamando o local e o outro "tempera" a bactéria para o fagócito engolir.',
    exp: 'Perfeito! Sem C3, faltam as etiquetas C3b (opsonização que encaixa no receptor CD35 do fagócito) e faltam os alarmes C3a/C5a que inflamam e chamam neutrófilos (além de travar a formação do MAC C5b-C9).'
  },
  {
    mat: 'Inata',
    q: 'Um gato inala esporos fúngicos que chegam até os alvéolos pulmonares. Qual macrófago residente é o primeiro "vigia" local a tentar fagocitá-los, e qual o nome do seu primo residente no fígado?',
    opts: [
      'Micróglia no pulmão; Osteoclasto no fígado',
      'Histiócito no pulmão; Micróglia no fígado',
      'Osteoclasto no pulmão; Histiócito no fígado',
      'Macrófago alveolar no pulmão; Célula de Kupffer no fígado'
    ],
    ok: 3,
    dicaErro: 'O nome do macrófago do pulmão vem direto da estrutura respiratória onde ele mora; o do fígado leva o nome do cientista que o descobriu!',
    exp: 'Correto! Macrófagos são os mesmos seguranças, só mudam de uniforme conforme o prédio: Macrófago alveolar no pulmão, Célula de Kupffer no fígado, Micróglia no cérebro, Histiócito no conjuntivo e Osteoclasto no osso.'
  },

  // Adaptativa (5)
  {
    mat: 'Adaptativa',
    q: 'Um vírus se replica dentro de células epiteliais do nariz de um gato e tenta se esconder reduzindo a expressão de MHC-I na superfície celular. Qual célula percebe esse "desaparecimento do MHC-I" e destrói a célula infectada?',
    opts: [
      'Célula NK (Natural Killer)',
      'Linfócito B de memória',
      'Linfócito T CD4+ Treg',
      'Plasmócito da medula óssea'
    ],
    ok: 0,
    dicaErro: 'Quando um ladrão desliga o crachá de identificação (MHC-I) para enganar o T CD8+, existe um guarda da imunidade inata que ataca justamente quem está SEM crachá!',
    exp: 'Show! A Célula NK checa o "crachá" MHC-I de todas as células. Se o vírus manda a célula esconder o MHC-I para escapar do T CD8+, a NK solta o freio na hora e elimina a célula infectada!'
  },
  {
    mat: 'Adaptativa',
    q: 'Um cão está altamente infestado por vermes intestinais (helmintos) e desenvolve eosinofilia e aumento de IgE. Qual subtipo de linfócito T CD4+ e quais citocinas estão comandando essa resposta?',
    opts: [
      'Th1 produzindo IFN-γ',
      'Th2 produzindo IL-4, IL-5 e IL-13',
      'Th17 produzindo IL-17 e IL-22',
      'Treg produzindo IL-10'
    ],
    ok: 1,
    dicaErro: 'Lembre-se dos 4 times do CD4+: um combate vírus intracelulares (Th1), outro combate fungos com neutrófilos (Th17), outro acalma tudo (Treg) e outro é especialista em vermes e alergias!',
    exp: 'Isso! Contra vermes grandes demais para serem engolidos por fagócitos, o CD4+ vira Th2 e solta IL-4, IL-5 e IL-13, recrutando eosinófilos e mandando produzir IgE.'
  },
  {
    mat: 'Adaptativa',
    q: 'Um pesquisador quer fazer tipagem de MHC de cães e de bovinos para um estudo de transplante e resistência a doenças. Quais siglas ele deve procurar nos laudos?',
    opts: [
      'BoLA em cães e DLA em bovinos',
      'SLA em cães e ELA em bovinos',
      'DLA em cães e BoLA em bovinos',
      'RLA em cães e SLA em bovinos'
    ],
    ok: 2,
    dicaErro: 'Use o nome da espécie em inglês: Dog para cães e Bovine para bovinos!',
    exp: 'Acertou! DLA vem de Dog Leukocyte Antigen (cães) e BoLA vem de Bovine Leukocyte Antigen (bovinos) — assim como ELA (equinos), SLA (suínos) e RLA (coelhos).'
  },
  {
    mat: 'Adaptativa',
    q: 'Em um exame de sangue (imunofenotipagem), o laboratório usa um anticorpo contra a proteína CD3+ para contar todos os linfócitos T. Por que o CD3+ está ligado ao TCR?',
    opts: [
      'Porque o CD3+ produz anticorpos IgM solúveis no plasma',
      'Porque o CD3+ faz a apresentação de peptídeos de fora da célula',
      'Porque o CD3+ substitui o receptor Fc nas células NK',
      'Porque o CD3+ transmite para dentro do linfócito T o sinal de que o TCR encontrou seu antígeno'
    ],
    ok: 3,
    dicaErro: 'O TCR é ótimo para "pegar" o antígeno no MHC, mas sua cauda dentro da célula é curtinha demais para avisar o núcleo sozinho!',
    exp: 'Exato! O TCR é como o botão da campainha do lado de fora, e o CD3+ é o fio elétrico que leva o sinal até dentro do linfócito T — por isso TODO linfócito T é CD3+.'
  },
  {
    mat: 'Adaptativa',
    q: 'Um cão tem uma infecção fúngica extracelular na pele com grande chegada de neutrófilos. Qual população de linfócitos T CD4+ coordena esse recrutamento de neutrófilos?',
    opts: [
      'Th17 (via IL-17 e IL-22)',
      'T CD8+ citotóxico (via MHC-I)',
      'Th2 (via IL-4 e IgE)',
      'Treg (via IL-10)'
    ],
    ok: 0,
    dicaErro: 'Esse subtipo tem um número no nome e é o grande aliado dos neutrófilos contra bactérias extracelulares e fungos!',
    exp: 'Boa! O time Th17 (IL-17 e IL-22) chama reforços de neutrófilos para barrar bactérias extracelulares e fungos principalmente em pele e mucosas.'
  },

  // Anticorpos (5)
  {
    mat: 'Anticorpos',
    q: 'Um cão chega com febre, apatia e queda brusca de plaquetas após picada de carrapato há 10 dias. A PCR para Ehrlichia canis dá positiva, enquanto a sorologia IgG ainda está bem baixa ou iniciando subida. Qual fase da doença é essa?',
    opts: [
      'Fase crônica com falência medular',
      'Fase aguda inicial da Erliquiose',
      'Fase subclínica de portador assintomático',
      'Cicatriz imunológica sem presença da bactéria'
    ],
    ok: 1,
    dicaErro: 'O PCR positivo mostra a bactéria ativa no sangue, e a IgG ainda está começando a aparecer porque faz poucos dias desde a infecção!',
    exp: 'Acertou! Na fase aguda da erliquiose, a bactéria está circulando (PCR+), as plaquetas despencam e a IgG ainda está no comecinho da subida — diferente da fase subclínica (plaquetas normais, IgG altíssima) e da crônica (plaquetas caem de novo com IgG alta).'
  },
  {
    mat: 'Anticorpos',
    q: 'Um filhote mama o colostro rico em anticorpos e, ao longo da vida adulta, protege seu intestino contra vírus sem causar inflamação destrutiva na parede intestinal. Qual imunoglobulina em formato de dímero (com cadeia J e componente secretor) faz essa proteção das mucosas?',
    opts: [
      'IgM pentamérica',
      'IgE monomérica',
      'IgA secretora',
      'IgD de membrana'
    ],
    ok: 2,
    dicaErro: 'Pense em "A" de áreas úmidas/mucosas (saliva, intestino, lágrima, leite) — ela ganha um "escudo" protetor para não ser digerida no intestino!',
    exp: 'Exato! A IgA é o "segurança educado" das mucosas: em par (dímero) e protegida pelo componente secretor contra enzimas digestivas, ela neutraliza invasores na porta de entrada sem causar inflamação.'
  },
  {
    mat: 'Anticorpos',
    q: 'Na leitura de dois exames: o Animal 1 tem IgM alta e IgG baixa contra um vírus; o Animal 2 tem IgM negativa e IgG altíssima após contato antigo. Qual característica estrutural explica por que a IgM do Animal 1 é tão boa para ativar o complemento logo na fase aguda?',
    opts: [
      'A IgM é um pentâmero com 10 sítios de ligação e cadeia J',
      'A IgM é a menor imunoglobulina e atravessa a placenta livremente',
      'A IgM fica presa apenas na membrana de mastócitos e basófilos',
      'A IgM é a mais abundante no sangue crônico, superando a IgG'
    ],
    ok: 0,
    dicaErro: 'A IgM parece 5 anticorpos em Y de mãos dadas em estrela! Quantos braços ela tem para agarrar o inimigo e ativar C1?',
    exp: 'Perfeito! A IgM é um pentâmero ("estrela de 5 pontas" unida pela cadeia J): mesmo antes de ter afinidade refinada na fase aguda, seus 10 braços agarram o micróbio e disparam a via clássica do complemento com muita eficiência.'
  },
  {
    mat: 'Anticorpos',
    q: 'Uma célula infectada por vírus exibe proteínas virais na superfície, que são cobertas por anticorpos IgG. Em seguida, uma célula NK encosta na cauda Fc desses anticorpos e mata a célula-alvo. Como se chama esse mecanismo?',
    opts: [
      'Exclusão imune em mucosas',
      'Neutralização simples de toxina',
      'Ativação da via das lectinas',
      'ADCC (Citotoxicidade Celular Dependente de Anticorpo)'
    ],
    ok: 3,
    dicaErro: 'A sigla vem do inglês para morte celular executada por uma célula (NK) que depende de um anticorpo ligado ao alvo!',
    exp: 'Isso mesmo! Na ADCC, a IgG funciona como uma "tinta fluorescente" na célula infectada, e a célula NK usa seu receptor Fc para enxergar essa tinta e executar a célula-alvo.'
  },
  {
    mat: 'Anticorpos',
    q: 'Um cão apresenta urticária intensa e inchaço facial minutos após picada de inseto. Esse quadro alérgico imediato envolve degranulação de mastócitos sensibilizados por qual classe de anticorpo?',
    opts: [
      'IgG',
      'IgE',
      'IgD',
      'IgA'
    ],
    ok: 1,
    dicaErro: 'É o mesmo anticorpo ligado à resposta Th2 contra helmintos, que circula pouco no sangue porque fica ancorado na pele e mucosas esperando o alérgeno!',
    exp: 'Acertou! A IgE fica grudada como um "gatilho armado" nos mastócitos e basófilos. Quando o alérgeno (como veneno de inseto) encosta em duas IgEs vizinhas, o mastócito estoura soltando histamina na hora!'
  },

  // Vacinação WSAVA 2024 (5)
  {
    mat: 'Vacinação',
    q: 'Um tutor leva um filhote de cão que tomou vacinas múltiplas com 6, 9 e 12 semanas e acha que ele já está protegido para o resto do ano. Segundo a WSAVA 2024, por que ainda há risco e o que falta fazer?',
    opts: [
      'Falta apenas meia dose de reforço para evitar reação pelo porte pequeno',
      'Falta uma dose essencial a partir das 16 semanas (e reforço às 26 semanas ou sorologia >=20 sem), pois os MDA podem ter bloqueado as doses precoces',
      'Não falta nada; três doses antes de 12 semanas garantem 100% de imunidade',
      'Deve-se aplicar agora a vacina não recomendada de Giardia para completar o protocolo'
    ],
    ok: 1,
    dicaErro: 'Não basta contar o número de doses! Lembre-se de que os anticorpos da mãe (MDA) podem neutralizar vacinas aplicadas cedo demais antes de uma certa idade-chave.',
    exp: 'Mandou muito bem! Contar 3 doses antes das 16 semanas não garante proteção se os MDA do colostro ainda estavam bloqueando a vacina. Pela WSAVA 2024, a última dose da série precisa ser >=16 semanas, seguida de reforço às 26 semanas (ou sorologia >=20 sem).'
  },
  {
    mat: 'Vacinação',
    q: 'Por um erro grave de manejo, um estagiário quase aplica uma vacina intranasal de Bordetella bronchiseptica por via subcutânea em um cão. Qual é a consequência desse erro?',
    opts: [
      'Nenhuma; a via subcutânea funciona igualmente bem para vacina intranasal',
      'Apenas formação de proteção mais rápida contra parvovirose',
      'Risco de necrose hepática aguda grave, choque e morte do animal',
      'Proteção cruzada imediata contra hepatite infecciosa canina (CAV-1)'
    ],
    ok: 2,
    dicaErro: 'A vacina intranasal é viva modificada pensada só para a mucosa nasal — injetá-la debaixo da pele é uma emergência gravíssima para o fígado!',
    exp: 'Atenção salva-vidas! A vacina intranasal de Bordetella NUNCA deve ser injetada por via subcutânea: ela pode causar necrose hepática aguda grave e óbito. Sempre confira o rótulo e a via!'
  },
  {
    mat: 'Vacinação',
    q: 'Três meses após receber uma vacina, uma gata apresenta um nódulo firme de 2,5 cm no local da aplicação (região interescapular). Pela Regra 3-2-1 da WSAVA 2024 para SSIF, qual deve ser a conduta?',
    opts: [
      'Aguardar mais 1 ano observando sem fazer exames',
      'Espremer o nódulo e aplicar corticoide local',
      'Aplicar nova vacina no mesmo ponto para estimular absorção',
      'Realizar biópsia incisional imediatamente para investigar sarcoma de sítio de injeção'
    ],
    ok: 3,
    dicaErro: 'O caroço já bateu dois critérios da Regra 3-2-1: tem mais de 2 cm e persistiu por 3 meses! Qual exame define se é reação benigna ou tumor antes de operar?',
    exp: 'Correto! Pela Regra 3-2-1 (persistiu >3 meses, diâmetro >2 cm, ou cresceu após 1 mês), basta UM critério para indicar biópsia incisional. Além disso, evita-se a região interescapular em gatos porque lá é muito difícil operar um SSIF com margem segura.'
  },
  {
    mat: 'Vacinação',
    q: 'Um abrigo recebe um filhote de cão de 5 semanas de idade sem histórico vacinal, junto com outros cães chegando diariamente. Qual é a conduta correta pelas diretrizes WSAVA 2024?',
    opts: [
      'Vacinar imediatamente na admissão com VVM e repetir a cada 2–3 semanas até os 5 meses (20 semanas), incluindo proteção respiratória',
      'Esperar até 12 semanas sem vacinar para não desperdiçar dose por causa dos MDA',
      'Aplicar apenas vacina de coronavírus canino (CCoV) e Giardia',
      'Congelar o frasco reconstituído para usar metade da dose agora e metade depois'
    ],
    ok: 0,
    dicaErro: 'Em abrigo o risco de contágio é altíssimo! Por isso as regras de entrada e idade mínima mudam em relação a um filhote protegido em casa.',
    exp: 'Isso aí! Em abrigo, tempo é proteção: vacina VVM essencial já na admissão (a partir de 4 semanas), repetindo a cada 2–3 semanas até 5 meses, além das vacinas respiratórias essenciais em ambiente coletivo.'
  },
  {
    mat: 'Vacinação',
    q: 'Um tutor pergunta se precisa dar apenas meia dose da vacina V10 para seu Pinscher de 1,8 kg para evitar alergia, e se pode guardar a outra metade congelada. O que você responde?',
    opts: [
      'Sim, cães pequenos devem receber 1/4 da dose e o resto deve ser congelado',
      'Não: nunca se reduz a dose pelo porte (pode falhar na proteção) e nunca se congela a vacina (conservar entre 2–8 °C)',
      'Sim para a meia dose, desde que use vacina de CAV-1 em vez de CAV-2',
      'Não precisa dar dose completa apenas na vacina de raiva; nas outras pode dividir'
    ],
    ok: 1,
    dicaErro: 'Diferente de um antibiótico calculado por kg, a vacina precisa de uma quantidade mínima de antígeno para despertar o linfonodo, e gelo destrói o produto!',
    exp: 'Perfeito! Vacina não é remédio por peso: Pinscher e São Bernardo recebem a dose completa da bula (dividir falha em imunizar e não evita reações ligadas à raça/adjuvante). E nada de freezer: vacina fica entre 2–8 °C!'
  }
];

const OBJETIVAS = [
  // ==================== COMPONENTES (6: 3 sim1, 2 sim2, 1 sim0) ====================
  {
    id: 'o1', sim: 1, mat: 'Componentes',
    q: 'Sobre os órgãos linfoides primários e secundários nas diferentes espécies veterinárias (Tizard / Profª Paula Irusta), assinale a alternativa CORRETA:',
    opts: [
      'Em todas as espécies de mamíferos domésticos, os linfócitos B amadurecem exclusivamente na Bursa de Fabricius.',
      'Em ruminantes (como cordeiros), suínos, equinos e caninos, as Placas de Peyer do íleo atuam como órgão linfoide primário para linfócitos B até cerca de 1 ano de idade, enquanto as do jejuno permanecem como órgão secundário por toda a vida.',
      'Em primatas e roedores, os linfócitos T amadurecem na medula óssea vermelha e os linfócitos B amadurecem no timo.',
      'O baço é um órgão linfoide primário responsável pela filtração da linfa que chega por vasos linfáticos aferentes.'
    ],
    ok: 1,
    exp: 'A alternativa B está correta: em ruminantes (cordeiros são o modelo clássico), suínos, equinos e caninos, as Placas de Peyer ileais amadurecem células B até ~1 ano de vida e depois involuem, enquanto as jejunais ficam como órgãos secundários a vida toda. Erro das outras: A) Bursa de Fabricius é exclusiva de aves; C) é o inverso (T no timo sempre; B na medula óssea em primatas/roedores); D) baço é órgão secundário e filtra SANGUE (não tem vasos linfáticos aferentes).'
  },
  {
    id: 'o2', sim: 1, mat: 'Componentes',
    q: 'Em relação à arquitetura funcional do linfonodo e do baço, qual associação está CORRETA?',
    opts: [
      'Córtex do linfonodo: rico em linfócitos B organizados em folículos; Paracórtex: rico em linfócitos T e células dendríticas.',
      'Polpa vermelha do baço: rica em folículos de linfócitos B e bainha periarteriolar (PALS) de linfócitos T.',
      'Medula do linfonodo: região exclusiva de células-tronco CD34+ e hemocaterese de hemácias velhas.',
      'Polpa branca do baço: responsável apenas pela destruição mecânica de hemácias envelhecidas e reserva de plaquetas.'
    ],
    ok: 0,
    exp: 'A alternativa A está correta: no linfonodo típico (cão, gato, humano), o córtex externo abriga os folículos B, o paracórtex abriga os linfócitos T e a medula abriga plasmócitos e macrófagos. Erro das outras: B e D inverteram as polpas do baço (polpa vermelha faz hemocaterese de hemácias velhas; polpa branca tem PALS de T e folículos B); C) células-tronco CD34+ ficam na medula ÓSSEA vermelha, e hemocaterese ocorre na polpa vermelha esplênica.'
  },
  {
    id: 'o3', sim: 1, mat: 'Componentes',
    q: 'Sobre o experimento histórico de Louis Pasteur com Pasteurella multocida (cólera aviária) e as três linhas de defesa do organismo, é CORRETO afirmar:',
    opts: [
      'Pasteur demonstrou que barreiras físicas como pele e mucosas impedem o crescimento de culturas bacterianas em laboratório.',
      'Pasteur injetou cultura envelhecida (atenuada) de P. multocida em galinhas, que desenvolveram proteção específica e resistiram posteriormente à dose letal de cultura fresca.',
      'As três linhas de defesa atuam sempre na mesma velocidade, pois tanto a imunidade inata quanto a adaptativa geram memória imediata na primeira hora.',
      'A linfa transportada pelo sistema linfático é composta quase exclusivamente por hemácias e neutrófilos, sem participação de linfócitos.'
    ],
    ok: 1,
    exp: 'A alternativa B descreve fielmente a descoberta da atenuação vacinal por Pasteur com a cólera aviária. Erro das outras: A) não se tratava de barreira física em tubo; C) a inata é rápida e sem memória clássica, enquanto a adaptativa demora dias no 1º contato e cria memória duradoura; D) a linfa tem grande predomínio de linfócitos e quase nenhuma hemácia.'
  },
  {
    id: 'o4', sim: 2, mat: 'Componentes',
    q: 'Sobre a medula óssea vermelha e amarela e a circulação linfocitária, assinale a alternativa CORRETA:',
    opts: [
      'A medula óssea amarela é a única responsável pela produção de plasmócitos de longa vida produtores de IgG em adultos.',
      'As células-tronco hematopoiéticas expressam marcadores como CD34+ e Sca-1+ na medula vermelha, onde também se alojam plasmócitos de longa vida.',
      'Linfócitos virgens saem do timo e permanecem fixos em um único linfonodo sem nunca retornar à corrente sanguínea.',
      'Na medula óssea vermelha não há diferenciação de células imunes, apenas armazenamento de gordura.'
    ],
    ok: 1,
    exp: 'A alternativa B está correta: a medula vermelha é o berço das células-tronco hematopoiéticas (CD34+, Sca-1+) e também abriga plasmócitos de longa duração. Erro das outras: A e D inverteram medula vermelha (ativa/hematopoiética) com medula amarela (rica em adipócitos/gordura); C) os linfócitos recirculam continuamente sangue → linfonodos (HEVs) → linfa eferente → ducto torácico → sangue.'
  },
  {
    id: 'o5', sim: 2, mat: 'Componentes',
    q: 'Qual alternativa descreve CORRETAMENTE uma função do sistema linfático e a organização dos linfonodos suínos em comparação aos demais mamíferos?',
    opts: [
      'O sistema linfático drena o líquido intersticial, transporta lipídios e conduz antígenos aos linfonodos; nos suínos, o linfonodo possui arquitetura invertida (córtex interno e medula periférica).',
      'O sistema linfático bombeia sangue arterial oxigenado para a polpa vermelha do baço; nos suínos não existem linfonodos.',
      'A linfa circula apenas em direção ao coração sem passar por nenhum órgão linfoide secundário.',
      'Nos suínos, a medula óssea amarela substitui completamente a função dos linfonodos e do timo desde o nascimento.'
    ],
    ok: 0,
    exp: 'A alternativa A está correta: o sistema linfático drena edema, absorve gorduras (quilo) e leva antígenos aos linfonodos; e os suínos têm o clássico "linfonodo invertido" citado por Tizard. Erro das outras: B) o linfático não bombeia sangue arterial e suínos têm linfonodos; C) a linfa é filtrada nos linfonodos; D) suínos têm timo, linfonodos e Placas de Peyer funcionais.'
  },
  {
    id: 'o6', sim: 0, mat: 'Componentes',
    q: 'Um cão apresenta edema severo em um membro após obstrução de vasos linfáticos locais por fibrose. Qual conjunto de funções do sistema linfático explica esse quadro e o papel imunológico prejudicado?',
    opts: [
      'Drenagem do excesso de líquido intersticial e transporte de antígenos/células sentinelas até os linfonodos regionais.',
      'Produção direta de hemácias e secreção de bile pelo fígado.',
      'Maturação de linfócitos T dentro da polpa vermelha esplênica.',
      'Digestão de proteínas alimentares na Bursa de Fabricius.'
    ],
    ok: 0,
    exp: 'A alternativa A está correta: quando os vasos linfáticos entopem, o líquido intersticial acumula (linfedema) e o transporte de antígenos/células dendríticas até os linfonodos cai. Erro das outras: B) hemácias vêm da medula vermelha e bile do fígado; C) linfócito T matura no timo; D) aves têm Bursa de Fabricius para linfócitos B, não digestão.'
  },

  // ==================== INATA (6: 3 sim1, 2 sim2, 1 sim0) ====================
  {
    id: 'o7', sim: 1, mat: 'Inata',
    q: 'Os receptores Toll-like (TLRs) das células sentinelas reconhecem PAMPs específicos para disparar rapidamente a imunidade inata. Assinale a associação EXATA entre TLR e ligante:',
    opts: [
      'TLR3 → flagelina bacteriana; TLR4 → DNA CpG; TLR5 → dsRNA viral.',
      'TLR3 → dsRNA viral; TLR4 → LPS de Gram-negativas; TLR5 → flagelina; TLR7/8 → ssRNA viral; TLR9 → DNA CpG.',
      'TLR4 → manose de fungos; TLR7/8 → peptidoglicano; TLR9 → LPS de Gram-negativas.',
      'TLR3 → LPS; TLR4 → ssRNA; TLR9 → flagelina.'
    ],
    ok: 1,
    exp: 'A alternativa B traz todos os pares clássicos corretos: TLR3 (dsRNA), TLR4 (LPS), TLR5 (flagelina), TLR7/8 (ssRNA) e TLR9 (DNA CpG não metilado). As outras alternativas misturaram os pares propositalmente.'
  },
  {
    id: 'o8', sim: 1, mat: 'Inata',
    q: 'Sobre a febre, os 5 sinais da inflamação e o comportamento doentio (sickness behavior), assinale a alternativa CORRETA:',
    opts: [
      'A febre ocorre quando IL-10 e TGF-β inibem a COX-2 no hipotálamo, reduzindo prostaglandinas e retardando o metabolismo dos leucócitos.',
      'Os 5 sinais cardinais da inflamação são calor, rubor, inchaço/edema, dor e perda da função; na febre, IL-1, IL-6 e TNF-α estimulam COX-2 e prostaglandinas no hipotálamo.',
      'No comportamento doentio, o músculo aumenta a síntese de gordura e o fígado para de produzir proteínas de fase aguda.',
      'A febre nunca traz benefício fisiológico ao hospedeiro, pois sempre acelera a replicação viral e bloqueia a fagocitose.'
    ],
    ok: 1,
    exp: 'A alternativa B está correta: os 5 sinais clássicos estão exatos, e a cascata IL-1/IL-6/TNF-α → COX-2 → prostaglandinas (PGE2) no hipotálamo explica a febre. Erro das outras: A) IL-10/TGF-β são anti-inflamatórias (Treg) e não causam febre; C) no comportamento doentio o músculo faz catabolismo proteico e o fígado PRODUZ proteínas de fase aguda (PCR, fibrinogênio); D) a febre moderada inibe patógenos e acelera células de defesa.'
  },
  {
    id: 'o9', sim: 1, mat: 'Inata',
    q: 'Sobre a diapedese, a fagocitose e as opsoninas, qual sequência e associação de receptores está CORRETA?',
    opts: [
      'Na diapedese, integrinas fazem o rolamento inicial e selectinas fazem a adesão firme; na fagocitose, IgG liga-se ao CD35.',
      'Na diapedese: rolamento (selectinas) → adesão firme (integrinas) → transmigração → quimiotaxia; na fagocitose, anticorpos opsonizam via CD32 (Fc) e C3b via CD35 (CR1).',
      'A quimiotaxia ocorre antes do rolamento, dentro da medula óssea, sem participação do endotélio vascular.',
      'Opsoninas impedem que macrófagos e neutrófilos englobem bactérias, protegendo o patógeno da digestão.'
    ],
    ok: 1,
    exp: 'A alternativa B acerta a sequência completa da saída do neutrófilo do vaso (selectinas → integrinas → migração → quimiotaxia) e os receptores de opsoninas (CD32/Fc para anticorpos e CD35/CR1 para C3b). Erro das outras: A) inverteu selectinas/integrinas e CD32/CD35; C) quimiotaxia no tecido vem depois da saída do vaso; D) opsoninas FACILITAM a fagocitose.'
  },
  {
    id: 'o10', sim: 2, mat: 'Inata',
    q: 'Sobre as 3 vias de ativação do sistema complemento e seus fragmentos efetores, assinale a alternativa CORRETA:',
    opts: [
      'A via Clássica inicia-se por hidrólise espontânea de C3 na ausência de anticorpos, enquanto a via Alternativa exige IgM ou IgG.',
      'A via Alternativa ativa-se diretamente na superfície microbiana (hidrólise de C3), a Clássica via IgG/IgM + C1 e a das Lectinas via ligação à manose; C3a/C5a promovem inflamação, C3b opsoniza e o MAC (C5b-C9) causa lise.',
      'O Complexo de Ataque à Membrana (MAC) é formado por C1, C2 e C4 para bloquear vírus dentro de linfócitos B.',
      'C3b é uma anafilatoxina que provoca constrição brônquica, enquanto C5a bloqueia a quimiotaxia de neutrófilos.'
    ],
    ok: 1,
    exp: 'A alternativa B descreve perfeitamente as 3 vias do complemento e as 3 grandes funções dos produtos (C3a/C5a = inflamação/quimiotaxia; C3b = opsonização; C5b-C9 = MAC/lise). Erro das outras: A) inverteu Alternativa com Clássica; C) o MAC é C5b-C9 e abre poros na membrana de alvos; D) C3b é opsonina e C5a ATRAI neutrófilos (quimiotaxia).'
  },
  {
    id: 'o11', sim: 2, mat: 'Inata',
    q: 'Qual alternativa associa CORRETAMENTE todos os macrófagos teciduais residentes aos seus respectivos órgãos?',
    opts: [
      'Fígado: Células de Kupffer; Pulmão: Macrófago alveolar; Cérebro: Micróglia; Tecido conjuntivo: Histiócito; Osso: Osteoclasto.',
      'Fígado: Histiócito; Pulmão: Célula de Kupffer; Cérebro: Osteoclasto; Osso: Micróglia.',
      'Fígado: Micróglia; Pulmão: Osteoclasto; Cérebro: Célula de Kupffer; Tecido conjuntivo: Plasmócito.',
      'Fígado: Macrófago alveolar; Pulmão: Histiócito; Cérebro: Célula de Kupffer; Osso: Neutrófilo.'
    ],
    ok: 0,
    exp: 'A alternativa A acerta os 5 nomes dos macrófagos residentes: Kupffer (fígado), alveolar (pulmão), micróglia (cérebro/SNC), histiócito (conjuntivo) e osteoclasto (osso). As demais embaralharam os órgãos ou citaram plasmócito/neutrófilo.'
  },
  {
    id: 'o12', sim: 0, mat: 'Inata',
    q: 'Um cão sofre uma queimadura estéril (sem bactérias) e ainda assim apresenta inchaço local intenso, chegada de neutrófilos e aumento de proteína C reativa. Qual mecanismo explica o disparo dessa inflamação sem infecção?',
    opts: [
      'Liberação de DAMPs (alarminas) pelas células próprias lesionadas, reconhecidos por PRRs das células sentinelas, que liberam IL-1, IL-6, TNF-α e moléculas vasoativas.',
      'Ativação exclusiva da via das lectinas pela manose presente nas hemácias.',
      'Reconhecimento direto de LPS bacteriano pelo receptor BCR de plasmócitos.',
      'Produção de anticorpos IgE contra queimaduras térmicas dentro do timo.'
    ],
    ok: 0,
    exp: 'A alternativa A está correta: mesmo sem micróbios (PAMPs), células mortas ou lesionadas soltam DAMPs/alarminas que ativam as sentinelas e disparam inflamação + proteínas de fase aguda. Erro das outras: B) manose das lectinas vem de micróbios; C) BCR é de linfócito B (não plasmócito) e não há LPS; D) timo não produz IgE.'
  },

  // ==================== ADAPTATIVA (6: 2 sim1, 2 sim2, 2 sim0) ====================
  {
    id: 'o13', sim: 1, mat: 'Adaptativa',
    q: 'Sobre o reconhecimento antigênico e as classes do Complexo Principal de Histocompatibilidade (MHC), assinale a alternativa CORRETA:',
    opts: [
      'Linfócitos B precisam que o antígeno seja quebrado e apresentado no MHC-I, enquanto linfócitos T reconhecem antígenos inteiros diretamente.',
      'MHC-I é expresso em todas as células nucleadas e apresenta antígenos intracelulares para T CD8+; MHC-II é expresso em APCs e apresenta antígenos extracelulares para T CD4+; MHC-III codifica moléculas como C4, C2, Fator B e TNF-α.',
      'MHC-II fica presente em todas as hemácias anucleadas de mamíferos para ativar células NK.',
      'O marcador CD3+ está presente exclusivamente nos linfócitos B produtores de anticorpos e nos macrófagos.'
    ],
    ok: 1,
    exp: 'A alternativa B está certíssima sobre MHC-I (nucleadas/intracelular → CD8+), MHC-II (APCs/extracelular → CD4+) e MHC-III (C4, C2, Fator B, TNF-α). Erro das outras: A) inverteu T e B (B reconhece direto; T precisa de APC+MHC); C) hemácias de mamíferos não têm núcleo nem MHC-II; D) CD3+ é o marcador universal dos linfócitos T.'
  },
  {
    id: 'o14', sim: 1, mat: 'Adaptativa',
    q: 'Quanto à diferenciação dos linfócitos T CD4+ auxiliares e suas citocinas características, qual associação está CORRETA?',
    opts: [
      'Th1 (IFN-γ): defesa contra patógenos intracelulares e ativação de macrófagos; Th2 (IL-4/5/13): helmintos, IgE e alergia; Th17 (IL-17/22): recruta neutrófilos contra bactérias extracelulares e fungos; Treg (IL-10): autotolerância.',
      'Th1 (IL-4/5/13): alergias; Th2 (IFN-γ): fungos e neutrófilos; Th17 (IL-10): imunossupressão; Treg (IL-17): lise viral.',
      'Th1 e Th2 atuam exclusivamente matando células tumorais sem MHC-I por meio de perforinas.',
      'Treg produz IFN-γ em grande quantidade para estimular mastócitos contra vermes intestinais.'
    ],
    ok: 0,
    exp: 'A alternativa A resume perfeitamente os 4 perfis de T CD4+ (Th1, Th2, Th17 e Treg). Erro das outras: B) trocou todas as citocinas e funções; C) quem mata células sem MHC-I é a célula NK (e com MHC-I viral é o T CD8+); D) Treg produz IL-10 para frear a resposta (autotolerância), não IFN-γ para mastócitos.'
  },
  {
    id: 'o15', sim: 2, mat: 'Adaptativa',
    q: 'Sobre as células NK (Natural Killer), o linfócito T CD8+ citotóxico e as siglas de MHC por espécie, assinale a alternativa CORRETA:',
    opts: [
      'As células NK correspondem a 5–10% dos linfócitos circulantes, checam a presença normal de MHC-I e destroem células que perderam o MHC-I; as siglas do MHC são DLA (cães), RLA (coelhos), BoLA (bovinos), ELA (equinos) e SLA (suínos).',
      'As células NK correspondem a 70% dos linfócitos e só matam células que expressam altíssimo MHC-II.',
      'O linfócito T CD8+ citotóxico atua exclusivamente secretando IgM no plasma após reconhecer MHC-II.',
      'A sigla do MHC de cães é BoLA e a de equinos é RLA.'
    ],
    ok: 0,
    exp: 'A alternativa A acerta a proporção e o mecanismo de "ausência do próprio" (missing-self / perda de MHC-I) das NKs, além das 5 siglas de MHC por espécie. Erro das outras: B) NKs são 5–10% e monitoram MHC-I (inibem com MHC-I normal); C) T CD8+ lisa células infectadas/cancerosas via MHC-I, nunca secreta anticorpos; D) trocou DLA (cães), BoLA (bovinos), ELA (equinos) e RLA (coelhos).'
  },
  {
    id: 'o16', sim: 2, mat: 'Adaptativa',
    q: 'Compare a ativação do Linfócito B (papel de B7/citocinas) e a dinâmica entre resposta humoral primária e secundária:',
    opts: [
      'Na resposta primária, o pico de anticorpos é mais alto que na secundária e predomina IgG desde o primeiro dia.',
      'A APC usa B7 para coestimular o T auxiliar, que fornece sinais e citocinas ao B (virando plasmócito ou B de memória); na resposta primária IgM supera IgG inicialmente, e na secundária há pico maior, mais rápido e de IgG de maior afinidade.',
      'Células B ativadas não formam células de memória, apenas neutrófilos de vida curta.',
      'A resposta secundária é mais lenta que a primária porque as células de memória precisam passar novamente pelo timo.'
    ],
    ok: 1,
    exp: 'A alternativa B está correta: descreve a coestimulação (B7 na APC para ativar T auxiliar → ajuda ao B → plasmócito + memória) e a curva clássica (primária lenta com IgM > IgG no início vs secundária rápida, alta e com IgG de alta afinidade). Erro das outras: A e D inverteram primária e secundária; C) B forma plasmócito e B de memória, não neutrófilo.'
  },
  {
    id: 'o17', sim: 0, mat: 'Adaptativa',
    q: 'Um cão desenvolve uma doença autoimune em que seus linfócitos passam a atacar células próprias da tireoide. A falha de qual subtipo de linfócito T CD4+ e de qual citocina reguladora está diretamente ligada à perda de autotolerância?',
    opts: [
      'Linfócito Treg e citocina IL-10.',
      'Linfócito Th17 e citocina IL-17.',
      'Linfócito Th2 e citocina IL-5.',
      'Linfócito T CD8+ e perforinas.'
    ],
    ok: 0,
    exp: 'A alternativa A está correta: as células T reguladoras (Treg) liberam IL-10 (e TGF-β) para frear linfócitos autorreativos e manter a autotolerância. Erro das outras: Th17 promove inflamação neutrofílica; Th2 promove alergia/anti-helmintos; T CD8+ é citotóxico e não regulador.'
  },
  {
    id: 'o18', sim: 0, mat: 'Adaptativa',
    q: 'Em uma infecção viral intracelular em um equino, qual combinação de molécula apresentadora e célula efetora adaptativa destrói diretamente as células respiratórias infectadas?',
    opts: [
      'ELA Classe I (MHC-I de equino) apresentando peptídeo viral ao linfócito T CD8+ citotóxico.',
      'ELA Classe II apresentando LPS bacteriano ao linfócito B.',
      'MHC Classe III apresentando dsRNA diretamente à célula NK.',
      'SLA Classe I ativando exclusivamente linfócitos Th2 produtores de IgE.'
    ],
    ok: 0,
    exp: 'A alternativa A está correta: vírus intracelular é processado e exibido no MHC Classe I do cavalo (ELA-I) na superfície da célula respiratória para ser destruída pelo T CD8+. Erro das outras: B) LPS não é viral e MHC-II é para CD4+; C) MHC-III não apresenta antígenos; D) SLA é de suíno e MHC-I não ativa Th2.'
  },

  // ==================== ANTICORPOS (6: 2 sim1, 3 sim2, 1 sim0) ====================
  {
    id: 'o19', sim: 1, mat: 'Anticorpos',
    q: 'Sobre a definição de anticorpos e a ordem correta de concentração sérica dos 5 isótipos, assinale a alternativa CORRETA:',
    opts: [
      'Anticorpos são carboidratos produzidos por macrófagos; ordem no soro: IgE > IgA > IgM > IgG > IgD.',
      'Anticorpos são glicoproteínas (formas solúveis do BCR) secretadas por plasmócitos; ordem decrescente no soro: IgG > IgM > IgA > IgD / IgE.',
      'Anticorpos são receptores exclusivos do linfócito T; ordem no soro: IgM > IgA > IgG > IgE > IgD.',
      'Anticorpos são proteínas do sistema complemento produzidas pelo fígado; ordem no soro: IgA > IgG > IgD > IgM > IgE.'
    ],
    ok: 1,
    exp: 'A alternativa B está correta: anticorpos são glicoproteínas derivadas do BCR secretadas por plasmócitos, e no sangue a ordem é IgG > IgM > IgA > IgD / IgE. Erro das outras: A) não são carboidratos nem feitos por macrófagos; C) T usa TCR; D) fígado faz proteínas do complemento e fase aguda, não imunoglobulinas.'
  },
  {
    id: 'o20', sim: 1, mat: 'Anticorpos',
    q: 'Compare as características estruturais e funcionais de IgM, IgG, IgA, IgE e IgD e assinale a alternativa CORRETA:',
    opts: [
      'IgM é um monômero de fase crônica; IgG é um pentâmero exclusivo de mucosas.',
      'IgA é um dímero (com cadeia J e componente secretor) predominante nas mucosas/saliva/leite/intestino; IgM é um pentâmero (com cadeia J) típico de fase aguda e forte ativador do complemento; IgG é um monômero de fase crônica/memória e opsonização; IgE atua em alergias/helmintos; IgD é BCR de B maduros.',
      'IgE é o anticorpo mais abundante do soro e atravessa a placenta para proteger fetos contra bactérias.',
      'IgD possui componente secretor para resistir às enzimas digestivas do intestino.'
    ],
    ok: 1,
    exp: 'A alternativa B acerta todos os 5 isótipos com precisão (IgA dímero + componente secretor, IgM pentâmero + cadeia J, IgG monômero, IgE Th2/mastócitos/helmintos, IgD BCR). Erro das outras: A) inverteu IgM com IgG e mucosas; C) IgE circula em traços e não é o mais abundante; D) quem tem componente secretor é a IgA.'
  },
  {
    id: 'o21', sim: 2, mat: 'Anticorpos',
    q: 'Sobre as funções efetoras dos anticorpos, qual associação entre mecanismo e molécula/célula está CORRETA?',
    opts: [
      'Opsonização: anticorpos ligam-se ao alvo e sua porção Fc encaixa em receptores como FcγRI nos fagócitos; ADCC: célula NK reconhece células cobertas por anticorpos e as lisa.',
      'Neutralização: o macrófago forma poros MAC na membrana do vírus sem precisar de proteínas do complemento.',
      'ADCC: plasmócitos fagocitam bactérias opsonizadas por IgD usando receptores CD35.',
      'Ativação do complemento: a IgA secretora dispara sempre a via clássica nas mucosas causando intensa destruição tecidual.'
    ],
    ok: 0,
    exp: 'A alternativa A descreve corretamente a opsonização (via FcγRI em macrófagos/neutrófilos) e a ADCC (morte pela célula NK mediada por anticorpo). Erro das outras: B) neutralização apenas bloqueia ligação/toxina, e quem faz MAC é o complemento; C) plasmócitos não fagocitam; D) IgA age de modo não inflamatório (exclusão imune), quem ativa bem a via clássica são IgM e IgG.'
  },
  {
    id: 'o22', sim: 2, mat: 'Anticorpos',
    q: 'Um cão é avaliado para Erliquiose Canina (Ehrlichia canis). No exame atual ele está clinicamente normal, com contagem de plaquetas recuperada/normal, porém apresenta título de IgG bem alto. Em qual estágio ele provavelmente se encontra?',
    opts: [
      'Estágio agudo, caracterizado por queda acentuada de plaquetas e IgG ainda ausente.',
      'Estágio subclínico, no qual as plaquetas sobem/normalizam, mas o agente persiste e a IgG está elevada.',
      'Estágio crônico terminal, sempre acompanhado de aplasia medular e plaquetopenia severa.',
      'Animal totalmente livre de exposição prévia, pois IgG alta indica apenas vacinação contra cinomose.'
    ],
    ok: 1,
    exp: 'A alternativa B está correta: na Erliquiose Canina, o estágio agudo tem queda de plaquetas + início de IgG; o subclínico tem plaquetas subindo/normais + IgG alta (parece saudável, mas segue infectado); e o crônico traz nova queda grave de plaquetas + IgG alta. Erro das outras: A e C descrevem agudo e crônico; D) IgG específica contra Ehrlichia indica contato com Ehrlichia, não cinomose.'
  },
  {
    id: 'o23', sim: 2, mat: 'Anticorpos',
    q: 'Como devem ser interpretados os resultados de PCR, IgM e IgG durante a evolução temporal de uma infecção viral aguda seguida de recuperação?',
    opts: [
      'Na fase aguda inicial a IgG já está no pico máximo antes mesmo de o PCR detectar o vírus.',
      'No início há alta carga viral (PCR positivo), seguida pela elevação de IgM (fase aguda); posteriormente a IgM cai e a IgG sobe e permanece como marcador de fase crônica ou memória.',
      'A IgM permanece em títulos máximos por toda a vida após a cura, enquanto a IgG desaparece em 48 horas.',
      'Um resultado isolado de IgG positiva confirma obrigatoriamente que o vírus está replicando em fase aguda no dia da coleta.'
    ],
    ok: 1,
    exp: 'A alternativa B retrata exatamente a curva diagnóstica: PCR detecta o agente precocemente → IgM marca a resposta aguda e depois declina → IgG sobe depois e permanece na fase crônica ou memória. Erro das outras: A e C inverteram as curvas de PCR/IgM/IgG; D) IgG isolada pode ser apenas memória ou vacina.'
  },
  {
    id: 'o24', sim: 0, mat: 'Anticorpos',
    q: 'Um cão infectado por parvovírus desenvolve diarreia severa e desidratação, mas sobrevive. Meses depois, qual classe de imunoglobulina secretada pelas células da lâmina própria intestinal ajuda a barrar uma nova reinfecção logo na mucosa do intestino?',
    opts: [
      'IgA secretora dimérica (com cadeia J e componente secretor), por neutralização sem inflamar a mucosa.',
      'IgD pentamérica secretada pelo baço diretamente na luz intestinal.',
      'IgE ligada a osteoclastos na submucosa.',
      'Apenas proteínas do MHC Classe III secretadas na bile.'
    ],
    ok: 0,
    exp: 'A alternativa A está correta: a IgA dimérica recebe o componente secretor ao cruzar o epitélio intestinal e neutraliza o vírus antes que ele invada os enterócitos. Erro das outras: B) IgD é monômero de membrana (BCR); C) IgE liga-se a mastócitos/basófilos, não osteoclastos; D) MHC-III não protege a luz intestinal como anticorpo.'
  },

  // ==================== VACINAÇÃO (6: 2 sim1, 3 sim2, 1 sim0) ====================
  {
    id: 'o25', sim: 1, mat: 'Vacinação',
    q: 'De acordo com as diretrizes WSAVA 2024, quais vacinas são classificadas como ESSENCIAIS para cães e para gatos (considerando o cenário endêmico brasileiro)?',
    opts: [
      'Cães: Coronavírus canino (CCoV), Giardia e Microsporum canis; Gatos: PIF e Bordetella.',
      'Cães: CDV, CAV (via CAV-2), CPV + Raiva e Leptospirose (onde endêmicas); Gatos: FPV, FCV, FHV-1 + Raiva + FeLV (essencial em <1 ano ou adultos com acesso à rua/risco em áreas endêmicas).',
      'Cães: apenas Raiva; Gatos: apenas FPV após 1 ano de vida.',
      'Cães: CAV-1 vivo modificado e Bordetella intranasal injetada por via subcutânea.'
    ],
    ok: 1,
    exp: 'A alternativa B resume com precisão as vacinas essenciais da WSAVA 2024 para cães e gatos (incluindo o destaque para Leptospirose em áreas endêmicas e FeLV para <1 ano ou acesso à rua). Erro das outras: A) listou vacinas NÃO recomendadas; C) incompleto e errado na idade; D) CAV-1 foi substituído por CAV-2 e Bordetella intranasal NUNCA deve ser injetada SC.'
  },
  {
    id: 'o26', sim: 1, mat: 'Vacinação',
    q: 'Sobre os anticorpos derivados da mãe (MDA), a Janela de Suscetibilidade e o protocolo de filhotes na WSAVA 2024, assinale a alternativa CORRETA:',
    opts: [
      'Filhotes absorvem ~95% dos MDA do colostro nas primeiras 4–24 horas (meia-vida de 9–10 dias); a série inicia com 6–8 sem a cada 2–4 sem até >=16 sem, com revacinação às 26 sem (ou sorologia >=20 sem).',
      'Na janela de suscetibilidade, os MDA estão altos o suficiente para proteger contra o vírus da rua e também deixam a vacina funcionar perfeitamente.',
      'Se o filhote receber vacinas com 6 e 10 semanas, já pode encerrar o protocolo porque a meia-vida dos MDA é de apenas 12 horas.',
      'A vacina de VVM deve ser reforçada anualmente em todos os cães adultos, enquanto a de leptospirose dura 3 anos.'
    ],
    ok: 0,
    exp: 'A alternativa A está 100% alinhada à WSAVA 2024: ~95% dos MDA vêm do colostro nas primeiras 4–24h (meia-vida 9–10 dias), série de 6–8 sem até >=16 sem a cada 2–4 sem, mais dose às 26 sem ou sorologia >=20 sem. Erro das outras: B) na janela de suscetibilidade o MDA NÃO protege contra a rua, mas AINDA bloqueia a vacina; C) meia-vida é 9–10 dias e precisa chegar >=16 sem; D) é o oposto (VVM essencial = trienal; leptospirose = anual).'
  },
  {
    id: 'o27', sim: 2, mat: 'Vacinação',
    q: 'Sobre os tipos de vacinas e a substituição de CAV-1 por CAV-2, assinale a alternativa CORRETA:',
    opts: [
      'Vacinas inativadas dispensam adjuvantes e geram proteção permanente em dose única mesmo em filhotes com MDA.',
      'Vacinas com vetor Canarypox usam um vírus aviário recombinante incapaz de se replicar completamente em mamíferos (seguras e sem adjuvante em gatos); e a CAV-2 substituiu a CAV-1 porque a CAV-1 causava "olho azul" (uveíte/edema corneano) e lesão renal.',
      'Vacinas VVM são as mais indicadas para gatas gestantes porque não atravessam nem replicam no organismo.',
      'Vacinas de DNA/RNA já substituíram todas as vacinas VVM de cães e gatos na rotina clínica desde 2020.'
    ],
    ok: 1,
    exp: 'A alternativa B explica corretamente a tecnologia do vetor Canarypox e o motivo histórico/imunológico de usarmos CAV-2 (proteção cruzada segura contra CAV-1 sem "olho azul"/lesão renal). Erro das outras: A) inativadas costumam precisar de adjuvante e mais doses; C) VVM é contraindicada em gestantes; D) vacinas de ácidos nucleicos ainda têm uso limitado em cães/gatos.'
  },
  {
    id: 'o28', sim: 2, mat: 'Vacinação',
    q: 'Sobre o manejo vacinal em abrigos segundo a WSAVA 2024, qual conduta está CORRETA?',
    opts: [
      'Aguardar 14 dias de quarentena antes de aplicar qualquer vacina nos animais recém-chegados.',
      'Vacinar imediatamente na admissão com VVM; filhotes podem iniciar a partir de 1 mês (4 semanas) com doses a cada 2–3 semanas até 5 meses, e vacinas respiratórias são essenciais (nunca injetar Bordetella intranasal por via SC).',
      'Aplicar metade da dose em filhotes de abrigo para que o estoque renda para mais animais.',
      'Usar exclusivamente vacinas inativadas na entrada do abrigo, pois protegem em 24 horas após dose única.'
    ],
    ok: 1,
    exp: 'A alternativa B traz o protocolo completo de abrigo da WSAVA 2024 (admissão imediata, VVM a partir de 4 sem a cada 2–3 sem até 5 meses, respiratórias essenciais e alerta contra injeção SC de Bordetella intranasal). Erro das outras: A) esperar 14 dias gera surto; C) nunca usar meia dose; D) inativadas demoram mais e precisam de reforço para iniciar proteção.'
  },
  {
    id: 'o29', sim: 2, mat: 'Vacinação',
    q: 'Sobre eventos adversos pós-vacinação (EAPVs), conservação e prevenção/diagnóstico do Sarcoma de Sítio de Injeção Felino (SSIF), assinale a alternativa CORRETA:',
    opts: [
      'Vacinas devem ser mantidas entre 2–8 °C (nunca congelar); em gatos, evitar a região interescapular, preferir membros distais/cauda e aplicar a Regra 3-2-1 (massa >3 meses, >2 cm ou crescendo após 1 mês → biópsia incisional).',
      'Vacinas podem ser congeladas a -20 °C após abertas para manter a potência da VVM por mais semanas.',
      'A região interescapular é o melhor local de aplicação em gatos porque facilita a remoção cirúrgica caso surja um SSIF.',
      'Só se deve biopsiar um nódulo pós-vacinal em gatos se todos os três critérios (3 meses, >2 cm e crescimento após 1 mês) aparecerem juntos após 1 ano.'
    ],
    ok: 0,
    exp: 'A alternativa A acerta todas as regras de boas práticas: cadeia fria 2–8 °C sem congelar, escolha anatômica fora da escápula (membros distais/cauda) e Regra 3-2-1 com biópsia incisional. Erro das outras: B) congelar destrói a vacina; C) interescapular é o PIOR local para cirurgia de sarcoma; D) basta UM dos critérios da regra 3-2-1 para indicar biópsia.'
  },
  {
    id: 'o30', sim: 0, mat: 'Vacinação',
    q: 'Um tutor relata que aplicou vacina V10 em seu filhote há 5 dias e hoje o filhote começou a vomitar com suspeita de parvovirose. Ele acusa a vacina de ter "falhado" ou "causado a doença". Qual é a explicação imunológica mais provável?',
    opts: [
      'Ou o filhote já estava incubando o vírus de campo antes da aplicação (a vacina não trata infecção prévia), ou foi infectado na janela de suscetibilidade quando os MDA impediam a resposta vacinal mas não protegiam mais contra o vírus da rua.',
      'Vacinas VVM sempre causam parvovirose clínica grave após 5 dias em 50% dos cães.',
      'O cão desenvolveu Sarcoma de Sítio de Injeção no estômago em 5 dias.',
      'A temperatura de 2–8 °C da geladeira transformou o CPV-2 em Giardia spp.'
    ],
    ok: 0,
    exp: 'A alternativa A traz as duas explicações clássicas da WSAVA para doença logo após vacinar: período de incubação prévio ou infecção na janela de suscetibilidade (MDA bloqueando a vacina). Erro das outras: B, C e D são absurdos biológicos.'
  }
];

const DISSERTATIVAS = [
  // SIMULADO 1 (d1, d3, d5)
  {
    id: 'd1', sim: 1, mat: 'Componentes',
    titulo: 'Questão Dissertativa 1 — Órgãos Linfoides, Células Sentinelas e Cascata Inflamatória',
    enunciado: 'Um cão sofre uma perfuração contaminada por bactérias Gram-negativas na pata e rapidamente desenvolve calor, rubor, edema, dor, febre e aumento do linfonodo regional.',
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
        pergunta: 'Explique por que o linfonodo regional aumenta de tamanho e identifique o que é encontrado no seu córtex, paracórtex e medula — comparando com o papel da medula óssea vermelha e do íleo de cães jovens (<1 ano).',
        espelho: 'O linfonodo drena a linfa (rica em linfócitos, antígenos e células dendríticas vindas da pata) e inicia a proliferação de linfócitos. Nele: o córtex abriga folículos de linfócitos B; o paracórtex abriga linfócitos T e células dendríticas; a medula abriga plasmócitos e macrófagos. Já a medula óssea vermelha (com células-tronco CD34+/Sca-1+ e plasmócitos de longa vida) produz todas as células imunes, enquanto em cães jovens (<1 ano) as Placas de Peyer do íleo funcionam como órgão linfoide primário para linfócitos B (e as do jejuno como secundário por toda a vida).',
        criterios: [
          'Identificou corretamente córtex (B), paracórtex (T) e medula (plasmócitos/macrófagos) no linfonodo',
          'Relacionou medula óssea vermelha (CD34+/Sca-1+, plasmócitos) e Placas de Peyer do íleo (<1 ano em caninos)'
        ]
      }
    ]
  },
  {
    id: 'd3', sim: 1, mat: 'Adaptativa',
    titulo: 'Questão Dissertativa 3 — Apresentação por MHC, Células NK, Linfócitos T e Ativação B',
    enunciado: 'A imunidade adaptativa coordena respostas específicas contra ameaças intracelulares e extracelulares, trabalhando em parceria com células NK da imunidade inata.',
    itens: [
      {
        letra: 'A',
        pergunta: 'Diferencie a forma como o Linfócito T e o Linfócito B reconhecem antígenos e compare MHC Classe I, MHC Classe II e MHC Classe III.',
        espelho: 'O Linfócito B reconhece antígenos diretamente na forma nativa usando seu BCR (imunoglobulina de membrana); o Linfócito T só reconhece peptídeos processados apresentados no MHC por uma APC (TCR associado ao complexo CD3+, marcador de todos os T). MHC Classe I (todas as células nucleadas) apresenta antígenos intracelulares para T CD8+; MHC Classe II (APCs: dendríticas, macrófagos, B) apresenta antígenos extracelulares para T CD4+; MHC Classe III codifica moléculas solúveis (C4, C2, Fator B do complemento e TNF-α).',
        criterios: [
          'Diferenciou reconhecimento direto pelo B (BCR) vs dependente de APC+MHC pelo T (TCR/CD3+)',
          'Diferenciou corretamente MHC-I (nucleadas/CD8+), MHC-II (APCs/CD4+) e MHC-III (C4, C2, Fator B, TNF-α)'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Explique como atuam as Células NK (Natural Killer) quando um vírus faz a célula infectada esconder o MHC-I, e compare essa ação com a do Linfócito T CD8+ citotóxico.',
        espelho: 'As células NK (5–10% dos linfócitos) usam o MHC-I normal como sinal inibitório ("crachá de célula saudável"). Se um vírus reduz/esconde o MHC-I da célula, o freio inibitório se solta e a NK destrói a célula infectada por perforinas e granzimas. Já o Linfócito T CD8+ citotóxico faz o oposto complementar: precisa que o MHC-I ESTEJA presente exibindo o peptídeo viral para reconhecer e lisar a célula infectada ou tumoral.',
        criterios: [
          'Explicou que a NK (5–10%) reconhece MHC-I normal como freio e mata células que perderam MHC-I',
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
    itens: [
      {
        letra: 'A',
        pergunta: 'Liste as vacinas essenciais para o cão e para a gata segundo a WSAVA 2024 (incluindo o critério para Raiva, Leptospirose e FeLV, além do motivo de usarmos CAV-2 em vez de CAV-1).',
        espelho: 'Cão: CDV (cinomose), CAV (adenovírus, utilizando CAV-2 na vacina), CPV (parvovirose) + Raiva e Leptospirose (onde são endêmicas, com sorogrupos locais adequados). Usamos CAV-2 porque dá proteção cruzada segura contra a hepatite infecciosa canina (CAV-1), evitando o "olho azul" (uveíte/edema de córnea por imunocomplexos) e a nefrite que a vacina antiga de CAV-1 causava. Gata: FPV (panleucopenia), FCV (calicivírus), FHV-1 (rinotraqueíte) + Raiva (onde endêmica) + FeLV (essencial para todos os gatos <1 ano e para adultos com acesso à rua/risco em regiões endêmicas).',
        criterios: [
          'Listou essenciais do cão (CDV, CAV-2, CPV + raiva/leptospirose endêmicas) e explicou CAV-2 vs CAV-1 (olho azul/rim)',
          'Listou essenciais do gato (FPV, FCV, FHV-1 + raiva + FeLV para <1 ano ou acesso à rua)'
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
        espelho: 'Iniciar entre 6 e 8 semanas de idade, aplicando doses essenciais a cada 2 a 4 semanas até pelo menos 16 semanas (ou 18–20 semanas em ambientes de alto risco). Para garantir proteção mesmo nos filhotes que ainda tinham MDA às 16 semanas, recomenda-se uma revacinação às 26 semanas (6 meses) — em vez de esperar 1 ano — OU realizar sorologia pós-vacinal a partir das 20 semanas (pelo menos 4 semanas após a última dose) para confirmar proteção.',
        criterios: [
          'Descreveu série inicial: 6–8 sem, intervalo 2–4 sem, última dose >=16 sem (18–20 sem se alto risco)',
          'Incluiu revacinação às 26 semanas ou sorologia >=20 semanas (>=4 sem após última dose)'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Explique como devem ser os reforços futuros em adultos (diferenciando VVM essenciais de leptospirose) e cite 3 vacinas consideradas NÃO recomendadas pela WSAVA 2024.',
        espelho: 'Após a imunização primária e o reforço de 26 semanas/1 ano, as vacinas virais essenciais VVM (CDV, CAV, CPV e FPV) têm longa duração da imunidade (DOI) e devem ser reforçadas a cada 3 anos (trienal). Já vacinas bacterianas como Leptospirose (e não essenciais como Bordetella ou FHV/FCV em alto risco) têm proteção mais curta, exigindo reforço anual. Vacinas não recomendadas (evidência insuficiente): Coronavírus entérico canino (CCoV), Giardia spp., Microsporum canis e PIF.',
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
    itens: [
      {
        letra: 'A',
        pergunta: 'Descreva as etapas da fagocitose e explique como as opsoninas (anticorpos e C3b) aumentam a eficiência desse processo (citando CD32 e CD35).',
        espelho: 'Na fagocitose, o fagócito (neutrófilo ou macrófago) encontra o patógeno (quimiotaxia), adere a ele, o engloba formando um fagossomo, funde-o com lisossomos (fagolisossomo) e o destrói com enzimas hidrolíticas e explosão oxidativa (radicais livres). Opsoninas funcionam como "etiquetas de aderência" que recobrem o patógeno: anticorpos IgG ligam-se ao receptor Fc (CD32) e o fragmento C3b do complemento liga-se ao receptor CR1 (CD35) na superfície do fagócito, multiplicando a captura.',
        criterios: [
          'Descreveu as etapas da fagocitose (adesão, englobamento/fagossomo, fagolisossomo, digestão)',
          'Explicou opsonização por anticorpos (CD32/Fc) e por complemento C3b (CD35/CR1)'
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
        espelho: 'Via Alternativa: ativa-se diretamente na superfície de patógenos pela hidrólise espontânea de C3 (não depende de anticorpos). Via Clássica: ativa-se quando a proteína C1 reconhece complexos antígeno-anticorpo formados por IgG ou IgM. Via das Lectinas: ativa-se quando a lectina ligadora de manose (MBL) se liga a resíduos de manose/açúcares na superfície de microrganismos.',
        criterios: [
          'Explicou via Alternativa (hidrólise espontânea de C3 na superfície microbiana)',
          'Explicou via Clássica (IgG/IgM + C1) e via das Lectinas (manose/MBL)'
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
        espelho: 'IgE (ligada à resposta Th2) fixa-se em mastócitos, basófilos e eosinófilos, atuando contra helmintos e causando alergias imediatas. IgD atua como BCR na superfície de linfócitos B maduros virgens. Funções efetoras: 1) Neutralização (bloqueia entrada de vírus e ação de toxinas); 2) Opsonização (IgG reveste o alvo e liga-se ao FcγRI de fagócitos); 3) ADCC (células NK reconhecem alvo com IgG via receptor Fc e o matam); 4) Ativação do complemento (IgM/IgG iniciam a via clássica até o MAC).',
        criterios: [
          'Definiu IgE (Th2, mastócitos/eosinófilos/basófilos, alergia/helmintos) e IgD (BCR em B maduros)',
          'Explicou neutralização, opsonização (FcγRI), ADCC (NK) e ativação do complemento'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Explique como variam PCR, IgM e IgG desde os primeiros dias após uma infecção viral até a fase de recuperação/memória.',
        espelho: 'Nos primeiros dias (fase aguda precoce), a carga viral é alta e o PCR já detecta o material genético do vírus antes da soroconversão. Em seguida surge a IgM (pico agudo e depois queda). A IgG sobe mais devagar, atinge títulos elevados na fase crônica ou pós-aguda e persiste como memória por longo tempo (por isso uma IgG positiva isolada não diferencia infecção ativa de exposição antiga ou vacina sem correlação clínica).',
        criterios: [
          'Relacionou PCR positivo precoce à carga viral inicial e IgM à fase aguda',
          'Relacionou IgG à subida mais tardia, fase crônica e persistência como memória'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Descreva o comportamento das plaquetas e da IgG nos 3 estágios clínicos da Erliquiose Canina (agudo, subclínico e crônico).',
        espelho: '1) Estágio agudo: multiplicação bacteriana (PCR+), queda acentuada das plaquetas (trombocitopenia) e início da produção de IgG (ainda baixa/subindo). 2) Estágio subclínico: cão aparentemente saudável com plaquetas subindo/normalizando, porém com bactéria persistente e IgG bem alta. 3) Estágio crônico: comprometimento da medula óssea, nova queda grave de plaquetas (e pancitopenia/hemorragias) mantendo IgG elevada.',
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
    itens: [
      {
        letra: 'A',
        pergunta: 'Compare as principais tecnologias vacinais citadas na WSAVA 2024: VVM, inativada, subunidade, vetor Canarypox e ácidos nucleicos (DNA/RNA).',
        espelho: 'VVM (viva modificada): agente atenuado que replica levemente, dá resposta rápida e longa sem adjuvante, mas contraindicada em gestantes/imunossuprimidos. Inativada: agente morto, mais segura, mas exige adjuvante e mais doses. Subunidade: usa apenas antígenos purificados específicos. Vetor recombinante (Canarypox): vírus aviário entrega genes de CDV/FeLV sem replicar plenamente em mamíferos, dispensando adjuvante em gatos. DNA/RNA: entrega material genético, com disponibilidade ainda limitada em cães e gatos.',
        criterios: [
          'Diferenciou VVM (imunogênica, sem adjuvante, risco em gestantes) de inativada (segura, adjuvante, múltiplas doses) e subunidade',
          'Explicou vetor Canarypox (seguro, sem adjuvante em gatos) e DNA/RNA (disponibilidade limitada)'
        ]
      },
      {
        letra: 'B',
        pergunta: 'Descreva o protocolo WSAVA 2024 para abrigos (momento da admissão, esquema em filhotes e proteção respiratória) e o risco fatal envolvendo a vacina de Bordetella.',
        espelho: 'Em abrigos, animais devem receber vacinas essenciais VVM imediatamente na admissão. Filhotes podem começar já com 1 mês (4 semanas), repetindo a cada 2–3 semanas até os 5 meses (20 semanas). Vacinas contra doenças respiratórias (como Bordetella e parainfluenza) são consideradas essenciais em cães de abrigo. Cuidado crítico: a vacina intranasal de Bordetella NUNCA pode ser injetada por via subcutânea, pois causa necrose hepática aguda grave e potencialmente fatal.',
        criterios: [
          'Citou admissão imediata com VVM, início a partir de 1 mês (4 sem) a cada 2–3 sem até 5 meses e respiratórias essenciais',
          'Destacou que Bordetella intranasal NUNCA deve ser injetada por via SC (necrose hepática aguda/morte)'
        ]
      },
      {
        letra: 'C',
        pergunta: 'Quais cuidados são obrigatórios quanto à temperatura de conservação, congelamento e fracionamento de dose em cães de raças pequenas?',
        espelho: 'Vacinas devem ser conservadas em geladeira entre 2 °C e 8 °C, protegidas da luz, e NUNCA devem ser congeladas (o congelamento rompe adjuvantes e inativa vacinas vivas). Além disso, NUNCA se deve aplicar meia dose (ou 1/4 de dose) em cães de porte pequeno: o volume completo da bula é necessário para garantir massa antigênica mínima eficaz, e reduzir a dose não evita reações adversas (que também se ligam à raça e ao adjuvante).',
        criterios: [
          'Citou conservação entre 2–8 °C e proibição absoluta de congelar',
          'Explicou proibição de meia dose em cães pequenos (eficácia comprometida e não previne EAPVs)'
        ]
      },
      {
        letra: 'D',
        pergunta: 'Explique onde aplicar (e onde NÃO aplicar) vacinas em gatos para prevenir/manejar o Sarcoma de Sítio de Injeção Felino (SSIF) e descreva a Regra 3-2-1 com a conduta diagnóstica indicada.',
        espelho: 'Deve-se evitar a região interescapular (onde a cirurgia ampla com margem é muito difícil caso surja sarcoma) e aplicar em regiões distais dos membros (patas traseiras abaixo do joelho) ou cauda, registrando o local exato no prontuário. Pela Regra 3-2-1, deve-se investigar qualquer nódulo pós-vacinal que: persista por mais de 3 meses, tenha diâmetro maior que 2 cm, ou aumente de tamanho após 1 mês da aplicação. Ocorrendo qualquer um desses critérios, indica-se biópsia incisional.',
        criterios: [
          'Indicou evitar região interescapular e preferir membros distais/cauda (com registro do local)',
          'Descreveu a Regra 3-2-1 (>3 meses, >2 cm, crescimento >1 mês) e conduta de biópsia incisional'
        ]
      }
    ]
  }
];

window.IMUNO_DATA = { FLASHCARDS, RELAMPAGO, OBJETIVAS, DISSERTATIVAS };
})();
