import { Decimal } from '@prisma/client/runtime/library';
import { RatingDTO } from './rating.dto';

type CalculationInput = RatingDTO & {
  starsDelta: number;
  countDelta: number;
};

export function arithmeticAverage(input: CalculationInput): RatingDTO {
  const total = input.avg.mul(input.count);
  const newTotal = total.add(input.starsDelta);
  const newCount = input.count + input.countDelta;

  return {
    avg: newCount === 0 ? new Decimal(0) : newTotal.div(newCount),
    count: newCount,
  };
}
