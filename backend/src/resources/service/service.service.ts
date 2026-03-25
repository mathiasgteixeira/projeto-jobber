import {
  CandidatureStatus,
  Prisma,
  PrismaClient,
  Service,
  StatusType,
} from '@prisma/client';
import { EntityNotFoundError } from '../../errors/EntityNotFoundError';
import { ForbiddenError } from '../../errors/ForbiddenError';
import { ServiceRole } from '../../types/service';
import { getById } from '../typeService/typeService.service';
import { ListServiceFiltersDTO } from './service.dto';
import { ConflictError } from '../../errors/ConflictError';

type CreateServiceDTO = Omit<
  Service,
  | 'id'
  | 'createdAt'
  | 'updatedAt'
  | 'creatorId'
  | 'typeServiceId'
  | 'selectedUserId'
>;

export const prisma = new PrismaClient();
export const createServiceService = async (
  data: CreateServiceDTO & {
    creatorId: string;
    typeServiceId: string;
  }
) => {
  const { creatorId, typeServiceId, ...serviceData } = data;

  await getById(typeServiceId);

  return prisma.service.create({
    data: {
      ...serviceData,
      creator: {
        connect: { id: creatorId },
      },
      typeService: {
        connect: { id: typeServiceId },
      },
    },
  });
};

const serviceInclude = {
  creator: {
    select: {
      id: true,
      name: true,
      avatarUrl: true,
      createdAt: true,
      avg_rating: true,
      rating_count: true,
      _count: { select: { servicesCreated: true } },
    },
  },
  selectedUser: {
    select: {
      id: true,
      name: true,
      avatarUrl: true,
    },
  },
  typeService: true,
  address: true,
  candidatures: {
    include: {
      user: {
        select: {
          id: true,
          name: true,
          avatarUrl: true,
          avg_rating: true,
          rating_count: true,
        },
      },
    },
  },
  reviews: {
    include: {
      reviewer: {
        select: { id: true, name: true, avatarUrl: true },
      },
      tags: true,
    },
  },
} as const;

const MY_SERVICES_AS_CANDIDATE_STATUSES: StatusType[] = [StatusType.OPEN];

export const getMyServicesService = async (userId: string) => {
  const services = await prisma.service.findMany({
    where: {
      OR: [
        { creatorId: userId },
        { selectedUserId: userId },
        {
          candidatures: { some: { userId } },
          status: { in: MY_SERVICES_AS_CANDIDATE_STATUSES },
        },
        {
          candidatures: {
            some: { userId, status: CandidatureStatus.REJECTED },
          },
        },
      ],
    },
    include: serviceInclude,
    orderBy: { createdAt: 'desc' },
  });

  return services.map((service) => {
    if (service.creatorId === userId) {
      return { ...service, myRole: ServiceRole.CREATOR };
    }

    const userCandidature = service.candidatures.find(
      (c) => c.userId === userId
    );
    if (userCandidature?.status === CandidatureStatus.REJECTED) {
      return { ...service, myRole: ServiceRole.REJECTED };
    }

    return { ...service, myRole: ServiceRole.JOBBER };
  });
};

export const getPublicUserCompletedServicesService = async (userId: string) => {
  const services = await prisma.service.findMany({
    where: {
      status: StatusType.COMPLETED,
      OR: [{ creatorId: userId }, { selectedUserId: userId }],
    },
    include: serviceInclude,
    orderBy: { createdAt: 'desc' },
  });
  return services.map((service) => ({
    ...service,
    myRole:
      service.creatorId === userId ? ServiceRole.CREATOR : ServiceRole.JOBBER,
  }));
};

