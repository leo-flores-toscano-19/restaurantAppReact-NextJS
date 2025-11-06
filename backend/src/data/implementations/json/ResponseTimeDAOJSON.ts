import fs from 'fs/promises';
import path from 'path';
import type { IResponseTimeDAO, ResponseTimesData } from '../../interfaces/IResponseTimeDAO';

export class ResponseTimeDAOJSON implements IResponseTimeDAO {
  private dataPath = path.join(__dirname, '../../data/responseTimes.json');

  async findAll(): Promise<ResponseTimesData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read response times data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

