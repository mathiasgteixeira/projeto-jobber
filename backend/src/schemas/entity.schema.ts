import Joi from 'joi';
import {
  standardSchemaMessage,
  getStringSchemaMessages,
} from '../utils/standardSchemaMessage';

export const emailSchema = Joi.string()
  .email()
  .max(100)
  .messages({
    'string.email': standardSchemaMessage.invalid('email'),
    ...getStringSchemaMessages({ displayName: 'email', isFeminine: false }),
  });

export const passwordSchema = Joi.string().messages({
  ...getStringSchemaMessages({ displayName: 'senha', isFeminine: true }),
});

export const avatarUrlSchema = Joi.string()
  .uri()
  .messages({
    ...getStringSchemaMessages({ displayName: 'avatarUrl', isFeminine: false }),
    'string.uri': 'A URL do avatar deve ser um link válido.',
  });

// O numero de contato deve conter 10 a 11 caracteres. DDD (2 digitos) + numero de celular (9 digitos) ou numero de telefone (8 digitos)
export const phoneSchema = Joi.string()
  .pattern(/^[0-9]{10,11}$/)
  .messages({
    ...getStringSchemaMessages({
      displayName: 'telefone',
      isFeminine: false,
      customPatternMsg: 'O telefone deve conter DDD e apenas números.',
    }),
  });

export const countrySchema = Joi.string()
  .trim()
  .default('Brasil')
  .messages({
    ...getStringSchemaMessages({ displayName: 'país', isFeminine: false }),
  });

export const cepSchema = Joi.string()
  .trim()
  .min(8)
  .max(20)
  .messages({
    ...getStringSchemaMessages({ displayName: 'CEP', isFeminine: false }),
  });

export const numberSchema = Joi.number().integer().positive().messages({
  'number.base': 'Informe um número válido para o endereço.',
  'number.integer': 'O número do endereço deve ser um valor inteiro.',
  'number.positive': 'O número do endereço deve ser maior que zero.',
  'any.required': 'O número do endereço é obrigatório.',
});

export const publicPlaceSchema = Joi.string()
  .trim()
  .min(3)
  .messages({
    ...getStringSchemaMessages({
      displayName: 'logradouro',
      isFeminine: false,
    }),
  });

export const complementSchema = Joi.string()
  .trim()
  .allow(null, '')
  .messages({
    ...getStringSchemaMessages({
      displayName: 'complemento',
      isFeminine: false,
    }),
  });

export const districtSchema = Joi.string()
  .trim()
  .min(2)
  .messages({
    ...getStringSchemaMessages({ displayName: 'bairro', isFeminine: false }),
  });

export const citySchema = Joi.string()
  .trim()
  .min(2)
  .messages({
    ...getStringSchemaMessages({ displayName: 'cidade', isFeminine: true }),
  });

export const stateSchema = Joi.string()
  .trim()
  .length(2)
  .uppercase()
  .messages({
    ...getStringSchemaMessages({ displayName: 'estado', isFeminine: false }),
  });
