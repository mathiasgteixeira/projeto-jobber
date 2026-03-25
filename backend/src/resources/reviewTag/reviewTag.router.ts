import { Router } from 'express';
import { list, read } from './reviewTag.controller';
import validate from '../../middlewares/validate';
import { reviewTagListSchema } from './reviewTag.schema';
import { isAuth } from '../../middlewares/isAuth';

const router = Router();

router.get('/', isAuth, validate(reviewTagListSchema, 'query'), list);
router.get('/:id', isAuth, read);

export default router;
