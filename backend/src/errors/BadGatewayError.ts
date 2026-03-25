import { StatusCodes } from 'http-status-codes';
import { AppError } from '../types/AppError';
import { ErrorEnum } from '../enums/error.enum';

export class BadGatewayError extends AppError {
  constructor(
    message: string = 'Upstream service returned an invalid response.'
  ) {
    super(ErrorEnum.BAD_GATEWAY, StatusCodes.BAD_GATEWAY, message, true);
  }
}
