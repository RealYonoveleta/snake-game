const SNAKE_KEY_MAP = {
  ArrowUp: { x: 0, y: -1 },
  ArrowRight: { x: 1, y: 0 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
};

class Part {
  constructor(pos = { x: 0, y: 0 }, type = "body") {
    this.pos = pos;
    this.type = type;
  }

  draw(cellSize) {
    ctx.fillRect(
      this.pos.x * cellSize,
      this.pos.y * cellSize,
      cellSize,
      cellSize,
    );
  }
}

class Snake {
  constructor(colors) {
    this.body = [];
    this.speed = { x: 0, y: 0 };
    this.colors = colors;

    makeControllable(this);
  }

  spawn() {
    this.body = [];
    let rdPos = getRdPos();

    this.head = new Part({ x: rdPos[0], y: rdPos[1] }, "head");
    this.body = [this.head];
  }

  grow() {
    let tail = this.body[this.body.length - 1];
    this.body.push(new Part({ x: tail.pos.x, y: tail.pos.y }));
  }

  setSpeed(x, y) {
    Object.assign(this.speed, { x, y });
  }

  move() {
    if (this.speed.x == 0 && this.speed.y == 0) return;

    for (let i = this.body.length - 1; i >= 1; i--) {
      Object.assign(this.body[i].pos, this.body[i - 1].pos);
    }

    this.head.pos.x += this.speed.x;
    this.head.pos.y += this.speed.y;
  }

  draw(cellSize) {
    this.body.forEach((p) => {
      ctx.fillStyle = this.colors[p.type];
      p.draw(cellSize);
    });
  }

  headCollidesWith(object) {
    return isSamePos(this.head, object);
  }

  collidesWith(object) {
    return this.body.some((p) => isSamePos(p, object));
  }

  collidesWithItself() {
    for (let i = 1; i < this.body.length; i++) {
      if (this.headCollidesWith(this.body[i])) return true;
    }

    return false;
  }

  control(currentKey) {
    Object.assign(this.speed, SNAKE_KEY_MAP[currentKey]);
  }
}
