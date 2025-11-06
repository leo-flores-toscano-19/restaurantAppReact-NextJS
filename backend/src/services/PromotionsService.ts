import type { IPromotionsDAO, PromotionsData } from '../data/interfaces/IPromotionsDAO';
import { sortArray, SortOptions } from '../utils/sorting';

export class PromotionsService {
  constructor(private promotionsDAO: IPromotionsDAO) {}

  async getAllPromotions(): Promise<PromotionsData> {
    return await this.promotionsDAO.findAll();
  }

  async getSortedPromotions(sortBy: string, sortDirection: 'asc' | 'desc'): Promise<PromotionsData> {
    const data = await this.promotionsDAO.findAll();
    return sortArray(data, { sortBy, sortDirection });
  }
}

