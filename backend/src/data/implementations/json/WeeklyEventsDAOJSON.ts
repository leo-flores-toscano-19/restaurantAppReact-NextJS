import fs from 'fs/promises';
import path from 'path';
import type { IWeeklyEventsDAO, WeeklyEventsData } from '../../interfaces/IWeeklyEventsDAO';

export class WeeklyEventsDAOJSON implements IWeeklyEventsDAO {
  private dataPath = path.join(__dirname, '../../data/weeklyEvents.json');

  async findAll(): Promise<WeeklyEventsData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read weekly events data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

