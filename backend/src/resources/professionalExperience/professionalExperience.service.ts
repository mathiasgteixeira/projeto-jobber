import { PrismaClient, Prisma } from '@prisma/client';
import { EntityNotFoundError } from '../../errors/EntityNotFoundError';
import { ForbiddenError } from '../../errors/ForbiddenError';
import { UnprocessableEntityError } from '../../errors/UnprocessableEntityError';

const prisma = new PrismaClient();

type CreateExperienceDTO = Omit<
  Prisma.ProfessionalExperienceCreateInput,
  'user'
>;

type UpdateExperienceDTO = Prisma.ProfessionalExperienceUpdateInput;

export async function createExperience(
  userId: string,
  data: CreateExperienceDTO
) {
  return prisma.professionalExperience.create({
    data: {
      ...data,
      user: {
        connect: { id: userId },
      },
    },
  });
}

export async function getMyExperiences(userId: string) {
  return prisma.professionalExperience.findMany({
    where: { userId },
    orderBy: [{ isCurrent: 'desc' }, { startDate: 'desc' }],
  });
}

export async function updateExperience(
  userId: string,
  id: string,
  data: UpdateExperienceDTO
) {
  const experience = await prisma.professionalExperience.findUnique({
    where: { id },
  });

  if (!experience) {
    throw new EntityNotFoundError('ProfessionalExperience');
  }

  if (experience.userId !== userId) {
    throw new ForbiddenError('You cannot update this experience.');
  }

  const finalState = {
    ...experience,
    ...data,
  };

  if (finalState.isCurrent && finalState.endDate !== null) {
    throw new UnprocessableEntityError([
      {
        field: 'endDate',
        message: 'Current experience cannot have an endDate.',
      },
    ]);
  }

  if (!finalState.isCurrent && !finalState.endDate) {
    throw new UnprocessableEntityError([
      {
        field: 'endDate',
        message: 'Finished experience must have an endDate.',
      },
    ]);
  }

  if (
    finalState.endDate &&
    finalState.startDate &&
    finalState.endDate < finalState.startDate
  ) {
    throw new UnprocessableEntityError([
      {
        field: 'endDate',
        message: 'endDate cannot be earlier than startDate.',
      },
    ]);
  }

  return prisma.professionalExperience.update({
    where: { id },
    data,
  });
}

export async function deleteExperience(userId: string, id: string) {
  const experience = await prisma.professionalExperience.findUnique({
    where: { id },
  });

  if (!experience) {
    throw new EntityNotFoundError('ProfessionalExperience');
  }

  if (experience.userId !== userId) {
    throw new ForbiddenError('You cannot delete this experience.');
  }

  await prisma.professionalExperience.delete({
    where: { id },
  });
}
