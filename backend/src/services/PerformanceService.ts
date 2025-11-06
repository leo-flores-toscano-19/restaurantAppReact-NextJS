import type { IPerformanceDAO, PerformanceDataResponse } from '../data/interfaces/IPerformanceDAO';

export class PerformanceService {
  constructor(private performanceDAO: IPerformanceDAO) {}

  async getAllStorePerformance(): Promise<PerformanceDataResponse> {
    return await this.performanceDAO.findAll();
  }
}

