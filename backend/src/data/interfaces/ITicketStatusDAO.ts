export interface TicketStatus {
  id: number;
  response: string;
  type: string;
}

export interface TicketStatusData {
  ticketStatus: TicketStatus[];
}

export interface ITicketStatusDAO {
  findAll(): Promise<TicketStatusData>;
  findById(id: number): Promise<TicketStatus | null>;
  findRandom(): Promise<TicketStatus>;
}

