import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { chatService } from './chat.service';
import { ApiResponse } from '../../types/ApiResponse';

const createMessage = async (req: Request, res: Response) => {
  const { id: serviceId } = req.params;
  const { content } = req.body;
  const senderId = req.session.userId as string;

  const message = await chatService.createMessage(
    serviceId as string,
    senderId,
    content
  );

  return res
    .status(StatusCodes.CREATED)
    .json(ApiResponse.success(message, 'Mensagem enviada com sucesso!.'));
};

const listMessages = async (req: Request, res: Response) => {
  const { id: serviceId } = req.params;
  const userId = req.session.userId as string;

  const messages = await chatService.listMessages(serviceId as string, userId);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(messages, 'Mensagem recuperada com sucesso!'));
};

export const chatController = {
  createMessage,
  listMessages,
};
