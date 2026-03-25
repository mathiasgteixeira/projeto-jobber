import { Candidature } from '@prisma/client';
import { BaseDTO } from '../../types/baseDTO';

type CandidatureIdField = Pick<Candidature, 'id'>;
type UserIdField = Pick<Candidature, 'userId'>;
type StatusField = Pick<Candidature, 'status'>;
type ServiceIdField = Pick<Candidature, 'serviceId'>;

type AtLeastOneNegotiationField =
  | { proposedPrice: number; proposedCompletionDate?: Date }
  | { proposedCompletionDate: Date; proposedPrice?: number };

export type CreateCandidatureDTO = Omit<BaseDTO<Candidature>, 'status'>;

export type UpdateCandidatureNegotiationDTO = CandidatureIdField &
  AtLeastOneNegotiationField;

export type UpdateCandidatureStatusDTO = CandidatureIdField & StatusField;

export type ListCandidaturesDTO = Partial<
  ServiceIdField & UserIdField & StatusField
>;
