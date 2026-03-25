import Joi from 'joi';

const createMessageSchema = Joi.object({
  content: Joi.string().trim().min(1).max(1000).required().messages({
    'string.empty': 'O conteúdo da mensagem não pode ser vazio.',
    'string.min': 'A mensagem deve conter ao menos 1 caractere.',
    'string.max': 'A mensagem não pode exceder 1000 caracteres.',
    'any.required': 'O conteúdo da mensagem é requirido.',
  }),
});

export const ChatSchema = {
  createMessageSchema,
};
