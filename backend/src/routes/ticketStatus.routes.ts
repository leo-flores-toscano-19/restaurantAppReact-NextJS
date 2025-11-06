import express, { Request, Response } from 'express';
import { TicketStatusService } from '../services/TicketStatusService';
import { TicketStatusDAOJSON } from '../data/implementations/json/TicketStatusDAOJSON';

const ticketStatusDAO = new TicketStatusDAOJSON();
const ticketStatusService = new TicketStatusService(ticketStatusDAO);

const router = express.Router();

router.get('/getTicketStatus', async (req: Request, res: Response) => {
  try {
    const status = await ticketStatusService.getRandomTicketStatus();
    res.json(status);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch ticket status',
      statusCode: 500,
    });
  }
});

router.get('/getAllTicketStatus', async (req: Request, res: Response) => {
  try {
    const data = await ticketStatusService.getAllTicketStatus();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch all ticket status',
      statusCode: 500,
    });
  }
});

export default router;

