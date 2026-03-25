import { StatusCodes } from 'http-status-codes';
import { ApiResponse } from '../types/ApiResponse';
import { ErrorEnum } from '../enums/error.enum';
import { MulterErrorCode } from '../enums/multerError.enum';

const MULTER_ERROR_MESSAGES: Record<MulterErrorCode, string> = {
  [MulterErrorCode.LIMIT_FILE_SIZE]: 'A imagem deve ter no máximo 5 MB.',
};

export interface MulterErrorResponse {
  payload: ReturnType<typeof ApiResponse.error>;
  statusCode: number;
}

export function getMulterErrorResponse(
  err: unknown
): MulterErrorResponse | null {
  const multerErr = err as { code?: string };
  if (
    !multerErr?.code ||
    !Object.values(MulterErrorCode).includes(multerErr.code as MulterErrorCode)
  )
    return null;

  const code = multerErr.code as MulterErrorCode;
  const message = MULTER_ERROR_MESSAGES[code];

  if (!message) return null;

  return {
    payload: ApiResponse.error(ErrorEnum.BAD_REQUEST, message),
    statusCode: StatusCodes.BAD_REQUEST,
  };
}
