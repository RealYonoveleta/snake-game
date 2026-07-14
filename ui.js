const scoreDisplay = document.querySelector("#score > .value");

function updateScore(score) {
  scoreDisplay.textContent = score;
}

function drawGrid() {
  for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
      let y = cellHeight * i;
      let x = cellWidth * j;
      ctx.strokeRect(x, y, cellWidth, cellHeight);
    }
  }
}

function clearScreen() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function drawBackground() {
  ctx.fillStyle = BGCOLOR;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function showLostScreen() {
  clearScreen();
  ctx.fillStyle = "black";
  ctx.fillText(
    "Oops, Score: " + score,
    canvas.width / 2 - 100,
    canvas.height / 2,
  );
}
