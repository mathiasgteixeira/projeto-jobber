import { AppError } from '../types/AppError';

export function isTrustedError(error: unknown): error is AppError {
  return error instanceof AppError && error.isOperational;
}
