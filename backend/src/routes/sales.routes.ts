import express, { Request, Response } from 'express';
import { SalesService } from '../services/SalesService';
import { SalesDAOJSON } from '../data/implementations/json/SalesDAOJSON';

// ========== JSON FILE VERSION (Current) ==========
const salesDAO = new SalesDAOJSON();
const salesService = new SalesService(salesDAO);

// ========== MONGODB VERSION (Future - just swap the 2 lines above) ==========
// import { SalesDAOMongo } from '../data/implementations/mongodb/SalesDAOMongo';
// import { getMongoClient } from '../lib/mongodb';
// const salesDAO = new SalesDAOMongo(await getMongoClient());
// const salesService = new SalesService(salesDAO);

const router = express.Router();

router.get('/getStoreSales', async (req: Request, res: Response) => {
  try {
    const data = await salesService.getAllStoreSales();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch sales',
      statusCode: 500,
    });
  }
});

router.get('/getStoreSalesSorted', async (req: Request, res: Response) => {
  try {
    const sortBy = (req.query.sortBy as string) || 'storeName';
    const sortDirection = (req.query.sortDirection as 'asc' | 'desc') || 'asc';
    
    const data = await salesService.getSortedStoreSales(sortBy, sortDirection);
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch sorted sales',
      statusCode: 500,
    });
  }
});

export default router;

