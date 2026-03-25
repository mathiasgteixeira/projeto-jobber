import Joi from 'joi';

export const ProfessionalExperienceSchema = {
  create: Joi.object({
    company: Joi.string().trim().min(2).max(64).required(),

    location: Joi.string().trim().min(2).max(64).optional().allow(null, ''),

    position: Joi.string().trim().min(2).max(64).required(),

    startDate: Joi.date().required(),

    isCurrent: Joi.boolean().optional().default(false),

    endDate: Joi.date()
      .allow(null)
      .when('isCurrent', {
        is: true,
        then: Joi.valid(null),
        otherwise: Joi.date().required().min(Joi.ref('startDate')),
      }),

    description: Joi.string().trim().max(2000).optional().allow(null, ''),
  }),

  update: Joi.object({
    company: Joi.string().trim().min(2).max(64).optional(),

    location: Joi.string().trim().min(2).max(64).optional().allow(null, ''),

    position: Joi.string().trim().min(2).max(64).optional(),

    startDate: Joi.date().optional(),

    isCurrent: Joi.boolean().optional(),

    endDate: Joi.date()
      .allow(null)
      .when('isCurrent', {
        is: true,
        then: Joi.valid(null),
        otherwise: Joi.date().min(Joi.ref('startDate')),
      }),

    description: Joi.string().trim().max(2000).optional().allow(null, ''),
  }),
};
