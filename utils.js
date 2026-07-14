function isSamePos(a, b) {
  return a.pos.x === b.pos.x && a.pos.y === b.pos.y;
}

function getRdPos() {
  return [
    Math.floor(Math.random() * GRID_SIZE),
    Math.floor(Math.random() * GRID_SIZE),
  ];
}

function scaleToGrid(snake, oldGridSize, newGridSize) {
  const factor = newGridSize / oldGridSize;
  snake.body.forEach((p) => {
    p.pos.x = Math.round(p.pos.x * factor);
    p.pos.y = Math.round(p.pos.y * factor);
  });
}
