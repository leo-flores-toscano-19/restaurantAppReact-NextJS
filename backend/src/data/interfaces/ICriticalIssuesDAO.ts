export interface CriticalIssue {
  id: number;
  storeName: string;
  module: string;
  complaint: string;
  rating: number;
  date: string;
  status: string;
  impact: string;
  affectedUsers: number;
}

export interface CriticalIssuesData {
  issues: CriticalIssue[];
}

export interface ICriticalIssuesDAO {
  findAll(): Promise<CriticalIssuesData>;
  findById(id: number): Promise<CriticalIssue | null>;
  save(data: CriticalIssuesData): Promise<void>;
  delete(id: number): Promise<void>;
}

