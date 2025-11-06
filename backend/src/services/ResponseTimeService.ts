import type { IResponseTimeDAO, ResponseTimesData } from '../data/interfaces/IResponseTimeDAO';
import { sortArray, SortOptions } from '../utils/sorting';

export class ResponseTimeService {
  constructor(private responseTimeDAO: IResponseTimeDAO) {}

  async getAllResponseTimes(): Promise<ResponseTimesData> {
    return await this.responseTimeDAO.findAll();
  }

  async getSortedResponseTimes(sortBy: string, sortDirection: 'asc' | 'desc'): Promise<ResponseTimesData> {
    const data = await this.responseTimeDAO.findAll();
    const sorted = sortArray(data.responses, { sortBy, sortDirection });
    return { responses: sorted };
  }
}

