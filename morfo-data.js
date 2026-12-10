(function () {
  'use strict';

  const FLASHCARDS = [
    // ==================== HISTOLOGIA (5: mf1–mf5) ====================
    {
      id: 'mf1',
      mat: 'Histologia',
      q: 'Quais são os 4 tecidos básicos estudados pela Histologia e como se subdivide o tecido epitelial?',
      a: 'Os 4 tecidos básicos são: epitelial, conjuntivo (inclui cartilagem, osso e tecido adiposo), muscular (estriado esquelético, liso e estriado cardíaco) e nervoso. O tecido epitelial subdivide-se em epitélio de revestimento (simples, pseudoestratificado ou estratificado) e epitélio glandular (glândulas exócrinas ou endócrinas).',
      src: { pdf: 'histo', page: 5 }
    },
    {
      id: 'mf2',
      mat: 'Histologia',
      q: 'Por que o epitélio pseudoestratificado cilíndrico ciliado da traqueia recebe esse nome, se todas as células tocam a lâmina basal?',
      a: 'Porque possui apenas UMA camada de células — todas apoiadas na lâmina/membrana basal —, mas nem todas alcançam a superfície livre. Como as células têm alturas diferentes, seus núcleos ficam em múltiplos níveis, gerando falsa aparência de estratificação; nele entremeiam-se células caliciformes produtoras de muco.',
      src: { pdf: 'histo', page: 10, ext: 'Junqueira & Carneiro — Histologia Básica' }
    },
    {
      id: 'mf3',
      mat: 'Histologia',
      q: 'Como diferenciar endotélio, mesotélio e urotélio quanto à classificação histológica e localização?',
      a: 'Endotélio (reveste vasos sanguíneos e linfáticos) e mesotélio (reveste cavidades pericárdica, pleural e peritoneal) são epitélios simples pavimentosos. Já o urotélio (epitélio de transição) é ESTRATIFICADO, exclusivo das vias urinárias excretoras (pelve renal, ureteres, bexiga e uretra proximal), com células superficiais em cúpula que se achatam quando o órgão distende.',
      src: { pdf: 'histo', page: 12, ext: 'Junqueira & Carneiro — Histologia Básica' }
    },
    {
      id: 'mf4',
      mat: 'Histologia',
      q: 'Qual é o objetivo da fixação no preparo de lâminas histológicas e quais fixadores químicos são citados na aula?',
      a: 'A fixação visa: 1) evitar a digestão tecidual pelas enzimas próprias das células (autólise) e putrefação; 2) endurecer os fragmentos para facilitar o corte; e 3) preservar a estrutura e composição dos tecidos. Utilizam-se agentes como formaldeído e glutaraldeído em fragmentos pequenos para rápida difusão.',
      src: { pdf: 'histo', page: 16 }
    },
    {
      id: 'mf5',
      mat: 'Histologia',
      q: 'Na coloração de rotina Hematoxilina e Eosina (HE), o que cada corante identifica e com qual cor?',
      a: 'A hematoxilina (na forma oxidada de complexo hemateína–mordente) atua como corante básico com afinidade por estruturas ácidas/basófilas (como DNA nuclear e RNA), corando-as em azul ou violeta. A eosina é um corante ácido com afinidade por estruturas básicas/acidófilas (como proteínas citoplasmáticas e colágeno), corando-as em cor-de-rosa.',
      src: { pdf: 'histo', page: 19, ext: 'Junqueira & Carneiro — Histologia Básica' }
    },

    // ==================== CARDIOVASCULAR (5: mf6–mf10) ====================
    {
      id: 'mf6',
      mat: 'Cardiovascular',
      q: 'Onde se localiza o coração na cavidade torácica e qual ligamento fixa o pericárdio por espécie?',
      a: 'Situa-se no mediastino médio da cavidade torácica (acessível pela incisura cardíaca). O pericárdio fibroso fixa-se por meio do ligamento esternopericárdico em equinos e ruminantes; em carnívoros fixa-se ao diafragma pelo ligamento frenopericárdico (suínos podem apresentar conexões esternais e diafragmáticas).',
      src: { pdf: 'lista_uc', page: 2 }
    },
    {
      id: 'mf7',
      mat: 'Cardiovascular',
      q: 'Quais estruturas identificam a face auricular (esquerda) e a face atrial (direita) do coração?',
      a: 'Na face auricular (esquerda) observam-se as pontas das aurículas, o cone arterial dando origem ao tronco pulmonar e o sulco interventricular paraconal, alojando o ramo interventricular paraconal da artéria coronária esquerda. Na face atrial (direita) chegam as veias cavas cranial e caudal, as veias pulmonares no átrio esquerdo e situa-se o sulco interventricular subsinuoso.',
      src: { pdf: 'prat_drc', page: 33, ext: 'NAV 6ª ed. (2017)' }
    },
    {
      id: 'mf8',
      mat: 'Cardiovascular',
      q: 'Como varia a dominância coronariana (origem do ramo interventricular subsinuoso) entre cães, ruminantes, equinos e suínos?',
      a: 'Ambas as coronárias nascem dos respectivos seios aórticos na raiz da aorta. No padrão predominante de cães e ruminantes há dominância esquerda: o ramo circunflexo da coronária esquerda emite o ramo interventricular subsinuoso. Em equinos e suínos predomina o oposto: o ramo interventricular subsinuoso origina-se tipicamente da artéria coronária direita.',
      src: { pdf: 'prat_drc', page: 30, ext: 'König & Liebich; NAV 6ª ed.' }
    },
    {
      id: 'mf9',
      mat: 'Cardiovascular',
      q: 'Quais ramos emergem do arco aórtico nos carnívoros em comparação com equinos e ruminantes?',
      a: 'Nos carnívoros (cão) emergem usualmente dois vasos diretos do arco aórtico: o tronco braquicefálico e a artéria subclávia esquerda, em geral sem tronco bicarótico (as carótidas comuns nascem separadas, com variantes ocasionais). Já em equinos e ruminantes emerge um único tronco braquicefálico, que emite as subclávias e continua como tronco bicarótico antes de bifurcar nas carótidas comuns.',
      src: { pdf: 'cardio', page: 4, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    },
    {
      id: 'mf10',
      mat: 'Cardiovascular',
      q: 'Qual é a diferença anatômica e funcional entre o pericárdio fibroso e as lâminas do pericárdio seroso?',
      a: 'O pericárdio fibroso é a camada externa resistente de tecido conjuntivo denso que limita a distensão excessiva e ancora o coração. Internamente a ele fica o pericárdio seroso, formado pela lâmina parietal (aderida ao fibroso) e pela lâmina visceral (epicárdio, aderida ao miocárdio), delimitando a cavidade pericárdica com líquido pericárdico lubrificante.',
      src: { pdf: 'lista_uc', page: 2 }
    },

    // ==================== RESPIRATÓRIO (6: mf11–mf16) ====================
    {
      id: 'mf11',
      mat: 'Respiratório',
      q: 'Como se denomina o ápice nasal modificado em carnívoros, bovinos, suínos e equinos?',
      a: 'Carnívoros e pequenos ruminantes apresentam plano nasal (planum nasale, com filtro evidente nos carnívoros); bovinos apresentam plano nasolabial (planum nasolabiale, amplo e úmido); suínos têm plano rostral (planum rostrale, sustentado pelo os rostrale); e equinos possuem pele pilosa fina não modificada (referida didaticamente nas aulas como plano cutâneo).',
      src: { pdf: 'resp', page: 8, ext: 'NAV 6ª ed.' }
    },
    {
      id: 'mf12',
      mat: 'Respiratório',
      q: 'Quais são as conchas e meatos da cavidade nasal, e onde se localiza o óstio do ducto nasolacrimal?',
      a: 'As conchas nasais (projeções espiraladas dos ossos conchal ventral, etmoide e maxila/nasal) dividem-se em dorsal, média, ventral e etmoidais (olfatórias, muito desenvolvidas no cão), delimitando os meatos dorsal, médio, ventral e comum. O óstio do ducto nasolacrimal abre-se rostralmente no assoalho do vestíbulo nasal.',
      src: { pdf: 'resp', page: 10, ext: 'König & Liebich' }
    },
    {
      id: 'mf13',
      mat: 'Respiratório',
      q: 'O que é o brônquio traqueal, em quais espécies ele ocorre e qual é sua importância clínica na intubação?',
      a: 'É um brônquio acessório que emerge diretamente da parede lateral direita da traqueia, cranial à carina/bifurcação, para ventilar o lobo pulmonar cranial direito. Está PRESENTE em ruminantes e suínos, e AUSENTE em carnívoros e equinos. Na intubação orotraqueal profunda dessas espécies, a ponta ou o balonete do tubo pode ocluir o óstio desse brônquio e causar atelectasia do lobo cranial direito.',
      src: { pdf: 'resp', page: 33, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    },
    {
      id: 'mf14',
      mat: 'Respiratório',
      q: 'Compare a lobação pulmonar do equino com a de carnívoros, bovinos e suínos.',
      a: 'Em carnívoros, suínos e bovinos, o pulmão esquerdo tem 2 lobos (cranial — dividido em parte cranial e caudal — e caudal) e o direito tem 4 lobos (cranial, médio, caudal e acessório; nos bovinos o lobo cranial direito também se subdivide em parte cranial e caudal). Já no equino o pulmão é liso e sem fissuras profundas, com 2 lobos à esquerda e apenas 3 à direita (AUSÊNCIA do lobo médio direito).',
      src: { pdf: 'resp', page: 36 }
    },
    {
      id: 'mf15',
      mat: 'Respiratório',
      q: 'Onde se localiza a siringe nas aves e quais diferenças traqueais e laríngeas a distinguem dos mamíferos?',
      a: 'Nas aves, a epiglote está ausente na laringe e os anéis cartilaginosos da traqueia são COMPLETOS (fechados, não em C). Na maioria das aves (como psitacídeos e galináceos), o órgão vocalizador é a siringe, localizada na bifurcação caudal da traqueia (junção traqueobronquial), onde membranas vibram para produzir o canto.',
      src: { pdf: 'resp', page: 44 }
    },
    {
      id: 'mf16',
      mat: 'Respiratório',
      q: 'Quantos são os sacos aéreos das aves, onde realizam troca gasosa e como promovem fluxo aéreo?',
      a: 'Tipicamente somam-se 9 sacos aéreos na maioria das aves domésticas (4 pares e 1 ímpar, o saco aéreo clavicular). Por terem paredes finas e pouca vascularização, NÃO realizam troca gasosa; atuam como foles mecânicos (compensando a ausência de diafragma) que mantêm fluxo aéreo unidirecional contínuo pelos parabrônquios paleopulmonares tanto na inspiração quanto na expiração.',
      src: { pdf: 'resp', page: 46, ext: 'König & Liebich' }
    },

    // ==================== DIGESTÓRIO (6: mf17–mf22) ====================
    {
      id: 'mf17',
      mat: 'Digestório',
      q: 'Qual é o trajeto topográfico cervical do esôfago nos mamíferos domésticos vs. nas aves?',
      a: 'Nos mamíferos domésticos, o esôfago inicia dorsalmente à cartilagem cricoide da laringe e desloca-se levemente para a ESQUERDA da traqueia ao longo do pescoço (referência essencial para sondagem nasogástrica e exame clínico). Nas aves ocorre o oposto: o esôfago e o inglúvio (papo) descem pelo lado DIREITO do pescoço.',
      src: { pdf: 'dig2', page: 9 }
    },
    {
      id: 'mf18',
      mat: 'Digestório',
      q: 'Como se distribuem as mucosas aglandular e glandular no estômago de carnívoros, equinos e suínos?',
      a: 'Carnívoros (cão e gato) têm mucosa gástrica inteiramente glandular. Suínos são monogástricos compostos com pequena área aglandular ao redor da cárdia (além de divertículo gástrico e tórus pilórico). Equinos possuem extensa região aglandular (saco cego) nitidamente separada da região glandular pela margo plicatus.',
      src: { pdf: 'dig2', page: 23, ext: 'König & Liebich' }
    },
    {
      id: 'mf19',
      mat: 'Digestório',
      q: 'Quais são as 4 câmaras gástricas dos ruminantes, suas proporções relativas e suas características internas?',
      a: '1) Rúmen (~80%, antímero esquerdo): fermentação de celulose e absorção de AGVs por papilas ruminais, dividido por pilares. 2) Retículo (~5%, mais cranial, junto ao diafragma): mucosa aglandular em "favo de mel", comunicando-se ao rúmen pelo óstio ruminorreticular. 3) Omaso (~8%, lado direito): lâminas paralelas ("folhoso") que absorvem água/eletrólitos. 4) Abomaso (~7%, assoalho ventral estendendo-se à direita): única câmara glandular.',
      src: { pdf: 'dig2', page: 24 }
    },
    {
      id: 'mf20',
      mat: 'Digestório',
      q: 'Compare o arranjo do cólon ascendente entre o equino e os ruminantes/suínos.',
      a: 'No equino (fermentador pós-gástrico), o cólon ascendente forma o volumoso cólon maior em ferradura (com tênias e haustros distribuídos conforme o segmento), seguindo: cólon ventral direito → flexura esternal → cólon ventral esquerdo → flexura pélvica → cólon dorsal esquerdo → flexura diafragmática → cólon dorsal direito. Em ruminantes e suínos forma um cólon espiral compacto com giros centrípetos, flexura central e giros centrífugos (com tênias/saculações nos giros centrípetos do suíno).',
      src: { pdf: 'dig3', page: 18, ext: 'Dyce' }
    },
    {
      id: 'mf21',
      mat: 'Digestório',
      q: 'Quais são os grandes diferenciais comparados do fígado entre cão, suíno, bovino e equino?',
      a: 'Cão: profundamente dividido (6 lobos/subdivisões), possui processo caudado e processo papilar bem desenvolvidos, e vesícula biliar. Suíno: profundamente dividido por septos conjuntivos espessos (lobos esquerdo e direito divididos em medial e lateral), sem processo papilar, com vesícula. Bovino: compacto (sem subdivisão em medial/lateral), com vesícula biliar. Equino: lobo esquerdo dividido em lateral e medial e direito indiviso, SEM processo papilar e SEM vesícula biliar.',
      src: { pdf: 'dig3', page: 30, ext: 'König & Liebich; NAV 6ª ed.' }
    },
    {
      id: 'mf22',
      mat: 'Digestório',
      q: 'Diferencie proventrículo, ventrículo (moela) e os três compartimentos da cloaca nas aves.',
      a: 'O proventrículo é o estômago glandular cranial (ácido e pepsina); o ventrículo (moela) é o estômago muscular caudal revestido internamente pela cutícula protetora de coilina (complexo secretado de proteínas e carboidratos). A cloaca divide-se craniocaudalmente em: coprodeu (recebe fezes do reto), urodeu (desembocam ureteres e ductos genitais) e proctodeu (câmara final com abertura externa).',
      src: { pdf: 'dig2', page: 41 }
    },

    // ==================== URINÁRIO (6: mf23–mf28) ====================
    {
      id: 'mf23',
      mat: 'Urinário',
      q: 'Qual é a regra de sintopia cranial/caudal dos rins e qual espécie doméstica é a exceção clássica?',
      a: 'Em cães, gatos, equinos e ruminantes, o rim direito é mais CRANIAL que o esquerdo, alojado na impressão renal do lobo caudado do fígado (que lhe dá estabilidade). A exceção clássica é o SUÍNO, cujos rins são mais achatados e situam-se em posição quase simétrica bilateralmente. (Nos bovinos, o rúmen desloca o rim esquerdo para a direita da linha média).',
      src: { pdf: 'uri_macro', page: 5 }
    },
    {
      id: 'mf24',
      mat: 'Urinário',
      q: 'Por que os rins são classificados como órgãos retroperitoneais e o que compõe o hilo renal?',
      a: 'São retroperitoneais porque ficam fora do saco peritoneal verdadeiro, separados da cavidade abdominal pelo peritônio parietal que reveste apenas sua face ventral (além da cápsula adiposa perirrenal). O hilo renal é a depressão na margem medial por onde entram e saem a artéria renal, a veia renal, linfáticos, nervos e o ureter/pelve renal.',
      src: { pdf: 'uri_macro', page: 9 }
    },
    {
      id: 'mf25',
      mat: 'Urinário',
      q: 'Compare a arquitetura renal externa, interna e das vias coletoras entre cão, equino, suíno e bovino.',
      a: 'Cão: superfície lisa, unipiramidal (papilas fusionadas em crista renal única), pelve com recessos pélvicos, sem cálices. Equino: superfície lisa (rim direito em coração), unipiramidal, pelve com dois longos recessos terminais polares, sem cálices. Suíno: superfície LISA, multipiramidal (multipapilar) com cálices e COM pelve renal. Bovino: superfície LOBADA, multipiramidal com cálices menores/maiores e SEM pelve renal.',
      src: { pdf: 'uri_macro', page: 15 }
    },
    {
      id: 'mf26',
      mat: 'Urinário',
      q: 'Qual mecanismo anatômico impede o refluxo de urina da bexiga para os ureteres e o que forma o trígono vesical?',
      a: 'Os ureteres penetram na parede dorsolateral da bexiga em sentido OBLÍQUO e correm intramuralmente entre a camada muscular (detrusor) e a mucosa antes de se abrirem nos óstios ureterais; quando a bexiga enche, a pressão intravesical comprime esse trajeto como uma válvula. O trígono vesical é a área triangular na parede dorsal do colo delimitada pelos dois óstios ureterais e pelo óstio interno da uretra.',
      src: { pdf: 'uri_macro', page: 25 }
    },
    {
      id: 'mf27',
      mat: 'Urinário',
      q: 'Quais são as camadas da barreira de filtração glomerular e os dois folhetos da cápsula de Bowman?',
      a: 'A cápsula de Bowman tem folheto parietal (epitélio simples pavimentoso) e folheto visceral formado por podócitos com prolongamentos primários e pedicelos aderidos à membrana basal. A barreira de filtração seletiva compõe-se de: 1) endotélio capilar fenestrado; 2) membrana basal glomerular; e 3) fendas de filtração com seu diafragma entre os pedicelos dos podócitos.',
      src: { pdf: 'uri_micro', page: 4, ext: 'Junqueira & Carneiro' }
    },
    {
      id: 'mf28',
      mat: 'Urinário',
      q: 'Quais estruturas formam o aparelho justaglomerular e qual é a função de cada componente?',
      a: 'É composto pela mácula densa do túbulo contorcido distal (quimiorreceptor de NaCl), pelas células justaglomerulares da túnica média da arteríola aferente (miócitos modificados que secretam renina, ativando o sistema renina-angiotensina-aldosterona para regular a pressão arterial) e pelas células mesangiais extraglomerulares (lacis) na transmissão local de sinais.',
      src: { pdf: 'uri_micro', page: 5, ext: 'Junqueira & Carneiro' }
    },

    // ==================== GENITAL FEMININO (5: mf29–mf33) ====================
    {
      id: 'mf29',
      mat: 'Genital Feminino',
      q: 'Qual é a inversão arquitetural única do ovário da égua em comparação à vaca e qual a consequência na ovulação?',
      a: 'Na vaca (padrão da maioria dos mamíferos), a cortical (folículos e corpos lúteos) é externa e a medular é interna, permitindo ovulação na superfície livre folicular. Na égua (ovário reniforme), há inversão arquitetural: a medular vascularizada fica na periferia e a cortical fica internamente (exceto na fossa de ovulação), restringindo a ovulação exclusivamente à fossa ovariana (fossa de ovulação).',
      src: { pdf: 'gen_fem', page: 3, ext: 'NAV 6ª ed.' }
    },
    {
      id: 'mf30',
      mat: 'Genital Feminino',
      q: 'Cite a sequência dos estágios foliculares ovarianos e o que ocorre após a ovulação.',
      a: 'Os folículos evoluem (convenção histológica clássica) de: primordial (camada simples de células planas) → primário (células cuboides, com início da zona pelúcida) → secundário/pré-antral (granulosa estratificada e formação da teca) → terciário/antral (antro amplo, cúmulo oóforo, coroa radiada e tecas interna/externa). Após a ovulação forma-se o corpo hemorrágico → corpo lúteo (progesterona) → corpo albicans (regressão).',
      src: { pdf: 'gen_fem', page: 4, ext: 'Junqueira & Carneiro' }
    },
    {
      id: 'mf31',
      mat: 'Genital Feminino',
      q: 'Quais são os 3 segmentos da tuba uterina e onde ocorre habitualmente a fecundação?',
      a: 'Craniocaudalmente (do ovário para o útero): 1) infundíbulo (com fímbrias que captam o oócito na ovulação); 2) ampola (porção dilatada onde normalmente ocorre a fertilização); e 3) istmo (segmento mais estreito e muscular que se une ao corno uterino).',
      src: { pdf: 'gen_fem', page: 13 }
    },
    {
      id: 'mf32',
      mat: 'Genital Feminino',
      q: 'Compare a morfologia uterina entre porca, égua e vaca (incluindo as carúnculas endometriais).',
      a: 'Porca: cérvix longa, corpo curto e cornos muito longos e sinuosos semelhantes a alças intestinais. Égua: útero bicornuado com corpo uterino amplo e cornos relativamente curtos divergindo em T/Y. Vaca: cornos espiralados em "chifre de carneiro"; seu endométrio possui 80–120 projeções aglandulares permanentes (carúnculas uterinas) que se unem aos cotilédones fetais formando placentomas.',
      src: { pdf: 'gen_fem', page: 15, ext: 'König & Liebich' }
    },
    {
      id: 'mf33',
      mat: 'Genital Feminino',
      q: 'Qual é o limite anatômico entre vagina e vestíbulo da vagina, e o que compõe o ligamento largo do útero?',
      a: 'A vagina é a porção cranial do órgão copulatório (do óstio uterino externo até o óstio externo da uretra). O vestíbulo é a porção caudal (do óstio externo da uretra até a vulva), recebendo urina e secreção de glândulas vestibulares. O ligamento largo suspende o trato e divide-se em mesovário (ovário), mesossalpinge (tuba) e mesométrio (útero).',
      src: { pdf: 'gen_fem', page: 18 }
    },

    // ==================== GENITAL MASCULINO (6: mf34–mf39) ====================
    {
      id: 'mf34',
      mat: 'Genital Masculino',
      q: 'Qual estrutura guia a descida testicular e como difere o momento da descida entre bovino, suíno, equino e cão/gato?',
      a: 'A migração da cavidade abdominal pelo canal inguinal até o escroto é guiada pelo crescimento, intumescimento e remodelamento/encurtamento do gubernáculo testicular. Suíno (~90 dias de gestação), bovino (3,5–4 meses de gestação), gato (normalmente completo antes do nascimento segundo a WSAVA, embora o roteiro cite 2–5 dias) e equino (9–11 meses de gestação) nascem com descida pré-natal; no cão a chegada escrotal ocorre no período pós-natal precoce.',
      src: { pdf: 'gen_masc', page: 5, ext: 'WSAVA; König & Liebich' }
    },
    {
      id: 'mf35',
      mat: 'Genital Masculino',
      q: 'Quais mecanismos termorreguladores mantêm os testículos abaixo da temperatura corporal?',
      a: '1) Plexo pampiniforme: rede venosa (vv. testiculares) envolvendo a artéria testicular no cordão espermático, resfriando o sangue arterial por troca térmica em contracorrente (cerca de 4–6 °C abaixo da corpórea, variando conforme a espécie); 2) Músculo cremaster (estriado no cordão) e túnica dartos (músculo liso subcutâneo escrotal), que contraem no frio aproximando os testículos do abdome e relaxam no calor.',
      src: { pdf: 'gen_masc', page: 10 }
    },
    {
      id: 'mf36',
      mat: 'Genital Masculino',
      q: 'Diferencie as funções das células de Sertoli e das células de Leydig e o papel da barreira hematotesticular.',
      a: 'Nos túbulos seminíferos, as células de Sertoli nutrem/sustentam as células germinativas e formam a barreira hematotesticular via junções de oclusão, dividindo o epitélio em compartimento basal e adluminal e protegendo espermatócitos em meiose, espermátides e espermatozoides do sistema imune. No compartimento intersticial, as células de Leydig produzem testosterona.',
      src: { pdf: 'gen_masc', page: 12, ext: 'Junqueira & Carneiro' }
    },
    {
      id: 'mf37',
      mat: 'Genital Masculino',
      q: 'Qual é o trajeto anatômico completo dos espermatozoides desde os túbulos seminíferos até a uretra?',
      a: 'Túbulos seminíferos contorcidos → túbulos seminíferos retos → rede do testículo (no mediastino testicular) → ductos eferentes → cabeça, corpo e cauda do epidídimo (maturação, motilidade e armazenamento) → ducto deferente (sobe pelo cordão espermático e atravessa o canal inguinal) → uretra pélvica (prostática e pós-prostática) e peniana.',
      src: { pdf: 'gen_masc', page: 14 }
    },
    {
      id: 'mf38',
      mat: 'Genital Masculino',
      q: 'Compare pênis musculocavernoso e pênis fibroelástico (espécies, flexura sigmoide e extremidade livre).',
      a: 'Pênis musculocavernoso (garanhão, cão e gato): rico em corpo cavernoso erétil; ereção por ingurgitamento sanguíneo (aumento de volume e rigidez), sem flexura sigmoide; cão e gato possuem osso peniano (cão com bulbo da glande; gato com espículas queratinizadas voltadas caudalmente). Pênis fibroelástico (touro, carneiro, bode, varrão): denso tecido fibroso, possui flexura sigmoide (ereção por retificação/alongamento); varrão tem ponta em saca-rolhas e pequenos ruminantes têm processo uretral.',
      src: { pdf: 'gen_masc', page: 35, ext: 'König & Liebich' }
    },
    {
      id: 'mf39',
      mat: 'Genital Masculino',
      q: 'Qual é o perfil de glândulas sexuais acessórias presentes em garanhão/touro, cão, gato e varrão?',
      a: 'Garanhão e touro: possuem todas as quatro (ampola do ducto deferente, glândulas vesiculares, próstata e bulbouretrais). Cão: possui próstata (volumosa) e ampola pequena, sendo AUSENTES vesiculares e bulbouretrais. Gato: possui próstata e bulbouretrais grandes, sendo AUSENTES glândulas vesiculares (e sem ampola desenvolvida na literatura comparada). Suíno (varrão): possui vesiculares maciças, próstata e bulbouretrais longas, sendo AUSENTE a ampola do ducto deferente.',
      src: { pdf: 'gen_masc', page: 43, ext: 'NAV 6ª ed.; König & Liebich' }
    },

    // ==================== OLHOS E ORELHA (5: mf40–mf44) ====================
    {
      id: 'mf40',
      mat: 'Olhos e Orelha',
      q: 'Quais são as três túnicas concêntricas do bulbo do olho e o que compõe cada uma delas?',
      a: '1) Túnica fibrosa (externa): esclera (opaca, colágeno denso, inserção muscular) e córnea (transparente, avascular, ricamente inervada). 2) Túnica vascular/úvea (média): coroide (pigmentada, vascularizada, abriga o tapete lúcido), corpo ciliar (acomodação da lente e produção de humor aquoso) e íris (delimita a pupila). 3) Túnica interna (nervosa): retina (parte cega, ora serrata e parte visual com cones e bastonetes).',
      src: { pdf: 'olhos', page: 2 }
    },
    {
      id: 'mf41',
      mat: 'Olhos e Orelha',
      q: 'Em quais mamíferos domésticos está presente ou ausente o tapetum lucidum coroideo e qual a função das glândulas meibomianas?',
      a: 'O tapete lúcido coroideo (camada refletora na coroide que potencializa a visão em baixa luminosidade) está presente em carnívoros, ruminantes e equinos, mas é AUSENTE em suínos (e na grande maioria das aves, embora algumas aves possuam tapete retiniano). Já as glândulas meibomianas (tarsais, nas pálpebras) produzem secreção lipídica essencial para formar a camada oleosa do filme lacrimal, evitando a evaporação da lágrima.',
      src: { pdf: 'olhos', page: 9, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    },
    {
      id: 'mf42',
      mat: 'Olhos e Orelha',
      q: 'Quais são as três câmaras do bulbo do olho, seu conteúdo e onde é produzido o humor aquoso?',
      a: 'As câmaras anterior (entre córnea e íris) e posterior (entre íris e lente) são preenchidas por humor aquoso, produzido por secreção ativa do epitélio ciliar não pigmentado dos processos ciliares (corpo ciliar). A câmara postrema (vítrea, atrás da lente até a retina) é ocupada pelo humor vítreo gelatinoso.',
      src: { pdf: 'olhos', page: 7, ext: 'Dyce' }
    },
    {
      id: 'mf43',
      mat: 'Olhos e Orelha',
      q: 'Como se organizam os ossículos da orelha média em mamíferos vs. aves e qual a função da tuba auditiva e bolsas guturais?',
      a: 'Nos mamíferos, a cavidade timpânica (porção petrosa do temporal / bula timpânica) abriga martelo, bigorna e estribo unidos por articulações sinoviais, transmitindo e amplificando a pressão sonora da membrana timpânica à janela vestibular (aves têm apenas um ossículo, a columela). A tuba auditiva liga a cavidade timpânica à nasofaringe para equalizar pressões, e nos equídeos forma divertículos pares ventrais chamados bolsas guturais.',
      src: { pdf: 'orelha', page: 8, ext: 'König & Liebich' }
    },
    {
      id: 'mf44',
      mat: 'Olhos e Orelha',
      q: 'Diferencie perilinfa vs. endolinfa e a função da cóclea, dos canais semicirculares e do utrículo/sáculo na orelha interna.',
      a: 'O labirinto ósseo contém perilinfa envolvendo o labirinto membranáceo, que é preenchido por endolinfa. A cóclea (órgão espiral no ducto coclear) é responsável pela audição e comunica-se pelo ducto de união com o sáculo. No labirinto vestibular, os 3 ductos semicirculares (cristas ampulares) detectam aceleração angular/rotacional, enquanto utrículo e sáculo (máculas com otocônias) detectam aceleração linear e gravidade.',
      src: { pdf: 'orelha', page: 12, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    }
  ];

  // =========================================================================
  // RELÂMPAGO (25 itens): casos rápidos práticos/clínicos/espécies
  // Anti-viés: ok = [6, 6, 7, 6], opts[ok] mais longa <= 8/25, avgLen ratio ~1.00
  // =========================================================================
  const RELAMPAGO = [
    {
      mat: 'Histologia',
      q: 'Lâmina da parede da bexiga mostra múltiplas camadas celulares com células superficiais grandes em cúpula, às vezes binucleadas. Qual é a classificação correta desse epitélio?',
      opts: [
        'Epitélio pseudoestratificado cúbico ciliado com células caliciformes',
        'Epitélio estratificado pavimentoso queratinizado de proteção',
        'Epitélio simples pavimentoso seroso (mesotélio) visceral',
        'Epitélio estratificado de transição (urotélio) das vias urinárias'
      ],
      ok: 3,
      dicaErro: 'Apesar de sua espessura aparente variar quando a bexiga enche ou esvazia, observe as células globosas superficiais típicas do trato urinário.',
      exp: 'O urotélio (epitélio de transição) é um epitélio estratificado exclusivo das vias urinárias excretoras, dotado de células superficiais em cúpula impermeáveis à urina.',
      src: { pdf: 'histo', page: 11, ext: 'Junqueira & Carneiro' }
    },
    {
      mat: 'Histologia',
      q: 'Durante a coleta de um fragmento hepático para histologia de rotina em HE, por que o fragmento pequeno deve ser imerso imediatamente em formaldeído?',
      opts: [
        'Para extrair lipídeos celulares antes da etapa de desidratação alcoólica',
        'Para descalcificar a matriz extracelular antes da inclusão em parafina',
        'Para conter autólise enzimática, endurecer e preservar o tecido',
        'Para dissociar as junções celulares e facilitar a penetração da eosina'
      ],
      ok: 2,
      dicaErro: 'Considere o que ocorre com as próprias enzimas lisossomais da célula logo após a morte ou remoção do órgão.',
      exp: 'A fixação (ex.: formaldeído ou glutaraldeído) impede a digestão pelas próprias enzimas celulares (autólise), endurece o fragmento e preserva a arquitetura tecidual.',
      src: { pdf: 'histo', page: 16 }
    },
    {
      mat: 'Histologia',
      q: 'Em uma lâmina corada por Hematoxilina e Eosina (HE), a cromatina nuclear e o retículo endoplasmático rugoso aparecem em azul-violeta. Qual propriedade explica esse achado?',
      opts: [
        'Estruturas ácidas (basófilas) ligam-se ao corante básico hematoxilina',
        'Estruturas básicas (acidófilas) ligam-se ao corante básico hematoxilina',
        'Estruturas ácidas (basófilas) ligam-se ao corante ácido eosina',
        'Estruturas básicas (acidófilas) ligam-se ao corante básico eosina amarela'
      ],
      ok: 0,
      dicaErro: 'Lembre-se do caráter químico do DNA/RNA e da afinidade eletrostática inversa entre corante e estrutura tecidual na coloração HE.',
      exp: 'Na técnica de HE, o complexo hemateína–mordente (hematoxilina) atua como corante básico que se liga a componentes ácidos (basófilos, como DNA e RNA), corando-os em azul/violeta, enquanto a eosina é ácida e cora estruturas acidófilas em rosa.',
      src: { pdf: 'histo', page: 19, ext: 'Junqueira & Carneiro' }
    },
    {
      mat: 'Cardiovascular',
      q: 'Na necropsia de um cavalo, você observa o sulco interventricular subsinuoso na face atrial do coração. Qual vaso arterial tipicamente aloja esse sulco nessa espécie?',
      opts: [
        'Ramo interventricular subsinuoso derivado da artéria coronária esquerda',
        'Ramo interventricular paraconal derivado da artéria coronária direita',
        'Ramo interventricular subsinuoso derivado da artéria coronária direita',
        'Ramo circunflexo marginal derivado da artéria coronária esquerda'
      ],
      ok: 2,
      dicaErro: 'Compare o padrão predominante de dominância coronariana entre cães/ruminantes e equinos/suínos no sulco da face atrial.',
      exp: 'Equinos e suínos apresentam tipicamente dominância coronariana direita para o sulco subsinuoso (ramo da a. coronária direita), diferentemente de cães e ruminantes (ramo da a. coronária esquerda).',
      src: { pdf: 'prat_drc', page: 30, ext: 'NAV 6ª ed.; König & Liebich' }
    },
    {
      mat: 'Cardiovascular',
      q: 'Ao dissecar o arco aórtico de um cão adulto saudável, quantos troncos arteriais principais emergem usualmente de forma direta dele e qual é o padrão carotídeo?',
      opts: [
        'Um único tronco braquicefálico, que emite um tronco bicarótico curto',
        'Três vasos separados, incluindo tronco pulmonar e carótida esquerda',
        'Dois vasos (tronco braquicefálico e subclávia esquerda), sem tronco bicarótico',
        'Quatro vasos independentes, sendo duas subclávias e duas carótidas'
      ],
      ok: 2,
      dicaErro: 'Compare o número de ramos diretos que deixam o arco aórtico nos carnívoros em relação ao padrão único de equinos e ruminantes.',
      exp: 'Nos carnívoros emergem usualmente dois vasos diretos do arco aórtico: o tronco braquicefálico (do qual as duas carótidas comuns nascem separadamente, sem tronco bicarótico) e a artéria subclávia esquerda.',
      src: { pdf: 'cardio', page: 4, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    },
    {
      mat: 'Cardiovascular',
      q: 'Em uma peça anatômica de coração bovino com pericárdio intacto, qual ligamento ancora o ápice do saco pericárdico fibroso e a qual estrutura ele se fixa?',
      opts: [
        'Ligamento frenopericárdico, fixando-se ao centro tendíneo do diafragma',
        'Ligamento broncopericárdico, fixando-se à carina da traqueia torácica',
        'Ligamento mediastínico caudal, fixando-se ao hiato esofágico ventral',
        'Ligamento esternopericárdico, fixando-se à face dorsal do esterno'
      ],
      ok: 3,
      dicaErro: 'Contraste a ancoragem pericárdica dos carnívoros com a fixação fibrosa observada em equinos e ruminantes.',
      exp: 'Em ruminantes e equinos, o pericárdio fibroso é fixado ventralmente pelo ligamento esternopericárdico ao esterno; já em carnívoros ocorre o ligamento frenopericárdico (suínos apresentam conexões esternais e diafragmáticas).',
      src: { pdf: 'lista_uc', page: 2 }
    },
    {
      mat: 'Respiratório',
      q: 'Um leitão anestesiado tem o tubo orotraqueal introduzido profundamente, ocluindo o óstio de um ramo proximal direito da traqueia e causando atelectasia restrita ao lobo cranial direito. Qual estrutura foi bloqueada?',
      opts: [
        'Brônquio lobar médio direito, bloqueado logo abaixo da bifurcação',
        'Brônquio principal esquerdo, comprimido pelo balonete junto à carina',
        'Brônquio lobar acessório direito, ocluído na transição diafragmática',
        'Brônquio traqueal, que nasce na parede direita cranial à bifurcação'
      ],
      ok: 3,
      dicaErro: 'Lembre-se da particularidade da árvore condutora de suínos e ruminantes posicionada antes da carina traqueal.',
      exp: 'Ruminantes e suínos possuem brônquio traqueal (ausente em cães, gatos e equinos) emergindo à direita da traqueia, cranial à carina, para ventilar o lobo cranial direito.',
      src: { pdf: 'resp', page: 33, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    },
    {
      mat: 'Respiratório',
      q: 'Na inspeção prática de pulmões isolados, um exemplar apresenta superfície lisa sem fissuras profundas, dois lobos à esquerda e apenas três à direita. De qual espécie provém essa peça?',
      opts: [
        'Equino, caracterizado pela ausência anatômica do lobo médio direito',
        'Bovino, caracterizado por septos interlobulares muito espessos',
        'Suíno, caracterizado por lobação superficial marcada em mosaico',
        'Canino, caracterizado por fissuras interlobares rasas na face medial'
      ],
      ok: 0,
      dicaErro: 'Conte quantos lobos compõem o pulmão direito nas quatro principais espécies domésticas e observe o grau de fissuração externa.',
      exp: 'O pulmão equino tem superfície lisa sem fissuras profundas, 2 lobos esquerdos (cranial e caudal) e 3 direitos (cranial, caudal e acessório), pois não possui lobo médio direito.',
      src: { pdf: 'resp', page: 36 }
    },
    {
      mat: 'Respiratório',
      q: 'Um psitacídeo apresenta alteração da vocalização e dispneia inspiratória severa. Qual estrutura anatômica produz o som nessa espécie e onde ela se localiza?',
      opts: [
        'Laringe cranial, sustentada pela cartilagem epiglótica e anéis em C',
        'Siringe, situada na bifurcação caudal da traqueia (junção bronquial)',
        'Bolsa gutural medial, situada ventralmente à cavidade timpânica média',
        'Saco aéreo clavicular, localizado na entrada dorsal do esôfago cervical'
      ],
      ok: 1,
      dicaErro: 'Diferencie o órgão fonador dos mamíferos (laringe) da estrutura especializada localizada mais caudalmente no trato respiratório aviário.',
      exp: 'Em psitacídeos e na maioria das aves, a siringe é o órgão fonador localizado na bifurcação caudal da traqueia, vibrando suas membranas com a passagem do ar.',
      src: { pdf: 'resp', page: 44 }
    },
    {
      mat: 'Digestório',
      q: 'Ao realizar necropsia de um equino adulto, um estudante procura a vesícula biliar na face visceral do fígado e não a encontra. Como interpretar esse achado?',
      opts: [
        'Trata-se de agenesia congênita rara compatível apenas com potros neonatos',
        'Trata-se de achado normal, pois equinos não possuem vesícula biliar',
        'Trata-se de atrofia biliar secundária à compactação do cólon ventral',
        'Trata-se de obstrução fisiológica do ducto cístico proximal após jejum'
      ],
      ok: 1,
      dicaErro: 'Avalie a anatomia normal das vias biliares extra-hepáticas nos grandes herbívoros domésticos.',
      exp: 'Equinos não possuem vesícula biliar (nem processo papilar no lobo caudado); a bile drena continuamente pelos ductos hepáticos e pelo ducto colédoco para o duodeno.',
      src: { pdf: 'dig3', page: 30, ext: 'König & Liebich' }
    },
    {
      mat: 'Digestório',
      q: 'Um bovino leiteiro ingere um prego que perfura a parede cranial de um pré-estômago aglandular de mucosa em "favo de mel", atingindo diafragma e pericárdio. Qual câmara foi perfurada?',
      opts: [
        'Omaso, localizado no antímero direito com pregas em folhas de livro',
        'Abomaso, localizado ventralmente com pregas espirais glandulares',
        'Rúmen, situado caudalmente no antímero esquerdo com papilas cônicas',
        'Retículo, situado cranialmente junto ao diafragma e ao saco pericárdico'
      ],
      ok: 3,
      dicaErro: 'Associe a textura da mucosa interna e a relação topográfica com o diafragma entre as quatro câmaras dos ruminantes.',
      exp: 'O retículo situa-se cranialmente ao rúmen, separado do pericárdio pelo diafragma, e possui mucosa aglandular em padrão de favo de mel (sede da reticulopericardite traumática).',
      src: { pdf: 'dig2', page: 28 }
    },
    {
      mat: 'Digestório',
      q: 'Durante sondagem esofágica em um bezerro e avaliação de inglúvio em uma galinha, de qual lado do pescoço você deve palpar o esôfago em cada paciente?',
      opts: [
        'No lado esquerdo no bezerro e no lado direito na galinha',
        'No lado direito no bezerro e no lado esquerdo na galinha',
        'No lado esquerdo em ambos os pacientes por conservação embrionária',
        'Na linha média ventral em ambos, ventralmente aos anéis traqueais'
      ],
      ok: 0,
      dicaErro: 'Compare o desvio lateral do trajeto esofágico cervical entre mamíferos domésticos e aves.',
      exp: 'Nos mamíferos domésticos o esôfago cervical desloca-se levemente à esquerda da traqueia; nas aves, o esôfago cervical e o inglúvio descem pelo lado direito do pescoço.',
      src: { pdf: 'dig2', page: 36 }
    },
    {
      mat: 'Digestório',
      q: 'Em qual espécie a mucosa gástrica exibe transição linear nítida pela margo plicatus entre saco cego dorsal e região ventral glandular?',
      opts: [
        'Canino, no qual toda a curvatura maior é revestida por epitélio escamoso',
        'Equino, cuja crista elevada separa as mucosas aglandular e glandular',
        'Suíno, no qual o divertículo gástrico separa o corpo do antro e da cárdia',
        'Felino, no qual a cárdia apresenta extensa zona queratinizada dorsal'
      ],
      ok: 1,
      dicaErro: 'Relacione a extensão relativa do epitélio escamoso estratificado gástrico entre carnívoros, suínos e equinos.',
      exp: 'No estômago do equino (monogástrico composto), a margo plicatus marca nitidamente o limite entre a porção dorsal aglandular (saco cego) e a porção ventral glandular.',
      src: { pdf: 'dig2', page: 23, ext: 'König & Liebich' }
    },
    {
      mat: 'Urinário',
      q: 'Na bancada da aula prática há um rim achatado dorsoventralmente, sem sulcos lobares externos, porém com múltiplas pirâmides medulares, cálices e pelve renal. Qual é a espécie?',
      opts: [
        'Bovino, que apresenta superfície lobulada associada à pelve renal ampla',
        'Equino, que apresenta superfície lisa associada a cálices renais menores',
        'Suíno, que associa superfície externa lisa à medula multipiramidal',
        'Canino, que combina crista renal contínua com cálices renais maiores'
      ],
      ok: 2,
      dicaErro: 'Cruze dois critérios anatômicos independentes: aspecto da superfície externa (lisa vs. lobada) e presença de cálices + pelve renal.',
      exp: 'O rim suíno é multipiramidal/multipapilar (com papilas individuais, cálices e pelve renal), mas mantém a superfície externa lisa e achatada, diferente da superfície lobada do bovino.',
      src: { pdf: 'uri_macro', page: 15 }
    },
    {
      mat: 'Urinário',
      q: 'Qual característica anatômica é exclusiva do rim bovino entre as principais espécies domésticas?',
      opts: [
        'Presença de crista renal única e ausência de cálices renais verdadeiros',
        'Posicionamento quase simétrico dos rins direito e esquerdo na região lombar',
        'Presença de pelve renal com dois recessos terminais polares alongados',
        'Presença de cálices menores e maiores com ausência de pelve renal'
      ],
      ok: 3,
      dicaErro: 'Analise como os ramos terminais do ureter recebem as papilas renais e se confluem antes de deixar o hilo em cada espécie.',
      exp: 'O rim bovino é lobado externamente, multipiramidal internamente, possui cálices menores e maiores e NÃO possui pelve renal (os cálices maiores convergem direto no ureter).',
      src: { pdf: 'uri_macro', page: 22 }
    },
    {
      mat: 'Urinário',
      q: 'Na microscopia do aparelho justaglomerular, quais células secretam renina e onde exatamente elas se localizam?',
      opts: [
        'Podócitos viscerais aderidos à membrana basal dos capilares glomerulares',
        'Células da mácula densa situadas na parede do túbulo contorcido proximal',
        'Células justaglomerulares na túnica média da arteríola aferente',
        'Células mesangiais internas situadas no folheto parietal de Bowman'
      ],
      ok: 2,
      dicaErro: 'Distinga o componente tubular sensor de NaCl do componente vascular modificado produtor de enzima pressórica.',
      exp: 'As células justaglomerulares são miócitos lisos modificados principalmente da túnica média da arteríola aferente, responsáveis por secretar renina em resposta à queda de perfusão/sinais da mácula densa.',
      src: { pdf: 'uri_micro', page: 5, ext: 'Junqueira & Carneiro' }
    },
    {
      mat: 'Genital Feminino',
      q: 'Durante exame ginecológico de uma égua, verifica-se que as ovulações ficam restritas a uma depressão bem definida do ovário. Qual característica explica esse fenômeno?',
      opts: [
        'Inversão arquitetural com medular externa e cortical voltada à fossa ovariana',
        'Ligamento próprio bloqueando o crescimento folicular em ambos os polos',
        'Endométrio caruncular recobrindo a face dorsal do ovário equino',
        'Mesovário impedindo a formação do antro fora da margem mesovárica'
      ],
      ok: 0,
      dicaErro: 'Compare a distribuição concêntrica das camadas histológicas do ovário equino com a de vacas e cadelas.',
      exp: 'O ovário da égua tem arquitetura invertida (medular externa e cortical interna, exceto na fossa de ovulação / fossa ovarii), restringindo a ovulação a essa depressão.',
      src: { pdf: 'gen_fem', page: 3, ext: 'NAV 6ª ed.' }
    },
    {
      mat: 'Genital Feminino',
      q: 'Em uma necropsia de útero não gestante de vaca, observam-se cerca de 90 proeminências endometriais arredondadas e aglandulares. Qual é o nome e a função dessas estruturas?',
      opts: [
        'Fímbrias tubáricas, responsáveis pela captação do oócito na ovulação',
        'Carúnculas uterinas, locais de fixação dos cotilédones placentários',
        'Glândulas vestibulares, responsáveis pela lubrificação do canal vaginal',
        'Pregas cervicais anulares, responsáveis pela vedação mucosa durante o estro'
      ],
      ok: 1,
      dicaErro: 'Relacione essas projeções permanentes do endométrio bovino à formação da unidade materno-fetal da placenta ruminante.',
      exp: 'Ruminantes possuem carúnculas uterinas permanentes no endométrio (80–120 na vaca), que se interdigitam com os cotilédones fetais formando os placentomas.',
      src: { pdf: 'gen_fem', page: 17 }
    },
    {
      mat: 'Genital Feminino',
      q: 'Uma peça de trato reprodutor feminino mostra cérvix longa, corpo curto e cornos uterinos extremamente longos e sinuosos lembrando alças intestinais. De qual espécie é?',
      opts: [
        'Égua, cujo corpo uterino amplo se continua em cornos curtos divergentes',
        'Vaca, cujos cornos espiralados apresentam carúnculas em fileiras',
        'Porca, adaptada para gestar ninhadas numerosas ao longo dos cornos',
        'Cadela, cujos cornos retos e delgados formam um V dorsal ao cólon'
      ],
      ok: 2,
      dicaErro: 'Associe a extensão e sinuosidade dos cornos uterinos ao padrão gestacional politócico de grandes animais domésticos.',
      exp: 'O útero da porca possui colo longo, corpo curto e cornos acentuadamente longos e sinuosos semelhantes às alças do intestino delgado.',
      src: { pdf: 'gen_fem', page: 15 }
    },
    {
      mat: 'Genital Masculino',
      q: 'Um tutor traz um cão Poodle jovem preocupado com a cronologia normal da descida testicular. Como ocorre esse evento em cães em comparação aos ruminantes e suínos?',
      opts: [
        'Completa a passagem inguinal e chegada escrotal nas primeiras semanas pós-natais',
        'Conclui a migração escrotal aos 90 dias de gestação com regressão do cremaster',
        'Ocorre entre 3,5 e 4 meses de gestação, bem antes do parto da ninhada',
        'Inicia-se somente aos 8 meses de idade durante o pico puberal de testosterona'
      ],
      ok: 0,
      dicaErro: 'Contraste as espécies que já nascem com os testículos no escroto com a cronologia observada em carnívoros.',
      exp: 'Diferente de bovinos e suínos (descida pré-natal), em cães os testículos atravessam o canal inguinal por volta dos primeiros dias de vida e alcançam o escroto nas primeiras semanas pós-natais (recomenda-se aguardar até ~6 meses pela WSAVA para firmar diagnóstico de criptorquidismo).',
      src: { pdf: 'gen_masc', page: 5, ext: 'WSAVA; König & Liebich' }
    },
    {
      mat: 'Genital Masculino',
      q: 'Na avaliação comparada das glândulas sexuais acessórias do cão macho, qual par de glândulas está normalmente AUSENTE nessa espécie?',
      opts: [
        'Próstata e ampola do ducto deferente, ambas ausentes no trato canino',
        'Glândulas vesiculares e ampola do ducto deferente, ausentes no cão',
        'Glândulas vesiculares e bulbouretrais, ausentes no trato canino',
        'Próstata bilobada e glândulas bulbouretrais, ausentes no trato canino'
      ],
      ok: 2,
      dicaErro: 'Considere quais estruturas secretoras de plasma seminal além da próstata existem nos ungulados, mas faltam nos canídeos.',
      exp: 'O cão possui próstata (volumosa) e uma pequena ampola no ducto deferente, não possuindo glândulas vesiculares nem glândulas bulbouretrais.',
      src: { pdf: 'gen_masc', page: 43, ext: 'NAV 6ª ed.' }
    },
    {
      mat: 'Genital Masculino',
      q: 'Qual característica anatômica distingue imediatamente o pênis do varrão (suíno) do pênis do garanhão durante a inspeção de peça anatômica?',
      opts: [
        'Pênis musculocavernoso com bulbo da glande e presença de osso peniano',
        'Pênis fibroelástico com flexura sigmoide e ponta em espiral saca-rolhas',
        'Pênis fibroelástico sem flexura sigmoide e com processo uretral longo',
        'Pênis musculocavernoso com glande truncada e espículas queratinizadas'
      ],
      ok: 1,
      dicaErro: 'Compare a classificação estrutural do tecido erétil versus conjuntivo fibroso e a morfologia da extremidade livre entre suínos e equinos.',
      exp: 'O varrão possui pênis fibroelástico, flexura sigmoide e extremidade livre retorcida em saca-rolhas (anti-horária em vista caudal/dorsal adaptada à cérvix da porca), diferente do pênis musculocavernoso do garanhão.',
      src: { pdf: 'gen_masc', page: 39, ext: 'König & Liebich' }
    },
    {
      mat: 'Olhos e Orelha',
      q: 'Ao fotografar animais à noite com flash, nota-se brilho esverdeado-dourado nos olhos de cães e bovinos, mas reflexo avermelhado sem brilho no suíno. Qual diferença anatômica explica esse achado?',
      opts: [
        'O suíno não possui córnea transparente na porção rostral da túnica fibrosa',
        'O suíno não possui tapetum lucidum na túnica vascular posterior (coroide)',
        'O suíno não possui humor vítreo preenchendo a câmara postrema do bulbo',
        'O suíno não possui bastonetes fotorreceptores na parte visual da retina'
      ],
      ok: 1,
      dicaErro: 'Pense na camada refletora responsável por potencializar a visão escotópica em carnívoros, ruminantes e equinos.',
      exp: 'O tapetum lucidum coroideo está presente em carnívoros, ruminantes e equinos, mas é ausente em suínos (e na maioria das aves, embora exceções aviárias apresentem tapete retiniano).',
      src: { pdf: 'olhos', page: 3, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    },
    {
      mat: 'Olhos e Orelha',
      q: 'Um cavalo apresenta epistaxe unilateral grave associada a disfagia após micose em um divertículo mucoso ventral conectado à nasofaringe. Qual estrutura anatômica equina foi acometida?',
      opts: [
        'Bolsa gutural, divertículo tubário dividido pelo osso estilo-hioide',
        'Meato acústico externo, revestido por glândulas ceruminosas na derme',
        'Labirinto coclear membranáceo, preenchido por endolinfa junto ao estribo',
        'Bula timpânica óssea, localizada isoladamente no ápice da cóclea interna'
      ],
      ok: 0,
      dicaErro: 'Identifique a dilatação anatômica associada à tuba auditiva nos equídeos e sua proximidade com artérias e nervos cranianos IX–XII.',
      exp: 'As bolsas guturais são divertículos mucosos pares da tuba auditiva típicos de equídeos (e alguns outros mamíferos), em íntima relação com grandes artérias (como carótida interna) e nervos cranianos IX–XII.',
      src: { pdf: 'orelha', page: 10, ext: 'König & Liebich' }
    },
    {
      mat: 'Olhos e Orelha',
      q: 'Um gato com síndrome vestibular periférica apresenta inclinação cefálica (head tilt) e perda de noção da gravidade. Quais estruturas do labirinto membranáceo detectam aceleração linear e gravidade?',
      opts: [
        'Órgão espiral da cóclea e perilinfa da rampa timpânica',
        'Máculas do utrículo e do sáculo contendo otocônias (estatocônias)',
        'Tuba auditiva e ossículos martelo, bigorna e estribo sinoviais',
        'Ductos semicirculares membranosos preenchidos por endolinfa'
      ],
      ok: 1,
      dicaErro: 'Separe os receptores vestibulares responsáveis por movimentos rotacionais daqueles especializados em inclinação estática e força gravitacional.',
      exp: 'No labirinto vestibular, utrículo e sáculo possuem máculas com otocônias (estatocônias de carbonato de cálcio) que detectam aceleração linear e gravidade, enquanto as cristas ampulares dos ductos semicirculares detectam rotação angular.',
      src: { pdf: 'orelha', page: 12, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    }
  ];

  // =========================================================================
  // OBJETIVAS (36 questões: 12 sim1, 12 sim2, 12 sim3)
  // Mix por simulado: 4 mc, 3 vf, 3 caso, 2 topografia
  // Anti-viés por simulado: ok = [3,3,3,3], opts[ok] mais longa <= 4/12 (<=33%), ratio ~1.00
  // =========================================================================
  const OBJETIVAS = [
    // ==================== SIMULADO 1 (mo1–mo12) ====================
    {
      id: 'mo1',
      sim: 1,
      mat: 'Histologia',
      tipo: 'mc',
      q: 'Sobre a classificação dos epitélios de revestimento e suas localizações típicas nos animais domésticos, assinale a alternativa CORRETA:',
      opts: [
        'O urotélio das vias urinárias altera a forma das células superficiais conforme a distensão, mantendo-se como epitélio estratificado.',
        'O epitélio pseudoestratificado cilíndrico ciliado da traqueia possui múltiplas camadas sobrepostas, de modo que apenas as células basais tocam a lâmina basal.',
        'O endotélio dos vasos sanguíneos e o mesotélio das serosas são classificados como epitélios simples cúbicos especializados em secreção mucosa ativa.',
        'O epitélio estratificado pavimentoso não queratinizado reveste tipicamente a epiderme cutânea, protegendo contra atrito mecânico e desidratação.'
      ],
      ok: 0,
      dicaErro: 'Distinga entre células que mudam de forma mantendo estratificação real versus células de alturas diferentes apoiadas em uma única lâmina basal.',
      explicacaoOpcoes: [
        'Correta: o urotélio (epitélio de transição) é um epitélio estratificado das vias urinárias excretoras cujas células superficiais em cúpula se achatam quando a bexiga distende.',
        'Incorreta: no epitélio pseudoestratificado há apenas uma camada; TODAS as células apoiam-se na lâmina basal, embora nem todas atinjam a superfície.',
        'Incorreta: endotélio e mesotélio são epitélios simples PAVIMENTOSOS (células achatadas com núcleos alongados), não cúbicos.',
        'Incorreta: a epiderme possui epitélio estratificado pavimentoso QUERATINIZADO; o não queratinizado ocorre em mucosas úmidas como boca/esôfago de carnívoros (ruminantes podem ter esôfago queratinizado).'
      ],
      exp: 'O urotélio muda a forma das células superficiais em cúpula (achatando-se na distensão), mas permanece um epitélio estratificado.',
      src: { pdf: 'histo', page: 12, ext: 'Junqueira & Carneiro — Histologia Básica' }
    },
    {
      id: 'mo2',
      sim: 1,
      mat: 'Cardiovascular',
      tipo: 'vf',
      q: 'Analise as afirmativas sobre a anatomia comparada do coração e da circulação sistêmica nos animais domésticos:',
      afirmacoes: [
        'O sulco interventricular paraconal localiza-se na face auricular (esquerda) e aloja o ramo interventricular paraconal da artéria coronária esquerda.',
        'No padrão predominante de cães e ruminantes, o ramo interventricular subsinuoso origina-se da artéria coronária direita, caracterizando dominância direita.',
        'Nos carnívoros, o arco aórtico origina usualmente dois troncos diretos (tronco braquicefálico e artéria subclávia esquerda), sem formar tronco bicarótico.',
        'O pericárdio fibroso fixa-se ao esterno pelo ligamento esternopericárdico em equinos e ruminantes, e ao diafragma pelo ligamento frenopericárdico em carnívoros.'
      ],
      opts: [
        'Apenas I e III estão corretas.',
        'Apenas I, II e IV estão corretas.',
        'Apenas I, III e IV estão corretas.',
        'Apenas II, III e IV estão corretas.'
      ],
      ok: 2,
      dicaErro: 'Revise a face em que corre cada sulco interventricular, o padrão de dominância coronariana por espécie e os ligamentos de fixação pericárdica.',
      explicacaoOpcoes: [
        'Incorreta: omite a afirmativa IV, que também é verdadeira.',
        'Incorreta: inclui a afirmativa II (falsa) e omite a III (verdadeira).',
        'Correta: I, III e IV estão exatas segundo a NAV e o roteiro cardíaco; apenas II está incorreta porque no padrão predominante de cães e ruminantes o ramo subsinuoso vem da coronária ESQUERDA (a dominância direita predomina em equinos e suínos).',
        'Incorreta: inclui a afirmativa II (falsa) e omite a I (verdadeira).'
      ],
      exp: 'Cães e ruminantes têm dominância coronariana esquerda (ramo subsinuoso vem do ramo circunflexo esquerdo); equinos e suínos apresentam tipicamente origem pela coronária direita.',
      src: { pdf: 'prat_drc', page: 30, ext: 'NAV 6ª ed.; König & Liebich' }
    },
    {
      id: 'mo3',
      sim: 1,
      mat: 'Cardiovascular',
      tipo: 'topografia',
      contexto: 'Na mesa de aula prática há uma peça cardíaca isolada sem identificação de espécie. Você observa os apêndices auriculares voltados para a face exposta, o cone arterial dando origem ao tronco pulmonar e um sulco longitudinal próximo à margem cranial esquerda.',
      q: 'Qual face cardíaca está voltada para você e quais estruturas identificam respectivamente esse sulco e as projeções atriais visíveis nessa face?',
      opts: [
        'Face atrial (direita), aloja o ramo subsinuoso e mostra a chegada das veias cavas cranial e caudal.',
        'Face auricular (esquerda), aloja o ramo paraconal e mostra as aurículas direita e esquerda.',
        'Face diafragmática (caudal), aloja o seio coronário e mostra as quatro veias pulmonares médias.',
        'Face basal (dorsal), aloja a trabécula septomarginal e mostra os músculos papilares esquerdos.'
      ],
      ok: 1,
      dicaErro: 'Observe o ponto de saída do tronco pulmonar (cone arterial) e quais projeções das câmaras dorsais ficam voltadas para essa mesma face.',
      explicacaoOpcoes: [
        'Incorreta: a face atrial (direita) mostra o átrio direito com as veias cavas e o sulco subsinuoso, não as duas aurículas voltadas junto ao cone arterial.',
        'Correta: a face auricular corresponde ao lado esquerdo, exibindo as aurículas, o cone arterial/tronco pulmonar e o sulco interventricular paraconal.',
        'Incorreta: o seio coronário situa-se na face atrial (direita) acima do sulco subsinuoso, e não há sulco longitudinal paraconal na face diafragmática.',
        'Incorreta: trabécula septomarginal e músculos papilares são estruturas INTERNAS das câmaras ventriculares, não visíveis na superfície externa.'
      ],
      exp: 'A face auricular (esquerda) apresenta as aurículas, o cone arterial do tronco pulmonar e o sulco interventricular paraconal.',
      src: { pdf: 'prat_drc', page: 33 }
    },
    {
      id: 'mo4',
      sim: 1,
      mat: 'Respiratório',
      tipo: 'caso',
      especie: 'Suíno (Leitão)',
      contexto: 'Durante procedimento cirúrgico experimental, um leitão de 18 kg é intubado profundamente por via orotraqueal. A radiografia torácica e o exame broncoscópico confirmam colapso (atelectasia) restrito ao lobo pulmonar cranial direito porque o tubo e seu balonete ocluíram o óstio de um brônquio proximal à carina.',
      q: 'Qual particularidade anatômica do sistema respiratório suíno explica diretamente essa complicação e em qual outro grupo de mamíferos domésticos ela também ocorre?',
      opts: [
        'Presença de brônquio traqueal cranial à carina; ocorre também em ruminantes.',
        'Ausência de lobo médio direito; ocorre também nos equinos e pequenos felinos.',
        'Presença de anéis traqueais completos; ocorre também em aves e lagomorfos.',
        'Ausência de fissuras interlobares; ocorre também em carnívoros e equinos.'
      ],
      ok: 0,
      dicaErro: 'Considere a ramificação da porção condutora traqueobrônquica que ventila de modo independente o lobo cranial direito em algumas espécies de produção.',
      explicacaoOpcoes: [
        'Correta: suínos e ruminantes possuem o brônquio traqueal saindo diretamente do lado direito da traqueia antes da carina para ventilar o lobo cranial direito; intubação profunda pode ocluir seu óstio.',
        'Incorreta: suínos TÊM lobo médio direito (4 lobos direitos); quem não tem lobo médio direito é o equino.',
        'Incorreta: anéis traqueais cartilaginosos completos ocorrem nas aves, não em suínos (cujos anéis são incompletos dorsalmente).',
        'Incorreta: o pulmão suíno tem fissuras e septação lobular bem evidentes (quem não tem fissuras externas profundas é o equino).'
      ],
      exp: 'O brônquio traqueal emerge da traqueia cranial à carina em ruminantes e suínos; a oclusão de seu óstio pelo tubo endotraqueal leva à atelectasia do lobo cranial direito.',
      src: { pdf: 'resp', page: 33, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    },
    {
      id: 'mo5',
      sim: 1,
      mat: 'Respiratório',
      tipo: 'mc',
      q: 'Em relação ao ápice nasal e à pele rostral nas diferentes espécies domésticas, assinale a associação EXATA entre espécie, denominação e característica estrutural:',
      opts: [
        'Bovino: plano rostral, disco achatado queratinizado sustentado internamente pelo osso rostral.',
        'Suíno: plano nasolabial, área úmida e ampla englobando o lábio superior com glândulas seromucosas.',
        'Equino: ausência de plano glandular glabro, apresentando revestimento piloso fino (plano cutâneo).',
        'Canino: plano nasolabial, ausência de filtro mediano e presença de osso rostral na ponta do nariz.'
      ],
      ok: 2,
      dicaErro: 'Associe a anatomia do focinho à função de cada espécie (adaptado para fuçar com suporte ósseo, região úmida ampla no lábio ou pele pilosa macia).',
      explicacaoOpcoes: [
        'Incorreta: plano rostral com osso rostral pertence ao SUÍNO, não ao bovino.',
        'Incorreta: plano nasolabial amplo e úmido pertence ao BOVINO, não ao suíno.',
        'Correta: equinos não têm plano nasal modificado glandular glabro; sua pele rostral mantém pelos finos (denominada didaticamente plano cutâneo nas aulas).',
        'Incorreta: o cão possui plano nasal (não nasolabial), com filtro (sulco mediano) evidente e sem osso rostral.'
      ],
      exp: 'Carnívoros = plano nasal; bovinos = plano nasolabial; suínos = plano rostral (com osso rostral); equinos = revestimento piloso não modificado (plano cutâneo).',
      src: { pdf: 'resp', page: 8, ext: 'NAV 6ª ed.' }
    },
    {
      id: 'mo6',
      sim: 1,
      mat: 'Digestório',
      tipo: 'caso',
      especie: 'Bovino',
      contexto: 'Uma vaca leiteira adulta apresenta postura arqueada, relutância em caminhar, febre e atrito pericárdico à ausculta cardíaca após ingestão acidental de um fragmento de arame presente na silagem.',
      q: 'Considerando a topografia dos compartimentos gástricos dos ruminantes, qual câmara foi inicialmente perfurada antes da travessia diafragmática e qual é sua mucosa típica?',
      opts: [
        'Rúmen, situado no antímero direito e revestido por lâminas longitudinais folhosas.',
        'Abomaso, situado dorsalmente ao baço e revestido por papilas ruminais cônicas.',
        'Omaso, situado ventralmente ao xifoide e revestido por pregas espirais glandulares.',
        'Retículo, separado do pericárdio apenas pelo diafragma e revestido em favo de mel.'
      ],
      ok: 3,
      dicaErro: 'Avalie a posição craniocaudal e a arquitetura interna da mucosa das quatro câmaras gástricas dos ruminantes.',
      explicacaoOpcoes: [
        'Incorreta: o rúmen ocupa o antímero ESQUERDO (não direito) e possui papilas ruminais, enquanto lâminas folhosas pertencem ao omaso.',
        'Incorreta: o abomaso é glandular com pregas espirais e tórus pilórico; papilas ruminais pertencem ao rúmen.',
        'Incorreta: o omaso situa-se à direita com lâminas paralelas (folhoso), enquanto pregas espirais glandulares pertencem ao abomaso.',
        'Correta: o retículo é a câmara mais cranial, separado do saco pericárdico apenas pelo diafragma, e sua mucosa forma cristas poligonais em "favo de mel".'
      ],
      exp: 'Na reticulopericardite traumática bovina, o objeto metálico perfura a parede cranial do retículo (mucosa em favo de mel), atravessa o diafragma e atinge o pericárdio.',
      src: { pdf: 'dig2', page: 28 }
    },
    {
      id: 'mo7',
      sim: 1,
      mat: 'Digestório',
      tipo: 'vf',
      q: 'Sobre a anatomia comparada do fígado, intestino grosso e cloaca nos animais domésticos, julgue as afirmativas a seguir:',
      afirmacoes: [
        'O cólon ascendente dos equinos forma o cólon maior em ferradura, com quatro segmentos principais ligados pelas flexuras esternal, pélvica e diafragmática.',
        'Em ruminantes e suínos, o cólon ascendente organiza-se em formato espiral compacto, apresentando giros centrípetos, flexura central e giros centrífugos.',
        'O fígado dos equinos apresenta seis lobos profundamente fissurados, processo papilar bem desenvolvido e vesícula biliar piriforme.',
        'Na cloaca das aves, a sequência craniocaudal de compartimentos compreende o coprodeu (fezes), o urodeu (ureteres e ductos genitais) e o proctodeu.'
      ],
      opts: [
        'I, II e IV estão corretas.',
        'I e II estão corretas.',
        'I, III e IV estão corretas.',
        'II, III e IV estão corretas.'
      ],
      ok: 0,
      dicaErro: 'Reexamine as características do cólon ascendente em grandes herbívoros e suínos, o padrão hepático equino e a ordem craniocaudal da cloaca aviária.',
      explicacaoOpcoes: [
        'Correta: I, II e IV descrevem fielmente o cólon maior equino, o cólon espiral de ruminantes/suínos e a cloaca aviária; III é falsa porque o fígado equino não possui processo papilar nem vesícula biliar (a descrição de 6 lobos profundos com processo papilar e vesícula é do cão).',
        'Incorreta: omite a afirmativa IV, que também está correta.',
        'Incorreta: inclui III (falsa) e omite II (verdadeira).',
        'Incorreta: inclui III (falsa) e omite I (verdadeira).'
      ],
      exp: 'O fígado equino não possui processo papilar nem vesícula biliar; os demais itens sobre cólon maior, cólon espiral e cloaca estão corretos.',
      src: { pdf: 'dig3', page: 30, ext: 'König & Liebich' }
    },
    {
      id: 'mo8',
      sim: 1,
      mat: 'Urinário',
      tipo: 'topografia',
      contexto: 'Na prova prática de anatomia urinária, o docente coloca duas peças renais lado a lado. A peça X tem superfície externa dividida em lobos (aspecto de cacho de uva) e cálices menores/maiores sem pelve renal. A peça Y tem superfície lisa, forma achatada, múltiplos lobos medulares internos e pelve renal com cálices.',
      q: 'A quais espécies pertencem, respectivamente, as peças X e Y, e qual delas mantém o rim direito acentuadamente mais cranial que o esquerdo?',
      opts: [
        'X = Suíno, Y = Bovino; a peça X tem rim direito muito mais cranial.',
        'X = Bovino, Y = Equino; a peça Y tem rim direito muito mais cranial.',
        'X = Bovino, Y = Suíno; apenas a peça X tem rim direito mais cranial.',
        'X = Equino, Y = Suíno; ambas apresentam rins simétricos em posição.'
      ],
      ok: 2,
      dicaErro: 'Compare a morfologia externa, a presença ou ausência de pelve renal e a posição topográfica bilateral dos rins entre os animais de produção.',
      explicacaoOpcoes: [
        'Incorreta: inverteu bovino e suíno, além de atribuir ao suíno deslocamento cranial acentuado do rim direito.',
        'Incorreta: o equino possui rim unipiramidal sem cálices (e rim direito em forma de coração), não multipiramidal como descrito em Y.',
        'Correta: X é o rim bovino (lobado externamente, multipiramidal, cálices sem pelve; rim direito mais cranial). Y é o rim suíno (liso externamente, multipiramidal com pelve e cálices; exceção clássica por ter rins quase simétricos).',
        'Incorreta: X descreve o rim bovino, não o equino (unipiramidal), e apenas o suíno tem rins quase simétricos.'
      ],
      exp: 'Bovino = rim lobado sem pelve (direito mais cranial); suíno = rim liso multipiramidal com pelve e cálices (exceção sintópica por ter rins quase simétricos).',
      src: { pdf: 'uri_macro', page: 15 }
    },
    {
      id: 'mo9',
      sim: 1,
      mat: 'Urinário',
      tipo: 'mc',
      q: 'Sobre a anatomia microscópica do néfron e do aparelho justaglomerular (JGA), assinale a alternativa CORRETA:',
      opts: [
        'O folheto parietal da cápsula de Bowman é composto por podócitos com pedicelos que abraçam os capilares glomerulares fenestrados.',
        'As células justaglomerulares são epiteliais colunares do túbulo contorcido proximal especializadas na reabsorção obrigatória de glicose e aminoácidos.',
        'A mácula densa localiza-se na parede da arteríola eferente e secreta diretamente renina em resposta ao aumento do fluxo urinário.',
        'A barreira de filtração glomerular reúne endotélio fenestrado, membrana basal e fendas com diafragma entre os pedicelos dos podócitos.'
      ],
      ok: 3,
      dicaErro: 'Diferencie a histologia dos dois folhetos da cápsula glomerular e distinga os elementos sensoriais tubulares dos vasculares no JGA.',
      explicacaoOpcoes: [
        'Incorreta: os podócitos formam o folheto VISCERAL da cápsula de Bowman; o folheto parietal é revestido por epitélio simples pavimentoso.',
        'Incorreta: células justaglomerulares são células musculares lisas modificadas da parede da arteríola aferente, não do túbulo proximal.',
        'Incorreta: a mácula densa pertence ao túbulo contorcido DISTAL (quimiorreceptor de NaCl), e quem secreta renina são as células justaglomerulares da arteríola aferente.',
        'Correta: o filtrado atravessa as fenestrações endoteliais do glomérulo, a membrana basal glomerular e as fendas de filtração (com seu diafragma) entre os pedicelos dos podócitos.'
      ],
      exp: 'A filtração glomerular cruza endotélio fenestrado, membrana basal e fendas com diafragma dos podócitos (folheto visceral); o JGA une mácula densa (TCD) e células secretoras de renina (arteríola aferente).',
      src: { pdf: 'uri_micro', page: 4, ext: 'Junqueira & Carneiro' }
    },
    {
      id: 'mo10',
      sim: 1,
      mat: 'Genital Feminino',
      tipo: 'caso',
      especie: 'Égua',
      contexto: 'Um médico-veterinário realiza avaliação ginecológica por palpação transretal e ultrassonografia em uma égua em estro e em uma vaca em estro. Na vaca, palpa múltiplas irregularidades superficiais e um corpo lúteo saliente; na égua, os ovários têm formato reniforme, superfície lisa e apenas uma depressão bem definida.',
      q: 'Como se denomina essa depressão no ovário equino e qual característica histoanatômica explica por que o corpo lúteo na égua não forma protrusão superficial evidente?',
      opts: [
        'Hilo ovariano; na égua o folículo terciário desenvolve-se dentro da mesossalpinge fora da túnica albugínea.',
        'Fossa ovariana (fossa de ovulação); na égua a cortical situa-se internamente e a medular fica externa.',
        'Bolsa ovariana; na égua o ligamento largo recobre todo o ovário impedindo a ovulação na borda livre.',
        'Carúncula ovariana; na égua o corpo lúteo forma-se apenas na ampola da tuba uterina após o estro.'
      ],
      ok: 1,
      dicaErro: 'Compare a organização espacial entre zona parenquimatosa (folicular) e zona vascularizada nos ovários das duas espécies.',
      explicacaoOpcoes: [
        'Incorreta: folículos não se desenvolvem na mesossalpinge, e a depressão onde oócitos são liberados na égua é a fossa de ovulação.',
        'Correta: o ovário da égua tem forma de rim com inversão arquitetural (medular externa revestida por serosa e cortical interna voltada apenas para a fossa de ovulação), ocultando o corpo lúteo internamente.',
        'Incorreta: bolsa ovariana é uma prega peritoneal do mesovário/mesossalpinge bem desenvolvida na cadela, não a zona interna de ovulação da égua.',
        'Incorreta: carúnculas pertencem ao endométrio dos ruminantes, e o corpo lúteo sempre se forma no ovário.'
      ],
      exp: 'Na égua há inversão cortical/medular: o tecido folicular (cortical) fica confinado ao interior e só atinge a superfície na fossa de ovulação.',
      src: { pdf: 'gen_fem', page: 3, ext: 'NAV 6ª ed.' }
    },
    {
      id: 'mo11',
      sim: 1,
      mat: 'Genital Masculino',
      tipo: 'vf',
      q: 'Avalie as afirmativas sobre descida testicular, termorregulação e morfologia comparada do trato reprodutor masculino:',
      afirmacoes: [
        'Nos cães, a passagem inguinal e a chegada testicular ao escroto ocorrem no período pós-natal precoce, ao contrário de bovinos e suínos que já nascem com testículos escrotais.',
        'O plexo pampiniforme resfria o sangue arterial da artéria testicular por troca térmica em contracorrente antes de atingir o parênquima testicular.',
        'As células de Sertoli situam-se no compartimento intersticial e são as principais produtoras de testosterona, enquanto as de Leydig formam a barreira hematotesticular.',
        'No varrão (suíno), a ampola do ducto deferente é ausente e a extremidade livre do pênis fibroelástico apresenta formato em saca-rolhas.'
      ],
      opts: [
        'V – F – F – V',
        'V – V – F – V',
        'F – V – F – V',
        'V – V – V – F'
      ],
      ok: 1,
      dicaErro: 'Revise a cronologia da descida testicular por espécie, a função do plexo venoso funicular e os papéis das células tubulares versus intersticiais.',
      explicacaoOpcoes: [
        'Incorreta: a afirmativa II é verdadeira, pois o plexo pampiniforme realiza troca térmica venosa-arterial em contracorrente.',
        'Correta: I (V — pós-natal no cão vs. pré-natal em bovinos/suínos), II (V), III (F — inverteu Sertoli [tubular/barreira hematotesticular] com Leydig [intersticial/testosterona]) e IV (V — suíno sem ampola e com ponta peniana em saca-rolhas).',
        'Incorreta: a afirmativa I é verdadeira quanto ao contraste pré-natal (bovino/suíno) versus pós-natal precoce (cão).',
        'Incorreta: III é falsa e IV é verdadeira.'
      ],
      exp: 'Sertoli = compartimento tubular + barreira hematotesticular; Leydig = compartimento intersticial + testosterona. Os demais itens estão corretos.',
      src: { pdf: 'gen_masc', page: 12, ext: 'König & Liebich; WSAVA' }
    },
    {
      id: 'mo12',
      sim: 1,
      mat: 'Olhos e Orelha',
      tipo: 'mc',
      q: 'Sobre a anatomia funcional da orelha externa, média e interna nos mamíferos domésticos, assinale a alternativa CORRETA:',
      opts: [
        'Os ossículos martelo, bigorna e estribo articulam-se por sincondroses rígidas na bula timpânica e reduzem a pressão sonora antes da cóclea.',
        'Os canais semicirculares detectam primariamente aceleração linear e gravidade por meio de otocônias sobre a membrana basilar.',
        'As bolsas guturais dos equinos são divertículos cartilaginosos do meato acústico externo que drenam o excesso de cerúmen para a laringe.',
        'O ducto de união conecta o sáculo (labirinto vestibular) ao ducto coclear (audição), ambos preenchidos internamente por endolinfa.'
      ],
      ok: 3,
      dicaErro: 'Distinga a anatomia dos compartimentos labirínticos e seus fluidos, a origem da bolsa gutural e o papel mecânico dos ossículos.',
      explicacaoOpcoes: [
        'Incorreta: os ossículos articulam-se por articulações sinoviais móveis e AMPLIFICAM a pressão/força sonora transmitida da membrana timpânica para a janela vestibular.',
        'Incorreta: os ductos semicirculares detectam aceleração ANGULAR/rotacional; quem detecta aceleração linear e gravidade com otocônias são as máculas do utrículo e do sáculo.',
        'Incorreta: as bolsas guturais são projeções mucosas da TUBA AUDITIVA (orelha média), abrindo-se na nasofaringe, sem relação com cerúmen do meato externo.',
        'Correta: o labirinto membranáceo contém endolinfa e une o sáculo (vestíbulo) ao ducto coclear (audição) por meio do ducto de união.'
      ],
      exp: 'O labirinto membranáceo (com endolinfa) conecta o sáculo ao ducto coclear pelo ducto de união; os ossículos articulam-se sinovialmente ampliando a transmissão sonora e as bolsas guturais derivam da tuba auditiva.',
      src: { pdf: 'orelha', page: 12, ext: 'Dyce' }
    },

    // ==================== SIMULADO 2 (mo13–mo24) ====================
    {
      id: 'mo13',
      sim: 2,
      mat: 'Histologia',
      tipo: 'topografia',
      contexto: 'Ao microscópio óptico, uma lâmina corada por HE exibe uma única camada de células apoiadas sobre uma membrana basal nítida, porém nem todas atingem o lúmen e seus núcleos distribuem-se em alturas diferentes. Na borda apical distinguem-se cílios longos intercalados por células globosas pálidas produtoras de mucina.',
      q: 'Qual epitélio e qual estrutura anatômica correspondem com exatidão a esse achado microscópico?',
      opts: [
        'Epitélio estratificado pavimentoso não queratinizado; mucosa do esôfago de carnívoros.',
        'Epitélio pseudoestratificado cilíndrico ciliado com caliciformes; mucosa da traqueia.',
        'Epitélio simples cúbico com borda em escova; túbulo contorcido proximal renal.',
        'Epitélio estratificado de transição (urotélio); parede da bexiga urinária contraída.'
      ],
      ok: 1,
      dicaErro: 'Relacione a disposição dos núcleos em relação à lâmina basal e o tipo de especialização de superfície apical observada.',
      explicacaoOpcoes: [
        'Incorreta: o esôfago possui múltiplas camadas de células achatadas na superfície (não queratinizado em carnívoros, podendo queratinizar-se em ruminantes) e não possui cílios nem células caliciformes.',
        'Correta: a traqueia é revestida por epitélio pseudoestratificado colunar ciliado com células caliciformes (única camada apoiada na lâmina basal, núcleos em alturas distintas).',
        'Incorreta: o túbulo contorcido proximal tem epitélio simples cúbico com microvilosidades (borda em escova), sem cílios móveis nem caliciformes.',
        'Incorreta: o urotélio da bexiga é estratificado com células superficiais em cúpula, desprovido de cílios e de células caliciformes.'
      ],
      exp: 'A mucosa traqueal é o exemplo padrão de epitélio pseudoestratificado cilíndrico ciliado com células caliciformes.',
      src: { pdf: 'resp', page: 29, ext: 'Junqueira & Carneiro' }
    },
    {
      id: 'mo14',
      sim: 2,
      mat: 'Histologia',
      tipo: 'vf',
      q: 'Analise as proposições referentes aos quatro tecidos básicos e às técnicas de preparo histológico:',
      afirmacoes: [
        'Na técnica de rotina em HE, a hematoxilina (hemateína–mordente) comporta-se como corante básico que cora em azul ou violeta estruturas ácidas, como o núcleo.',
        'Os tecidos conjuntivos incluem, além do conjuntivo propriamente dito, tecidos especializados como cartilagem, osso e tecido adiposo.',
        'A fixação com formaldeído ou glutaraldeído deve ser realizada após a inclusão em parafina para preservar a matriz sem dificultar o corte.',
        'O tecido muscular subdivide-se histologicamente em estriado esquelético, liso e estriado cardíaco.'
      ],
      opts: [
        'Apenas I e IV estão corretas.',
        'Apenas I, II e III estão corretas.',
        'Apenas I, II e IV estão corretas.',
        'Apenas II, III e IV estão corretas.'
      ],
      ok: 2,
      dicaErro: 'Confira os subtipos dos tecidos básicos, a afinidade tintorial em HE e o momento ideal da fixação na rotina laboratorial.',
      explicacaoOpcoes: [
        'Incorreta: omite a afirmativa II, que também é verdadeira.',
        'Incorreta: inclui III (falsa) e omite IV (verdadeira).',
        'Correta: I, II e IV são verdadeiras; III é falsa porque a fixação é a PRIMEIRA etapa após a remoção do tecido, exatamente para evitar autólise e preservar a arquitetura antes da desidratação e inclusão em parafina.',
        'Incorreta: inclui III (falsa) e omite I (verdadeira).'
      ],
      exp: 'A fixação (formaldeído/glutaraldeído) visa preservar a estrutura tecidual e evitar autólise logo após a coleta, antes da desidratação, inclusão, corte e coloração.',
      src: { pdf: 'histo', page: 16 }
    },
    {
      id: 'mo15',
      sim: 2,
      mat: 'Cardiovascular',
      tipo: 'mc',
      q: 'Quanto à morfologia interna do coração e à origem das artérias coronárias, assinale a alternativa CORRETA:',
      opts: [
        'As artérias coronárias esquerda e direita originam-se no tronco pulmonar, logo acima das válvulas da valva pulmonar.',
        'A trabécula septomarginal é uma prega muscular situada no átrio esquerdo que impede o refluxo das veias pulmonares.',
        'A valva atrioventricular esquerda (bicúspide ou mitral) possui cúspides presas por cordas tendíneas aos músculos papilares.',
        'A aorta ascendente origina-se do ventrículo direito, enquanto o tronco pulmonar emerge do átrio direito em direção aos pulmões.'
      ],
      ok: 2,
      dicaErro: 'Verifique a correspondência correta entre câmaras cardíacas, grandes artérias emergentes e aparelho de sustentação valvar.',
      explicacaoOpcoes: [
        'Incorreta: as artérias coronárias originam-se nos seios aórticos esquerdo e direito da raiz da AORTA (acima das válvulas semilunares aórticas), não do tronco pulmonar.',
        'Incorreta: a trabécula septomarginal direita cruza a cavidade ventricular direita (do septo interventricular à parede parietal, conduzindo o ramo direito do feixe atrioventricular), sem relação com refluxo venoso.',
        'Correta: tanto a valva atrioventricular direita (tricúspide) quanto a esquerda (bicúspide/mitral) possuem cúspides ancoradas aos músculos papilares ventriculares pelas cordas tendíneas.',
        'Incorreta: a aorta origina-se do ventrículo ESQUERDO, e o tronco pulmonar origina-se do ventrículo DIREITO.'
      ],
      exp: 'As valvas atrioventriculares (tricúspide à direita e bicúspide à esquerda) ancoram-se aos músculos papilares via cordas tendíneas; as coronárias nascem nos seios aórticos.',
      src: { pdf: 'prat_drc', page: 35, ext: 'NAV 6ª ed.' }
    },
    {
      id: 'mo16',
      sim: 2,
      mat: 'Respiratório',
      tipo: 'vf',
      q: 'Julgue as afirmações sobre a anatomia respiratória comparada entre mamíferos e aves:',
      afirmacoes: [
        'No pulmão bovino, o lobo cranial direito subdivide-se em parte cranial e parte caudal, totalizando quatro lobos à direita junto ao médio, caudal e acessório.',
        'Nos equinos, o pulmão direito apresenta apenas três lobos (cranial, caudal e acessório) devido à ausência do lobo médio.',
        'As aves possuem tipicamente nove sacos aéreos (todos pares, exceto o clavicular) que atuam como sítio principal de hematose em substituição aos alvéolos.',
        'Nas aves, o diafragma muscular verdadeiro está ausente e os anéis cartilaginosos da traqueia são completos.'
      ],
      opts: [
        'I, II e IV estão corretas.',
        'I e II estão corretas.',
        'I, II e III estão corretas.',
        'II, III e IV estão corretas.'
      ],
      ok: 0,
      dicaErro: 'Avalie a lobação pulmonar comparada entre bovinos e equinos e distinga a função mecânica vs. hematose nos órgãos respiratórios aviários.',
      explicacaoOpcoes: [
        'Correta: I, II e IV estão exatas; III é falsa porque os sacos aéreos têm paredes finas e pouquíssima vascularização, NÃO realizando hematose (atuam como foles para manter fluxo unidirecional pelos parabrônquios paleopulmonares).',
        'Incorreta: omite a afirmativa IV, que também é verdadeira.',
        'Incorreta: inclui III (falsa) e omite IV (verdadeira).',
        'Incorreta: inclui III (falsa) e omite I (verdadeira).'
      ],
      exp: 'Sacos aéreos não realizam troca gasosa; eles funcionam como foles para manter fluxo unidirecional contínuo pelos parabrônquios paleopulmonares dos pulmões aviários.',
      src: { pdf: 'resp', page: 45, ext: 'König & Liebich' }
    },
    {
      id: 'mo17',
      sim: 2,
      mat: 'Respiratório',
      tipo: 'mc',
      q: 'Sobre a cavidade nasal e as cartilagens da laringe nos mamíferos domésticos, assinale a alternativa CORRETA:',
      opts: [
        'As conchas nasais etmoidais localizam-se no vestíbulo rostral e contêm o óstio do ducto nasolacrimal nos carnívoros e ungulados.',
        'O septo nasal é constituído por uma lâmina óssea contínua desde as narinas até as coanas, desprovida de componente cartilaginoso.',
        'Os seios paranasais são cavidades preenchidas por sangue venoso no interior das conchas ventrais para aquecer o ar inspirado.',
        'A laringe mamífera compõe-se pela cartilagem epiglótica, tireoide, cricoide e cartilagens aritenoides, unindo-se à traqueia.'
      ],
      ok: 3,
      dicaErro: 'Localize as regiões respiratória/olfatória da cavidade nasal, a composição do septo e as cartilagens que sustentam a laringe.',
      explicacaoOpcoes: [
        'Incorreta: as conchas etmoidais situam-se na região olfatória CAUDODORSAL da cavidade nasal; o óstio nasolacrimal abre-se rostralmente no vestíbulo nasal.',
        'Incorreta: o septo nasal possui três porções: membranosa (rostral), cartilaginosa (média) e óssea (caudal, placa perpendicular do etmoide e vômer).',
        'Incorreta: os seios paranasais são cavidades pneumáticas (contêm AR) no interior de ossos do crânio/face comunicando-se com a cavidade nasal.',
        'Correta: o esqueleto laríngeo dos mamíferos domésticos reúne a cartilagem epiglótica, a tireoide, a cricoide e o par de cartilagens aritenoides, ligando-se caudalmente à traqueia.'
      ],
      exp: 'A laringe mamífera reúne cartilagem epiglótica, tireoide, cricoide e aritenoides; os seios paranasais contêm ar e as conchas etmoidais ficam na região olfatória caudal.',
      src: { pdf: 'resp', page: 25, ext: 'NAV 6ª ed.' }
    },
    {
      id: 'mo18',
      sim: 2,
      mat: 'Digestório',
      tipo: 'topografia',
      contexto: 'Na estação prática de digestório aviário, o estômago foi aberto longitudinalmente. A câmara cranial apresenta parede delgada com papilas secretoras visíveis; logo após um istmo estreito, a câmara caudal exibe duas massas musculares espessas convergindo para centros tendíneos e um revestimento interno duro e amarelado-esverdeado.',
      q: 'Quais são, respectivamente, as duas câmaras descritas e como se denomina o revestimento interno resistente da câmara caudal?',
      opts: [
        'Inglúvio e proventrículo; revestimento por pregas ruminais endurecidas.',
        'Ventrículo (moela) e duodeno; revestimento pela linha margo plicatus.',
        'Proventrículo e ventrículo (moela); revestimento pela cutícula de coilina.',
        'Proventrículo e coprodeu; revestimento por células caliciformes mucoides.'
      ],
      ok: 2,
      dicaErro: 'Identifique a sequência anatômica dos dois compartimentos gástricos das aves (químico vs. mecânico) e a cutícula proteico-glicídica que protege o segundo.',
      explicacaoOpcoes: [
        'Incorreta: o inglúvio (papo) é uma dilatação do esôfago cervical para armazenamento, anterior ao proventrículo.',
        'Incorreta: margo plicatus é a crista divisória interna da mucosa do estômago dos equinos, não das aves.',
        'Correta: nas aves, o proventrículo é o estômago glandular cranial e o ventrículo (moela) é o estômago mecânico caudal revestido internamente pela cutícula secretada de coilina (complexo de proteínas e carboidratos).',
        'Incorreta: coprodeu é o primeiro compartimento da cloaca (final do intestino), não uma câmara gástrica.'
      ],
      exp: 'O estômago aviário divide-se em proventrículo (glandular cranial) e ventrículo/moela (muscular caudal), revestido pela resistente cutícula de coilina.',
      src: { pdf: 'dig2', page: 42 }
    },
    {
      id: 'mo19',
      sim: 2,
      mat: 'Digestório',
      tipo: 'caso',
      especie: 'Equino',
      contexto: 'Um cavalo com cólica por compactação é submetido a laparotomia exploratória. O cirurgião identifica na região pélvica o ponto em que o segmento ventral esquerdo do cólon maior, amplo e saculado, estreita-se abruptamente e dobra-se dorso-cranialmente para continuar em sentido cranial.',
      q: 'Qual estrutura anatômica específica representa esse ponto crítico de transição e qual segmento se continua imediatamente após ela?',
      opts: [
        'Flexura esternal, continuando-se imediatamente como cólon ventral direito.',
        'Flexura pélvica, continuando-se imediatamente como cólon dorsal esquerdo.',
        'Flexura diafragmática, continuando-se imediatamente como cólon descendente.',
        'Flexura central, continuando-se imediatamente como giros centrífugos.'
      ],
      ok: 1,
      dicaErro: 'Reconstrua a trajetória completa em ferradura dupla do cólon maior equino entre os planos ventral e dorsal.',
      explicacaoOpcoes: [
        'Incorreta: a flexura esternal liga o cólon ventral direito ao cólon ventral esquerdo cranialmente junto ao esterno.',
        'Correta: a flexura pélvica conecta o cólon ventral esquerdo (amplo, com haustros e tênias) ao cólon dorsal esquerdo (mais estreito e com retorno cranial), sendo o sítio clássico de compactação em equinos.',
        'Incorreta: a flexura diafragmática liga o cólon dorsal esquerdo ao cólon dorsal direito, que depois segue ao cólon transverso e descendente.',
        'Incorreta: flexura central e giros centrífugos pertencem ao cólon espiral de ruminantes e suínos, não do equino.'
      ],
      exp: 'A flexura pélvica marca a transição estreitada entre o cólon ventral esquerdo e o cólon dorsal esquerdo, predispondo o equino a compactações.',
      src: { pdf: 'dig3', page: 19 }
    },
    {
      id: 'mo20',
      sim: 2,
      mat: 'Urinário',
      tipo: 'mc',
      q: 'Sobre a anatomia comparada da bexiga e da uretra nos animais domésticos, assinale a alternativa CORRETA:',
      opts: [
        'Na fêmea doméstica, a uretra atravessa a parede vaginal em sentido oblíquo e abre-se ventralmente na junção entre a vagina e o vestíbulo.',
        'Os ureteres penetram perpendicularmente no ápice cranial da bexiga para facilitar o retorno da urina durante a contração do músculo detrusor.',
        'A vesícula urinária é sustentada pelo ligamento esternovesical ventral e revestida internamente por epitélio pseudoestratificado ciliado.',
        'No cão macho, a uretra peniana é envolvida pela próstata e atua na condução restrita da urina sem passagem de secreções seminais.'
      ],
      ok: 0,
      dicaErro: 'Verifique a relação topográfica entre uretra e trato genital feminino, a inserção dos ureteres e os segmentos da uretra masculina.',
      explicacaoOpcoes: [
        'Correta: a uretra feminina transporta apenas urina, segue ventralmente ao trato genital e abre-se no óstio uretral externo na junção vaginovestibular.',
        'Incorreta: os ureteres entram na face dorsolateral próxima ao colo (não no ápice cranial) e percorrem trajeto OBLÍQUO intramural para impedir refluxo.',
        'Incorreta: a bexiga é sustentada pelos ligamentos laterais e mediano (pregas peritoneais) e revestida por epitélio de transição (urotélio), não ciliado.',
        'Incorreta: no macho a uretra conduz urina e sêmen/secreções, e a próstata envolve a porção proximal da uretra PÉLVICA, não a peniana.'
      ],
      exp: 'A uretra feminina abre-se ventralmente na junção entre vagina e vestíbulo (óstio externo da uretra), conduzindo apenas urina.',
      src: { pdf: 'uri_macro', page: 32 }
    },
    {
      id: 'mo21',
      sim: 2,
      mat: 'Genital Feminino',
      tipo: 'vf',
      q: 'Analise as proposições referentes aos folículos ovarianos, ligamentos e glândula mamária das fêmeas domésticas:',
      afirmacoes: [
        'O ligamento largo do útero é subdividido conforme o órgão que suspende em mesovário, mesossalpinge e mesométrio.',
        'No folículo ovariano terciário (antral maduro), observam-se antro desenvolvido, cúmulo oóforo, coroa radiada e teca diferenciada em interna e externa.',
        'A fertilização dos oócitos ocorre habitualmente na luz da cérvix uterina, após a captação pelo infundíbulo.',
        'A glândula mamária possui alvéolos secretores envolvidos por células mioepiteliais contráteis que auxiliam na ejeção do leite.'
      ],
      opts: [
        'Apenas I e IV estão corretas.',
        'Apenas I, II e III estão corretas.',
        'Apenas II, III e IV estão corretas.',
        'Apenas I, II e IV estão corretas.'
      ],
      ok: 3,
      dicaErro: 'Avalie a composição do ligamento largo, a morfologia do folículo maduro e o sítio anatômico onde ocorre a fertilização.',
      explicacaoOpcoes: [
        'Incorreta: omite a afirmativa II, que também está correta.',
        'Incorreta: inclui III (falsa) e omite IV (verdadeira).',
        'Incorreta: inclui III (falsa) e omite I (verdadeira).',
        'Correta: I, II e IV estão corretas; III é falsa porque a fertilização ocorre normalmente na AMPOLA da tuba uterina, não na cérvix.'
      ],
      exp: 'A fecundação ocorre na tuba uterina (ampola), nunca na cérvix; mesovário/mesossalpinge/mesométrio, folículo terciário/antral e células mioepiteliais mamárias estão corretos.',
      src: { pdf: 'gen_fem', page: 8 }
    },
    {
      id: 'mo22',
      sim: 2,
      mat: 'Genital Feminino',
      tipo: 'caso',
      especie: 'Vaca',
      contexto: 'Após um parto distócico em uma vaca Nelore, ocorre retenção das membranas fetais por mais de 18 horas. O veterinário explica ao proprietário que os pontos de ancoragem entre a placenta fetal e a mucosa uterina permanecem aderidos.',
      q: 'Quais estruturas maternas e fetais compõem esses pontos de adesão característicos da placenta dos ruminantes?',
      opts: [
        'Vilosidades difusas com microcotilédones ou pregas glandulares por todo o corpo.',
        'Carúnculas endometriais aglandulares unidas aos cotilédones fetais (placentomas).',
        'Zonária endoteliocorial contínua formada pela fusão das dobras longitudinais.',
        'Glândulas vestibulares cervicais aderidas ao alantoide na junção vaginovestibular.'
      ],
      ok: 1,
      dicaErro: 'Diferencie o tipo de placentação encontrado nos ruminantes daquele observado em equídeos, suínos e carnívoros.',
      explicacaoOpcoes: [
        'Incorreta: placenta difusa ocorre na égua (com microcotilédones) e na porca (com pregas endometriais), sem carúnculas.',
        'Correta: na vaca, as 80–120 carúnculas endometriais permanentes unem-se aos cotilédones fetais formando os placentomas (placenta cotiledonária).',
        'Incorreta: placenta zonária endoteliocorial em cinturão ocorre em carnívoros (cadela e gata), não em bovinos.',
        'Incorreta: glândulas vestibulares ficam no vestíbulo da vagina para lubrificação e não participam da placentação.'
      ],
      exp: 'Na placenta cotiledonária bovina, a união entre carúnculas maternas (endométrio) e cotilédones fetais (corioalantoide) forma os placentomas.',
      src: { pdf: 'gen_fem', page: 17 }
    },
    {
      id: 'mo23',
      sim: 2,
      mat: 'Genital Masculino',
      tipo: 'caso',
      especie: 'Gato',
      contexto: 'Um gato macho adulto não castrado é atendido com obstrução uretral recorrente por tampão mucoso/cristalino. Ao revisar a anatomia urogenital pélvica para uretrostomia e avaliação ultrassonográfica, o estudante verifica o perfil de glândulas acessórias do felino.',
      q: 'Segundo a anatomia comparada padrão (NAV / König & Liebich), qual conjunto de glândulas acessórias está bem desenvolvido no gato e qual está ausente nessa espécie?',
      opts: [
        'Possui próstata e glândulas bulbouretrais grandes; ausentes as glândulas vesiculares.',
        'Possui vesiculares e bulbouretrais; ausentes a próstata e os ductos deferentes.',
        'Possui apenas próstata bilobada; ausentes glândulas vesiculares e bulbouretrais.',
        'Possui conjunto completo com vesiculares maciças, próstata e bulbouretrais longas.'
      ],
      ok: 0,
      dicaErro: 'Compare os dois carnívoros domésticos entre si e em relação aos grandes ungulados quanto às glândulas anexas da uretra pélvica.',
      explicacaoOpcoes: [
        'Correta: o gato possui próstata (envolvendo dorso-lateralmente a uretra pélvica) e glândulas bulbouretrais desenvolvidas, carecendo de glândulas vesiculares (e sem ampola desenvolvida segundo a anatomia comparada padrão).',
        'Incorreta: todos os mamíferos domésticos machos possuem próstata e ductos deferentes; no gato faltam as glândulas vesiculares.',
        'Incorreta: a ausência conjunta de bulbouretrais e vesiculares descreve o cão, enquanto o gato possui bulbouretrais bem desenvolvidas.',
        'Incorreta: conjunto completo de glândulas vesiculares, próstata, bulbouretrais e ampolas ocorre em garanhão, touro e pequenos ruminantes (e o varrão não tem ampola).'
      ],
      exp: 'O gato possui próstata e glândulas bulbouretrais, diferenciando-se do cão (sem bulbouretrais) e dos ruminantes/equinos (que possuem também glândulas vesiculares).',
      src: { pdf: 'gen_masc', page: 43, ext: 'NAV 6ª ed.; König & Liebich' }
    },
    {
      id: 'mo24',
      sim: 2,
      mat: 'Olhos e Orelha',
      tipo: 'mc',
      q: 'Sobre as estruturas do bulbo do olho e seus anexos nos animais domésticos, assinale a alternativa CORRETA:',
      opts: [
        'A córnea é uma continuação posterior opaca da coroide, ricamente vascularizada para nutrir diretamente os cones e bastonetes.',
        'As secreções aquosas produzidas pela glândula lacrimal principal são suficientes para impedir a evaporação do filme lacrimal.',
        'Os bastonetes da retina são responsáveis principalmente pela visão diurna em cores por discriminarem comprimentos de onda.',
        'O humor aquoso preenche as câmaras anterior e posterior, sendo produzido pelo epitélio ciliar não pigmentado dos processos ciliares.'
      ],
      ok: 3,
      dicaErro: 'Distinga a composição da túnica fibrosa vs. úvea, o papel de cada fotorreceptor e as camadas do filme lacrimal.',
      explicacaoOpcoes: [
        'Incorreta: a córnea é a continuação ANTERIOR transparente da ESCLERA (túnica fibrosa) e é AVASCULAR (nutrida pelo humor aquoso e filme lacrimal).',
        'Incorreta: quem retarda a evaporação da lágrima formando a camada oleosa superficial são as secreções LIPÍDICAS das glândulas tarsais (meibomianas) das pálpebras.',
        'Incorreta: bastonetes são altamente sensíveis à luz (visão escotópica), mas NÃO distinguem cores; quem distingue cores são os CONES.',
        'Correta: o epitélio ciliar não pigmentado dos processos ciliares (corpo ciliar) produz o humor aquoso na câmara posterior, fluindo pela pupila para a câmara anterior.'
      ],
      exp: 'O corpo ciliar (epitélio não pigmentado) produz o humor aquoso (câmaras anterior e posterior) e acomoda a lente; cones dão visão em cores e glândulas meibomianas reduzem a evaporação lacrimal.',
      src: { pdf: 'olhos', page: 7, ext: 'Dyce' }
    },

    // ==================== SIMULADO 3 (mo25–mo36) ====================
    {
      id: 'mo25',
      sim: 3,
      mat: 'Histologia',
      tipo: 'mc',
      q: 'Um estudante compara epitélios estratificados e simples em diferentes sistemas orgânicos. Assinale a associação CORRETA entre órgão, tipo de epitélio de revestimento e função principal:',
      opts: [
        'Epiderme: epitélio simples pavimentoso queratinizado, voltado à absorção rápida de gases.',
        'Vasos sanguíneos (endotélio): epitélio pseudoestratificado cúbico, especializado em filtração de urina.',
        'Mucosa oral/esofágica de carnívoros: epitélio estratificado pavimentoso não queratinizado protetor.',
        'Cavidade peritoneal (mesotélio): epitélio estratificado de transição, impedindo ruptura durante distensão.'
      ],
      ok: 2,
      dicaErro: 'Observe a correspondência entre resistência mecânica ao atrito, troca/transporte em paredes finas e as camadas celulares reais de cada tecido.',
      explicacaoOpcoes: [
        'Incorreta: a epiderme é revestida por epitélio ESTRATIFICADO pavimentoso queratinizado (proteção e barreira contra perda de água).',
        'Incorreta: o endotélio é epitélio SIMPLES PAVIMENTOSO (uma camada achatada), não pseudoestratificado cúbico.',
        'Correta: boca e esôfago de carnívoros (assim como vagina e zona cutânea não queratinizada do canal anal) possuem epitélio estratificado pavimentoso não queratinizado (em ruminantes o esôfago costuma ser queratinizado).',
        'Incorreta: o mesotélio das cavidades serosas é epitélio SIMPLES PAVIMENTOSO; o epitélio de transição (urotélio) pertence às vias urinárias.'
      ],
      exp: 'Boca e esôfago de carnívoros possuem epitélio estratificado pavimentoso não queratinizado; endotélio e mesotélio são simples pavimentosos.',
      src: { pdf: 'histo', page: 13 }
    },
    {
      id: 'mo26',
      sim: 3,
      mat: 'Cardiovascular',
      tipo: 'caso',
      especie: 'Bovino',
      contexto: 'Durante estudo angiográfico comparativo, um residente acompanha o trajeto do sangue oxigenado que deixa o ventrículo esquerdo de um bovino em direção à cabeça, ao pescoço e aos membros torácicos.',
      q: 'Qual padrão de ramificação do arco aórtico deve ser observado nessa espécie até a origem das artérias carótidas comuns?',
      opts: [
        'O arco aórtico origina o tronco braquicefálico e, separadamente, a artéria subclávia esquerda.',
        'O arco aórtico origina um único tronco braquicefálico que emite as subclávias e continua como tronco bicarótico.',
        'O arco aórtico origina quatro ramos individuais independentes para membros torácicos e cabeça.',
        'O arco aórtico origina primeiro o tronco bicarótico, que depois emite a artéria axilar direita.'
      ],
      ok: 1,
      dicaErro: 'Compare como as artérias subclávia esquerda e carótidas comuns se originam nos ruminantes e equinos em comparação aos carnívoros.',
      explicacaoOpcoes: [
        'Incorreta: esse padrão com dois vasos diretos no arco aórtico (tronco braquicefálico + subclávia esquerda separada) ocorre nos CARNÍVOROS (e com tronco bicarótico nos suínos).',
        'Correta: em ruminantes e equinos emerge um único vaso do arco aórtico — o tronco braquicefálico — que emite as subclávias esquerda e direita e segue como tronco bicarótico até as carótidas comuns.',
        'Incorreta: nenhuma espécie doméstica mamífera origina quatro vasos separados diretamente do arco aórtico.',
        'Incorreta: a artéria axilar é continuação da artéria subclávia ao deixar a cavidade torácica, nunca ramo direto do tronco bicarótico.'
      ],
      exp: 'Em equinos e ruminantes, o tronco braquicefálico é o único ramo direto do arco aórtico, emitindo as subclávias e o tronco bicarótico.',
      src: { pdf: 'cardio', page: 6, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    },
    {
      id: 'mo27',
      sim: 3,
      mat: 'Respiratório',
      tipo: 'vf',
      q: 'Analise as afirmativas sobre a morfologia da cavidade nasal e da porção respiratória pulmonar nos animais domésticos:',
      afirmacoes: [
        'As conchas nasais são projeções ósseas enroladas revestidas por mucosa (derivadas do etmoide, maxila e osso conchal ventral) que ampliam o aquecimento do ar.',
        'Entre as conchas nasais formam-se os meatos dorsal, médio e ventral, que convergem medialmente junto ao septo no meato nasal comum.',
        'As conchas etmoidais situam-se na região olfatória da cavidade nasal, sendo pouco desenvolvidas em cães em comparação aos equinos.',
        'Nos carnívoros, a porção respiratória microscópica inicia-se nos bronquíolos respiratórios, prosseguindo por ductos alveolares, sacos alveolares e alvéolos.'
      ],
      opts: [
        'I, II e III estão corretas.',
        'I e II estão corretas.',
        'II, III e IV estão corretas.',
        'I, II e IV estão corretas.'
      ],
      ok: 3,
      dicaErro: 'Verifique a organização dos meatos nasais, a extensão das conchas etmoidais em espécies macrossomáticas e os segmentos da porção respiratória pulmonar.',
      explicacaoOpcoes: [
        'Incorreta: inclui III (falsa) e omite IV (verdadeira).',
        'Incorreta: omite IV, que também é verdadeira para carnívoros (em algumas espécies sem bronquíolos respiratórios desenvolvidos a troca começa nos ductos alveolares).',
        'Incorreta: inclui III (falsa) e omite I (verdadeira).',
        'Correta: I, II e IV são verdadeiras; III é falsa porque as conchas etmoidais são extraordinariamente desenvolvidas em cães (espécie macrossomática com intensa olfação).'
      ],
      exp: 'Conchas etmoidais são muito desenvolvidas em cães; meatos nasais e a porção respiratória com bronquíolos respiratórios em carnívoros estão corretos.',
      src: { pdf: 'resp', page: 16, ext: 'König & Liebich' }
    },
    {
      id: 'mo28',
      sim: 3,
      mat: 'Digestório',
      tipo: 'mc',
      q: 'Sobre as glândulas anexas e a histologia do tubo digestório dos mamíferos domésticos, assinale a alternativa CORRETA:',
      opts: [
        'No intestino grosso há redução acentuada das células caliciformes e predomínio de vilosidades longas para absorção de aminoácidos.',
        'O sistema porta hepático drena nutrientes intestinais e o sangue esplênico para os sinusoides hepáticos.',
        'O pâncreas atua como glândula exócrina simples que lança bile e enzimas proteolíticas na papila duodenal menor.',
        'Entre as espécies domésticas, o cão possui vesícula biliar, estando ela ausente em bovinos, suínos, equinos e galináceos.'
      ],
      ok: 1,
      dicaErro: 'Compare a histologia do intestino grosso versus delgado e revise a composição vascular da veia porta e a função exócrina/endócrina das glândulas anexas.',
      explicacaoOpcoes: [
        'Incorreta: o intestino grosso NÃO possui vilosidades (ao contrário do delgado) e tem ABUNDÂNCIA de células caliciformes produtoras de muco para lubrificar a massa fecal.',
        'Correta: a veia porta recebe afluentes como as veias mesentérica cranial, esplênica, gástricas e pancreaticoduodenal, ramificando-se no fígado até os sinusoides hepáticos.',
        'Incorreta: o pâncreas é uma glândula MISTA (exócrina e endócrina — ilhotas pancreáticas) e NÃO produz bile (produzida pelos hepatócitos).',
        'Incorreta: bovinos, suínos, cães, gatos e galináceos possuem vesícula biliar; ela está ausente no equino (e em psitacídeos/avestruzes).'
      ],
      exp: 'O sistema porta hepático conduz o sangue drenado de intestino, baço, pâncreas e estômago para ramificação intra-hepática até os sinusoides.',
      src: { pdf: 'dig3', page: 44 }
    },
    {
      id: 'mo29',
      sim: 3,
      mat: 'Digestório',
      tipo: 'topografia',
      contexto: 'Na aula prática de fígado comparado, você segura uma peça muito compacta, sem subdivisões em lobos laterais e mediais à esquerda ou à direita, apresentando na face visceral nítidas impressões reticular, omasal e abomasal, além de vesícula biliar e processo caudado.',
      q: 'A qual espécie pertence essa peça hepática e como se diferencia o fígado do equino quanto à lobação esquerda e vesícula biliar?',
      opts: [
        'Equino; o bovino também tem lobo esquerdo bipartido e sem vesícula biliar visível.',
        'Suíno; o canino também apresenta lobo esquerdo bipartido, mas sem vesícula biliar.',
        'Bovino; o equino tem lobo esquerdo bipartido, porém sem vesícula biliar.',
        'Canino; o suíno também apresenta lobo esquerdo bipartido, mas sem vesícula biliar.'
      ],
      ok: 2,
      dicaErro: 'Cruze as impressões viscerais dos órgãos vizinhos na peça com a presença ou ausência de vesícula biliar e o padrão de lobação entre herbívoros.',
      explicacaoOpcoes: [
        'Incorreta: inverteu as espécies; o equino não possui vesícula biliar nem impressões de omaso/retículo/abomaso.',
        'Incorreta: tanto o suíno quanto o canino possuem fígados profundamente lobados e ambos possuem vesícula biliar.',
        'Correta: o fígado bovino é compacto (sem subdivisões em medial/lateral), com impressões dos pré-estômagos/abomaso e vesícula biliar; o equino tem lobo esquerdo dividido em lateral/medial e direito indiviso, sem vesícula biliar.',
        'Incorreta: o canino tem 6 lobos profundamente fissurados e possui vesícula biliar.'
      ],
      exp: 'Fígado compacto + impressões reticular/omasal/abomasal + vesícula biliar = bovino; o equino apresenta lobo esquerdo dividido e direito indiviso, sem vesícula biliar.',
      src: { pdf: 'dig3', page: 35, ext: 'König & Liebich' }
    },
    {
      id: 'mo30',
      sim: 3,
      mat: 'Urinário',
      tipo: 'caso',
      especie: 'Canino',
      contexto: 'Um cão com doença renal crônica avançada desenvolve anemia arregenerativa e hipertensão arterial sistêmica. Nos exames de imagem, os rins estão diminuídos e a cápsula fibrosa adere firmemente ao parênquima cortical na avaliação anatomopatológica.',
      q: 'Quais funções endócrinas renais explicam a anemia e a alteração pressórica, e por que a cápsula aderiu ao parênquima?',
      opts: [
        'Destruição da pelve renal e dos recessos terminais polares; o epitélio pavimentoso parietal substitui o estroma.',
        'Excesso de secreção de vitamina D3 pelas células da mácula densa; o aumento de gordura perirrenal adere a cápsula.',
        'Obstrução dos cálices renais menores do cão; a urina acumulada na crista dissolve a cápsula fibrosa.',
        'Menor produção de eritropoietina e ativação do eixo renina-angiotensina; a fibrose patológica adere a cápsula.'
      ],
      ok: 3,
      dicaErro: 'Relacione os dois mediadores humorais produzidos pelo rim (medula óssea e tônus vascular) e o comportamento da cápsula fibrosa em rins normais vs. fibróticos.',
      explicacaoOpcoes: [
        'Incorreta: recessos terminais polares alongados ocorrem no equino (no cão há recessos pélvicos curtos ao redor da crista).',
        'Incorreta: mácula densa não secreta vitamina D3 (o rim participa da ativação da vitamina D3 para metabolismo ósseo/cálcio), e gordura perirrenal é externa à cápsula.',
        'Incorreta: cães têm rim unipiramidal e NÃO possuem cálices renais menores.',
        'Correta: o rim produz eritropoietina (sua falta gera anemia na DRC) e renina nas células justaglomerulares (regulação da PA); em rins doentes com fibrose, a cápsula fibrosa deixa de se destacar facilmente e adere ao córtex.'
      ],
      exp: 'O rim atua na eritropoiese (eritropoietina) e pressão arterial (renina); a aderência da cápsula fibrosa ao córtex indica alteração tecidual/fibrose crônica.',
      src: { pdf: 'uri_macro', page: 16 }
    },
    {
      id: 'mo31',
      sim: 3,
      mat: 'Urinário',
      tipo: 'vf',
      q: 'Julgue as afirmações sobre a arquitetura comparada dos rins e das vias urinárias nos animais domésticos:',
      afirmacoes: [
        'Cães, gatos e equinos apresentam rins unipiramidais nos quais a fusão medular forma uma crista renal comum, sem cálices verdadeiros.',
        'Segundo as estimativas didáticas comparadas por espécie, a ordem crescente aproximada de néfrons por rim é: gato < cão < suíno < bovino.',
        'A pelve renal do equino possui uma cavidade central da qual partem dois grandes recessos terminais voltados aos polos cranial e caudal.',
        'No rim bovino, os cálices maiores confluem para uma ampla pelve renal dilatada no hilo antes de continuar como ureter.'
      ],
      opts: [
        'I e III estão corretas.',
        'I, II e IV estão corretas.',
        'I, II e III estão corretas.',
        'II, III e IV estão corretas.'
      ],
      ok: 2,
      dicaErro: 'Compare a arquitetura coletora terminal no hilo renal das espécies unipiramidais e multipiramidais, bem como as estimativas comparadas de néfrons.',
      explicacaoOpcoes: [
        'Incorreta: omite a afirmativa II, que corresponde às estimativas didáticas do material da disciplina.',
        'Incorreta: inclui IV (falsa) e omite III (verdadeira).',
        'Correta: I, II e III estão corretas (estimativas do slide: gato ~200 mil, cão ~500 mil, suíno ~1,25 milhão, bovino ~4 milhões de néfrons/rim; pelve equina com recessos terminais); IV é falsa porque o bovino NÃO possui pelve renal (os cálices maiores convergem diretamente no ureter).',
        'Incorreta: inclui IV (falsa) e omite I (verdadeira).'
      ],
      exp: 'O bovino possui cálices menores e maiores sem pelve renal; os itens sobre rins unipiramidais, recessos terminais equinos e estimativas comparadas de néfrons estão corretos.',
      src: { pdf: 'uri_macro', page: 20 }
    },
    {
      id: 'mo32',
      sim: 3,
      mat: 'Genital Feminino',
      tipo: 'mc',
      q: 'Sobre o sistema genital feminino e a morfologia comparada do útero, vagina e vestíbulo, assinale a alternativa CORRETA:',
      opts: [
        'O vestíbulo da vagina corresponde à porção cranial do canal copulatório, estendendo-se do óstio uterino externo até o óstio externo da uretra.',
        'Na égua, o útero destaca-se pelo corpo amplo e bem desenvolvido, com cornos curtos elevados dorsalmente.',
        'O miométrio é o revestimento mucoso interno do útero que contém as glândulas endometriais e as carúnculas permanentes dos ruminantes.',
        'Os ovários da vaca localizam-se cranioventralmente às asas dos ílios na quinta vértebra lombar, mantendo formato reniforme e fossa de ovulação.'
      ],
      ok: 1,
      dicaErro: 'Separe os limites anatômicos da porção urinária/genital do canal copulatório, as túnicas da parede uterina e as particularidades entre vaca e égua.',
      explicacaoOpcoes: [
        'Incorreta: a porção cranial (entre óstio uterino externo e óstio externo da uretra) é a VAGINA; o vestíbulo é a porção CAUDAL comum aos tratos urinário e genital.',
        'Correta: o útero da égua (bicornuado de corpo amplo) possui corpo desenvolvido e cornos relativamente curtos que se elevam dorsalmente, com colo comparativamente pequeno.',
        'Incorreta: o revestimento interno glandular (com carúnculas em ruminantes) é o ENDOMÉTRIO; o miométrio é a camada muscular intermediária.',
        'Incorreta: essa descrição topográfica e reniforme com fossa de ovulação pertence à ÉGUA, enquanto na vaca os ovários são ovoides e próximos à parede ventral/pélvica.'
      ],
      exp: 'A égua apresenta útero bicornuado com corpo amplo e cornos relativamente curtos; o vestíbulo é caudal ao óstio uretral externo e as carúnculas ficam no endométrio.',
      src: { pdf: 'gen_fem', page: 15, ext: 'König & Liebich' }
    },
    {
      id: 'mo33',
      sim: 3,
      mat: 'Genital Masculino',
      tipo: 'topografia',
      contexto: 'Na dissecação da região inguinal e do escroto de um ruminante, o aluno secciona os envoltórios da bolsa testicular de fora para dentro e encontra uma túnica de fibras musculares lisas subcutâneas, uma faixa de músculo estriado estendendo-se ao longo do cordão espermático, duas lâminas serosas e uma cápsula fibrosa branca espessa que emite septos convergindo centralmente.',
      q: 'Qual sequência de fora para dentro representa essas camadas e qual estrutura central é formada pela convergência dos septos da cápsula fibrosa?',
      opts: [
        'Dartos → m. cremaster → túnica vaginal (parietal/visceral) → albugínea; forma o mediastino testicular.',
        'M. cremaster → túnica albugínea → túnica dartos → túnica vaginal visceral; forma o plexo pampiniforme.',
        'Túnica vaginal visceral → túnica dartos → m. cremaster → túnica vaginal parietal; forma o epidídimo.',
        'Túnica dartos → túnica vaginal visceral → túnica albugínea → m. cremaster; forma os túbulos seminíferos retos.'
      ],
      ok: 0,
      dicaErro: 'Ordene as túnicas partindo do subcutâneo escrotal em direção à serosa celômica evaginada e à cápsula própria do parênquima testicular.',
      explicacaoOpcoes: [
        'Correta: de fora para dentro encontram-se pele → túnica dartos → fáscia espermática externa → m. cremaster → fáscia espermática interna → lâmina parietal e visceral da túnica vaginal → túnica albugínea (cujos septos convergem no mediastino testicular).',
        'Incorreta: inverteu a ordem anatômica das camadas e atribuiu à túnica vaginal visceral a formação do plexo pampiniforme (que é venoso).',
        'Incorreta: a túnica vaginal visceral é a serosa mais interna colada à albugínea, nunca mais superficial que a túnica dartos.',
        'Incorreta: o m. cremaster fica externo à lâmina parietal da túnica vaginal, não internamente à albugínea.'
      ],
      exp: 'Os envoltórios seguem da túnica dartos (subcutânea) ao m. cremaster, às lâminas parietal e visceral da túnica vaginal e à túnica albugínea, cujos septos formam o mediastino testicular.',
      src: { pdf: 'gen_masc', page: 23 }
    },
    {
      id: 'mo34',
      sim: 3,
      mat: 'Genital Masculino',
      tipo: 'mc',
      q: 'Quanto à morfologia comparada do pênis e das glândulas acessórias entre as espécies domésticas, assinale a alternativa CORRETA:',
      opts: [
        'No touro e no carneiro, o pênis é musculocavernoso, aumentando marcadamente de diâmetro durante a ereção sem apresentar flexura sigmoide.',
        'No varrão, o ducto deferente termina em uma ampola glandular muito calibrosa, associada à ausência de glândulas vesiculares.',
        'No garanhão, o pênis fibroelástico possui flexura sigmoide e apresenta apenas próstata e glândulas bulbouretrais como glândulas acessórias.',
        'Nos cães, o pênis é musculocavernoso com osso peniano e bulbo da glande, estando ausentes as glândulas vesiculares e bulbouretrais.'
      ],
      ok: 3,
      dicaErro: 'Cruze o tipo histoanatômico de pênis (ereção por ingurgitamento vs. retificação da flexura) com o perfil glandular acessório de cada espécie.',
      explicacaoOpcoes: [
        'Incorreta: touro e carneiro têm pênis FIBROELÁSTICO com flexura sigmoide (a ereção ocorre por retificação da flexura, sem grande aumento de diâmetro).',
        'Incorreta: no suíno ocorre o oposto — a ampola do ducto deferente é AUSENTE e as glândulas vesiculares são maciças.',
        'Incorreta: o garanhão possui pênis MUSCULOCAVERNOSO (sem flexura sigmoide) e possui o conjunto completo das quatro glândulas acessórias.',
        'Correta: o cão possui pênis musculocavernoso (com osso peniano — os penis — e bulbus glandis) e carece de glândulas vesiculares e bulbouretrais (apresentando próstata volumosa e pequena ampola).'
      ],
      exp: 'Cães possuem pênis musculocavernoso (com osso peniano e bulbo da glande) e carecem de glândulas vesiculares e bulbouretrais.',
      src: { pdf: 'gen_masc', page: 43, ext: 'NAV 6ª ed.; König & Liebich' }
    },
    {
      id: 'mo35',
      sim: 3,
      mat: 'Olhos e Orelha',
      tipo: 'caso',
      especie: 'Canino',
      contexto: 'Um cão da raça Cocker Spaniel é atendido com otite externa crônica e dor intensa ao abrir a boca. Na otoscopia nota-se acúmulo de exsudato ceruminoso no conduto, ruptura da membrana timpânica e sinais sugestivos de comprometimento da cavidade timpânica e da bula timpânica.',
      q: 'Qual sequência anatômica conduz a vibração sonora desde o meato acústico externo até a orelha interna e onde se encontram as glândulas ceruminosas?',
      opts: [
        'Meato acústico externo (glândulas ceruminosas na derme cartilaginosa) → tímpano → martelo, bigorna, estribo → janela vestibular → cóclea.',
        'Pavilhão auricular → tuba auditiva (glândulas ceruminosas na parte óssea) → canais semicirculares → bula timpânica.',
        'Cartilagem escutiforme → janela vestibular → columela única (glândulas na mucosa timpânica) → labirinto ósseo coclear.',
        'Meato acústico externo → bolsas guturais (glândulas na parede medial) → mácula do utrículo → estribo.'
      ],
      ok: 0,
      dicaErro: 'Acompanhe o percurso anatômico da onda acústica pela orelha externa, cadeia ossicular média e janela membranosa de entrada ao labirinto.',
      explicacaoOpcoes: [
        'Correta: o meato acústico externo (partes cartilaginosa — com glândulas sebáceas e ceruminosas na derme — e óssea) leva o som ao tímpano, aos ossículos (martelo, bigorna, estribo) na cavidade timpânica e à janela vestibular (oval) rumo à cóclea.',
        'Incorreta: a tuba auditiva liga a orelha média à nasofaringe (equaliza pressão), não transmite vibração da orelha externa aos canais semicirculares.',
        'Incorreta: columela é o ossículo único das AVES; mamíferos possuem martelo, bigorna e estribo.',
        'Incorreta: cães não possuem bolsas guturais (típicas de equídeos), e a mácula do utrículo é receptora de equilíbrio, não via sonora primária.'
      ],
      exp: 'O meato acústico externo conduz as ondas até o tímpano, martelo-bigorna-estribo, janela vestibular (oval) e cóclea; suas glândulas ceruminosas situam-se na derme da porção cartilaginosa.',
      src: { pdf: 'orelha', page: 5, ext: 'König & Liebich' }
    },
    {
      id: 'mo36',
      sim: 3,
      mat: 'Olhos e Orelha',
      tipo: 'vf',
      q: 'Avalie as afirmativas sobre a anatomia do bulbo do olho e dos anexos oculares nos animais domésticos:',
      afirmacoes: [
        'A túnica vascular (úvea) é constituída pela coroide, pelo corpo ciliar (acomodação da lente e humor aquoso) e pela íris (delimita a pupila).',
        'O músculo retrator do bulbo está presente entre os músculos extrínsecos do olho nos animais domésticos, além dos quatro retos e dois oblíquos.',
        'O tapetum lucidum encontra-se na túnica fibrosa anterior de todos os mamíferos domésticos, incluindo cães, bovinos e suínos.',
        'Na retina visual, os cones permitem distinguir cores (comprimentos de onda), enquanto os bastonetes têm alta sensibilidade à luz sem visão cromática.'
      ],
      opts: [
        'I, II e IV estão corretas.',
        'I e IV estão corretas.',
        'I, II e III estão corretas.',
        'II, III e IV estão corretas.'
      ],
      ok: 0,
      dicaErro: 'Revise as túnicas do bulbo do olho, a musculatura extrínseca ocular e a distribuição anatômica e por espécie do tapete lúcido.',
      explicacaoOpcoes: [
        'Correta: I, II e IV estão exatas; III contém dois erros: o tapete lúcido coroideo fica na COROIDE (túnica vascular posterior, não fibrosa anterior) e é AUSENTE nos suínos (e na maioria das aves, embora exceções aviárias possuam tapete retiniano).',
        'Incorreta: omite a afirmativa II, pois o m. retrator do bulbo integra os músculos extrínsecos nos mamíferos domésticos.',
        'Incorreta: inclui III (falsa) e omite IV (verdadeira).',
        'Incorreta: inclui III (falsa) e omite I (verdadeira).'
      ],
      exp: 'O tapetum lucidum coroideo localiza-se na coroide (túnica vascular) e está ausente em suínos; úvea, m. retrator do bulbo e cones/bastonetes estão corretos.',
      src: { pdf: 'olhos', page: 3, ext: 'Dyce — Textbook of Veterinary Anatomy' }
    }
  ];

  // =========================================================================
  // DISSERTATIVAS (9 questões: 3 sim1, 3 sim2, 3 sim3), 4 itens A–D cada
  // =========================================================================
  const DISSERTATIVAS = [
    // ==================== SIMULADO 1 (md1, md2, md3) ====================
    {
      id: 'md1',
      sim: 1,
      mat: 'Cardiovascular',
      titulo: 'Anatomia Comparada do Coração, Pericárdio e Grandes Vasos',
      enunciado: 'Durante uma aula prática comparativa de anatomia cardiovascular entre um cão, um equino e um bovino, o médico-veterinário precisa diferenciar as faces cardíacas, os ligamentos pericárdicos, a irrigação coronariana e a ramificação do arco aórtico.',
      src: { pdf: 'prat_drc', page: 30, ext: 'NAV 6ª ed.; Dyce' },
      itens: [
        {
          letra: 'A',
          pergunta: 'Diferencie a face auricular (esquerda) da face atrial (direita) do coração quanto aos sulcos interventriculares e grandes vasos visíveis.',
          espelho: 'A face auricular (esquerda) exibe as pontas das aurículas, o cone arterial dando origem ao tronco pulmonar (além da raiz da aorta encoberta em parte) e o sulco interventricular paraconal (que aloja o ramo interventricular paraconal da a. coronária esquerda). A face atrial (direita) exibe o átrio direito com a chegada das veias cavas cranial e caudal, as veias pulmonares no átrio esquerdo, o seio coronário e o sulco interventricular subsinuoso.',
          criterios: [
            'Associou a face auricular (esquerda) às aurículas, cone arterial/tronco pulmonar e sulco interventricular paraconal',
            'Associou a face atrial (direita) às veias cavas/pulmonares, seio coronário e sulco interventricular subsinuoso'
          ]
        },
        {
          letra: 'B',
          pergunta: 'Explique onde nascem as artérias coronárias direita e esquerda e como varia tipicamente a origem do ramo interventricular subsinuoso (dominância coronariana) entre cães, ruminantes, equinos e suínos.',
          espelho: 'A artéria coronária esquerda origina-se no seio aórtico esquerdo e a artéria coronária direita no seio aórtico direito, logo acima das válvulas semilunares da valva aórtica. No padrão predominante de cães e ruminantes há dominância esquerda, de modo que o ramo interventricular subsinuoso origina-se do ramo circunflexo da coronária esquerda. Em equinos e suínos predomina a dominância direita, originando-se tipicamente o ramo subsinuoso da artéria coronária direita (embora possam ocorrer variações anatômicas individuais).',
          criterios: [
            'Indicou a origem das coronárias nos seios aórticos esquerdo e direito',
            'Diferenciou o padrão predominante do ramo subsinuoso: coronária esquerda em cães/ruminantes vs. coronária direita em equinos/suínos (aceitando variantes anatômicas)'
          ]
        },
        {
          letra: 'C',
          pergunta: 'Compare os vasos que emergem diretamente do arco aórtico nos carnívoros com o padrão encontrado em equinos e ruminantes.',
          espelho: 'Nos carnívoros (cão), emergem usualmente dois vasos diretamente do arco aórtico: o tronco braquicefálico e a artéria subclávia esquerda, em geral sem tronco bicarótico (as artérias carótidas comuns nascem separadamente do tronco braquicefálico, podendo haver variantes raras de tronco bicarótico). Em equinos e ruminantes emerge um único vaso do arco aórtico, o tronco braquicefálico, que emite as artérias subclávias esquerda e direita e continua cranialmente como tronco bicarótico antes de bifurcar nas carótidas comuns.',
          criterios: [
            'Descreveu os carnívoros com dois vasos no arco aórtico (tronco braquicefálico + a. subclávia esquerda) e ausência habitual de tronco bicarótico',
            'Descreveu equinos e ruminantes com tronco braquicefálico único emitindo subclávias e tronco bicarótico'
          ]
        },
        {
          letra: 'D',
          pergunta: 'Cite as camadas do pericárdio e diferencie a fixação ligamentosa do pericárdio fibroso por espécie.',
          espelho: 'O coração é envolvido externamente pelo pericárdio fibroso e internamente pelo pericárdio seroso, dividido em lâmina parietal (aderida ao fibroso) e lâmina visceral ou epicárdio (aderida ao miocárdio), separadas pela cavidade pericárdica com líquido pericárdico. Em equinos e ruminantes, o pericárdio fibroso fixa-se ao esterno pelo ligamento esternopericárdico; em carnívoros fixa-se ao diafragma pelo ligamento frenopericárdico (suínos podem apresentar conexões esternais e diafragmáticas).',
          criterios: [
            'Listou pericárdio fibroso e pericárdio seroso (lâmina parietal e lâmina visceral/epicárdio)',
            'Diferenciou ligamento esternopericárdico (equinos e ruminantes) de ligamento frenopericárdico (carnívoros; suínos com fixação esternal/diafragmática)'
          ]
        }
      ]
    },
    {
      id: 'md2',
      sim: 1,
      mat: 'Respiratório',
      titulo: 'Anatomia Comparada Respiratória: Planos Nasais, Árvore Brônquica e Sistema Aviário',
      enunciado: 'Um veterinário atua em atendimento clínico misto (bovinos, suínos, equinos, cães e aves) e precisa dominar os marcos anatômicos respiratórios que impactam exames físicos, intubação anestésica e fisiologia respiratória.',
      src: { pdf: 'resp', page: 33, ext: 'Dyce — Textbook of Veterinary Anatomy' },
      itens: [
        {
          letra: 'A',
          pergunta: 'Nomeie e caracterize o plano nasal (NAV) ou o revestimento rostral em carnívoros, bovinos, suínos e equinos.',
          espelho: 'Carnívoros (e pequenos ruminantes): plano nasal (planum nasale, glabro, com filtro mediano evidente no cão). Bovinos: plano nasolabial (planum nasolabiale, amplo, estende-se até o lábio superior, mantido úmido por glândulas seromucosas subjacentes). Suínos: plano rostral (planum rostrale, disco achatado queratinizado adaptado para fuçar, sustentado internamente pelo osso rostral). Equinos: ausência de plano glandular glabro na NAV, exibindo pele pilosa fina contínua (chamada didaticamente de plano cutâneo nos roteiros da disciplina).',
          criterios: [
            'Nomeou corretamente plano nasal (carnívoros), plano nasolabial (bovinos), plano rostral (suínos) e pele pilosa fina / plano cutâneo (equinos)',
            'Associou o osso rostral aos suínos e as glândulas/umidade ao plano nasolabial bovino'
          ]
        },
        {
          letra: 'B',
          pergunta: 'Explique o que é o brônquio traqueal, em quais espécies domésticas está presente e qual o risco clínico durante uma intubação orotraqueal profunda.',
          espelho: 'O brônquio traqueal é um brônquio acessório que emerge diretamente da parede lateral direita da traqueia, cranialmente à carina/bifurcação, para ventilar especificamente o lobo pulmonar cranial direito. Está presente em ruminantes e suínos (ausente em carnívoros e equinos). Se o tubo endotraqueal ou seu balonete ultrapassar/ocluir o óstio do brônquio traqueal, esse lobo fica excluído da ventilação, causando atelectasia e hipoventilação do lobo cranial direito.',
          criterios: [
            'Definiu origem (parede direita da traqueia cranial à carina) e função (ventilar lobo cranial direito)',
            'Citou presença em ruminantes e suínos (ausência em carnívoros/equinos) e mecanismo de oclusão do óstio/exclusão ventilatória na intubação profunda'
          ]
        },
        {
          letra: 'C',
          pergunta: 'Compare a lobação dos pulmões esquerdo e direito entre carnívoros, bovinos e equinos.',
          espelho: 'Em carnívoros e bovinos, o pulmão esquerdo possui 2 lobos (cranial — dividido em parte cranial e parte caudal — e caudal) e o direito possui 4 lobos (cranial, médio, caudal e acessório; nos bovinos o lobo cranial direito também se subdivide em parte cranial e caudal). Já no equino, o pulmão é liso e sem fissuras externas profundas, apresentando 2 lobos no pulmão esquerdo e apenas 3 no pulmão direito (cranial, caudal e acessório), pois o lobo médio direito está ausente.',
          criterios: [
            'Indicou 2 lobos esquerdos e 4 direitos em carnívoros e bovinos (destacando a subdivisão do lobo cranial direito nos bovinos)',
            'Destacou a ausência de lobo médio direito e de fissuras profundas no equino (2 esq / 3 dir)'
          ]
        },
        {
          letra: 'D',
          pergunta: 'Descreva as particularidades do aparelho respiratório das aves quanto à traqueia, siringe, sacos aéreos e mecânica respiratória sem diafragma.',
          espelho: 'Nas aves, a epiglote é ausente e a traqueia possui anéis cartilaginosos completos. Na maioria das aves, a vocalização ocorre na siringe, situada na bifurcação caudal da traqueia. Possuem tipicamente 9 sacos aéreos (4 pares e 1 clavicular ímpar), pouco vascularizados e sem troca gasosa, que atuam como foles compensando a ausência de diafragma muscular: a expansão da cavidade celomática movimenta o ar em fluxo contínuo e unidirecional pelos parabrônquios paleopulmonares tanto na inspiração quanto na expiração.',
          criterios: [
            'Citou anéis traqueais completos, ausência de epiglote e localização caudal da siringe na maioria das aves',
            'Explicou os 9 sacos aéreos típicos sem hematose (função de fole) garantindo fluxo unidirecional nos parabrônquios paleopulmonares sem diafragma'
          ]
        }
      ]
    },
    {
      id: 'md3',
      sim: 1,
      mat: 'Urinário',
      titulo: 'Anatomia Comparada Renal, Vias Excretoras e Mecanismo Antirrefluxo',
      enunciado: 'Na clínica de pequenos e grandes animais, variações anatômicas entre os rins das espécies domésticas orientam desde a palpação abdominal até exames ultrassonográficos e cirurgias urológicas.',
      src: { pdf: 'uri_macro', page: 15, ext: 'König & Liebich' },
      itens: [
        {
          letra: 'A',
          pergunta: 'Explique por que os rins são retroperitoneais e qual é a regra de posicionamento cranial/caudal entre rim direito e esquerdo nas espécies domésticas (citando a exceção).',
          espelho: 'Os rins são retroperitoneais porque se situam dorsalmente ao peritônio parietal, separados da cavidade abdominal por esse revestimento em sua face ventral (além da cápsula adiposa perirrenal). Em cães, gatos, equinos e ruminantes, o rim direito localiza-se mais cranialmente que o esquerdo, encaixando-se na impressão renal do lobo caudado do fígado. A exceção clássica é o suíno, cujos rins situam-se em posição quase simétrica (e no bovino o rúmen desloca o rim esquerdo para a direita da linha média).',
          criterios: [
            'Definiu a condição retroperitoneal (revestimento ventral pelo peritônio parietal)',
            'Citou rim direito mais cranial (impressão renal hepática) e identificou o suíno como exceção com rins quase simétricos'
          ]
        },
        {
          letra: 'B',
          pergunta: 'Compare a morfologia externa, a organização piramidal interna e o sistema coletor (pelve vs. cálices) entre cão, equino, suíno e bovino.',
          espelho: 'Cão: superfície lisa em feijão, unipiramidal (papilas fusionadas em crista renal contínua), pelve renal com recessos pélvicos, sem cálices. Equino: superfície lisa (rim direito em coração, esquerdo em feijão/pirâmide), unipiramidal (papilas fusionadas em crista renal), pelve renal com dois grandes recessos terminais voltados aos polos, sem cálices. Suíno: superfície lisa e achatada, multipiramidal/multipapilar (papilas individuais), COM cálices menores/maiores e COM pelve renal. Bovino: superfície lobada (cacho de uva), multipiramidal/multipapilar, COM cálices menores e maiores, mas SEM pelve renal.',
          criterios: [
            'Diferenciou unipiramidais com papilas fusionadas em crista renal e sem cálices (cão e equino, destacando recessos terminais do equino) de multipiramidais/multipapilares',
            'Contrastou suíno (liso externamente + pelve presente) e bovino (lobado externamente + pelve ausente)'
          ]
        },
        {
          letra: 'C',
          pergunta: 'Descreva a inserção ureteral na bexiga urinária que impede o refluxo vesicoureteral e defina o trígono vesical.',
          espelho: 'O ureter penetra na face dorsolateral da bexiga em sentido oblíquo e percorre um trajeto intramural entre a túnica muscular (m. detrusor) e a mucosa antes de abrir-se no lúmen; à medida que a bexiga se distende com urina, a pressão intravesical comprime esse túnel intramural, fechando-o como válvula antirrefluxo. O trígono vesical é a área triangular na parede dorsal do colo vesical delimitada pelos dois óstios ureterais e pelo óstio interno da uretra.',
          criterios: [
            'Explicou a penetração oblíqua e trajeto intramural entre músculo e mucosa como mecanismo valvular antirrefluxo',
            'Definiu corretamente os três vértices do trígono vesical na parede dorsal do colo (dois óstios ureterais + óstio interno da uretra)'
          ]
        },
        {
          letra: 'D',
          pergunta: 'Compare o trajeto e a função da uretra feminina com a uretra masculina nos mamíferos domésticos.',
          espelho: 'Na fêmea, a uretra é mais curta, serve exclusivamente ao transporte de urina, corre no assoalho pélvico ventralmente ao trato reprodutor e atravessa obliquamente a parede vaginal para abrir-se no óstio externo da uretra ventralmente na junção entre a vagina e o vestíbulo. No macho, é longa e conduz tanto urina quanto sêmen e secreções acessórias, dividindo-se em parte pélvica (subdividida em porção prostática — envolvida pela próstata — e pós-prostática) e parte peniana até a extremidade do pênis.',
          criterios: [
            'Indicou função exclusivamente urinária na fêmea e abertura na junção vagina-vestíbulo',
            'Indicou função mista (urina e sêmen) no macho e divisão em uretra pélvica (prostática e pós-prostática) e uretra peniana'
          ]
        }
      ]
    },

    // ==================== SIMULADO 2 (md4, md5, md6) ====================
    {
      id: 'md4',
      sim: 2,
      mat: 'Histologia',
      titulo: 'Classificação Epitelial, Especializações e Técnica Histológica em HE',
      enunciado: 'A correta interpretação de lâminas histológicas na patologia veterinária exige diferenciar arquitetura epitelial de revestimento e compreender cada etapa de preservação e coloração do tecido.',
      src: { pdf: 'histo', page: 12, ext: 'Junqueira & Carneiro' },
      itens: [
        {
          letra: 'A',
          pergunta: 'Quais são os dois critérios morfológicos fundamentais usados para classificar os epitélios de revestimento e como se diferenciam endotélio e mesotélio?',
          espelho: 'Os epitélios de revestimento são classificados segundo: 1) o número de camadas celulares (simples = uma camada; estratificado = duas ou mais; pseudoestratificado = uma camada com todas as células em contato com a lâmina basal e núcleos em alturas distintas); e 2) a forma das células da camada superficial (pavimentosa/achatada, cúbica ou prismática/colunar). Tanto o endotélio (vasos sanguíneos e linfáticos) quanto o mesotélio (cavidades pericárdica, pleural e peritoneal) são epitélios simples pavimentosos.',
          criterios: [
            'Citou os dois critérios: número de camadas (incluindo contato basal no pseudoestratificado) e forma das células superficiais',
            'Identificou endotélio (vasos) e mesotélio (serosas) como epitélios simples pavimentosos'
          ]
        },
        {
          letra: 'B',
          pergunta: 'Compare o epitélio pseudoestratificado cilíndrico ciliado (epitélio respiratório) com o urotélio (epitélio de transição), explicando a pegadinha clássica de distensão.',
          espelho: 'No epitélio pseudoestratificado (ex.: traqueia), todas as células apoiam-se na lâmina basal, mas nem todas chegam à superfície, dando falsa impressão de várias camadas pelos núcleos em diferentes alturas; inclui células ciliadas e células caliciformes secretoras de muco. Já o urotélio (pelve renal, ureteres, bexiga) é verdadeiramente ESTRATIFICADO, com células superficiais em cúpula (frequentemente binucleadas). Embora sua aparência mude quando a bexiga distende (células superficiais ficam achatadas e aparenta menos camadas), ele continua sendo estratificado.',
          criterios: [
            'Explicou o pseudoestratificado (todas na lâmina basal, núcleos em alturas variadas, cílios e células caliciformes)',
            'Esclareceu que o urotélio é sempre estratificado com células superficiais em cúpula que se achatam na distensão'
          ]
        },
        {
          letra: 'C',
          pergunta: 'Explique os três objetivos da fixação histológica, o cuidado com o tamanho do fragmento e cite os dois fixadores químicos apresentados na disciplina.',
          espelho: 'A fixação imediata após a coleta tem por objetivos: 1) impedir a autólise (digestão do tecido por enzimas intracelulares) e a degradação bacteriana; 2) endurecer os fragmentos teciduais; e 3) preservar a estrutura e a composição celular o mais próximo possível do estado vivo. Os fragmentos devem ser cortados pequenos para permitir difusão rápida e uniforme de fixadores químicos como formaldeído e glutaraldeído.',
          criterios: [
            'Listou os objetivos: evitar autólise, endurecer os fragmentos e preservar estrutura/composição',
            'Citou formaldeído e glutaraldeído e justificou o uso de fragmentos pequenos para difusão adequada'
          ]
        },
        {
          letra: 'D',
          pergunta: 'Justifique a afinidade tintorial dos dois corantes da técnica de rotina Hematoxilina e Eosina (HE), citando exemplos de estruturas coradas por cada um.',
          espelho: 'Na técnica HE, a hematoxilina (oxidada no complexo hemateína–mordente) atua como corante básico, apresentando afinidade eletrostática por componentes teciduais ácidos (basófilos), como o DNA nuclear e o RNA ribossômico/RER, corando-os em azul ou violeta. A eosina é um corante ácido com afinidade por componentes básicos (acidófilos), como proteínas citoplasmáticas e fibras colágenas da matriz extracelular, corando-os em cor-de-rosa.',
          criterios: [
            'Associou hemateína–mordente/hematoxilina (caráter básico) a estruturas ácidas/basófilas (ex.: DNA nuclear/RER) em azul/violeta',
            'Associou eosina (caráter ácido) a estruturas básicas/acidófilas (ex.: proteínas citoplasmáticas/colágeno) em rosa'
          ]
        }
      ]
    },
    {
      id: 'md5',
      sim: 2,
      mat: 'Digestório',
      titulo: 'Anatomia Comparada do Estômago, Cólon Ascendente e Fígado',
      enunciado: 'Os diferentes hábitos alimentares entre carnívoros, onívoros, herbívoros fermentadores pós-gástricos (equinos) e pré-gástricos (ruminantes) refletem-se em profundas adaptações morfológicas no trato digestório.',
      src: { pdf: 'dig2', page: 23, ext: 'König & Liebich' },
      itens: [
        {
          letra: 'A',
          pergunta: 'Compare a distribuição das regiões glandular e aglandular na mucosa gástrica de cães, suínos e equinos.',
          espelho: 'No cão (monogástrico simples), toda a mucosa gástrica é glandular (regiões cárdica, gástrica propriamente dita/fúndica e pilórica). No suíno (monogástrico composto), existe uma pequena área aglandular de epitélio escamoso restrita ao redor da cárdia, sendo o restante glandular. No equino (monogástrico composto), há extensa porção dorsal aglandular (saco cego) nitidamente separada da porção ventral glandular pela crista pregueada chamada margo plicatus.',
          criterios: [
            'Descreveu cão (mucosa totalmente glandular) e suíno (pequena zona aglandular periesofágica/cárdica)',
            'Descreveu equino com extensa zona aglandular separada da glandular pela margo plicatus'
          ]
        },
        {
          letra: 'B',
          pergunta: 'Cite as quatro câmaras gástricas dos ruminantes, informando sua topografia principal e função predominante.',
          espelho: '1) Rúmen (~80%, ocupa quase todo o antímero esquerdo): fermentação microbiana anaeróbia de celulose e absorção de ácidos graxos voláteis pelas papilas ruminais. 2) Retículo (~5%, mais cranial, junto ao diafragma): mucosa em favo de mel, direciona partículas e impulsiona contrações da ruminação/eructação (comunica-se ao rúmen pelo óstio ruminorreticular delimitado pela prega ruminorreticular). 3) Omaso (~8%, antímero direito): lâminas paralelas que reduzem partículas e absorvem água/eletrólitos. 4) Abomaso (~7%, assoalho ventral estendendo-se à direita): único estômago glandular verdadeiro (secreção ácida/enzimática).',
          criterios: [
            'Nomeou e localizou as 4 câmaras (rúmen à esquerda, retículo cranial, omaso à direita, abomaso ventral/direito) citando o óstio/prega ruminorreticular',
            'Associou cada câmara à sua função (fermentação/AGVs, seleção de partículas/favo de mel, absorção de água/lâminas, digestão química glandular)'
          ]
        },
        {
          letra: 'C',
          pergunta: 'Diferencie o cólon ascendente do equino (cólon maior) daquele observado em ruminantes e suínos.',
          espelho: 'No equino, o cólon ascendente forma o volumoso cólon maior em ferradura dupla (com tênias e haustros distribuídos conforme o segmento), composto sequencialmente por: cólon ventral direito → flexura esternal → cólon ventral esquerdo → flexura pélvica (ponto estreito sujeito a compactações) → cólon dorsal esquerdo → flexura diafragmática → cólon dorsal direito. Em ruminantes e suínos, o cólon ascendente dispõe-se em cólon espiral compacto com giros centrípetos, flexura central e giros centrífugos (nos suínos os giros centrípetos também apresentam tênias e saculações/haustros).',
          criterios: [
            'Descreveu a sequência do cólon maior equino (ventrais, flexura pélvica, dorsais) com tênias/haustros segmentares',
            'Descreveu o cólon espiral de ruminantes e suínos (giros centrípetos, flexura central e centrífugos, notando saculações nos giros centrípetos suínos)'
          ]
        },
        {
          letra: 'D',
          pergunta: 'Compare o fígado do cão, suíno, bovino e equino quanto à lobação, presença de processo papilar e presença de vesícula biliar.',
          espelho: 'Cão: profundamente fissurado (6 lobos/subdivisões), possui processo caudado, processo papilar bem desenvolvido e vesícula biliar. Suíno: lobos esquerdo e direito divididos em medial e lateral, quadrado e caudado (além de abundante tecido conjuntivo interlobular delimitando os lóbulos microscópicos em padrão de mosaico), sem processo papilar e com vesícula biliar. Bovino: compacto e sem subdivisão em medial/lateral, com processo caudado/papilar e vesícula biliar. Equino: lobo esquerdo dividido em lateral e medial e lobo direito indiviso, sem processo papilar e com ausência clássica de vesícula biliar.',
          criterios: [
            'Contrastou lobação (cão, suíno com medial/lateral direitos e esquerdos, bovino compacto, equino com esquerdo bipartido) e presença de processo papilar por espécie',
            'Destacou a ausência de vesícula biliar no equino (presente em cão, suíno e bovino)'
          ]
        }
      ]
    },
    {
      id: 'md6',
      sim: 2,
      mat: 'Genital Feminino',
      titulo: 'Anatomia Comparada do Ovário, Tuba Uterina, Útero e Canal Copulatório',
      enunciado: 'Compreender as particularidades morfofuncionais do trato genital feminino entre égua, vaca, porca e cadela é indispensável para biotecnologias reprodutivas, obstetrícia e interpretação ultrassonográfica.',
      src: { pdf: 'gen_fem', page: 15, ext: 'König & Liebich' },
      itens: [
        {
          letra: 'A',
          pergunta: 'Explique a diferença arquitetural entre o ovário da égua e o da vaca e suas implicações sobre o local da ovulação e palpação do corpo lúteo.',
          espelho: 'Na vaca (padrão da maioria dos mamíferos), o córtex (folículos e corpos lúteos) é externo e a medula (vasos e nervos) é interna, permitindo que a ovulação ocorra na superfície folicular livre e que o corpo lúteo forme uma protrusão palpável. Na égua (ovário reniforme), há inversão arquitetural: a medula é externa e o córtex é interno (exceto na fossa ovariana), restringindo a ovulação exclusivamente à fossa de ovulação e impedindo que o corpo lúteo faça saliência na superfície externa.',
          criterios: [
            'Descreveu a inversão medula externa / córtex interno na égua vs. padrão inverso na superfície folicular livre da vaca',
            'Relacionou essa inversão à ovulação exclusiva na fossa de ovulação e ausência de protrusão palpável do CL na égua'
          ]
        },
        {
          letra: 'B',
          pergunta: 'Descreva os estágios foliculares (segundo a classificação histológica clássica de primordial a terciário/antral) e as estruturas formadas após a ovulação.',
          espelho: 'Na classificação histológica em 4 estágios: folículo primordial (oócito envolto por camada simples de células foliculares planas); primário (uma ou mais camadas de células cuboides, iniciando-se a deposição da zona pelúcida); secundário/pré-antral (epitélio estratificado da granulosa, zona pelúcida evidente e início da diferenciação da teca); e terciário/antral maduro (antro amplamente desenvolvido, teca interna/externa, cúmulo oóforo e coroa radiada). Após a ovulação, a parede se dobra formando corpo hemorrágico → corpo lúteo (secretor de progesterona) → corpo albicans na regressão.',
          criterios: [
            'Caracterizou a progressão primordial → primário → secundário/pré-antral (granulosa estratificada/teca) → terciário/antral (antro amplo, cúmulo oóforo, coroa radiada)',
            'Citou a sequência pós-ovulatória: corpo hemorrágico → corpo lúteo → corpo albicans'
          ]
        },
        {
          letra: 'C',
          pergunta: 'Compare a conformação do útero (cérvix, corpo e cornos) e o endométrio entre égua, porca e vaca.',
          espelho: 'Na porca (politócica), a cérvix é longa (com pulvínulos cervicais), o corpo é curto e os cornos são extremamente longos e sinuosos, semelhantes a alças intestinais (endométrio com pregas para placenta difusa). Na égua, a cérvix é comparativamente pequena, o corpo uterino é amplo e bem desenvolvido, com cornos mais curtos que se elevam em T/Y (placenta difusa com microcotilédones). Na vaca, o corpo é curto, os cornos são longos e espiralados ("chifre de carneiro"), e o endométrio possui 80 a 120 carúnculas uterinas aglandulares permanentes que se unem aos cotilédones fetais formando placentomas.',
          criterios: [
            'Comparou explicitamente cérvix, corpo e cornos nas três espécies (porca, égua e vaca)',
            'Comparou o endométrio (carúnculas permanentes 80–120/placentomas na vaca vs. pregas/microcotilédones sem carúnculas em porca/égua)'
          ]
        },
        {
          letra: 'D',
          pergunta: 'Defina os limites cranial e caudal da vagina e do vestíbulo da vagina, e nomeie as três subdivisões do ligamento largo.',
          espelho: 'A vagina é a porção cranial do órgão copulatório feminino (exclusivamente reprodutiva e canal do parto), tendo como limite cranial o óstio uterino externo (fórnice) e limite caudal o óstio externo da uretra. O vestíbulo da vagina é a porção caudal (comum às vias urinária e genital), estendendo-se cranialmente do óstio externo da uretra até a rima vulvar/vulva caudalmente, contendo glândulas vestibulares em sua parede. O ligamento largo do útero subdivide-se em mesovário (ovário), mesossalpinge (tuba uterina) e mesométrio (útero).',
          criterios: [
            'Delimitou os limites cranial e caudal de vagina e vestíbulo utilizando o óstio externo da uretra como marco divisor',
            'Nomeou corretamente mesovário, mesossalpinge e mesométrio'
          ]
        }
      ]
    },

    // ==================== SIMULADO 3 (md7, md8, md9) ====================
    {
      id: 'md7',
      sim: 3,
      mat: 'Genital Masculino',
      titulo: 'Desenvolvimento Testicular, Espermatogênese, Pênis e Glândulas Acessórias',
      enunciado: 'Na andrologia e cirurgia veterinária (orquiectomias, criptorquidismo e obstruções uretrais), o conhecimento integrado da descida testicular, termorregulação e anatomia peniana e glandular comparada é fundamental.',
      src: { pdf: 'gen_masc', page: 43, ext: 'NAV 6ª ed.; König & Liebich' },
      itens: [
        {
          letra: 'A',
          pergunta: 'Explique o papel do gubernáculo na descida testicular e compare a cronologia da passagem inguinal e chegada ao escroto entre bovino, suíno, equino, cão e gato.',
          espelho: 'Os testículos formam-se na cavidade abdominal e são guiados através do canal inguinal até o escroto pelo crescimento, intumescimento (fase transabdominal) e remodelamento/encurtamento (fase inguinoescrotal) do gubernáculo testicular. Na gestação, bovinos (3,5–4 meses), suínos (~90 dias) e equinos (9–11 meses, mais tardio) completam a descida pré-natalmente e nascem normalmente com testículos escrotais; no gato a descida normalmente se completa antes do nascimento segundo a WSAVA (embora o roteiro didático cite 2–5 dias, com diagnóstico definitivo de criptorquidismo após 7–8 meses). Já no cão a passagem pelo anel inguinal ocorre nos primeiros dias pós-parto (~5 dias), concluindo a chegada escrotal nas primeiras semanas de vida (diagnóstico definitivo após ~6 meses pela WSAVA).',
          criterios: [
            'Explicou o crescimento e remodelamento/encurtamento do gubernáculo guiando a migração inguinal',
            'Diferenciou descida pré-natal (bovino, suíno, equino e gato segundo WSAVA) de passagem inguinal/chegada escrotal pós-natal no cão'
          ]
        },
        {
          letra: 'B',
          pergunta: 'Descreva os mecanismos termorreguladores escrotais/funiculares e a função da barreira hematotesticular formada pelas células de Sertoli.',
          espelho: 'A espermatogênese exige temperatura abaixo da corpórea (geralmente 4–6 °C a menos, com variação entre espécies), mantida por: 1) plexo pampiniforme (rede venosa ao redor da artéria testicular que resfria o sangue arterial por contracorrente); 2) músculo cremaster no cordão espermático e túnica dartos subcutânea no escroto (contraem no frio e relaxam no calor). Nos túbulos seminíferos, junções de oclusão entre células de Sertoli formam a barreira hematotesticular, separando os compartimentos basal e adluminal e isolando espermatócitos em meiose, espermátides e espermatozoides do ataque autoimune.',
          criterios: [
            'Explicou plexo pampiniforme (contracorrente), m. cremaster e túnica dartos mantendo temperatura inferior à corpórea',
            'Definiu a barreira hematotesticular (junções de oclusão entre células de Sertoli separando compartimentos basal/adluminal e protegendo células adluminais do sistema imune)'
          ]
        },
        {
          letra: 'C',
          pergunta: 'Compare a estrutura e o mecanismo de ereção entre pênis musculocavernoso e fibroelástico, citando exemplos de espécies e particularidades da extremidade livre.',
          espelho: 'O pênis musculocavernoso (garanhão, cão e gato) possui abundante tecido erétil (corpo cavernoso), não tem flexura sigmoide e sofre grande aumento de diâmetro e rigidez por ingurgitamento sanguíneo; cão e gato possuem osso peniano (cão com bulbo da glande; gato com glande e espículas queratinizadas voltadas caudalmente). O pênis fibroelástico (touro, carneiro, bode e varrão) tem tecido conjuntivo denso, pouco espaço cavernoso e apresenta flexura sigmoide, ocorrendo a ereção por alongamento/retificação; o varrão exibe ponta em saca-rolhas e pequenos ruminantes têm processo uretral.',
          criterios: [
            'Diferenciou musculocavernoso (garanhão, cão, gato; enchimento vascular, osso peniano em carnívoros) de fibroelástico (ruminantes, suíno; flexura sigmoide/retificação)',
            'Citou particularidades distais (bulbo da glande no cão, espículas orientadas caudalmente no gato, saca-rolhas no varrão, processo uretral nos pequenos ruminantes)'
          ]
        },
        {
          letra: 'D',
          pergunta: 'Indique quais das quatro glândulas sexuais acessórias (ampola do ducto deferente, vesicular, próstata e bulbouretral) estão presentes e ausentes no touro/garanhão, no cão, no gato e no suíno.',
          espelho: 'Touro e garanhão: possuem o conjunto completo das 4 estruturas (ampolas do ducto deferente, glândulas vesiculares, próstata e bulbouretrais). Cão: possui próstata (volumosa) e pequena ampola no ducto deferente, sendo AUSENTES glândulas vesiculares e bulbouretrais. Gato: possui próstata e bulbouretrais bem desenvolvidas, sendo AUSENTES glândulas vesiculares (e sem ampola glandular definida segundo a anatomia comparada padrão). Suíno (varrão): possui vesiculares maciças, próstata e bulbouretrais muito longas, sendo AUSENTE a ampola do ducto deferente.',
          criterios: [
            'Especificou presentes e ausentes em touro/garanhão (todas presentes) e cão (próstata + ampola presentes; vesiculares e bulbouretrais ausentes)',
            'Especificou gato (próstata + bulbouretrais presentes; vesiculares e ampola ausentes) e suíno (vesiculares, próstata e bulbouretrais presentes; ampola ausente)'
          ]
        }
      ]
    },
    {
      id: 'md8',
      sim: 3,
      mat: 'Olhos e Orelha',
      titulo: 'Anatomia Funcional do Bulbo do Olho, Anexos Oculares e Orelha Comparada',
      enunciado: 'Alterações oftalmológicas (como glaucoma, ceratoconjuntivite seca e ausência de brilho tapetal) e vestibulococleares (como otite média e micose de bolsa gutural) exigem domínio preciso da anatomia da cabeça.',
      src: { pdf: 'olhos', page: 3, ext: 'Dyce; König & Liebich' },
      itens: [
        {
          letra: 'A',
          pergunta: 'Descreva as três túnicas do bulbo do olho e explique a diferença funcional entre cones, bastonetes e tapetum lucidum (citando em quais espécies é ausente).',
          espelho: '1) Túnica fibrosa: esclera (colágeno denso, formato e inserção muscular) e córnea (anterior transparente e avascular). 2) Túnica vascular (úvea): coroide (pigmentada e vascular), corpo ciliar (acomodação da lente e produção do humor aquoso) e íris (delimita a pupila). 3) Túnica interna: retina (bastonetes = sensíveis à baixa luz, sem cores; cones = discriminam comprimentos de onda permitindo visão em cores). O tapetum lucidum coroideo é uma camada refletora que devolve luz não absorvida aos fotorreceptores amplificando a visão escotópica; está presente em carnívoros, ruminantes e equinos, e AUSENTE em suínos (e na grande maioria das aves, havendo exceções com tapete retiniano).',
          criterios: [
            'Listou as 3 túnicas (fibrosa, vascular/úvea e interna/retina) e diferenciou cones (cores) vs. bastonetes (luminosidade)',
            'Explicou a função refletora do tapete lúcido coroideo e sua ausência em suínos (e maioria das aves, ressalvando exceções retinianas)'
          ]
        },
        {
          letra: 'B',
          pergunta: 'Diferencie o conteúdo das três câmaras oculares e explique o papel das glândulas lacrimal e meibomianas (tarsais) na proteção da córnea.',
          espelho: 'As câmaras anterior e posterior contêm humor aquoso, produzido por secreção ativa do epitélio ciliar não pigmentado dos processos ciliares (corpo ciliar); a câmara postrema (vítrea) é preenchida pelo humor vítreo gelatinoso. A glândula lacrimal produz a fração aquosa que umedece, nutre e protege a córnea avascular, enquanto as glândulas meibomianas (tarsais) das pálpebras produzem secreções lipídicas que formam a camada superficial do filme lacrimal, essenciais para prevenir a evaporação rápida da lágrima.',
          criterios: [
            'Identificou humor aquoso (anterior/posterior, produzido no corpo ciliar) e humor vítreo (câmara postrema)',
            'Explicou a ação conjunta da glândula lacrimal e das secreções lipídicas meibomianas antievaporação'
          ]
        },
        {
          letra: 'C',
          pergunta: 'Compare a orelha média entre mamíferos e aves (ossículos e cavidade timpânica) e explique o que são as bolsas guturais nos equinos e sua importância clínica.',
          espelho: 'Nos mamíferos, a cavidade timpânica (porção petrosa do osso temporal e bula timpânica) abriga três ossículos — martelo, bigorna e estribo — unidos por articulações sinoviais, que transmitem e ampliam a força/pressão das vibrações do tímpano até a janela vestibular (oval); nas aves a cavidade contém apenas um ossículo em bastão (columela). A tuba auditiva conecta a orelha média à nasofaringe para equalizar pressões. Nos equídeos, projeções mucosas ventrais da tuba auditiva formam as bolsas guturais (divididas pelo osso estilo-hioide em compartimentos medial e lateral), em relação direta com as artérias carótidas interna/externa, maxilar e nervos cranianos IX, X, XI e XII (explicando epistaxe grave e disfagia em micoses de bolsa gutural).',
          criterios: [
            'Diferenciou cavidade timpânica e cadeia ossicular de mamíferos (martelo, bigorna e estribo por articulações sinoviais) vs. columela única das aves e papel da tuba auditiva',
            'Definiu bolsas guturais (divertículos da tuba auditiva nos equídeos, estilo-hioide) e sua relação com grandes artérias e nervos cranianos IX–XII'
          ]
        },
        {
          letra: 'D',
          pergunta: 'Explique a organização do labirinto ósseo vs. membranáceo na orelha interna (perilinfa vs. endolinfa) e diferencie a função da cóclea, dos canais/ductos semicirculares e do utrículo/sáculo.',
          espelho: 'O labirinto ósseo (cóclea, vestíbulo e canais semicirculares ósseos) é preenchido por perilinfa e envolve o labirinto membranáceo, que contém endolinfa. Na cóclea membranácea (ducto coclear), o órgão espiral atua como receptor da audição, comunicando-se pelo ducto de união ao sáculo. No labirinto vestibular, os ductos semicirculares membranosos (situados dentro dos canais ósseos) possuem cristas ampulares que detectam aceleração angular/rotacional, enquanto as máculas do utrículo e do sáculo (com otocônias de carbonato de cálcio) detectam aceleração linear e posição em relação à gravidade.',
          criterios: [
            'Associou perilinfa ao labirinto ósseo, endolinfa ao membranáceo e órgão espiral (cóclea) à audição',
            'Diferenciou cristas dos ductos semicirculares (aceleração angular/rotacional) de máculas do utrículo/sáculo com otocônias (aceleração linear/gravidade)'
          ]
        }
      ]
    },
    {
      id: 'md9',
      sim: 3,
      mat: 'Urinário',
      titulo: 'Microscopia Renal, Barreira de Filtração Glomerular e Aparelho Justaglomerular',
      enunciado: 'Em uma biópsia renal de cão com síndrome nefrótica e hipertensão secundária, o patologista avalia o corpúsculo renal, os podócitos, a parede dos capilares glomerulares e o complexo justaglomerular.',
      src: { pdf: 'uri_micro', page: 4, ext: 'Junqueira & Carneiro — Histologia Básica' },
      itens: [
        {
          letra: 'A',
          pergunta: 'Descreva os componentes do corpúsculo renal, diferenciando os folhetos parietal e visceral da cápsula de Bowman.',
          espelho: 'O corpúsculo renal é composto pelo glomérulo (tufo de capilares arteriais entre as arteríolas aferente e eferente) envolvido pela cápsula de Bowman. A cápsula possui dois folhetos separados pelo espaço capsular (de Bowman): o folheto parietal externo, constituído por epitélio simples pavimentoso, e o folheto visceral interno, constituído por podócitos cujos prolongamentos primários emitem pedicelos aderidos à membrana basal dos capilares glomerulares.',
          criterios: [
            'Identificou glomérulo e cápsula de Bowman como constituintes do corpúsculo renal',
            'Diferenciou folheto parietal (epitélio simples pavimentoso) de folheto visceral (podócitos com prolongamentos primários e pedicelos aderidos à membrana basal)'
          ]
        },
        {
          letra: 'B',
          pergunta: 'Liste os componentes da barreira de filtração glomerular e explique sua importância na síndrome nefrótica.',
          espelho: 'A barreira seletiva de filtração glomerular compõe-se de: 1) endotélio capilar fenestrado; 2) membrana basal glomerular espessa e carregada negativamente; e 3) fendas de filtração com seu diafragma da fenda entre os pedicelos dos podócitos. Em condições normais, ela permite a passagem livre de água e pequenos solutos, restringindo fortemente proteínas plasmáticas de maior peso/carga como a albumina; lesões nesses componentes causam proteinúria intensa característica da síndrome nefrótica.',
          criterios: [
            'Listou endotélio capilar fenestrado, membrana basal e pedicelos com fendas e diafragma da fenda',
            'Explicou a restrição fisiológica da albumina e a ocorrência de proteinúria quando há lesão da barreira'
          ]
        },
        {
          letra: 'C',
          pergunta: 'Identifique os constituintes do aparelho justaglomerular (mácula densa, células justaglomerulares e mesangiais extraglomerulares) e explique como regulam a pressão arterial.',
          espelho: 'O aparelho justaglomerular integra: 1) mácula densa — células colunares estreitas na transição para o túbulo contorcido distal que atuam como quimiorreceptores de NaCl; 2) células justaglomerulares — células musculares lisas modificadas da túnica média principalmente da arteríola aferente que secretam renina; e 3) células mesangiais extraglomerulares (lacis) que participam da sinalização local entre mácula densa e arteríola. A renina cliva o angiotensinogênio em angiotensina I (convertida em angiotensina II, que promove vasoconstrição e libera aldosterona para reabsorver Na+ e água), elevando a pressão arterial (SRAA).',
          criterios: [
            'Localizou mácula densa (túbulo distal/sensor de NaCl), células justaglomerulares (arteríola aferente/renina) e células mesangiais extraglomerulares (lacis) na transmissão local',
            'Explicou o mecanismo do SRAA (renina → angiotensina II → vasoconstrição + aldosterona/retenção hidrossalina)'
          ]
        },
        {
          letra: 'D',
          pergunta: 'Compare o trajeto do filtrado desde o corpúsculo renal até o ureter em um rim unipiramidal (cão) versus um rim multipiramidal sem pelve (bovino).',
          espelho: 'Em ambos, o filtrado segue: espaço de Bowman → túbulo contorcido proximal → alça de Henle (ramos descendente e ascendente) → túbulo contorcido distal → túbulo conector → ducto coletor → ducto papilar. No rim unipiramidal do cão, os ductos papilares abrem-se na crista renal comum diretamente para a pelve renal (com recessos pélvicos) e daí ao ureter. Já no bovino (multipiramidal sem pelve), os ductos papilares de cada pirâmide abrem-se em sua papila individual dentro de um cálice menor, que converge a um cálice maior e diretamente ao ureter.',
          criterios: [
            'Traçou o percurso tubular completo (incluindo túbulo conector e ducto papilar) do espaço de Bowman ao sistema coletor',
            'Diferenciou a drenagem terminal até o ureter: crista renal → pelve renal → ureter (cão) vs. papilas individuais → cálices menores → cálices maiores → ureter sem pelve (bovino)'
          ]
        }
      ]
    }
  ];

  window.MORFO_DATA = { FLASHCARDS, RELAMPAGO, OBJETIVAS, DISSERTATIVAS };
})();
