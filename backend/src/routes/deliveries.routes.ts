import express, { Request, Response } from 'express';
import { DeliveryService } from '../services/DeliveryService';
import { DeliveryDAOJSON } from '../data/implementations/json/DeliveryDAOJSON';

const deliveryDAO = new DeliveryDAOJSON();
const deliveryService = new DeliveryService(deliveryDAO);

const router = express.Router();

router.get('/getStoreDeliveries', async (req: Request, res: Response) => {
  try {
    const data = await deliveryService.getAllStoreDeliveries();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch deliveries',
      statusCode: 500,
    });
  }
});

router.get('/getStoreDeliveriesSorted', async (req: Request, res: Response) => {
  try {
    const sortBy = (req.query.sortBy as string) || 'storeName';
    const sortDirection = (req.query.sortDirection as 'asc' | 'desc') || 'asc';
    
    const data = await deliveryService.getSortedStoreDeliveries(sortBy, sortDirection);
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch sorted deliveries',
      statusCode: 500,
    });
  }
});

export default router;
