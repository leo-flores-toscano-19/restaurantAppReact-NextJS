import type { IWeeklyEventsDAO, WeeklyEventsData } from '../data/interfaces/IWeeklyEventsDAO';

export class WeeklyEventsService {
  constructor(private weeklyEventsDAO: IWeeklyEventsDAO) {}

  async getAllEvents(): Promise<WeeklyEventsData> {
    return await this.weeklyEventsDAO.findAll();
  }
}

