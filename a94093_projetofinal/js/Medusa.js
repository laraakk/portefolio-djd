// Perigo que tira uma vida ao jogador.
class Medusa extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x) {
        super(scene, x, -45, "medusa");

        this.setDisplaySize(65, 75);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        // hitbox um pouco mais pequena que a imagem, para ser mais justo
        this.body.setSize(this.width * 0.7, this.height * 0.7, true);

        this.escalaBase = this.scaleX;
        this.escalaBaseY = this.scaleY;
    }

    preUpdate(tempo, delta) {
        super.preUpdate(tempo, delta);

        // animação: a medusa "pulsa" ao nadar
        const pulso = 1 + 0.08 * Math.sin(tempo / 180);
        this.setScale(this.escalaBase * (2 - pulso), this.escalaBaseY * pulso);
    }
}
