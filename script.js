// Banco de dados de perguntas do Quiz
const perguntasQuiz = [
    {
        pergunta: "Qual dessas práticas ajuda a proteger o solo e a manter a produtividade no campo?",
        alternativas: [
            "Uso contínuo do mesmo cultivo ano após ano.",
            "Rotação de culturas e plantio direto.",
            "Queimada controlada antes de todo plantio.",
            "Desmatamento das margens dos rios."
        ],
        correta: 1 // Índice da alternativa correta
    },
    {
        pergunta: "Como a tecnologia (AgroTech) contribui diretamente para a sustentabilidade?",
        alternativas: [
            "Aumentando o desperdício de água.",
            "Substituindo completamente o trabalho humano por máquinas poluentes.",
            "Usando drones e sensores para aplicar insumos apenas onde é necessário.",
            "Forçando o uso de mais defensivos químicos."
        ],
        correta: 2
    },
    {
        pergunta: "O que significa o conceito de 'Equilíbrio entre Produção e Meio Ambiente'?",
        alternativas: [
            "Parar de produzir alimentos para salvar as florestas.",
            "Produzir o máximo possível sem se preocupar com o amanhã.",
            "Suprir as necessidades de alimentos atuais sem comprometer os recursos das futuras gerações.",
            "Priorizar apenas o lucro econômico imediato."
        ],
        correta: 2
    }
];

let perguntaAtualIdx = 0;

// Elementos do DOM
const perguntaElemento = document.getElementById('pergunta');
const alternativasContainer = document.getElementById('alternativas');
const btnProximo = document.getElementById('btn-proximo');
const resultadoElemento = document.getElementById('resultado');

function carregarPergunta() {
    // Reseta o estado visual
    resultadoElemento.classList.add('hidden');
    btnProximo.classList.add('hidden');
    alternativasContainer.innerHTML = '';

    // Pega a pergunta atual
    const dadosPergunta = perguntasQuiz[perguntaAtualIdx];
    perguntaElemento.innerText = dadosPergunta.pergunta;

    // Cria os botões de alternativas
    dadosPergunta.alternativas.forEach((alternativa, index) => {
        const botao = document.createElement('button');
        botao.innerText = alternativa;
        botao.classList.add('opcao-btn');
        botao.addEventListener('click', () => selecionarResposta(index, botao));
        alternativasContainer.appendChild(botao);
    });
}

function selecionarResposta(indiceSelecionado, botaoClicado) {
    const dadosPergunta = perguntasQuiz[perguntaAtualIdx];
    const botoes = alternativasContainer.querySelectorAll('.opcao-btn');

    // Desabilita todos os botões após o clique
    botoes.forEach(b => b.disabled = true);

    if (indiceSelecionado === dadosPergunta.correta) {
        botaoClicado.classList.add('correta');
        resultadoElemento.innerText = "🌱 Excelente! Resposta certa.";
        resultadoElemento.style.color = "#2e7d32";
    } else {
        botaoClicado.classList.add('errada');
        // Mostra a correta
        botoes[dadosPergunta.correta].classList.add('correta');
        resultadoElemento.innerText = "❌ Ops! Não é bem assim. O Agro sustentável busca sempre o equilíbrio.";
        resultadoElemento.style.color = "#c62828";
    }

    resultadoElemento.classList.remove('hidden');
    btnProximo.classList.remove('hidden');
}

btnProximo.addEventListener('click', () => {
    perguntaAtualIdx++;
    if (perguntaAtualIdx < perguntasQuiz.length) {
        carregarPergunta();
    } else {
        // Fim do quiz
        perguntaElemento.innerText = "Parabéns! Você concluiu o Desafio Sustentável.";
        alternativasContainer.innerHTML = '';
        resultadoElemento.innerText = "O futuro do planeta depende de um agro forte e consciente. Compartilhe essa ideia!";
        resultadoElemento.style.color = "#1b5e20";
        btnProximo.classList.add('hidden');
    }
});

// Inicializa o quiz ao carregar a página
window.onload = carregarPergunta;