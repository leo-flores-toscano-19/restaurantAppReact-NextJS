import fs from 'fs/promises';
import path from 'path';
import type { IApplicationIssueDAO, ApplicationIssuesData, ApplicationIssue } from '../../interfaces/IApplicationIssueDAO';

export class ApplicationIssueDAOJSON implements IApplicationIssueDAO {
  private dataPath = path.join(__dirname, '../../data/applicationIssues.json');

  async findAll(): Promise<ApplicationIssuesData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read application issues data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findById(id: number): Promise<ApplicationIssue | null> {
    const data = await this.findAll();
    return data.applicationIssues.find(issue => issue.id === id) || null;
  }

  async findRandom(): Promise<ApplicationIssue> {
    const data = await this.findAll();
    const randomIndex = Math.floor(Math.random() * data.applicationIssues.length);
    return data.applicationIssues[randomIndex];
  }
}

