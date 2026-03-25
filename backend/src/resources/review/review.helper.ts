import { Review, ReviewRole, Service, StatusType } from '@prisma/client';
import { ForbiddenError } from '../../errors/ForbiddenError';

export function getReviewRoleOrThrow(
  userId: string,
  service: Pick<Service, 'creatorId' | 'selectedUserId'>
): Exclude<ReviewRole, 'NEUTRAL'> {
  if (userId === service.selectedUserId) {
    return 'JOBBER';
  } else if (userId === service.creatorId) {
    return 'CONTRACTOR';
  }

  throw new ForbiddenError('Você não pode avaliar este serviço.');
}

export function hasServiceEnded(
  service: Pick<Service, 'status' | 'selectedUserId'>
): boolean {
  return (
    service.selectedUserId !== null && service.status === StatusType.COMPLETED
  );
}

export function isReviewOwner(
  review: Pick<Review, 'reviewerId'>,
  userId: string
): boolean {
  return review.reviewerId === userId;
}

export function getRevieweeId(
  service: Pick<Service, 'creatorId' | 'selectedUserId'>,
  reviewerRole: Exclude<ReviewRole, 'NEUTRAL'>
): string {
  switch (reviewerRole) {
    case 'JOBBER':
      return service.creatorId;
    case 'CONTRACTOR':
      return service.selectedUserId!;
  }
}
