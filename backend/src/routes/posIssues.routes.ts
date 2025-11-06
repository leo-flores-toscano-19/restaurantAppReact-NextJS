import express, { Request, Response } from 'express';
import { POSIssuesService } from '../services/POSIssuesService';
import { POSIssuesDAOJSON } from '../data/implementations/json/POSIssuesDAOJSON';

const posIssuesDAO = new POSIssuesDAOJSON();
const posIssuesService = new POSIssuesService(posIssuesDAO);

const router = express.Router();

router.get('/getPosIssues', async (req: Request, res: Response) => {
  try {
    const data = await posIssuesService.getAllPosIssues();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch POS issues',
      statusCode: 500,
    });
  }
});

router.get('/getPosIssuesSorted', async (req: Request, res: Response) => {
  try {
    const sortBy = (req.query.sortBy as string) || 'orderId';
    const sortDirection = (req.query.sortDirection as 'asc' | 'desc') || 'asc';
    const data = await posIssuesService.getSortedPosIssues(sortBy, sortDirection);
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch sorted POS issues',
      statusCode: 500,
    });
  }
});

export default router;

