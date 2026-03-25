import { ReviewRole, ReviewSentiment } from '@prisma/client';

export interface ListReviewTagFilterDTO {
  role?: ReviewRole;
  sentiment?: ReviewSentiment;
}
