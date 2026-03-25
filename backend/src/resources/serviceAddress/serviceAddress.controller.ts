import { Request, Response } from 'express';
import {
  createServiceAddress,
  deleteServiceAddressById,
  getAddressServiceById,
  updateServiceAddressById,
} from './serviceAddress.service';
import { StatusCodes } from 'http-status-codes';
import { ApiResponse } from '../../types/ApiResponse';
import { ErrorEnum } from '../../enums/error.enum';

export const createServiceAddressController = async (
  req: Request,
  res: Response
) => {
  const userId = req.session.userId;
  const { serviceId, ...addressData } = req.body;

  if (!serviceId || typeof serviceId !== 'string') {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json(ApiResponse.error(ErrorEnum.BAD_REQUEST, 'Invalid serviceId'));
  }

  if (!userId) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json(
        ApiResponse.error(ErrorEnum.UNAUTHORIZED, 'User not authenticated')
      );
  }

  const address = await createServiceAddress(addressData, serviceId, userId);

  return res
    .status(StatusCodes.CREATED)
    .json(ApiResponse.success(address, 'Address created successfully'));
};

export const getServiceAddressByIdController = async (
  req: Request,
  res: Response
) => {
  const { serviceId } = req.params;

  if (!serviceId || typeof serviceId !== 'string') {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json(ApiResponse.error(ErrorEnum.BAD_REQUEST, 'Invalid serviceId'));
  }

  const address = await getAddressServiceById(serviceId);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(address, 'Address retrieved successfully'));
};

export const updateServiceAddressByIdController = async (
  req: Request,
  res: Response
) => {
  const userId = req.session.userId;
  const { serviceId } = req.params;

  if (!userId) {
    return res
      .status(StatusCodes.FORBIDDEN)
      .json(ApiResponse.error(ErrorEnum.FORBIDDEN, 'User not authenticated'));
  }

  if (!serviceId || typeof serviceId !== 'string') {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json(ApiResponse.error(ErrorEnum.BAD_REQUEST, 'Invalid serviceId'));
  }

  const address = await updateServiceAddressById(serviceId, userId, req.body);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(address, 'Address updated successfully'));
};

export const deleteServiceAddressByIdController = async (
  req: Request,
  res: Response
) => {
  const userId = req.session.userId;
  const { serviceId } = req.params;

  if (!userId) {
    return res
      .status(StatusCodes.FORBIDDEN)
      .json(ApiResponse.error(ErrorEnum.FORBIDDEN, 'User not authenticated'));
  }

  if (!serviceId || typeof serviceId !== 'string') {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json(ApiResponse.error(ErrorEnum.BAD_REQUEST, 'Invalid serviceId'));
  }

  await deleteServiceAddressById(serviceId, userId);

  return res.status(StatusCodes.NO_CONTENT).send();
};
