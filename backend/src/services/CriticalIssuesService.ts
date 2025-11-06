import type { ICriticalIssuesDAO, CriticalIssuesData } from '../data/interfaces/ICriticalIssuesDAO';
import { sortArray } from '../utils/sorting';

export class CriticalIssuesService {
  constructor(private criticalIssuesDAO: ICriticalIssuesDAO) {}

  async getAllCriticalIssues(): Promise<CriticalIssuesData> {
    return await this.criticalIssuesDAO.findAll();
  }

  async getSortedCriticalIssues(
    sortBy: string,
    sortDirection: 'asc' | 'desc'
  ): Promise<CriticalIssuesData> {
    const data = await this.criticalIssuesDAO.findAll();
    const sortedIssues = sortArray(data.issues, { sortBy, sortDirection });
    return {
      ...data,
      issues: sortedIssues,
    };
  }

  async getIssueById(id: number) {
    return await this.criticalIssuesDAO.findById(id);
  }
}

