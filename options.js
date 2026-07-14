const inputFps = document.getElementById("fps");
const inputGridSize = document.getElementById("grid-size");
const inputAppleAmount = document.getElementById("num-apples");

document.addEventListener("DOMContentLoaded", (event) => {
  inputFps.value = FPS;
  inputGridSize.value = GRID_SIZE;
  inputAppleAmount.value = APPLE_AMOUNT;
});

inputFps.addEventListener("change", (event) => {
  FPS = inputFps.value;
  startInterval();
});

inputGridSize.addEventListener("change", (event) => {
  let newGridSize = inputGridSize.value;
  game.appleManager.resetApples();
  scaleToGrid(game.snake, GRID_SIZE, newGridSize);
  GRID_SIZE = newGridSize;
  computeCellSize();
});

inputAppleAmount.addEventListener("change", (event) => {
  APPLE_AMOUNT = inputAppleAmount.value;
  game.appleManager.setAmount(APPLE_AMOUNT);
});
