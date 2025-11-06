import { SalesDAOJSON } from '../../../data/implementations/json/SalesDAOJSON';
import fs from 'fs/promises';
import path from 'path';

// Mock fs
jest.mock('fs/promises');

describe('SalesDAOJSON', () => {
  let salesDAO: SalesDAOJSON;
  const mockDataPath = path.join(__dirname, '../../../data/data/salesByStore.json');

  beforeEach(() => {
    salesDAO = new SalesDAOJSON();
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should read and parse JSON file', async () => {
      const mockData = {
        stores: [
          {
            storeName: 'Test Store',
            currentSales: 1000000,
            previousYearSales: 950000,
            percentageChange: 5.26,
            transactions: 10000,
          },
        ],
      };

      (fs.readFile as jest.Mock).mockResolvedValue(JSON.stringify(mockData));

      const result = await salesDAO.findAll();

      expect(result).toEqual(mockData);
      expect(fs.readFile).toHaveBeenCalledWith(mockDataPath, 'utf-8');
    });

    it('should handle file read errors', async () => {
      (fs.readFile as jest.Mock).mockRejectedValue(new Error('File not found'));

      await expect(salesDAO.findAll()).rejects.toThrow('Failed to read sales data');
    });
  });

  describe('findById', () => {
    it('should find a store by id', async () => {
      const mockData = {
        stores: [
          { id: '1', storeName: 'Store A', currentSales: 1000000, previousYearSales: 950000, percentageChange: 5.26, transactions: 10000 },
          { id: '2', storeName: 'Store B', currentSales: 500000, previousYearSales: 450000, percentageChange: 11.11, transactions: 5000 },
        ],
      };

      (fs.readFile as jest.Mock).mockResolvedValue(JSON.stringify(mockData));

      const result = await salesDAO.findById('1');

      expect(result).toEqual(mockData.stores[0]);
    });

    it('should return null if store not found', async () => {
      const mockData = {
        stores: [
          { id: '1', storeName: 'Store A', currentSales: 1000000, previousYearSales: 950000, percentageChange: 5.26, transactions: 10000 },
        ],
      };

      (fs.readFile as jest.Mock).mockResolvedValue(JSON.stringify(mockData));

      const result = await salesDAO.findById('999');

      expect(result).toBeNull();
    });
  });
});

