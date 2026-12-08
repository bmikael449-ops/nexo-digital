export const CHECKOUT_URL = "https://pay.kiwify.com.br/8nM2K24?afid=wXHhmb0p";
export const purchaseLinkProps = {
  href: CHECKOUT_URL,
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

export const subjectGroups = [
  {
    name: "Conhecimentos gerais",
    subjects: [
      "Língua Portuguesa",
      "Redação Oficial",
      "Raciocínio Lógico",
      "Matemática Financeira",
      "Estatística",
      "Informática",
      "Atualidades",
      "Ética no Serviço Público",
    ],
  },
  {
    name: "Direito e legislação",
    subjects: [
      "Direito Constitucional",
      "Direito Administrativo",
      "Direito Penal",
      "Processo Penal",
      "Legislação Penal Especial",
      "Direito Civil",
      "Processo Civil",
      "Direito do Consumidor",
      "Direito Empresarial",
      "Direito Tributário",
      "Direito Financeiro",
      "Direito Previdenciário",
      "Direito do Trabalho",
      "Processo do Trabalho",
      "Direito Ambiental",
      "Direitos Humanos",
    ],
  },
  {
    name: "Gestão e finanças",
    subjects: [
      "Administração Geral e Pública",
      "AFO — Orçamento Público",
      "Contabilidade Geral e Avançada",
      "Contabilidade Pública",
      "Auditoria e Controle Externo",
    ],
  },
  {
    name: "Conteúdos específicos",
    subjects: [
      "Regimento Interno da Câmara dos Deputados",
      "Regimento Comum do Congresso Nacional",
      "Proteção de Dados",
      "Regulação",
      "Inteligência Artificial",
      "Ciência de Dados",
    ],
  },
];

export const bonuses = [
  { title: "Caderno de Lei Seca", text: "A letra da lei reunida para acompanhar sua revisão." },
  {
    title: "Caderno de Jurisprudência",
    text: "Julgados do STF e do STJ para consultar durante os estudos.",
  },
  {
    title: "Caderno de Erros",
    text: "Erros comuns em questões para reforçar os pontos de atenção.",
  },
  {
    title: "Guia de estudos",
    text: "Orientações para organizar sua rotina de preparação para concursos.",
  },
];
