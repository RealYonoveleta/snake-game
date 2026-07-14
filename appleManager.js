class AppleManager {
  constructor() {
    this.apples = [];
    this.amount = 1;
  }

  setAmount(amount) {
    this.amount = amount;
  }

  spawnApple(snake) {
    if (this.apples.length >= this.amount) return;

    let apple = new Apple();
    let collidesWithOthers = false;

    do {
      apple.setRdPos();
      collidesWithOthers = this.apples.some((a) => isSamePos(apple, a));
    } while (snake.collidesWith(apple) || collidesWithOthers);

    this.apples.push(apple);
  }

  spawnApples(snake) {
    do {
      this.spawnApple(snake);
    } while (this.apples.length < this.amount);
  }

  resetApples() {
    this.apples = [];
  }

  drawApples(cellSize) {
    this.apples.forEach((a) => a.draw(cellSize));
  }
}
