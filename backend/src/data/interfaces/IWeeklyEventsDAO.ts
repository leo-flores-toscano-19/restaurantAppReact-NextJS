export interface WeeklyEvent {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  type: string;
  priority: string;
  color: string;
}

export interface WeeklyEventsData {
  events: WeeklyEvent[];
}

export interface IWeeklyEventsDAO {
  findAll(): Promise<WeeklyEventsData>;
}

