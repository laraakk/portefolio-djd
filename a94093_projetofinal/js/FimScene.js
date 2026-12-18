// Ecrã final: vitória ou derrota, com recorde e opções para recomeçar ou voltar ao menu.
class FimScene extends Phaser.Scene {
    constructor() {
        super("FimScene");
    }

    init(dados) {
        this.vitoria = dados.vitoria;
        this.pontos = dados.pontos;
        this.nivel = dados.nivel;
    }

    create() {
        const novoRecorde = guardarRecorde(this.pontos);

        this.add.image(400, 250, NIVEIS[this.nivel - 1].fundo).setDisplaySize(800, 500);
        this.add.rectangle(400, 250, 800, 500, 0x001F33, 0.55);

        this.sound.play(this.vitoria ? "som-vitoria" : "som-derrota");

        const titulo = this.vitoria ? "VITÓRIA!" : "FIM DE JOGO!";
        const subtitulo = this.vitoria
            ? "Completaste as Ruínas Submersas e encontraste todos os tesouros!"
            : "Perdeste todas as vidas no nível " + this.nivel + ".";

        const textoTitulo = this.add.text(400, 100, titulo, estiloTexto(48)).setOrigin(0.5);
        this.tweens.add({ targets: textoTitulo, scale: 1.08, duration: 700, yoyo: true, repeat: -1 });

        this.add.text(400, 165, subtitulo, estiloTexto(18)).setOrigin(0.5);
        this.add.text(400, 215, "Pontuação: " + this.pontos, estiloTexto(30)).setOrigin(0.5);
        this.add.text(400, 255, "Recorde: " + lerRecorde(), estiloTexto(24, "#FFE066")).setOrigin(0.5);

        if (novoRecorde) {
            const nr = this.add.text(400, 290, "NOVO RECORDE!", estiloTexto(22, "#FFE066")).setOrigin(0.5);
            this.tweens.add({ targets: nr, alpha: 0.2, duration: 450, yoyo: true, repeat: -1 });
        }

        this.criarBotao(280, 385, "RECOMEÇAR (R)", () => this.recomecar());
        this.criarBotao(520, 385, "MENU (M)", () => this.menu());

        this.input.keyboard.once("keydown-R", () => this.recomecar());
        this.input.keyboard.once("keydown-M", () => this.menu());
    }

    criarBotao(x, y, texto, acao) {
        const botao = this.add.rectangle(x, y, 220, 60, 0x087EAC, 1);
        botao.setStrokeStyle(4, 0xFFFFFF);
        botao.setInteractive({ useHandCursor: true });
        this.add.text(x, y, texto, estiloTexto(22)).setOrigin(0.5);

        botao.on("pointerover", () => botao.setFillStyle(0x00A6D6));
        botao.on("pointerout", () => botao.setFillStyle(0x087EAC));
        botao.on("pointerdown", acao);
    }

    recomecar() {
        this.scene.start("JogoScene", { nivel: 1, pontos: 0, vidas: 3 });
    }

    menu() {
        this.scene.start("MenuScene");
    }
}
