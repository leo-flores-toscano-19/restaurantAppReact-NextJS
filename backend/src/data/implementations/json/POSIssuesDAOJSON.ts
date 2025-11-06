import fs from 'fs/promises';
import path from 'path';
import type { IPOSIssuesDAO, POSIssuesData } from '../../interfaces/IPOSIssuesDAO';

export class POSIssuesDAOJSON implements IPOSIssuesDAO {
  private dataPath = path.join(__dirname, '../../data/posIssues.json');

  async findAll(): Promise<POSIssuesData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read POS issues data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

