export interface Promotion {
  title: string;
  description: string;
  type: string;
  date: string;
}

export type PromotionsData = Promotion[];

export interface IPromotionsDAO {
  findAll(): Promise<PromotionsData>;
}

