import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { candidatureService } from './candidature.service';
import { ApiResponse } from '../../types/ApiResponse';
import { CandidatureStatus } from '@prisma/client';
import {
  CreateCandidatureDTO,
  ListCandidaturesDTO,
  UpdateCandidatureNegotiationDTO,
  UpdateCandidatureStatusDTO,
} from './candidature.dto';
import { ForbiddenError } from '../../errors/ForbiddenError';

const create = async (req: Request, res: Response) => {
  const dto: CreateCandidatureDTO = {
    ...req.body,
    userId: req.session.userId as string,
  };

  const newCandidature = await candidatureService.createCandidature(dto);

  res
    .status(StatusCodes.CREATED)
    .json(
      ApiResponse.success(newCandidature, 'Candidature created successfully.')
    );
};

const read = async (req: Request, res: Response) => {
  const { id } = req.params;

  const candidature = await candidatureService.getCandidatureById(id as string);

  return res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(candidature, 'Candidature retrieved successfully.')
    );
};

const listMyCandidatures = async (req: Request, res: Response) => {
  const { status } = req.query;

  const filters: ListCandidaturesDTO = {
    userId: req.session.userId as string,
    ...(status && { status: status as CandidatureStatus }),
  };

  const candidatures = await candidatureService.getCandidatures(filters);

  return res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(
        candidatures,
        'My candidatures retrieved successfully.'
      )
    );
};

import { getServiceByIdService } from '../service/service.service';

const listServiceCandidatures = async (req: Request, res: Response) => {
  const { id: serviceId } = req.params;
  const { status } = req.query;
  const userId = req.session.userId as string;

  const service = await getServiceByIdService(serviceId as string);

  if (service.creatorId === userId) {
    const filters: ListCandidaturesDTO = {
      serviceId: serviceId as string,
      ...(status && { status: status as CandidatureStatus }),
    };

    const candidatures = await candidatureService.getCandidatures(filters);

    return res
      .status(StatusCodes.OK)
      .json(
        ApiResponse.success(
          candidatures,
          'Service candidatures retrieved successfully.'
        )
      );
  }

  const filters: ListCandidaturesDTO = {
    serviceId: serviceId as string,
    userId,
    ...(status && { status: status as CandidatureStatus }),
  };

  const candidatures = await candidatureService.getCandidatures(filters);

  return res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(
        candidatures,
        'Service candidatures retrieved successfully.'
      )
    );
};

const update = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { proposedPrice, proposedCompletionDate, status } = req.body;
  const { userId } = req.session;

  let updatedCandidature = null;

  if (status) {
    if (
      userId !==
      (await candidatureService.getServiceCreatorIdByCandidatureId(
        id as string
      ))
    ) {
      throw new ForbiddenError(
        'Only the service creator can update this candidature status'
      );
    }

    const dto: UpdateCandidatureStatusDTO = {
      id: id as string,
      status: status as Exclude<CandidatureStatus, 'PENDING'>,
    };

    updatedCandidature = await candidatureService.updateCandidatureStatus(dto);
  } else {
    if (
      userId !== (await candidatureService.getCandidatureOwnerId(id as string))
    ) {
      throw new ForbiddenError(
        'Only the candidate can update this negotiation.'
      );
    }

    const dto: UpdateCandidatureNegotiationDTO = {
      id: id as string,
      proposedCompletionDate: proposedCompletionDate as Date,
      proposedPrice: proposedPrice as number,
    };
    updatedCandidature =
      await candidatureService.updateCandidatureNegotiation(dto);
  }

  return res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(
        updatedCandidature,
        'Candidature updated successfully.'
      )
    );
};

const remove = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { userId } = req.session;

  const candidatureOwnerId = await candidatureService.getCandidatureOwnerId(
    id as string
  );

  if (userId !== candidatureOwnerId) {
    throw new ForbiddenError('Only the owner can delete this candidature.');
  }

  await candidatureService.deleteCandidature(id as string);

  return res.status(StatusCodes.NO_CONTENT).json();
};

export const candidatureController = {
  create,
  read,
  update,
  listMyCandidatures,
  listServiceCandidatures,
  remove,
};
