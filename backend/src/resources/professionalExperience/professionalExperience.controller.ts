import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { Prisma } from '@prisma/client';
import * as service from './professionalExperience.service';
import { ApiResponse } from '../../types/ApiResponse';

type CreateExperienceDTO = Omit<
  Prisma.ProfessionalExperienceCreateInput,
  'user'
>;

type UpdateExperienceDTO = Prisma.ProfessionalExperienceUpdateInput;

export async function create(req: Request, res: Response) {
  const userId = req.session.userId as string;

  const data = req.validated?.body as CreateExperienceDTO;

  const experience = await service.createExperience(userId, data);

  return res
    .status(StatusCodes.CREATED)
    .json(ApiResponse.success(experience, 'Experience created successfully.'));
}

export async function list(req: Request, res: Response) {
  const userId = req.session.userId as string;

  const experiences = await service.getMyExperiences(userId);

  return res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(experiences, 'Experiences retrieved successfully.')
    );
}

export async function update(req: Request, res: Response) {
  const userId = req.session.userId as string;

  const id = req.params.id as string;

  const data = req.validated?.body as UpdateExperienceDTO;

  const updated = await service.updateExperience(userId, id, data);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(updated, 'Experience updated successfully.'));
}

export async function remove(req: Request, res: Response) {
  const userId = req.session.userId as string;

  const id = req.params.id as string;

  await service.deleteExperience(userId, id);

  return res.status(StatusCodes.NO_CONTENT).send();
}
