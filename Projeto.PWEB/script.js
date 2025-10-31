// === Banco de questões ===
const questoes = [
    { pergunta: "Qual é o principal fator de risco para o câncer de pulmão?", opcoes: ["Tabagismo", "Sedentarismo", "Estresse", "Obesidade"], correta: "Tabagismo" },
    { pergunta: "O câncer de pulmão afeta apenas fumantes?", opcoes: ["Sim", "Não"], correta: "Não" },
    { pergunta: "Qual exame é mais indicado para detectar precocemente o câncer de pulmão?", opcoes: ["Raio-X", "Tomografia de baixa dose", "Ultrassonografia", "Endoscopia"], correta: "Tomografia de baixa dose" },
    { pergunta: "Tosse persistente pode ser um sintoma de câncer de pulmão?", opcoes: ["Sim", "Não"], correta: "Sim" },
    { pergunta: "A exposição à fumaça passiva do cigarro aumenta o risco de câncer de pulmão?", opcoes: ["Sim", "Não"], correta: "Sim" },
    { pergunta: "Qual destes sintomas é comum no câncer de pulmão?", opcoes: ["Dor no peito", "Coceira na pele", "Visão turva", "Dor de ouvido"], correta: "Dor no peito" },
    { pergunta: "Parar de fumar reduz o risco de câncer de pulmão ao longo do tempo?", opcoes: ["Sim", "Não"], correta: "Sim" },
    { pergunta: "O câncer de pulmão é mais comum em homens ou mulheres?", opcoes: ["Homens", "Mulheres", "Igual nos dois"], correta: "Homens" },
    { pergunta: "A poluição do ar pode contribuir para o câncer de pulmão?", opcoes: ["Sim", "Não"], correta: "Sim" },
    { pergunta: "O diagnóstico precoce aumenta as chances de cura?", opcoes: ["Sim", "Não"], correta: "Sim" },
  ];
  
  // === Seletores ===
  const inicioDiv = document.getElementById("inicio");
  const quizDiv = document.getElementById("quiz");
  const resultadoDiv = document.getElementById("resultado");
  const rankingDiv = document.getElementById("ranking");
  const btnIniciar = document.getElementById("btnIniciar");
  const btnProxima = document.getElementById("btnProxima");
  const btnRanking = document.getElementById("btnRanking");
  const btnVoltar = document.getElementById("btnVoltar");
  const nomeUsuarioInput = document.getElementById("nomeUsuario");
  const perguntaEl = document.getElementById("pergunta");
  const opcoesDiv = document.getElementById("opcoes");
  const textoResultado = document.getElementById("textoResultado");
  const listaRanking = document.getElementById("listaRanking");
  
  let nomeUsuario = "";
  let indiceAtual = 0;
  let pontuacao = 0;
  let perguntasSorteadas = [];
  
  // === Iniciar quiz ===
  btnIniciar.addEventListener("click", () => {
    nomeUsuario = nomeUsuarioInput.value.trim();
    if (nomeUsuario === "") {
      alert("Por favor, digite seu nome!");
      return;
    }
    iniciarQuiz();
  });
  
  function iniciarQuiz() {
    inicioDiv.classList.add("hidden");
    quizDiv.classList.remove("hidden");
    indiceAtual = 0;
    pontuacao = 0;
  
    // Sorteia 10 questões
    perguntasSorteadas = questoes.sort(() => 0.5 - Math.random()).slice(0, 10);
    mostrarPergunta();
  }
  
  // === Mostrar pergunta ===
  function mostrarPergunta() {
    btnProxima.classList.add("hidden");
    const atual = perguntasSorteadas[indiceAtual];
    perguntaEl.textContent = `${indiceAtual + 1}. ${atual.pergunta}`;
    opcoesDiv.innerHTML = "";
  
    atual.opcoes.forEach(opcao => {
      const btn = document.createElement("button");
      btn.textContent = opcao;
      btn.addEventListener("click", () => verificarResposta(btn, atual.correta));
      opcoesDiv.appendChild(btn);
    });
  }
  
  // === Verificar resposta ===
  function verificarResposta(botao, respostaCorreta) {
    const botoes = opcoesDiv.querySelectorAll("button");
    botoes.forEach(b => b.disabled = true);
  
    if (botao.textContent === respostaCorreta) {
      botao.style.backgroundColor = "#66bb6a"; // verde
      pontuacao++;
    } else {
      botao.style.backgroundColor = "#ef5350"; // vermelho
    }
  
    btnProxima.classList.remove("hidden");
  }
  
  // === Próxima pergunta ===
  btnProxima.addEventListener("click", () => {
    indiceAtual++;
    if (indiceAtual < perguntasSorteadas.length) {
      mostrarPergunta();
    } else {
      mostrarResultado();
    }
  });
  
  // === Mostrar resultado ===
  function mostrarResultado() {
    quizDiv.classList.add("hidden");
    resultadoDiv.classList.remove("hidden");
  
    textoResultado.textContent = `${nomeUsuario}, você acertou ${pontuacao} de ${perguntasSorteadas.length} perguntas!`;
  
    salvarNoRanking(nomeUsuario, pontuacao);
  }
  
  // === Salvar no ranking ===
  function salvarNoRanking(nome, pontos) {
    const ranking = JSON.parse(localStorage.getItem("ranking")) || [];
    ranking.push({ nome, pontos });
    ranking.sort((a, b) => b.pontos - a.pontos);
    localStorage.setItem("ranking", JSON.stringify(ranking.slice(0, 10))); // salva top 10
  }
  
  // === Mostrar ranking ===
  btnRanking.addEventListener("click", () => {
    resultadoDiv.classList.add("hidden");
    rankingDiv.classList.remove("hidden");
  
    const ranking = JSON.parse(localStorage.getItem("ranking")) || [];
    listaRanking.innerHTML = ranking.length === 0
      ? "<li>Nenhum jogador ainda.</li>"
      : ranking.map((r, i) => `<li>${i + 1}. ${r.nome} — ${r.pontos} pontos</li>`).join("");
  });
  
  // === Voltar ao início ===
  btnVoltar.addEventListener("click", () => {
    rankingDiv.classList.add("hidden");
    inicioDiv.classList.remove("hidden");
  });
  