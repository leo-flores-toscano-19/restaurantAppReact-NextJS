import express, { Request, Response } from 'express';
import { PositiveFeedbackService } from '../services/PositiveFeedbackService';
import { PositiveFeedbackDAOJSON } from '../data/implementations/json/PositiveFeedbackDAOJSON';

const positiveFeedbackDAO = new PositiveFeedbackDAOJSON();
const positiveFeedbackService = new PositiveFeedbackService(positiveFeedbackDAO);

const router = express.Router();

router.get('/getPositiveFeedback', async (req: Request, res: Response) => {
  try {
    const data = await positiveFeedbackService.getAllFeedback();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch positive feedback',
      statusCode: 500,
    });
  }
});

router.get('/getPositiveFeedbackSorted', async (req: Request, res: Response) => {
  try {
    const sortBy = (req.query.sortBy as string) || 'date';
    const sortDirection = (req.query.sortDirection as 'asc' | 'desc') || 'desc';
    const data = await positiveFeedbackService.getSortedFeedback(sortBy, sortDirection);
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch sorted feedback',
      statusCode: 500,
    });
  }
});

export default router;

