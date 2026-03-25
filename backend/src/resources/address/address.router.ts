import { Router } from 'express';
import * as addressController from './address.controller';
import addressSchema from './address.schema';
import validate from '../../middlewares/validate';
import { isAuth } from '../../middlewares/isAuth';

const router = Router();

router.post(
  '/',
  isAuth,
  validate(addressSchema),
  addressController.createAddressController
);
router.get('/', isAuth, addressController.getAddressUserByIdController);
router.put('/', isAuth, addressController.updateAddressByIdController);
router.delete('/', isAuth, addressController.deleteAddressByIdController);

export default router;
