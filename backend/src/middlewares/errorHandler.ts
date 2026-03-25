import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types/ApiResponse';
import { isTrustedError } from '../utils/isTrustedError';
import { getMulterErrorResponse } from '../utils/multerErrorResponse';
import { BadRequestError } from '../errors/BadRequestError';
import { InternalServerError } from '../errors/InternalServerError';

export function errorHandler() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  return (err: unknown, req: Request, res: Response, next: NextFunction) => {
    console.error(err);
    if (err instanceof SyntaxError && 'body' in err) {
      const badRequestErr = new BadRequestError();
      const payload = ApiResponse.error(
        badRequestErr.code,
        badRequestErr.message
      );
      return res.status(badRequestErr.httpCode).json(payload);
    }

    const multerResponse = getMulterErrorResponse(err);
    if (multerResponse)
      return res.status(multerResponse.statusCode).json(multerResponse.payload);

    if (isTrustedError(err)) {
      const payload = ApiResponse.error(err.code, err.message, err.details);

      return res.status(err.httpCode).json(payload);
    }

    const internalServerErr = new InternalServerError();
    const payload = ApiResponse.error(
      internalServerErr.code,
      internalServerErr.message
    );

    return res.status(internalServerErr.httpCode).json(payload);
  };
}
