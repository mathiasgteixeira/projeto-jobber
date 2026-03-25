import { StatusType } from '@prisma/client';
import { RangeFilter } from '../../types/RangeFilter';
import { BrazilState } from '../../utils/brazilStates';

export interface ListServiceFiltersDTO {
  search?: string;

  status?: StatusType;

  typeServiceId?: string;

  price?: number | RangeFilter<number>;

  startDate?: Date | RangeFilter<Date>;

  endDate?: Date | RangeFilter<Date> | null;

  isRemote?: boolean;

  state?: BrazilState;

  page?: number;

  limit?: number;
}
