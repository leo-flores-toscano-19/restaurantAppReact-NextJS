import express, { Request, Response } from 'express';
import { WeeklyEventsService } from '../services/WeeklyEventsService';
import { WeeklyEventsDAOJSON } from '../data/implementations/json/WeeklyEventsDAOJSON';

const weeklyEventsDAO = new WeeklyEventsDAOJSON();
const weeklyEventsService = new WeeklyEventsService(weeklyEventsDAO);

const router = express.Router();

router.get('/getWeeklyEvents', async (req: Request, res: Response) => {
  try {
    const data = await weeklyEventsService.getAllEvents();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch weekly events',
      statusCode: 500,
    });
  }
});

export default router;

