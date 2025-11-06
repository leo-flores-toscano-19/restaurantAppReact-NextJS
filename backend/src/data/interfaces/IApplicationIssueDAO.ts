export interface ApplicationIssue {
  id: number;
  response: string;
  type: string;
}

export interface ApplicationIssuesData {
  applicationIssues: ApplicationIssue[];
}

export interface IApplicationIssueDAO {
  findAll(): Promise<ApplicationIssuesData>;
  findById(id: number): Promise<ApplicationIssue | null>;
  findRandom(): Promise<ApplicationIssue>;
}

