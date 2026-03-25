import { PrismaClient, StatusType } from '@prisma/client';
import { ForbiddenError } from '../../errors/ForbiddenError';
import { EntityNotFoundError } from '../../errors/EntityNotFoundError';

const prisma = new PrismaClient();

async function validateChatAccess(serviceId: string, userId: string) {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    include: {
      creator: { select: { id: true, name: true, avatarUrl: true } },
      selectedUser: { select: { id: true, name: true, avatarUrl: true } },
    },
  });

  if (!service) {
    throw new EntityNotFoundError('Service');
  }

  const allowedStatuses: StatusType[] = [
    StatusType.IN_PROGRESS,
    StatusType.WAITING_APPROVAL
    ];

  if (!allowedStatuses.includes(service.status)) {
    throw new ForbiddenError(
      'O Chat não está disponível para o status atual deste serviço.'
    );
  }

  if (userId !== service.creatorId && userId !== service.selectedUserId) {
    throw new ForbiddenError('Você não tem permissão para acessar este chat.');
  }

  return service;
}

async function createMessage(
  serviceId: string,
  senderId: string,
  content: string
) {
  await validateChatAccess(serviceId, senderId);

  const message = await prisma.chatMessage.create({
    data: {
      content,
      senderId,
      serviceId,
    },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          avatarUrl: true,
        },
      },
    },
  });

  return message;
}

async function listMessages(serviceId: string, userId: string) {
  await validateChatAccess(serviceId, userId);

  const messages = await prisma.chatMessage.findMany({
    where: { serviceId },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          avatarUrl: true,
        },
      },
    },
    orderBy: {
      createdAt: 'asc',
    },
  });

  return messages;
}

export const chatService = {
  createMessage,
  listMessages,
  validateChatAccess,
};
