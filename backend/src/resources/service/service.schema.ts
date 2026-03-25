import { StatusType } from '@prisma/client';
import Joi from 'joi';
import { QueryFilterSchema } from '../../schemas/query.schema';
import { BRAZIL_STATES } from '../../utils/brazilStates';

export const createServiceSchema = Joi.object({
  title: Joi.string().min(3).max(255).required(),

  description: Joi.string().min(5).max(5000).required(),

  price: Joi.number().positive().required(),

  startDate: Joi.date().min('now').required().messages({
    'date.base': 'A data de início deve ser uma data válida.',
    'date.min': 'A data de início não pode ser anterior ao passado.',
  }),

  endDate: Joi.date().optional().allow(null),

  typeServiceId: Joi.string().uuid().required(),

  isRemote: Joi.boolean().required(),
});

export const updateServiceSchema = Joi.object({
  title: Joi.string().min(3).max(255).optional(),

  description: Joi.string().min(5).max(5000).optional(),

  price: Joi.number().positive().optional(),

  startDate: Joi.date().optional(),

  endDate: Joi.date().optional().allow(null),

  typeServiceId: Joi.string().uuid().optional(),

  isRemote: Joi.boolean().optional(),
}).min(1);

export const listServiceSchema = Joi.object({
  search: Joi.string().trim().min(1).max(255).optional(),

  status: Joi.string()
    .valid(...Object.values(StatusType))
    .optional(),

  typeServiceId: Joi.string().uuid().optional(),

  price: Joi.alternatives()
    .try(Joi.number().positive().precision(2), QueryFilterSchema.numericRange)
    .optional(),

  startDate: Joi.alternatives()
    .try(Joi.date(), QueryFilterSchema.dateRange)
    .optional(),

  endDate: Joi.alternatives()
    .try(Joi.date(), QueryFilterSchema.dateRange, QueryFilterSchema.nullLiteral)
    .optional(),

  isRemote: Joi.boolean().optional(),

  state: Joi.string()
    .trim()
    .length(2)
    .uppercase()
    .valid(...BRAZIL_STATES)
    .optional(),

  page: Joi.number().integer().min(1).default(1),

  limit: Joi.number().integer().min(1).max(50).default(10),
});
