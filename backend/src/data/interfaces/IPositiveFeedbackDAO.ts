export interface Feedback {
  id: number;
  storeName: string;
  feedbackPerson: string;
  feedbackDetails: string;
  module: string;
  date: string;
  rating: number;
  helpful: boolean;
}

export interface PositiveFeedbackData {
  feedback: Feedback[];
}

export interface IPositiveFeedbackDAO {
  findAll(): Promise<PositiveFeedbackData>;
}

