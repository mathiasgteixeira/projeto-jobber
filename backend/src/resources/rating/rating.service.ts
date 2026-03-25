import { EntityNotFoundError } from '../../errors/EntityNotFoundError';
import { getUserById } from '../users/users.service';
import { arithmeticAverage } from './rating.algorithm';
import { ConflictError } from '../../errors/ConflictError';
import { assertStarRange } from './rating.helper';
import { RatingDTO } from './rating.dto';
import { Prisma } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

export async function calculateUserRating(
  userId: string,
  starsDelta: number,
  countDelta: number
): Promise<RatingDTO> {
  if (!assertStarRange(Math.abs(starsDelta))) {
    throw new ConflictError(
      'O número de estrelas deve ser um inteiro entre 1 e 5.'
    );
  }

  const user = await getUserById(userId);

  if (!user) {
    throw new EntityNotFoundError('User');
  }

  const { avg, count } = arithmeticAverage({
    avg: user.avg_rating,
    count: user.rating_count,
    starsDelta,
    countDelta,
  });

  return { avg, count };
}

export function getUpdateUserRatingQuery(
  userId: string,
  avgRating: Decimal,
  ratingCount: number
): Prisma.UserUpdateArgs {
  return {
    where: {
      id: userId,
    },
    data: {
      avg_rating: avgRating,
      rating_count: ratingCount,
    },
  };
}
