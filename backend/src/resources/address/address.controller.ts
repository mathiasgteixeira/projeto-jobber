import { Request, Response } from 'express';
import {
  createAddressService,
  deleteAddressByIdService,
  getAddressUserByIdService,
  updateAddressUserService,
} from './address.service';
import { StatusCodes } from 'http-status-codes';
import { ApiResponse } from '../../types/ApiResponse';
import { ErrorEnum } from '../../enums/error.enum';

export const createAddressController = async (req: Request, res: Response) => {
  const userId = req.session.userId;

  if (!userId) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json(
        ApiResponse.error(ErrorEnum.UNAUTHORIZED, 'User not authenticated')
      );
  }

  const address = await createAddressService(req.body, userId);

  return res
    .status(StatusCodes.CREATED)
    .json(ApiResponse.success(address, 'Address created successfully'));
};

export const getAddressUserByIdController = async (
  req: Request,
  res: Response
) => {
  const userId = req.session.userId;

  if (!userId) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json(
        ApiResponse.error(ErrorEnum.UNAUTHORIZED, 'User not authenticated')
      );
  }

  const address = await getAddressUserByIdService(userId);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(address, 'Address retrieved successfully'));
};

export const updateAddressByIdController = async (
  req: Request,
  res: Response
) => {
  const userId = req.session.userId;

  if (!userId) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json(
        ApiResponse.error(ErrorEnum.UNAUTHORIZED, 'User not authenticated')
      );
  }

  const updateAddress = await updateAddressUserService(userId, req.body);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(updateAddress, 'Address updated successfully'));
};

export const deleteAddressByIdController = async (
  req: Request,
  res: Response
) => {
  const userId = req.session.userId;

  if (!userId) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json(
        ApiResponse.error(ErrorEnum.UNAUTHORIZED, 'User not authenticated')
      );
  }

  await deleteAddressByIdService(userId);

  return res.status(StatusCodes.NO_CONTENT).send();
};
