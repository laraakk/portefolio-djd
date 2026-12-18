class MenuScene extends Phaser.Scene {
    constructor() {
        super("MenuScene");
    }

    preload() {
        this.load.image("fundo-oceano", "assets/fundo-oceano.png");
        this.load.image("fundo-ruinas", "assets/fundo-ruinas.png");
        this.load.image("mergulhador", "assets/mergulhadora.png");
        this.load.image("moeda", "assets/moeda.png");
        this.load.image("joia", "assets/joia-vermelha.png");
        this.load.image("bau-aberto", "assets/bau-aberto.png");
        this.load.image("medusa", "assets/medusa.png");
        this.load.image("obstaculo", "assets/obstaculo-ruina.png");
        this.load.image("escudo", "assets/powerup-escudo.png");

        this.load.audio("som-tesouro", "assets/som-tesouro.wav");
        this.load.audio("som-dano", "assets/som-dano.wav");
        this.load.audio("som-powerup", "assets/som-powerup.wav");
        this.load.audio("som-nivel", "assets/som-nivel.wav");
        this.load.audio("som-vitoria", "assets/som-vitoria.wav");
        this.load.audio("som-derrota", "assets/som-derrota.wav");
        this.load.audio("musica", "assets/musica-oceano.wav");
    }

    create() {
        // textura de bolha desenhada por código (usada nas animações do jogo)
        if (!this.textures.exists("bolha")) {
            const g = this.make.graphics({ x: 0, y: 0, add: false });
            g.lineStyle(2, 0xFFFFFF, 0.8);
            g.strokeCircle(8, 8, 6);
            g.generateTexture("bolha", 16, 16);
            g.destroy();
        }

        this.add.image(400, 250, "fundo-oceano").setDisplaySize(800, 500);
        this.add.rectangle(400, 250, 800, 500, 0x001F33, 0.35);

        this.add.text(400, 70, "TESOUROS DO OCEANO", estiloTexto(38)).setOrigin(0.5);

        // a mergulhadora flutua no menu
        const mergulhadora = this.add.image(400, 160, "mergulhador").setScale(0.16);
        this.tweens.add({
            targets: mergulhadora,
            y: 172,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut"
        });

        this.add.text(400, 238, "Recolhe tesouros e evita as medusas!", estiloTexto(19)).setOrigin(0.5);
        this.add.text(400, 264, "Moeda: +10 | Joia: +20 | Baú: +30 | Medusa e pedras: -1 vida", estiloTexto(15)).setOrigin(0.5);
        this.add.text(400, 288, "Apanha o escudo para ficares protegida. Completa 2 níveis!", estiloTexto(15)).setOrigin(0.5);
        this.add.text(400, 312, "Setas ← → para nadar  |  P para pausar", estiloTexto(17)).setOrigin(0.5);

        this.add.text(400, 345, "Recorde: " + lerRecorde(), estiloTexto(20, "#FFE066")).setOrigin(0.5);

        const botao = this.add.rectangle(400, 415, 220, 65, 0x087EAC, 1);
        botao.setStrokeStyle(4, 0xFFFFFF);
        botao.setInteractive({ useHandCursor: true });

        this.add.text(400, 405, "JOGAR", estiloTexto(28)).setOrigin(0.5);
        this.add.text(400, 436, "(ou prime Espaço)", estiloTexto(13)).setOrigin(0.5);

        botao.on("pointerover", () => botao.setFillStyle(0x00A6D6));
        botao.on("pointerout", () => botao.setFillStyle(0x087EAC));
        botao.on("pointerdown", () => this.comecar());

        this.input.keyboard.once("keydown-SPACE", () => this.comecar());
    }

    comecar() {
        if (this.sound.context) {
            this.sound.context.resume();
        }

        iniciarMusica(this);
        this.scene.start("JogoScene", { nivel: 1, pontos: 0, vidas: 3 });
    }
}
