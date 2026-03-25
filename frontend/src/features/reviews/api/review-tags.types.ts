export enum ReviewRole {
  JOBBER = 'JOBBER',
  CONTRACTOR = 'CONTRACTOR',
  NEUTRAL = 'NEUTRAL'
}

export enum ReviewSentiment {
  POSITIVE = 'POSITIVE',
  NEGATIVE = 'NEGATIVE'
}

export type ReviewTagFromApi = {
  id: string
  name: string
  label: string
  role: ReviewRole
  sentiment: ReviewSentiment
}
