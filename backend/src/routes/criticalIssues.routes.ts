import express, { Request, Response } from 'express';
import { CriticalIssuesService } from '../services/CriticalIssuesService';
import { CriticalIssuesDAOJSON } from '../data/implementations/json/CriticalIssuesDAOJSON';

const criticalIssuesDAO = new CriticalIssuesDAOJSON();
const criticalIssuesService = new CriticalIssuesService(criticalIssuesDAO);

const router = express.Router();

router.get('/getCriticalIssues', async (req: Request, res: Response) => {
  try {
    const data = await criticalIssuesService.getAllCriticalIssues();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch critical issues',
      statusCode: 500,
    });
  }
});

router.get('/getCriticalIssuesSorted', async (req: Request, res: Response) => {
  try {
    const sortBy = (req.query.sortBy as string) || 'id';
    const sortDirection = (req.query.sortDirection as 'asc' | 'desc') || 'asc';
    
    const data = await criticalIssuesService.getSortedCriticalIssues(sortBy, sortDirection);
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch sorted critical issues',
      statusCode: 500,
    });
  }
});

export default router;
