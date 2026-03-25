import {
  Prisma,
  PrismaClient,
  ReviewRole,
  type ReviewTag,
} from '@prisma/client';
import { EntityNotFoundError } from '../../errors/EntityNotFoundError';
import { ListReviewTagFilterDTO } from './reviewTag.dto';

const prisma = new PrismaClient();

const getReviewTagById = async (id: string): Promise<ReviewTag> => {
  const reviewTag = await prisma.reviewTag.findUnique({
    where: { id },
  });

  if (!reviewTag) {
    throw new EntityNotFoundError('ReviewTag');
  }

  return reviewTag;
};

const getReviewTagsByIds = async (ids: string[]): Promise<ReviewTag[]> => {
  return await prisma.reviewTag.findMany({
    where: { id: { in: ids } },
  });
};

const getAllReviewTags = async (
  filters: ListReviewTagFilterDTO
): Promise<ReviewTag[]> => {
  const where: Prisma.ReviewTagWhereInput = {
    ...(filters.role && { role: { in: [filters.role, 'NEUTRAL'] } }),
    ...(filters.sentiment && { sentiment: filters.sentiment }),
  };

  return await prisma.reviewTag.findMany({
    where,
    orderBy: { name: 'asc' },
  });
};

const assertValidReviewTags = async (tagIds: string[], role: ReviewRole) => {
  if (tagIds.length === 0) return;

  const existingTags = await prisma.reviewTag.findMany({
    where: { id: { in: tagIds }, role: { in: ['NEUTRAL', role] } },
    select: { id: true },
  });

  if (existingTags.length !== tagIds.length) {
    throw new EntityNotFoundError('ReviewTag');
  }
};

export {
  getAllReviewTags,
  getReviewTagById,
  assertValidReviewTags,
  getReviewTagsByIds,
};
