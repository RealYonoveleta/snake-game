const canvasContainer = document.getElementById("cv-container");
const canvas = document.getElementById("cv");
const ctx = canvas.getContext("2d");

let SIZE, CELL_SIZE;

function computeCellSize() {
  CELL_SIZE = SIZE / GRID_SIZE;
}

function resize() {
  const rect = canvasContainer.getBoundingClientRect();
  SIZE = Math.min(rect.width, rect.height);
  computeCellSize();

  canvas.width = SIZE;
  canvas.height = SIZE;
}

resize();
window.addEventListener("resize", resize);
