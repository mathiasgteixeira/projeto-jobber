import { Request, Response } from 'express';
import { getAll, getById } from './typeService.service';
import { EntityNotFoundError } from '../../errors/EntityNotFoundError';
import { StatusCodes } from 'http-status-codes';
import { ApiResponse } from '../../types/ApiResponse';

const read = async (req: Request, res: Response) => {
  const { id } = req.params;

  const data = await getById(id as string);

  res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(data, 'TypeService record retrieved succesfully.')
    );
};

const list = async (req: Request, res: Response) => {
  const data = await getAll();
  if (!data || data.length === 0) {
    throw new EntityNotFoundError('TypeService');
  }

  res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(data, 'TypeService records retrieved successfully.')
    );
};

export { list, read };
