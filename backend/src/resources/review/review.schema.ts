import Joi from 'joi';
import { getStringSchemaMessages } from '../../utils/standardSchemaMessage';

export const reviewCreateSchema = Joi.object({
  serviceId: Joi.string()
    .required()
    .messages(
      getStringSchemaMessages({
        displayName: 'serviceId',
        isFeminine: false,
      })
    ),

  stars: Joi.number().integer().min(1).max(5).required(),

  tagIds: Joi.array()
    .items(
      Joi.string().messages(
        getStringSchemaMessages({
          displayName: 'tagId',
          isFeminine: false,
        })
      )
    )
    .required(),
});

export const reviewUpdateSchema = Joi.object({
  stars: Joi.number().integer().min(1).max(5).optional(),

  tagIds: Joi.array()
    .items(
      Joi.string().messages(
        getStringSchemaMessages({
          displayName: 'tagId',
          isFeminine: false,
        })
      )
    )
    .optional(),
});

export const reviewListSchema = Joi.object({
  serviceId: Joi.string().optional(),
  reviewerId: Joi.string().optional(),
});
