import fs from 'fs/promises';
import path from 'path';
import type { IPromotionsDAO, PromotionsData } from '../../interfaces/IPromotionsDAO';

export class PromotionsDAOJSON implements IPromotionsDAO {
  private dataPath = path.join(__dirname, '../../data/promotions.json');

  async findAll(): Promise<PromotionsData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read promotions data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

