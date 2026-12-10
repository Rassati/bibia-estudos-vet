(function(){
const FLASHCARDS = [
      // Bacteriologia (9)
      {
        id: 'f1',
        mat: 'Bacteriologia',
        q: 'Quais são as três principais formas bacterianas e um exemplo citado nos slides para cada?',
        a: 'Cocos/esféricas (ex.: Staphylococcus aureus), Bacilos/cilíndricas (ex.: Escherichia coli) e Espirilos/espiraladas (ex.: Leptospira interrogans).',
        src: { pdf: 'bact', page: 2 }
      },
      {
        id: 'f2',
        mat: 'Bacteriologia',
        q: 'Do que é composta a cápsula (camada mucosa) e quais são suas duas principais funções?',
        a: 'Composta por polissacarídeos. Funções: reservatório de água e nutrientes, e resistência a biocidas.',
        src: { pdf: 'bact', page: 7 }
      },
      {
        id: 'f3',
        mat: 'Bacteriologia',
        q: 'Quais substâncias citadas nos slides danificam/rompem a membrana celular bacteriana?',
        a: 'Alguns álcoois, compostos de amônio quaternário (desinfetantes) e polimixinas (antibióticos).',
        src: { pdf: 'bact', page: 9 }
      },
      {
        id: 'f4',
        mat: 'Bacteriologia',
        q: 'Qual a diferença funcional entre Flagelo e Fímbrias de adesão?',
        a: 'Flagelo confere motilidade natatória à célula (ex.: Helicobacter pylori). Fímbrias atuam principalmente na adesão às mucosas (ex.: Neisseria gonorrhoeae; nota: pili tipo IV podem mediar motilidade por retração).',
        src: { pdf: 'bact', page: 20, ext: 'Quinn et al.' }
      },
      {
        id: 'f5',
        mat: 'Bacteriologia',
        q: 'Quais antibióticos agem nas subunidades ribossômicas 30S e 50S das bactérias?',
        a: '30S: estreptomicina e gentamicina. 50S: eritromicina e cloranfenicol.',
        src: { pdf: 'bact', page: 24 }
      },
      {
        id: 'f6',
        mat: 'Bacteriologia',
        q: 'O que diferencia estruturalmente a parede Gram-positiva da Gram-negativa?',
        a: 'Gram+: peptidoglicano espesso + ácidos teicoico e lipoteicoico. Gram-: peptidoglicano fino + membrana externa com porinas, lipoproteínas e LPS (lipopolissacarídeos).',
        src: { pdf: 'bact', page: 13 }
      },
      {
        id: 'f7',
        mat: 'Bacteriologia',
        q: 'Qual é a sequência da coloração de Gram e por que Gram- fica rosa?',
        a: 'Cristal Violeta (1 min) → Lugol (1 min) → Álcool-Acetona (gotejar) → Fucsina (30 s). Na Gram-, o álcool rompe o LPS e remove os corantes iniciais, permitindo a fixação da fucsina.',
        src: { pdf: 'bact', page: 16 }
      },
      {
        id: 'f8',
        mat: 'Bacteriologia',
        q: 'O que acontece quando uma bactéria Gram-negativa morre e libera Lipídeo A?',
        a: 'O Lipídeo A atua como endotoxina, causando febre, dilatação de vasos sanguíneos, choque e coágulos sanguíneos.',
        src: { pdf: 'bact', page: 15 }
      },
      {
        id: 'f9',
        mat: 'Bacteriologia',
        q: 'Como se diferenciam as duas bactérias de parede atípica (Mycoplasma vs Mycobacterium)?',
        a: 'Mycoplasma sp. (ex.: M. haemofelis) NÃO tem parede celular (resistência intrínseca a beta-lactâmicos) e possui esteróis/colesterol na membrana. Mycobacterium sp. (BAAR) tem ácidos micólicos (mycomembrana) que impedem corantes comuns, sendo corado por Ziehl-Neelsen.',
        src: { pdf: 'bact', page: 17, ext: 'Quinn et al.' }
      },

      // Micologia (9)
      {
        id: 'f10',
        mat: 'Micologia',
        q: 'Por que os fungos são próximos dos vegetais na aparência, mas no metabolismo são diferentes?',
        a: 'São eucariontes que, apesar de características próximas aos vegetais (como parede celular), têm proximidade maior com o metabolismo das células animais.',
        src: { pdf: 'mico', page: 2 }
      },
      {
        id: 'f11',
        mat: 'Micologia',
        q: 'Quais componentes formam a parede celular dos fungos?',
        a: 'Oligossacarídeo, manoproteína, quitina e glucano (beta-1,3 e beta-1,6 glucanos).',
        src: { pdf: 'mico', page: 4 }
      },
      {
        id: 'f12',
        mat: 'Micologia',
        q: 'Diferencie Leveduras de Fungos Filamentosos (morfologia, colônia e reprodução).',
        a: 'Leveduras: unicelulares, ovais, colônias cremosas/mucoides/pastosas, reproduzem por brotamento ou fissão binária. Filamentosos: multicelulares (hifas septadas ou cenocíticas formando micélio), colônias algodonosas (bolores) ou cogumelos, reproduzindo-se por esporos assexuados (conídios/esporangiósporos), fragmentação ou via sexuada.',
        src: { pdf: 'mico', page: 6 }
      },
      {
        id: 'f13',
        mat: 'Micologia',
        q: 'Qual a diferença entre Conídios e Esporangiósporos na reprodução assexuada?',
        a: 'Esporangiósporos formam-se dentro de um esporângio (ex.: Rhizopus spp., hifas pouco septadas). Conídios formam-se externamente em fiálides/conidióforos (ex.: Aspergillus spp., hifas septadas).',
        src: { pdf: 'mico', page: 12 }
      },
      {
        id: 'f14',
        mat: 'Micologia',
        q: 'Cite 3 fungos e as substâncias (antibióticos/micotoxinas/precursores) relacionados à proteção do substrato nos slides.',
        a: 'Penicillium sp. (Penicilina), Cephalosporium (Cefalosporina), Aspergillus fumigatus (Dictopiprazinas), Penicillium griseofulvum (Griseofulvina) e Aspergillus nidulans (equinocandina B, precursora da anidulafungina semissintética).',
        src: { pdf: 'mico', page: 14, ext: 'Quinn et al.' }
      },
      {
        id: 'f15',
        mat: 'Micologia',
        q: 'Como se classificam as micoses quanto à profundidade e quais são 4 fatores predisponentes à invasão fúngica oportunista?',
        a: 'Profundidade: superficiais/cutâneas, subcutâneas e sistêmicas (muitas atuam como oportunistas). Fatores predisponentes: imunossupressão, terapia antibiótica prolongada, incompetência imunológica, envelhecimento/desnutrição, umidade persistente, alta exposição fúngica e lesão tecidual.',
        src: { pdf: 'mico', page: 18 }
      },
      {
        id: 'f16',
        mat: 'Micologia',
        q: 'Quais são os 3 principais gêneros anamórficos de Dermatófitos citados em aula e como ocorre sua patogenia?',
        a: 'Microsporum sp., Trichophyton sp. e Epidermophyton sp. (humana). Os gêneros que acometem pelos em cães e gatos (Microsporum/Trichophyton) infectam talo e folículo piloso, enchendo os pelos de artrósporos viáveis por meses.',
        src: { pdf: 'mico', page: 19, ext: 'Greene/Sykes' }
      },
      {
        id: 'f17',
        mat: 'Micologia',
        q: 'Onde a Malassezia pachydermatis é normalmente encontrada e quando causa doença?',
        a: 'Levedura encontrada em pele de mamíferos e aves junto a glândulas sebáceas (região anal, conduto auditivo externo, lábios e interdígito). Causa otite externa e dermatites secundárias/oportunistas quando há alteração local de pH, umidade e temperatura.',
        src: { pdf: 'mico', page: 21 }
      },
      {
        id: 'f18',
        mat: 'Micologia',
        q: 'Compare a transmissão e os fatores de risco de Cryptococcus neoformans e Sporothrix schenckii / S. brasiliensis.',
        a: 'Cryptococcus: inalação a partir de fezes de pombos/aves; virulência por cápsula antifagocítica e crescimento em temperatura corpórea. Sporothrix: fungo dimórfico (25–30 °C filamentoso / 37 °C leveduriforme); inoculação por arranhadura/mordedura/trauma; felinos são chave (S. brasiliensis hiperendêmico no Brasil) e é zoonose.',
        src: { pdf: 'mico', page: 25, ext: 'Greene/Sykes' }
      },

      // Virologia (9)
      {
        id: 'f19',
        mat: 'Virologia',
        q: 'Por que os vírus são considerados parasitas intracelulares obrigatórios?',
        a: 'São acelulares, não possuem organelas nem metabolismo próprio, não respiram nem crescem sozinhos; dependem da célula hospedeira (ATP, nutrientes e maquinaria) para se replicar.',
        src: { pdf: 'viro', page: 2 }
      },
      {
        id: 'f20',
        mat: 'Virologia',
        q: 'Como é formado o capsídeo viral e quais os 3 formatos apresentados nos slides?',
        a: 'Formado por subunidades proteicas chamadas capsômeros; protege o genoma e participa da adesão. Formatos: poliédrico (HPV), helicoidal (H1N1) e complexo (bacteriófago).',
        src: { pdf: 'viro', page: 9 }
      },
      {
        id: 'f21',
        mat: 'Virologia',
        q: 'O que determina quais células um vírus pode invadir e replicar (tropismo)?',
        a: 'Primariamente a afinidade entre as moléculas virais (espículas/proteínas de envelope ou capsídeo) e os receptores celulares, associada à permissividade intracelular do hospedeiro.',
        src: { pdf: 'viro', page: 17, ext: 'Quinn et al.' }
      },
      {
        id: 'f22',
        mat: 'Virologia',
        q: 'Quais famílias virais causam: Parvovirose canina, Hepatite infecciosa canina e Meningoencefalite bovina?',
        a: 'Parvoviridae (DNA fita simples não envelopado), Adenoviridae (DNA fita dupla não envelopado) e Herpesviridae (atualmente Orthoherpesviridae no ICTV — DNA fita dupla envelopado, com latência vitalícia).',
        src: { pdf: 'viro', page: 14, ext: 'ICTV; Greene/Sykes' }
      },
      {
        id: 'f23',
        mat: 'Virologia',
        q: 'Quais famílias virais causam: PIF, Raiva, Calicivírus felino e FIV/FeLV/CAE?',
        a: 'PIF: Coronaviridae; Raiva: Rhabdoviridae (Lyssavirus); Calicivírus felino: Caliciviridae (não envelopado); FIV, FeLV e Artrite Encefalite Caprina (CAE): Retroviridae (transcriptase reversa e provírus).',
        src: { pdf: 'viro', page: 15, ext: 'ICTV; Greene/Sykes' }
      },
      {
        id: 'f24',
        mat: 'Virologia',
        q: 'Qual é a sequência das 6 etapas da replicação viral?',
        a: '1. Adsorção/ancoragem → 2. Penetração → 3. Desnudamento/descapsidação → 4. Biossíntese → 5. Montagem → 6. Liberação.',
        src: { pdf: 'viro', page: 16 }
      },
      {
        id: 'f25',
        mat: 'Virologia',
        q: 'Como difere tipicamente a liberação de um vírus envelopado da de um não envelopado?',
        a: 'Vírus envelopados saem por brotamento (levando parte da membrana celular como envelope). Vírus não envelopados saem tipicamente por ruptura da membrana (lise celular).',
        src: { pdf: 'viro', page: 18 }
      },
      {
        id: 'f26',
        mat: 'Virologia',
        q: 'Qual a diferença entre ciclo lítico e ciclo lisogênico nos bacteriófagos?',
        a: 'Lítico: replica e lisa (mata) a célula bacteriana. Lisogênico: o genoma viral integra-se ao cromossomo bacteriano (ou mantém-se como profago epissomal) e replica com a bactéria sem lise imediata.',
        src: { pdf: 'viro', page: 21 }
      },
      {
        id: 'f27',
        mat: 'Virologia',
        q: 'Que impacto o bacteriófago tem em C. diphtheriae, C. botulinum e E. coli?',
        a: 'Torna essas bactérias muito mais patogênicas (conversão lisogênica): elas apenas produzem determinadas exotoxinas quando possuem o genoma do bacteriófago (ex.: corinefago beta e fagos de C. botulinum tipos C/D).',
        src: { pdf: 'viro', page: 22, ext: 'Quinn et al.' }
      },

      // Parasitologia (9)
      {
        id: 'f28',
        mat: 'Parasitologia',
        q: 'Como se dividem os Helmintos e cite um exemplo de cada subgrupo visto nos slides.',
        a: 'Nematelmintos (cilíndricos — ex.: Ancylostoma, Strongyloides, Dirofilaria) e Platelmintos (achatados), divididos em Cestóides (em fita — Dipylidium caninum) e Trematóides (em folha — Fasciola hepatica).',
        src: { pdf: 'para', page: 4 }
      },
      {
        id: 'f29',
        mat: 'Parasitologia',
        q: 'Quais são as vias de infecção de Ancylostoma caninum no cão e como ocorre a via transmamária?',
        a: 'Penetração cutânea da L3, ingestão oral (ou de hospedeiro paratênico) e via transmamária. L3 que atingem os pulmões migram para músculos esqueléticos e ficam latentes; na prenhez reativam e são eliminadas no leite (~3 semanas pós-parto).',
        src: { pdf: 'para', page: 6 }
      },
      {
        id: 'f30',
        mat: 'Parasitologia',
        q: 'Por onde a larva L3 de Ancylostoma caninum passa após penetrar a pele até virar adulta?',
        a: 'Circulação sanguínea → pulmões (vira L4 nos brônquios e traqueia) → é deglutida e migra para o intestino delgado (período pré-patente 15 a 18 dias). Em humanos causa Larva Migrans Cutânea.',
        src: { pdf: 'para', page: 6, ext: 'Bowman/Georgis' }
      },
      {
        id: 'f31',
        mat: 'Parasitologia',
        q: 'Onde vivem os adultos de Dirofilaria immitis, qual o estágio diagnóstico no cão e onde ocorre a maturação no mosquito?',
        a: 'Adultos vivem 5–10 anos no coração/artérias pulmonares. O estágio diagnóstico são as microfilárias no sangue periférico. No mosquito evoluem de microfilária → L1 → L2 → L3 nos túbulos de Malpighi.',
        src: { pdf: 'para', page: 7 }
      },
      {
        id: 'f32',
        mat: 'Parasitologia',
        q: 'Qual é o hospedeiro intermediário da Fasciola hepatica, sua forma infectante e quantas metacercárias um caramujo pode gerar?',
        a: 'Hospedeiro intermediário: caramujo (limneídeo). Forma infectante: metacercária encistada em plantas aquáticas. Um caramujo infectado pode gerar mais de 600 metacercárias.',
        src: { pdf: 'para', page: 11 }
      },
      {
        id: 'f33',
        mat: 'Parasitologia',
        q: 'Qual a diferença típica de longevidade da Fasciola hepatica entre ovinos e bovinos não tratados?',
        a: 'Nos slides: em ovinos não tratados costuma persistir por anos; em bovinos a duração média costuma ser menor (frequentemente inferior a um ano, embora infecções mais longas possam ocorrer).',
        src: { pdf: 'para', page: 11, ext: 'Bowman/Georgis' }
      },
      {
        id: 'f34',
        mat: 'Parasitologia',
        q: 'Descreva o ciclo de Dipylidium caninum ("verme da pulga").',
        a: 'Adultos no intestino liberam proglotes grávidas nas fezes → liberam pacotes de ovos (oncosferas) → larva de pulga ingere → vira cisticercoide na pulga adulta → hospedeiro definitivo (cão/gato/humano) infecta-se ao ingerir a pulga.',
        src: { pdf: 'para', page: 12, ext: 'Bowman/Georgis' }
      },
      {
        id: 'f35',
        mat: 'Parasitologia',
        q: 'Na Giardia spp., qual a diferença entre Cisto e Trofozoíto?',
        a: 'O cisto é a forma infectante e de resistência ambiental (eliminado nas fezes; dose infectante muito baixa, a partir de ~10 cistos em hospedeiros suscetíveis). O trofozoíto é a forma aderida ao intestino delgado responsável pelos sinais clínicos.',
        src: { pdf: 'para', page: 14, ext: 'Bowman/Georgis; CDC' }
      },
      {
        id: 'f36',
        mat: 'Parasitologia',
        q: 'Como ocorre e onde se completa o desencistamento da Giardia spp.?',
        a: 'O gatilho inicia no estômago (pH ácido, temperatura e suco gástrico), culminando na liberação dos trofozoítos no intestino delgado proximal (duodeno).',
        src: { pdf: 'para', page: 14, ext: 'CDC; Bowman/Georgis' }
      }
    ];

    const RELAMPAGO = [
      // Bacteriologia (7)
      {
        mat: 'Bacteriologia',
        q: 'Cão com sepse grave após lise maciça de bactérias Gram-negativas (febre, vasodilatação, choque e CID). Qual molécula foi liberada?',
        opts: [
          'Lipídeo A da membrana externa',
          'Ácido dipicolínico do esporo',
          'Ácido teicoico da camada espessa',
          'Ácido micólico da mycomembrana'
        ],
        ok: 0,
        dicaErro: 'Lembre da membrana externa exclusiva de Gram-negativas: o LPS possui uma porção lipídica tóxica liberada na morte bacteriana.',
        exp: 'Na lise de Gram-negativas ocorre liberação do Lipídeo A (endotoxina do LPS), desencadeando febre, vasodilatação, choque endotóxico e CID.',
        src: { pdf: 'bact', page: 15, ext: 'Quinn et al.' }
      },
      {
        mat: 'Bacteriologia',
        q: 'Lâmina corada por Ziehl-Neelsen mostra bastões avermelhados dentro de macrófagos de um gato. Qual estrutura da parede exigiu essa técnica?',
        opts: [
          'Peptidoglicano espesso com porinas',
          'Ácidos micólicos da mycomembrana',
          'Cápsula de polissacarídeo externo',
          'Esteróis de colesterol na membrana'
        ],
        ok: 1,
        dicaErro: 'Ziehl-Neelsen identifica BAAR (Mycobacterium sp.): o que torna essa parede tão cerosa que bloqueia corantes comuns?',
        exp: 'Mycobacterium sp. (BAAR) possui ácidos micólicos que retêm a fucsina aquecida após descoloração com álcool-ácido.',
        src: { pdf: 'bact', page: 17, ext: 'Quinn et al.' }
      },
      {
        mat: 'Bacteriologia',
        q: 'No modelo clássico em tubo sólido, cultivo mostra crescimento exclusivamente no FUNDO do tubo. Qual perfil explica esse padrão?',
        opts: [
          'Falta clássica de catalase e SOD',
          'Possui catalase e SOD em alta taxa',
          'Possui apenas SOD sem usar oxigênio',
          'Consome O2 elevado apenas na superfície'
        ],
        ok: 0,
        dicaErro: 'Crescimento restrito ao fundo indica anaeróbio estrito: faltam as enzimas que neutralizam peróxido e radicais superóxido.',
        exp: 'No modelo clássico, anaeróbios estritos (ex.: Clostridium sp.) crescem apenas no fundo por ausência/baixa atividade de catalase e SOD.',
        src: { pdf: 'bact', page: 31, ext: 'Quinn et al.' }
      },
      {
        mat: 'Bacteriologia',
        q: 'Qual estrutura bacteriana promove principalmente adesão às mucosas do hospedeiro, diferentemente do flagelo natatório?',
        opts: [
          'Flagelo polar ou peritríquio',
          'Plasmídeo extracromossômico',
          'Fímbrias de adesão bacterianas',
          'Inclusão citoplasmática de gás'
        ],
        ok: 2,
        dicaErro: 'Flagelo impulsiona a célula; qual apêndice proteico atua como ligante às mucosas (ex.: N. gonorrhoeae)?',
        exp: 'Fímbrias de adesão ligam-se a mucosas do hospedeiro (nota: pili tipo IV podem mediar motilidade por retração), enquanto flagelos promovem natação.',
        src: { pdf: 'bact', page: 21, ext: 'Quinn et al.' }
      },
      {
        mat: 'Bacteriologia',
        q: 'Qual bactéria NÃO possui parede celular e estabiliza sua membrana plasmática trilaminar com esteróis como colesterol?',
        opts: [
          'Bacillus anthracis',
          'Staphylococcus aureus',
          'Escherichia coli',
          'Mycoplasma haemofelis'
        ],
        ok: 3,
        dicaErro: 'Pense no agente atípico pleomórfico naturalmente resistente a todos os beta-lactâmicos por falta de peptidoglicano.',
        exp: 'Mycoplasma sp. (ex.: M. haemofelis) não possui parede celular e incorpora esteróis na membrana plasmática.',
        src: { pdf: 'bact', page: 17, ext: 'Quinn et al.' }
      },
      {
        mat: 'Bacteriologia',
        q: 'Um felino com micoplasmose é tratado com amoxicilina (beta-lactâmico) sem melhora clínica. Qual característica explica a resistência intrínseca?',
        opts: [
          'Cápsula espessa de quitina fúngica',
          'Ausência completa de peptidoglicano',
          'Produção de endosporos com cálcio',
          'Excesso de ácido teicoico na parede'
        ],
        ok: 1,
        dicaErro: 'Beta-lactâmicos bloqueiam a síntese da parede de peptidoglicano: o que acontece quando a bactéria não tem essa estrutura?',
        exp: 'Como Mycoplasma spp. não possuem parede celular nem peptidoglicano, apresentam resistência intrínseca a penicilinas e cefalosporinas.',
        src: { pdf: 'bact', page: 17, ext: 'Quinn et al.' }
      },
      {
        mat: 'Bacteriologia',
        q: 'Um antibiograma avalia inibidores da síntese proteica bacteriana. Qual par de fármacos atua especificamente na subunidade ribossômica 30S?',
        opts: [
          'Eritromicina e cloranfenicol',
          'Polimixina B e amônio quaternário',
          'Estreptomicina e gentamicina',
          'Penicilina G e cefalexina'
        ],
        ok: 2,
        dicaErro: 'Eritromicina e cloranfenicol ligam-se à subunidade 50S; os aminoglicosídeos citados nos slides ligam-se à menor.',
        exp: 'Estreptomicina e gentamicina fixam-se na subunidade ribossômica 30S, enquanto eritromicina e cloranfenicol atuam na 50S.',
        src: { pdf: 'bact', page: 24 }
      },

      // Micologia (6)
      {
        mat: 'Micologia',
        q: 'Gato no Brasil com úlceras faciais após brigas; citologia mostra leveduras e cultivo a 25–30 °C cresce filamentoso. Qual o agente?',
        opts: [
          'Malassezia pachydermatis',
          'Sporothrix spp.',
          'Microsporum canis',
          'Cryptococcus neoformans'
        ],
        ok: 1,
        dicaErro: 'Fungo termicamente dimórfico transmitido por arranhadura ou mordedura de felinos, com elevado potencial zoonótico!',
        exp: 'Sporothrix spp. (S. schenckii nos slides; S. brasiliensis é o principal agente hiperendêmico em gatos no Brasil) é termicamente dimórfico.',
        src: { pdf: 'mico', page: 25, ext: 'Greene/Sykes' }
      },
      {
        mat: 'Micologia',
        q: 'Gato com granuloma nasal ("nariz de palhaço") e sinais neurológicos; vive em local com pombos. Qual fator antifagocítico o agente apresenta?',
        opts: [
          'Cápsula polissacarídica espessa',
          'Artrósporos queratinofílicos',
          'Endosporos com ácido dipicolínico',
          'Hifas cenocíticas com esporângio'
        ],
        ok: 0,
        dicaErro: 'Associado a fezes de pombos, esse fungo escapa dos macrófagos graças a um envoltório mucoide protetor.',
        exp: 'Cryptococcus neoformans é inalado a partir de fezes de aves e possui cápsula antifagocítica além de crescer à temperatura corpórea.',
        src: { pdf: 'mico', page: 23, ext: 'Greene/Sykes' }
      },
      {
        mat: 'Micologia',
        q: 'Cão com otite externa bilateral e dermatite seborreica pruriginosa; citologia revela leveduras ovais de compartimento único. Agente provável?',
        opts: [
          'Aspergillus fumigatus',
          'Malassezia pachydermatis',
          'Trichophyton mentagrophytes',
          'Rhizopus nigricans'
        ],
        ok: 1,
        dicaErro: 'Levedura lipofílica comensal de áreas ricas em glândulas sebáceas que prolifera de forma oportunista!',
        exp: 'Malassezia pachydermatis coloniza conduto auditivo, região anal, lábios e interdígito, causando otite e dermatite secundárias.',
        src: { pdf: 'mico', page: 21 }
      },
      {
        mat: 'Micologia',
        q: 'Pelos quebradiços ao redor de alopecia circular apresentam artrósporos viáveis por meses no ambiente. Qual perfil nutricional explica o quadro?',
        opts: [
          'Produção de endotoxina lipídica',
          'Fissão binária em meio sebáceo',
          'Digestão queratinofílica de pelos',
          'Dependência estrita de fezes de aves'
        ],
        ok: 2,
        dicaErro: 'Os dermatófitos (Microsporum, Trichophyton) consomem a proteína estrutural do talo e do folículo piloso.',
        exp: 'Dermatófitos são fungos filamentosos queratinófilos que infectam talo e folículo piloso, fragmentando o pelo repleto de artrósporos.',
        src: { pdf: 'mico', page: 19 }
      },
      {
        mat: 'Micologia',
        q: 'Qual polímero estrutural compõe a parede celular fúngica junto ao beta-glucano e às manoproteínas, servindo de PAMP ao sistema imune?',
        opts: [
          'Peptidoglicano reticulado',
          'Ácido lipoteicoico de membrana',
          'Lipídeo A da camada externa',
          'Quitina de N-acetilglicosamina'
        ],
        ok: 3,
        dicaErro: 'Peptidoglicano e Lipídeo A são bacterianos; procure o homopolímero clássico da parede de fungos!',
        exp: 'A parede fúngica contém quitina, glucano (beta-1,3 e beta-1,6), manoproteína e oligossacarídeo.',
        src: { pdf: 'mico', page: 4, ext: 'Quinn et al.' }
      },
      {
        mat: 'Micologia',
        q: 'Na reprodução assexuada de fungos filamentosos, como diferem os esporos formados por Rhizopus spp. daqueles produzidos por Aspergillus spp.?',
        opts: [
          'Rhizopus: esporangiósporos; Aspergillus: conídios externos',
          'Rhizopus: zigósporos externos; Aspergillus: brotos leveduriformes',
          'Rhizopus: conídios em fiálides; Aspergillus: esporângios internos',
          'Rhizopus: fissão binária; Aspergillus: artrósporos na queratina'
        ],
        ok: 0,
        dicaErro: 'Um deles produz esporos dentro de uma bolsa (esporângio) e o outro produz esporos livres na ponta de conidióforos/fiálides.',
        exp: 'Esporangiósporos formam-se dentro de esporângios (Rhizopus spp.), enquanto conídios formam-se externamente em fiálides/conidióforos (Aspergillus spp.).',
        src: { pdf: 'mico', page: 12 }
      },

      // Virologia (6)
      {
        mat: 'Virologia',
        q: 'Filhote não vacinado com enterite hemorrágica grave por vírus de DNA fita simples NÃO envelopado e alta resistência ambiental. Família?',
        opts: [
          'Coronaviridae',
          'Parvoviridae',
          'Retroviridae',
          'Rhabdoviridae'
        ],
        ok: 1,
        dicaErro: 'Causador da parvovirose canina e panleucopenia felina: vírus pequeno, sem envelope e muito resistente a desinfetantes comuns.',
        exp: 'Parvoviridae (ssDNA linear não envelopado) engloba CPV-2, FPV e PPV, resistindo por longo período no ambiente.',
        src: { pdf: 'viro', page: 14, ext: 'Greene/Sykes' }
      },
      {
        mat: 'Virologia',
        q: 'Vírus em formato de projétil, com genoma de RNA fita simples negativa e envelope lipoproteico, causador da Raiva. A qual família pertence?',
        opts: [
          'Adenoviridae',
          'Caliciviridae',
          'Rhabdoviridae',
          'Herpesviridae'
        ],
        ok: 2,
        dicaErro: 'Pense na família de RNA fita simples negativa classicamente associada à encefalite rábica em mamíferos.',
        exp: 'Rhabdoviridae (-ssRNA linear envelopado, formato de projétil) inclui o vírus da Raiva (Lyssavirus) e VSV.',
        src: { pdf: 'viro', page: 15, ext: 'ICTV' }
      },
      {
        mat: 'Virologia',
        q: 'Um vírus ENVELOPADO concluiu a montagem dos vírions dentro da célula animal hospedeira. Por qual mecanismo ele é tipicamente liberado?',
        opts: [
          'Ruptura abrupta da parede celular',
          'Fissão binária no citoplasma',
          'Brotamento pela membrana celular',
          'Fragmentação direta do capsídeo'
        ],
        ok: 2,
        dicaErro: 'Ao sair da célula, esse tipo de vírus carrega um fragmento da bicamada lipídica do hospedeiro sem lisar imediatamente a célula.',
        exp: 'Vírus envelopados saem por brotamento (adquirindo o envelope lipoproteico); vírus não envelopados saem tipicamente por ruptura/lise da membrana.',
        src: { pdf: 'viro', page: 18 }
      },
      {
        mat: 'Virologia',
        q: 'Por que certas linhagens de Corynebacterium diphtheriae, Clostridium botulinum e Escherichia coli produzem potentes exotoxinas?',
        opts: [
          'Aquisição de genoma de bacteriófago',
          'Síntese de parede celular de quitina',
          'Formação de cistos em pH gástrico',
          'Perda total da membrana plasmática'
        ],
        ok: 0,
        dicaErro: 'Trata-se de conversão lisogênica: um vírus bacteriano temperado fornece os genes da toxina.',
        exp: 'Essas linhagens tornam-se toxigênicas quando carreiam o genoma de um bacteriófago específico (profago) no ciclo lisogênico.',
        src: { pdf: 'viro', page: 22, ext: 'Quinn et al.' }
      },
      {
        mat: 'Virologia',
        q: 'Qual família de vírus de RNA replica por intermediário de DNA via transcriptase reversa (provírus) e causa CAE, FIV e FeLV?',
        opts: [
          'Caliciviridae',
          'Herpesviridae',
          'Coronaviridae',
          'Retroviridae'
        ],
        ok: 3,
        dicaErro: 'Pense na família associada à síntese reversa de material genético e integração proviral em lentivírus e oncovírus.',
        exp: 'Retroviridae (+ssRNA diploide envelopado) replica via transcriptase reversa e integra-se como provírus, causando CAE, FIV, FeLV, BLV e EIAV.',
        src: { pdf: 'viro', page: 15, ext: 'ICTV; Greene/Sykes' }
      },
      {
        mat: 'Virologia',
        q: 'Gato com úlceras orais extensas e doença respiratória por +ssRNA NÃO envelopado. Qual vírus e família explicam a maior resistência ambiental?',
        opts: [
          'FHV-1 da família Herpesviridae',
          'FCoV da família Coronaviridae',
          'FCV da família Caliciviridae',
          'FeLV da família Retroviridae'
        ],
        ok: 2,
        dicaErro: 'Considere qual dos agentes respiratórios felinos apresenta capsídeo nu e causa estomatite/úlceras orais.',
        exp: 'O Calicivírus Felino (FCV, família Caliciviridae) é +ssRNA não envelopado, associado a úlceras orais e maior resistência ambiental.',
        src: { pdf: 'viro', page: 14, ext: 'Greene/Sykes' }
      },

      // Parasitologia (6)
      {
        mat: 'Parasitologia',
        q: 'Ninhada de filhotes recém-nascidos com ancilostomíase grave sem acesso à rua. Como ocorreu a transmissão a partir da cadela?',
        opts: [
          'Passagem direta de ovos na pele íntegra',
          'Ingestão de pulgas com cisticercoide',
          'Picada de mosquito nos túbulos renais',
          'Reativação de L3 musculares pelo leite'
        ],
        ok: 3,
        dicaErro: 'Considere a rota em que larvas somáticas da cadela alcançam a ninhada durante a amamentação.',
        exp: 'Em Ancylostoma caninum, L3 latentes nos músculos esqueléticos reativam na prenhez e são eliminadas no leite (~3 semanas pós-parto).',
        src: { pdf: 'para', page: 6, ext: 'Bowman/Georgis' }
      },
      {
        mat: 'Parasitologia',
        q: 'Cão cardiopata com teste positivo para Dirofilaria immitis e microfilárias no sangue. Qual é o vetor e onde ocorre a muda L1→L3?',
        opts: [
          'Pulga — no intestino da forma larval',
          'Mosquito — nos túbulos de Malpighi',
          'Caramujo — no hepatopâncreas aquático',
          'Carrapato — nas glândulas salivares'
        ],
        ok: 1,
        dicaErro: 'No "verme do coração", lembre do inseto voador hematófago e do órgão excretor onde ocorre a maturação larvária.',
        exp: 'Na Dirofilaria immitis, o mosquito ingere microfilárias sanguíneas que evoluem de L1 até L3 infectante nos túbulos de Malpighi.',
        src: { pdf: 'para', page: 7, ext: 'Bowman/Georgis' }
      },
      {
        mat: 'Parasitologia',
        q: 'Rebanho ovino pastando em várzea alagada com caramujos desenvolve parasitismo biliar. Qual é a forma infectante ingerida pelo ovino?',
        opts: [
          'Miracídio ciliado livre na água',
          'Cisto tetranucleado no solo seco',
          'Metacercária em planta aquática',
          'Proglote grávida nas fezes frescas'
        ],
        ok: 2,
        dicaErro: 'Na Fasciola hepatica, a cercária liberada pelo caramujo encista-se sobre a vegetação aguardando ingestão.',
        exp: 'A forma infectante de Fasciola hepatica para o hospedeiro definitivo é a metacercária encistada em plantas aquáticas.',
        src: { pdf: 'para', page: 11, ext: 'Bowman/Georgis' }
      },
      {
        mat: 'Parasitologia',
        q: 'Tutor observa proglotes móveis ("grãos de arroz") nas fezes do cão com pulgas. Qual estágio infectante o cão ingeriu?',
        opts: [
          'Cisticercoide na pulga adulta',
          'Oncosfera livre na água parada',
          'Larva L4 nos brônquios pulmonares',
          'Metacercária aderida ao pasto úmido'
        ],
        ok: 0,
        dicaErro: 'No Dipylidium caninum ("verme da pulga"), o cão se infecta ao abocanhar/engolir o ectoparasita hospedeiro intermediário.',
        exp: 'O cão infecta-se por Dipylidium caninum ao ingerir pulgas adultas (ou piolhos mastigadores) contendo a larva cisticercoide.',
        src: { pdf: 'para', page: 12, ext: 'Bowman/Georgis' }
      },
      {
        mat: 'Parasitologia',
        q: 'Qual é a dose infectante mínima clássica de cistos de Giardia spp. citada como suficiente para infectar hospedeiros suscetíveis?',
        opts: [
          'Cerca de 10.000 cistos viáveis',
          'Pelo menos 600 cistos maduros',
          'Apenas cerca de 10 cistos',
          'Aproximadamente 1.000 cistos'
        ],
        ok: 2,
        dicaErro: 'Diferencie a elevada carga eliminada diariamente nas fezes da diminuta dose necessária para iniciar infecção hídrica ou oral!',
        exp: 'Embora um cão elimine milhares de cistos/g de fezes (~10.000), experimentos clássicos em humanos mostraram infecção com ~10 cistos.',
        src: { pdf: 'para', page: 14, ext: 'Bowman/Georgis; CDC' }
      },
      {
        mat: 'Parasitologia',
        q: 'Pessoas andando descalças em área de praia frequentada por cães desenvolvem lesões serpiginosas pruriginosas na pele por L3. Qual é o agente?',
        opts: [
          'Ancylostoma spp.',
          'Dirofilaria immitis',
          'Fasciola hepatica',
          'Dipylidium caninum'
        ],
        ok: 0,
        dicaErro: 'Trata-se da clássica Larva Migrans Cutânea ("bicho geográfico"), causada por larvas L3 de nematelminto de cães e gatos.',
        exp: 'Larvas L3 de Ancylostoma caninum e A. braziliense no solo penetram a pele humana provocando Larva Migrans Cutânea.',
        src: { pdf: 'para', page: 6, ext: 'Bowman/Georgis' }
      }
    ];

    const OBJETIVAS = [
      // ==================== SIMULADO 1 (12 questões: 3 Bact, 3 Mico, 3 Viro, 3 Para | 4 mc, 3 vf, 3 caso, 2 topografia) ====================
      {
        id: 'o1', sim: 1, mat: 'Bacteriologia', tipo: 'topografia',
        contexto: 'Na bancada de microbiologia, um esfregaço purulento é submetido à coloração diferencial de Gram na sequência: Cristal Violeta (1 min), Lugol (1 min), Álcool-Acetona (gotejar) e Fucsina (30 s). Ao microscópio, observam-se bacilos cor-de-rosa e cocos roxos.',
        q: 'Com base na arquitetura da parede celular, o que explica a coloração rosa assumida pelos bacilos observados na lâmina?',
        opts: [
          'Sua membrana externa impede o álcool-acetona de remover o complexo cristal violeta-iodo.',
          'Peptidoglicano fino e LPS permitem remoção do corante inicial e fixação da fucsina.',
          'Seu peptidoglicano espesso rico em ácido teicoico absorve a fucsina apenas na última etapa.',
          'Sua mycomembrana rica em ácidos micólicos repele o cristal violeta e fixa corantes rosados.'
        ],
        ok: 1,
        dicaErro: 'Compare a espessura do peptidoglicano e o efeito do álcool-acetona sobre a camada lipídica externa (LPS) das Gram-negativas.',
        explicacaoOpcoes: [
          'Nas Gram-negativas a membrana externa com LPS é rompida pelo álcool-acetona, não impedindo a saída do corante inicial.',
          'Em bactérias Gram-negativas o peptidoglicano é fino e há LPS externo; o álcool-acetona rompe o LPS e descora a célula, permitindo a contracoloração pela fucsina (rosa).',
          'Peptidoglicano espesso com ácido teicoico caracteriza bactérias Gram-positivas, que retêm o cristal violeta e ficam roxas.',
          'Ácidos micólicos (mycomembrana) pertencem a Mycobacterium spp. (BAAR), visualizados por Ziehl-Neelsen, não pelo Gram.'
        ],
        exp: 'Bacilos cor-de-rosa no Gram são Gram-negativos: o álcool-acetona rompe a camada de LPS e remove os corantes iniciais do peptidoglicano fino, permitindo a fixação da fucsina.',
        src: { pdf: 'bact', page: 16 }
      },
      {
        id: 'o2', sim: 1, mat: 'Bacteriologia', tipo: 'caso', especie: 'Canino',
        contexto: 'Um cão com piometra/peritonite bacteriana por Escherichia coli evolui subitamente após antibioticoterapia bactericida com febre alta, vasodilatação periférica, hipotensão, choque e coagulação intravascular disseminada.',
        q: 'Qual componente estrutural liberado pela morte maciça dessas bactérias Gram-negativas desencadeou esse quadro endotóxico?',
        opts: [
          'Ácido dipicolínico do endosporo',
          'Ácido lipoteicoico da parede',
          'Lipídeo A da membrana externa',
          'Ácido micólico da mycomembrana'
        ],
        ok: 2,
        dicaErro: 'Procure a fração tóxica do lipopolissacarídeo (LPS) exclusiva da membrana externa das Gram-negativas.',
        explicacaoOpcoes: [
          'O ácido dipicolínico associado ao cálcio integra o cerne de resistência de endosporos de Gram-positivas (Clostridium/Bacillus), não de E. coli.',
          'O ácido lipoteicoico está presente na parede espessa das bactérias Gram-positivas, ausente na membrana externa de Gram-negativas.',
          'O Lipídeo A é a porção tóxica (endotoxina) do LPS na membrana externa de Gram-negativas, liberada na lise e responsável por febre, choque e CID.',
          'Ácidos micólicos compõem a parede cerosa de micobactérias (BAAR), não a endotoxina de enterobactérias.'
        ],
        exp: 'Na morte de bactérias Gram-negativas ocorre liberação do Lipídeo A do LPS, que atua como endotoxina provocando febre, vasodilatação, choque e coágulos.',
        src: { pdf: 'bact', page: 15, ext: 'Quinn et al.' }
      },
      {
        id: 'o3', sim: 1, mat: 'Bacteriologia', tipo: 'vf',
        q: 'Sobre o modelo didático clássico do efeito do oxigênio no crescimento bacteriano em tubo sólido, analise as afirmativas:',
        afirmacoes: [
          'Anaeróbios estritos (ex.: Clostridium sp.) crescem no fundo do tubo por deficiência clássica de catalase e superóxido-dismutase (SOD).',
          'Anaeróbios facultativos (ex.: Escherichia coli) crescem em todo o tubo, com maior densidade no topo, possuindo catalase e SOD.',
          'Anaeróbios aerotolerantes (ex.: Streptococcus sp.) crescem apenas na superfície do ágar por utilizarem oxigênio via catalase.',
          'Microaerófilos (ex.: Campylobacter sp.) crescem em faixa intermediária com baixa concentração de O2, sendo sensíveis a níveis elevados.'
        ],
        opts: [
          'I, II e IV, apenas.',
          'I e II, apenas.',
          'II e IV, apenas.',
          'I, II, III e IV (todas).'
        ],
        ok: 0,
        dicaErro: 'Compare o padrão uniforme dos aerotolerantes (que toleram o oxigênio sem utilizá-lo) com o crescimento superficial dos aeróbios.',
        explicacaoOpcoes: [
          'No modelo didático clássico, I (Clostridium no fundo por falta de defesas antioxidantes), II (E. coli facultativa) e IV (Campylobacter microaerófilo) estão corretas; aerotolerantes crescem em todo o tubo sem usar O2.',
          'Incompleta: omite o comportamento correto dos microaerófilos em faixa intermediária de baixo O2.',
          'Incompleta: omite o crescimento basal dos anaeróbios estritos no fundo do tubo.',
          'Inclui erroneamente a afirmação sobre aerotolerantes crescerem apenas na superfície via catalase.'
        ],
        exp: 'Estão corretas I, II e IV. No modelo clássico, anaeróbios aerotolerantes (Streptococcus sp.) crescem uniformemente por todo o tubo sem utilizar oxigênio e sem catalase.',
        src: { pdf: 'bact', page: 31, ext: 'Quinn et al.' }
      },
      {
        id: 'o7', sim: 1, mat: 'Micologia', tipo: 'caso', especie: 'Felino',
        contexto: 'Um felino macho inteiro de vida livre apresenta lesões ulceradas com crostas no plano nasal e membros após brigas; o tutor exibe nódulo ulcerado no punho seguindo trajeto linfático. Na citologia veem-se leveduras alongadas, enquanto no cultivo a 25–30 °C crescem colônias filamentosas.',
        q: 'Qual agente fúngico e comportamento biológico explicam esse achado clínico e laboratorial?',
        opts: [
          'Complexo Sporothrix (S. brasiliensis / S. schenckii) — dimórfico zoonótico',
          'Malassezia pachydermatis — levedura estrita associada a glândulas sebáceas',
          'Microsporum canis — dermatófito filamentoso transmitido por inalação aérea',
          'Cryptococcus neoformans — levedura encapsulada oriunda de fezes de roedores'
        ],
        ok: 0,
        dicaErro: 'Observe a mudança de forma conforme a temperatura (25–30 °C vs 37 °C) e a transmissão por arranhadura/mordedura felina com risco zoonótico!',
        explicacaoOpcoes: [
          'O complexo Sporothrix (S. schenckii nos slides; S. brasiliensis hiperendêmico em felinos no Brasil) é termicamente dimórfico (filamentoso a 25–30 °C, leveduriforme a 37 °C) e transmitido por arranhadura/mordedura.',
          'Malassezia pachydermatis não é fungo dimórfico nem causa lesões ulceradas linfocutâneas zoonóticas por arranhadura.',
          'Microsporum canis é um dermatófito filamentoso queratinófilo transmitido por contato direto ou fômites com artrosporos, não por inalação.',
          'Cryptococcus neoformans é uma levedura encapsulada adquirida por inalação a partir de fezes de aves/pombos, não de roedores.'
        ],
        exp: 'Sporothrix (S. brasiliensis no cenário felino brasileiro / S. schenckii nos slides) é termicamente dimórfico, transmitido por inoculação direta de gatos.',
        src: { pdf: 'mico', page: 25, ext: 'Greene/Sykes' }
      },
      {
        id: 'o8', sim: 1, mat: 'Micologia', tipo: 'mc',
        q: 'Sobre a epidemiologia e os fatores de virulência de Cryptococcus neoformans na Medicina Veterinária, assinale a alternativa CORRETA:',
        opts: [
          'A transmissão ocorre pela picada de pulgas infectadas com formas leveduriformes.',
          'As aves desenvolvem pneumonia fatal aguda poucos dias após colonizarem o intestino.',
          'A virulência envolve cápsula antifagocítica e crescimento a 37 °C.',
          'A infecção restringe-se a felinos domésticos, poupando cães, bovinos e equinos.'
        ],
        ok: 2,
        dicaErro: 'Lembre de como o fungo sobrevive dentro do hospedeiro mamífero sem ser destruído pelos macrófagos alveolares.',
        explicacaoOpcoes: [
          'A transmissão de Cryptococcus neoformans ocorre por inalação de propágulos a partir de excretas secas de pombos/aves, não por pulgas.',
          'As aves podem excretar o microrganismo nas fezes por meses sem desenvolver doença clínica.',
          'Seus dois principais fatores de virulência destacados são a cápsula (antifagocítica) e a capacidade de crescer na temperatura corpórea.',
          'Além de gatos (quadros nasais/respiratórios), acomete cães (forte tropismo por SNC e olhos), bovinos e equinos.'
        ],
        exp: 'Cryptococcus neoformans é inalado a partir de fezes de aves/pombos e possui como fatores-chave a cápsula antifagocítica e o crescimento à temperatura corpórea.',
        src: { pdf: 'mico', page: 23, ext: 'Greene/Sykes' }
      },
      {
        id: 'o9', sim: 1, mat: 'Micologia', tipo: 'vf',
        q: 'Em relação aos Dermatófitos e à patogenia da dermatofitose animal, analise as afirmativas:',
        afirmacoes: [
          'Os três gêneros anamórficos clássicos citados em aula são Microsporum sp., Trichophyton sp. e Epidermophyton sp.',
          'São leveduras unicelulares comensais das glândulas sebáceas do conduto auditivo externo.',
          'São fungos filamentosos queratinófilos restritos a tecidos queratinizados como pelos, pele e unhas.',
          'Na patogenia em cães e gatos (Microsporum/Trichophyton), infectam talo e folículo piloso formando artrósporos.'
        ],
        opts: [
          'I e III, apenas.',
          'III e IV, apenas.',
          'I, II e III, somente.',
          'I, III e IV, apenas.'
        ],
        ok: 3,
        dicaErro: 'Diferencie dermatófitos filamentosos queratinófilos da levedura lipofílica típica de otites externas.',
        explicacaoOpcoes: [
          'Incompleta: omite a invasão do talo e folículo piloso com formação de artrósporos em cães e gatos.',
          'Incompleta: omite os três principais gêneros anamórficos citados em aula.',
          'Inclui erroneamente a descrição de Malassezia pachydermatis e omite a patogenia pilosa.',
          'Microsporum, Trichophyton e Epidermophyton (humana; poupa pelos) são os gêneros clássicos; os agentes veterinários (Microsporum/Trichophyton) invadem talo e folículo piloso formando artrósporos.'
        ],
        exp: 'Estão corretas I, III e IV. A descrição de levedura comensal das glândulas sebáceas refere-se a Malassezia pachydermatis, e não aos dermatófitos.',
        src: { pdf: 'mico', page: 19, ext: 'Greene/Sykes' }
      },
      {
        id: 'o13', sim: 1, mat: 'Virologia', tipo: 'mc',
        q: 'Sobre a natureza biológica e a composição estrutural básica dos vírus, assinale a alternativa CORRETA:',
        opts: [
          'Realizam respiração celular aeróbia e síntese autônoma de ATP no vírion.',
          'São acelulares e parasitas intracelulares obrigatórios sem metabolismo próprio.',
          'Possuem envelope fosfolipídico recobrindo todas as classes de capsídeo viral.',
          'Multiplicam-se por fissão binária no citoplasma sem usar energia celular.'
        ],
        ok: 1,
        dicaErro: 'Pense na definição de vírus como "genoma funcional e parasita obrigatório": eles possuem ATP ou organelas próprias?',
        explicacaoOpcoes: [
          'Vírus não respiram nem possuem metabolismo energético próprio para sintetizar ATP.',
          'Vírus são acelulares, desprovidos de organelas ou metabolismo próprio, dependendo de ATP, nutrientes e maquinaria da célula hospedeira.',
          'Existem vírus envelopados (ex.: Orthoherpesviridae) e vírus não envelopados/nus (ex.: Parvoviridae e Caliciviridae).',
          'Vírus não realizam fissão binária; replicam-se por síntese e montagem de componentes usando a maquinaria hospedeira.'
        ],
        exp: 'Vírus são entidades acelulares e parasitas intracelulares obrigatórios, sem organelas ou metabolismo próprio.',
        src: { pdf: 'viro', page: 2 }
      },
      {
        id: 'o14', sim: 1, mat: 'Virologia', tipo: 'topografia',
        contexto: 'Na aula prática de virologia comparada, quatro modelos estruturais de vírions são associados às respectivas famílias e enfermidades veterinárias de rotina clínica.',
        q: 'Qual alternativa associa CORRETAMENTE a família viral, sua característica genômica/estrutural e a doença veterinária correspondente?',
        opts: [
          'Parvoviridae (dsDNA envelopado) — Peritonite Infecciosa Felina (PIF)',
          'Coronaviridae (-ssRNA não envelopado) — Parvovirose hemorrágica canina',
          'Adenoviridae (ssRNA retrotranscrito) — Meningoencefalite herpética bovina',
          'Rhabdoviridae (-ssRNA envelopado em projétil) — Raiva por Lyssavirus'
        ],
        ok: 3,
        dicaErro: 'Confira qual família apresenta formato característico de projétil e pertence aos vírus de RNA fita simples negativa.',
        explicacaoOpcoes: [
          'Parvoviridae é ssDNA não envelopado (causa Parvovirose canina/FPV), enquanto a PIF é causada por Coronaviridae (+ssRNA envelopado).',
          'Coronaviridae é +ssRNA envelopado (PIF, TGEV, PEDV), não causador de parvovirose.',
          'Adenoviridae é dsDNA não envelopado (CAV-1 hepatite infecciosa canina); meningoencefalite bovina associa-se a Herpesviridae/Orthoherpesviridae (dsDNA envelopado).',
          'Rhabdoviridae (-ssRNA linear envelopado, formato de projétil) compreende o gênero Lyssavirus, agente da Raiva.'
        ],
        exp: 'Rhabdoviridae (-ssRNA envelopado em formato de projétil) causa a Raiva; Parvoviridae causa parvovirose, Coronaviridae causa PIF e Herpesviridae (Orthoherpesviridae) causa meningoencefalite bovina.',
        src: { pdf: 'viro', page: 15, ext: 'ICTV; Greene/Sykes' }
      },
      {
        id: 'o15', sim: 1, mat: 'Virologia', tipo: 'mc',
        q: 'Qual é a sequência cronológica CORRETA das seis etapas da replicação viral em célula animal?',
        opts: [
          'Penetração → Adsorção → Montagem → Desnudamento → Biossíntese → Liberação',
          'Adsorção → Desnudamento → Penetração → Biossíntese → Montagem → Liberação',
          'Adsorção → Penetração → Desnudamento → Biossíntese → Montagem → Liberação',
          'Desnudamento → Adsorção → Biossíntese → Penetração → Liberação → Montagem'
        ],
        ok: 2,
        dicaErro: 'Primeiro o vírus ancora nos receptores de superfície; depois entra na célula e só então expõe seu genoma para copiar proteínas.',
        explicacaoOpcoes: [
          'A adsorção (ancoragem aos receptores) deve anteceder a penetração, e o desnudamento precede a montagem.',
          'O vírus precisa penetrar na célula antes de sofrer descapsidação/desnudamento do genoma.',
          'A ordem exata é: 1) Adsorção/ancoragem → 2) Penetração → 3) Desnudamento/descapsidação → 4) Biossíntese → 5) Montagem → 6) Liberação.',
          'O desnudamento só ocorre após ancoragem e entrada na célula, e a montagem sempre precede a liberação.'
        ],
        exp: 'O ciclo viral segue a ordem: Adsorção → Penetração → Desnudamento → Biossíntese → Montagem → Liberação.',
        src: { pdf: 'viro', page: 16 }
      },
      {
        id: 'o19', sim: 1, mat: 'Parasitologia', tipo: 'caso', especie: 'Canino',
        contexto: 'Filhotes neonatos de 12 dias nascidos em apartamento higienizado desenvolvem anemia severa e diarreia escura por Ancylostoma caninum antes mesmo de terem acesso a quintais ou solo contaminado.',
        q: 'Qual mecanismo biológico do ciclo de Ancylostoma caninum explica essa infecção precoce nos filhotes pela cadela?',
        opts: [
          'Migração de L3 musculares latentes para o leite durante a prenhez e lactação',
          'Inoculação direta de microfilárias pela picada de mosquitos dentro do ninho',
          'Ingestão acidental de pulgas adultas portadoras de larvas cisticercoides no pelo',
          'Penetração transplacentária exclusiva de metacercárias oriundas de caramujos'
        ],
        ok: 0,
        dicaErro: 'Pense nas larvas L3 que ficam em hipobiose nos músculos esqueléticos da fêmea e são eliminadas nas primeiras semanas pós-parto.',
        explicacaoOpcoes: [
          'L3 que atingem os pulmões migram para músculos esqueléticos e ficam latentes; na prenhez reativam e são eliminadas no leite por ~3 semanas pós-parto (via transmamária).',
          'Mosquitos ingerem microfilárias e transmitem larvas infectantes L3 no ciclo de Dirofilaria immitis, não de Ancylostoma.',
          'Cisticercoides em pulgas pertencem ao ciclo do cestódeo Dipylidium caninum.',
          'Metacercárias ligadas a caramujos pertencem ao ciclo do trematódeo Fasciola hepatica.'
        ],
        exp: 'Ancylostoma caninum realiza transmissão transmamária: L3 somáticas latentes nos músculos esqueléticos reativam na prenhez e passam pelo leite aos filhotes.',
        src: { pdf: 'para', page: 6, ext: 'Bowman/Georgis' }
      },
      {
        id: 'o20', sim: 1, mat: 'Parasitologia', tipo: 'vf',
        q: 'Em relação ao ciclo biológico e diagnóstico da Dirofilaria immitis ("verme do coração"), analise as afirmativas:',
        afirmacoes: [
          'No cão, os vermes adultos vivem no intestino delgado e liberam proglotes grávidas nas fezes.',
          'A triagem parasitológica no cão utiliza a pesquisa de microfilárias circulantes no sangue periférico.',
          'O hospedeiro intermediário é um mosquito, no qual as larvas mudam de L1 até L3 nos túbulos de Malpighi.',
          'Os vermes adultos alojam-se no coração e artérias pulmonares, podendo viver de 5 a 10 anos no cão.'
        ],
        opts: [
          'II e III, apenas.',
          'I e IV, apenas.',
          'I, II e III, apenas.',
          'II, III e IV, apenas.'
        ],
        ok: 3,
        dicaErro: 'Um verme cardiopulmonar transmitido por mosquitos não habita o intestino nem libera proglotes típicas de cestódeos.',
        explicacaoOpcoes: [
          'Incompleta: omite a localização cardiopulmonar dos vermes adultos (coração e artérias pulmonares).',
          'Inclui a afirmação falsa sobre intestino/proglotes e omite diagnóstico e desenvolvimento no vetor.',
          'Inclui a afirmação falsa sobre intestino/proglotes e exclui a localização cardiopulmonar dos adultos.',
          'Microfilárias no sangue periférico, desenvolvimento L1→L3 nos túbulos de Malpighi do mosquito e adultos no coração/artérias pulmonares (5–10 anos) estão corretos.'
        ],
        exp: 'Estão corretas II, III e IV. Adultos de Dirofilaria immitis vivem no coração e artérias pulmonares (não no intestino), produzindo microfilárias ingeridas por mosquitos.',
        src: { pdf: 'para', page: 7, ext: 'Bowman/Georgis' }
      },
      {
        id: 'o21', sim: 1, mat: 'Parasitologia', tipo: 'mc',
        q: 'Sobre a biologia, forma infectante e epidemiologia da Fasciola hepatica em ruminantes, assinale a alternativa CORRETA:',
        opts: [
          'É um nematelminto cilíndrico cujo caramujo libera larvas L3 com menor longevidade em ovinos.',
          'Trematódeo foliáceo; metacercária em plantas aquáticas e menor longevidade em bovinos.',
          'É um cestódeo segmentado em que cada caramujo produz até 10 cisticercoides nos pulmões.',
          'É um protozoário flagelado cujos ovos embrionam no estômago e invadem os ductos biliares.'
        ],
        ok: 1,
        dicaErro: 'Contraste o grupo taxonômico (platelminto foliáceo), a forma encistada na vegetação aquática e a persistência distinta em ruminantes.',
        explicacaoOpcoes: [
          'Fasciola hepatica é platelminto trematódeo (não nematelminto), o caramujo gera cercárias que encistam em metacercárias (não L3) e dura anos em ovinos.',
          'É um platelminto trematódeo (foliáceo); a metacercária encista em plantas aquáticas (>600/caramujo) e os adultos costumam ter menor longevidade em bovinos (frequentemente < 1 ano vs anos em ovinos).',
          'Não é cestódeo nem gera cisticercoides; os adultos alojam-se nos ductos biliares, não nos pulmões.',
          'Não é protozoário; protozoário flagelado intestinal é Giardia spp.'
        ],
        exp: 'Fasciola hepatica é um trematódeo hepático transmitido pela ingestão de metacercárias encistadas em plantas aquáticas, com longevidade adulta tipicamente menor em bovinos que em ovinos.',
        src: { pdf: 'para', page: 11, ext: 'Bowman/Georgis' }
      },

      // ==================== SIMULADO 2 (12 questões: 3 Bact, 3 Mico, 3 Viro, 3 Para | 4 mc, 3 vf, 3 caso, 2 topografia) ====================
      {
        id: 'o4', sim: 2, mat: 'Bacteriologia', tipo: 'caso', especie: 'Felino',
        contexto: 'Um gato com nódulos subcutâneos ulcerados e secreção nasal crônica passa por citologia corada por Ziehl-Neelsen, revelando bastões álcool-ácido resistentes (BAAR) no interior de macrófagos. Em outro caso, um felino anêmico apresenta corpúsculos epicelulares em hemácias sem resposta a penicilinas.',
        q: 'Qual alternativa explica CORRETAMENTE a particularidade estrutural de Mycobacterium sp. e Mycoplasma haemofelis nesses dois cenários?',
        opts: [
          'Mycoplasma haemofelis tem parede espessa de peptidoglicano com ácidos micólicos que repele penicilinas.',
          'Mycobacterium tem ácidos micólicos (Ziehl-Neelsen); Mycoplasma não tem parede.',
          'Mycoplasma sp. exige Ziehl-Neelsen por conter colesterol na cápsula polissacarídica externa.',
          'A técnica de Ziehl-Neelsen utiliza cristal violeta, lugol, álcool-acetona e fucsina de Gram.'
        ],
        ok: 1,
        dicaErro: 'Ambos têm paredes atípicas: um possui camada cerosa de ácidos micólicos (BAAR) e o outro carece totalmente de parede celular!',
        explicacaoOpcoes: [
          'Mycoplasma sp. não possui parede celular alguma, mantendo membrana com esteróis (colesterol), o que gera resistência a beta-lactâmicos.',
          'Mycobacterium sp. (BAAR) possui ácidos micólicos que impedem corantes comuns, sendo corado por Ziehl-Neelsen; Mycoplasma sp. não tem parede celular.',
          'Mycoplasma não possui cápsula polissacarídica com colesterol nem é BAAR; esteróis ficam na membrana plasmática.',
          'Cristal violeta, lugol, álcool-acetona e fucsina formam a técnica de Gram; Ziehl-Neelsen usa fucsina de Ziehl aquecida, álcool-ácido e azul de metileno.'
        ],
        exp: 'Mycobacterium sp. (BAAR) possui ácidos micólicos corados por Ziehl-Neelsen, enquanto Mycoplasma sp. não possui parede celular e tem esteróis na membrana.',
        src: { pdf: 'bact', page: 17, ext: 'Quinn et al.' }
      },
      {
        id: 'o5', sim: 2, mat: 'Bacteriologia', tipo: 'vf',
        q: 'Sobre as estruturas especializadas da célula bacteriana e seus alvos antimicrobianos, analise as afirmativas:',
        afirmacoes: [
          'Fímbrias de adesão auxiliam na colonização de mucosas, enquanto flagelos promovem motilidade natatória.',
          'Endosporos de Clostridium e Bacillus contêm dipicolinato de cálcio em seu núcleo de resistência.',
          'Plasmídeos são cromossomos únicos indispensáveis à sobrevivência basal e sem autoduplicação.',
          'Estreptomicina e gentamicina bloqueiam a síntese proteica ao se fixarem na subunidade ribossômica 50S.'
        ],
        opts: [
          'I e II, apenas.',
          'I, II e III, apenas.',
          'II, III e IV, apenas.',
          'I, III e IV, apenas.'
        ],
        ok: 0,
        dicaErro: 'Reavalie a essencialidade e autonomia dos plasmídeos, além da subunidade ribossômica alvo dos aminoglicosídeos.',
        explicacaoOpcoes: [
          'Apenas I (fímbrias na adesão e flagelos na motilidade) e II (dipicolinato de cálcio no cerne de endosporos de Clostridium/Bacillus) são corretas; plasmídeos são extracromossômicos autoduplicáveis, e estreptomicina/gentamicina atuam na subunidade 30S.',
          'Plasmídeos não são cromossomos únicos essenciais; replicam-se de forma independente do DNA cromossômico.',
          'Atribui erradamente propriedades cromossômicas aos plasmídeos e subunidade 50S aos aminoglicosídeos.',
          'Exclui a afirmativa correta sobre endosporos e inclui erros sobre plasmídeos e ribossomos 30S.'
        ],
        exp: 'Apenas I e II estão corretas. Plasmídeos são menores e autoduplicáveis (não são o cromossomo principal), e estreptomicina/gentamicina agem na subunidade 30S.',
        src: { pdf: 'bact', page: 24, ext: 'Quinn et al.' }
      },
      {
        id: 'o6', sim: 2, mat: 'Bacteriologia', tipo: 'mc',
        q: 'Quando uma bactéria é imersa em solução hipertônica (maior concentração de solutos no meio externo, como na salga de alimentos), o que ocorre fisiologicamente?',
        opts: [
          'Entrada osmótica intensa de água provocando ruptura imediata da parede celular.',
          'Formação rápida de cápsula de quitina para impedir a perda de íons.',
          'Conversão estrutural da camada de peptidoglicano Gram-positivo em Gram-negativo.',
          'Saída de água através da membrana celular levando ao encolhimento do citoplasma.'
        ],
        ok: 3,
        dicaErro: 'Lembre do fenômeno da plasmólise: a água se desloca do meio menos concentrado (interior celular) para o mais concentrado (externo).',
        explicacaoOpcoes: [
          'A entrada excessiva de água por osmose ocorre em meio hipotônico (lise osmótica), não hipertônico.',
          'Bactérias não produzem cápsula de quitina (quitina é da parede fúngica).',
          'A pressão osmótica não converte a arquitetura de parede Gram+ em Gram-.',
          'Em meio hipertônico ocorre saída de água pela membrana celular, causando encolhimento citoplasmático denominado plasmólise.'
        ],
        exp: 'Em meio hipertônico a água sai da bactéria por osmose através da membrana plasmática, provocando encolhimento do citoplasma (plasmólise).',
        src: { pdf: 'bact', page: 29 }
      },
      {
        id: 'o10', sim: 2, mat: 'Micologia', tipo: 'topografia',
        contexto: 'Ao avaliar três placas e lâminas em aula prática de micologia, observam-se: (1) colônia cremosa de células ovais em brotamento; (2) colônia algodonosa com hifas pouco septadas formando esporângios globosos; e (3) hifas septadas exibindo estruturas externas em cadeia.',
        q: 'Qual alternativa identifica CORRETAMENTE as formas morfológicas e estruturas reprodutivas assexuadas presentes nessas lâminas?',
        opts: [
          '(1) Leveduras; (2) esporangiósporos (Rhizopus); (3) conídios (Aspergillus).',
          '(1) Fungos filamentosos; (2) conídios internos (Aspergillus); (3) zigósporos (Rhizopus).',
          '(1) Leveduras com micélio; (2) artrosporos septados; (3) esporangiósporos em cápsula.',
          '(1) Bactérias cocoides; (2) esporos de resistência (Bacillus); (3) hifas cenocíticas.'
        ],
        ok: 0,
        dicaErro: 'Diferencie colônias cremosas unicelulares de bolores produtores de esporângios internos versus cadeias externas em conidióforos.',
        explicacaoOpcoes: [
          'Associa exatamente colônia cremosa/brotamento a leveduras, esporangiósporos internos a Rhizopus spp. e conídios externos a Aspergillus spp.',
          'Colônias cremosas/ovais não são filamentosos, e Aspergillus forma conídios externos (não internos), enquanto zigósporos são sexuados.',
          'Leveduras típicas são unicelulares (embora espécies dimórficas como Candida possam formar hifas) e artrosporos ocorrem na fragmentação de dermatófitos.',
          'Fungos são eucariontes com colônias/hifas descritas, não bactérias ou endosporos de Bacillus.'
        ],
        exp: 'Leveduras formam colônias cremosas por brotamento; na reprodução assexuada filamentosa, Rhizopus produz esporangiósporos (no esporângio) e Aspergillus produz conídios externos.',
        src: { pdf: 'mico', page: 12 }
      },
      {
        id: 'o11', sim: 2, mat: 'Micologia', tipo: 'caso', especie: 'Canino',
        contexto: 'Um cão atópico apresenta otite externa bilateral ceruminosa com odor rançoso e eritema interdigital persistente após banhos frequentes. A citologia otológica com fita/swab evidencia numerosas leveduras em formato de "pegada" ou garrafa.',
        q: 'Sobre a ecologia e a patogenia da Malassezia pachydermatis nesse quadro clínico, assinale a alternativa CORRETA:',
        opts: [
          'É um fungo dimórfico adquirido em madeira em decomposição no ambiente úmido.',
          'É comensal de áreas sebáceas que prolifera se mudarem pH, umidade e temperatura.',
          'Reproduz-se por basidiósporos em corpos de frutificação visíveis no canal auditivo.',
          'Provoca doença sistêmica pulmonar grave após inalação de fezes de aves urbanas.'
        ],
        ok: 1,
        dicaErro: 'Essa levedura já mora normalmente em regiões ricas em glândulas sebáceas e aproveita desequilíbrios locais do microambiente.',
        explicacaoOpcoes: [
          'O fungo dimórfico associado a vegetação em decomposição e trauma é Sporothrix schenckii, não Malassezia.',
          'Malassezia pachydermatis habita normalmente áreas ricas em glândulas sebáceas (orelha, região anal, lábios, interdígito) e age como oportunista quando pH, umidade e temperatura locais se alteram.',
          'Basidiósporos em corpos de frutificação macroscópicos caracterizam cogumelos, não a levedura Malassezia.',
          'Inalação de fezes de pombos provocando quadro respiratório/neurológico refere-se a Cryptococcus neoformans.'
        ],
        exp: 'Malassezia pachydermatis é comensal de áreas ricas em glândulas sebáceas e atua como agente oportunista em otites e dermatites quando há alteração local de pH, umidade e temperatura.',
        src: { pdf: 'mico', page: 21 }
      },
      {
        id: 'o12', sim: 2, mat: 'Micologia', tipo: 'mc',
        q: 'Na competição ecológica pelo substrato, fungos secretam antibióticos, micotoxinas ou precursores farmacológicos. Qual par Espécie ↔ Substância está CORRETO segundo os slides?',
        opts: [
          'Aspergillus nidulans — Cefalosporina',
          'Cephalosporium — Anidulafungina',
          'Penicillium sp. — Penicilina',
          'Penicillium griseofulvum — Dictopiprazinas'
        ],
        ok: 2,
        dicaErro: 'Observe a correspondência clássica entre o gênero descrito por Fleming e o antibiótico correspondente.',
        explicacaoOpcoes: [
          'Aspergillus nidulans produz equinocandina B (precursora da anidulafungina semissintética); cefalosporina origina-se de Cephalosporium.',
          'Cephalosporium secreta cefalosporina; a anidulafungina deriva de metabólito produzido por Aspergillus nidulans.',
          'Penicillium sp. secreta penicilina, em consonância exata com a tabela de proteção do substrato dos slides.',
          'Penicillium griseofulvum secreta griseofulvina; dictopiprazinas são produzidas por Aspergillus fumigatus.'
        ],
        exp: 'Na tabela dos slides: Penicillium sp. → Penicilina; Cephalosporium → Cefalosporina; A. fumigatus → Dictopiprazinas; P. griseofulvum → Griseofulvina; A. nidulans → precursor da Anidulafungina.',
        src: { pdf: 'mico', page: 14, ext: 'Quinn et al.' }
      },
      {
        id: 'o16', sim: 2, mat: 'Virologia', tipo: 'mc',
        q: 'A Artrite Encefalite Caprina (CAE), a Imunodeficiência Felina (FIV) e a Leucemia Viral Felina (FeLV) pertencem a qual família viral e mecanismo replicativo?',
        opts: [
          'Caliciviridae — replicação direta de RNA sem intermediário de DNA',
          'Retroviridae — transcrição reversa de RNA em DNA e integração proviral',
          'Herpesviridae — DNA fita dupla linear mantido sem transcriptase reversa',
          'Parvoviridae — DNA fita simples sem envelope nem integração proviral'
        ],
        ok: 1,
        dicaErro: 'Lembre da família viral de lentivírus e oncovírus que utiliza transcriptase reversa para formar provírus integrado.',
        explicacaoOpcoes: [
          'Caliciviridae engloba FCV e RHDV, que não realizam transcrição reversa nem causam CAE/FIV/FeLV.',
          'Retroviridae (+ssRNA dímero envelopado) utiliza a transcriptase reversa para sintetizar DNA e integrar-se como provírus, causando CAE, FIV e FeLV.',
          'Herpesviridae/Orthoherpesviridae (dsDNA) causa FHV-1, BHV-1 e EHV-1, estabelecendo latência epissomal sem transcriptase reversa.',
          'Parvoviridae (ssDNA não envelopado) causa parvovirose canina e panleucopenia felina.'
        ],
        exp: 'CAE, FIV e FeLV são causadas por vírus da família Retroviridae, que replicam via intermediário de DNA pela transcriptase reversa e integram-se como provírus.',
        src: { pdf: 'viro', page: 15, ext: 'ICTV; Greene/Sykes' }
      },
      {
        id: 'o17', sim: 2, mat: 'Virologia', tipo: 'vf',
        q: 'Sobre os ciclos de replicação dos bacteriófagos e seu impacto na patogenicidade bacteriana, analise as afirmativas:',
        afirmacoes: [
          'No ciclo lítico ocorre replicação produtiva seguida de lise e morte da bactéria hospedeira.',
          'A infecção por bacteriófagos temperados reduz a virulência bacteriana ao bloquear a síntese de exotoxinas.',
          'Linhagens de Corynebacterium diphtheriae, Clostridium botulinum e certas Escherichia coli produzem exotoxinas dependentes de fago.',
          'No ciclo lisogênico, o DNA do fago persiste integrado ao cromossomo ou como profago epissomal sem lise imediata.'
        ],
        opts: [
          'I e III, apenas.',
          'III e IV, apenas.',
          'I, III e IV, apenas.',
          'I, II, III e IV.'
        ],
        ok: 2,
        dicaErro: 'Na conversão lisogênica, o profago confere genes adicionais de virulência em vez de inibir exotoxinas.',
        explicacaoOpcoes: [
          'Incompleta: omite a definição correta de ciclo lisogênico com profago sem lise imediata.',
          'Incompleta: omite o ciclo lítico com replicação produtiva e morte celular.',
          'Ciclo lítico (lise celular), conversão lisogênica toxigênica em C. diphtheriae, C. botulinum e E. coli, e ciclo lisogênico (integração ou profago epissomal sem lise imediata) estão corretos.',
          'Inclui erroneamente a afirmação falsa sobre redução de virulência por bloqueio de exotoxinas.'
        ],
        exp: 'Estão corretas I, III e IV. Pelo fenômeno de conversão lisogênica, bacteriófagos aumentam a patogenicidade ao conferir genes de exotoxinas a linhagens específicas.',
        src: { pdf: 'viro', page: 22, ext: 'Quinn et al.' }
      },
      {
        id: 'o18', sim: 2, mat: 'Virologia', tipo: 'mc',
        q: 'Comparando vírus envelopados e não envelopados durante as etapas de infecção e saída da célula animal, é CORRETO afirmar que:',
        opts: [
          'Vírus não envelopados saem tipicamente por lise celular e envelopados por brotamento.',
          'Vírus não envelopados penetram na célula por fusão direta de bicamadas lipídicas.',
          'Vírus envelopados contêm genoma composto de DNA fita simples circular.',
          'As espículas do envelope impedem a ligação do vírus a receptores da célula-alvo.'
        ],
        ok: 0,
        dicaErro: 'Para adquirir o envelope lipoproteico da célula hospedeira, o vírion precisa brotar pela membrana em vez de simplesmente explodi-la.',
        explicacaoOpcoes: [
          'Vírus não envelopados são liberados tipicamente por lise/ruptura da membrana celular, enquanto vírus envelopados saem por brotamento adquirindo o envelope.',
          'A fusão direta de membranas na penetração exige envelope lipoproteico; vírus não envelopados não possuem envelope para fundir.',
          'Vírus envelopados podem ter DNA ou RNA variados (ex.: Herpesviridae dsDNA, Coronaviridae +ssRNA, Rhabdoviridae -ssRNA).',
          'Ao contrário, as espículas/glicoproteínas de envelope atuam justamente como ligantes aos receptores específicos da célula-alvo.'
        ],
        exp: 'Vírus envelopados saem por brotamento (e podem penetrar por fusão direta), enquanto vírus não envelopados saem tipicamente por ruptura de membrana/lise.',
        src: { pdf: 'viro', page: 18 }
      },
      {
        id: 'o22', sim: 2, mat: 'Parasitologia', tipo: 'topografia',
        contexto: 'Na consulta de rotina de um cão com intensa infestação por pulgas, o tutor relata estruturas móveis esbranquiçadas semelhantes a "grãos de arroz" na região perianal. Ao microscópio, a estrutura rompida libera cápsulas ovígeras contendo pacotes de ovos (oncosferas).',
        q: 'Qual sequência representa CORRETAMENTE o ciclo biológico desse cestódeo (Dipylidium caninum) até a infecção de um novo hospedeiro definitivo?',
        opts: [
          'Ovos na água viram miracídios → penetram na pulga → pulga pica o cão inoculando microfilárias.',
          'Larvas L3 penetram na pele → migram aos pulmões → viram L4 nos brônquios e chegam ao intestino.',
          'Cistos nas fezes são ingeridos pelo cão → desencistam ao intestino → trofozoítos aderem ao jejuno.',
          'Proglotes soltam ovos → larva da pulga ingere → forma cisticercoide → cão ingere pulga.'
        ],
        ok: 3,
        dicaErro: 'O "verme da pulga" não é transmitido pela picada da pulga, e sim quando o hospedeiro ingere a pulga adulta contendo o estágio larval.',
        explicacaoOpcoes: [
          'Miracídios aquáticos são de trematódeos (Fasciola) e microfilárias são de Dirofilaria transmitida por mosquitos.',
          'Migração cutâneo-pulmonar de L3 a L4 caracteriza nematelmintos como Ancylostoma caninum.',
          'Cistos, desencistamento e trofozoítos pertencem ao ciclo do protozoário Giardia spp.',
          'Proglotes grávidas liberam pacotes de ovos (oncosferas) ingeridos por larvas de pulga; na pulga adulta formam cisticercoide, infectando o cão/gato/humano que ingere a pulga.'
        ],
        exp: 'Em Dipylidium caninum, a larva de pulga ingere os pacotes de ovos (oncosferas) e desenvolve o cisticercoide; o hospedeiro definitivo infecta-se ao ingerir a pulga adulta.',
        src: { pdf: 'para', page: 12, ext: 'Bowman/Georgis' }
      },
      {
        id: 'o23', sim: 2, mat: 'Parasitologia', tipo: 'caso', especie: 'Canino',
        contexto: 'Em um canil coletivo, vários cães jovens apresentam fezes pastosas e fétidas após beber água contaminada. O exame coproparasitológico detecta cistos ovais tetranucleados de Giardia spp. e o tutor questiona sobre risco de contágio ambiental e zoonótico.',
        q: 'Sobre o ciclo biológico, a sobrevida ambiental e a infectividade da Giardia spp., é INCORRETO afirmar que:',
        opts: [
          'O desencistamento é iniciado pelo pH ácido gástrico, liberando trofozoítos no intestino.',
          'O trofozoíto aderido à mucosa intestinal é o responsável pelas manifestações clínicas.',
          'Trofozoítos e cistos sobrevivem igualmente por meses no ambiente externo úmido.',
          'Determinados genótipos têm potencial zoonótico e baixa dose infectante (~10 cistos).'
        ],
        ok: 2,
        dicaErro: 'Diferencie qual dos dois estágios possui parede de resistência ambiental e qual morre rapidamente fora do intestino.',
        explicacaoOpcoes: [
          'Verdadeiro: pH ácido, temperatura e suco gástrico iniciam o desencistamento, completado com a liberação dos trofozoítos no intestino delgado.',
          'Verdadeiro: o trofozoíto é a forma vegetativa aderida ao epitélio intestinal que provoca má absorção e diarreia.',
          'Incorreto (gabarito): apenas os CISTOS resistem e sobrevivem no ambiente externo; os trofozoítos são frágeis e não sobrevivem fora do hospedeiro.',
          'Verdadeiro: existem assemblages zoonóticos e estudos clássicos demonstram infecção com cerca de 10 cistos em hospedeiros suscetíveis.'
        ],
        exp: 'A afirmação C é incorreta: apenas os cistos sobrevivem no ambiente externo; os trofozoítos são frágeis fora do hospedeiro.',
        src: { pdf: 'para', page: 14, ext: 'Bowman/Georgis; CDC' }
      },
      {
        id: 'o24', sim: 2, mat: 'Parasitologia', tipo: 'vf',
        q: 'Sobre a classificação geral dos parasitos de interesse veterinário estudados, analise as afirmativas:',
        afirmacoes: [
          'Amblyomma cajennense é um endoparasita trematódeo encontrado nos ductos biliares de bovinos.',
          'Ancylostoma, Strongyloides e Dirofilaria são nematelmintos cilíndricos com machos geralmente menores que as fêmeas.',
          'Dipylidium caninum é um platelminto cestódeo em fita, dotado de escólex/ventosas e segmentação corporal.',
          'Fasciola hepatica é um nematelminto cilíndrico e Giardia spp. é um platelminto trematódeo.'
        ],
        opts: [
          'I, II e IV, apenas.',
          'I, II e III, apenas.',
          'I, III e IV, apenas.',
          'II e III, apenas.'
        ],
        ok: 3,
        dicaErro: 'Confira a classificação correta dos carrapatos (ectoparasitas artrópodes), dos trematódeos foliáceos e dos protozoários.',
        explicacaoOpcoes: [
          'Amblyomma cajennense é ectoparasita (carrapato), e Fasciola/Giardia estão com classes trocadas.',
          'Inclui erroneamente Amblyomma cajennense como endoparasita trematódeo.',
          'Inclui duas afirmativas falsas e exclui os nematelmintos cilíndricos verdadeiros.',
          'Estão corretas apenas II (nematelmintos cilíndricos) e III (cestódeo segmentado); Amblyomma é ectoparasita artrópode, Fasciola é trematódeo e Giardia é protozoário.'
        ],
        exp: 'Estão corretas apenas II e III. Amblyomma cajennense é ectoparasita, Fasciola hepatica é platelminto trematódeo e Giardia spp. é protozoário.',
        src: { pdf: 'para', page: 4 }
      },

      // ==================== SIMULADO 3 (12 questões inéditas ao25..ao36: 3 Bact, 3 Mico, 3 Viro, 3 Para | 4 mc, 3 vf, 3 caso, 2 topografia) ====================
      {
        id: 'ao25', sim: 3, mat: 'Bacteriologia', tipo: 'caso', especie: 'Felino',
        contexto: 'Um gato com anemia hemolítica regenerativa recebe diagnóstico molecular (PCR) de Mycoplasma haemofelis. Durante a internação, havia sido tratado empiricamente com cefalexina (beta-lactâmico) durante 5 dias sem qualquer resposta hematológica ou clínica, além de não ser visualizado ao Gram.',
        q: 'Qual alternativa justifica simultaneamente a falha terapêutica do beta-lactâmico e a invisibilidade desse agente na coloração de Gram?',
        opts: [
          'Presença de cápsula polissacarídica espessa impedindo a ligação da cefalexina.',
          'Camada espessa de ácidos micólicos que bloqueia corantes e beta-lactâmicos.',
          'Ausência de parede de peptidoglicano e presença de esteróis.',
          'Capacidade de formar endosporos resistentes durante a exposição ao antibiótico.'
        ],
        ok: 2,
        dicaErro: 'Beta-lactâmicos inibem a síntese da parede de peptidoglicano, e o Gram depende da retenção/descoloração nessa parede.',
        explicacaoOpcoes: [
          'Cápsula de polissacarídeos aumenta resistência a biocidas e fagocitose, mas não explica resistência intrínseca absoluta a beta-lactâmicos nem invisibilidade no Gram.',
          'Ácidos micólicos pertencem a Mycobacterium spp. (BAAR), não a Mycoplasma.',
          'Mycoplasma spp. carecem totalmente de parede celular (sem peptidoglicano), possuindo apenas membrana trilaminar rica em esteróis; logo não coram ao Gram e têm resistência intrínseca a beta-lactâmicos.',
          'Endosporos são formados por Clostridium e Bacillus (Gram-positivos), não por Mycoplasma.'
        ],
        exp: 'Por não possuir parede celular nem peptidoglicano, Mycoplasma haemofelis apresenta resistência intrínseca a beta-lactâmicos e não é visualizado pelo Gram.',
        src: { pdf: 'bact', page: 17, ext: 'Quinn et al.' }
      },
      {
        id: 'ao26', sim: 3, mat: 'Bacteriologia', tipo: 'topografia',
        contexto: 'Em uma estação prática de bacteriologia, o estudante analisa três lâminas identificadas por forma/arranjo e duas preparações especiais: (1) esferas em cachos — Staphylococcus aureus; (2) bastonetes curtos — Escherichia coli; (3) filamentos espiralados — Leptospira interrogans; (4) envoltório mucoide polissacarídico; (5) grânulos de reserva e vesículas.',
        q: 'Sobre as funções das estruturas observadas nas preparações (4) e (5), assinale a associação CORRETA:',
        opts: [
          'A cápsula polissacarídica atua na locomoção ativa e as inclusões replicam DNA cromossômico.',
          'Cápsula reserva água/nutrientes e resiste a biocidas; inclusões guardam reserva ou gás.',
          'A cápsula sintetiza proteínas em 30S e as inclusões de polifosfato formam a parede de LPS.',
          'A cápsula confere adesão sexual por pili e as inclusões produzem ácido dipicolínico.'
        ],
        ok: 1,
        dicaErro: 'Lembre da função protetora/reservatória da cápsula mucosa e dos exemplos de inclusões (polifosfato para ATP, glicogênio, lipídios e vacúolos de gás).',
        explicacaoOpcoes: [
          'Locomoção é função do flagelo e replicação de DNA cabe ao nucleoide/plasmídeos.',
          'A cápsula (polissacarídica) serve de reservatório de água/nutrientes e resistência a biocidas; inclusões armazenam substâncias (polifosfato/ATP, glicogênio, lipídios) ou vacúolos de gás para flutuação.',
          'Síntese proteica ocorre nos ribossomos (30S/50S) e LPS compõe a membrana externa de Gram-negativas.',
          'Pili/fímbrias são apêndices proteicos distintos da cápsula, e ácido dipicolínico integra o endosporo.'
        ],
        exp: 'A cápsula polissacarídica funciona como reservatório de água/nutrientes e resistência a biocidas, enquanto inclusões armazenam reservas (polifosfato, glicogênio, lipídios) ou gás.',
        src: { pdf: 'bact', page: 7 }
      },
      {
        id: 'ao27', sim: 3, mat: 'Bacteriologia', tipo: 'vf',
        q: 'Sobre genética, membrana plasmática e fatores físicos de crescimento bacteriano, analise as afirmativas:',
        afirmacoes: [
          'O nucleoide bacteriano não possui membrana nuclear e abriga tipicamente cromossomo circular de DNA fita dupla.',
          'Compostos de amônio quaternário, álcoois e polimixinas exercem ação antimicrobiana danificando a membrana celular.',
          'Bactérias hipertermófilas (como Psychromonas ingrahamii) proliferam melhor em águas árticas frias.',
          'A maioria das bactérias patogênicas mesófilas (como Escherichia coli) cresce próximo ao pH neutro (6,5 a 7,5).'
        ],
        opts: [
          'I, II e IV, apenas.',
          'I e II, apenas.',
          'II e IV, apenas.',
          'I, II, III e IV (todas).'
        ],
        ok: 0,
        dicaErro: 'Compare os exemplos de bactérias adaptadas ao frio extremo (psicrófilas) com aquelas adaptadas a temperaturas muito elevadas (hipertermófilas).',
        explicacaoOpcoes: [
          'Nucleoide sem carioteca (tipicamente circular), ação de membrana de álcoois/quaternário/polimixinas e pH neutro de mesófilas estão corretos; Psychromonas ingrahamii é psicrófila (frio), e Aquifex aeolicus é hipertermófila.',
          'Incompleta: omite o pH próximo à neutralidade típico das mesófilas patogênicas.',
          'Incompleta: omite a organização do nucleoide bacteriano sem carioteca.',
          'Inclui erroneamente a afirmação que chama Psychromonas ingrahamii de hipertermófila.'
        ],
        exp: 'Estão corretas I, II e IV. Psychromonas ingrahamii é psicrófila (adaptada ao frio), ao passo que Aquifex aeolicus é exemplo de hipertermófila.',
        src: { pdf: 'bact', page: 28 }
      },
      {
        id: 'ao28', sim: 3, mat: 'Micologia', tipo: 'caso', especie: 'Canino',
        contexto: 'Um cão idoso desnutrido, submetido a antibioticoterapia de amplo espectro por 45 dias e corticoterapia imunossupressora, desenvolve infecção fúngica invasiva respiratória e digestória grave.',
        q: 'De acordo com a classificação das micoses e os fatores predisponentes estudados, qual interpretação clínica está CORRETA?',
        opts: [
          'Trata-se de micose superficial queratinofílica limitada à camada córnea sem relação com fármacos.',
          'Trata-se de micose subcutânea causada por alteração sebácea do conduto auditivo externo.',
          'Trata-se de micose sistêmica oportunista ligada a antibióticos, imunossupressão e desnutrição.',
          'Antibióticos prolongados eliminam fungos diretamente, impedindo colonização oportunista digestória.'
        ],
        ok: 2,
        dicaErro: 'Lembre dos grupos de micoses por profundidade e dos fatores que desequilibram a microbiota bacteriana e a imunidade.',
        explicacaoOpcoes: [
          'O comprometimento respiratório e digestório profundo caracteriza micose sistêmica/oportunista, não superficial.',
          'Alteração sebácea do conduto auditivo predispõe à otite superficial por Malassezia, não a quadro sistêmico respiratório/digestório.',
          'Micoses sistêmicas oportunistas acometem tratos respiratório, digestório e outros órgãos, precipitadas por imunossupressão, antibióticos prolongados e desnutrição.',
          'Antibióticos antibacterianos de amplo espectro suprimem a microbiota bacteriana competitiva, facilitando supercrescimento e invasão fúngica.'
        ],
        exp: 'Infecções fúngicas respiratórias e digestórias nesse perfil caracterizam micoses sistêmicas oportunistas precipitadas por imunossupressão, antibióticos prolongados e desnutrição.',
        src: { pdf: 'mico', page: 18 }
      },
      {
        id: 'ao29', sim: 3, mat: 'Micologia', tipo: 'mc',
        q: 'Por que o desenvolvimento de antifúngicos seletivos com baixa toxicidade ao paciente veterinário exige alvos exclusivos como quitina ou beta-glucano?',
        opts: [
          'Porque fungos são eucariontes cujo metabolismo celular se aproxima muito do das células animais.',
          'Porque fungos são procariontes idênticos às bactérias Gram-positivas, mas sem ribossomos 30S.',
          'Porque fungos realizam fotossíntese clorofilada semelhante à dos vegetais superiores.',
          'Porque fungos possuem parede celular de lipopolissacarídeo (LPS) que neutraliza antifúngicos azólicos.'
        ],
        ok: 0,
        dicaErro: 'Apesar de terem parede celular (como vegetais), os fungos compartilham muitas vias bioquímicas com outro reino eucariótico!',
        explicacaoOpcoes: [
          'Por serem eucariontes com metabolismo muito próximo ao das células animais, fármacos que não mirem alvos exclusivos fúngicos (quitina, beta-glucano, ergosterol) tendem a ser tóxicos ao hospedeiro.',
          'Fungos são eucariontes (possuem núcleo e organelas membranosas), não procariontes.',
          'Fungos são heterotróficos e não possuem clorofila nem realizam fotossíntese.',
          'LPS é exclusivo de bactérias Gram-negativas; a parede fúngica tem quitina, glucano, manoproteína e oligossacarídeo.'
        ],
        exp: 'Embora tenham parede celular, os fungos são eucariontes com metabolismo próximo ao das células animais, exigindo fármacos direcionados a alvos fúngicos exclusivos.',
        src: { pdf: 'mico', page: 2, ext: 'Quinn et al.' }
      },
      {
        id: 'ao30', sim: 3, mat: 'Micologia', tipo: 'vf',
        q: 'Sobre fatores físicos, morfologia e reprodução dos fungos, analise as afirmativas:',
        afirmacoes: [
          'Bolores suportam ampla faixa de pH (2 a 11), enquanto leveduras crescem tipicamente entre pH 2 e 8.',
          'Fungos mesófilos multiplicam-se apenas acima de 50 °C e dependem de radiação UV solar intensa.',
          'Na reprodução sexuada de filamentosas ocorrem fusão de hifas e formação de zigósporos (ex.: Rhizopus nigricans) ou ascósporos.',
          'As leveduras formam colônias algodonosas constituídas por micélio de hifas cenocíticas multinucleadas.'
        ],
        opts: [
          'I, II e IV, apenas.',
          'II, III e IV, apenas.',
          'I e III, apenas.',
          'I, II e III, apenas.'
        ],
        ok: 2,
        dicaErro: 'Verifique a faixa térmica dos mesófilos (15–40 °C), a sensibilidade à radiação UV e o aspecto cremoso versus algodonoso das colônias.',
        explicacaoOpcoes: [
          'Inclui erros sobre mesófilos (>50 °C/UV) e sobre hifas/algodão em leveduras, além de omitir a reprodução sexuada.',
          'Mantém duas afirmativas falsas e exclui a faixa de pH correta.',
          'Estão corretas I (pH bolores 2–11 vs leveduras 2–8) e III (fusão de hifas formando zigósporos em Rhizopus ou ascósporos em ascomicetos); mesófilos crescem entre 15–40 °C (sensíveis a UV) e leveduras formam colônias cremosas.',
          'Inclui erroneamente a afirmação falsa sobre mesófilos e UV.'
        ],
        exp: 'Estão corretas apenas I e III. Fungos mesófilos crescem entre 15–40 °C (sendo sensíveis à radiação UV) e leveduras são unicelulares de colônia cremosa/pastosa.',
        src: { pdf: 'mico', page: 16 }
      },
      {
        id: 'ao31', sim: 3, mat: 'Virologia', tipo: 'caso', especie: 'Canino e Felino',
        contexto: 'Um abrigo enfrenta dois surtos distintos: no canil, o vírus causador de enterite hemorrágica persiste nas baias mesmo após uso de amônio quaternário comum; no gatil, um vírus respiratório que estabelece latência no gânglio trigêmeo é rapidamente inativado pelos mesmos desinfetantes lipossolúveis.',
        q: 'Quais famílias e características estruturais explicam essa diferença de persistência ambiental e comportamento clínico?',
        opts: [
          'Canil: Coronaviridae envelopado (latente); Gatil: Caliciviridae não envelopado (lise rápida).',
          'Canil: Parvoviridae (sem envelope); Gatil: Herpesviridae (envelopado e latente).',
          'Canil: Rhabdoviridae envelopado (entérico); Gatil: Adenoviridae não envelopado (gânglio trigêmeo).',
          'Canil: Retroviridae envelopado (alta sobrevida); Gatil: Parvoviridae não envelopado (latência).'
        ],
        ok: 1,
        dicaErro: 'Vírus NÃO envelopados resistem mais ao ambiente e detergentes; vírus ENVELOPADOS perdem infectividade quando o envelope lipídico é rompido.',
        explicacaoOpcoes: [
          'Coronaviridae é envelopado (sensível a desinfetantes) e Caliciviridae não estabelece latência clássica em gânglio.',
          'Parvoviridae (CPV-2) não possui envelope, resistindo fortemente no ambiente; Herpesviridae/Orthoherpesviridae (FHV-1) possui envelope sensível a detergentes e estabelece latência vitalícia.',
          'Rhabdoviridae (Raiva) não causa enterite hemorrágica persistente em canil, e Adenoviridae não é herpesvírus latente.',
          'Retroviridae tem envelope sensível (baixa resistência ambiental), e Parvoviridae não é o agente respiratório felino latente.'
        ],
        exp: 'Parvoviridae (não envelopado) resiste ao ambiente e detergentes comuns, enquanto Herpesviridae (Orthoherpesviridae, envelopado) é sensível à desinfecção mas faz latência.',
        src: { pdf: 'viro', page: 14, ext: 'ICTV; Greene/Sykes' }
      },
      {
        id: 'ao32', sim: 3, mat: 'Virologia', tipo: 'mc',
        q: 'Sobre o capsídeo, as simetrias virais e o mecanismo que restringe quais células animais permitem infecção produtiva (tropismo), assinale a alternativa CORRETA:',
        opts: [
          'Capsômeros são lipídios do envelope; todo vírus poliédrico infecta indiferentemente qualquer tecido.',
          'O formato complexo ocorre em retrovírus animais, enquanto HPV tem simetria helicoidal.',
          'O tropismo independe de espículas virais, sendo determinado apenas pelo pH do citoplasma.',
          'Capsômeros proteicos formam o capsídeo; o tropismo une afinidade a receptores e permissividade.'
        ],
        ok: 3,
        dicaErro: 'Lembre da interação chave-fechadura entre ligantes virais e receptores celulares, somada aos fatores intracelulares compatíveis.',
        explicacaoOpcoes: [
          'Capsômeros são subunidades proteicas (não lipídios), e vírus não infectam indiscriminadamente qualquer célula sem receptor compatível.',
          'Nos slides, formato complexo exemplifica o bacteriófago, HPV é poliédrico e H1N1 é helicoidal.',
          'As espículas/proteínas de envelope e capsídeo são os ligantes essenciais aos receptores da célula-alvo.',
          'O capsídeo é formado por capsômeros proteicos (poliédrico, helicoidal ou complexo) e o tropismo celular depende da ligação a receptores e da permissividade intracelular.'
        ],
        exp: 'Capsômeros proteicos formam o capsídeo (poliédrico, helicoidal ou complexo) e o tropismo resulta da afinidade por receptores somada à permissividade celular.',
        src: { pdf: 'viro', page: 9, ext: 'Quinn et al.' }
      },
      {
        id: 'ao33', sim: 3, mat: 'Virologia', tipo: 'vf',
        q: 'Sobre as etapas da replicação viral e a entrada na célula hospedeira, analise as afirmativas:',
        afirmacoes: [
          'Durante a biossíntese, o vírus utiliza suas próprias mitocôndrias e ribossomos para gerar ATP e proteínas.',
          'Vírus envelopados podem penetrar na célula por fusão direta do envelope com a membrana plasmática ou por endocitose.',
          'O desnudamento (descapsidação) libera o ácido nucleico viral para possibilitar transcrição, síntese proteica e replicação.',
          'A adsorção ocorre por ligação de fibras, espículas ou proteínas do capsídeo a receptores da célula-alvo.'
        ],
        opts: [
          'II e III, apenas.',
          'III e IV, apenas.',
          'I, II e III, apenas.',
          'II, III e IV, apenas.'
        ],
        ok: 3,
        dicaErro: 'Reavalie se partículas acelulares carregam organelas próprias para respiração energética e síntese proteica.',
        explicacaoOpcoes: [
          'Incompleta: omite a etapa inicial de adsorção por fibras, espículas ou proteínas do capsídeo.',
          'Incompleta: omite a penetração por fusão direta de envelope ou endocitose.',
          'Mantém o erro sobre organelas virais próprias e exclui a etapa inicial de adsorção.',
          'Penetração (fusão/endocitose), desnudamento prévio à biossíntese e adsorção via ligantes-receptores estão corretas; vírus são acelulares sem mitocôndrias ou ribossomos.'
        ],
        exp: 'Estão corretas II, III e IV. Por serem acelulares, os vírus não possuem mitocôndrias nem ribossomos próprios, usando a maquinaria da célula hospedeira.',
        src: { pdf: 'viro', page: 16 }
      },
      {
        id: 'ao34', sim: 3, mat: 'Parasitologia', tipo: 'topografia',
        contexto: 'Na necropsia de três pacientes de espécies diferentes são coletados: (A) vermes cilíndricos de 25 cm nas artérias pulmonares de um cão; (B) vermes achatados foliáceos nos ductos biliares de uma ovelha; e (C) vermes achatados segmentados com escólex e ventosas no intestino de um gato.',
        q: 'Qual alternativa identifica CORRETAMENTE os três espécimes quanto ao gênero e ao grupo parasitário?',
        opts: [
          '(A) Ancylostoma (trematódeo); (B) Dipylidium (nematelminto); (C) Fasciola (cestódeo).',
          '(A) Dirofilaria (nematelminto); (B) Fasciola (trematódeo); (C) Dipylidium (cestódeo).',
          '(A) Strongyloides (cestódeo); (B) Dirofilaria (nematelminto); (C) Fasciola (trematódeo).',
          '(A) Dirofilaria (platelminto); (B) Ancylostoma (nematelminto); (C) Giardia (protozoário).'
        ],
        ok: 1,
        dicaErro: 'Correlacione o plano corporal do parasito ao respectivo sítio anatômico (cardiopulmonar, biliar ou intestinal) no hospedeiro.',
        explicacaoOpcoes: [
          'Inverteu completamente todos os grupos morfológicos, gêneros e sítios anatômicos.',
          'Dirofilaria immitis é nematelminto cardiopulmonar (fêmeas 230–310 mm = 23–31 cm), Fasciola hepatica é trematódeo foliáceo biliar e Dipylidium caninum é cestódeo segmentado intestinal.',
          'Strongyloides é nematelminto intestinal minúsculo, e Dirofilaria não é biliar.',
          'Dirofilaria é nematelminto (não platelminto), Ancylostoma é intestinal e Giardia é protozoário microscópico sem escólex.'
        ],
        exp: '(A) Dirofilaria immitis (nematelminto cardiopulmonar); (B) Fasciola hepatica (trematódeo foliáceo biliar); (C) Dipylidium caninum (cestódeo segmentado com escólex/ventosas).',
        src: { pdf: 'para', page: 7 }
      },
      {
        id: 'ao35', sim: 3, mat: 'Parasitologia', tipo: 'mc',
        q: 'Qual alternativa associa CORRETAMENTE o parasito veterinário ao seu estágio infectante para o hospedeiro definitivo mamífero?',
        opts: [
          'Fasciola hepatica — miracídio ciliado livre em água parada',
          'Dipylidium caninum — oncosfera livre eliminada no solo úmido',
          'Dirofilaria immitis — microfilária ingerida por via oral direta',
          'Ancylostoma caninum — larva L3 via pele, leite ou oral'
        ],
        ok: 3,
        dicaErro: 'Diferencie o estágio que infecta o hospedeiro intermediário/vetor daquele que infecta o hospedeiro definitivo mamífero.',
        explicacaoOpcoes: [
          'O miracídio infecta o caramujo (hospedeiro intermediário); a forma infectante para ruminantes/humanos é a metacercária.',
          'A oncosfera infecta a larva da pulga; a forma infectante para o cão/gato é o cisticercoide dentro da pulga adulta.',
          'A microfilária é o estágio diagnóstico no sangue do cão ingerido pelo mosquito; a forma infectante transmitida pela picada do mosquito é a L3.',
          'Em Ancylostoma caninum, a larva L3 infecta o cão por penetração cutânea, ingestão oral ou via transmamária pelo leite.'
        ],
        exp: 'A larva L3 é a forma infectante de Ancylostoma caninum (cutânea, oral ou transmamária). Nos demais, os estágios corretos são metacercária, cisticercoide e L3 inoculada por mosquito.',
        src: { pdf: 'para', page: 6, ext: 'Bowman/Georgis' }
      },
      {
        id: 'ao36', sim: 3, mat: 'Parasitologia', tipo: 'mc',
        q: 'Um cão com giardíase subclínica elimina cerca de 10.000 cistos por grama de fezes. Sobre a forma infectante e a transição no trato gastrointestinal da Giardia spp., assinale a alternativa CORRETA:',
        opts: [
          'Bastam ~10 cistos para infectar; o desencistamento libera trofozoítos no intestino.',
          'São necessários 10.000 cistos para infectar; o encistamento ocorre dentro do estômago ácido.',
          'O trofozoíto resiste meses na água fria e penetra diretamente a pele interdigital do cão.',
          'Os cistos aderem fortemente às vilosidades intestinais por ventosas antes de sair nas fezes.'
        ],
        ok: 0,
        dicaErro: 'Diferencie a elevada carga fecal eliminada da reduzida dose infectante e do local onde os trofozoítos ativos se fixam.',
        explicacaoOpcoes: [
          'Experimentos clássicos em humanos mostram infecção a partir de ~10 cistos; o gatilho gástrico (pH, temperatura, suco) inicia o desencistamento liberando trofozoítos no intestino delgado.',
          '10.000 cistos/g é a carga eliminada nas fezes, não a dose mínima; no estômago inicia-se o DESencistamento (o encistamento volta a ocorrer no intestino antes da saída fecal).',
          'Giardia é transmitida por ingestão fecal-oral/hídrica de cistos (não penetra pele), e o trofozoíto não resiste no ambiente.',
          'Quem possui disco adesivo/ventral para aderir ao intestino é o trofozoíto; o cisto não tem estruturas de adesão e é eliminado nas fezes.'
        ],
        exp: 'Em Giardia spp., estudos clássicos em humanos indicam baixa dose infectante (~10 cistos); o desencistamento iniciado pelo ambiente gástrico libera trofozoítos no intestino delgado.',
        src: { pdf: 'para', page: 14, ext: 'Bowman/Georgis; CDC' }
      }
    ];

    const DISSERTATIVAS = [
      // SIMULADO 1 (d1, d2, d3)
      {
        id: 'd1', sim: 1, mat: 'Bacteriologia',
        titulo: 'Questão Dissertativa 1 — Parede Celular, Coloração de Gram e Bactérias Atípicas',
        enunciado: 'Um médico-veterinário envia amostras clínicas de dois animais diferentes ao laboratório: um abscesso bacteriano típico e um aspirado nasal de felino com suspeita de micobacteriose.',
        src: { pdf: 'bact', page: 15, ext: 'Quinn et al.' },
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
            espelho: 'Na morte das Gram-negativas há liberação do Lipídeo A (componente do LPS), que atua como endotoxina, desencadeando febre, dilatação de vasos sanguíneos, choque endotóxico e formação de coágulos sanguíneos (CID).',
            criterios: [
              'Identificou o Lipídeo A como endotoxina liberada na morte da Gram-',
              'Citou os efeitos clínicos: febre, vasodilatação, choque e coágulos sanguíneos'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Por que Mycobacterium sp. não cora bem pelo Gram tradicional, qual técnica deve ser usada nesse aspirado felino e como é a membrana/parede de Mycoplasma sp.?',
            espelho: 'Mycobacterium sp. (BAAR) possui ácidos micólicos (mycomembrana) que impedem a entrada dos corantes comuns, exigindo a coloração de Ziehl-Neelsen (Fucsina de Ziehl + aquecimento, Álcool-HCl e Azul de metileno). Já Mycoplasma sp. não possui parede celular (logo tem resistência intrínseca a beta-lactâmicos) e contém esteróis (ex.: colesterol) na membrana para maior resistência.',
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
        src: { pdf: 'mico', page: 23, ext: 'Greene/Sykes' },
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
            espelho: 'É isolado em fezes de pombos e outras aves (que excretam por meses sem adoecer) e transmitido por inalação. Fatores de virulência: cápsula (antifagocítica) e capacidade de crescer em temperatura corpórea. Causa infecções respiratórias superiores (granuloma nasal), cutâneas, nervosas e oculares em felinos; e forte tropismo neurológico e ocular em cães.',
            criterios: [
              'Citou fezes de pombos/aves + inalação + cápsula antifagocítica + crescimento em temp. corpórea',
              'Citou manifestações clínicas em felinos (resp./cut./nerv./ocular) e cães (neurol./ocular)'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Explique o que significa Sporothrix schenckii / S. brasiliensis ser dimórfico, como ocorre sua transmissão e qual a importância dos felinos e do caráter zoonótico.',
            espelho: 'Dimórfico significa apresentar forma filamentosa em temperatura ambiente (25–30 °C, em vegetação morta/espinhos/madeiras/feno) e forma leveduriforme na temperatura corpórea (37 °C). A transmissão ocorre por inoculação direta (arranhaduras, mordeduras, exsudatos ou pequenos traumas). Os felinos têm papel epidemiológico central na transmissão e propagação da esporotricose zoonótica (com S. brasiliensis hiperendêmico no Brasil).',
            criterios: [
              'Explicou dimorfismo (filamentoso 25–30 °C vs leveduriforme 37 °C)',
              'Citou inoculação direta (arranhadura/mordedura/trauma), papel central dos felinos e ser zoonose'
            ]
          }
        ]
      },
      {
        id: 'd3', sim: 1, mat: 'Parasitologia',
        titulo: 'Questão Dissertativa 3 — Ciclos Evolutivos em Parasitologia Veterinária',
        enunciado: 'O controle eficiente de parasitoses exige o domínio do ciclo evolutivo, formas infectantes e vias de transmissão.',
        src: { pdf: 'para', page: 6, ext: 'Bowman/Georgis' },
        itens: [
          {
            letra: 'A',
            pergunta: 'Descreva a migração da larva L3 de Ancylostoma caninum após penetração cutânea no cão e explique como ocorre a infecção transmamária nos filhotes.',
            espelho: 'Após penetrar a pele, a L3 vai pela circulação sanguínea aos pulmões, desenvolve-se em L4 nos brônquios e traqueia e migra (deglutição) para o intestino delgado, onde vira adulta (período pré-patente 15–18 dias). Parte das L3 que chegam aos pulmões migra para músculos esqueléticos e fica latente; quando a fêmea fica prenhe, essas L3 ativam e são eliminadas via leite (~3 semanas pós-parto).',
            criterios: [
              'Traçou pele → circulação → pulmões (L4 brônquios/traqueia) → intestino',
              'Explicou L3 latentes nos músculos esqueléticos ativadas na prenhez e eliminadas pelo leite'
            ]
          },
          {
            letra: 'B',
            pergunta: 'Qual é o ciclo de Dirofilaria immitis envolvendo o cão e o mosquito (locais anatômicos, estágios e diagnóstico)?',
            espelho: 'No cão, os vermes adultos vivem no coração/artérias pulmonares (5–10 anos) e as fêmeas produzem microfilárias que circulam no sangue periférico (diagnóstico). O mosquito ingere as microfilárias ao picar; elas se desenvolvem em L1, L2 e depois L3 nos túbulos de Malpighi do mosquito, migrando para a cabeça/probóscide para infectar um novo hospedeiro na picada.',
            criterios: [
              'Citou adultos no coração/artérias pulmonares + microfilárias no sangue periférico',
              'Citou desenvolvimento L1 → L3 nos túbulos de Malpighi do mosquito'
            ]
          },
          {
            letra: 'C',
            pergunta: 'No ciclo de Fasciola hepatica, identifique o hospedeiro intermediário, a forma infectante para ruminantes/humanos, onde ficam os adultos e a tendência de longevidade entre ovinos e bovinos.',
            espelho: 'Hospedeiro intermediário: caramujo limneídeo (onde o miracídio passa por esporocisto, rédia e cercária, gerando >600 metacercárias por caramujo). Forma infectante: metacercária encistada em plantas aquáticas. Adultos vivem nos ductos biliares. Longevidade: em ovinos não tratados costuma persistir por anos; em bovinos a duração média tende a ser menor (frequentemente inferior a um ano nos slides).',
            criterios: [
              'Identificou caramujo (HI), metacercária em plantas aquáticas (infectante) e ductos biliares (adultos)',
              'Diferenciou longevidade típica: anos em ovinos vs duração geralmente menor em bovinos'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Compare a forma infectante e o ciclo de Dipylidium caninum com o ciclo de Giardia spp. (destacando desencistamento, trofozoíto e cisto).',
            espelho: 'Dipylidium caninum (cestódeo) libera proglotes grávidas nas fezes contendo pacotes de ovos (oncosferas), ingeridos por larvas de pulgas; na pulga desenvolvem-se em cisticercoide, infectando o hospedeiro que ingere a pulga adulta. Já Giardia spp. (protozoário com assemblages zoonóticos) é transmitida pela ingestão oral de cistos (baixa dose infectante, ~10 cistos em hospedeiros suscetíveis); o desencistamento inicia no estômago (pH ácido, temperatura, suco gástrico) e libera trofozoítos no intestino delgado proximal, que aderem à mucosa causando sintomas e podem encistar antes de sair nas fezes (~10.000 cistos/g).',
            criterios: [
              'Explicou Dipylidium: pacotes de ovos/oncosferas → larva de pulga → cisticercoide → ingestão da pulga',
              'Explicou Giardia: cisto oral → gatilho gástrico/trofozoíto no intestino delgado → encistamento fecal'
            ]
          }
        ]
      },

      // SIMULADO 2 (d4, d5, d6)
      {
        id: 'd4', sim: 2, mat: 'Bacteriologia',
        titulo: 'Questão Dissertativa 4 — Estruturas Bacterianas, Endosporos e Fatores de Crescimento',
        enunciado: 'O conhecimento sobre fisiologia e estruturas bacterianas orienta tanto a escolha de desinfetantes/antibióticos quanto o cultivo em laboratório.',
        src: { pdf: 'bact', page: 26, ext: 'Quinn et al.' },
        itens: [
          {
            letra: 'A',
            pergunta: 'Diferencie as funções de Cápsula, Flagelo e Fímbrias de adesão, citando um exemplo bacteriano dos slides para flagelo ou fímbrias.',
            espelho: 'Cápsula (camada mucosa de polissacarídeos): reservatório de água/nutrientes e resistência a biocidas. Flagelo: confere motilidade natatória à célula (ex.: Helicobacter pylori). Fímbrias de adesão: prolongamentos proteicos voltados principalmente à adesão às mucosas (ex.: Neisseria gonorrhoeae; nota: pili tipo IV podem mediar motilidade por retração).',
            criterios: [
              'Definiu cápsula (polissacarídeos, reserva e resistência a biocidas)',
              'Diferenciou flagelo (motilidade natatória, ex.: H. pylori) de fímbrias de adesão (aderência às mucosas, ex.: N. gonorrhoeae)'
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
            pergunta: 'Quais gêneros bacterianos produzem endosporos, em que situação eles são formados e qual complexo químico garante resistência em seu núcleo?',
            espelho: 'São sintetizados por bactérias Gram-positivas, como Clostridium (botulismo, tétano, intoxicação alimentar) e Bacillus (antraz/carbúnculo, intoxicação alimentar), como estrutura de resistência em meios inóspitos quando algum nutriente está escasso ou indisponível. Em seu cerne/núcleo acumula-se o complexo de ácido dipicolínico e cálcio (dipicolinato de cálcio), conferindo termo-resistência.',
            criterios: [
              'Citou Gram-positivas Clostridium e Bacillus + estímulo por escassez de nutrientes/meio inóspito',
              'Citou presença de ácido dipicolínico e cálcio (dipicolinato de cálcio) no núcleo do endosporo'
            ]
          },
          {
            letra: 'D',
            pergunta: 'No modelo clássico em tubo sólido, explique a diferença entre Anaeróbios Facultativos, Anaeróbios Aerotolerantes e Microaerófilos quanto ao padrão de crescimento e enzimas (catalase/SOD).',
            espelho: 'No modelo didático clássico: anaeróbios facultativos (ex.: E. coli) crescem em todo o tubo, melhor no topo, possuindo catalase e SOD; anaeróbios aerotolerantes (ex.: Streptococcus sp.) crescem igualmente em todo o tubo sem utilizar O2 (classicamente associados à atividade de SOD sem catalase); microaerófilos (ex.: Campylobacter sp.) crescem em faixa intermediária de baixo O2, sendo sensíveis a altas concentrações.',
            criterios: [
              'Descreveu facultativos (melhor no topo, catalase + SOD) e aerotolerantes (uniforme, toleram O2 sem usá-lo)',
              'Descreveu microaerófilos (faixa intermediária, baixo O2, sensíveis a alto O2)'
            ]
          }
        ]
      },
      {
        id: 'd5', sim: 2, mat: 'Micologia',
        titulo: 'Questão Dissertativa 5 — Biologia Fúngica, Reprodução e Fatores Predisponentes',
        enunciado: 'Compreender as diferenças entre bactérias e fungos, bem como a biologia reprodutiva fúngica, é essencial para o diagnóstico micológico.',
        src: { pdf: 'mico', page: 12 },
        itens: [
          {
            letra: 'A',
            pergunta: 'Qual é a composição da parede celular dos fungos e por que seu metabolismo exige cuidado na escolha de antifúngicos?',
            espelho: 'A parede celular fúngica é composta por oligossacarídeo, manoproteína, quitina e glucano (beta-1,3 e beta-1,6). Como os fungos são eucariontes com proximidade maior ao metabolismo das células animais (mais do que das vegetais), os fármacos precisam mirar estruturas fúngicas específicas para evitar toxicidade ao hospedeiro.',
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
            espelho: 'Na reprodução sexuada há encontro de duas hifas com fusão de gametas formando esporos sexuados, como zigósporos (ex.: Rhizopus nigricans) ou ascósporos (nos ascomicetos). Na assexuada não há fusão de gametas: ocorre por alongamento/fragmentação de hifas ou formação de esporangiósporos (dentro de esporângios, ex.: Rhizopus spp.) ou conídios externos (em conidióforos/fiálides, ex.: Aspergillus spp.).',
            criterios: [
              'Diferenciou sexuada (fusão de hifas/gametas, zigósporos em Rhizopus ou ascósporos) de assexuada (sem gametas)',
              'Diferenciou esporangiósporos (Rhizopus) de conídios (Aspergillus) ou fragmentação'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Classifique os 3 níveis de profundidade das micoses e liste pelo menos 5 fatores que predispõem à invasão tecidual oportunista pelos fungos.',
            espelho: 'Classificação por profundidade: 1) Micoses superficiais e cutâneas (pele, estruturas queratinizadas e mucosas); 2) Micoses subcutâneas (derme e tecidos subcutâneos); 3) Micoses sistêmicas (trato digestório, respiratório e outros órgãos, muitas delas oportunistas conforme a suscetibilidade do hospedeiro). Fatores predisponentes: imunossupressão, terapia antibiótica prolongada, incompetência imunológica, envelhecimento e desnutrição, umidade persistente, exposição a grande quantidade fúngica e lesão tecidual.',
            criterios: [
              'Citou os 3 níveis (superficiais/cutâneas, subcutâneas, sistêmicas) e a relação com comportamento oportunista',
              'Listou ao menos 5 dos 7 fatores predisponentes dos slides'
            ]
          }
        ]
      },
      {
        id: 'd6', sim: 2, mat: 'Virologia',
        titulo: 'Questão Dissertativa 6 — Estrutura Viral, Famílias Veterinárias, Replicação e Bacteriófagos',
        enunciado: 'A virologia veterinária abrange desde agentes não envelopados resistentes no ambiente até retrovírus e bacteriófagos moduladores de virulência.',
        src: { pdf: 'viro', page: 16, ext: 'ICTV; Quinn et al.' },
        itens: [
          {
            letra: 'A',
            pergunta: 'Descreva os componentes estruturais de um vírus e explique o que determina quais células ele consegue infectar e replicar.',
            espelho: 'O vírus é acelular, composto por um núcleo de ácido nucleico (apenas DNA ou RNA, fita simples ou dupla) envolvido por um capsídeo proteico (formado por capsômeros; poliédrico, helicoidal ou complexo), podendo ou não possuir envelope (fosfolipídeos + glicoproteínas com espículas). O tropismo celular depende primariamente da afinidade entre moléculas virais (espículas/capsídeo) e receptores celulares, associada à permissividade intracelular do hospedeiro.',
            criterios: [
              'Citou ácido nucleico (só DNA ou só RNA), capsídeo (capsômeros) e envelope opcional (espículas)',
              'Explicou tropismo pela afinidade entre moléculas virais e receptores celulares + permissividade intracelular'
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
            espelho: 'Etapas: 1) Adsorção/ancoragem; 2) Penetração (endocitose em ambos ou fusão direta de membranas em envelopados); 3) Desnudamento/descapsidação; 4) Biossíntese (transcrição, síntese proteica e replicação); 5) Montagem; 6) Liberação. Vírus envelopados saem por brotamento (levando parte da membrana); vírus não envelopados saem tipicamente por ruptura de membrana (lise celular).',
            criterios: [
              'Listou as 6 etapas na ordem correta e diferenciou entrada (fusão direta em envelopados vs endocitose)',
              'Diferenciou liberação por brotamento (envelopados) vs ruptura de membrana/lise (não envelopados)'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Compare os ciclos lítico e lisogênico dos bacteriófagos e cite as 3 bactérias dos slides em que linhagens produzem toxinas dependentes do genoma do fago.',
            espelho: 'No ciclo lítico há replicação viral com lise e morte da célula bacteriana para liberação de novos vírions. No ciclo lisogênico, o DNA viral geralmente integra-se ao cromossomo bacteriano (ou persiste como profago epissomal) e replica junto à bactéria sem lise imediata. Linhagens de Corynebacterium diphtheriae, Clostridium botulinum e Escherichia coli produzem determinadas exotoxinas apenas com a presença do genoma do bacteriófago.',
            criterios: [
              'Diferenciou ciclo lítico (morte/lise celular) de lisogênico (profago integrado ou epissomal sem lise)',
              'Citou Corynebacterium diphtheriae, Clostridium botulinum e Escherichia coli'
            ]
          }
        ]
      },

      // SIMULADO 3 (d7, d8, d9)
      {
        id: 'd7', sim: 3, mat: 'Virologia',
        titulo: 'Questão Dissertativa 7 — Classificação Viral, Persistência Ambiental, Latência e Retrovírus',
        enunciado: 'Em um hospital veterinário, o protocolo de biossegurança e controle de surtos exige diferenciar características genômicas e estruturais dos vírus de cães, gatos e grandes animais.',
        src: { pdf: 'viro', page: 14, ext: 'Greene/Sykes; ICTV' },
        itens: [
          {
            letra: 'A',
            pergunta: 'Compare as famílias Parvoviridae, Adenoviridae e Herpesviridae (Orthoherpesviridae) quanto ao tipo de DNA, presença de envelope e resistência a desinfetantes comuns.',
            espelho: 'Parvoviridae (CPV-2, FPV) possui ssDNA linear e NÃO tem envelope, conferindo alta resistência ambiental e a detergentes. Adenoviridae (CAV-1, CAV-2) possui dsDNA linear e também NÃO tem envelope (alta estabilidade). Já Herpesviridae (atual Orthoherpesviridae no ICTV; BHV-1, EHV-1/4, FHV-1) possui dsDNA linear ENVELOPADO, sendo mais sensível a desinfetantes lipossolúveis e detergentes.',
            criterios: [
              'Diferenciou tipo de DNA (ssDNA em Parvo vs dsDNA em Adeno/Herpes) e envelope (ausente em Parvo/Adeno vs presente em Herpes)',
              'Relacionou ausência de envelope à maior resistência ambiental/química e presença de envelope à sensibilidade'
            ]
          },
          {
            letra: 'B',
            pergunta: 'Explique o que é latência viral (citando exemplo veterinário de Herpesviridae / Orthoherpesviridae) e diferencie-a da integração proviral dos Retroviridae.',
            espelho: 'Na latência de Herpesviridae/Orthoherpesviridae (como FHV-1 em gatos ou BHV-1/EHV-1), o genoma viral permanece dormente no núcleo celular (geralmente em forma epissomal em gânglios nervosos ou linfoides) sem replicação lítica ativa, podendo reativar sob estresse ou imunossupressão. Já nos Retroviridae (FeLV, FIV, BLV, EIAV), o genoma de RNA é transcrito em DNA pela transcriptase reversa e integra-se covalentemente ao cromossomo do hospedeiro como provírus.',
            criterios: [
              'Explicou latência em Herpesviridae/Orthoherpesviridae (genoma dormente/epissomal com reativação por estresse)',
              'Explicou integração proviral em Retroviridae via transcriptase reversa'
            ]
          },
          {
            letra: 'C',
            pergunta: 'Diferencie Caliciviridae (FCV) de Coronaviridae (PIF) quanto à estrutura do vírion, tipo de RNA e manifestações clínicas felinas clássicas.',
            espelho: 'Caliciviridae (FCV) é um vírus de +ssRNA NÃO envelopado que causa doença respiratória superior e úlceras orais em gatos. Coronaviridae (coronavírus felino/PIF) é um vírus de +ssRNA ENVELOPADO com proteína Spike (S), cuja mutação associada à resposta imune desencadeia vasculite piogranulomatosa sistêmica (PIF).',
            criterios: [
              'Diferenciou Caliciviridae (não envelopado, úlceras orais/respiratório) de Coronaviridae (envelopado, PIF/vasculite)',
              'Indicou que ambos possuem genoma de RNA fita simples positiva (+ssRNA)'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Por que a definição de vírus como "genoma funcional e parasita intracelular obrigatório" explica que antimicrobianos antibacterianos comuns não tenham efeito antiviral?',
            espelho: 'Vírus não são formados por células, não possuem parede de peptidoglicano, membrana própria ativa ou ribossomos 30S/50S nem metabolismo energético próprio (ATP). Como dependem da maquinaria enzimática e ribossômica da célula hospedeira animal, antibióticos voltados a estruturas ou síntese proteica bacteriana não encontram alvo nos vírus.',
            criterios: [
              'Citou ausência de parede celular, organelas/ribossomos bacterianos e metabolismo próprio',
              'Explicou que o vírus usa a maquinaria da célula hospedeira, tornando ineficazes os antibióticos comuns'
            ]
          }
        ]
      },
      {
        id: 'd8', sim: 3, mat: 'Parasitologia',
        titulo: 'Questão Dissertativa 8 — Saúde Única, Vetores e Epidemiologia Parasitária',
        enunciado: 'Parasitoses veterinárias frequentemente cruzam a barreira interespecífica (Saúde Única) e dependem de condições ambientais precisas para fechar seu ciclo.',
        src: { pdf: 'para', page: 11, ext: 'Bowman/Georgis; CDC' },
        itens: [
          {
            letra: 'A',
            pergunta: 'Explique a patogenia da Larva Migrans Cutânea (LMC) em humanos causada por Ancylostoma spp. e cite o período pré-patente no cão após infecção.',
            espelho: 'Em áreas de solo/areia contaminadas por fezes de cães e gatos, larvas L3 de Ancylostoma braziliense e A. caninum penetram a pele humana intacta, mas não conseguem completar a migração até o intestino, vagando pela epiderme/derme e gerando lesões lineares serpiginosas e pruriginosas (LMC). No cão, após migração pulmonar (L4) e deglutição ao intestino delgado, o período pré-patente é de cerca de 15 a 18 dias.',
            criterios: [
              'Explicou penetração cutânea de L3 em humanos sem completar o ciclo (LMC)',
              'Citou o período pré-patente de 15 a 18 dias no cão'
            ]
          },
          {
            letra: 'B',
            pergunta: 'Descreva o dimorfismo sexual e o porte dos vermes adultos de Dirofilaria immitis, diferenciando o estágio encontrado no cão daquele que evolui no mosquito.',
            espelho: 'Como nematelmintos, apresentam dimorfismo sexual com machos menores (120 a 190 mm) que as fêmeas (230 a 310 mm). Os adultos vivem 5–10 anos no coração e artérias pulmonares liberando microfilárias no sangue periférico do cão; ao serem ingeridas pelo mosquito vetor, as microfilárias migram aos túbulos de Malpighi e mudam de L1 → L2 → L3 (estágio infectante).',
            criterios: [
              'Informou porte de fêmeas (230–310 mm) e machos (120–190 mm) no coração/artérias pulmonares',
              'Diferenciou microfilárias no sangue do cão vs desenvolvimento L1 → L3 nos túbulos de Malpighi do mosquito'
            ]
          },
          {
            letra: 'C',
            pergunta: 'Explique os fatores ambientais e quantitativos que tornam áreas alagadas tão perigosas para fasciolose em ovinos comparados a bovinos.',
            espelho: 'Em condições térmicas favoráveis (22 a 26 °C), o miracídio desenvolve-se e eclode do ovo em ~9 dias para infectar o caramujo limneídeo, onde se multiplica assexuadamente (esporocisto, rédia, cercária) podendo gerar mais de 600 metacercárias por único caramujo. Como ovinos pasteiam rente ao solo e têm menor resistência hepática adquirida, a longevidade da Fasciola hepatica em ovinos não tratados costuma durar anos (em bovinos a duração média tende a ser menor, frequentemente < 1 ano segundo os slides).',
            criterios: [
              'Citou eclosão do miracídio (~9 dias a 22–26 °C) e amplificação no caramujo (>600 metacercárias)',
              'Contrastou a longevidade prolongada em ovinos não tratados com a duração tipicamente menor em bovinos'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Justifique epidemiologicamente por que a giardíase se dissemina tão rápido em canis, gatis e abastecimentos de água considerando eliminação fecal, dose infectante e sobrevivência.',
            espelho: 'Um cão infectado elimina grande quantidade de cistos nas fezes (média citada de ~10.000 cistos/g), os quais são a forma de resistência ambiental capaz de sobreviver na água e no piso úmido (ao contrário do trofozoíto frágil). Como estudos clássicos mostram dose infectante baixíssima (~10 cistos em hospedeiros suscetíveis) e há assemblages zoonóticos, a transmissão fecal-oral e hídrica propaga surtos rapidamente.',
            criterios: [
              'Contrastou eliminação fecal massiva (~10.000 cistos/g) com baixa dose infectante (~10 cistos)',
              'Destacou a resistência ambiental exclusiva do cisto (vs fragilidade do trofozoíto) e assemblages zoonóticos'
            ]
          }
        ]
      },
      {
        id: 'd9', sim: 3, mat: 'Bacteriologia',
        titulo: 'Questão Dissertativa 9 — Fisiologia Microbiana, Pressão Osmótica, Formas e Alvos Terapêuticos',
        enunciado: 'Um laboratório analisa bactérias de diferentes origens (alimento salgado, paciente séptico e amostra respiratória), correlacionando morfologia, pressão osmótica e sensibilidade a antibióticos.',
        src: { pdf: 'bact', page: 29, ext: 'Quinn et al.' },
        itens: [
          {
            letra: 'A',
            pergunta: 'Cite as três formas morfológicas bacterianas básicas com um exemplo dos slides para cada uma e diferencie nucleoide de plasmídeo.',
            espelho: 'Formas: Cocos/esféricas (Staphylococcus aureus), Bacilos/cilíndricas (Escherichia coli) e Espirilos/espiraladas (Leptospira interrogans). O nucleoide (sem membrana envoltória) abriga tipicamente um cromossomo único circular de DNA fita dupla (~1 mm nos slides) essencial à célula; já os plasmídeos são moléculas menores de DNA extracromossômico com autoduplicação independente.',
            criterios: [
              'Listou Cocos (S. aureus), Bacilos (E. coli) e Espirilos (L. interrogans)',
              'Diferenciou nucleoide (cromossomo sem membrana) de plasmídeo (DNA menor autoduplicável)'
            ]
          },
          {
            letra: 'B',
            pergunta: 'Explique o que ocorre com a célula bacteriana em meio hipertônico e cite os grupos térmicos com faixas aproximadas e exemplos dos slides.',
            espelho: 'Em meio hipertônico (maior concentração de solutos fora da célula), a água sai através da membrana por osmose, causando encolhimento do citoplasma denominado plasmólise. Grupos térmicos: psicrófilas (frio extremo, ~-10 a 20 °C; Psychromonas ingrahamii), psicrotrófilas (~0 a 30 °C; Pseudomonas sp.), mesófilas (~10 a 45 °C, ótimo ~37 °C; Escherichia coli), termófilas (~45 a 75 °C; Geobacillus stearothermophilus) e hipertermófilas (>80 °C; Aquifex aeolicus).',
            criterios: [
              'Definiu plasmólise por saída de água em meio hipertônico',
              'Citou ao menos 3 grupos térmicos com faixas aproximadas e exemplos dos slides'
            ]
          },
          {
            letra: 'C',
            pergunta: 'Por que a membrana externa com LPS das Gram-negativas dificulta a ação de certos antibióticos e substâncias químicas, e por que Mycoplasma é intrinsecamente resistente a beta-lactâmicos?',
            espelho: 'Nas Gram-negativas, os polissacarídeos e a membrana externa com LPS atuam como barreira física/seletiva contra alguns antibióticos (como penicilina), lisozima, detergentes, metais pesados e sais biliares. Já Mycoplasma spp. não possuem parede celular nem peptidoglicano (tendo apenas membrana com esteróis), portanto antibióticos beta-lactâmicos que inibem a síntese de peptidoglicano não têm alvo e são intrinsecamente ineficazes.',
            criterios: [
              'Explicou função de barreira do LPS em Gram-negativas (penicilina, lisozima, detergentes, sais biliares)',
              'Explicou resistência intrínseca de Mycoplasma a beta-lactâmicos pela ausência de parede/peptidoglicano'
            ]
          },
          {
            letra: 'D',
            pergunta: 'Descreva o papel das inclusões citoplasmáticas (com 3 exemplos) e compare os sítios de ação de estreptomicina/gentamicina com eritromicina/cloranfenicol.',
            espelho: 'Inclusões variam entre espécies e têm função de armazenamento/reserva: fosfato inorgânico (polifosfato para síntese de ATP), glicogênio e amido, lipídios e vacúolos de gás (flutuação de bactérias aquáticas na profundidade adequada). Nos ribossomos bacterianos, estreptomicina e gentamicina ligam-se à subunidade 30S, enquanto eritromicina e cloranfenicol ligam-se à subunidade 50S.',
            criterios: [
              'Explicou função de reserva das inclusões citando ao menos 3 tipos (polifosfato, glicogênio/amido, lipídios, vacúolos de gás)',
              'Diferenciou ação na subunidade 30S (estreptomicina/gentamicina) vs 50S (eritromicina/cloranfenicol)'
            ]
          }
        ]
      }
    ];

window.AGENTES_DATA = { FLASHCARDS, RELAMPAGO, OBJETIVAS, DISSERTATIVAS };
})();
