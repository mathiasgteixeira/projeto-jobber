import {
  Prisma,
  PrismaClient,
  CandidatureStatus,
  StatusType,
} from '@prisma/client';
import { EntityNotFoundError } from '../../errors/EntityNotFoundError';
import { ConflictError } from '../../errors/ConflictError';
import {
  CandidatureAlreadyEvaluatedError,
  CannotDeleteCandidatureServiceInProgress,
  CreatorCannotCandidateError,
  ProposedCompletionAfterServiceDeadlineError,
} from './candidature.error';
import { ServiceNotOpenError } from '../service/service.error';
import {
  CreateCandidatureDTO,
  ListCandidaturesDTO,
  UpdateCandidatureNegotiationDTO,
  UpdateCandidatureStatusDTO,
} from './candidature.dto';
import { getServiceByIdService } from '../service/service.service';

const prisma = new PrismaClient();

async function getCandidatureById(id: string) {
  const candidature = await prisma.candidature.findUnique({
    where: { id },
    include: {
      user: true,
      service: true,
    },
  });

  if (!candidature) {
    throw new EntityNotFoundError('Candidature');
  }

  return candidature;
}

async function createCandidature(dto: CreateCandidatureDTO) {
  const service = await getServiceByIdService(dto.serviceId);

  if (!service) {
    throw new EntityNotFoundError('Service');
  }

  if (service.creatorId === dto.userId) {
    throw new CreatorCannotCandidateError();
  }

  if (service.status !== StatusType.OPEN) {
    throw new ServiceNotOpenError(service.status);
  }

  const existingCandidature = await prisma.candidature.findUnique({
    where: {
      userId_serviceId: {
        userId: dto.userId,
        serviceId: dto.serviceId,
      },
    },
  });

  if (existingCandidature) {
    throw new ConflictError('Você já se candidatou a este serviço.');
  }

  const getProposedCompletionDate = (
    proposedCompletionDate: string | Date | null
  ) => {
    if (!proposedCompletionDate) return null;

    if (typeof proposedCompletionDate === 'string')
      return new Date(proposedCompletionDate);

    return proposedCompletionDate;
  };

  const proposedCompletionDate = getProposedCompletionDate(
    dto.proposedCompletionDate
  );

  if (
    service.endDate &&
    proposedCompletionDate &&
    proposedCompletionDate > service.endDate
  ) {
    throw new ProposedCompletionAfterServiceDeadlineError(
      proposedCompletionDate,
      service.endDate
    );
  }

  const candidature = await prisma.candidature.create({
    data: {
      userId: dto.userId,
      serviceId: dto.serviceId,
      proposedPrice: dto.proposedPrice,
      status: CandidatureStatus.PENDING,
      proposedCompletionDate,
    } as Prisma.CandidatureUncheckedCreateInput,
  });

  return candidature;
}

async function updateCandidatureStatus(dto: UpdateCandidatureStatusDTO) {
  const { id, status } = dto;

  const candidature = await getCandidatureById(id);

  if (candidature.service.status !== StatusType.OPEN) {
    throw new ServiceNotOpenError(candidature.service.status);
  }

  if (candidature.status !== CandidatureStatus.PENDING) {
    throw new CandidatureAlreadyEvaluatedError(candidature.status);
  }

  if (status !== CandidatureStatus.SELECTED) {
    return prisma.candidature.update({
      where: { id },
      data: { status },
    });
  }

  return prisma.$transaction(async (tx) => {
    const alreadySelected = await tx.candidature.findFirst({
      where: {
        serviceId: candidature.serviceId,
        status: CandidatureStatus.SELECTED,
      },
    });

    if (alreadySelected) {
      throw new ConflictError(
        'Já existe uma candidatura selecionada para este serviço.'
      );
    }

    const selectedCandidature = await tx.candidature.update({
      where: { id },
      data: { status: CandidatureStatus.SELECTED },
    });

    await tx.candidature.updateMany({
      where: {
        serviceId: candidature.serviceId,
        id: { not: id },
        status: CandidatureStatus.PENDING,
      },
      data: { status: CandidatureStatus.REJECTED },
    });

    await tx.service.update({
      where: { id: candidature.serviceId },
      data: {
        status: StatusType.IN_PROGRESS,
        price: candidature.proposedPrice,
        selectedUser: {
          connect: { id: candidature.userId },
        },
      },
    });

    return selectedCandidature;
  });
}

async function updateCandidatureNegotiation(
  dto: UpdateCandidatureNegotiationDTO
) {
  const { id, proposedPrice, proposedCompletionDate } = dto;

  const candidatureStatus = await getCandidatureStatus(id);

  if (candidatureStatus !== CandidatureStatus.PENDING) {
    throw new CandidatureAlreadyEvaluatedError(candidatureStatus);
  }

  const data = {
    ...(proposedPrice !== undefined && { proposedPrice }),
    ...(proposedCompletionDate !== undefined && { proposedCompletionDate }),
  };

  return await prisma.candidature.update({
    where: { id },
    data,
  });
}

async function getCandidatures(dto: ListCandidaturesDTO) {
  const where = Object.fromEntries(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    Object.entries(dto).filter(([_, value]) => value != null)
  );

  return prisma.candidature.findMany({
    where,
  });
}

async function getCandidatureOwnerId(id: string) {
  const candidature = await prisma.candidature.findUnique({
    where: { id },
    select: { userId: true },
  });

  if (!candidature) {
    throw new EntityNotFoundError('Candidature');
  }

  return candidature.userId;
}

async function getServiceCreatorIdByCandidatureId(candidatureId: string) {
  const candidature = await getCandidatureById(candidatureId);
  return candidature.service.creatorId;
}

async function getCandidatureStatus(id: string) {
  const candidature = await prisma.candidature.findUnique({
    where: { id },
    select: { status: true }, // only status
  });

  if (!candidature) {
    throw new EntityNotFoundError('Candidature');
  }

  return candidature.status;
}

async function deleteCandidature(id: string) {
  const candidature = await getCandidatureById(id);

  if (
    candidature.status === CandidatureStatus.SELECTED &&
    candidature.service.status === StatusType.IN_PROGRESS
  ) {
    throw new CannotDeleteCandidatureServiceInProgress();
  }

  return await prisma.candidature.delete({
    where: { id },
  });
}

export const candidatureService = {
  getCandidatureById,
  getCandidatures,
  createCandidature,
  updateCandidatureStatus,
  updateCandidatureNegotiation,
  getCandidatureOwnerId,
  getCandidatureStatus,
  getServiceCreatorIdByCandidatureId,
  deleteCandidature,
};
