let currentIntervalId = null;

let game = new Game();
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

function startInterval() {
  if (currentIntervalId) clearInterval(currentIntervalId);
  currentIntervalId = setInterval(loop, 1000 / FPS);
}

startInterval();
