import Joi from 'joi';
import { TypeUser } from '@prisma/client';
import { isValidCPF } from '../../utils/validateCpf';
import {
  avatarUrlSchema,
  emailSchema,
  passwordSchema,
  phoneSchema,
} from '../../schemas/entity.schema';
import { getStringSchemaMessages } from '../../utils/standardSchemaMessage';

export const userSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .max(100)
    .required()
    .messages({
      ...getStringSchemaMessages({
        displayName: 'nome',
        isFeminine: false,
      }),
    }),

  cpf: Joi.string()
    .pattern(/^[0-9]{11}$/)
    .required()
    .custom((value, helpers) => {
      if (!isValidCPF(value)) {
        return helpers.error('any.invalid');
      }
      return value;
    })
    .messages({
      ...getStringSchemaMessages({
        displayName: 'CPF',
        isFeminine: false,
        customPatternMsg: 'O CPF deve conter exatamente 11 números.',
      }),
    }),

  email: emailSchema.required(),

  password: passwordSchema.min(8).required(),

  phone: phoneSchema.required(),

  birthDate: Joi.string()
    .pattern(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/)
    .required()
    .messages({
      ...getStringSchemaMessages({
        displayName: 'data de nascimento',
        isFeminine: true,
        customPatternMsg:
          'A data de nascimento deve seguir o padrão DD/MM/YYYY',
      }),
    }),

  avatarUrl: avatarUrlSchema.optional(),

  type: Joi.string()
    .valid(TypeUser.ADMIN, TypeUser.USER)
    .default(TypeUser.USER)
    .messages({
      ...getStringSchemaMessages({
        displayName: 'tipo de usuário',
        isFeminine: false,
        onlyValues: [TypeUser.ADMIN, TypeUser.USER],
      }),
    }),
});

export const updateUserSchema = Joi.object({
  phone: phoneSchema,
  avatarUrl: avatarUrlSchema.allow(null, ''),
  password: passwordSchema.min(8),
}).min(1);
