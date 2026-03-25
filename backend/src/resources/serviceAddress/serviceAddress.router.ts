import { Router } from 'express';
import { isAuth } from '../../middlewares/isAuth';
import validate from '../../middlewares/validate';
import * as serviceAddressController from './serviceAddress.controller';
import serviceAddressSchema from './serviceAddress.schema';

const router = Router();

router.post(
  '/',
  isAuth,
  validate(serviceAddressSchema),
  serviceAddressController.createServiceAddressController
);

router.get(
  '/:serviceId',
  isAuth,
  serviceAddressController.getServiceAddressByIdController
);

router.put(
  '/:serviceId',
  isAuth,
  serviceAddressController.updateServiceAddressByIdController
);

router.delete(
  '/:serviceId',
  isAuth,
  serviceAddressController.deleteServiceAddressByIdController
);

export default router;
