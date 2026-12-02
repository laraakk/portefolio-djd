const LARGURA = 800;
const ALTURA = 500;

const ESTILO = {
    fontSize: "22px",
    color: "#ffffff",
    fontFamily: "Arial"
};

function criarTexturas(scene) {
    if (scene.textures.exists("jogador")) {
        return;
    }

    const g = scene.add.graphics();

    g.fillStyle(0x22C55E);
    g.fillRoundedRect(0, 0, 60, 20, 6);
    g.generateTexture("jogador", 60, 20);
    g.clear();

    g.fillStyle(0xFBBF24);
    g.fillTriangle(10, 0, 20, 10, 10, 20);
    g.fillTriangle(10, 0, 0, 10, 10, 20);
    g.generateTexture("estrela", 20, 20);
    g.clear();

    g.fillStyle(0xEF4444);
    g.fillCircle(12, 12, 12);
    g.generateTexture("meteoro", 24, 24);
    g.clear();

    g.fillStyle(0xF97316);
    g.fillCircle(4, 4, 4);
    g.generateTexture("faisca", 8, 8);

    g.destroy();
}

class Jogador extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, "jogador");

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);

        this.velocidade = 320;
        this.invulneravel = false;
    }

    mover(cursors) {
        if (cursors.left.isDown) {
            this.setVelocityX(-this.velocidade);
        }
        else if (cursors.right.isDown) {
            this.setVelocityX(this.velocidade);
        }
        else {
            this.setVelocityX(0);
        }
    }

    sofrerDano() {
        this.invulneravel = true;
        this.setTint(0xEF4444);

        this.scene.time.delayedCall(1000, () => {
            this.invulneravel = false;
            this.clearTint();
        });
    }
}

class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: "MenuScene" });
    }

    preload() {
        this.load.audio("explosao", "assets/explosao.mp3");
    }

    create() {
        const titulo = this.add.text(
            LARGURA / 2,
            170,
            "CHUVA DE ESTRELAS",
            {
                fontSize: "56px",
                color: "#FBBF24",
                fontFamily: "Arial",
                fontStyle: "bold"
            }
        ).setOrigin(0.5);

        this.tweens.add({
            targets: titulo,
            scale: 1.06,
            duration: 700,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut"
        });

        this.add.text(
            LARGURA / 2,
            250,
            "Apanha as estrelas e foge dos meteoros!",
            ESTILO
        ).setOrigin(0.5);

        const instrucoes = this.add.text(
            LARGURA / 2,
            300,
            "← → mover · ESPAÇO jogar",
            {
                fontSize: "20px",
                color: "#94A3B8",
                fontFamily: "Arial"
            }
        ).setOrigin(0.5);

        this.tweens.add({
            targets: instrucoes,
            alpha: 0.2,
            duration: 600,
            yoyo: true,
            repeat: -1
        });

        this.input.keyboard.once("keydown-SPACE", () => {
            this.scene.start("JogoScene");
        });
    }
}

class JogoScene extends Phaser.Scene {
    constructor() {
        super({ key: "JogoScene" });
    }

    create() {
        criarTexturas(this);

        this.terminou = false;
        this.velocidadeQueda = 150;
        this.atraso = 800;
        this.nivel = 1;

        this.jogador = new Jogador(
            this,
            LARGURA / 2,
            ALTURA - 30
        );

        this.faiscas = this.add.particles(0, 0, "faisca", {
            speed: { min: 60, max: 220 },
            angle: { min: 0, max: 360 },
            scale: { start: 1, end: 0 },
            lifespan: 500,
            emitting: false
        });

        this.cursors = this.input.keyboard.createCursorKeys();

        this.estrelas = this.physics.add.group();
        this.meteoros = this.physics.add.group();

        this.pontos = 0;

        this.textoPontos = this.add.text(
            20,
            16,
            "Pontos: 0",
            ESTILO
        );

        this.vidas = 3;

        this.textoVidas = this.add.text(
            LARGURA - 20,
            16,
            "Vidas: 3",
            ESTILO
        );

        this.textoVidas.setOrigin(1, 0);

        this.textoNivel = this.add.text(
            LARGURA / 2,
            16,
            "Nível: 1",
            ESTILO
        );

        this.textoNivel.setOrigin(0.5, 0);

        this.physics.add.overlap(
            this.jogador,
            this.estrelas,
            this.apanharEstrela,
            null,
            this
        );

        this.physics.add.overlap(
            this.jogador,
            this.meteoros,
            this.tocarMeteoro,
            null,
            this
        );

        this.temporizador = this.time.addEvent({
            delay: this.atraso,
            loop: true,
            callback: this.largarObjeto,
            callbackScope: this
        });

        this.time.addEvent({
            delay: 5000,
            loop: true,
            callback: this.aumentarDificuldade,
            callbackScope: this
        });
    }

