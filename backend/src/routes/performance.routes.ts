import express, { Request, Response } from 'express';
import { PerformanceService } from '../services/PerformanceService';
import { PerformanceDAOJSON } from '../data/implementations/json/PerformanceDAOJSON';

const performanceDAO = new PerformanceDAOJSON();
const performanceService = new PerformanceService(performanceDAO);

const router = express.Router();

router.get('/getStorePerformance', async (req: Request, res: Response) => {
  try {
    const data = await performanceService.getAllStorePerformance();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch performance data',
      statusCode: 500,
    });
  }
});

export default router;

