(function(){
const FLASHCARDS = [
      // Bacteriologia (9)
      { id: 'f1', mat: 'Bacteriologia', q: 'Quais são as três principais formas bacterianas e um exemplo citado nos slides para cada?', a: 'Cocos/esféricas (ex.: Staphylococcus aureus), Bacilos/cilíndricas (ex.: Escherichia coli) e Espirilos/espiraladas (ex.: Leptospira interrogans).' },
      { id: 'f2', mat: 'Bacteriologia', q: 'Do que é composta a cápsula (camada mucosa) e quais são suas duas principais funções?', a: 'Composta por polissacarídeos. Funções: reservatório de água e nutrientes, e resistência a biocidas.' },
      { id: 'f3', mat: 'Bacteriologia', q: 'Quais substâncias citadas nos slides danificam/rompem a membrana celular bacteriana?', a: 'Alguns álcoois, compostos de amônio quaternário (desinfetantes) e polimixinas (antibióticos).' },
      { id: 'f4', mat: 'Bacteriologia', q: 'Qual a diferença funcional entre Flagelo e Fímbrias (Pili)?', a: 'Flagelo confere movimento à célula (ex.: H. pylori). Fímbrias/Pili NÃO têm função de movimento; auxiliam na adesão/ligação às mucosas (ex.: Neisseria gonorrhoeae).' },
      { id: 'f5', mat: 'Bacteriologia', q: 'Quais antibióticos agem nas subunidades ribossômicas 30S e 50S das bactérias?', a: '30S: estreptomicina e gentamicina. 50S: eritromicina e cloranfenicol.' },
      { id: 'f6', mat: 'Bacteriologia', q: 'O que diferencia estruturalmente a parede Gram-positiva da Gram-negativa?', a: 'Gram+: peptidoglicano espesso + ácidos teicoico e lipoteicoico. Gram-: peptidoglicano fino + membrana externa com porinas, lipoproteínas e LPS (lipopolissacarídeos).' },
      { id: 'f7', mat: 'Bacteriologia', q: 'Qual é a sequência da coloração de Gram e por que Gram- fica rosa?', a: 'Cristal Violeta (1min) → Lugol (1min) → Álcool-Acetona (gotejar) → Fucsina (30s). Na Gram-, o álcool rompe o LPS e remove os corantes iniciais, permitindo a fixação da fucsina.' },
      { id: 'f8', mat: 'Bacteriologia', q: 'O que acontece quando uma bactéria Gram-negativa morre e libera Lipídeo A?', a: 'O Lipídeo A atua como endotoxina, causando febre, dilatação de vasos sanguíneos, choque e coágulos sanguíneos.' },
      { id: 'f9', mat: 'Bacteriologia', q: 'Como se diferenciam as duas bactérias de parede atípica (Mycoplasma vs Mycobacterium)?', a: 'Mycoplasma sp. (ex.: M. haemofelis) NÃO tem parede celular e possui esteróis/colesterol na membrana. Mycobacterium sp. (BAAR) tem ácidos micólicos (mycomembrana) que impedem corantes comuns, sendo corado por Ziehl-Neelsen.' },

      // Micologia (9)
      { id: 'f10', mat: 'Micologia', q: 'Por que os fungos são próximos dos vegetais na aparência, mas no metabolismo são diferentes?', a: 'São eucariontes que, apesar de características próximas aos vegetais (como parede celular), têm proximidade maior com o metabolismo das células animais.' },
      { id: 'f11', mat: 'Micologia', q: 'Quais componentes formam a parede celular dos fungos?', a: 'Oligossacarídeo, manoproteína, quitina e glucano.' },
      { id: 'f12', mat: 'Micologia', q: 'Diferencie Leveduras de Fungos Filamentosos (morfologia, colônia e reprodução).', a: 'Leveduras: unicelulares, ovais, colônias cremosas/mucoides/pastosas, reproduzem por brotamento (gêmula/septo) ou fissão binária. Filamentosos: multicelulares (hifas septadas ou cenocíticas formando micélio), colônias algodonosas (bolores) ou cogumelos.' },
      { id: 'f13', mat: 'Micologia', q: 'Qual a diferença entre Conídios e Esporangiósporos na reprodução assexuada?', a: 'Esporangiósporos formam-se dentro de um esporângio (ex.: Rhizopus spp., hifas pouco septadas). Conídios formam-se externamente em fiálides/conidióforos (ex.: Aspergillus spp., hifas septadas).' },
      { id: 'f14', mat: 'Micologia', q: 'Cite 3 fungos e as substâncias (antibióticos/micotoxinas) que secretam para proteção do substrato.', a: 'Penicillium sp. (Penicilina), Cephalosporium (Cefalosporina), Aspergillus fumigatus (Dictopiprazinas), Penicillium griseofulvum (Griseofulvina), Aspergillus nidulans (Anidulafungina).' },
      { id: 'f15', mat: 'Micologia', q: 'Quais são os 3 grupos de micoses e ao menos 4 fatores predisponentes à invasão fúngica?', a: 'Superficiais/cutâneas, subcutâneas e sistêmicas/oportunistas. Fatores: imunossupressão, terapia antibiótica prolongada, incompetência imunológica, envelhecimento/desnutrição, umidade persistente, alta exposição fúngica e lesão tecidual.' },
      { id: 'f16', mat: 'Micologia', q: 'Quais são os 3 gêneros de Dermatófitos e como ocorre sua patogenia?', a: 'Microsporum sp., Trichophyton sp. e Epidermophyton sp. (humana). São queratinófilos: infectam talo e folículo piloso, enchem o pelo de artrósporos e os pelos fragilizados rompem, contaminando o ambiente por meses.' },
      { id: 'f17', mat: 'Micologia', q: 'Onde a Malassezia pachydermatis é normalmente encontrada e quando causa doença?', a: 'Levedura encontrada em pele de mamíferos e aves junto a glândulas sebáceas (região anal, conduto auditivo externo, lábios e interdígito). Causa otite externa e dermatites secundárias/oportunistas quando há alteração local de pH, umidade e temperatura.' },
      { id: 'f18', mat: 'Micologia', q: 'Compare a transmissão e os fatores de risco de Cryptococcus neoformans e Sporothrix schenckii.', a: 'Cryptococcus: inalação a partir de fezes de pombos/aves; virulência por cápsula antifagocítica e crescimento em temp. corpórea. Sporothrix: fungo dimórfico (25–30°C / 37°C) de vegetação em decomposição; inoculação por arranhadura/mordedura/trauma; felinos são chave e é zoonose.' },

      // Virologia (9)
      { id: 'f19', mat: 'Virologia', q: 'Por que os vírus são considerados parasitas intracelulares obrigatórios?', a: 'São acelulares, não possuem organelas nem metabolismo próprio, não respiram nem crescem sozinhos; dependem da célula hospedeira (ATP, nutrientes e maquinaria) para se replicar.' },
      { id: 'f20', mat: 'Virologia', q: 'Como é formado o capsídeo viral e quais os 3 formatos apresentados nos slides?', a: 'Formado por subunidades proteicas chamadas capsômeros; protege o genoma e participa da adesão. Formatos: poliédrico (HPV), helicoidal (H1N1) e complexo (bacteriófago).' },
      { id: 'f21', mat: 'Virologia', q: 'O que determina quais células um vírus pode invadir (tropismo)?', a: 'A afinidade entre as moléculas virais (espículas/proteínas de envelope ou capsídeo) e os receptores/moléculas na superfície das células-alvo.' },
      { id: 'f22', mat: 'Virologia', q: 'Quais famílias virais causam: Parvovirose canina, Hepatite infecciosa canina e Meningoencefalite bovina?', a: 'Parvoviridae (DNA fita simples não envelopado), Adenoviridae (DNA fita dupla não envelopado) e Herpesviridae (DNA fita dupla envelopado).' },
      { id: 'f23', mat: 'Virologia', q: 'Quais famílias virais causam: PIF, Raiva, Calicivírus felino e FIV/FeLV/CAE?', a: 'PIF: Coronaviridae; Raiva: Rhabdoviridae (Lyssavirus); Calicivírus felino: Caliciviridae; FIV, FeLV e Artrite Encefalite Caprina (CAE): Retroviridae.' },
      { id: 'f24', mat: 'Virologia', q: 'Qual é a sequência das 6 etapas da replicação viral?', a: '1. Adsorção/ancoragem → 2. Penetração → 3. Desnudamento/descapsidação → 4. Biossíntese → 5. Montagem → 6. Liberação.' },
      { id: 'f25', mat: 'Virologia', q: 'Como difere a liberação de um vírus envelopado da de um não envelopado?', a: 'Vírus envelopados saem por brotamento (levando parte da membrana celular como envelope). Vírus não envelopados saem por ruptura da membrana (lise celular).' },
      { id: 'f26', mat: 'Virologia', q: 'Qual a diferença entre ciclo lítico e ciclo lisogênico nos bacteriófagos?', a: 'Lítico: replica e lisa (mata) a célula bacteriana. Lisogênico: o DNA viral se integra ao cromossomo bacteriano por recombinação e replica junto com a bactéria, sem morte celular.' },
      { id: 'f27', mat: 'Virologia', q: 'Que impacto o bacteriófago tem em C. diphtheriae, C. botulinum e E. coli?', a: 'Torna essas bactérias muito mais patogênicas: elas apenas produzem determinadas toxinas quando possuem o genoma do bacteriófago.' },

      // Parasitologia (9)
      { id: 'f28', mat: 'Parasitologia', q: 'Como se dividem os Helmintos e cite um exemplo de cada subgrupo visto nos slides.', a: 'Nematelmintos (cilíndricos — ex.: Ancylostoma, Strongyloides, Dirofilaria) e Platelmintos (achatados), divididos em Cestóides (em fita — Dipylidium caninum) e Trematóides (em folha — Fasciola hepatica).' },
      { id: 'f29', mat: 'Parasitologia', q: 'Quais são as vias de infecção de Ancylostoma caninum no cão e como ocorre a via transmamária?', a: 'Penetração cutânea da L3, ingestão oral (ou de hospedeiro paratênico) e via transmamária. L3 que atingem os pulmões migram para músculos esqueléticos e ficam latentes; na prenhez reativam e são eliminadas no leite (~3 semanas pós-parto).' },
      { id: 'f30', mat: 'Parasitologia', q: 'Por onde a larva L3 de Ancylostoma caninum passa após penetrar a pele até virar adulta?', a: 'Circulação sanguínea → pulmões (vira L4 nos brônquios e traqueia) → é deglutida e migra para o intestino delgado (período pré-patente 15 a 18 dias). Em humanos causa Larva Migrans Cutânea.' },
      { id: 'f31', mat: 'Parasitologia', q: 'Onde vivem os adultos de Dirofilaria immitis, qual o estágio diagnóstico no cão e onde ocorre a maturação no mosquito?', a: 'Adultos vivem 5–10 anos no coração/artérias pulmonares. O estágio diagnóstico são as microfilárias no sangue periférico. No mosquito evoluem de microfilária → L1 → L3 nos túbulos de Malpighi.' },
      { id: 'f32', mat: 'Parasitologia', q: 'Qual é o hospedeiro intermediário da Fasciola hepatica, sua forma infectante e quantas metacercárias um caramujo pode gerar?', a: 'Hospedeiro intermediário: caramujo. Forma infectante: metacercária encistada em plantas aquáticas. Um caramujo infectado pode gerar mais de 600 metacercárias.' },
      { id: 'f33', mat: 'Parasitologia', q: 'Qual a diferença de longevidade da Fasciola hepatica entre ovinos e bovinos não tratados?', a: 'Em ovinos não tratados pode durar anos; em bovinos a longevidade é inferior a um ano.' },
      { id: 'f34', mat: 'Parasitologia', q: 'Descreva o ciclo de Dipylidium caninum ("verme da pulga").', a: 'Adultos no intestino liberam proglotes grávidas nas fezes → liberam pacotes de ovos (oncosferas) → larva de pulga ingere → vira cisticercoide na pulga adulta → hospedeiro definitivo (cão/gato/humano) se infecta ao ingerir a pulga.' },
      { id: 'f35', mat: 'Parasitologia', q: 'Na Giardia spp., qual a diferença entre Cisto e Trofozoíto?', a: 'O cisto é a forma infectante e de resistência (eliminado nas fezes; único que sobrevive no ambiente; bastam 10 cistos). O trofozoíto é a forma parasitária aderida ao intestino responsável pelos sintomas clínicos.' },
      { id: 'f36', mat: 'Parasitologia', q: 'Onde e por que ocorre o desencistamento da Giardia spp.?', a: 'Ocorre no estômago devido ao pH, temperatura e suco gástrico, liberando o trofozoíto para o intestino.' }
    ];

    const RELAMPAGO = [
      { mat: 'Bacteriologia', q: 'Cão com sepse grave após morte maciça de bactérias Gram-negativas (febre, vasodilatação, choque e coágulos). Qual molécula foi liberada?', opts: ['Lipídeo A (endotoxina do LPS)', 'Ácido dipicolínico', 'Ácido teicoico', 'Ácido micólico'], ok: 0, dicaErro: 'Lembre da membrana externa exclusiva de Gram-negativas: ela tem LPS com uma parte lipídica tóxica quando a bactéria morre.', exp: 'Na morte de Gram-negativas ocorre liberação do Lipídeo A da membrana externa (LPS), que atua como endotoxina.' },
      { mat: 'Bacteriologia', q: 'Lâmina corada por Ziehl-Neelsen mostra bastões avermelhados dentro de macrófagos de um gato. Qual é a estrutura da parede que exigiu essa técnica?', opts: ['Ácidos micólicos (mycomembrana)', 'Peptidoglicano espesso', 'Cápsula de polissacarídeos', 'Esteróis de colesterol'], ok: 0, dicaErro: 'Ziehl-Neelsen é usado em BAAR (Mycobacterium sp.): o que torna a parede tão cerosa que bloqueia corantes comuns?', exp: 'Mycobacterium sp. (BAAR) possui ácidos micólicos que impedem a entrada dos corantes comuns, exigindo Ziehl-Neelsen.' },
      { mat: 'Bacteriologia', q: 'Cultivo em tubo sólido mostra crescimento exclusivamente no FUNDO do tubo. Qual afirmação enzimática explica esse padrão?', opts: ['Não possui catalase nem superóxido-dismutase (SOD)', 'Possui catalase e SOD em alta concentração', 'Possui SOD, mas não usa oxigênio', 'É microaerófilo dependente de O2 baixo'], ok: 0, dicaErro: 'Fundo do tubo = foge totalmente do O₂ (anaeróbio obrigatório). Ela NÃO tem as enzimas que neutralizam radicais de oxigênio.', exp: 'Anaeróbios obrigatórios (ex.: Clostridium sp.) crescem apenas no fundo porque não possuem catalase nem SOD.' },
      { mat: 'Bacteriologia', q: 'Qual estrutura bacteriana permite adesão às mucosas sem promover movimentação celular?', opts: ['Fímbrias ou Pili', 'Flagelo', 'Plasmídeo', 'Inclusão de polifosfato'], ok: 0, dicaErro: 'Flagelo serve para nadar/mover; qual estrutura funciona como "pelinho de velcro" para grudar na mucosa?', exp: 'Fímbrias/Pili atuam como ligantes de adesão (ex.: N. gonorrhoeae) e não têm função de locomoção.' },
      { mat: 'Bacteriologia', q: 'Qual bactéria NÃO possui parede celular e estabiliza sua membrana com esteróis (colesterol)?', opts: ['Mycoplasma haemofelis', 'Bacillus anthracis', 'Staphylococcus aureus', 'Escherichia coli'], ok: 0, dicaErro: 'Pense no gênero famoso por ser naturalmente sem parede celular (não responde a antibióticos que atacam peptidoglicano).', exp: 'Mycoplasma sp. (ex.: M. haemofelis) não possui parede celular e contém esteróis como colesterol na membrana.' },
      { mat: 'Micologia', q: 'Gato com úlceras faciais/em membros após brigas; na citologia vê-se leveduras, mas em cultivo a 25–30°C cresce como filamentoso. Diagnóstico?', opts: ['Sporothrix schenckii', 'Malassezia pachydermatis', 'Microsporum canis', 'Cryptococcus neoformans'], ok: 0, dicaErro: 'Fungo dimórfico (muda de forma com a temperatura) transmitido por arranhadura/mordedura de gato!', exp: 'Sporothrix schenckii é fungo dimórfico (25–30°C filamentoso / 37°C leveduriforme), transmitido por arranhadura/mordedura e zoonose.' },
      { mat: 'Micologia', q: 'Gato com sinais respiratórios, oculares e neurológicos; vive em local frequentado por pombos. Qual fator de virulência antifagocítico o agente possui?', opts: ['Cápsula (Cryptococcus neoformans)', 'Artrósporos queratinófilos', 'Ácido dipicolínico', 'Espículas glicoproteicas'], ok: 0, dicaErro: 'Pista: fezes de pombos + fungo encapsulado que "escorrega" dos macrófagos e invade SNC/narinas.', exp: 'Cryptococcus neoformans é inalado a partir de fezes de pombos e possui cápsula antifagocítica + crescimento em temperatura corpórea.' },
      { mat: 'Micologia', q: 'Cão com otite externa bilateral e dermatite seborreica em dobras/interdígito; citologia mostra leveduras ovais de compartimento único. Agente?', opts: ['Malassezia pachydermatis', 'Trichophyton sp.', 'Aspergillus fumigatus', 'Rhizopus nigricans'], ok: 0, dicaErro: 'Levedura normal da pele/orelha junto a glândulas sebáceas que vira oportunista em otites!', exp: 'Malassezia pachydermatis coloniza áreas ricas em glândulas sebáceas e atua como oportunista em otites e dermatites.' },
      { mat: 'Micologia', q: 'Pelos quebradiços ao redor de alopecia circular repletos de artrósporos que contaminam o ambiente por meses. Qual característica nutricional explica isso?', opts: ['Fungos queratinófilos (dermatófitos)', 'Produção de endotoxina lipídica', 'Reprodução exclusiva por fissão binária', 'Dependência obrigatória de glândulas sebáceas'], ok: 0, dicaErro: 'O que tem dentro do pelo e do folículo piloso que esses fungos adoram digerir?', exp: 'Dermatófitos (Microsporum, Trichophyton) são filamentosos queratinófilos que infectam talo e folículo piloso.' },
      { mat: 'Micologia', q: 'Qual é o componente exclusivo/característico citado na composição da parede celular dos fungos (junto a glucano, manoproteína e oligossacarídeo)?', opts: ['Quitina', 'Peptidoglicano', 'Lipídeo A', 'Ácido teicoico'], ok: 0, dicaErro: 'Peptidoglicano e Lipídeo A são de bactérias; o açúcar estrutural famoso de fungos (e exoesqueleto de insetos) é outro!', exp: 'A parede fúngica é formada por oligossacarídeo, manoproteína, quitina e glucano.' },
      { mat: 'Virologia', q: 'Filhote não vacinado com quadro gastroentérico grave por vírus de DNA fita simples NÃO envelopado. Qual família viral?', opts: ['Parvoviridae', 'Coronaviridae', 'Retroviridae', 'Rhabdoviridae'], ok: 0, dicaErro: 'Gastroenterite hemorrágica em filhotes não vacinados por vírus pequeno e resistente (não envelopado, DNA fita simples).', exp: 'Parvoviridae (DNA fita simples não envelopado) é o agente da Parvovirose canina.' },
      { mat: 'Virologia', q: 'Vírus com formato de projétil, RNA fita simples negativa, envelopado, causador da Raiva. Família?', opts: ['Rhabdoviridae', 'Adenoviridae', 'Caliciviridae', 'Reoviridae'], ok: 0, dicaErro: 'Procure a família cujo formato clássico parece uma bala/projétil (gênero Lyssavirus).', exp: 'Rhabdoviridae (gênero Lyssavirus) tem formato de projétil e causa a Raiva.' },
      { mat: 'Virologia', q: 'Um vírus ENVELOPADO concluiu a montagem na célula animal. Como ele é liberado?', opts: ['Por brotamento pela membrana celular', 'Por ruptura/lise obrigatória da membrana', 'Por fissão binária no citoplasma', 'Por fragmentação de hifas'], ok: 0, dicaErro: 'Para sair já vestido com um "casaco" de membrana da célula hospedeira, ele não explode a célula de cara.', exp: 'Vírus envelopados saem por brotamento (adquirindo o envelope); não envelopados saem por ruptura de membrana.' },
      { mat: 'Virologia', q: 'Por que Corynebacterium diphtheriae, Clostridium botulinum e certas E. coli se tornam toxigênicas?', opts: ['Pela presença do genoma de um bacteriófago integrado (ciclo lisogênico)', 'Por adquirirem parede de quitina', 'Por formarem cistos no estômago', 'Por perderem a membrana plasmática'], ok: 0, dicaErro: 'Pense no vírus que infecta bactérias (bacteriófago) e "empresta" genes de toxina ao se integrar ao DNA bacteriano.', exp: 'Nos slides, essas três bactérias apenas produzem toxinas com a presença do genoma do bacteriófago.' },
      { mat: 'Virologia', q: 'Qual família de RNA produz DNA (transcrição reversa) e causa CAE, FIV e FeLV?', opts: ['Retroviridae', 'Bunyaviridae', 'Herpesviridae', 'Caliciviridae'], ok: 0, dicaErro: 'Faz RNA → DNA "ao contrário" (transcrição reversa = "retro").', exp: 'Retroviridae agrupa os causadores de Artrite Encefalite Caprina (CAE), Imunodeficiência Felina (FIV) e Leucemia Viral Felina (FeLV).' },
      { mat: 'Parasitologia', q: 'Ninhada de filhotes recém-nascidos com ancilostomíase grave mesmo sem sair de casa. Como ocorreu a transmissão pela mãe?', opts: ['Larvas L3 latentes nos músculos ativaram na prenhez e saíram pelo leite (transmamária)', 'Ovos atravessaram o pelo intacto na amamentação', 'Ingestão de pulgas com cisticercoide no ninho', 'Picada de mosquito nos túbulos de Malpighi'], ok: 0, dicaErro: 'Filhotes que ainda só mamam! Lembre da rota em que L3 dormem nos músculos da cadela e descem na glândula mamária.', exp: 'Em Ancylostoma caninum, L3 latentes nos músculos esqueléticos tornam-se ativas na prenhez e são eliminadas no leite (~3 semanas pós-parto).' },
      { mat: 'Parasitologia', q: 'Cão com intolerância ao exercício; lâmina de sangue periférico mostra larvas móveis (microfilárias). Qual é o vetor e onde ocorre o ciclo larvário nele?', opts: ['Mosquito — nos túbulos de Malpighi (L1 a L3)', 'Pulga — no intestino larval (cisticercoide)', 'Caramujo — formando cercárias', 'Carrapato — nas glândulas salivares'], ok: 0, dicaErro: 'Microfilárias no sangue pertencem à Dirofilaria immitis ("verme do coração"): quem suga sangue voando?', exp: 'Dirofilaria immitis tem microfilárias no sangue periférico ingeridas pelo mosquito, desenvolvendo L1 → L3 nos túbulos de Malpighi.' },
      { mat: 'Parasitologia', q: 'Rebanho ovino pastando próximo a áreas alagadas com caramujos apresenta parasitismo nos ductos biliares. Qual é a forma infectante ingerida?', opts: ['Metacercária em plantas aquáticas', 'Miracídio livre na água', 'Cisto tetranucleado no solo', 'Proglote grávida nas fezes'], ok: 0, dicaErro: 'Na Fasciola hepatica, a larva sai do caramujo e se encista no pasto alagado esperando a ovelha comer.', exp: 'Fasciola hepatica tem como forma infectante a metacercária encistada em vegetação aquática.' },
      { mat: 'Parasitologia', q: 'Tutor encontra estruturas parecidas com "grãos de arroz" nas fezes do cão e infestação de pulgas. Qual é a forma infectante ingerida pelo cão?', opts: ['Cisticercoide dentro da pulga adulta', 'Oncosfera livre na água', 'Larva L4 nos brônquios', 'Metacercária na grama'], ok: 0, dicaErro: '"Verme da pulga" (Dipylidium caninum): o cão se infecta ao morder/engolir a pulga adulta carregando a larva.', exp: 'Dipylidium caninum ("verme da pulga") infecta o cão pela ingestão de pulgas adultas contendo o cisticercoide.' },
      { mat: 'Parasitologia', q: 'Qual é o número mínimo de cistos de Giardia spp. citado nos slides como suficiente para infectar humanos e outros mamíferos?', opts: ['Apenas 10 cistos', 'Pelo menos 600 cistos', '10.000 cistos', '1.000 cistos'], ok: 0, dicaErro: '10.000 é o que o cão elimina por grama de fezes; para infectar outro animal basta uma dose bem menor!', exp: 'O cão infectado elimina em média 10.000 cistos/g de fezes, mas apenas 10 cistos já são suficientes para infectar.' }
    ];

    const OBJETIVAS = [
      // BACTERIOLOGIA (6: 3 sim1, 3 sim2)
      {
        id: 'o1', sim: 1, mat: 'Bacteriologia',
        q: 'Sobre a técnica de coloração de Gram e a estrutura da parede bacteriana, assinale a alternativa CORRETA:',
        opts: [
          'As bactérias Gram-negativas ficam roxas porque sua membrana externa impede a saída do cristal violeta.',
          'O álcool-acetona rompe a camada de LPS das Gram-negativas, removendo o corante inicial e permitindo a fixação da fucsina.',
          'As bactérias Gram-positivas possuem peptidoglicano fino, o que as torna mais suscetíveis ao rompimento mecânico.',
          'O ácido teicoico e o lipoteicoico são exclusivos da membrana externa das bactérias Gram-negativas.'
        ],
        ok: 1,
        exp: 'Em Gram-negativas o peptidoglicano é fino e há LPS externo; o álcool-acetona rompe o LPS e remove os corantes iniciais, permitindo a contracoloração pela fucsina (rosa).'
      },
      {
        id: 'o2', sim: 1, mat: 'Bacteriologia',
        q: 'Durante a morte de bactérias Gram-negativas no organismo do hospedeiro, ocorre liberação de um componente que atua como endotoxina, causando febre, vasodilatação, choque e coágulos sanguíneos. Esse componente é:',
        opts: [
          'Ácido dipicolínico',
          'Ácido lipoteicoico',
          'Lipídeo A',
          'Ácido micólico'
        ],
        ok: 2,
        exp: 'O Lipídeo A (parte do LPS da membrana externa de Gram-negativas) atua como endotoxina quando liberado na morte bacteriana.'
      },
      {
        id: 'o3', sim: 1, mat: 'Bacteriologia',
        q: 'Em relação ao efeito do oxigênio no crescimento bacteriano em tubo sólido, qual associação entre grupo, padrão de crescimento e enzimas está CORRETA?',
        opts: [
          'Anaeróbios obrigatórios (ex.: Clostridium sp.) crescem apenas no fundo do tubo porque não possuem catalase nem superóxido-dismutase (SOD).',
          'Anaeróbios facultativos (ex.: E. coli) crescem exclusivamente no topo e não possuem catalase.',
          'Aeróbios obrigatórios (ex.: Bacillus anthracis) crescem igualmente em todo o tubo e possuem apenas SOD.',
          'Microaerófilos (ex.: Campylobacter sp.) crescem melhor no topo em altas concentrações de oxigênio.'
        ],
        ok: 0,
        exp: 'Anaeróbios obrigatórios como Clostridium sp. não possuem catalase nem SOD, sendo danificados pelo O₂, por isso crescem apenas no fundo.'
      },
      {
        id: 'o4', sim: 2, mat: 'Bacteriologia',
        q: 'Sobre bactérias de parede atípica e técnicas especiais de coloração, é CORRETO afirmar que:',
        opts: [
          'Mycoplasma haemofelis possui parede espessa de peptidoglicano rica em ácidos micólicos.',
          'Mycobacterium sp. (BAAR) possui ácidos micólicos (mycomembrana) que impedem a entrada de corantes comuns, sendo visualizado pela coloração de Ziehl-Neelsen.',
          'Mycoplasma sp. é corado exclusivamente pelo método de Ziehl-Neelsen devido ao colesterol da parede.',
          'A coloração de Ziehl-Neelsen utiliza Cristal Violeta, Lugol, Álcool-Acetona e Fucsina.'
        ],
        ok: 1,
        exp: 'Mycobacterium sp. é um BAAR com ácidos micólicos/mycomembrana, corado por Ziehl-Neelsen (Fucsina de Ziehl + calor, Álcool-HCl, Azul de metileno). Já Mycoplasma não tem parede e tem esteróis na membrana.'
      },
      {
        id: 'o5', sim: 2, mat: 'Bacteriologia',
        q: 'Qual alternativa associa CORRETAMENTE a estrutura bacteriana à sua função ou característica?',
        opts: [
          'Fímbrias/Pili: conferem movimentação rápida à bactéria em meios líquidos.',
          'Plasmídeo: único cromossomo circular de 1 mm essencial para todas as funções vitais.',
          'Endosporos: formados por Gram-positivas (Clostridium e Bacillus), com camada externa de ácido dipicolínico e cálcio para resistência.',
          'Ribossomos bacterianos: os antibióticos estreptomicina e gentamicina se fixam na subunidade 50S.'
        ],
        ok: 2,
        exp: 'Endosporos são estruturas de resistência de Gram+ (Clostridium e Bacillus) com camada externa de ácido dipicolínico e cálcio. Estreptomicina/gentamicina ligam-se à subunidade 30S.'
      },
      {
        id: 'o6', sim: 2, mat: 'Bacteriologia',
        q: 'Uma bactéria é colocada em um meio hipertônico (maior concentração de solutos fora da célula, como na conservação de alimentos com sal). O que ocorre com ela?',
        opts: [
          'Entrada excessiva de água por osmose levando à ruptura imediata.',
          'Saída de água através da membrana celular, causando encolhimento do citoplasma (plasmólise).',
          'Formação automática de cápsula de quitina para proteção.',
          'Conversão da parede Gram-positiva em Gram-negativa.'
        ],
        ok: 1,
        exp: 'Em meio hipertônico a água atravessa a membrana para fora da célula, provocando encolhimento do citoplasma denominado plasmólise.'
      },

      // MICOLOGIA (6: 3 sim1, 3 sim2)
      {
        id: 'o7', sim: 1, mat: 'Micologia',
        q: 'Um felino apresenta lesões ulceradas na face e membros após briga de rua; na citologia observam-se estruturas leveduriformes, mas na cultura em temperatura ambiente (25–30 °C) o fungo cresce na forma filamentosa. Esse comportamento caracteriza:',
        opts: [
          'Malassezia pachydermatis — fungo exclusivamente filamentoso.',
          'Sporothrix schenckii — fungo dimórfico zoonótico transmitido por inoculação direta.',
          'Microsporum sp. — dermatófito transmitido apenas por inalação.',
          'Cryptococcus neoformans — adquirido exclusivamente em fezes de roedores.'
        ],
        ok: 1,
        exp: 'Sporothrix schenckii é um fungo dimórfico (filamentoso a 25–30°C e leveduriforme a 37°C), transmitido por arranhadura/mordedura/trauma, com gatos tendo papel epidemiológico central (zoonose).'
      },
      {
        id: 'o8', sim: 1, mat: 'Micologia',
        q: 'Sobre Cryptococcus neoformans na Medicina Veterinária, assinale a alternativa CORRETA:',
        opts: [
          'A transmissão ocorre principalmente pela picada de pulgas infectadas.',
          'Seus principais fatores de virulência são a cápsula (antifagocítica) e a capacidade de crescer na temperatura corpórea.',
          'As aves sempre desenvolvem doença respiratória aguda e morrem em poucos dias após excretar o fungo.',
          'Acomete exclusivamente felinos, não causando doença em cães, bovinos ou equinos.'
        ],
        ok: 1,
        exp: 'Cryptococcus neoformans é inalado a partir de fezes de pombos/aves (que excretam por meses sem adoecer); possui cápsula antifagocítica e cresce na temperatura corpórea, acometendo felinos, cães, bovinos e equinos.'
      },
      {
        id: 'o9', sim: 1, mat: 'Micologia',
        q: 'Em relação aos Dermatófitos e à patogenia da dermatofitose, é INCORRETO afirmar que:',
        opts: [
          'São fungos filamentosos e queratinófilos, utilizando queratina para seu desenvolvimento.',
          'Infectam o talo e o folículo piloso, enchendo os pelos de artrósporos que contaminam o ambiente por meses.',
          'Os três gêneros anamórficos citados são Microsporum sp., Trichophyton sp. e Epidermophyton sp. (medicina humana).',
          'São leveduras unicelulares comensais restritas às glândulas sebáceas do conduto auditivo externo.'
        ],
        ok: 3,
        exp: 'A alternativa D descreve Malassezia pachydermatis, e não os dermatófitos (que são filamentosos queratinófilos).'
      },
      {
        id: 'o10', sim: 2, mat: 'Micologia',
        q: 'Sobre a morfologia, estrutura e reprodução dos fungos, assinale a alternativa CORRETA:',
        opts: [
          'As leveduras formam colônias algodonosas e são compostas por hifas cenocíticas.',
          'A parede celular fúngica é formada por peptidoglicano e lipopolissacarídeo (LPS).',
          'Na reprodução assexuada das filamentosas, podem formar esporangiósporos (ex.: Rhizopus spp.) ou conídios (ex.: Aspergillus spp.).',
          'O metabolismo dos fungos é idêntico ao das bactérias procariontes.'
        ],
        ok: 2,
        exp: 'Fungos são eucariontes com parede de oligossacarídeo, manoproteína, quitina e glucano. Filamentosas formam bolores/hifas e reproduzem-se assexuadamente por fragmentação, esporangiósporos (Rhizopus) ou conídios (Aspergillus).'
      },
      {
        id: 'o11', sim: 2, mat: 'Micologia',
        q: 'A levedura Malassezia pachydermatis é frequentemente associada a quadros de otite externa e dermatites em cães. Sobre ela, é CORRETO afirmar que:',
        opts: [
          'É encontrada naturalmente em áreas ricas em glândulas sebáceas (região anal, conduto auditivo externo, lábios e interdígito) e prolifera de forma oportunista quando há alteração de pH, umidade e temperatura.',
          'É um fungo dimórfico encontrado apenas em madeira em decomposição.',
          'Reproduz-se formando basidiósporos em corpos de frutificação macroscópicos.',
          'Causa apenas micoses sistêmicas pulmonares após inalação de fezes de pombos.'
        ],
        ok: 0,
        exp: 'Malassezia pachydermatis é comensal de áreas sebáceas e age como agente secundário/oportunista em otites e dermatites multifatoriais.'
      },
      {
        id: 'o12', sim: 2, mat: 'Micologia',
        q: 'Na proteção do substrato, alguns fungos secretam antibióticos e micotoxinas. Qual par Espécie ↔ Substância está CORRETO de acordo com a tabela vista em aula?',
        opts: [
          'Aspergillus nidulans — Penicilina',
          'Penicillium griseofulvum — Griseofulvina',
          'Cephalosporium — Anidulafungina',
          'Aspergillus fumigatus — Cefalosporina'
        ],
        ok: 1,
        exp: 'Tabela dos slides: Penicillium sp. (Penicilina), Cephalosporium (Cefalosporina), Aspergillus fumigatus (Dictopiprazinas), Penicillium griseofulvum (Griseofulvina), Aspergillus nidulans (Anidulafungina).'
      },

      // VIROLOGIA (6: 3 sim1, 3 sim2)
      {
        id: 'o13', sim: 1, mat: 'Virologia',
        q: 'Sobre a estrutura e natureza dos vírus, assinale a alternativa CORRETA:',
        opts: [
          'Podem possuir DNA e RNA simultaneamente dentro do mesmo vírion.',
          'São organismos acelulares e parasitas intracelulares obrigatórios, sem organelas ou metabolismo próprio.',
          'Todos os vírus possuem obrigatoriamente um envelope lipoproteico externo ao capsídeo.',
          'Multiplicam-se por fissão binária independentemente da célula hospedeira.'
        ],
        ok: 1,
        exp: 'Vírus são acelulares, têm apenas DNA ou RNA, podem ou não ter envelope, e dependem da célula hospedeira (ATP, nutrientes e síntese).'
      },
      {
        id: 'o14', sim: 1, mat: 'Virologia',
        q: 'Assinale a alternativa que associa CORRETAMENTE a família viral à doença veterinária destacada pela professora nos slides:',
        opts: [
          'Parvoviridae — Peritonite Infecciosa Felina (PIF)',
          'Rhabdoviridae — Raiva',
          'Coronaviridae — Parvovirose canina',
          'Adenoviridae — Meningoencefalite bovina'
        ],
        ok: 1,
        exp: 'Rhabdoviridae (Lyssavirus) → Raiva; Parvoviridae → Parvovirose canina; Coronaviridae → PIF; Adenoviridae → Hepatite infecciosa canina; Herpesviridae → Meningoencefalite bovina.'
      },
      {
        id: 'o15', sim: 1, mat: 'Virologia',
        q: 'Qual é a sequência CORRETA das etapas do ciclo de replicação viral em célula animal?',
        opts: [
          'Penetração → Adsorção → Montagem → Desnudamento → Biossíntese → Liberação',
          'Adsorção → Desnudamento → Penetração → Biossíntese → Montagem → Liberação',
          'Adsorção → Penetração → Desnudamento → Biossíntese → Montagem → Liberação',
          'Desnudamento → Adsorção → Biossíntese → Penetração → Liberação → Montagem'
        ],
        ok: 2,
        exp: 'A ordem exata dos slides é: 1. Adsorção/ancoragem → 2. Penetração → 3. Desnudamento/descapsidação → 4. Biossíntese → 5. Montagem → 6. Liberação.'
      },
      {
        id: 'o16', sim: 2, mat: 'Virologia',
        q: 'A Artrite Encefalite Caprina (CAE), a Imunodeficiência Felina (FIV) e a Leucemia Viral Felina (FeLV) são causadas por vírus pertencentes a qual família viral?',
        opts: [
          'Caliciviridae',
          'Retroviridae',
          'Reoviridae',
          'Bunyaviridae'
        ],
        ok: 1,
        exp: 'Nos slides, CAE, FIV e FeLV estão ligadas à família Retroviridae (vírus de RNA que produzem DNA).'
      },
      {
        id: 'o17', sim: 2, mat: 'Virologia',
        q: 'Sobre o ciclo lítico e o ciclo lisogênico de bacteriófagos e sua importância na patogenicidade bacteriana, assinale a alternativa CORRETA:',
        opts: [
          'No ciclo lisogênico ocorre morte celular imediata da bactéria hospedeira por lise.',
          'No ciclo lítico o DNA do fago integra-se ao cromossomo bacteriano sem causar morte celular.',
          'Corynebacterium diphtheriae, Clostridium botulinum e Escherichia coli apenas produzem toxinas quando possuem o genoma do bacteriófago.',
          'Bacteriófagos reduzem a virulência das bactérias que infectam.'
        ],
        ok: 2,
        exp: 'No ciclo lisogênico não há morte celular (DNA viral integra-se ao cromossomo); bactérias com bacteriófagos tornam-se muito mais patogênicas e essas três espécies só produzem toxinas com o genoma do fago.'
      },
      {
        id: 'o18', sim: 2, mat: 'Virologia',
        q: 'Comparando vírus envelopados e não envelopados durante a replicação, é CORRETO afirmar que:',
        opts: [
          'Vírus envelopados saem por brotamento e não envelopados saem por ruptura da membrana (lise).',
          'Vírus não envelopados sempre entram na célula por fusão direta de envelope.',
          'Vírus envelopados são formados apenas por DNA fita simples.',
          'As espículas de envelope impedem qualquer ligação com receptores da célula-alvo.'
        ],
        ok: 0,
        exp: 'Nos slides: vírus não envelopados saem por ruptura de membrana; vírus envelopados saem por brotamento. As espículas funcionam justamente como ligantes aos receptores celulares.'
      },

      // PARASITOLOGIA (6: 3 sim1, 3 sim2)
      {
        id: 'o19', sim: 1, mat: 'Parasitologia',
        q: 'Sobre Ancylostoma caninum e suas vias de transmissão, assinale a alternativa CORRETA:',
        opts: [
          'A infecção ocorre apenas pela picada de mosquitos do gênero Culex.',
          'Larvas L3 que atingem os pulmões podem migrar para músculos esqueléticos, ficar latentes e ser eliminadas no leite na prenhez (via transmamária).',
          'As larvas L3 penetram diretamente a pele e seguem para o coração, onde vivem de 5 a 10 anos.',
          'É um platelminto cestóide em formato de fita que utiliza a pulga como hospedeiro intermediário.'
        ],
        ok: 1,
        exp: 'Em Ancylostoma caninum, L3 pode infectar por via cutânea, oral, paratênicos ou transmamária (larvas latentes musculares reativadas na prenhez e eliminadas no leite por ~3 semanas pós-parto).'
      },
      {
        id: 'o20', sim: 1, mat: 'Parasitologia',
        q: 'Em relação ao ciclo da Dirofilaria immitis ("verme do coração"), assinale a alternativa CORRETA:',
        opts: [
          'No cão, os vermes adultos vivem no intestino delgado e liberam proglotes nas fezes.',
          'O diagnóstico parasitológico no cão baseia-se na detecção de microfilárias circulando no sangue periférico.',
          'O hospedeiro intermediário é um caramujo aquático que libera cercárias.',
          'No mosquito, as larvas desenvolvem-se de L1 para L3 no intestino delgado do cão.'
        ],
        ok: 1,
        exp: 'Adultos de Dirofilaria immitis ficam no coração/artérias pulmonares (5–10 anos) e produzem microfilárias no sangue periférico. O mosquito ingere e desenvolve L1→L3 nos túbulos de Malpighi.'
      },
      {
        id: 'o21', sim: 1, mat: 'Parasitologia',
        q: 'Sobre a Fasciola hepatica, qual alternativa traz TODAS as informações corretas de acordo com os slides?',
        opts: [
          'É um nematelminto; o caramujo libera L3; dura mais tempo em bovinos do que em ovinos.',
          'É um platelminto trematóide (formato de folha); a forma infectante é a metacercária em plantas aquáticas; sua longevidade em ovinos não tratados pode ser de anos e em bovinos é inferior a um ano.',
          'É um cestóide; um caramujo produz no máximo 10 metacercárias; adultos vivem nos pulmões.',
          'É um protozoário; os ovos embrionam no estômago e o trofozoíto vai para os ductos biliares.'
        ],
        ok: 1,
        exp: 'Fasciola hepatica é um trematóide em folha; adultos ficam nos ductos biliares; um caramujo gera >600 metacercárias; longevidade de anos em ovinos vs <1 ano em bovinos.'
      },
      {
        id: 'o22', sim: 2, mat: 'Parasitologia',
        q: 'Sobre o ciclo de Dipylidium caninum, assinale a sequência correta de eventos:',
        opts: [
          'Proglotes grávidas nas fezes liberam pacotes de ovos (oncosferas) → larva de pulga ingere → desenvolve cisticercoide na pulga → hospedeiro ingere a pulga infectada.',
          'Ovos na água viram miracídios → penetram na pulga → pulga pica o cão inoculando microfilárias.',
          'Cistos nas fezes são ingeridos pelo cão → desencistam no estômago → trofozoítos aderem ao intestino.',
          'Larvas L3 penetram a pele → vão aos pulmões → viram L4 nos brônquios.'
        ],
        ok: 0,
        exp: 'Dipylidium caninum ("verme da pulga", cestóide) passa por proglotes grávidas → pacotes de ovos/oncosferas → larva da pulga → cisticercoide na pulga adulta → ingestão da pulga.'
      },
      {
        id: 'o23', sim: 2, mat: 'Parasitologia',
        q: 'Sobre Giardia spp., é INCORRETO afirmar que:',
        opts: [
          'No estômago ocorre o desencistamento (devido ao pH, temperatura e suco gástrico), liberando o trofozoíto para o intestino.',
          'O trofozoíto no intestino é a forma parasitária aderida e responsável pelos sintomas clínicos.',
          'Tanto cistos quanto trofozoítos sobrevivem facilmente por meses no ambiente externo.',
          'Apresenta risco zoonótico, sendo que apenas 10 cistos já são suficientes para infectar humanos e outros mamíferos.'
        ],
        ok: 2,
        exp: 'Apenas os cistos são capazes de sobreviver no ambiente; o trofozoíto é a forma aderida no intestino que depois encista novamente antes de sair nas fezes.'
      },
      {
        id: 'o24', sim: 2, mat: 'Parasitologia',
        q: 'Assinale a associação CORRETA entre classe/grupo parasitário e exemplo apresentado na aula:',
        opts: [
          'Ectoparasita — Fasciola hepatica',
          'Platelminto Cestóide (formato de fita) — Dipylidium caninum',
          'Nematelminto (verme cilíndrico) — Giardia spp.',
          'Platelminto Trematóide (formato de folha) — Ancylostoma duodenale'
        ],
        ok: 1,
        exp: 'Nos slides: Ectoparasita = Amblyomma cajennense; Nematelmintos = Ancylostoma, Strongyloides, Dirofilaria; Cestóide = Dipylidium caninum; Trematóide = Fasciola hepatica; Protozoário = Giardia spp.'
      }
    ];

    const DISSERTATIVAS = [
      // SIMULADO 1 (d1, d2, d3)
      {
        id: 'd1', sim: 1, mat: 'Bacteriologia',
        titulo: 'Questão Dissertativa 1 — Parede Celular, Coloração de Gram e Bactérias Atípicas',
        enunciado: 'Um médico-veterinário envia amostras clínicas de dois animais diferentes ao laboratório: um abscesso bacteriano típico e um aspirado nasal de felino com suspeita de micobacteriose.',
        itens: [
          {
            letra: 'A',
            pergunta: 'Compare estruturalmente a parede celular de bactérias Gram-positivas e Gram-negativas (componentes principais e espessura).',
            espelho: 'Gram-positivas possuem camada espessa de peptidoglicano associada a ácidos teicoico e lipoteicoico. Gram-negativas possuem camada fina de peptidoglicano (mais suscetível ao rompimento mecânico) recoberta por uma membrana externa com fosfolipídeos, porinas, lipoproteínas e lipopolissacarídeos (LPS).',
            criterios: [
              'Citou peptidoglicano espesso + ácido teicoico/lipoteicoico na Gram+',
              'Citou peptidoglicano fino + membrana externa com LPS/porinas na Gram-'
            ]
          },
          {
            letra: 'B',
            pergunta: 'Explique as 4 etapas da coloração de Gram e por que Gram-positivas e Gram-negativas terminam com cores diferentes.',
            espelho: 'Etapas: 1) Cristal Violeta (1 min); 2) Lugol (1 min); 3) Álcool-Acetona (gotejar); 4) Fucsina (30 s, com lavagens). Como o peptidoglicano da Gram+ é espesso, o álcool não remove os corantes iniciais (permanece roxa). Na Gram-, o álcool rompe a camada de LPS e remove os corantes, permitindo a fixação da fucsina (fica rosa).',
            criterios: [
              'Listou a ordem Cristal Violeta → Lugol → Álcool-Acetona → Fucsina',
              'Explicou a retenção pelo peptidoglicano espesso (Gram+) vs rompimento do LPS (Gram-)'
            ]
          },
          {
            letra: 'C',
            pergunta: 'Qual é a relevância clínica do Lipídeo A quando ocorre a morte de bactérias Gram-negativas no paciente?',
            espelho: 'Na morte das Gram-negativas há liberação do Lipídeo A (componente do LPS), que atua como endotoxina, desencadeando febre, dilatação de vasos sanguíneos, choque e formação de coágulos sanguíneos.',
            criterios: [
              'Identificou o Lipídeo A como endotoxina liberada na morte da Gram-',
              'Citou os efeitos clínicos: febre, vasodilatação, choque e coágulos sanguíneos'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Por que Mycobacterium sp. não cora bem pelo Gram tradicional, qual técnica deve ser usada nesse aspirado felino e como é a membrana/parede de Mycoplasma sp.?',
            espelho: 'Mycobacterium sp. (BAAR) possui ácidos micólicos (mycomembrana) que impedem a entrada dos corantes comuns, exigindo a coloração de Ziehl-Neelsen (Fucsina de Ziehl + aquecimento, Álcool-HCl e Azul de metileno). Já Mycoplasma sp. não possui parede celular e contém esteróis (ex.: colesterol) na membrana para maior resistência.',
            criterios: [
              'Associou Mycobacterium sp. aos ácidos micólicos/mycomembrana e à técnica de Ziehl-Neelsen',
              'Explicou que Mycoplasma sp. não tem parede celular e possui esteróis/colesterol na membrana'
            ]
          }
        ]
      },
      {
        id: 'd2', sim: 1, mat: 'Micologia',
        titulo: 'Questão Dissertativa 2 — Micoses e Agentes Fúngicos na Clínica Veterinária',
        enunciado: 'Na rotina de clínica de pequenos e grandes animais, os fungos podem atuar como agentes primários, oportunistas ou zoonóticos. Responda:',
        itens: [
          {
            letra: 'A',
            pergunta: 'Cite os 3 gêneros de dermatófitos vistos em aula e descreva a patogenia da dermatofitose no pelo e no ambiente.',
            espelho: 'Os 3 gêneros anamórficos são Microsporum sp., Trichophyton sp. e Epidermophyton sp. (medicina humana). São filamentosos queratinófilos (digerem queratina): infectam o talo e o folículo piloso, os pelos enchem-se de artrósporos, ficam fragilizados e rompem-se facilmente, liberando esporos que contaminam o ambiente e permanecem viáveis por meses.',
            criterios: [
              'Citou Microsporum, Trichophyton e Epidermophyton + característica queratinófila',
              'Descreveu infecção do talo/folículo, artrósporos, ruptura do pelo e viabilidade ambiental por meses'
            ]
          },
          {
            letra: 'B',
            pergunta: 'Descreva onde Malassezia pachydermatis habita normalmente e explique por que ela causa otite externa e dermatites.',
            espelho: 'É uma levedura redonda a oval de compartimento único encontrada na pele de mamíferos e aves junto a áreas ricas em glândulas sebáceas (região anal, conduto auditivo externo, lábios e interdígito). Otites e dermatites multifatoriais alteram localmente pH, umidade e temperatura, facilitando seu desenvolvimento secundário e oportunista.',
            criterios: [
              'Citou ser levedura de áreas ricas em glândulas sebáceas (orelha, região anal, lábios, interdígito)',
              'Explicou caráter oportunista/secundário por alterações locais de pH, umidade e temperatura'
            ]
          },
          {
            letra: 'C',
            pergunta: 'Como ocorre a transmissão de Cryptococcus neoformans, quais seus dois principais fatores de virulência e quais quadros pode causar em cães e gatos?',
            espelho: 'É isolado em fezes de pombos e outras aves (que excretam sem adoecer) e transmitido por inalação. Fatores de virulência: cápsula (antifagocítica) e capacidade de crescer em temperatura corpórea. Causa infecções respiratórias, cutâneas, nervosas e oculares em felinos; e neurológicas e oculares em cães.',
            criterios: [
              'Citou fezes de pombos/aves + inalação + cápsula antifagocítica + crescimento em temp. corpórea',
              'Citou manifestações clínicas em felinos (resp./cut./nerv./ocular) e cães (neurol./ocular)'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Explique o que significa Sporothrix schenckii ser dimórfico, como ocorre sua transmissão e qual a importância dos felinos e do caráter zoonótico.',
            espelho: 'Dimórfico significa apresentar forma filamentosa em temperatura ambiente (25–30 °C, em vegetação morta/espinhos/madeiras/feno) e forma leveduriforme na temperatura corpórea (37 °C). A transmissão ocorre por inoculação direta (arranhaduras, mordeduras ou pequenos traumas). Os felinos têm papel epidemiológico central na transmissão e propagação da doença, que é uma zoonose.',
            criterios: [
              'Explicou dimorfismo (filamentoso 25–30°C vs leveduriforme 37°C)',
              'Citou inoculação direta (arranhadura/mordedura/trauma), papel central dos felinos e ser zoonose'
            ]
          }
        ]
      },
      {
        id: 'd3', sim: 1, mat: 'Parasitologia',
        titulo: 'Questão Dissertativa 3 — Ciclos Evolutivos em Parasitologia Veterinária',
        enunciado: 'O controle eficiente de parasitoses exige o domínio do ciclo evolutivo, formas infectantes e vias de transmissão.',
        itens: [
          {
            letra: 'A',
            pergunta: 'Descreva a migração da larva L3 de Ancylostoma caninum após penetração cutânea no cão e explique como ocorre a infecção transmamária nos filhotes.',
            espelho: 'Após penetrar a pele, a L3 vai pela circulação sanguínea aos pulmões, desenvolve-se em L4 nos brônquios e traqueia e migra (deglutição) para o intestino delgado, onde vira adulta (pré-patente 15–18 dias). Parte das L3 que chegam aos pulmões migra para músculos esqueléticos e fica latente; quando a fêmea fica prenhe, essas L3 ativam e são eliminadas via leite (~3 semanas pós-parto).',
            criterios: [
              'Traçou pele → circulação → pulmões (L4 brônquios/traqueia) → intestino',
              'Explicou L3 latentes nos músculos esqueléticos ativadas na prenhez e eliminadas pelo leite'
            ]
          },
          {
            letra: 'B',
            pergunta: 'Qual é o ciclo de Dirofilaria immitis envolvendo o cão e o mosquito (locais anatômicos, estágios e diagnóstico)?',
            espelho: 'No cão, os vermes adultos vivem no coração/artérias pulmonares (5–10 anos) e as fêmeas produzem microfilárias que circulam no sangue periférico (diagnóstico). O mosquito ingere as microfilárias ao picar; elas se desenvolvem em L1 e depois L3 nos túbulos de Malpighi do mosquito, migrando para a cabeça/probóscide para infectar um novo hospedeiro na picada.',
            criterios: [
              'Citou adultos no coração/artérias pulmonares + microfilárias no sangue periférico',
              'Citou desenvolvimento L1 → L3 nos túbulos de Malpighi do mosquito'
            ]
          },
          {
            letra: 'C',
            pergunta: 'No ciclo de Fasciola hepatica, identifique o hospedeiro intermediário, a forma infectante para ruminantes/humanos, onde ficam os adultos e a diferença de longevidade entre ovinos e bovinos.',
            espelho: 'Hospedeiro intermediário: caramujo (onde o miracídio passa por esporocisto, rédia e cercária, gerando >600 metacercárias por caramujo). Forma infectante: metacercária encistada em plantas aquáticas. Adultos vivem nos ductos biliares. Longevidade: em ovinos não tratados pode durar anos; em bovinos é inferior a um ano.',
            criterios: [
              'Identificou caramujo (HI), metacercária em plantas aquáticas (infectante) e ductos biliares (adultos)',
              'Diferenciou longevidade: anos em ovinos vs inferior a 1 ano em bovinos'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Compare a forma infectante e o ciclo de Dipylidium caninum com o ciclo de Giardia spp. (destacando desencistamento, trofozoíto e cisto).',
            espelho: 'Dipylidium caninum (cestóide) libera proglotes grávidas nas fezes contendo pacotes de ovos (oncosferas), ingeridos por larvas de pulgas; na pulga desenvolvem-se em cisticercoide, infectando o hospedeiro que ingere a pulga adulta. Já Giardia spp. (protozoário zoonótico) é transmitida pela ingestão oral de cistos (bastam 10 cistos); no estômago ocorre desencistamento (pH, temp., suco gástrico), liberando o trofozoíto que adere ao intestino e causa os sintomas, voltando a encistar para sair nas fezes (~10.000 cistos/g).',
            criterios: [
              'Explicou Dipylidium: pacotes de ovos/oncosferas → larva de pulga → cisticercoide → ingestão da pulga',
              'Explicou Giardia: cisto oral → desencistamento gástrico → trofozoíto no intestino (sintomas) → encistamento fecal'
            ]
          }
        ]
      },

      // SIMULADO 2 (d4, d5, d6)
      {
        id: 'd4', sim: 2, mat: 'Bacteriologia',
        titulo: 'Questão Dissertativa 4 — Estruturas Bacterianas, Endosporos e Fatores de Crescimento',
        enunciado: 'O conhecimento sobre fisiologia e estruturas bacterianas orienta tanto a escolha de desinfetantes/antibióticos quanto o cultivo em laboratório.',
        itens: [
          {
            letra: 'A',
            pergunta: 'Diferencie as funções de Cápsula, Flagelo e Fímbrias (Pili), citando um exemplo bacteriano dos slides para flagelo ou fímbrias.',
            espelho: 'Cápsula (camada mucosa de polissacarídeos): reservatório de água/nutrientes e resistência a biocidas. Flagelo: confere movimento à célula (ex.: Helicobacter pylori). Fímbrias/Pili: prolongamentos sem função de movimento que auxiliam na adesão às mucosas (ex.: Neisseria gonorrhoeae).',
            criterios: [
              'Definiu cápsula (polissacarídeos, reserva e resistência a biocidas)',
              'Diferenciou flagelo (movimento, ex.: H. pylori) de fímbrias/pili (adesão, ex.: N. gonorrhoeae)'
            ]
          },
          {
            letra: 'B',
            pergunta: 'Qual é o efeito de álcoois, amônio quaternário e polimixinas sobre a célula bacteriana e como agem os antibióticos que atingem os ribossomos?',
            espelho: 'Álcoois, compostos de amônio quaternário (desinfetantes) e polimixinas (antibióticos) danificam/rompem a membrana celular (bicamada fosfolipídica). Já nos ribossomos (síntese proteica), estreptomicina e gentamicina fixam-se na subunidade 30S, enquanto eritromicina e cloranfenicol fixam-se na subunidade 50S.',
            criterios: [
              'Relacionou álcoois, amônio quaternário e polimixinas ao dano/rompimento da membrana celular',
              'Citou 30S (estreptomicina/gentamicina) e 50S (eritromicina/cloranfenicol)'
            ]
          },
          {
            letra: 'C',
            pergunta: 'Quais gêneros bacterianos produzem endosporos, em que situação eles são formados e qual é a composição de sua camada externa?',
            espelho: 'São sintetizados por algumas bactérias Gram-positivas, como Clostridium (botulismo, tétano, intoxicação alimentar) e Bacillus (antraz/carbúnculo, intoxicação alimentar), como estrutura de resistência em meios inóspitos quando algum nutriente está escasso ou indisponível. A camada externa é composta por ácido dipicolínico e cálcio.',
            criterios: [
              'Citou Gram-positivas Clostridium e Bacillus + estímulo por escassez de nutrientes/meio inóspito',
              'Citou composição externa por ácido dipicolínico e cálcio'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Explique a diferença entre Anaeróbios Facultativos, Anaeróbios Aerotolerantes e Microaerófilos quanto ao crescimento em tubo sólido e enzimas (catalase/SOD).',
            espelho: 'Anaeróbios facultativos (ex.: E. coli): crescem em todo o tubo, melhor no topo; possuem catalase e SOD. Anaeróbios aerotolerantes (ex.: Streptococcus sp.): crescem igualmente em todo o tubo; possuem apenas SOD (toleram O₂, mas não o utilizam). Microaerófilos (ex.: Campylobacter sp.): crescem em faixa intermediária com baixa concentração de O₂, sendo sensíveis a altas concentrações.',
            criterios: [
              'Descreveu facultativos (melhor no topo, catalase + SOD) e aerotolerantes (uniforme, só SOD)',
              'Descreveu microaerófilos (faixa intermediária, baixo O₂, sensíveis a alto O₂)'
            ]
          }
        ]
      },
      {
        id: 'd5', sim: 2, mat: 'Micologia',
        titulo: 'Questão Dissertativa 5 — Biologia Fúngica, Reprodução e Fatores Predisponentes',
        enunciado: 'Compreender as diferenças entre bactérias e fungos, bem como a biologia reprodutiva fúngica, é essencial para o diagnóstico micológico.',
        itens: [
          {
            letra: 'A',
            pergunta: 'Qual é a composição da parede celular dos fungos e por que seu metabolismo exige cuidado na escolha de antifúngicos?',
            espelho: 'A parede celular fúngica é composta por oligossacarídeo, manoproteína, quitina e glucano. Como os fungos são eucariontes com proximidade maior ao metabolismo das células animais (mais do que das vegetais), os fármacos precisam mirar estruturas fúngicas específicas para evitar toxicidade ao hospedeiro.',
            criterios: [
              'Citou oligossacarídeo, manoproteína, quitina e glucano na parede',
              'Relacionou ser eucarionte com proximidade metabólica às células animais'
            ]
          },
          {
            letra: 'B',
            pergunta: 'Diferencie macroscopicamente e microscopicamente uma colônia de levedura de uma colônia de fungo filamentoso.',
            espelho: 'Leveduras são unicelulares, ovais, formando colônias cremosas, mucoides ou pastosas (reprodução por brotamento/fissão binária). Filamentosos são multicelulares formados por hifas tubulares (septadas ou cenocíticas) cujo conjunto forma o micélio, originando colônias algodonosas (bolores) ou cogumelos.',
            criterios: [
              'Descreveu levedura: unicelular, oval, colônia cremosa/mucoide/pastosa',
              'Descreveu filamentoso: hifas (septadas/cenocíticas), micélio, colônia algodonosa (bolor) ou cogumelo'
            ]
          },
          {
            letra: 'C',
            pergunta: 'Explique a diferença entre reprodução sexuada e assexuada em fungos filamentosos, citando conídios e esporangiósporos.',
            espelho: 'Na reprodução sexuada há encontro de duas hifas com fusão sexual de gametas formando zigósporos ou ascósporos (ex.: Rhizopus nigricans). Na assexuada não há fusão de gametas: ocorre por alongamento/fragmentação de hifas ou formação de esporangiósporos (dentro de esporângios, ex.: Rhizopus spp.) ou conídios (em conidióforos/fiálides, ex.: Aspergillus spp.).',
            criterios: [
              'Diferenciou sexuada (fusão de hifas/gametas, zigósporos/ascósporos) de assexuada (sem gametas)',
              'Diferenciou esporangiósporos (Rhizopus) de conídios (Aspergillus) ou fragmentação'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Classifique os 3 tipos de micoses quanto à profundidade/localização e liste pelo menos 5 fatores que predispõem à invasão tecidual pelos fungos.',
            espelho: 'Classificação: 1) Micoses superficiais e cutâneas (pele, estruturas queratinizadas e mucosas); 2) Micoses subcutâneas (derme e tecidos subcutâneos); 3) Micoses sistêmicas e oportunistas (trato digestório, respiratório e outros sistemas). Fatores predisponentes: imunossupressão, terapia antibiótica prolongada, incompetência imunológica, envelhecimento e desnutrição, umidade persistente, exposição a grande quantidade fúngica e lesão tecidual.',
            criterios: [
              'Citou os 3 tipos de micoses (superficiais/cutâneas, subcutâneas, sistêmicas/oportunistas)',
              'Listou ao menos 5 dos 7 fatores predisponentes dos slides'
            ]
          }
        ]
      },
      {
        id: 'd6', sim: 2, mat: 'Virologia',
        titulo: 'Questão Dissertativa 6 — Estrutura Viral, Famílias Veterinárias, Replicação e Bacteriófagos',
        enunciado: 'A virologia veterinária abrange desde agentes não envelopados resistentes no ambiente até retrovírus e bacteriófagos moduladores de virulência.',
        itens: [
          {
            letra: 'A',
            pergunta: 'Descreva os componentes estruturais de um vírus e explique o que determina quais células ele consegue infectar.',
            espelho: 'O vírus é acelular, composto por um núcleo de ácido nucleico (apenas DNA ou RNA, fita simples ou dupla) envolvido por um capsídeo proteico (formado por capsômeros; poliédrico, helicoidal ou complexo), podendo ou não possuir envelope (fosfolipídeos + glicoproteínas com espículas). A afinidade entre as moléculas virais (espículas/proteínas) e os receptores da superfície celular determina quais células podem ser invadidas.',
            criterios: [
              'Citou ácido nucleico (só DNA ou só RNA), capsídeo (capsômeros) e envelope opcional (espículas)',
              'Explicou tropismo pela afinidade entre moléculas virais e receptores da superfície celular'
            ]
          },
          {
            letra: 'B',
            pergunta: 'Associe a família viral correspondente a cada uma destas doenças veterinárias: Parvovirose canina, Hepatite infecciosa canina, PIF, Raiva e FIV/FeLV.',
            espelho: 'Parvovirose canina: Parvoviridae; Hepatite infecciosa canina: Adenoviridae; Peritonite Infecciosa Felina (PIF): Coronaviridae; Raiva: Rhabdoviridae (Lyssavirus); FIV e FeLV (além de CAE): Retroviridae.',
            criterios: [
              'Acertou Parvoviridae, Adenoviridae e Coronaviridae',
              'Acertou Rhabdoviridae (Raiva) e Retroviridae (FIV/FeLV)'
            ]
          },
          {
            letra: 'C',
            pergunta: 'Liste as 6 etapas da replicação viral em célula animal e diferencie a penetração e a liberação de vírus envelopados versus não envelopados.',
            espelho: 'Etapas: 1) Adsorção/ancoragem; 2) Penetração (por endocitose ou fusão direta); 3) Desnudamento/descapsidação; 4) Biossíntese (transcrição, síntese proteica e replicação); 5) Montagem; 6) Liberação. Vírus envelopados podem penetrar por fusão direta e saem por brotamento; vírus não envelopados saem por ruptura de membrana (lise celular).',
            criterios: [
              'Listou as 6 etapas na ordem correta',
              'Diferenciou liberação por brotamento (envelopados) vs ruptura de membrana/lise (não envelopados)'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Compare os ciclos lítico e lisogênico dos bacteriófagos e cite as 3 bactérias dos slides que só produzem toxinas quando possuem o genoma do fago.',
            espelho: 'No ciclo lítico há replicação viral com lise e morte da célula bacteriana para liberação de novos vírions. No ciclo lisogênico, o DNA viral integra-se por recombinação ao cromossomo bacteriano e se replica nas divisões celulares sem causar morte celular. Corynebacterium diphtheriae, Clostridium botulinum e Escherichia coli apenas produzem certas toxinas com a presença do genoma do bacteriófago.',
            criterios: [
              'Diferenciou ciclo lítico (morte/lise celular) de lisogênico (integração ao cromossomo sem morte)',
              'Citou Corynebacterium diphtheriae, Clostridium botulinum e Escherichia coli'
            ]
          }
        ]
      }
    ];
window.AGENTES_DATA = { FLASHCARDS, RELAMPAGO, OBJETIVAS, DISSERTATIVAS };
})();
