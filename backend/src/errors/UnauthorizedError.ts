import { StatusCodes } from 'http-status-codes';
import { AppError } from '../types/AppError';
import { ErrorEnum } from '../enums/error.enum';

export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required.') {
    super(ErrorEnum.UNAUTHORIZED, StatusCodes.UNAUTHORIZED, message, true);
  }
}
