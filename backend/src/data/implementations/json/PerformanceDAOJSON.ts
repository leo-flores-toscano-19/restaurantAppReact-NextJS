import fs from 'fs/promises';
import path from 'path';
import type { IPerformanceDAO, PerformanceDataResponse } from '../../interfaces/IPerformanceDAO';

export class PerformanceDAOJSON implements IPerformanceDAO {
  private dataPath = path.join(__dirname, '../../data/performanceByStore.json');

  async findAll(): Promise<PerformanceDataResponse> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read performance data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

