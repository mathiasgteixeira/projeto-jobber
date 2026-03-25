import { Router } from 'express';
import authController from './auth.controller';
import validate from '../../middlewares/validate';
import { loginSchema } from './auth.schema';

const router = Router();

router.post('/login', validate(loginSchema), authController.login);
router.post('/logout', authController.logout);

export default router;
