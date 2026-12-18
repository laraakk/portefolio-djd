// Power-up de escudo: protege a mergulhadora durante alguns segundos.
class PowerUp extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x) {
        super(scene, x, -40, "escudo");

        this.setDisplaySize(55, 55);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.duracao = 6000; // ms de escudo
    }

    preUpdate(tempo, delta) {
        super.preUpdate(tempo, delta);

        // animação: pulsa para chamar a atenção
        const s = 0.25 * (1 + 0.12 * Math.sin(tempo / 130));
        this.setScale(s);
    }
}
