import { Decimal } from '@prisma/client/runtime/library';

export type RatingDTO = {
  avg: Decimal;
  count: number;
};
