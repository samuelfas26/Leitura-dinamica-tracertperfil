/* =====================================================
   TRILHA — Banco de livros com metadados
   para algoritmo de ponderação

   Campos:
   - t: título
   - a: autor
   - why: justificativa curta
   - cat: categoria principal
   - sub: subgênero
   - level: 1=iniciante, 2=intermediário, 3=avançado
   - stage: fundamento | mentalidade | conhecimento | pratica | aprofundamento
   - tags: array de tags para matching fino
   - baseScore: peso base (qualidade/relevância geral 0-100)
   ===================================================== */

const RAW_BOOKS = [
  // ========== CORE / HÁBITOS ==========
  {t:"Hábitos Atômicos", a:"James Clear", why:"Sistema prático de construção de hábitos.", cat:"core", sub:"habitos", level:1, stage:"fundamento", tags:["disciplina","habitos","produtividade","iniciantes"], baseScore:95},
  {t:"O Poder do Hábito", a:"Charles Duhigg", why:"Mecânica científica dos hábitos.", cat:"core", sub:"habitos", level:1, stage:"conhecimento", tags:["habitos","ciencia","comportamento"], baseScore:88},
  {t:"Mindset", a:"Carol S. Dweck", why:"Mentalidade de crescimento vs fixa.", cat:"core", sub:"mentalidade", level:1, stage:"mentalidade", tags:["mentalidade","aprendizado","crescimento"], baseScore:92},
  {t:"Essencialismo", a:"Greg McKeown", why:"Foco no que realmente importa.", cat:"core", sub:"foco", level:1, stage:"mentalidade", tags:["foco","prioridade","produtividade"], baseScore:90},
  {t:"Deep Work", a:"Cal Newport", why:"Trabalho profundo e foco intenso.", cat:"core", sub:"produtividade", level:2, stage:"pratica", tags:["foco","produtividade","carreira"], baseScore:91},
  {t:"Rápido e Devagar", a:"Daniel Kahneman", why:"Como a mente toma decisões e comete vieses.", cat:"core", sub:"pensamento", level:2, stage:"conhecimento", tags:["vieses","decisao","psicologia"], baseScore:94},
  {t:"Os 7 Hábitos das Pessoas Altamente Eficazes", a:"Stephen Covey", why:"Princípios atemporais de efetividade.", cat:"core", sub:"efetividade", level:1, stage:"mentalidade", tags:["lideranca","habitos","principios"], baseScore:89},
  {t:"Grit", a:"Angela Duckworth", why:"Paixão e perseverança de longo prazo.", cat:"core", sub:"mentalidade", level:2, stage:"mentalidade", tags:["perseveranca","disciplina","proposito"], baseScore:86},
  {t:"Flow", a:"Mihaly Csikszentmihalyi", why:"Estado de fluxo e engajamento profundo.", cat:"core", sub:"performance", level:2, stage:"aprofundamento", tags:["performance","criatividade","engajamento"], baseScore:87},
  {t:"Antifrágil", a:"Nassim Nicholas Taleb", why:"Como se beneficiar da desordem e incerteza.", cat:"core", sub:"pensamento", level:3, stage:"aprofundamento", tags:["resiliencia","incerteza","filosofia"], baseScore:85},
  {t:"A Coragem de Ser Imperfeito", a:"Brené Brown", why:"Vulnerabilidade e autenticidade.", cat:"core", sub:"mentalidade", level:1, stage:"mentalidade", tags:["vulnerabilidade","autenticidade","relacionamentos"], baseScore:88},
  {t:"Como Fazer Amigos e Influenciar Pessoas", a:"Dale Carnegie", why:"Relacionamentos e influência.", cat:"core", sub:"relacionamentos", level:1, stage:"pratica", tags:["comunicacao","relacionamentos","influencia"], baseScore:87},

  // ========== TECNOLOGIA - PROGRAMAÇÃO ==========
  {t:"Entendendo Algoritmos", a:"Aditya Y. Bhargava", why:"Base visual e acessível de algoritmos.", cat:"tecnologia", sub:"programacao", level:1, stage:"fundamento", tags:["algoritmos","iniciantes","programacao"], baseScore:93},
  {t:"Código Limpo", a:"Robert C. Martin", why:"Práticas essenciais de qualidade de código.", cat:"tecnologia", sub:"programacao", level:2, stage:"conhecimento", tags:["codigo","qualidade","engenharia"], baseScore:94},
  {t:"O Programador Pragmático", a:"Andrew Hunt & David Thomas", why:"Princípios atemporais de carreira e prática.", cat:"tecnologia", sub:"programacao", level:2, stage:"mentalidade", tags:["carreira","pratica","engenharia"], baseScore:95},
  {t:"Arquitetura Limpa", a:"Robert C. Martin", why:"Fundamentos de arquitetura de software.", cat:"tecnologia", sub:"programacao", level:3, stage:"aprofundamento", tags:["arquitetura","design","engenharia"], baseScore:90},
  {t:"Padrões de Projeto", a:"Erich Gamma et al.", why:"Soluções clássicas de design de software.", cat:"tecnologia", sub:"programacao", level:3, stage:"conhecimento", tags:["design","padroes","arquitetura"], baseScore:88},
  {t:"Refatoração", a:"Martin Fowler", why:"Como melhorar código existente com segurança.", cat:"tecnologia", sub:"programacao", level:2, stage:"pratica", tags:["refatoracao","qualidade","pratica"], baseScore:87},
  {t:"Designing Data-Intensive Applications", a:"Martin Kleppmann", why:"Sistemas de dados em escala.", cat:"tecnologia", sub:"programacao", level:3, stage:"aprofundamento", tags:["dados","escala","sistemas"], baseScore:92},
  {t:"Domain-Driven Design", a:"Eric Evans", why:"Modelagem de domínio avançada.", cat:"tecnologia", sub:"programacao", level:3, stage:"aprofundamento", tags:["ddd","modelagem","arquitetura"], baseScore:86},
  {t:"The Mythical Man-Month", a:"Frederick P. Brooks Jr.", why:"Lições clássicas de gestão de projetos de software.", cat:"tecnologia", sub:"programacao", level:2, stage:"mentalidade", tags:["gestao","projetos","engenharia"], baseScore:84},
  {t:"Soft Skills", a:"John Sonmez", why:"Carreira, produtividade e lado humano do dev.", cat:"tecnologia", sub:"programacao", level:1, stage:"mentalidade", tags:["carreira","soft skills","produtividade"], baseScore:83},

  // ========== TECNOLOGIA - IA ==========
  {t:"Inteligência Artificial: Uma Abordagem Moderna", a:"Stuart Russell & Peter Norvig", why:"Referência clássica e completa de IA.", cat:"tecnologia", sub:"ia", level:2, stage:"fundamento", tags:["ia","fundamentos","referencia"], baseScore:96},
  {t:"Vida 3.0", a:"Max Tegmark", why:"Impacto da IA na humanidade e no futuro.", cat:"tecnologia", sub:"ia", level:1, stage:"mentalidade", tags:["ia","futuro","sociedade","etica"], baseScore:91},
  {t:"Grokking Deep Learning", a:"Andrew W. Trask", why:"Deep Learning explicado de forma intuitiva.", cat:"tecnologia", sub:"ia", level:1, stage:"conhecimento", tags:["deep learning","iniciantes","pratica"], baseScore:89},
  {t:"Mãos à Obra: Aprendizado de Máquina", a:"Aurélien Géron", why:"Scikit-Learn, Keras e TensorFlow na prática.", cat:"tecnologia", sub:"ia", level:2, stage:"pratica", tags:["machine learning","pratica","python"], baseScore:94},
  {t:"Deep Learning", a:"Ian Goodfellow et al.", why:"Bíblia técnica do deep learning.", cat:"tecnologia", sub:"ia", level:3, stage:"aprofundamento", tags:["deep learning","avancado","teoria"], baseScore:93},
  {t:"Superinteligência", a:"Nick Bostrom", why:"Riscos e cenários de IA avançada.", cat:"tecnologia", sub:"ia", level:2, stage:"mentalidade", tags:["ia","etica","futuro","riscos"], baseScore:88},
  {t:"O Algoritmo Mestre", a:"Pedro Domingos", why:"Visão unificada dos paradigmas de ML.", cat:"tecnologia", sub:"ia", level:2, stage:"conhecimento", tags:["machine learning","paradigmas"], baseScore:87},
  {t:"Human Compatible", a:"Stuart Russell", why:"Como controlar sistemas de IA avançados.", cat:"tecnologia", sub:"ia", level:3, stage:"aprofundamento", tags:["ia","alinhamento","etica"], baseScore:86},
  {t:"The Alignment Problem", a:"Brian Christian", why:"Alinhamento de IA com valores humanos.", cat:"tecnologia", sub:"ia", level:2, stage:"conhecimento", tags:["ia","etica","alinhamento"], baseScore:85},

  // ========== TECNOLOGIA - NEGÓCIOS ==========
  {t:"The Lean Startup", a:"Eric Ries", why:"Validação rápida de ideias tecnológicas.", cat:"tecnologia", sub:"negocios_tech", level:1, stage:"fundamento", tags:["startup","validacao","negocios"], baseScore:93},
  {t:"Zero to One", a:"Peter Thiel", why:"Como criar valor único e inovação.", cat:"tecnologia", sub:"negocios_tech", level:1, stage:"mentalidade", tags:["inovacao","startup","estrategia"], baseScore:90},
  {t:"Hooked", a:"Nir Eyal", why:"Produtos digitais que formam hábitos.", cat:"tecnologia", sub:"negocios_tech", level:2, stage:"conhecimento", tags:["produto","habitos","ux"], baseScore:88},
  {t:"Inspired", a:"Marty Cagan", why:"Como criar produtos de tecnologia que os clientes amam.", cat:"tecnologia", sub:"negocios_tech", level:2, stage:"pratica", tags:["produto","gestao","tech"], baseScore:91},
  {t:"The Hard Thing About Hard Things", a:"Ben Horowitz", why:"Realidade da gestão em startups.", cat:"tecnologia", sub:"negocios_tech", level:2, stage:"mentalidade", tags:["gestao","startup","lideranca"], baseScore:87},
  {t:"Crossing the Chasm", a:"Geoffrey Moore", why:"Como levar tecnologia do early adopter ao mercado.", cat:"tecnologia", sub:"negocios_tech", level:2, stage:"conhecimento", tags:["mercado","startup","produto"], baseScore:84},

  // ========== RELIGIÃO - CATOLICISMO ==========
  {t:"Catecismo da Igreja Católica (Compêndio)", a:"Igreja Católica", why:"Síntese oficial da doutrina católica.", cat:"religiao", sub:"catolicismo", level:1, stage:"fundamento", tags:["doutrina","catolicismo","base"], baseScore:95},
  {t:"Imitação de Cristo", a:"Tomás de Kempis", why:"Clássico de espiritualidade prática.", cat:"religiao", sub:"catolicismo", level:1, stage:"mentalidade", tags:["espiritualidade","devocao","pratica"], baseScore:92},
  {t:"Introdução à Vida Devota", a:"São Francisco de Sales", why:"Caminho de santidade para leigos.", cat:"religiao", sub:"catolicismo", level:1, stage:"pratica", tags:["devocao","leigos","pratica"], baseScore:90},
  {t:"Confissões", a:"Santo Agostinho", why:"Obra-prima de conversão e interioridade.", cat:"religiao", sub:"catolicismo", level:2, stage:"conhecimento", tags:["agostinho","conversao","classico"], baseScore:94},
  {t:"Ortodoxia", a:"G.K. Chesterton", why:"Apologética brilhante e literária.", cat:"religiao", sub:"catolicismo", level:2, stage:"mentalidade", tags:["apologetica","chesterton"], baseScore:89},
  {t:"Castelo Interior", a:"Santa Teresa d'Ávila", why:"Espiritualidade mística.", cat:"religiao", sub:"catolicismo", level:3, stage:"aprofundamento", tags:["mistica","oracao","teresa"], baseScore:88},
  {t:"Teologia do Corpo", a:"João Paulo II", why:"Visão sobre pessoa, sexualidade e amor.", cat:"religiao", sub:"catolicismo", level:2, stage:"conhecimento", tags:["teologia","corpo","amor"], baseScore:87},
  {t:"A Cidade de Deus", a:"Santo Agostinho", why:"Teologia da história e da sociedade.", cat:"religiao", sub:"catolicismo", level:3, stage:"aprofundamento", tags:["agostinho","historia","teologia"], baseScore:86},
  {t:"O Banquete do Cordeiro", a:"Scott Hahn", why:"Liturgia e Eucaristia.", cat:"religiao", sub:"catolicismo", level:2, stage:"conhecimento", tags:["liturgia","eucaristia","hahn"], baseScore:85},

  // ========== RELIGIÃO - EVANGÉLICO ==========
  {t:"Cristianismo Puro e Simples", a:"C.S. Lewis", why:"Apologética clara e racional.", cat:"religiao", sub:"evangelico", level:1, stage:"fundamento", tags:["apologetica","lewis","base"], baseScore:96},
  {t:"Conhecendo a Deus", a:"J.I. Packer", why:"Teologia prática e profunda.", cat:"religiao", sub:"evangelico", level:1, stage:"conhecimento", tags:["teologia","deus","pratica"], baseScore:93},
  {t:"Em Busca de Deus", a:"A.W. Tozer", why:"Fome espiritual e conhecimento de Deus.", cat:"religiao", sub:"evangelico", level:1, stage:"mentalidade", tags:["espiritualidade","tozer"], baseScore:90},
  {t:"A Cruz de Cristo", a:"John Stott", why:"Centralidade da cruz.", cat:"religiao", sub:"evangelico", level:2, stage:"conhecimento", tags:["cruz","teologia","stott"], baseScore:91},
  {t:"Teologia Sistemática", a:"Wayne Grudem", why:"Visão panorâmica da doutrina protestante.", cat:"religiao", sub:"evangelico", level:2, stage:"fundamento", tags:["teologia","sistematica","doutrina"], baseScore:89},
  {t:"Discipulado", a:"Dietrich Bonhoeffer", why:"Custo e significado do seguimento.", cat:"religiao", sub:"evangelico", level:2, stage:"pratica", tags:["discipulado","bonhoeffer"], baseScore:92},
  {t:"Desejando a Deus", a:"John Piper", why:"Hedonismo cristão e alegria em Deus.", cat:"religiao", sub:"evangelico", level:2, stage:"mentalidade", tags:["piper","alegria","deus"], baseScore:88},
  {t:"Institutas da Religião Cristã", a:"João Calvino", why:"Obra fundamental da Reforma.", cat:"religiao", sub:"evangelico", level:3, stage:"aprofundamento", tags:["calvino","reforma","teologia"], baseScore:87},
  {t:"Santidade", a:"J.C. Ryle", why:"Vida santa e prática.", cat:"religiao", sub:"evangelico", level:2, stage:"pratica", tags:["santidade","etica","pratica"], baseScore:85},

  // ========== RELIGIÃO - ORTODOXIA ==========
  {t:"O Caminho do Peregrino", a:"Anônimo", why:"Oração do coração e vida espiritual.", cat:"religiao", sub:"ortodoxia", level:1, stage:"fundamento", tags:["oracao","espiritualidade","ortodoxia"], baseScore:91},
  {t:"A Escada Santa", a:"João Clímaco", why:"Clássico de ascética ortodoxa.", cat:"religiao", sub:"ortodoxia", level:2, stage:"pratica", tags:["ascese","ortodoxia","pratica"], baseScore:88},
  {t:"Teologia Mística da Igreja do Oriente", a:"Vladimir Lossky", why:"Fundamentos da teologia ortodoxa.", cat:"religiao", sub:"ortodoxia", level:3, stage:"aprofundamento", tags:["teologia","ortodoxia","mistica"], baseScore:86},
  {t:"A Igreja Ortodoxa", a:"Timothy Ware", why:"Introdução clara à ortodoxia.", cat:"religiao", sub:"ortodoxia", level:1, stage:"conhecimento", tags:["ortodoxia","introducao"], baseScore:87},

  // ========== RELIGIÃO - GERAL ==========
  {t:"O Homem em Busca de um Sentido", a:"Viktor Frankl", why:"Propósito, sofrimento e sentido.", cat:"religiao", sub:"geral", level:1, stage:"mentalidade", tags:["proposito","sentido","frankl","universal"], baseScore:95},
  {t:"As Variedades da Experiência Religiosa", a:"William James", why:"Estudo clássico da experiência espiritual.", cat:"religiao", sub:"geral", level:2, stage:"conhecimento", tags:["experiencia","religiao","psicologia"], baseScore:86},
  {t:"O Poder do Agora", a:"Eckhart Tolle", why:"Presença e consciência.", cat:"religiao", sub:"geral", level:1, stage:"pratica", tags:["presenca","consciencia","espiritualidade"], baseScore:84},

  // ========== POLÍTICA ==========
  {t:"A Política", a:"Aristóteles", why:"Fundamento clássico da ciência política.", cat:"politica", sub:"introducao", level:1, stage:"fundamento", tags:["classico","estado","politica"], baseScore:90},
  {t:"O Príncipe", a:"Nicolau Maquiavel", why:"Realismo político e poder.", cat:"politica", sub:"introducao", level:1, stage:"conhecimento", tags:["poder","realismo","maquiavel"], baseScore:91},
  {t:"Leviatã (seleções)", a:"Thomas Hobbes", why:"Origem do Estado e contrato social.", cat:"politica", sub:"introducao", level:2, stage:"fundamento", tags:["estado","contrato","hobbes"], baseScore:88},
  {t:"As Seis Lições", a:"Ludwig von Mises", why:"Introdução clara à economia e política.", cat:"politica", sub:"introducao", level:1, stage:"conhecimento", tags:["economia","liberais","mises"], baseScore:89},
  {t:"Por que as Nações Fracassam", a:"Acemoglu & Robinson", why:"Instituições e desenvolvimento.", cat:"politica", sub:"introducao", level:2, stage:"conhecimento", tags:["instituicoes","desenvolvimento","economia"], baseScore:93},
  {t:"Como as Democracias Morrem", a:"Levitsky & Ziblatt", why:"Riscos contemporâneos às democracias.", cat:"politica", sub:"introducao", level:2, stage:"pratica", tags:["democracia","atual","risco"], baseScore:90},
  {t:"O Caminho da Servidão", a:"Friedrich Hayek", why:"Crítica ao planejamento central.", cat:"politica", sub:"comparativo", level:2, stage:"conhecimento", tags:["liberalismo","hayek","economia"], baseScore:88},
  {t:"A Democracia na América", a:"Alexis de Tocqueville", why:"Análise clássica da democracia.", cat:"politica", sub:"comparativo", level:2, stage:"aprofundamento", tags:["democracia","tocqueville","sociedade"], baseScore:89},
  {t:"Justiça", a:"Michael Sandel", why:"Filosofia moral e política acessível.", cat:"politica", sub:"comparativo", level:1, stage:"mentalidade", tags:["justica","etica","filosofia"], baseScore:92},
  {t:"Uma Teoria da Justiça", a:"John Rawls", why:"Liberalismo igualitário.", cat:"politica", sub:"comparativo", level:3, stage:"aprofundamento", tags:["justica","rawls","liberalismo"], baseScore:87},
  {t:"O Manifesto Comunista", a:"Marx & Engels", why:"Documento fundador do socialismo moderno.", cat:"politica", sub:"comparativo", level:1, stage:"conhecimento", tags:["socialismo","marx","ideologia"], baseScore:85},
  {t:"Reflexões sobre a Revolução em França", a:"Edmund Burke", why:"Base do pensamento conservador.", cat:"politica", sub:"comparativo", level:2, stage:"conhecimento", tags:["conservadorismo","burke"], baseScore:86},
  {t:"A Riqueza das Nações (seleções)", a:"Adam Smith", why:"Fundamentos da economia política.", cat:"politica", sub:"introducao", level:2, stage:"conhecimento", tags:["economia","smith","classico"], baseScore:88},
  {t:"O Contrato Social", a:"Jean-Jacques Rousseau", why:"Soberania popular e vontade geral.", cat:"politica", sub:"comparativo", level:2, stage:"fundamento", tags:["contrato","rousseau","democracia"], baseScore:87},

  // ========== MÚSICA ==========
  {t:"Compêndio de Teoria Musical", a:"Bohumil Med", why:"Base sólida de teoria musical.", cat:"musica", sub:"teoria", level:1, stage:"fundamento", tags:["teoria","musica","base"], baseScore:92},
  {t:"This Is Your Brain on Music", a:"Daniel Levitin", why:"Como o cérebro processa música.", cat:"musica", sub:"apreciacao", level:1, stage:"mentalidade", tags:["neurociencia","musica","percepcao"], baseScore:90},
  {t:"A Arte de Ouvir Música", a:"Aaron Copland", why:"Apreciação e escuta ativa.", cat:"musica", sub:"apreciacao", level:1, stage:"pratica", tags:["apreciacao","escuta","musica"], baseScore:88},
  {t:"The Jazz Theory Book", a:"Mark Levine", why:"Harmonia e improvisação jazzística.", cat:"musica", sub:"teoria", level:3, stage:"aprofundamento", tags:["jazz","harmonia","improvisacao"], baseScore:89},
  {t:"Mixing Secrets for the Small Studio", a:"Mike Senior", why:"Mixagem prática para home studio.", cat:"musica", sub:"producao", level:2, stage:"pratica", tags:["producao","mixagem","audio"], baseScore:87},
  {t:"História da Música Ocidental", a:"Donald Jay Grout", why:"Panorama histórico completo.", cat:"musica", sub:"historia", level:2, stage:"conhecimento", tags:["historia","musica","ocidental"], baseScore:86},
  {t:"Making Music", a:"Dennis DeSantis", why:"Estratégias criativas para produção eletrônica.", cat:"musica", sub:"producao", level:2, stage:"pratica", tags:["producao","eletronica","criatividade"], baseScore:85},
  {t:"Harmonia e Improvisação", a:"Almir Chediak", why:"Aplicação prática de harmonia.", cat:"musica", sub:"teoria", level:2, stage:"pratica", tags:["harmonia","improvisacao","pratica"], baseScore:84},

  // ========== FILOSOFIA ==========
  {t:"Meditações", a:"Marco Aurélio", why:"Estoicismo prático e diário.", cat:"filosofia", sub:"estoicismo", level:1, stage:"fundamento", tags:["estoicismo","pratica","vida"], baseScore:94},
  {t:"Sobre a Brevidade da Vida", a:"Sêneca", why:"Uso do tempo e mortalidade.", cat:"filosofia", sub:"estoicismo", level:1, stage:"mentalidade", tags:["estoicismo","tempo","seneca"], baseScore:91},
  {t:"Enchiridion", a:"Epicteto", why:"Manual prático de conduta estoica.", cat:"filosofia", sub:"estoicismo", level:1, stage:"pratica", tags:["estoicismo","pratica","epicteto"], baseScore:93},
  {t:"O Obstáculo é o Caminho", a:"Ryan Holiday", why:"Aplicação moderna do estoicismo.", cat:"filosofia", sub:"estoicismo", level:1, stage:"pratica", tags:["estoicismo","moderno","resiliencia"], baseScore:88},
  {t:"Cartas de um Estoico", a:"Sêneca", why:"Cartas completas de orientação.", cat:"filosofia", sub:"estoicismo", level:2, stage:"conhecimento", tags:["estoicismo","seneca","cartas"], baseScore:90},
  {t:"A República", a:"Platão", why:"Justiça, alma e sociedade ideal.", cat:"filosofia", sub:"classica", level:2, stage:"aprofundamento", tags:["platao","justica","classico"], baseScore:92},
  {t:"Ética a Nicômaco", a:"Aristóteles", why:"Virtude e vida boa.", cat:"filosofia", sub:"classica", level:2, stage:"aprofundamento", tags:["aristoteles","etica","virtude"], baseScore:91},
  {t:"Assim Falou Zaratustra", a:"Friedrich Nietzsche", why:"Superação e criação de valores.", cat:"filosofia", sub:"moderna", level:3, stage:"aprofundamento", tags:["nietzsche","valores","existencia"], baseScore:86},

  // ========== FINANÇAS ==========
  {t:"A Psicologia do Dinheiro", a:"Morgan Housel", why:"Comportamento e decisões financeiras.", cat:"financas", sub:"pessoal", level:1, stage:"mentalidade", tags:["financas","comportamento","psicologia"], baseScore:95},
  {t:"O Homem Mais Rico da Babilônia", a:"George S. Clason", why:"Princípios atemporais de prosperidade.", cat:"financas", sub:"pessoal", level:1, stage:"fundamento", tags:["financas","principios","classico"], baseScore:90},
  {t:"Pai Rico, Pai Pobre", a:"Robert Kiyosaki", why:"Mentalidade de ativos vs passivos.", cat:"financas", sub:"pessoal", level:1, stage:"mentalidade", tags:["financas","ativos","mentalidade"], baseScore:86},
  {t:"O Investidor Inteligente", a:"Benjamin Graham", why:"Value investing clássico.", cat:"financas", sub:"investimentos", level:2, stage:"conhecimento", tags:["investimentos","value","graham"], baseScore:94},
  {t:"O Investidor de Bom Senso", a:"John C. Bogle", why:"Investimento em indexadores.", cat:"financas", sub:"investimentos", level:1, stage:"pratica", tags:["indexadores","bogle","simples"], baseScore:89},
  {t:"Os Segredos da Mente Milionária", a:"T. Harv Eker", why:"Crenças sobre dinheiro.", cat:"financas", sub:"pessoal", level:1, stage:"mentalidade", tags:["mentalidade","financas","crencas"], baseScore:82},

  // ========== NEGÓCIOS GERAL ==========
  {t:"Bom a Ótimo", a:"Jim Collins", why:"O que diferencia empresas excelentes.", cat:"negocios", sub:"gestao", level:2, stage:"conhecimento", tags:["gestao","empresas","lideranca"], baseScore:91},
  {t:"A Startup Enxuta", a:"Eric Ries", why:"Validação e aprendizado rápido.", cat:"negocios", sub:"startup", level:1, stage:"fundamento", tags:["startup","lean","validacao"], baseScore:92},
  {t:"Tração", a:"Gino Wickman", why:"Sistema prático de gestão.", cat:"negocios", sub:"gestao", level:2, stage:"pratica", tags:["gestao","sistema","execucao"], baseScore:85}
];
