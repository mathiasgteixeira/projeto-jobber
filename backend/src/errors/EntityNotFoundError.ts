import { StatusCodes } from 'http-status-codes';
import { AppError } from '../types/AppError';
import { ErrorEnum } from '../enums/error.enum';

export class EntityNotFoundError extends AppError {
  constructor(entity: string) {
    super(
      ErrorEnum.ENTITY_NOT_FOUND,
      StatusCodes.NOT_FOUND,
      `No ${entity} records found.`,
      true
    );
  }
}
