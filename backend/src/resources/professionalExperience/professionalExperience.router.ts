import { Router } from 'express';
import * as controller from './professionalExperience.controller';
import { ProfessionalExperienceSchema } from './professionalExperience.schema';
import validate from '../../middlewares/validate';
import { isAuth } from '../../middlewares/isAuth';

const router = Router();

router.post(
  '/',
  isAuth,
  validate(ProfessionalExperienceSchema.create, 'body'),
  controller.create
);

router.get('/', isAuth, controller.list);

router.patch(
  '/:id',
  isAuth,
  validate(ProfessionalExperienceSchema.update, 'body'),
  controller.update
);

router.delete('/:id', isAuth, controller.remove);

export default router;
