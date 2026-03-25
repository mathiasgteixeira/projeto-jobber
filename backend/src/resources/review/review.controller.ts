import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ApiResponse } from '../../types/ApiResponse';

import {
  createReview,
  getReviewById,
  getAllReviews,
  updateReview,
  deleteReview,
  getReviewsByUserId,
} from './review.service';

import {
  CreateReviewDTO,
  UpdateReviewDTO,
  ListReviewFilterDTO,
} from './review.dto';

const create = async (req: Request, res: Response) => {
  const reviewerId = req.session.userId;

  const data = req.validated!.body as CreateReviewDTO;

  const review = await createReview(reviewerId as string, data);

  res
    .status(StatusCodes.CREATED)
    .json(ApiResponse.success(review, 'Review criada com sucesso.'));
};

const read = async (req: Request, res: Response) => {
  const { id } = req.params;

  const review = await getReviewById(id as string);

  res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(review, 'Review encontrada.'));
};

const list = async (req: Request, res: Response) => {
  const filters = req.validated!.query as ListReviewFilterDTO;

  const reviews = await getAllReviews(filters);

  res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(reviews, 'Reviews encontradas.'));
};

const update = async (req: Request, res: Response) => {
  const { id } = req.params;

  const data = req.validated!.body as UpdateReviewDTO;

  const review = await updateReview(
    id as string,
    data,
    req.session.userId as string
  );

  res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(review, 'Review atualizada.'));
};

const remove = async (req: Request, res: Response) => {
  const { id } = req.params;

  await deleteReview(id as string, req.session.userId as string);

  res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(null, 'Review removida.'));
};

export const getReviewsByUserIdController = async (
  req: Request,
  res: Response
) => {
  const { userId } = req.params;

  const reviews = await getReviewsByUserId(userId as string);

  res.json(reviews);
};
export { create, read, list, update, remove };
