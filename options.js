const inputFps = document.getElementById("fps");
const inputGridSize = document.getElementById("grid-size");
const inputAppleAmount = document.getElementById("num-apples");
const inputAppleColor = document.getElementById("apple-color");
const inputSnakeColor = document.getElementById("snake-color");
const inputSnakeHeadColor = document.getElementById("snake-head-color");
const inputBgColor = document.getElementById("bg-color");

document.addEventListener("DOMContentLoaded", (event) => {
  inputFps.value = FPS;
  inputGridSize.value = GRID_SIZE;
  inputAppleAmount.value = APPLE_AMOUNT;
  inputBgColor.value = BGCOLOR;
  inputAppleColor.value = APPLE_COLOR;
  inputSnakeColor.value = SNAKE_COLORS.body;
  inputSnakeHeadColor.value = SNAKE_COLORS.head;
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

inputBgColor.addEventListener("change", (event) => {
  BGCOLOR = inputBgColor.value;
});

inputAppleColor.addEventListener("change", (event) => {
  APPLE_COLOR = inputAppleColor.value;
});

inputSnakeColor.addEventListener("change", (event) => {
  SNAKE_COLORS.body = inputSnakeColor.value;
});

inputSnakeHeadColor.addEventListener("change", (event) => {
  SNAKE_COLORS.head = inputSnakeHeadColor.value;
});
