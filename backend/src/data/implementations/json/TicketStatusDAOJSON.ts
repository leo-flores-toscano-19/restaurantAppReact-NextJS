import fs from 'fs/promises';
import path from 'path';
import type { ITicketStatusDAO, TicketStatusData, TicketStatus } from '../../interfaces/ITicketStatusDAO';

export class TicketStatusDAOJSON implements ITicketStatusDAO {
  private dataPath = path.join(__dirname, '../../data/ticketStatus.json');

  async findAll(): Promise<TicketStatusData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read ticket status data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findById(id: number): Promise<TicketStatus | null> {
    const data = await this.findAll();
    return data.ticketStatus.find(status => status.id === id) || null;
  }

  async findRandom(): Promise<TicketStatus> {
    const data = await this.findAll();
    const randomIndex = Math.floor(Math.random() * data.ticketStatus.length);
    return data.ticketStatus[randomIndex];
  }
}

