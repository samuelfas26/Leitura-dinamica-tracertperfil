/* =====================================================
   TRILHA — Algoritmo de ponderação e montagem das boxes
   ===================================================== */

/**
 * Constrói o perfil do usuário a partir das respostas.
 */
function buildProfile(answers) {
  const areas = answers.areas || [];
  const goals = answers.goal || [];
  const religion = answers.religion?.[0] || null;
  const techAreas = answers.tech || [];
  const techLevel = answers.techlevel?.[0] || null;
  const perspectives = answers.perspectives?.[0] || null;
  const time = answers.time?.[0] || null;
  const style = answers.level?.[0] || null;

  let userLevel = 1;
  if (techLevel === "Intermediário") userLevel = 2;
  if (techLevel === "Avançado") userLevel = 3;
  if (techLevel === "Nunca estudei" || techLevel === "Tenho noções") userLevel = 1;

  const scores = {
    intelectual: 40,
    profissional: 40,
    criatividade: 35,
    espiritualidade: 30,
    relacionamentos: 35,
    disciplina: 40,
    politica: 25,
    musica: 25
  };

  if (areas.some(x => ["Tecnologia", "Ciência", "Filosofia", "Educação e conhecimento"].includes(x))) {
    scores.intelectual += 30;
  }
  if (areas.some(x => ["Carreira e profissão", "Negócios e empreendedorismo", "Finanças"].includes(x))) {
    scores.profissional += 30;
  }
  if (areas.some(x => ["Música", "Artes e cultura", "Cinema e entretenimento"].includes(x)) || goals.includes("Criatividade")) {
    scores.criatividade += 35;
  }
  if (areas.includes("Religião e espiritualidade") || goals.includes("Espiritualidade") || goals.includes("Propósito")) {
    scores.espiritualidade += 40;
  }
  if (areas.includes("Relacionamentos e família") || goals.includes("Relacionamentos")) {
    scores.relacionamentos += 35;
  }
  if (goals.includes("Disciplina")) scores.disciplina += 25;
  if (areas.includes("Política e sociedade") || areas.includes("História e geopolítica")) {
    scores.politica += 40;
  }
  if (areas.includes("Música")) scores.musica += 40;

  Object.keys(scores).forEach(k => {
    scores[k] = Math.min(95, scores[k]);
  });

  let name = "Explorador";
  if (areas.includes("Tecnologia") && techAreas.includes("Inteligência Artificial")) name = "Explorador Tecnológico";
  else if (areas.includes("Tecnologia")) name = "Construtor Digital";
  else if (areas.includes("Música")) name = "Criativo Musical";
  else if (areas.includes("Política e sociedade")) name = "Cidadão Analítico";
  else if (areas.includes("Religião e espiritualidade")) name = "Buscador Espiritual";
  else if (areas.includes("Negócios e empreendedorismo")) name = "Empreendedor em Construção";
  else if (areas.includes("Filosofia")) name = "Pensador";
  else if (goals.includes("Disciplina")) name = "Construtor de Hábitos";

  return {
    name,
    age: answers.age?.[0] || "Não informado",
    areas,
    goals,
    time,
    style,
    religion,
    techAreas,
    techLevel,
    userLevel,
    perspectives,
    musicRel: answers.music || [],
    genres: answers.genres || [],
    polThemes: answers.political_themes || [],
    polInterest: answers.politics || [],
    christianFocus: answers.christian || [],
    scores
  };
}

/**
 * Calcula o score de um livro para um perfil.
 * Retorna número (maior = mais relevante).
 */
