import { SalesService } from '../../services/SalesService';
import type { ISalesDAO, SalesData } from '../../data/interfaces/ISalesDAO';

// Mock DAO
const mockSalesDAO: ISalesDAO = {
  findAll: jest.fn(),
  findById: jest.fn(),
  save: jest.fn(),
  delete: jest.fn(),
};

describe('SalesService', () => {
  let salesService: SalesService;

  beforeEach(() => {
    jest.clearAllMocks();
    salesService = new SalesService(mockSalesDAO);
  });

  describe('getAllStoreSales', () => {
    it('should return all store sales data', async () => {
      const mockData: SalesData = {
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

      (mockSalesDAO.findAll as jest.Mock).mockResolvedValue(mockData);

      const result = await salesService.getAllStoreSales();

      expect(result).toEqual(mockData);
      expect(mockSalesDAO.findAll).toHaveBeenCalledTimes(1);
    });

    it('should handle errors from DAO', async () => {
      const error = new Error('Database error');
      (mockSalesDAO.findAll as jest.Mock).mockRejectedValue(error);

      await expect(salesService.getAllStoreSales()).rejects.toThrow('Database error');
    });
  });

  describe('getSortedStoreSales', () => {
    it('should return sorted store sales data', async () => {
      const mockData: SalesData = {
        stores: [
          { storeName: 'Store B', currentSales: 500000, previousYearSales: 450000, percentageChange: 11.11, transactions: 5000 },
          { storeName: 'Store A', currentSales: 1000000, previousYearSales: 950000, percentageChange: 5.26, transactions: 10000 },
        ],
      };

      (mockSalesDAO.findAll as jest.Mock).mockResolvedValue(mockData);

      const result = await salesService.getSortedStoreSales('storeName', 'asc');

      expect(result.stores[0].storeName).toBe('Store A');
      expect(result.stores[1].storeName).toBe('Store B');
      expect(mockSalesDAO.findAll).toHaveBeenCalledTimes(1);
    });

    it('should sort by currentSales in descending order', async () => {
      const mockData: SalesData = {
        stores: [
          { storeName: 'Store A', currentSales: 500000, previousYearSales: 450000, percentageChange: 11.11, transactions: 5000 },
          { storeName: 'Store B', currentSales: 1000000, previousYearSales: 950000, percentageChange: 5.26, transactions: 10000 },
        ],
      };

      (mockSalesDAO.findAll as jest.Mock).mockResolvedValue(mockData);

      const result = await salesService.getSortedStoreSales('currentSales', 'desc');

      expect(result.stores[0].currentSales).toBe(1000000);
      expect(result.stores[1].currentSales).toBe(500000);
    });
  });

  describe('getStoreById', () => {
    it('should return a store by id', async () => {
      const mockStore = {
        storeName: 'Test Store',
        currentSales: 1000000,
        previousYearSales: 950000,
        percentageChange: 5.26,
        transactions: 10000,
      };

      (mockSalesDAO.findById as jest.Mock).mockResolvedValue(mockStore);

      const result = await salesService.getStoreById('test-id');

      expect(result).toEqual(mockStore);
      expect(mockSalesDAO.findById).toHaveBeenCalledWith('test-id');
    });
  });
});

