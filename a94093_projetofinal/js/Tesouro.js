// Objeto recolhível que atribui pontos (moeda, joia ou baú).
class Tesouro extends Phaser.Physics.Arcade.Sprite {
    // tipo = { imagem, pontos, tamanho }
    constructor(scene, x, tipo) {
        super(scene, x, -40, tipo.imagem);

        this.pontos = tipo.pontos;
        this.setDisplaySize(tipo.tamanho, tipo.tamanho);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.fase = Math.random() * 6; // para cada tesouro balançar de forma diferente
    }

    preUpdate(tempo, delta) {
        super.preUpdate(tempo, delta);
        this.setAngle(Math.sin(tempo / 250 + this.fase) * 12); // animação: balanço
    }
}
