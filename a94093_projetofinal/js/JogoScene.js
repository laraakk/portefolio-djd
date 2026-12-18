class JogoScene extends Phaser.Scene {
    constructor() {
        super("JogoScene");
    }

    // Recebe o estado com que a cena começa (nível, pontos e vidas).
    init(dados) {
        this.numeroNivel = dados.nivel || 1;
        this.nivel = NIVEIS[this.numeroNivel - 1];
        this.pontos = dados.pontos || 0;
        this.vidasIniciais = dados.vidas || 3;
        this.terminou = false;
        this.pausado = false;
        this.corrente = 0;          // -1 esquerda, 0 nenhuma, 1 direita
    }

    create() {
        this.add.image(400, 250, this.nivel.fundo).setDisplaySize(800, 500).setDepth(-2);

        this.jogador = new Jogador(this, 400, 440, this.vidasIniciais);

        this.tesouros = this.physics.add.group();
        this.medusas = this.physics.add.group();
        this.obstaculos = this.physics.add.group();
        this.powerups = this.physics.add.group();

        this.teclas = this.input.keyboard.createCursorKeys();
        this.input.keyboard.on("keydown-P", () => {
            if (!this.terminou) {
                this.alternarPausa();
            }
        });

        this.criarHud();
        this.criarColisoes();
        this.criarTemporizadores();
        this.mostrarBanner(this.nivel.nome);
    }

    // ---------- Interface ----------
    criarHud() {
        this.textoPontos = this.add.text(25, 15, "", estiloTexto(22)).setOrigin(0, 0).setDepth(10);
        this.textoVidas = this.add.text(775, 15, "", estiloTexto(22)).setOrigin(1, 0).setDepth(10);
        this.textoNivel = this.add.text(400, 15, this.nivel.nome, estiloTexto(16)).setOrigin(0.5, 0).setDepth(10);
        this.textoRecorde = this.add.text(25, 45, "Recorde: " + lerRecorde(), estiloTexto(15, "#FFE066")).setOrigin(0, 0).setDepth(10);
        this.textoEscudo = this.add.text(775, 45, "", estiloTexto(16, "#9FE8FF")).setOrigin(1, 0).setDepth(10);
        this.atualizarHud();
    }

    atualizarHud() {
        this.textoPontos.setText("Pontuação: " + this.pontos + " / " + this.nivel.objetivo);
        this.textoVidas.setText("Vidas: " + this.jogador.vidas);

        const s = this.jogador.segundosEscudo();
        this.textoEscudo.setText(s > 0 ? "Escudo: " + s + "s" : "");
    }

    // Mensagem grande que aparece e desaparece.
    mostrarBanner(texto) {
        const banner = this.add.text(400, 230, texto, estiloTexto(34)).setOrigin(0.5).setDepth(20);
        this.tweens.add({
            targets: banner,
            alpha: 0,
            y: 200,
            delay: 1400,
            duration: 800,
            onComplete: () => banner.destroy()
        });
    }

    // Texto que sobe e desaparece (ex.: +10).
    textoFlutuante(x, y, texto, cor) {
        const t = this.add.text(x, y, texto, estiloTexto(22, cor)).setOrigin(0.5).setDepth(15);
        this.tweens.add({
            targets: t,
            y: y - 50,
            alpha: 0,
            duration: 800,
            onComplete: () => t.destroy()
        });
    }

    // ---------- Colisões ----------
    criarColisoes() {
        this.physics.add.overlap(this.jogador, this.tesouros, this.apanharTesouro, null, this);
        this.physics.add.overlap(this.jogador, this.medusas, this.tocarPerigo, null, this);
        this.physics.add.overlap(this.jogador, this.obstaculos, this.tocarPerigo, null, this);
        this.physics.add.overlap(this.jogador, this.powerups, this.apanharPowerUp, null, this);
    }

    apanharTesouro(jogador, tesouro) {
        if (!tesouro.active || this.terminou) {
            return;
        }

        this.pontos += tesouro.pontos;
        this.textoFlutuante(tesouro.x, tesouro.y, "+" + tesouro.pontos, "#FFE066");
        this.sound.play("som-tesouro");
        tesouro.destroy();
        this.atualizarHud();
        this.atualizarDificuldade();

        if (this.pontos >= this.nivel.objetivo) {
            this.concluirNivel();
        }
    }

    // Medusas e pedras: tiram uma vida (ou são destruídas pelo escudo).
    tocarPerigo(jogador, perigo) {
        if (!perigo.active || this.terminou) {
            return;
        }

        if (jogador.escudoAtivo) {
            this.textoFlutuante(perigo.x, perigo.y, "Bloqueado!", "#9FE8FF");
            perigo.destroy();
            return;
        }

        if (!jogador.levarDano()) {
            return; // ainda invulnerável do último toque
        }

        perigo.destroy();
        this.sound.play("som-dano");
        this.cameras.main.shake(180, 0.01);
        this.atualizarHud();

        if (jogador.vidas <= 0) {
            this.terminarJogo(false);
        }
    }

    apanharPowerUp(jogador, powerup) {
        if (!powerup.active || this.terminou) {
            return;
        }

        jogador.ativarEscudo(powerup.duracao);
        this.sound.play("som-powerup");
        this.textoFlutuante(powerup.x, powerup.y, "Escudo!", "#9FE8FF");
        powerup.destroy();
    }

    // ---------- Temporizadores (o que vai aparecendo ao longo do tempo) ----------
    criarTemporizadores() {
        this.time.addEvent({ delay: this.nivel.intervaloTesouro, loop: true, callback: this.criarTesouro, callbackScope: this });

        this.eventoMedusas = this.time.addEvent({
            delay: this.nivel.intervaloMedusa[0],
            loop: true,
            callback: this.criarMedusa,
            callbackScope: this
        });

        if (this.nivel.intervaloObstaculo > 0) {
            this.time.addEvent({ delay: this.nivel.intervaloObstaculo, loop: true, callback: this.criarObstaculo, callbackScope: this });
        }

        if (this.nivel.intervaloPowerUp > 0) {
            this.time.addEvent({ delay: this.nivel.intervaloPowerUp, loop: true, callback: this.criarPowerUp, callbackScope: this });
        }

        if (this.nivel.correntes) {
            this.time.addEvent({ delay: 7000, loop: true, callback: this.iniciarCorrente, callbackScope: this });
        }

        // bolhas decorativas a subir (animação de ambiente)
        this.time.addEvent({ delay: 450, loop: true, callback: this.criarBolha, callbackScope: this });
    }

    posicaoX() {
        return Phaser.Math.Between(40, 760);
    }

    criarTesouro() {
        const p = this.nivel.probTesouro;
        const sorteio = Phaser.Math.Between(1, 100);
        let tipo;

        if (sorteio <= p.moeda) {
            tipo = { imagem: "moeda", pontos: 10, tamanho: 45 };
        } else if (sorteio <= p.moeda + p.joia) {
            tipo = { imagem: "joia", pontos: 20, tamanho: 48 };
        } else {
            tipo = { imagem: "bau-aberto", pontos: 30, tamanho: 60 };
        }

        const tesouro = new Tesouro(this, this.posicaoX(), tipo);
        this.tesouros.add(tesouro);
        tesouro.setVelocityY(this.velocidadeObjetos());
    }

    criarMedusa() {
        const medusa = new Medusa(this, this.posicaoX());
        this.medusas.add(medusa);
        medusa.setVelocityY(this.velocidadeObjetos());
    }

    criarObstaculo() {
        const obstaculo = new Obstaculo(this, this.posicaoX());
        this.obstaculos.add(obstaculo);
        obstaculo.setVelocityY(this.velocidadeObjetos() + 20);
    }

    criarPowerUp() {
        const powerup = new PowerUp(this, this.posicaoX());
        this.powerups.add(powerup);
        powerup.setVelocityY(90);
    }

    criarBolha() {
        const bolha = this.add.image(Phaser.Math.Between(0, 800), 520, "bolha")
            .setAlpha(0.5)
            .setScale(Phaser.Math.FloatBetween(0.5, 1.4))
            .setDepth(-1);

        this.tweens.add({
            targets: bolha,
            y: -20,
            x: bolha.x + Phaser.Math.Between(-40, 40),
            duration: Phaser.Math.Between(4000, 7000),
            onComplete: () => bolha.destroy()
        });
    }

    // ---------- Correntes marítimas (nível 2) ----------
    iniciarCorrente() {
        if (this.terminou || this.corrente !== 0) {
            return;
        }

        this.corrente = Phaser.Math.Between(0, 1) === 0 ? -1 : 1;
        const seta = this.corrente === 1 ? "→" : "←";

        this.textoCorrente = this.add.text(400, 70, "CORRENTE " + seta, estiloTexto(26, "#9FE8FF")).setOrigin(0.5).setDepth(15);
        this.tweens.add({ targets: this.textoCorrente, alpha: 0.3, duration: 350, yoyo: true, repeat: -1 });

        // riscos de água a passar na direção da corrente
        for (let i = 0; i < 14; i++) {
            const y = Phaser.Math.Between(100, 480);
            const inicio = this.corrente === 1 ? -80 : 880;
            const fim = this.corrente === 1 ? 880 : -80;
            const risco = this.add.rectangle(inicio, y, 70, 3, 0xFFFFFF, 0.3).setDepth(-1);

            this.tweens.add({
                targets: risco,
                x: fim,
                delay: i * 250,
                duration: 1200,
                onComplete: () => risco.destroy()
            });
        }

        this.time.delayedCall(3500, () => {
            this.corrente = 0;
            if (this.textoCorrente) {
                this.textoCorrente.destroy();
                this.textoCorrente = null;
            }
        });
    }

    // ---------- Dificuldade ----------
    velocidadeObjetos() {
        const aumento = Math.min(Math.floor(this.pontos / 50) * 25, 150);
        return this.nivel.velocidadeBase + aumento;
    }

    // As medusas aparecem mais depressa à medida que os pontos sobem.
    atualizarDificuldade() {
        const intervalos = this.nivel.intervaloMedusa;
        const anterior = this.numeroNivel === 1 ? 0 : NIVEIS[0].objetivo;
        const progresso = (this.pontos - anterior) / (this.nivel.objetivo - anterior);
        const indice = progresso >= 0.66 ? 2 : (progresso >= 0.33 ? 1 : 0);

        this.eventoMedusas.delay = intervalos[indice];
    }

    // ---------- Fim de nível / jogo ----------
    concluirNivel() {
        if (this.terminou) {
            return;
        }

        if (this.numeroNivel >= NIVEIS.length) {
            this.terminarJogo(true);
            return;
        }

        // passa ao nível seguinte, mantendo pontos e vidas
        this.terminou = true;
        this.physics.pause();
        this.time.removeAllEvents();
        this.sound.play("som-nivel");
        this.add.text(400, 230, "NÍVEL COMPLETO!", estiloTexto(40)).setOrigin(0.5).setDepth(20);

        this.time.delayedCall(2200, () => {
            this.scene.start("JogoScene", {
                nivel: this.numeroNivel + 1,
                pontos: this.pontos,
                vidas: this.jogador.vidas
            });
        });
    }

    terminarJogo(vitoria) {
        if (this.terminou) {
            return;
        }

        this.terminou = true;
        this.physics.pause();
        this.time.removeAllEvents();

        // pequena pausa para o jogador perceber o que aconteceu, depois vai para o FimScene
        this.time.delayedCall(700, () => {
            this.scene.start("FimScene", {
                vitoria: vitoria,
                pontos: this.pontos,
                nivel: this.numeroNivel
            });
        });
    }

    // ---------- Pausa ----------
    alternarPausa() {
        this.pausado = !this.pausado;

        if (this.pausado) {
            this.physics.pause();
            this.time.paused = true;
            this.tweens.pauseAll();
            this.textoPausa = this.add.text(400, 230, "PAUSA", estiloTexto(48)).setOrigin(0.5).setDepth(30);
            this.textoPausa2 = this.add.text(400, 285, "Prime P para continuar", estiloTexto(20)).setOrigin(0.5).setDepth(30);
        } else {
            this.physics.resume();
            this.time.paused = false;
            this.tweens.resumeAll();
            this.textoPausa.destroy();
            this.textoPausa2.destroy();
        }
    }

    // ---------- Ciclo do jogo ----------
    update() {
        if (this.terminou) {
            return;
        }

        if (this.pausado) {
            return;
        }

        this.jogador.mover(this.teclas, this.corrente * 130);
        this.atualizarHud();

        // apaga o que já saiu do ecrã
        const todos = [
            ...this.tesouros.getChildren(),
            ...this.medusas.getChildren(),
            ...this.obstaculos.getChildren(),
            ...this.powerups.getChildren()
        ];

        for (const objeto of todos) {
            if (objeto.y - objeto.displayHeight / 2 > 500) {
                objeto.destroy();
            }
        }
    }
}
