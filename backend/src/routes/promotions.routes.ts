import express, { Request, Response } from 'express';
import { PromotionsService } from '../services/PromotionsService';
import { PromotionsDAOJSON } from '../data/implementations/json/PromotionsDAOJSON';

const promotionsDAO = new PromotionsDAOJSON();
const promotionsService = new PromotionsService(promotionsDAO);

const router = express.Router();

router.get('/getPromotions', async (req: Request, res: Response) => {
  try {
    const data = await promotionsService.getAllPromotions();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch promotions',
      statusCode: 500,
    });
  }
});

router.get('/getPromotionsSorted', async (req: Request, res: Response) => {
  try {
    const sortBy = (req.query.sortBy as string) || 'title';
    const sortDirection = (req.query.sortDirection as 'asc' | 'desc') || 'asc';
    const data = await promotionsService.getSortedPromotions(sortBy, sortDirection);
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch sorted promotions',
      statusCode: 500,
    });
  }
});

export default router;