    update() {
        if (this.terminou) {
            return;
        }

        this.jogador.mover(this.cursors);

        for (const grupo of [this.estrelas, this.meteoros]) {
            for (const objeto of [...grupo.getChildren()]) {
                if (objeto.y > ALTURA + 30) {
                    objeto.destroy();
                }
            }
        }
    }

    largarObjeto() {
        const x = Phaser.Math.Between(20, LARGURA - 20);
        let objeto;

        if (Phaser.Math.Between(1, 100) <= 30) {
            objeto = this.meteoros.create(x, -20, "meteoro");
        }
        else {
            objeto = this.estrelas.create(x, -20, "estrela");
        }

        objeto.setVelocityY(this.velocidadeQueda);
    }

    aumentarDificuldade() {
        this.nivel++;

        this.textoNivel.setText("Nível: " + this.nivel);

        this.velocidadeQueda = Math.min(
            this.velocidadeQueda + 25,
            400
        );

        this.atraso = Math.max(
            this.atraso - 50,
            350
        );

        this.temporizador.delay = this.atraso;

        this.anunciarNivel();
    }

    anunciarNivel() {
        const aviso = this.add.text(
            LARGURA / 2,
            ALTURA / 2,
            "Nível " + this.nivel,
            {
                fontSize: "48px",
                color: "#FBBF24",
                fontFamily: "Arial",
                fontStyle: "bold"
            }
        );

        aviso.setOrigin(0.5);
        aviso.setAlpha(0);

        this.tweens.add({
            targets: aviso,
            alpha: 1,
            scale: 1.3,
            duration: 300,
            yoyo: true,
            hold: 500,
            onComplete: () => aviso.destroy()
        });
    }

    apanharEstrela(jogador, estrela) {
        estrela.disableBody(false, false);

        this.tweens.add({
            targets: estrela,
            scale: 0,
            angle: 180,
            duration: 200,
            onComplete: () => estrela.destroy()
        });

        this.pontos += 10;

        this.textoPontos.setText("Pontos: " + this.pontos);

        this.mostrarPontos(estrela.x, estrela.y, "+10");
    }

    mostrarPontos(x, y, texto) {
        const t = this.add.text(x, y, texto, {
            fontSize: "20px",
            color: "#FBBF24",
            fontFamily: "Arial",
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.tweens.add({
            targets: t,
            y: y - 40,
            alpha: 0,
            duration: 600,
            onComplete: () => t.destroy()
        });
    }

    tocarMeteoro(jogador, meteoro) {
        if (jogador.invulneravel || this.terminou) {
            return;
        }

        this.faiscas.explode(16, meteoro.x, meteoro.y);

        meteoro.destroy();

        this.vidas--;

        this.textoVidas.setText("Vidas: " + this.vidas);

        this.sound.play("explosao", { volume: 0.5 });

        this.cameras.main.shake(200, 0.01);

        if (this.vidas <= 0) {
            this.fimDeJogo();
            return;
        }

        jogador.sofrerDano();
    }

    fimDeJogo() {
        this.terminou = true;

        this.physics.pause();
        this.time.removeAllEvents();

        this.jogador.setTint(0x64748B);

        const textoFim = this.add.text(
            LARGURA / 2,
            -60,
            "Game Over!",
            {
                fontSize: "64px",
                color: "#EF4444",
                fontFamily: "Arial",
                fontStyle: "bold"
            }
        );

        textoFim.setOrigin(0.5);

        this.tweens.add({
            targets: textoFim,
            y: 220,
            duration: 900,
            ease: "Bounce.easeOut"
        });

        const textoPontuacao = this.add.text(
            LARGURA / 2,
            ALTURA / 2 + 30,
            "Pontuação final: " + this.pontos + " · R: recomeçar",
            ESTILO
        );

        textoPontuacao.setOrigin(0.5);

        this.input.keyboard.once("keydown-R", () => {
            this.scene.restart();
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width: LARGURA,
    height: ALTURA,
    backgroundColor: "#0F172A",
    scene: [MenuScene, JogoScene],
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    }
};

new Phaser.Game(config);