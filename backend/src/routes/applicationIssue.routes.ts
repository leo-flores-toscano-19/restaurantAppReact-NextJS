import express, { Request, Response } from 'express';
import { ApplicationIssueService } from '../services/ApplicationIssueService';
import { ApplicationIssueDAOJSON } from '../data/implementations/json/ApplicationIssueDAOJSON';

const applicationIssueDAO = new ApplicationIssueDAOJSON();
const applicationIssueService = new ApplicationIssueService(applicationIssueDAO);

const router = express.Router();

router.get('/getRandomIssue', async (req: Request, res: Response) => {
  try {
    const issue = await applicationIssueService.getRandomApplicationIssue();
    res.json(issue);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch random issue',
      statusCode: 500,
    });
  }
});

router.get('/getAllApplicationIssues', async (req: Request, res: Response) => {
  try {
    const data = await applicationIssueService.getAllApplicationIssues();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch application issues',
      statusCode: 500,
    });
  }
});

export default router;

