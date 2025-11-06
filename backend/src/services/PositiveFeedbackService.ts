import type { IPositiveFeedbackDAO, PositiveFeedbackData } from '../data/interfaces/IPositiveFeedbackDAO';
import { sortArray, SortOptions } from '../utils/sorting';

export class PositiveFeedbackService {
  constructor(private positiveFeedbackDAO: IPositiveFeedbackDAO) {}

  async getAllFeedback(): Promise<PositiveFeedbackData> {
    return await this.positiveFeedbackDAO.findAll();
  }

  async getSortedFeedback(sortBy: string, sortDirection: 'asc' | 'desc'): Promise<PositiveFeedbackData> {
    const data = await this.positiveFeedbackDAO.findAll();
    const sorted = sortArray(data.feedback, { sortBy, sortDirection });
    return { feedback: sorted };
  }
}