export const getAllServicesService = async (filters: ListServiceFiltersDTO) => {
  const page = Number(filters.page) || 1;
  const limit = Number(filters.limit) || 10;

  const skip = (page - 1) * limit;

  const where: Prisma.ServiceWhereInput = {
    ...(filters.search && {
      OR: [
        { title: { contains: filters.search } },
        { description: { contains: filters.search } },
      ],
    }),
    ...(filters.status && { status: filters.status }),
    ...(filters.typeServiceId && { typeServiceId: filters.typeServiceId }),
    ...(filters.isRemote !== undefined && { isRemote: filters.isRemote }),
    ...(filters.price && { price: filters.price }),
    ...(filters.startDate && { startDate: filters.startDate }),
    ...(filters.endDate !== undefined && { endDate: filters.endDate }),
    ...(filters.state !== undefined && { address: { state: filters.state } }),
  };

  return prisma.service.findMany({
    where,
    include: serviceInclude,
    orderBy: { createdAt: 'desc' },
    skip,
    take: limit,
  });
};

export const getServiceByIdService = async (id: string) => {
  const service = await prisma.service.findUnique({
    where: { id },
    include: serviceInclude,
  });

  if (!service) {
    throw new EntityNotFoundError('Service');
  }

  return service;
};

type UpdateServiceDTO = Partial<
  Omit<
    Service,
    | 'id'
    | 'createdAt'
    | 'updatedAt'
    | 'creatorId'
    | 'typeServiceId'
    | 'selectedUserId'
  >
> & {
  typeServiceId?: string;
};

export const updateServiceByIdService = async (
  id: string,
  userId: string,
  data: UpdateServiceDTO
) => {
  const { typeServiceId, ...serviceData } = data;

  const service = await getServiceByIdService(id);

  if (service.creatorId !== userId) {
    throw new ForbiddenError('Only the creator can update this service');
  }

  if (typeServiceId) {
    await getById(typeServiceId);
  }

  return prisma.service.update({
    where: { id },
    data: {
      ...serviceData,
      ...(typeServiceId && {
        typeService: { connect: { id: typeServiceId } },
      }),
    },
  });
};

export const deleteServiceByIdService = async (id: string, userId: string) => {
  const service = await getServiceByIdService(id);

  if (!service) {
    throw new ForbiddenError('Service not found');
  }

  if (service.creatorId !== userId) {
    throw new ForbiddenError('Only the creator can delete this service');
  }

  const blockedStatus = ['IN_PROGRESS', 'WAITING_APPROVAL', 'COMPLETED'];

  if (blockedStatus.includes(service.status)) {
    throw new ConflictError(
      'Service cannot be deleted while in progress or finished'
    );
  }

  return prisma.service.delete({
    where: { id },
  });
};

export const getServicesByTypeService = async (typeName: string) => {
  return prisma.service.findMany({
    where: {
      typeService: {
        name: {
          contains: typeName,
        },
      },
      status: 'OPEN',
    },
    include: {
      typeService: true,
      creator: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};

export const confirmFinishServiceByIdService = async ({
  serviceId,
  userId,
}: {
  serviceId: string;
  userId: string;
}) => {
  const service = await getServiceByIdService(serviceId);

  const canConfirmFinish =
    service.status === StatusType.IN_PROGRESS ||
    service.status === StatusType.WAITING_APPROVAL;

  if (!canConfirmFinish)
    throw new ConflictError('Service is not in progress or awaiting approval');

  const userIdStr = String(userId);

  const isContractor = service.creatorId === userIdStr;
  const isJobber =
    service.selectedUserId != null && service.selectedUserId === userIdStr;

  if (!isContractor && !isJobber)
    throw new ForbiddenError(
      'Only the jobber or the contractor can confirm service completion.'
    );

  const now = new Date();
  const otherAlreadyConfirmed = isContractor
    ? Boolean(service.jobberFinishedAt)
    : Boolean(service.contractorFinishedAt);

  const data: Prisma.ServiceUpdateInput = isContractor
    ? { contractorFinishedAt: now }
    : { jobberFinishedAt: now };

  if (otherAlreadyConfirmed) {
    data.status = StatusType.COMPLETED;
    data.completedAt = now;
  } else if (isJobber) data.status = StatusType.WAITING_APPROVAL;

  const updated = await prisma.service.update({
    where: { id: serviceId },
    data,
    include: serviceInclude,
  });

  return updated;
};
