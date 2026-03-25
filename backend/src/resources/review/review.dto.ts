export interface CreateReviewDTO {
  serviceId: string;
  stars: number;
  tagIds: string[];
}

export interface UpdateReviewDTO {
  stars?: number;
  tagIds?: string[];
}

export interface ListReviewFilterDTO {
  serviceId?: string;
  reviewerId?: string;
}
