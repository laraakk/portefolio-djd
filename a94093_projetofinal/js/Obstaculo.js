// Bloco de pedra das ruínas (só aparece no nível 2). Tira uma vida.
class Obstaculo extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x) {
        super(scene, x, -50, "obstaculo");

        this.setDisplaySize(62, 62);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        // hitbox circular, mais certinha para uma pedra
        this.body.setCircle(this.width * 0.38, this.width * 0.12, this.height * 0.12);

        this.rotacao = Phaser.Math.Between(-60, 60); // graus por segundo
    }

    preUpdate(tempo, delta) {
        super.preUpdate(tempo, delta);
        this.angle += this.rotacao * delta / 1000; // animação: a pedra roda ao cair
    }
}
