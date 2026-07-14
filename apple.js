class Apple {
  constructor() {
    this.pos = { x: 0, y: 0 };
  }

  setRdPos() {
    let rdPos = getRdPos();
    [this.pos.x, this.pos.y] = rdPos;
  }

  draw(cellSize) {
    ctx.fillStyle = APPLE_COLOR;
    ctx.fillRect(
      this.pos.x * cellSize,
      this.pos.y * cellSize,
      cellSize,
      cellSize,
    );
  }
}
