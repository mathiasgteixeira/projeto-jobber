import { StatusCodes } from 'http-status-codes';
import { AppError } from '../types/AppError';
import { ErrorEnum } from '../enums/error.enum';

export class ForbiddenError extends AppError {
  constructor(message = 'Access denied due to insufficient privileges.') {
    super(ErrorEnum.FORBIDDEN, StatusCodes.FORBIDDEN, message, true);
  }
}
