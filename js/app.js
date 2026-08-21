/* =====================================================
   TRILHA — Lógica da interface e fluxo do questionário
   ===================================================== */

const state = {
  answers: {},
  step: 0
};

function selected(id) {
  return state.answers[id] || [];
}

function relevant(q) {
  if (!q.only) return true;
  const areas = selected("areas");
  if (typeof q.only === "string") return areas.includes(q.only);
  // only como array → verifica se alguma resposta de religion está no array
  return q.only.some(x => selected("religion").includes(x));
}

function currentList() {
  return QUESTIONS.filter(relevant);
}

function save() {
  const list = currentList();
  const q = list[state.step];
  if (!q) return;
  const selector = `[name="${q.id}${q.type === "multi" ? "[]" : ""}"]:checked`;
  state.answers[q.id] = [...document.querySelectorAll(selector)].map(x => x.value);
}

function next() {
  save();
  const list = currentList();
  if (state.step < list.length - 1) {
    state.step++;
    render();
  } else {
    result();
  }
}

function back() {
  if (state.step > 0) {
    state.step--;
    render();
  }
}

function render() {
  const list = currentList();
  const q = list[state.step];

  if (!q) {
    result();
    return;
  }

  document.getElementById("counter").textContent = `Pergunta ${state.step + 1} de ${list.length}`;
  document.getElementById("bar").style.width =
    (state.step / Math.max(1, list.length - 1)) * 100 + "%";

  let html = `
    <h2>${q.title}</h2>
    <div class="sub">${q.sub || "Selecione a opção que mais combina com você."}</div>
    <div class="options">
  `;

  q.options.forEach((o, i) => {
    const checked = selected(q.id).includes(o) ? "checked" : "";
    const name = q.type === "multi" ? q.id + "[]" : q.id;
    const type = q.type === "multi" ? "checkbox" : "radio";
    html += `
      <div class="option">
        <input ${checked} type="${type}" id="${q.id}${i}" name="${name}" value="${o}">
        <label for="${q.id}${i}">${o}</label>
      </div>
    `;
  });

  html += `
    </div>
    <div class="actions">
      <button class="btn secondary" onclick="back()">← Voltar</button>
      <button class="btn primary" onclick="next()">Continuar →</button>
    </div>
    <div class="mini">Suas respostas alimentam um algoritmo de ponderação que monta sua trilha.</div>
  `;

  document.getElementById("screen").innerHTML = html;
}

function result() {
  document.getElementById("bar").style.width = "100%";
  document.getElementById("counter").textContent = "Seu mapa";

  const profile = buildProfile(state.answers);
  const { box5, box10, box15 } = buildBooks(profile);

  const labels = {
    intelectual: "Intelectual",
    profissional: "Profissional",
    criatividade: "Criatividade",
    espiritualidade: "Espiritualidade",
    relacionamentos: "Relacionamentos",
    disciplina: "Disciplina",
    politica: "Política",
    musica: "Música"
  };

  const scoreHtml = Object.entries(profile.scores)
    .map(([k, v]) => `
      <div class="stat">
        <small>${labels[k] || k}</small>
        <strong>${v}%</strong>
      </div>
    `)
    .join("");

  function renderBox(title, tag, list, desc) {
    return `
      <div class="box">
        <div class="box-header">
          <div>
            <h3>${title}</h3>
            <div class="sub" style="margin:4px 0 0;font-size:13px">${desc}</div>
          </div>
          <div class="box-tag">${tag}</div>
        </div>
        ${list
          .map(
            (b, i) => `
          <div class="book">
            <div class="num">${i + 1}</div>
            <div>
              <b>${b.t}</b>
              <span>${b.a} — ${b.why}</span>
              <div class="score">Score: ${b.score} · Nível ${b.level} · ${b.stage}</div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  const tags = [
    ...profile.areas.slice(0, 4),
    ...profile.goals.slice(0, 3),
    profile.techLevel ? `Nível tech: ${profile.techLevel}` : null,
    profile.perspectives ? `Política: ${profile.perspectives}` : null,
    profile.religion || null
  ].filter(Boolean);

  document.getElementById("screen").innerHTML = `
    <h1>Seu mapa de desenvolvimento</h1>
    <div class="sub">Trilha gerada por algoritmo de ponderação com base no seu perfil.</div>

    <div class="profile-box">
      <h2 style="margin:0 0 6px;font-size:22px">${profile.name}</h2>
      <div class="sub" style="margin-bottom:10px">
        Idade: ${profile.age} · Tempo: ${profile.time || "—"} · Estilo: ${profile.style || "—"}
      </div>
      <div class="tags">
        ${tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
    </div>

    <div class="result-grid">${scoreHtml}</div>

    <div class="algo-info">
      <strong>Como o algoritmo funciona:</strong><br>
      Cada livro recebe uma pontuação considerando: (1) match de área e subgênero,
      (2) adequação ao seu nível, (3) alinhamento com objetivos, (4) estilo de aprendizado,
      (5) tempo disponível e (6) qualidade base do livro. As boxes respeitam progressão
      pedagógica (fundamento → mentalidade → conhecimento → prática → aprofundamento).
    </div>

    ${renderBox(
      "BOX 5 — Essencial",
      "Comece aqui",
      box5,
      "Os 5 livros de maior relevância e adequação para iniciar com base sólida."
    )}
    ${renderBox(
      "BOX 10 — Desenvolvimento",
      "Sequência completa",
      box10,
      "10 livros em progressão: fundamentos → mentalidade → conhecimento → prática."
    )}
    ${renderBox(
      "BOX 15 — Imersão",
      "Aprofundamento",
      box15,
      "15 livros incluindo aprofundamento e obras mais densas."
    )}

    <div class="actions">
      <button class="btn secondary" onclick="location.reload()">↻ Refazer questionário</button>
      <button class="btn primary" onclick="alert('Próximo passo: conectar a um LLM para justificativas ainda mais personalizadas e plano de rotina.')">
        Evoluir com IA →
      </button>
    </div>
    <div class="mini">Protótipo com algoritmo de ponderação completo. Scores visíveis para transparência.</div>
  `;
}

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  render();
});
