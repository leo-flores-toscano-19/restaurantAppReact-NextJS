import fs from 'fs/promises';
import path from 'path';
import type { IPositiveFeedbackDAO, PositiveFeedbackData } from '../../interfaces/IPositiveFeedbackDAO';

export class PositiveFeedbackDAOJSON implements IPositiveFeedbackDAO {
  private dataPath = path.join(__dirname, '../../data/positiveFeedback.json');

  async findAll(): Promise<PositiveFeedbackData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read positive feedback data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

