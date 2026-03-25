import { Router } from 'express';
import userController from './users.controller';
import { userSchema, updateUserSchema } from './users.schema';
import validate from '../../middlewares/validate';
import { isAuth } from '../../middlewares/isAuth';
import { uploadAvatarMiddleware } from '../../middlewares/uploadAvatar';

const router = Router();

router.get('/me', isAuth, userController.getMe);
router.get('/:id/reviews', userController.getReviewsReceived);
router.get('/:id', userController.getById);
router.put('/me', isAuth, validate(updateUserSchema), userController.updateMe);
router.post(
  '/me/avatar',
  isAuth,
  uploadAvatarMiddleware,
  userController.uploadAvatar
);
router.post('/', validate(userSchema), userController.create);

export default router;
