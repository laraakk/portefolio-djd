// Configuração dos níveis. Para mudar a dificuldade basta alterar estes números.
const NIVEIS = [
    {
        nome: "Nível 1 - Recife de Coral",
        fundo: "fundo-oceano",
        objetivo: 150,              // pontos totais para passar ao nível seguinte
        velocidadeBase: 100,        // velocidade de queda dos objetos
        intervaloTesouro: 1200,     // ms entre tesouros
        intervaloMedusa: [1500, 1100, 800],   // diminui à medida que os pontos sobem
        intervaloObstaculo: 0,      // 0 = sem obstáculos neste nível
        intervaloPowerUp: 16000,
        correntes: false,
        probTesouro: { moeda: 70, joia: 25 }  // o resto (5%) são baús
    },
    {
        nome: "Nível 2 - Ruínas Submersas",
        fundo: "fundo-ruinas",
        objetivo: 400,
        velocidadeBase: 120,
        intervaloTesouro: 1100,
        intervaloMedusa: [1700, 1300, 1000],
        intervaloObstaculo: 2200,
        intervaloPowerUp: 13000,
        correntes: true,
        probTesouro: { moeda: 45, joia: 35 }  // mais jóias e baús (mais valiosos)
    }
];
