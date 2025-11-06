import fs from 'fs/promises';
import path from 'path';
import type { ISalesDAO, SalesData, Store } from '../../interfaces/ISalesDAO';

export class SalesDAOJSON implements ISalesDAO {
  private dataPath = path.join(__dirname, '../../data/salesByStore.json');

  async findAll(): Promise<SalesData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read sales data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findById(id: string): Promise<Store | null> {
    const data = await this.findAll();
    return data.stores.find(store => store.id === id || store.storeName === id) || null;
  }

  async save(data: SalesData): Promise<void> {
    try {
      await fs.writeFile(this.dataPath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
      throw new Error(`Failed to save sales data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async delete(id: string): Promise<void> {
    const data = await this.findAll();
    data.stores = data.stores.filter(store => store.id !== id && store.storeName !== id);
    await this.save(data);
  }
}

