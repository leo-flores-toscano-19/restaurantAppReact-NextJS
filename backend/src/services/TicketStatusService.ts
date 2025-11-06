import type { ITicketStatusDAO, TicketStatus, TicketStatusData } from '../data/interfaces/ITicketStatusDAO';

export class TicketStatusService {
  constructor(private ticketStatusDAO: ITicketStatusDAO) {}

  async getAllTicketStatus(): Promise<TicketStatusData> {
    return await this.ticketStatusDAO.findAll();
  }

  async getRandomTicketStatus(): Promise<TicketStatus> {
    return await this.ticketStatusDAO.findRandom();
  }

  async getStatusById(id: number): Promise<TicketStatus | null> {
    return await this.ticketStatusDAO.findById(id);
  }
}

