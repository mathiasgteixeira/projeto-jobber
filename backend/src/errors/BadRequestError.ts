import { StatusCodes } from 'http-status-codes';
import { AppError } from '../types/AppError';
import { ErrorEnum } from '../enums/error.enum';

export class BadRequestError extends AppError {
  constructor(message: string = 'Request body must be valid JSON.') {
    super(ErrorEnum.BAD_REQUEST, StatusCodes.BAD_REQUEST, message, true);
  }
}
