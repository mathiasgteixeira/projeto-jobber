import { Router } from 'express';
import {
  resumeExperienceIA,
  resumeSkillsIA,
  resumeSummaryIA,
  resumeTitleIA,
  serviceDescriptionIA,
} from './ia.controller';
import validate from '../../middlewares/validate';
import { ServiceDescriptionRequestSchema } from './ia.schema';
import { isAuth } from '../../middlewares/isAuth';

const router = Router();

router.post(
  '/service-description',
  isAuth,
  validate(ServiceDescriptionRequestSchema),
  serviceDescriptionIA
);

router.post('/resume-title', isAuth, resumeTitleIA);

router.post('/resume-summary', isAuth, resumeSummaryIA);

router.post('/resume-skills', isAuth, resumeSkillsIA);

router.post('/resume-experience', isAuth, resumeExperienceIA);

export default router;
