import fs from 'fs/promises';
import path from 'path';
import type { ICriticalIssuesDAO, CriticalIssuesData, CriticalIssue } from '../../interfaces/ICriticalIssuesDAO';

export class CriticalIssuesDAOJSON implements ICriticalIssuesDAO {
  private dataPath = path.join(__dirname, '../../data/criticalIssues.json');

  async findAll(): Promise<CriticalIssuesData> {
    try {
      const fileContent = await fs.readFile(this.dataPath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      throw new Error(`Failed to read critical issues data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async findById(id: number): Promise<CriticalIssue | null> {
    const data = await this.findAll();
    return data.issues.find(issue => issue.id === id) || null;
  }

  async save(data: CriticalIssuesData): Promise<void> {
    try {
      await fs.writeFile(this.dataPath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
      throw new Error(`Failed to save critical issues data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async delete(id: number): Promise<void> {
    const data = await this.findAll();
    data.issues = data.issues.filter(issue => issue.id !== id);
    await this.save(data);
  }
}

