# 🧠 Jogo da Memória

Um jogo da memória simples, feito com HTML, CSS e JavaScript puro (sem frameworks ou dependências).

## Como jogar

1. Abra o arquivo `index.html` no navegador.
2. Clique nas cartas para virá-las e encontrar os pares de emojis iguais.
3. Combine todos os pares no menor número de tentativas e no menor tempo possível.
4. Escolha a dificuldade no seletor:
   - **Fácil (4x4)** — 8 pares
   - **Difícil (6x6)** — 18 pares
5. Use o botão **🔄 Reiniciar** para começar uma nova partida a qualquer momento.

## Como rodar localmente

Não é necessário instalar nada. Basta abrir o `index.html` diretamente no navegador, ou servir a pasta com um servidor local simples:

```bash
npx serve .
```

## Tecnologias

- HTML5
- CSS3 (Grid, transições e flip 3D com `transform-style: preserve-3d`)
- JavaScript (vanilla, sem bibliotecas)
