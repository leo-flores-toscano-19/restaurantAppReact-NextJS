import request from 'supertest';
import express from 'express';
import salesRoutes from '../../routes/sales.routes';

// Create test app
const app = express();
app.use(express.json());
app.use('/api/sales', salesRoutes);

describe('Sales Routes', () => {
  describe('GET /api/sales/getStoreSales', () => {
    it('should return store sales data', async () => {
      const response = await request(app)
        .get('/api/sales/getStoreSales')
        .expect(200);

      expect(response.body).toHaveProperty('stores');
      expect(Array.isArray(response.body.stores)).toBe(true);
      expect(response.body.stores.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/sales/getStoreSalesSorted', () => {
    it('should return sorted store sales data', async () => {
      const response = await request(app)
        .get('/api/sales/getStoreSalesSorted?sortBy=storeName&sortDirection=asc')
        .expect(200);

      expect(response.body).toHaveProperty('stores');
      expect(Array.isArray(response.body.stores)).toBe(true);
    });

    it('should handle invalid sort parameters gracefully', async () => {
      const response = await request(app)
        .get('/api/sales/getStoreSalesSorted?sortBy=invalidField&sortDirection=asc')
        .expect(200);

      expect(response.body).toHaveProperty('stores');
    });
  });
});

