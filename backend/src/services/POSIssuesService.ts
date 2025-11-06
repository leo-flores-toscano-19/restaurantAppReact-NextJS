import type { IPOSIssuesDAO, POSIssuesData } from '../data/interfaces/IPOSIssuesDAO';
import { sortArray, SortOptions } from '../utils/sorting';

export class POSIssuesService {
  constructor(private posIssuesDAO: IPOSIssuesDAO) {}

  async getAllPosIssues(): Promise<POSIssuesData> {
    return await this.posIssuesDAO.findAll();
  }

  async getSortedPosIssues(sortBy: string, sortDirection: 'asc' | 'desc'): Promise<POSIssuesData> {
    const data = await this.posIssuesDAO.findAll();
    const sorted = sortArray(data.issues, { sortBy, sortDirection });
    return { issues: sorted };
  }
}

