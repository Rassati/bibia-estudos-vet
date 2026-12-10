(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.PDF_CATALOG = api.PDF_CATALOG;
  root.getPdfHref = api.getPdfHref;
  root.renderSourceBadges = api.renderSourceBadges;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const PDF_CATALOG = {
  "bact": {
    "id": "bact",
    "subject": "agentes",
    "shortTitle": "Bacteriologia",
    "title": "Bacteriologia (Profª Paula Irusta)",
    "path": "pdfs/agentes/bacteriologia.pdf",
    "pages": 33,
    "description": "Morfologia e arranjos bacterianos, parede celular Gram-positiva e Gram-negativa, metabolismo, genética e patogenicidade."
  },
  "mico": {
    "id": "mico",
    "subject": "agentes",
    "shortTitle": "Micologia",
    "title": "Micologia Básica (Profª Paula Irusta)",
    "path": "pdfs/agentes/micologia.pdf",
    "pages": 27,
    "description": "Estrutura fúngica, leveduras e fungos filamentosos, dimorfismo, reprodução e micoses de interesse veterinário."
  },
  "viro": {
    "id": "viro",
    "subject": "agentes",
    "shortTitle": "Virologia",
    "title": "Virologia (Profª Paula Irusta)",
    "path": "pdfs/agentes/virologia.pdf",
    "pages": 23,
    "description": "Estrutura viral (capsídeo, envelope, ácido nucleico), classificação, replicação e interação vírus-hospedeiro."
  },
  "para": {
    "id": "para",
    "subject": "agentes",
    "shortTitle": "Parasitologia",
    "title": "Parasitologia (Profª Paula Irusta)",
    "path": "pdfs/agentes/parasitologia.pdf",
    "pages": 15,
    "description": "Ectoparasitas e endoparasitas de interesse médico-veterinário, ciclos biológicos e helmintos."
  },
  "comp": {
    "id": "comp",
    "subject": "imunologia",
    "shortTitle": "Componentes Imunes",
    "title": "Componentes do Sistema Imunológico (Profª Paula Irusta)",
    "path": "pdfs/imunologia/componentes-sistema-imune.pdf",
    "pages": 23,
    "description": "História da imunologia veterinária, órgãos linfoides primários e secundários, células e mediadores do sistema imune."
  },
  "inata": {
    "id": "inata",
    "subject": "imunologia",
    "shortTitle": "Imunidade Inata",
    "title": "Imunidade Inata (Profª Paula Irusta)",
    "path": "pdfs/imunologia/imunidade-inata.pdf",
    "pages": 28,
    "description": "Barreiras epiteliais, PAMPs/DAMPs, receptores de reconhecimento, fagocitose, inflamação, células NK e sistema complemento."
  },
  "adapt": {
    "id": "adapt",
    "subject": "imunologia",
    "shortTitle": "Resposta Adaptativa",
    "title": "Sistema Imune Adaptativo (Profª Paula Irusta)",
    "path": "pdfs/imunologia/resposta-adaptativa.pdf",
    "pages": 26,
    "description": "Linfócitos T e B, apresentação de antígenos via MHC I e II, ativação clonal, imunidade celular e memória imunológica."
  },
  "antic": {
    "id": "antic",
    "subject": "imunologia",
    "shortTitle": "Anticorpos e Humoral",
    "title": "Anticorpos e Resposta Humoral (Profª Paula Irusta)",
    "path": "pdfs/imunologia/anticorpo-resposta-humoral.pdf",
    "pages": 20,
    "description": "Estrutura das imunoglobulinas, classes (IgG, IgM, IgA, IgE, IgD), neutralização, opsonização e cinética humoral."
  },
  "wsava": {
    "id": "wsava",
    "subject": "imunologia",
    "shortTitle": "WSAVA Vacinação 2024",
    "title": "Diretrizes WSAVA 2024 para Vacinação de Cães e Gatos",
    "path": "pdfs/imunologia/wsava-vacinacao-2024.pdf",
    "pages": 40,
    "description": "Diretrizes globais WSAVA (VGG 2024): vacinas essenciais, opcionais, protocolos em filhotes/adultos e anticorpos maternos."
  },
  "histo": {
    "id": "histo",
    "subject": "morfologia",
    "shortTitle": "Introdução à Histologia",
    "title": "Introdução da Histologia — Aula 01",
    "path": "pdfs/morfologia/introducao-histologia.pdf",
    "pages": 20,
    "description": "Conceitos fundamentais de histologia, preparo de lâminas, colorações e os quatro tecidos básicos."
  },
  "lista_uc": {
    "id": "lista_uc",
    "subject": "morfologia",
    "shortTitle": "Lista Urinário e Coração",
    "title": "Lista de Estruturas Anatômicas — Urinário e Coração",
    "path": "pdfs/morfologia/lista-estruturas-urinario-coracao.pdf",
    "pages": 2,
    "description": "Roteiro oficial FAM de estruturas anatômicas do sistema urinário e do coração nos animais domésticos."
  },
  "cardio": {
    "id": "cardio",
    "subject": "morfologia",
    "shortTitle": "Cardiovascular e Vasos",
    "title": "Sistema Cardiovascular — Vasos e Circulação",
    "path": "pdfs/morfologia/cardiovascular-vasos-circulacao.pdf",
    "pages": 8,
    "description": "Esquemas de circulação sistêmica e pulmonar, grandes vasos (aorta, cavas, tronco braquicefálico) e irrigação regional."
  },
  "prat_drc": {
    "id": "prat_drc",
    "subject": "morfologia",
    "shortTitle": "Prática Dig./Resp./Cardio",
    "title": "Aula Prática — Digestório, Respiratório e Cardiovascular",
    "path": "pdfs/morfologia/pratica-digestorio-respiratorio-cardiovascular.pdf",
    "pages": 36,
    "description": "Roteiro prático com peças anatômicas dos sistemas digestório, respiratório e cardiovascular."
  },
  "resp": {
    "id": "resp",
    "subject": "morfologia",
    "shortTitle": "Sistema Respiratório",
    "title": "Anatomia do Sistema Respiratório",
    "path": "pdfs/morfologia/sistema-respiratorio.pdf",
    "pages": 50,
    "description": "Nariz, cavidade nasal, seios paranasais, faringe, laringe, traqueia, brônquios, pulmões e pleuras."
  },
  "dig2": {
    "id": "dig2",
    "subject": "morfologia",
    "shortTitle": "Digestório Aula 02",
    "title": "Sistema Digestório [Aula 02] — Esôfago, Estômago e Intestinos",
    "path": "pdfs/morfologia/digestorio-aula-02.pdf",
    "pages": 46,
    "description": "Anatomia comparada de esôfago, estômago simples e policavitário (ruminantes) e porções intestinais."
  },
  "dig3": {
    "id": "dig3",
    "subject": "morfologia",
    "shortTitle": "Digestório Aula 03",
    "title": "Sistema Digestório [Aula 03] — Intestinos e Glândulas Anexas",
    "path": "pdfs/morfologia/digestorio-aula-03.pdf",
    "pages": 50,
    "description": "Intestino delgado e grosso comparados entre espécies domésticas, fígado, vesícula biliar e pâncreas."
  },
  "uri_macro": {
    "id": "uri_macro",
    "subject": "morfologia",
    "shortTitle": "Urinário Macroscopia",
    "title": "Aspectos Macroscópicos do Sistema Urinário",
    "path": "pdfs/morfologia/urinario-macroscopia.pdf",
    "pages": 52,
    "description": "Morfologia externa e interna dos rins (córtex, medula, pelve), tipos renais comparados, ureteres, bexiga e uretra."
  },
  "uri_micro": {
    "id": "uri_micro",
    "subject": "morfologia",
    "shortTitle": "Urinário Microscopia",
    "title": "Sistema Urinário — Microscopia e Néfron",
    "path": "pdfs/morfologia/urinario-microscopia.pdf",
    "pages": 5,
    "description": "Esquemas microscópicos do néfron: corpúsculo renal, glomérulo, túbulos contornados, alça de Henle e aparelho justaglomerular."
  },
  "prat_uri": {
    "id": "prat_uri",
    "subject": "morfologia",
    "shortTitle": "Prática Sist. Urinário",
    "title": "Aula Prática — Sistema Urinário",
    "path": "pdfs/morfologia/pratica-sistema-urinario.pdf",
    "pages": 7,
    "description": "Peças anatômicas práticas para identificação de estruturas renais e vias urinárias."
  },
  "gen_fem": {
    "id": "gen_fem",
    "subject": "morfologia",
    "shortTitle": "Genital Feminino",
    "title": "Órgãos Genitais Femininos",
    "path": "pdfs/morfologia/genital-feminino.pdf",
    "pages": 24,
    "description": "Ovários, tubas uterinas, útero comparado entre espécies, cérvix, vagina, vestíbulo e vulva."
  },
  "gen_masc": {
    "id": "gen_masc",
    "subject": "morfologia",
    "shortTitle": "Genital Masculino",
    "title": "Órgãos Genitais Masculinos: Anatomia",
    "path": "pdfs/morfologia/genital-masculino.pdf",
    "pages": 46,
    "description": "Testículos, escroto, epidídimo, funículo espermático, ducto deferente, glândulas acessórias e pênis."
  },
  "olhos": {
    "id": "olhos",
    "subject": "morfologia",
    "shortTitle": "Olhos",
    "title": "Olhos — Bulbo do Olho e Anexos",
    "path": "pdfs/morfologia/olhos.pdf",
    "pages": 11,
    "description": "Órbita, túnicas fibrosa, vascular e interna do bulbo do olho, meios refringentes e estruturas anexas."
  },
  "orelha": {
    "id": "orelha",
    "subject": "morfologia",
    "shortTitle": "Orelha",
    "title": "Orelha — Órgão Vestibulococlear",
    "path": "pdfs/morfologia/orelha.pdf",
    "pages": 13,
    "description": "Anatomia da orelha externa, média (ossículos e tuba auditiva) e interna (cóclea e aparelho vestibular)."
  }
};

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getPdfHref(pdfId, page) {
    const entry = pdfId && PDF_CATALOG[pdfId];
    if (!entry || !entry.path) return '';
    const pageNum = parseInt(page, 10);
    const suffix = Number.isFinite(pageNum) && pageNum > 0 ? '#page=' + pageNum : '';
    return entry.path + suffix;
  }

  function renderSourceBadges(src) {
    if (!src) return '';
    const list = Array.isArray(src) ? src : [src];
    const chips = [];

    for (const item of list) {
      if (!item || typeof item !== 'object') continue;

      if (item.pdf && PDF_CATALOG[item.pdf]) {
        const entry = PDF_CATALOG[item.pdf];
        const pageNum = parseInt(item.page, 10);
        const hasPage = Number.isFinite(pageNum) && pageNum > 0;
        const href = escapeHtml(getPdfHref(item.pdf, hasPage ? pageNum : null));
        const label = hasPage
          ? `${escapeHtml(entry.shortTitle)} · p. ${pageNum}`
          : escapeHtml(entry.shortTitle);
        chips.push(
          `<a class="source-chip" href="${href}" target="_blank" rel="noopener">📄 ${label} ↗</a>`
        );
      }

      if (item.ext) {
        chips.push(
          `<span class="source-chip source-ext">📚 ${escapeHtml(item.ext)}</span>`
        );
      }
    }

    if (!chips.length) return '';
    return `<div class="source-row">${chips.join('')}</div>`;
  }

  return {
    PDF_CATALOG,
    getPdfHref,
    renderSourceBadges,
  };
});
