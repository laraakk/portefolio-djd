// Configuração dos níveis (alpha: só o nível 1). Para mudar a dificuldade basta alterar estes números.
const NIVEIS = [
    {
        nome: "Nível 1 - Recife de Coral",
        fundo: "fundo-oceano",
        objetivo: 150,              // pontos totais para passar ao nível seguinte
        velocidadeBase: 100,        // velocidade de queda dos objetos
        intervaloTesouro: 1200,     // ms entre tesouros
        intervaloMedusa: [1500, 1100, 800],   // diminui à medida que os pontos sobem
        intervaloObstaculo: 0,      // 0 = sem obstáculos neste nível
        intervaloPowerUp: 0,
        correntes: false,
        probTesouro: { moeda: 70, joia: 25 }  // o resto (5%) são baús
    }
];
