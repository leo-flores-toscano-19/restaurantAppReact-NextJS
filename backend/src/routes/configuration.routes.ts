import express, { Request, Response } from 'express';
import { ConfigurationService } from '../services/ConfigurationService';
import { ConfigurationDAOJSON } from '../data/implementations/json/ConfigurationDAOJSON';

const configurationDAO = new ConfigurationDAOJSON();
const configurationService = new ConfigurationService(configurationDAO);

const router = express.Router();

router.get('/getConfiguration', async (req: Request, res: Response) => {
  try {
    const config = await configurationService.getRandomConfiguration();
    res.json(config);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch configuration',
      statusCode: 500,
    });
  }
});

router.get('/getAllConfiguration', async (req: Request, res: Response) => {
  try {
    const data = await configurationService.getAllConfiguration();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch all configuration',
      statusCode: 500,
    });
  }
});

export default router;

