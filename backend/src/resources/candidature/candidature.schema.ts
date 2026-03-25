import Joi from 'joi';
import {
  MAX_PROPOSABLE_PRICE,
  MIN_PROPOSABLE_PRICE,
} from './candidature.constant';
import { CandidatureStatus } from '@prisma/client';
import { getStringSchemaMessages } from '../../utils/standardSchemaMessage';

const serviceId = Joi.string().uuid().required().messages({
  'string.uuid': 'O identificador do serviço é inválido.',
  'any.required': 'O identificador do serviço é obrigatório.',
});

const status = Joi.string()
  .valid(CandidatureStatus.SELECTED, CandidatureStatus.REJECTED)
  .messages({
    ...getStringSchemaMessages({
      displayName: 'status da candidatura',
      isFeminine: false,
      onlyValues: [CandidatureStatus.SELECTED, CandidatureStatus.REJECTED],
    }),
  });

const proposedPrice = Joi.number()
  .precision(2)
  .min(MIN_PROPOSABLE_PRICE)
  .max(MAX_PROPOSABLE_PRICE)
  .messages({
    'number.base': 'O valor proposto deve ser um número.',
    'number.min': `O valor proposto deve ser no mínimo R$ ${MIN_PROPOSABLE_PRICE}.`,
    'number.precision': 'O valor proposto deve ter no máximo 2 casas decimais.',
    'number.max': `O valor proposto deve ser no máximo R$ ${MAX_PROPOSABLE_PRICE}.`,
    'any.required': 'O valor proposto é obrigatório.',
  });

const proposedCompletionDate = Joi.date()
  .greater('now')
  .iso()
  .allow(null)
  .optional()
  .messages({
    'date.base': 'A data de conclusão deve ser uma data válida.',
    'date.greater': 'A data de conclusão deve ser futura.',
    'date.format': 'A data deve estar no formato ISO 8601.',
  });

const createSchema = Joi.object({
  serviceId,
  proposedPrice: proposedPrice.required(),
  proposedCompletionDate: proposedCompletionDate.optional(),
});

const updateSchema = Joi.object({
  status,
  proposedPrice,
  proposedCompletionDate,
})
  .or('status', 'proposedPrice', 'proposedCompletionDate')
  .nand('status', 'proposedPrice')
  .nand('status', 'proposedCompletionDate')
  .messages({
    'object.missing':
      'Informe ao menos um campo para atualização: status, valor proposto ou data de conclusão.',
    'object.nand':
      'Não é permitido atualizar o status junto com os dados da negociação.',
  });

const listSchema = Joi.object({
  status: Joi.string()
    .valid(
      CandidatureStatus.PENDING,
      CandidatureStatus.SELECTED,
      CandidatureStatus.REJECTED
    )
    .optional(),
});

export const CandidatureSchema = {
  createSchema,
  updateSchema,
  listSchema,
};
