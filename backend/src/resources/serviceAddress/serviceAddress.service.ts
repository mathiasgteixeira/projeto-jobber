import { PrismaClient, ServiceAddress } from '@prisma/client';
import { ConflictError } from '../../errors/ConflictError';
import { EntityNotFoundError } from '../../errors/EntityNotFoundError';
import { ForbiddenError } from '../../errors/ForbiddenError';

const prisma = new PrismaClient();

type CreateAddressDTO = Omit<
  ServiceAddress,
  'id' | 'createdAt' | 'updatedAt' | 'serviceId'
>;

type UpdateAddressDTO = Partial<Omit<CreateAddressDTO, 'serviceId'>>;

export const createServiceAddress = async (
  data: CreateAddressDTO,
  serviceId: string,
  userId: string
): Promise<ServiceAddress> => {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    select: {
      isRemote: true,
      creatorId: true,
    },
  });

  if (!service) {
    throw new EntityNotFoundError('Service');
  }

  if (service.creatorId !== userId) {
    throw new ForbiddenError('Not allowed');
  }

  if (service.isRemote) {
    throw new ConflictError('Serviços remotos não requerem endereço.');
  }

  const addressExists = await prisma.serviceAddress.findUnique({
    where: { serviceId },
  });

  if (addressExists) {
    throw new ConflictError('Este serviço já possui um endereço cadastrado.');
  }

  return prisma.serviceAddress.create({
    data: {
      ...data,
      service: {
        connect: { id: serviceId },
      },
    },
  });
};

export const getAddressServiceById = async (serviceId: string) => {
  const address = await prisma.serviceAddress.findUnique({
    where: { serviceId },
  });

  if (!address) {
    throw new EntityNotFoundError('Address not found');
  }

  return address;
};

export const updateServiceAddressById = async (
  serviceId: string,
  userId: string,
  data: UpdateAddressDTO
) => {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
  });

  if (!service || service.creatorId !== userId) {
    throw new ForbiddenError('Not allowed');
  }

  const address = await prisma.serviceAddress.findUnique({
    where: { serviceId },
  });

  if (!address) {
    throw new EntityNotFoundError('Address not found');
  }

  return prisma.serviceAddress.update({
    where: { id: address.id },
    data,
  });
};

export const deleteServiceAddressById = async (
  serviceId: string,
  userId: string
) => {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
  });

  if (!service || service.creatorId !== userId) {
    throw new ForbiddenError('Not allowed');
  }

  const address = await prisma.serviceAddress.findUnique({
    where: { serviceId },
  });

  if (!address) {
    throw new EntityNotFoundError('Address not found');
  }

  await prisma.serviceAddress.delete({
    where: { id: address.id },
  });
};
