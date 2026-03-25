import Joi from 'joi';
import { emailSchema, passwordSchema } from '../../schemas/entity.schema';

export const loginSchema = Joi.object({
  email: emailSchema.required(),
  password: passwordSchema.required(),
});
