import { Server, Socket } from 'socket.io';
import { chatService } from './chat.service';
import { ChatMessage, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface JoinChatData {
  serviceId: string;
  userId: string;
}

interface SendMessageData {
  serviceId: string;
  message: ChatMessage;
}

export function registerChatSocket(io: Server) {
  io.on('connection', (socket: Socket) => {
    socket.on('user_connected', async (userId: string) => {
      try {
        const activeServices = await prisma.service.findMany({
          where: {
            OR: [{ creatorId: userId }, { selectedUserId: userId }],
            status: {
              in: ['IN_PROGRESS', 'WAITING_APPROVAL'],
            },
          },
          select: { id: true },
        });

        activeServices.forEach((service) => {
          socket.join(service.id);
        });
      } catch (error) {
        console.error('Erro ao conectar usuário às salas:', error);
      }
    });

    socket.on('join_chat', async ({ serviceId, userId }: JoinChatData) => {
      try {
        await chatService.validateChatAccess(serviceId, userId);
        socket.join(serviceId);
      } catch (error: unknown) {
        const errorMessage =
          error instanceof Error ? error.message : 'Erro ao entrar no chat';
        socket.emit('chat_error', errorMessage);
      }
    });

    socket.on(
      'send_message',
      async ({ serviceId, message }: SendMessageData) => {
        socket.to(serviceId).emit('receive_message', message);
      }
    );

    socket.on('disconnect', () => {});
  });
}
