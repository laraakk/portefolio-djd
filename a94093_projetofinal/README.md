# Tesouros do Oceano

- **Autora:** Lara Neto
- **Número de aluno:** 94093
- **Unidade curricular:** Desenvolvimento de Jogos Digitais
- **Tecnologias:** HTML5, CSS, JavaScript, Phaser 3.60 (Arcade Physics)
- **Trabalho:** individual

## Objetivo

Controlar uma mergulhadora no fundo do oceano, recolher tesouros que caem do topo do ecrã e evitar as medusas e as pedras das ruínas. É preciso completar dois níveis para vencer o jogo. Se as 3 vidas acabarem, o jogo termina em derrota. O recorde fica guardado no browser (`localStorage`), mesmo depois de o fechar.

## Como jogar (Live Server)

Abrir a pasta no VS Code e usar o **Live Server** sobre `index.html`. Funciona sem internet, porque o Phaser e o tipo de letra estão incluídos localmente. (Abrir o `index.html` diretamente com duplo clique não funciona, porque o browser bloqueia o carregamento dos assets.)

## Controlos

| Tecla / rato | Ação |
|---|---|
| Seta esquerda / direita | Nadar para a esquerda / direita |
| Espaço ou botão JOGAR | Iniciar o jogo no menu |
| P | Pausar e retomar |
| R | Recomeçar (no ecrã final) |
| M ou botão MENU | Voltar ao menu (no ecrã final) |

## Regras

- Começa-se com **3 vidas**; os pontos e as vidas mantêm-se do nível 1 para o nível 2.
- Moeda de ouro: **+10 pontos**. Joia: **+20**. Baú do tesouro: **+30**.
- Medusa ou pedra das ruínas: **-1 vida**. Depois de ser atingida, a mergulhadora fica 1,5 s invulnerável (fica vermelha).
- **Power-up de escudo:** durante 6 segundos bloqueia medusas e pedras (as que tocam na mergulhadora são destruídas sem tirar vida).
- A dificuldade aumenta com os pontos: os objetos caem mais depressa e as medusas aparecem com mais frequência.
- Derrota: 0 vidas. Vitória: completar o nível 2.

## Níveis

1. **Recife de Coral** – objetivo: **150 pontos**. Tesouros, medusas e power-ups de escudo.
2. **Ruínas Submersas** – objetivo: **400 pontos** (acumulados). Novo cenário, mais joias e baús, **pedras** que caem e **correntes marítimas**: de tempos a tempos aparece o aviso "CORRENTE ←/→" e, durante 3,5 s, a mergulhadora é empurrada para esse lado.

## Estrutura do código

```
index.html        carrega phaser.min.js e depois js/ pela ordem certa
js/utils.js       estilo de texto, recorde (localStorage) e música
js/niveis.js      configuração dos níveis (dificuldade, objetivos, tempos)
js/Jogador.js     classe Jogador (movimento, vidas, invulnerabilidade, escudo)
js/Tesouro.js     classe Tesouro (moeda, joia, baú)
js/Medusa.js      classe Medusa
js/Obstaculo.js   classe Obstaculo (pedras do nível 2)
js/PowerUp.js     classe PowerUp (escudo)
js/MenuScene.js   menu (também carrega todos os assets)
js/JogoScene.js   a partida (um nível de cada vez)
js/FimScene.js    vitória/derrota, recorde, recomeçar ou menu
js/main.js        configuração do Phaser (debug: false) e arranque
```

## Resultados dos testes com colegas

| Colega | Percebeu os controlos? | Chegou ao nível 2? | Problemas / comentários | O que mudei |
|---|---|---|---|---|
| Gonçalo | Sim | Sim | Achou o jogo fixe | Nada |

## Divisão do trabalho

Trabalho individual: toda a conceção, código e integração foi feita por Lara Neto (nº 94093).

## Créditos e licenças dos assets

| Ficheiro | Origem | Licença / nota |
|---|---|---|
| fundo-oceano.png, mergulhadora.png, moeda.png, joia-vermelha.png, bau-aberto.png, medusa.png | Imagens originais geradas com o ChatGPT (OpenAI) para este projeto | Uso permitido neste projeto |
| som-tesouro.wav | Efeito sonoro sintetizado para este projeto com assistência do ChatGPT (OpenAI) | Original |
| fundo-ruinas.png, obstaculo-ruina.png, powerup-escudo.png | Desenhados por código (Python/Pillow) com assistência do Claude (Anthropic) para este projeto | Originais, sem material de terceiros |
| som-dano.wav, som-powerup.wav, som-nivel.wav, som-vitoria.wav, som-derrota.wav, musica-oceano.wav | Sintetizados por código (Python/NumPy) com assistência do Claude (Anthropic) | Originais, sem samples de terceiros |
| fonts/Spectral-Bold.ttf | Production Type (Google Fonts) | SIL Open Font License 1.1 (`assets/fonts/OFL.txt`) |
| phaser.min.js (Phaser 3.60) | Photon Storm | Licença MIT, sem alterações |

## Declaração de utilização de Inteligência Artificial

Foram usadas ferramentas de IA neste projeto:

- **ChatGPT (OpenAI):** geração das imagens e do efeito sonoro do mini projeto, e apoio na versão inicial do código e na resolução de dúvidas.
- **Claude (Anthropic):** apoio na evolução do mini projeto para o projeto final (divisão do código em ficheiros e em classes, nível 2, obstáculos, correntes, power-up, pausa, recorde, sons e música), na criação por código dos novos cenários, obstáculos, power-up e sons, e na escrita deste README.

A IA foi usada como ferramenta de apoio. O código foi testado e é explicável pela autora; os níveis, valores e regras estão em `js/niveis.js` e podem ser alterados.
