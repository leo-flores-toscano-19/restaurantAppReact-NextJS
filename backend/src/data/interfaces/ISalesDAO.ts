// DAO Interface - Contract that all implementations must follow
export interface Store {
  id?: string;
  storeName: string;
  currentSales: number;
  previousYearSales: number;
  percentageChange: number;
  transactions: number;
}

export interface SalesData {
  stores: Store[];
  total?: number;
}

export interface ISalesDAO {
  findAll(): Promise<SalesData>;
  findById(id: string): Promise<Store | null>;
  save(data: SalesData): Promise<void>;
  delete(id: string): Promise<void>;
}

