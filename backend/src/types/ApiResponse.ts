import { ErrorEnum } from '../enums/error.enum';

type IApiResponse<T> = {
  success: boolean;
  errorCode?: ErrorEnum; // Optional: Only for errors
  message: string;
  data: T | null;
  timestamp: string;
};

export class ApiResponse {
  static success<T>(data: T, message: string = 'Success'): IApiResponse<T> {
    return {
      success: true,
      message,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  static error<T = null>(
    code: ErrorEnum,
    message: string,
    data: T | null = null
  ): IApiResponse<null | T> {
    return {
      success: false,
      errorCode: code,
      message,
      data,
      timestamp: new Date().toISOString(),
    };
  }
}
