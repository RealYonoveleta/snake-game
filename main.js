const gameState = {};

let currentIntervalId = null;

function startInterval() {
  if (currentIntervalId) clearInterval(currentIntervalId);
  currentIntervalId = setInterval(loop, 1000 / FPS);
}

const game = new Game();
game.start();

function loop() {
  clearScreen();

  game.update();

  if (game.lost) {
    clearInterval(currentIntervalId);
    showLostScreen();
    return;
  }

  updateScore(game.score);

  drawBackground();
  game.draw(CELL_SIZE);
}

startInterval();
