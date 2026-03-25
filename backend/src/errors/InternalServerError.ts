import { StatusCodes } from 'http-status-codes';
import { AppError } from '../types/AppError';
import { ErrorEnum } from '../enums/error.enum';

export class InternalServerError extends AppError {
  constructor(message = 'Something went wrong. Please try again later.') {
    super(
      ErrorEnum.INTERNAL_SERVER_ERROR,
      StatusCodes.INTERNAL_SERVER_ERROR,
      message,
      false
    );
  }
}
