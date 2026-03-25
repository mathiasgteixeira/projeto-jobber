export type UserType = 'USER' | 'ADMIN';

export type UserSeederOptions = {
  userType: UserType;
  hasAvatarProbability: number;
  defaultPassword: string;
};

export type AddressSeederOptions = {
  hasComplementProbability: number;
};

export type ServiceSeederOptions = {
  hasEndDateProbability: number;
  isRemoteProbability: number;
  minCompletedCount?: number;
};

export type ServiceAddressSeederOptions = {
  useUserAddressProbability: number;
};

export type CandidatureSeederOptions = {
  maxPerUser: number;
};

export type ReviewSeederOptions = {
  maxTagsPerReview: number;
};

export type ProfessionalExperienceSeederOptions = {
  maxPerUser: number;
  latestExperienceCurrentProbability: number;
};
