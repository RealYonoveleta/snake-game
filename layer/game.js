class Game {
  constructor() {
    this.reset();
  }

  start() {
    this.snake.spawn();
    this.appleManager.spawnApples(this.snake);
  }

  reset() {
    this.lost = false;
    this.score = 0;
    this.snake = new Snake(SNAKE_COLORS);
    this.appleManager = new AppleManager();
  }

  _eatCheck() {
    for (let i = this.appleManager.apples.length - 1; i >= 0; i--) {
      if (this.snake.headCollidesWith(this.appleManager.apples[i])) {
        this.appleManager.apples.splice(i, 1);
        this.snake.grow();
        this.score++;
      }
    }
  }

  _isSnakeOut() {
    const { x, y } = this.snake.head.pos;
    return x < 0 || x >= GRID_SIZE || y < 0 || y >= GRID_SIZE;
  }

  update() {
    this.appleManager.spawnApples(this.snake);
    this.snake.move();

    if (this._isSnakeOut() || this.snake.collidesWithItself()) {
      this.lost = true;
    }

    this._eatCheck();
  }

  draw(cellSize) {
    this.snake.draw(cellSize);
    this.appleManager.drawApples(cellSize);
  }

  isLost() {
    return this.lost;
  }
}
