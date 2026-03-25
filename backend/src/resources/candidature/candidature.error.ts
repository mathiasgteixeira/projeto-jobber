import { CandidatureStatus } from '@prisma/client';
import { ErrorEnum } from '../../enums/error.enum';
import { UnprocessableEntityError } from '../../errors/UnprocessableEntityError';

export class ProposedCompletionAfterServiceDeadlineError extends UnprocessableEntityError {
  constructor(proposedCompletionDate: Date, serviceEndDate: Date) {
    super(
      [
        {
          field: 'proposedCompletionDate',
          message: `Proposed date (${proposedCompletionDate.toLocaleDateString()}) cannot be later than the service deadline (${serviceEndDate.toLocaleDateString()}).`,
        },
      ],
      'Proposed completion date exceeds the service deadline.',
      ErrorEnum.PROPOSED_COMPLETION_AFTER_SERVICE_DEADLINE
    );
  }
}

export class CreatorCannotCandidateError extends UnprocessableEntityError {
  constructor() {
    super(
      [
        {
          field: 'userId',
          message: 'You cannot apply to your own service.',
        },
      ],
      'Creator cannot submit a candidature to their own service.',
      ErrorEnum.CREATOR_CANNOT_CANDIDATE
    );
  }
}

export class CandidatureAlreadyEvaluatedError extends UnprocessableEntityError {
  constructor(candidateStatus: Omit<CandidatureStatus, 'PENDING'>) {
    super(
      [
        {
          field: 'status',
          message: `Couldn't perform action. Candidate has been ${candidateStatus} already.`,
        },
      ],
      'Candidature has already been evaluated and cannot be changed.',
      ErrorEnum.CANDIDATURE_ALREADY_EVALUATED
    );
  }
}

export class CannotDeleteCandidatureServiceInProgress extends UnprocessableEntityError {
  constructor() {
    super(
      [
        {
          field: 'status',
          message:
            'Candidature cannot be deleted because the service is already in progress.',
        },
      ],
      'Cannot delete candidature while the service is in progress.',
      ErrorEnum.CANNOT_DELETE_CANDIDATURE_WHILE_SERVICE_IN_PROGRESS
    );
  }
}
