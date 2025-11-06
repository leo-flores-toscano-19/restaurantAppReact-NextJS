import type { ISalesDAO, SalesData } from '../data/interfaces/ISalesDAO';
import { sortArray } from '../utils/sorting';

export class SalesService {
  constructor(private salesDAO: ISalesDAO) {}

  async getAllStoreSales(): Promise<SalesData> {
    return await this.salesDAO.findAll();
  }

  async getSortedStoreSales(
    sortBy: string,
    sortDirection: 'asc' | 'desc'
  ): Promise<SalesData> {
    const data = await this.salesDAO.findAll();
    const sortedStores = sortArray(data.stores, { sortBy, sortDirection });
    return {
      ...data,
      stores: sortedStores,
    };
  }

  async getStoreById(id: string) {
    return await this.salesDAO.findById(id);
  }
}

