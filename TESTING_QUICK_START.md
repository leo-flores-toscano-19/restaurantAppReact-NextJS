# Testing Quick Start Guide

## 🎯 What Testing Framework?

**Jest** - The industry-standard JavaScript testing framework.

- **Backend**: Jest + ts-jest (TypeScript support)
- **Frontend**: Jest + React Testing Library (Component testing)
- **API**: Supertest (HTTP endpoint testing)

## ✅ Verify Tests Are Working

### Step 1: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend  
cd frontend
npm install
```

### Step 2: Run Tests

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

**Expected Output:**
```
PASS  src/__tests__/services/SalesService.test.ts
PASS  src/__tests__/utils/sorting.test.ts
PASS  src/__tests__/routes/sales.routes.test.ts

Test Suites: 3 passed, 3 total
Tests:       12 passed, 12 total
Time:        2.5s
```

✅ **If you see "Tests: X passed", your tests are working!**

## 📊 Validate Test Coverage

### Generate Coverage Report

```bash
# Backend
cd backend
npm test -- --coverage

# Frontend
cd frontend
npm test -- --coverage
```

### What You'll See

**Terminal Output:**
```
File                  | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------------------|---------|----------|---------|---------|-------------------
All files             |    85.5  |    78.2   |    82.1  |    85.3  |
 services/            |    92.3  |    85.7   |    90.0  |    92.1  |
  SalesService.ts     |    92.3  |    85.7   |    90.0  |    92.1  |
```

**Coverage Metrics Explained:**
- **Statements (Stmts)**: Code statements executed during tests
- **Branches**: If/else conditions tested
- **Functions (Funcs)**: Functions called in tests
- **Lines**: Lines of code executed

### View Detailed Coverage

1. After running with `--coverage`, open in browser:
   ```
   backend/coverage/lcov-report/index.html
   frontend/coverage/lcov-report/index.html
   ```

2. You'll see:
   - 🟢 **Green lines** = Covered by tests
   - 🔴 **Red lines** = Not covered
   - 🟡 **Yellow lines** = Partially covered (branches)

3. Click on any file to see line-by-line coverage

### Coverage Goals

**Minimum Targets:**
- Statements: 80%
- Branches: 75%
- Functions: 80%
- Lines: 80%

**If below target:**
1. Identify files with low coverage
2. Add tests for uncovered code
3. Focus on business logic first

## 📝 How to Add More Tests

### Example 1: Test a Service Method

**Create**: `backend/src/__tests__/services/DeliveryService.test.ts`

```typescript
import { DeliveryService } from '../../services/DeliveryService';
import type { IDeliveryDAO } from '../../data/interfaces/IDeliveryDAO';

// Mock the DAO
const mockDAO: IDeliveryDAO = {
  findAll: jest.fn(),
  findById: jest.fn(),
  save: jest.fn(),
  delete: jest.fn(),
};

describe('DeliveryService', () => {
  let service: DeliveryService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new DeliveryService(mockDAO);
  });

  it('should get all deliveries', async () => {
    // Arrange: Set up mock data
    const mockData = {
      deliveries: [
        { storeName: 'Store A', location: 'Loc A', deliveries: 100, month: 'Jan', provider: 'Prov' }
      ]
    };
    (mockDAO.findAll as jest.Mock).mockResolvedValue(mockData);

    // Act: Call the method
    const result = await service.getAllStoreDeliveries();

    // Assert: Verify the result
    expect(result).toEqual(mockData);
    expect(mockDAO.findAll).toHaveBeenCalledTimes(1);
  });
});
```

**Run**: `npm test` ✅

### Example 2: Test an API Endpoint

**Create**: `backend/src/__tests__/routes/deliveries.routes.test.ts`

```typescript
import request from 'supertest';
import express from 'express';
import deliveriesRoutes from '../../routes/deliveries.routes';

const app = express();
app.use(express.json());
app.use('/api/deliveries', deliveriesRoutes);

describe('GET /api/deliveries/getStoreDeliveries', () => {
  it('should return delivery data', async () => {
    const response = await request(app)
      .get('/api/deliveries/getStoreDeliveries')
      .expect(200);

    expect(response.body).toHaveProperty('deliveries');
    expect(Array.isArray(response.body.deliveries)).toBe(true);
  });
});
```

**Run**: `npm test` ✅

### Example 3: Test a React Component

**Create**: `frontend/__tests__/components/views/DeliveriesView.test.tsx`

```typescript
import { render, screen, waitFor } from '@testing-library/react';
import { DeliveriesView } from '@/components/views/DeliveriesView';

// Mock fetch
global.fetch = jest.fn();

describe('DeliveriesView', () => {
  it('should show loading state', () => {
    (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {}));
    
    render(<DeliveriesView />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('should display delivery data', async () => {
    const mockData = {
      deliveries: [
        { storeName: 'Test Store', location: '123 St', deliveries: 100, month: 'Jan', provider: 'Prov' }
      ]
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    render(<DeliveriesView />);

    await waitFor(() => {
      expect(screen.getByText('Test Store')).toBeInTheDocument();
    });
  });
});
```

**Run**: `npm test` ✅

## 🎓 Test Patterns

### Pattern 1: AAA Pattern (Arrange, Act, Assert)

```typescript
it('should do something', async () => {
  // Arrange: Set up test data
  const mockData = { /* ... */ };
  (mockDAO.findAll as jest.Mock).mockResolvedValue(mockData);

  // Act: Execute code
  const result = await service.method();

  // Assert: Verify results
  expect(result).toEqual(expected);
});
```

### Pattern 2: Testing Async Functions

```typescript
it('should handle async operations', async () => {
  const result = await service.asyncMethod();
  expect(result).toBeDefined();
});
```

### Pattern 3: Testing Error Cases

```typescript
it('should handle errors', async () => {
  (mockDAO.findAll as jest.Mock).mockRejectedValue(new Error('Error'));
  await expect(service.method()).rejects.toThrow('Error');
});
```

### Pattern 4: Testing User Interactions

```typescript
import { fireEvent } from '@testing-library/react';

it('should handle clicks', () => {
  const mockHandler = jest.fn();
  render(<Button onClick={mockHandler} />);
  
  fireEvent.click(screen.getByRole('button'));
  expect(mockHandler).toHaveBeenCalled();
});
```

## 🔍 Verify Everything Works

### Checklist

- [ ] `npm install` completed in both backend and frontend
- [ ] `npm test` runs without errors
- [ ] `npm test -- --coverage` generates coverage report
- [ ] Can open `coverage/lcov-report/index.html` in browser
- [ ] See coverage percentages in terminal
- [ ] Can identify uncovered code (red lines in HTML report)

### Test Commands Summary

```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage

# Watch mode (auto-rerun on file changes)
npm test -- --watch
# or for frontend
npm run test:watch

# Run specific test file
npm test SalesService.test.ts

# Run tests matching pattern
npm test -- --testNamePattern="getAllStoreSales"
```

## 📚 Full Documentation

For complete examples and detailed instructions, see:
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Comprehensive guide
- **[README.md](./README.md)** - Project overview with testing section

## 🎯 Quick Reference

| Task | Command |
|------|---------|
| Run tests | `npm test` |
| Coverage | `npm test -- --coverage` |
| Watch mode | `npm test -- --watch` |
| View report | Open `coverage/lcov-report/index.html` |
| Target coverage | 80% statements, 75% branches |

**That's it! You're ready to test! 🚀**

