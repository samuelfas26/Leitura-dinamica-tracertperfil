/* =====================================================
   TRILHA — Template de prompt para geração com IA
   (uso futuro quando conectar a um LLM)
   ===================================================== */

/**
 * Gera o prompt estruturado a partir do perfil do usuário.
 * Este texto pode ser enviado a um modelo de linguagem
 * para refinar a trilha ou gerar justificativas extras.
 */
function buildAIPrompt(profile, books) {
  const areas = profile.areas.join(", ") || "não especificado";
  const goals = profile.goals.join(", ") || "desenvolvimento geral";
  const tech = profile.techAreas.length
    ? `Subáreas de tecnologia: ${profile.techAreas.join(", ")}. Nível: ${profile.techLevel || "não informado"}.`
    : "";
  const religion = profile.religion
    ? `Tradição espiritual: ${profile.religion}. Focos: ${(profile.christianFocus || []).join(", ") || "geral"}.`
    : "";
  const politics = profile.perspectives
    ? `Perspectiva política desejada: ${profile.perspectives}. Temas: ${(profile.polThemes || []).join(", ")}.`
    : "";
  const music = profile.musicRel.length
    ? `Relação com música: ${profile.musicRel.join(", ")}. Gêneros: ${(profile.genres || []).join(", ")}.`
    : "";

  return `
Você é um orientador de desenvolvimento pessoal e intelectual.

PERFIL DO USUÁRIO:
- Nome de perfil: ${profile.name}
- Idade: ${profile.age}
- Áreas de interesse: ${areas}
- Objetivos principais: ${goals}
- Tempo disponível por dia: ${profile.time || "não informado"}
- Estilo de aprendizado: ${profile.style || "não informado"}
${tech}
${religion}
${politics}
${music}

SCORES DE DESENVOLVIMENTO:
${Object.entries(profile.scores).map(([k, v]) => `- ${k}: ${v}%`).join("\n")}

TRILHA JÁ SELECIONADA PELO ALGORITMO:
BOX 5 (Essencial):
${books.box5.map((b, i) => `${i + 1}. ${b.t} — ${b.a}`).join("\n")}

BOX 10 (Desenvolvimento):
${books.box10.map((b, i) => `${i + 1}. ${b.t} — ${b.a}`).join("\n")}

BOX 15 (Imersão):
${books.box15.map((b, i) => `${i + 1}. ${b.t} — ${b.a}`).join("\n")}

TAREFA:
1. Para cada livro da trilha, escreva uma justificativa personalizada de 1-2 frases explicando por que ele faz sentido para ESTE perfil específico.
2. Sugira uma ordem de leitura semanal realista considerando o tempo disponível.
3. Proponha 3 perguntas de reflexão para o usuário responder após cada bloco de 5 livros.
4. Monte um plano de rotina diária simples (leitura + reflexão + aplicação prática).

Responda em português do Brasil, de forma clara, motivadora e sem tom clínico.
`.trim();
}

// Exemplo de uso futuro:
// const prompt = buildAIPrompt(profile, { box5, box10, box15 });
// enviar para API do LLM
