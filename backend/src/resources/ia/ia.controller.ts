import { Request, Response } from 'express';
import {
  generateResumeSummaryIa,
  generateResumeTitleIa,
  generateResumeSkillsIa,
  generateServiceDescriptionIa,
  generateResumeExperienceIa,
} from './ia.service';
import { StatusCodes } from 'http-status-codes';
import { ApiResponse } from '../../types/ApiResponse';

export const serviceDescriptionIA = async (req: Request, res: Response) => {
  const { text, maxTokens } = req.body;
  const service = await generateServiceDescriptionIa(text, maxTokens);

  return res
    .status(StatusCodes.CREATED)
    .json(ApiResponse.success(service, 'Service ia created successfully'));
};

export const resumeSummaryIA = async (req: Request, res: Response) => {
  const userId = req.session.userId as string;
  const summary = await generateResumeSummaryIa(userId);

  return res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(summary, 'Resume summary ia created successfully')
    );
};

export const resumeTitleIA = async (req: Request, res: Response) => {
  const userId = req.session.userId as string;
  const title = await generateResumeTitleIa(userId);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(title, 'Resume title ia created successfully'));
};

export const resumeSkillsIA = async (req: Request, res: Response) => {
  const userId = req.session.userId as string;
  const skills = await generateResumeSkillsIa(userId);

  return res
    .status(StatusCodes.OK)
    .json(ApiResponse.success(skills, 'Resume skills ia created successfully'));
};

export const resumeExperienceIA = async (req: Request, res: Response) => {
  const userId = req.session.userId as string;
  const experience = await generateResumeExperienceIa(userId);

  return res
    .status(StatusCodes.OK)
    .json(
      ApiResponse.success(
        experience,
        'Resume experience ia created successfully'
      )
    );
};
