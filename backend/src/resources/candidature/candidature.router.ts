import { Router } from 'express';
import { candidatureController } from './candidature.controller';
import validate from '../../middlewares/validate';
import { CandidatureSchema } from './candidature.schema';
import { isAuth } from '../../middlewares/isAuth';

const router = Router();

router.post(
  '/',
  isAuth,
  validate(CandidatureSchema.createSchema),
  candidatureController.create
);
router.get('/:id', isAuth, candidatureController.read);
router.get(
  '/',
  isAuth,
  validate(CandidatureSchema.listSchema, 'query'),
  candidatureController.listMyCandidatures
);
router.patch(
  '/:id',
  isAuth,
  validate(CandidatureSchema.updateSchema),
  candidatureController.update
);
router.delete('/:id', isAuth, candidatureController.remove);

export default router;
