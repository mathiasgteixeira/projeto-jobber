import { PrismaClient, Prisma, ReviewRole } from '@prisma/client';
import { EntityNotFoundError } from '../../errors/EntityNotFoundError';
import {
  CreateReviewDTO,
  UpdateReviewDTO,
  ListReviewFilterDTO,
} from './review.dto';

import { assertValidReviewTags } from '../reviewTag/reviewTag.service';
import { ConflictError } from '../../errors/ConflictError';
import {
  getReviewRoleOrThrow,
  hasServiceEnded,
  isReviewOwner,
  getRevieweeId,
} from './review.helper';
import { getServiceByIdService } from '../service/service.service';
import { ForbiddenError } from '../../errors/ForbiddenError';
import {
  calculateUserRating,
  getUpdateUserRatingQuery,
} from '../rating/rating.service';

const prisma = new PrismaClient();

const reviewInclude = {
  reviewer: {
    select: {
      id: true,
      name: true,
      avatarUrl: true,
    },
  },
  service: {
    select: {
      id: true,
      title: true,
      status: true,
    },
  },
  tags: true,
} as const;

export type ReviewWithRelations = Prisma.ReviewGetPayload<{
  include: typeof reviewInclude;
}>;

const createReview = async (
  reviewerId: string,
  data: CreateReviewDTO
): Promise<ReviewWithRelations> => {
  const service = await prisma.service.findUnique({
    where: { id: data.serviceId },
  });

  if (!service) {
    throw new EntityNotFoundError('Service');
  }

  if (!hasServiceEnded(service)) {
    throw new ConflictError('Serviço não concluído', 'status');
  }

  const reviewerRole = getReviewRoleOrThrow(reviewerId, service);

  await assertValidReviewTags(data.tagIds, reviewerRole);

  const revieweeId = getRevieweeId(service, reviewerRole);

  const review = await prisma.$transaction(async (tx) => {
    const newReview = await tx.review.create({
      data: {
        reviewerId,
        serviceId: data.serviceId,
        stars: data.stars,
        tags: {
          connect: data.tagIds.map((id) => ({ id })),
        },
      },
      include: reviewInclude,
    });

    const { avg, count } = await calculateUserRating(revieweeId, data.stars, 1);

    await tx.user.update(getUpdateUserRatingQuery(revieweeId, avg, count));

    return newReview;
  });

  return review;
};

const getReviewById = async (id: string): Promise<ReviewWithRelations> => {
  const review = await prisma.review.findUnique({
    where: { id },
    include: reviewInclude,
  });

  if (!review) {
    throw new EntityNotFoundError('Review');
  }

  return review;
};

const getAllReviews = async (
  filters: ListReviewFilterDTO
): Promise<ReviewWithRelations[]> => {
  return prisma.review.findMany({
    where: {
      ...(filters.serviceId && { serviceId: filters.serviceId }),
      ...(filters.reviewerId && { reviewerId: filters.reviewerId }),
    },
    include: reviewInclude,
  });
};

const updateReview = async (
  id: string,
  data: UpdateReviewDTO,
  userId: string
): Promise<ReviewWithRelations> => {
  const { reviewerId, serviceId, stars } = await getReviewById(id);

  if (!isReviewOwner({ reviewerId }, userId)) {
    throw new ForbiddenError('Você não pode editar esta avaliação');
  }

  const { status, creatorId, selectedUserId } =
    await getServiceByIdService(serviceId);

  if (!hasServiceEnded({ status, selectedUserId })) {
    throw new ConflictError('Serviço não concluído', 'status');
  }

  const reviewerRole: ReviewRole = getReviewRoleOrThrow(reviewerId, {
    creatorId,
    selectedUserId,
  });

  const updateData: Prisma.ReviewUpdateInput = {};

  let starsDelta = 0;

  if (data.stars !== undefined) {
    updateData.stars = data.stars;
    starsDelta = data.stars - stars;
  }

  if (data.tagIds !== undefined) {
    await assertValidReviewTags(data.tagIds, reviewerRole);
    updateData.tags = {
      set: data.tagIds.map((id) => ({ id })),
    };
  }

  const review = await prisma.$transaction(async (tx) => {
    const updatedReview = await tx.review.update({
      where: { id },
      data: updateData,
      include: reviewInclude,
    });

    if (starsDelta !== 0) {
      const revieweeId = getRevieweeId(
        { creatorId, selectedUserId },
        reviewerRole
      );

      const { avg, count } = await calculateUserRating(
        revieweeId,
        starsDelta,
        0
      );

      await tx.user.update(getUpdateUserRatingQuery(revieweeId, avg, count));
    }

    return updatedReview;
  });

  return review;
};

const deleteReview = async (id: string, userId: string): Promise<void> => {
  const { reviewerId, serviceId, stars } = await getReviewById(id);

  if (!isReviewOwner({ reviewerId: reviewerId }, userId)) {
    throw new ForbiddenError('Você não pode deletar esta avaliação.');
  }

  const { creatorId, selectedUserId } = await getServiceByIdService(serviceId);

  const reviewerRole = getReviewRoleOrThrow(reviewerId, {
    creatorId,
    selectedUserId,
  });

  const revieweeId = getRevieweeId({ creatorId, selectedUserId }, reviewerRole);

  await prisma.$transaction(async (tx) => {
    const { avg, count } = await calculateUserRating(revieweeId, -stars, -1);

    await tx.review.delete({
      where: { id },
    });

    await tx.user.update(getUpdateUserRatingQuery(revieweeId, avg, count));
  });
};

const getReviewsByUserId = async (userId: string) => {
  return prisma.review.findMany({
    where: {
      reviewerId: userId,
    },
    include: reviewInclude,
    orderBy: {
      createdAt: 'desc',
    },
  });
};

export {
  createReview,
  getReviewById,
  getAllReviews,
  updateReview,
  deleteReview,
  getReviewsByUserId,
};
