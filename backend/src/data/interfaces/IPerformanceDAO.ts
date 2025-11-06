export interface PerformanceData {
  month: string;
  sales: number;
}

export interface StorePerformance {
  storeName: string;
  location: string;
  performance: PerformanceData[];
}

export interface PerformanceDataResponse {
  stores: StorePerformance[];
}

export interface IPerformanceDAO {
  findAll(): Promise<PerformanceDataResponse>;
}

