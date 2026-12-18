// Funções auxiliares usadas por várias cenas.

const CHAVE_RECORDE = "tesouros-oceano-recorde";

// Estilo de texto comum a todo o jogo.
function estiloTexto(tamanho, cor) {
    return {
        fontFamily: "Spectral",
        fontSize: tamanho + "px",
        color: cor || "#FFFFFF",
        fontStyle: "bold",
        stroke: "#00334D",
        strokeThickness: 4,
        align: "center"
    };
}

// Lê o recorde guardado no browser (0 se não existir ou se o localStorage falhar).
function lerRecorde() {
    try {
        return parseInt(localStorage.getItem(CHAVE_RECORDE), 10) || 0;
    } catch (e) {
        return 0;
    }
}

// Guarda o recorde se a pontuação for maior. Devolve true se for um novo recorde.
function guardarRecorde(pontos) {
    if (pontos > lerRecorde()) {
        try {
            localStorage.setItem(CHAVE_RECORDE, String(pontos));
        } catch (e) {
            // sem localStorage: o jogo continua a funcionar, só não guarda
        }
        return true;
    }
    return false;
}

// Inicia a música de fundo uma única vez (o sound manager é partilhado por todas as cenas,
// por isso nunca fica música duplicada ao recomeçar ou voltar ao menu).
function iniciarMusica(scene) {
    let musica = scene.sound.get("musica");

    if (!musica) {
        musica = scene.sound.add("musica", { loop: true, volume: 0.35 });
    }

    if (!musica.isPlaying) {
        musica.play();
    }
}
