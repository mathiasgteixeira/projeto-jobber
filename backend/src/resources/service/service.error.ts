import { UnprocessableEntityError } from '../../errors/UnprocessableEntityError';
import { ErrorEnum } from '../../enums/error.enum';

export class ServiceNotOpenError extends UnprocessableEntityError {
  constructor(status: string) {
    const humanStatus = status.replace('_', ' ').toLowerCase();
    super(
      [
        {
          field: 'service.status',
          message: `Couldn't perform action. Service status is ${humanStatus}.`,
        },
      ],
      'Service is not open.',
      ErrorEnum.SERVICE_NOT_OPEN
    );
  }
}
