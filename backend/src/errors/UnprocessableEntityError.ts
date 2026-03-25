import { StatusCodes } from 'http-status-codes';
import { AppError } from '../types/AppError';
import { ErrorEnum } from '../enums/error.enum';
import { ValidationDetail } from '../types/ValidationDetail';

export class UnprocessableEntityError extends AppError<ValidationDetail[]> {
  constructor(
    details: ValidationDetail[],
    message = 'Corrija os campos destacados antes de continuar.',
    code: ErrorEnum = ErrorEnum.UNPROCESSABLE_ENTITY
  ) {
    super(code, StatusCodes.UNPROCESSABLE_ENTITY, message, true, details);
  }
}
