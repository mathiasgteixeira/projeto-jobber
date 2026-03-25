import { Router } from 'express';

import {
  create,
  read,
  list,
  update,
  remove,
  getReviewsByUserIdController,
} from './review.controller';

import validate from '../../middlewares/validate';
import { isAuth } from '../../middlewares/isAuth';

import {
  reviewCreateSchema,
  reviewUpdateSchema,
  reviewListSchema,
} from './review.schema';

const router = Router();

router.post('/', isAuth, validate(reviewCreateSchema), create);

router.get('/', isAuth, validate(reviewListSchema, 'query'), list);

router.get('/user/:userId', isAuth, getReviewsByUserIdController);

router.get('/:id', isAuth, read);

router.put('/:id', isAuth, validate(reviewUpdateSchema), update);

router.delete('/:id', isAuth, remove);

export default router;
