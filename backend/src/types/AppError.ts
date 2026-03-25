import { StatusCodes } from 'http-status-codes';
import { ErrorEnum } from '../enums/error.enum';

export class AppError<T = null> extends Error {
  constructor(
    public readonly code: ErrorEnum,
    public readonly httpCode: StatusCodes,
    message: string,
    public readonly isOperational: boolean,
    public readonly details?: T
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);

    this.name = this.constructor.name;
    Error.captureStackTrace(this);
  }
}
