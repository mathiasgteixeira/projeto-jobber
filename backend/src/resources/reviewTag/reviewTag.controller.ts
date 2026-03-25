import { Request, Response } from 'express';
import { getAllReviewTags, getReviewTagById } from './reviewTag.service';
import { StatusCodes } from 'http-status-codes';
import { ApiResponse } from '../../types/ApiResponse';
import { ListReviewTagFilterDTO } from './reviewTag.dto';

const read = async (req: Request, res: Response) => {
  const { id } = req.params;

  const data = await getReviewTagById(id as string);

  res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(data, 'ReviewTag record retrieved succesfully.'));
};

const list = async (req: Request, res: Response) => {
  const filters = req.validated!.query as ListReviewTagFilterDTO;

  const data = await getAllReviewTags(filters);

  res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(data, 'ReviewTag records retrieved successfully.')
    );
};

export { list, read };
