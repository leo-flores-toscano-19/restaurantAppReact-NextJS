import express, { Request, Response } from 'express';
import { ResponseTimeService } from '../services/ResponseTimeService';
import { ResponseTimeDAOJSON } from '../data/implementations/json/ResponseTimeDAOJSON';

const responseTimeDAO = new ResponseTimeDAOJSON();
const responseTimeService = new ResponseTimeService(responseTimeDAO);

const router = express.Router();

router.get('/getResponseTimes', async (req: Request, res: Response) => {
  try {
    const data = await responseTimeService.getAllResponseTimes();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch response times',
      statusCode: 500,
    });
  }
});

router.get('/getResponseTimesSorted', async (req: Request, res: Response) => {
  try {
    const sortBy = (req.query.sortBy as string) || 'initialContactTime';
    const sortDirection = (req.query.sortDirection as 'asc' | 'desc') || 'desc';
    const data = await responseTimeService.getSortedResponseTimes(sortBy, sortDirection);
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch sorted response times',
      statusCode: 500,
    });
  }
});

export default router;