function scoreBook(book, profile) {
  let score = book.baseScore;

  const areaMap = {
    "Tecnologia": "tecnologia",
    "Religião e espiritualidade": "religiao",
    "Política e sociedade": "politica",
    "Música": "musica",
    "Filosofia": "filosofia",
    "Finanças": "financas",
    "Negócios e empreendedorismo": "negocios",
    "Desenvolvimento pessoal": "core",
    "Carreira e profissão": "core"
  };

  let categoryMatch = false;

  profile.areas.forEach(area => {
    const mapped = areaMap[area];
    if (mapped && book.cat === mapped) {
      score += 45;
      categoryMatch = true;
    }
    if (
      book.cat === "core" &&
      (profile.goals.includes("Disciplina") ||
        profile.goals.includes("Propósito") ||
        profile.areas.includes("Desenvolvimento pessoal"))
    ) {
      score += 25;
      categoryMatch = true;
    }
  });

  if (!categoryMatch && book.cat !== "core") {
    score -= 40;
  }

  // Subgênero
  if (book.cat === "tecnologia") {
    if (book.sub === "ia" && profile.techAreas.includes("Inteligência Artificial")) score += 50;
    if (
      book.sub === "programacao" &&
      (profile.techAreas.includes("Programação") ||
        profile.techAreas.includes("Games") ||
        profile.techAreas.includes("Automação"))
    ) {
      score += 45;
    }
    if (
      book.sub === "negocios_tech" &&
      (profile.techAreas.includes("Tecnologia para negócios") ||
        profile.areas.includes("Negócios e empreendedorismo"))
    ) {
      score += 40;
    }
  }

  if (book.cat === "religiao") {
    if (book.sub === "catolicismo" && profile.religion === "Catolicismo") score += 55;
    if (book.sub === "evangelico" && profile.religion === "Protestantismo / Evangélico") score += 55;
    if (book.sub === "ortodoxia" && profile.religion === "Ortodoxia") score += 55;
    if (
      book.sub === "geral" &&
      (!profile.religion ||
        profile.religion === "Espiritualidade sem religião" ||
        profile.religion === "Ainda não sei")
    ) {
      score += 30;
    }

    if (profile.christianFocus.length && (book.sub === "catolicismo" || book.sub === "evangelico")) {
      if (profile.christianFocus.includes("Teologia") && book.tags.includes("teologia")) score += 15;
      if (profile.christianFocus.includes("Apologética") && book.tags.includes("apologetica")) score += 15;
      if (profile.christianFocus.includes("Discipulado") && book.tags.includes("discipulado")) score += 15;
      if (profile.christianFocus.includes("Oração") && book.tags.includes("oracao")) score += 12;
    }
  }

  if (book.cat === "politica") {
    if (
      book.sub === "comparativo" &&
      (profile.perspectives === "Diferentes perspectivas" ||
        profile.perspectives === "Comparar posições opostas")
    ) {
      score += 45;
    }
    if (
      book.sub === "introducao" &&
      (profile.perspectives === "Uma perspectiva específica" ||
        profile.perspectives === "Ainda não sei" ||
        !profile.perspectives)
    ) {
      score += 30;
    }
    if (profile.polThemes.includes("Economia") && book.tags.includes("economia")) score += 18;
    if (profile.polThemes.includes("Democracia") && book.tags.includes("democracia")) score += 15;
    if (profile.polInterest.includes("Ideologias") && book.tags.includes("ideologia")) score += 12;
  }

  if (book.cat === "musica") {
    if (
      book.sub === "producao" &&
      profile.musicRel.some(r => r.includes("Produção") || r.includes("Composição"))
    ) {
      score += 40;
    }
    if (
      book.sub === "teoria" &&
      profile.musicRel.some(r => r.includes("Teoria") || r.includes("instrumento"))
    ) {
      score += 35;
    }
    if (book.sub === "apreciacao" && profile.musicRel.includes("Gosto de ouvir")) score += 30;
    if (profile.genres.includes("Jazz") && book.tags.includes("jazz")) score += 20;
    if (profile.genres.includes("Eletrônica") && book.tags.includes("eletronica")) score += 18;
  }

  // Nível
  const levelDiff = Math.abs(book.level - profile.userLevel);
  if (levelDiff === 0) score += 20;
  else if (levelDiff === 1) score += 5;
  else score -= 25;

  if (profile.userLevel === 1 && book.cat === "tecnologia" && book.level === 1) score += 15;

  // Objetivos
  profile.goals.forEach(g => {
    if (g === "Disciplina" && book.tags.some(t => ["disciplina", "habitos", "produtividade"].includes(t))) score += 12;
    if (g === "Carreira" && book.tags.some(t => ["carreira", "engenharia", "lideranca", "produto"].includes(t))) score += 12;
    if (g === "Criatividade" && book.tags.some(t => ["criatividade", "musica", "arte"].includes(t))) score += 12;
    if (g === "Espiritualidade" && book.cat === "religiao") score += 15;
    if (g === "Propósito" && book.tags.some(t => ["proposito", "sentido", "frankl"].includes(t))) score += 14;
    if (g === "Finanças" && book.cat === "financas") score += 18;
    if (g === "Conhecimento" && book.stage === "conhecimento") score += 8;
  });

  // Estilo
  if (profile.style === "Prática e exercícios" && book.stage === "pratica") score += 12;
  if (profile.style === "Leitura e teoria" && (book.stage === "conhecimento" || book.stage === "fundamento")) score += 10;
  if (profile.style === "Mistura de teoria e prática") score += 5;

  // Tempo
  if (profile.time === "10 minutos" || profile.time === "20 minutos") {
    if (book.level === 3) score -= 15;
    if (book.tags.includes("referencia") || book.tags.includes("avancado")) score -= 10;
  }

  return Math.round(score);
}

/**
 * Monta Box 5, 10 e 15 com progressão pedagógica + score.
 */
function buildBooks(profile) {
  const scored = RAW_BOOKS.map(book => ({
    ...book,
    score: scoreBook(book, profile)
  }));

  const candidates = scored
    .filter(b => b.score >= 50)
    .sort((a, b) => b.score - a.score);

  const used = new Set();

  function pick(n, preferredStages = null, preferredLevels = null) {
    const result = [];
    for (const book of candidates) {
      if (result.length >= n) break;
      if (used.has(book.t)) continue;
      if (preferredStages && !preferredStages.includes(book.stage)) continue;
      if (preferredLevels && !preferredLevels.includes(book.level)) continue;
      used.add(book.t);
      result.push(book);
    }
    if (result.length < n) {
      for (const book of candidates) {
        if (result.length >= n) break;
        if (used.has(book.t)) continue;
        used.add(book.t);
        result.push(book);
      }
    }
    return result;
  }

  const box5 = [
    ...pick(2, ["fundamento"], [1, 2]),
    ...pick(1, ["mentalidade"], [1, 2]),
    ...pick(1, ["conhecimento", "pratica"], [1, 2]),
    ...pick(1)
  ].slice(0, 5);

  const box10 = [
    ...box5,
    ...pick(2, ["conhecimento"], [1, 2, 3]),
    ...pick(2, ["pratica", "mentalidade"], [1, 2, 3]),
    ...pick(1)
  ].slice(0, 10);

  const box15 = [
    ...box10,
    ...pick(3, ["aprofundamento", "conhecimento"], [2, 3]),
    ...pick(2)
  ].slice(0, 15);

  return {
    box5,
    box10,
    box15,
    topCandidates: candidates.slice(0, 10)
  };
}
