export class Position {
  constructor(
    public x = 0,
    public y = 0,
  ) {}
}

export class Size {
  constructor(
    public width: number,
    public height: number,
  ) {}
}

export class Movement {
  constructor(
    public vx: number,
    public vy: number,
  ) {}
}

export class Lifetime {
  time: number = 0;
}
