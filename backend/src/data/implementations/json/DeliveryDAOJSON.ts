import fs from 'fs/promises';
import path from 'path';
import type { IDeliveryDAO, DeliveryData, Delivery } from '../../interfaces/IDeliveryDAO';

export class DeliveryDAOJSON implements IDeliveryDAO {
  private dataPath = path.join(__dirname, '../../data/storeDeliveries.json');

  async findAll(): Promise<DeliveryData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read delivery data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findById(id: string): Promise<Delivery | null> {
    const data = await this.findAll();
    return data.deliveries.find(delivery => delivery.id === id || delivery.storeName === id) || null;
  }

  async save(data: DeliveryData): Promise<void> {
    try {
      await fs.writeFile(this.dataPath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
      throw new Error(`Failed to save delivery data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async delete(id: string): Promise<void> {
    const data = await this.findAll();
    data.deliveries = data.deliveries.filter(delivery => delivery.id !== id && delivery.storeName !== id);
    await this.save(data);
  }
}

