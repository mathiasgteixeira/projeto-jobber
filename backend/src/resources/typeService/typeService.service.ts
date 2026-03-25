import { PrismaClient, type TypeService } from '@prisma/client';
import { EntityNotFoundError } from '../../errors/EntityNotFoundError';

const prisma = new PrismaClient();

const getById = async (id: string): Promise<TypeService> => {
  const typeService = await prisma.typeService.findUnique({
    where: { id },
  });

  if (!typeService) {
    throw new EntityNotFoundError('TypeService');
  }

  return typeService;
};

const getAll = async (): Promise<TypeService[]> => {
  return await prisma.typeService.findMany({
    orderBy: { name: 'asc' },
  });
};

export { getAll, getById };
