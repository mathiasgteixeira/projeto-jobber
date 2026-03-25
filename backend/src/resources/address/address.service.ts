import { PrismaClient, Address } from '@prisma/client';
import { ConflictError } from '../../errors/ConflictError';
import { EntityNotFoundError } from '../../errors/EntityNotFoundError';

type CreateAddressDTO = Omit<
  Address,
  'id' | 'createdAt' | 'updatedAt' | 'userId'
>;

const prisma = new PrismaClient();
export const createAddressService = async (
  data: CreateAddressDTO,
  userId: string
): Promise<Address> => {
  const addressExists = await prisma.address.findUnique({
    where: { userId },
  });

  if (addressExists) {
    throw new ConflictError('Você já possui um endereço cadastrado.');
  }

  return prisma.address.create({
    data: {
      ...data,
      user: {
        connect: { id: userId },
      },
    },
  });
};

export const getAddressUserByIdService = async (userId: string) => {
  const address = await prisma.address.findUnique({
    where: { userId },
  });

  if (!address) {
    throw new EntityNotFoundError('Address not found');
  }

  return address;
};

type UpdateAddressDTO = Partial<Omit<CreateAddressDTO, 'userId'>>;

export const updateAddressUserService = async (
  userId: string,
  data: UpdateAddressDTO
) => {
  const address = await prisma.address.findUnique({
    where: { userId },
  });

  if (!address) {
    throw new EntityNotFoundError('Address not found');
  }

  return prisma.address.update({
    where: { id: address.id },
    data,
  });
};

export const deleteAddressByIdService = async (userId: string) => {
  const address = await prisma.address.findUnique({
    where: { userId },
  });

  if (!address) {
    throw new EntityNotFoundError('Address not found');
  }

  await prisma.address.delete({
    where: { id: address.id },
  });
};
