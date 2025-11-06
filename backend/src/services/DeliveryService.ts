import type { IDeliveryDAO, DeliveryData } from '../data/interfaces/IDeliveryDAO';
import { sortArray } from '../utils/sorting';

export class DeliveryService {
  constructor(private deliveryDAO: IDeliveryDAO) {}

  async getAllStoreDeliveries(): Promise<DeliveryData> {
    return await this.deliveryDAO.findAll();
  }

  async getSortedStoreDeliveries(
    sortBy: string,
    sortDirection: 'asc' | 'desc'
  ): Promise<DeliveryData> {
    const data = await this.deliveryDAO.findAll();
    const sortedDeliveries = sortArray(data.deliveries, { sortBy, sortDirection });
    return {
      ...data,
      deliveries: sortedDeliveries,
    };
  }

  async getDeliveryById(id: string) {
    return await this.deliveryDAO.findById(id);
  }
}

