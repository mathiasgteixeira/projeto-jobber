import { Router } from 'express';
import { list, read } from './typeService.controller';

const router = Router();

router.get('/', list);
router.get('/:id', read);

export default router;
