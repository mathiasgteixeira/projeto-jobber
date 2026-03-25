import { Router } from 'express';
import validate from '../../middlewares/validate';
import { isAuth } from '../../middlewares/isAuth';
import {
  createServiceController,
  getAllServicesController,
  getMyServicesController,
  getMyServicesMetricsController,
  getPublicUserCompletedServicesController,
  getPublicUserServicesMetricsController,
  getServiceByIdController,
  updateServiceByIdController,
  deleteServiceByIdController,
  getServicesByTypeController,
  confirmFinishServiceByIdController,
} from './service.controller';
import {
  createServiceSchema,
  listServiceSchema,
  updateServiceSchema,
} from './service.schema';
import { candidatureController } from '../candidature/candidature.controller';
import { CandidatureSchema } from '../candidature/candidature.schema';
import chatRouter from '../chat/chat.router';

const router = Router();

router.post(
  '/',
  isAuth,
  validate(createServiceSchema),
  createServiceController
);
router.get('/', validate(listServiceSchema, 'query'), getAllServicesController);
router.get('/user/me/metrics', isAuth, getMyServicesMetricsController);
router.get('/user/:userId/metrics', getPublicUserServicesMetricsController);
router.get('/user/:userId/completed', getPublicUserCompletedServicesController);
router.get('/user/me', isAuth, getMyServicesController);
router.get('/type/:type', isAuth, getServicesByTypeController);
router.get('/:id', isAuth, getServiceByIdController);
router.put(
  '/:id',
  isAuth,
  validate(updateServiceSchema),
  updateServiceByIdController
);
router.delete('/:id', isAuth, deleteServiceByIdController);
router.get(
  '/:id/candidatures',
  isAuth,
  validate(CandidatureSchema.listSchema, 'query'),
  candidatureController.listServiceCandidatures
);

router.use('/:id/chat', chatRouter);

router.patch('/:id/confirm-finish', isAuth, confirmFinishServiceByIdController);

export default router;
