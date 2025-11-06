import type { IApplicationIssueDAO, ApplicationIssue, ApplicationIssuesData } from '../data/interfaces/IApplicationIssueDAO';

export class ApplicationIssueService {
  constructor(private applicationIssueDAO: IApplicationIssueDAO) {}

  async getAllApplicationIssues(): Promise<ApplicationIssuesData> {
    return await this.applicationIssueDAO.findAll();
  }

  async getRandomApplicationIssue(): Promise<ApplicationIssue> {
    return await this.applicationIssueDAO.findRandom();
  }

  async getIssueById(id: number): Promise<ApplicationIssue | null> {
    return await this.applicationIssueDAO.findById(id);
  }
}

