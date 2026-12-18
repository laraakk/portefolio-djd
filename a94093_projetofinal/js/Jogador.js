// A mergulhadora: movimento, vidas e efeitos (invulnerabilidade, escudo).
class Jogador extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, vidas) {
        super(scene, x, y, "mergulhador");

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setScale(0.10);
        this.body.setSize(this.width * 0.95, this.height * 0.60);
        this.setCollideWorldBounds(true);
        this.setImmovable(true);
        this.setDepth(2);

        this.vidas = vidas;
        this.invulneravel = false;
        this.escudoAtivo = false;
        this.eventoEscudo = null;

        // bolha de proteção que acompanha a mergulhadora quando há escudo
        this.aura = scene.add.image(x, y, "escudo")
            .setDisplaySize(150, 150)
            .setAlpha(0.55)
            .setDepth(3)
            .setVisible(false);
    }

    // Move para os lados; "corrente" é uma força extra (0 se não houver corrente).
    mover(teclas, corrente) {
        let velocidade = 0;

        if (teclas.left.isDown) {
            velocidade = -250;
            this.setFlipX(true);
        } else if (teclas.right.isDown) {
            velocidade = 250;
            this.setFlipX(false);
        }

        this.setVelocityX(velocidade + corrente);
    }

    // Ativa (ou renova) o escudo durante "duracao" milissegundos.
    ativarEscudo(duracao) {
        if (this.eventoEscudo) {
            this.eventoEscudo.remove(false);
        }

        this.escudoAtivo = true;
        this.aura.setVisible(true);

        this.eventoEscudo = this.scene.time.delayedCall(duracao, () => {
            this.escudoAtivo = false;
            this.aura.setVisible(false);
            this.eventoEscudo = null;
        });
    }

    // Segundos de escudo que faltam (0 se não houver escudo).
    segundosEscudo() {
        if (!this.escudoAtivo || !this.eventoEscudo) {
            return 0;
        }
        return Math.ceil(this.eventoEscudo.getRemaining() / 1000);
    }

    // Tenta tirar uma vida. Devolve true se a vida foi mesmo perdida.
    levarDano() {
        if (this.invulneravel || this.escudoAtivo) {
            return false;
        }

        this.vidas--;
        this.invulneravel = true;
        this.setTint(0xFF0000);

        this.scene.time.delayedCall(1500, () => {
            this.invulneravel = false;
            this.clearTint();
        });

        return true;
    }

    preUpdate(tempo, delta) {
        super.preUpdate(tempo, delta);

        // animação: a mergulhadora balança suavemente
        this.setAngle(Math.sin(tempo / 300) * 3);

        this.aura.setPosition(this.x, this.y);
        this.aura.setScale(0.68 * (1 + 0.06 * Math.sin(tempo / 150))); // 150px / 220px
    }

    destroy(fromScene) {
        if (this.aura) {
            this.aura.destroy();
        }
        super.destroy(fromScene);
    }
}
