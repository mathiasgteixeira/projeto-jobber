import { StatusType } from '@prisma/client';
import { prisma } from './service.service';

export interface MyServicesMetrics {
  created: number;
  inProgress: number;
  completed: number;
}

export const getMyServicesMetricsService = async (
  userId: string
): Promise<MyServicesMetrics> => {
  const [created, inProgress, completed] = await Promise.all([
    prisma.service.count({
      where: { creatorId: userId },
    }),
    prisma.service.count({
      where: {
        selectedUserId: userId,
        status: { in: [StatusType.IN_PROGRESS, StatusType.WAITING_APPROVAL] },
      },
    }),
    prisma.service.count({
      where: {
        status: StatusType.COMPLETED,
        OR: [{ creatorId: userId }, { selectedUserId: userId }],
      },
    }),
  ]);

  return { created, inProgress, completed };
};

export interface PublicUserServicesMetrics {
  completed: number;
}

export const getPublicUserServicesMetricsService = async (
  userId: string
): Promise<PublicUserServicesMetrics> => {
  const services = await prisma.service.findMany({
    where: {
      status: StatusType.COMPLETED,
      OR: [{ creatorId: userId }, { selectedUserId: userId }],
    },
    select: {
      id: true,
      creatorId: true,
      selectedUserId: true,
      reviews: { select: { reviewerId: true } },
    },
  });

  const hasReviewFromOtherParty = (
    service: (typeof services)[number]
  ): boolean => {
    const otherPartyId =
      service.creatorId === userId ? service.selectedUserId : service.creatorId;
    return service.reviews.some((review) => review.reviewerId === otherPartyId);
  };

  const completed = services.filter(hasReviewFromOtherParty).length;

  return { completed };
};
