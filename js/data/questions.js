/* =====================================================
   TRILHA — Perguntas e árvore adaptativa
   ===================================================== */

const QUESTIONS = [
  {
    id: "age",
    title: "Qual sua faixa etária?",
    type: "single",
    options: ["16–20", "21–25", "26–30", "31–40", "41–50", "51+"]
  },
  {
    id: "areas",
    title: "Quais áreas despertam mais seu interesse?",
    sub: "Escolha uma ou mais.",
    type: "multi",
    options: [
      "Tecnologia",
      "Negócios e empreendedorismo",
      "Educação e conhecimento",
      "Desenvolvimento pessoal",
      "Ciência",
      "Política e sociedade",
      "Religião e espiritualidade",
      "Música",
      "Artes e cultura",
      "Filosofia",
      "Finanças",
      "Relacionamentos e família",
      "Saúde e hábitos",
      "História e geopolítica",
      "Cinema e entretenimento",
      "Comunicação",
      "Carreira e profissão"
    ]
  },
  {
    id: "goal",
    title: "O que você mais quer desenvolver agora?",
    type: "multi",
    options: [
      "Disciplina",
      "Conhecimento",
      "Carreira",
      "Finanças",
      "Comunicação",
      "Criatividade",
      "Relacionamentos",
      "Espiritualidade",
      "Liderança",
      "Propósito"
    ]
  },
  {
    id: "time",
    title: "Quanto tempo você consegue dedicar por dia?",
    type: "single",
    options: ["10 minutos", "20 minutos", "30 minutos", "1 hora", "2 horas ou mais"]
  },
  {
    id: "level",
    title: "Como você prefere aprender?",
    type: "single",
    options: [
      "Leitura e teoria",
      "Prática e exercícios",
      "Vídeos e exemplos",
      "Mistura de teoria e prática"
    ]
  },

  // ----- RELIGIÃO (condicional) -----
  {
    id: "religion",
    title: "Qual tradição ou caminho espiritual mais se aproxima de você?",
    type: "single",
    only: "Religião e espiritualidade",
    options: [
      "Catolicismo",
      "Protestantismo / Evangélico",
      "Ortodoxia",
      "Espiritualidade sem religião",
      "Judaísmo",
      "Islamismo",
      "Budismo",
      "Hinduísmo",
      "Outra",
      "Ainda não sei"
    ]
  },
  {
    id: "christian",
    title: "Dentro do cristianismo, o que mais interessa você?",
    type: "multi",
    only: ["Protestantismo / Evangélico", "Catolicismo", "Ortodoxia"],
    options: [
      "Bíblia",
      "Teologia",
      "Oração",
      "História do cristianismo",
      "Vida de Jesus",
      "Discipulado",
      "Família",
      "Evangelismo",
      "Apologética",
      "Profecia"
    ]
  },

  // ----- MÚSICA (condicional) -----
  {
    id: "music",
    title: "Qual é sua relação com a música?",
    type: "multi",
    only: "Música",
    options: [
      "Gosto de ouvir",
      "Quero cantar",
      "Toco instrumento",
      "Quero aprender instrumento",
      "Teoria musical",
      "Composição",
      "Produção musical",
      "História da música"
    ]
  },
  {
    id: "genres",
    title: "Quais estilos musicais mais interessam você?",
    type: "multi",
    only: "Música",
    options: [
      "Gospel",
      "Rock",
      "Pop",
      "MPB",
      "Sertanejo",
      "Rap / Hip-Hop",
      "Jazz",
      "Blues",
      "Música clássica",
      "Eletrônica",
      "Música regional"
    ]
  },

  // ----- POLÍTICA (condicional) -----
  {
    id: "politics",
    title: "Qual é seu principal interesse em política?",
    type: "multi",
    only: "Política e sociedade",
    options: [
      "Entender o Estado",
      "Economia",
      "Eleições",
      "Políticas públicas",
      "Direito e instituições",
      "Notícias e análise",
      "Participação política",
      "Ideologias",
      "Política internacional",
      "Geopolítica"
    ]
  },
  {
    id: "political_themes",
    title: "Quais temas políticos mais despertam seu interesse?",
    type: "multi",
    only: "Política e sociedade",
    options: [
      "Economia",
      "Impostos",
      "Segurança pública",
      "Educação",
      "Saúde pública",
      "Liberdade individual",
      "Direitos civis",
      "Família",
      "Meio ambiente",
      "Trabalho",
      "Tecnologia",
      "Democracia",
      "Constituição",
      "Relações internacionais"
    ]
  },
  {
    id: "perspectives",
    title: "Como você quer estudar política?",
    type: "single",
    only: "Política e sociedade",
    options: [
      "Uma perspectiva específica",
      "Diferentes perspectivas",
      "Comparar posições opostas",
      "Ainda não sei"
    ]
  },

  // ----- TECNOLOGIA (condicional) -----
  {
    id: "tech",
    title: "Qual área da tecnologia mais chama sua atenção?",
    type: "multi",
    only: "Tecnologia",
    options: [
      "Programação",
      "Inteligência Artificial",
      "Hardware",
      "Robótica",
      "Segurança",
      "Games",
      "Automação",
      "Tecnologia para negócios"
    ]
  },
  {
    id: "ai",
    title: "O que você gostaria de fazer com tecnologia/IA?",
    type: "multi",
    only: "Tecnologia",
    options: [
      "Criar sistemas",
      "Automatizar meu trabalho",
      "Criar conteúdo",
      "Criar negócios",
      "Aprender como funciona",
      "Programar IA",
      "Ainda não sei"
    ]
  },
  {
    id: "techlevel",
    title: "Qual seu nível atual em tecnologia?",
    type: "single",
    only: "Tecnologia",
    options: [
      "Nunca estudei",
      "Tenho noções",
      "Iniciante",
      "Intermediário",
      "Avançado"
    ]
  }
];
