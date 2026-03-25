import { Router } from 'express';
import { chatController } from './chat.controller';
import validate from '../../middlewares/validate';
import { ChatSchema } from './chat.schema';
import { isAuth } from '../../middlewares/isAuth';

const router = Router({ mergeParams: true });

router.post(
  '/',
  isAuth,
  validate(ChatSchema.createMessageSchema),
  chatController.createMessage
);

router.get('/', isAuth, chatController.listMessages);

export default router;
