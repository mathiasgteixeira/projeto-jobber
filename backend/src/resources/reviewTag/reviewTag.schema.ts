import { ReviewRole, ReviewSentiment } from '@prisma/client';
import Joi from 'joi';
import { getStringSchemaMessages } from '../../utils/standardSchemaMessage';

const validRoles = Object.values(ReviewRole);
const validSentiments = Object.values(ReviewSentiment);

export const reviewTagListSchema = Joi.object({
  role: Joi.string()
    .optional()
    .valid(...validRoles)
    .messages({
      ...getStringSchemaMessages({
        displayName: 'rótulo de avaliação',
        isFeminine: false,
        onlyValues: validRoles,
      }),
    }),
  sentiment: Joi.string()
    .optional()
    .valid(...validSentiments)
    .messages({
      ...getStringSchemaMessages({
        displayName: 'sentimento',
        isFeminine: false,
        onlyValues: validSentiments,
      }),
    }),
});
