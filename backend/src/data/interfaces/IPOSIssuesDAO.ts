export interface POSIssue {
  orderId: string;
  posId: string;
  monkeyTax: number;
  posTax: number;
  monkeyTotal: number;
  posTotal: number;
  postedOn: string;
  logDetail: string;
  date: string;
  time: string;
}

export interface POSIssuesData {
  issues: POSIssue[];
}

export interface IPOSIssuesDAO {
  findAll(): Promise<POSIssuesData>;
}

