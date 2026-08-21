# TRILHA — Plataforma de Desenvolvimento Pessoal

Sistema de diagnóstico adaptativo + árvore de descoberta + trilha de leitura personalizada (Box 5 / 10 / 15).

## Estrutura do projeto

```
trilha/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos
├── js/
│   ├── data/
│   │   ├── questions.js    # Perguntas + regras de ramificação
│   │   └── books.js        # Banco de livros com metadados
│   ├── algorithm.js        # Perfil + algoritmo de ponderação
│   └── app.js              # Interface e fluxo do questionário
└── README.md
```

## Como rodar

Basta abrir o `index.html` em qualquer navegador moderno (não precisa de servidor).

```bash
# ou com um servidor local simples
npx serve .
```

## Funcionalidades

### 1. Questionário adaptativo
- Perguntas mudam conforme as respostas anteriores
- Áreas condicionais: Tecnologia, Religião, Música, Política
- Sem campos de texto livre (cards, checkboxes e radios)

### 2. Perfil gerado
- Nome de perfil dinâmico (Explorador Tecnológico, Buscador Espiritual etc.)
- Scores em 8 dimensões
- Tags de interesses e objetivos

### 3. Algoritmo de ponderação
Cada livro recebe uma pontuação com base em:

| Fator                    | Efeito                          |
|--------------------------|---------------------------------|
| Categoria principal      | +45 pts                         |
| Subgênero                | +40 a +55 pts                   |
| Adequação de nível       | +20 / +5 / –25                  |
| Objetivos do usuário     | +8 a +18 pts                    |
| Estilo de aprendizado    | +5 a +12 pts                    |
| Tempo disponível         | penalidade para livros densos   |
| Qualidade base do livro  | baseScore (0–100)               |

### 4. Três boxes progressivos
- **Box 5 — Essencial**: fundamentos + mentalidade
- **Box 10 — Desenvolvimento**: + conhecimento + prática
- **Box 15 — Imersão**: + aprofundamento

A ordem respeita progressão pedagógica (não é só ranking de score).

## Banco de livros

Categorias cobertas:
- Core / Hábitos e mentalidade
- Tecnologia (Programação, IA, Negócios Tech)
- Religião (Catolicismo, Evangélico, Ortodoxia, Geral)
- Política (Introdução + Comparativo de ideologias)
- Música (Teoria, Produção, Apreciação)
- Filosofia (Estoicismo + clássicos)
- Finanças
- Negócios

Cada livro possui: título, autor, justificativa, categoria, subgênero, nível (1–3), stage pedagógico e tags.

## Próximos passos sugeridos

1. Conectar a um LLM para gerar justificativas ainda mais personalizadas
2. Adicionar plano de rotina (leitura + reflexão + prática)
3. Persistência (Firebase / Supabase) para salvar perfis e histórico
4. Expandir banco de livros e subgêneros (Budismo, Ciência, História etc.)
5. Sistema de login e acompanhamento de progresso de leitura

## Licença

Projeto de demonstração / protótipo.
