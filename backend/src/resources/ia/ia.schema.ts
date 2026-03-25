import Joi from 'joi';
import { getStringSchemaMessages } from '../../utils/standardSchemaMessage';

export const ServiceDescriptionRequestSchema = Joi.object({
  text: Joi.string()
    .trim()
    .min(30)
    .max(1200)
    .required()
    .messages({
      ...getStringSchemaMessages({ displayName: 'prompt', isFeminine: false }),
    }),
  maxTokens: Joi.number().integer().min(100).max(2000).optional().messages({
    'number.base': 'O limite de tokens deve ser um número.',
    'number.integer': 'O limite de tokens deve ser um número inteiro.',
    'number.min': 'O limite de tokens deve ser no mínimo 100.',
    'number.max': 'O limite de tokens deve ser no máximo 2000.',
  }),
});

export const ServiceDescriptionResponseSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().max(5000).required(),
  price: Joi.number().allow(null),
  startDate: Joi.string().allow(null),
  city: Joi.string().allow(null),
  typeService: Joi.string().allow(null),
});

export const ResumeSummaryResponseSchema = Joi.object({
  summary: Joi.string().min(3).max(500).required(),
});

export const ResumeSkillsResponseSchema = Joi.object({
  skills: Joi.array().items(Joi.string()).required(),
});

export const ResumeTitleResponseSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
});

export const ResumeExperienceResponseSchema = Joi.object({
  descriptions: Joi.array()
    .items(
      Joi.object({
        id: Joi.string().required(),
        description: Joi.string().required(),
      })
    )
    .required(),
});
