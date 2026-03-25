import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';
import { UnprocessableEntityError } from '../errors/UnprocessableEntityError';

type Target = 'body' | 'query';

const validate = (schema: Schema, target: Target = 'body') => {
  return (req: Request, res: Response, next: NextFunction) => {
    const data = req[target];
    const { error, value } = schema.validate(data, {
      abortEarly: false,
      allowUnknown: false,
    });

    if (error) {
      const validationErrors = error.details.map((detail) => {
        const field = detail.path.join('.') || target;

        const message = (() => {
          switch (detail.type) {
            case 'object.unknown':
              return `O campo '${field}' não é permitido.`;

            case 'object.min': {
              const min = detail.context?.limit ?? 1;
              return `Preencha ao menos ${min} campo${min > 1 ? 's' : ''}.`;
            }

            case 'object.max': {
              const max = detail.context?.limit ?? 1;
              return `Preencha no máximo ${max} campo${max > 1 ? 's' : ''}.`;
            }

            case 'object.missing':
              return `Informe ao menos um campo obrigatório.`;

            default:
              return detail.message?.replace(/"/g, '');
          }
        })();

        return { field, message };
      });

      return next(new UnprocessableEntityError(validationErrors));
    } else {
      req.validated = {
        ...req.validated,
        [target]: value,
      };
      next();
    }
  };
};

export default validate;
