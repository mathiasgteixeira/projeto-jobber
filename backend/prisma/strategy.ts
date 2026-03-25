export interface RatingStrategy {
  calculate(
    oldAvg: number,
    oldCount: number,
    stars: number
  ): { avg: number; count: number };
}

export class ArithmeticRatingStrategy implements RatingStrategy {
  constructor() {}

  calculate(oldAvg: number, oldCount: number, stars: number) {
    const avg = (oldAvg * oldCount + stars) / (oldCount + 1);

    return {
      avg,
      count: oldCount + 1,
    };
  }
}

export class BayesianRatingStrategy implements RatingStrategy {
  constructor(
    private globalMean = 4,
    private smooth = 5
  ) {}

  calculate(oldAvg: number, oldCount: number, stars: number) {
    const avg =
      (oldAvg * oldCount + stars + this.globalMean * this.smooth) /
      (oldCount + 1 + this.smooth);

    return {
      avg,
      count: oldCount + 1,
    };
  }
}
