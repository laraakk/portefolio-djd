const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 500,
    backgroundColor: "#087EAC",
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [MenuScene, JogoScene, FimScene]
};

// Espera que o tipo de letra esteja carregado para o texto aparecer logo com a fonte certa.
document.fonts.load('700 22px "Spectral"').catch(() => {}).then(() => {
    window.jogo = new Phaser.Game(config);
});
