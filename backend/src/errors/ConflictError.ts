import { StatusCodes } from 'http-status-codes';
import { AppError } from '../types/AppError';
import { ErrorEnum } from '../enums/error.enum';

type ConflictDetail = { field: string; message: string };

export class ConflictError extends AppError<ConflictDetail[]> {
  constructor(message: string, field?: string) {
    const details = field ? [{ field, message }] : undefined;
    super(ErrorEnum.CONFLICT, StatusCodes.CONFLICT, message, true, details);
  }
}
