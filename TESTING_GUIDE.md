# Testing Guide - Complete Instructions

## Overview

This project uses **Jest** as the testing framework for both backend and frontend code.

- **Backend**: Jest with `ts-jest` for TypeScript support
- **Frontend**: Jest with React Testing Library for component testing
- **API Testing**: Supertest for integration testing

## 🚀 Quick Start: Verifying Tests

### Step 1: Install Test Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2: Run Tests

**Backend Tests:**
```bash
cd backend
npm test
```

**Frontend Tests:**
```bash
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
```

## 📊 Test Coverage Validation

### Generate Coverage Reports

**Backend Coverage:**
```bash
cd backend
npm test -- --coverage
```

**Frontend Coverage:**
```bash
cd frontend
npm test -- --coverage
```

### Coverage Report Output

After running with `--coverage`, you'll see:

```
File                  | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------------------|---------|----------|---------|---------|-------------------
All files             |    85.5  |    78.2   |    82.1  |    85.3  |
 services/            |    92.3  |    85.7   |    90.0  |    92.1  |
  SalesService.ts     |    92.3  |    85.7   |    90.0  |    92.1  |
 routes/              |    88.9  |    80.0   |    87.5  |    88.9  |
  sales.routes.ts     |    88.9  |    80.0   |    87.5  |    88.9  |
```

### View Coverage Reports

Coverage reports are generated in:
- **Backend**: `backend/coverage/`
- **Frontend**: `frontend/coverage/`

Open `coverage/lcov-report/index.html` in your browser for a detailed, interactive coverage report.

### Coverage Thresholds (Optional)

To enforce minimum coverage, add to `jest.config.js`:

```javascript
module.exports = {
  // ... existing config
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};
```

## 🧪 What Testing Framework Are We Using?

### Jest
**Jest** is a JavaScript testing framework developed by Facebook. It's:
- Zero configuration (works out of the box)
- Fast and reliable
- Great TypeScript support
- Built-in mocking and assertions
- Coverage reporting built-in

### Backend: ts-jest
- **ts-jest**: TypeScript preprocessor for Jest
- Allows Jest to run TypeScript test files directly
- No compilation step needed

### Frontend: React Testing Library
- **@testing-library/react**: React component testing utilities
- **@testing-library/jest-dom**: Custom Jest matchers for DOM
- **@testing-library/user-event**: Simulates user interactions

### API Testing: Supertest
- **supertest**: HTTP assertions for testing Express routes
- Tests API endpoints without starting a server

## 📝 How to Add More Tests

### Example 1: Adding a Service Test

**File**: `backend/src/__tests__/services/DeliveryService.test.ts`

```typescript
import { DeliveryService } from '../../services/DeliveryService';
import type { IDeliveryDAO, DeliveryData } from '../../data/interfaces/IDeliveryDAO';

// Mock DAO
const mockDeliveryDAO: IDeliveryDAO = {
  findAll: jest.fn(),
  findById: jest.fn(),
  save: jest.fn(),
  delete: jest.fn(),
};

describe('DeliveryService', () => {
  let deliveryService: DeliveryService;

  beforeEach(() => {
    jest.clearAllMocks();
    deliveryService = new DeliveryService(mockDeliveryDAO);
  });

  describe('getAllStoreDeliveries', () => {
    it('should return all delivery data', async () => {
      // Arrange
      const mockData: DeliveryData = {
        deliveries: [
          {
            storeName: 'Test Store',
            location: '123 Test St',
            deliveries: 100,
            month: 'January',
            provider: 'Test Provider',
          },
        ],
      };

      (mockDeliveryDAO.findAll as jest.Mock).mockResolvedValue(mockData);

      // Act
      const result = await deliveryService.getAllStoreDeliveries();

      // Assert
      expect(result).toEqual(mockData);
      expect(mockDeliveryDAO.findAll).toHaveBeenCalledTimes(1);
    });

    it('should handle errors gracefully', async () => {
      const error = new Error('Database error');
      (mockDeliveryDAO.findAll as jest.Mock).mockRejectedValue(error);

      await expect(deliveryService.getAllStoreDeliveries()).rejects.toThrow('Database error');
    });
  });

  describe('getSortedStoreDeliveries', () => {
    it('should return sorted deliveries by store name', async () => {
      const mockData: DeliveryData = {
        deliveries: [
          { storeName: 'Store B', location: 'Loc B', deliveries: 100, month: 'Jan', provider: 'Prov' },
          { storeName: 'Store A', location: 'Loc A', deliveries: 200, month: 'Jan', provider: 'Prov' },
        ],
      };

      (mockDeliveryDAO.findAll as jest.Mock).mockResolvedValue(mockData);

      const result = await deliveryService.getSortedStoreDeliveries('storeName', 'asc');

      expect(result.deliveries[0].storeName).toBe('Store A');
      expect(result.deliveries[1].storeName).toBe('Store B');
    });
  });
});
```

### Example 2: Adding a Route/API Test

**File**: `backend/src/__tests__/routes/deliveries.routes.test.ts`

```typescript
import request from 'supertest';
import express from 'express';
import deliveriesRoutes from '../../routes/deliveries.routes';

// Create test app
const app = express();
app.use(express.json());
app.use('/api/deliveries', deliveriesRoutes);

describe('Deliveries Routes', () => {
  describe('GET /api/deliveries/getStoreDeliveries', () => {
    it('should return delivery data', async () => {
      const response = await request(app)
        .get('/api/deliveries/getStoreDeliveries')
        .expect(200);

      expect(response.body).toHaveProperty('deliveries');
      expect(Array.isArray(response.body.deliveries)).toBe(true);
      expect(response.body.deliveries.length).toBeGreaterThan(0);
    });

    it('should return deliveries with correct structure', async () => {
      const response = await request(app)
        .get('/api/deliveries/getStoreDeliveries')
        .expect(200);

      const delivery = response.body.deliveries[0];
      expect(delivery).toHaveProperty('storeName');
      expect(delivery).toHaveProperty('location');
      expect(delivery).toHaveProperty('deliveries');
      expect(delivery).toHaveProperty('month');
      expect(delivery).toHaveProperty('provider');
    });
  });

  describe('GET /api/deliveries/getStoreDeliveriesSorted', () => {
    it('should return sorted deliveries', async () => {
      const response = await request(app)
        .get('/api/deliveries/getStoreDeliveriesSorted?sortBy=storeName&sortDirection=asc')
        .expect(200);

      expect(response.body).toHaveProperty('deliveries');
      expect(Array.isArray(response.body.deliveries)).toBe(true);
    });

    it('should handle missing query parameters', async () => {
      const response = await request(app)
        .get('/api/deliveries/getStoreDeliveriesSorted')
        .expect(200);

      expect(response.body).toHaveProperty('deliveries');
    });
  });

  describe('Error Handling', () => {
    it('should return 500 on server errors', async () => {
      // This would require mocking the service to throw an error
      // Implementation depends on your error handling setup
    });
  });
});
```

### Example 3: Adding a Component Test

**File**: `frontend/__tests__/components/views/DeliveriesView.test.tsx`

```typescript
import { render, screen, waitFor } from '@testing-library/react';
import { DeliveriesView } from '@/components/views/DeliveriesView';

// Mock fetch globally
global.fetch = jest.fn();

describe('DeliveriesView', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it('should display loading state initially', () => {
    (global.fetch as jest.Mock).mockImplementation(
      () => new Promise(() => {}) // Never resolves
    );

    render(<DeliveriesView />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('should display delivery data after loading', async () => {
    const mockData = {
      deliveries: [
        {
          storeName: 'Test Store',
          location: '123 Test St',
          deliveries: 100,
          month: 'January',
          provider: 'Test Provider',
        },
      ],
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    render(<DeliveriesView />);

    await waitFor(() => {
      expect(screen.getByText('Store Deliveries')).toBeInTheDocument();
      expect(screen.getByText('Test Store')).toBeInTheDocument();
      expect(screen.getByText('123 Test St')).toBeInTheDocument();
    });
  });

  it('should display error message on fetch failure', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(
      new Error('Network error')
    );

    render(<DeliveriesView />);

    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });

  it('should display all delivery columns', async () => {
    const mockData = {
      deliveries: [
        {
          storeName: 'Test Store',
          location: '123 Test St',
          deliveries: 100,
          month: 'January',
          provider: 'Test Provider',
        },
      ],
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    render(<DeliveriesView />);

    await waitFor(() => {
      expect(screen.getByText('Store Name')).toBeInTheDocument();
      expect(screen.getByText('Location')).toBeInTheDocument();
      expect(screen.getByText('Deliveries')).toBeInTheDocument();
      expect(screen.getByText('Month')).toBeInTheDocument();
      expect(screen.getByText('Provider')).toBeInTheDocument();
    });
  });
});
```

### Example 4: Adding a Utility Function Test

**File**: `backend/src/__tests__/utils/formatters.test.ts`

```typescript
import { formatCurrency, formatPercentage } from '../../utils/formatters';

describe('Formatters', () => {
  describe('formatCurrency', () => {
    it('should format numbers as currency', () => {
      expect(formatCurrency(1000000)).toBe('$1,000,000.00');
      expect(formatCurrency(1234.56)).toBe('$1,234.56');
    });

    it('should handle zero', () => {
      expect(formatCurrency(0)).toBe('$0.00');
    });

    it('should handle negative numbers', () => {
      expect(formatCurrency(-1000)).toBe('-$1,000.00');
    });
  });

  describe('formatPercentage', () => {
    it('should format numbers as percentages', () => {
      expect(formatPercentage(5.26)).toBe('5.26%');
      expect(formatPercentage(-4.0)).toBe('-4.00%');
    });

    it('should handle zero', () => {
      expect(formatPercentage(0)).toBe('0.00%');
    });
  });
});
```

## 🎯 Test Patterns and Best Practices

### 1. Test Structure (AAA Pattern)

```typescript
it('should do something specific', async () => {
  // Arrange: Set up test data and mocks
  const mockData = { /* ... */ };
  (mockDAO.findAll as jest.Mock).mockResolvedValue(mockData);

  // Act: Execute the code being tested
  const result = await service.method();

  // Assert: Verify the results
  expect(result).toEqual(expected);
});
```

### 2. Mocking Dependencies

```typescript
// Mock an interface
const mockDAO: ISalesDAO = {
  findAll: jest.fn(),
  findById: jest.fn(),
  save: jest.fn(),
  delete: jest.fn(),
};

// Mock return values
(mockDAO.findAll as jest.Mock).mockResolvedValue(mockData);
(mockDAO.findAll as jest.Mock).mockRejectedValue(new Error('Error'));
```

### 3. Testing Async Functions

```typescript
it('should handle async operations', async () => {
  const result = await service.asyncMethod();
  expect(result).toBeDefined();
});

// Or with waitFor for React components
await waitFor(() => {
  expect(screen.getByText('Expected')).toBeInTheDocument();
});
```

### 4. Testing Error Cases

```typescript
it('should handle errors gracefully', async () => {
  (mockDAO.findAll as jest.Mock).mockRejectedValue(
    new Error('Database error')
  );

  await expect(service.method()).rejects.toThrow('Database error');
});
```

### 5. Testing User Interactions

```typescript
import { fireEvent } from '@testing-library/react';

it('should handle button clicks', () => {
  const mockHandler = jest.fn();
  render(<Button onClick={mockHandler} />);
  
  fireEvent.click(screen.getByRole('button'));
  expect(mockHandler).toHaveBeenCalledTimes(1);
});
```

## 📈 Coverage Goals

### Recommended Coverage Targets

- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

### What to Test

**High Priority:**
- ✅ All service methods
- ✅ All API endpoints
- ✅ Business logic (sorting, calculations)
- ✅ Error handling

**Medium Priority:**
- ✅ Component rendering
- ✅ User interactions
- ✅ Data transformations

**Lower Priority:**
- Utility functions (if simple)
- Helper functions (if trivial)

## 🔍 Verifying Test Coverage

### Step 1: Run Tests with Coverage

```bash
# Backend
cd backend
npm test -- --coverage

# Frontend
cd frontend
npm test -- --coverage
```

### Step 2: Check Coverage Report

The terminal will show a summary table:

```
File                  | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------------------|---------|----------|---------|---------|-------------------
All files             |    85.5  |    78.2   |    82.1  |    85.3  |
 services/            |    92.3  |    85.7   |    90.0  |    92.1  |
  SalesService.ts     |    92.3  |    85.7   |    90.0  |    92.1  |
```

### Step 3: View Detailed HTML Report

1. Open `coverage/lcov-report/index.html` in your browser
2. Navigate through files to see:
   - Which lines are covered (green)
   - Which lines are not covered (red)
   - Branch coverage details
   - Function coverage details

### Step 4: Identify Gaps

Look for files with low coverage:
- Red lines = not tested
- Yellow lines = partially tested (branches)
- Add tests for uncovered code

## 🛠️ Watch Mode (Development)

Run tests in watch mode for faster development:

```bash
# Backend
cd backend
npm test -- --watch

# Frontend
cd frontend
npm run test:watch
```

Watch mode will:
- Re-run tests when files change
- Show only tests related to changed files
- Provide interactive options (press 'a' to run all tests)

## 📋 Test Checklist

When adding a new feature, write tests for:

- [ ] Service methods (business logic)
- [ ] API endpoints (routes)
- [ ] React components (if applicable)
- [ ] Error handling
- [ ] Edge cases (empty data, null values, etc.)
- [ ] User interactions (clicks, form submissions)

## 🐛 Troubleshooting

### Tests Not Running

1. **Check dependencies:**
   ```bash
   npm install
   ```

2. **Check Jest config:**
   - Verify `jest.config.js` exists
   - Check file paths in config

3. **Clear Jest cache:**
   ```bash
   npm test -- --clearCache
   ```

### TypeScript Errors in Tests

1. Ensure `@types/jest` is installed
2. Check `tsconfig.json` includes test files
3. Verify Jest preset is set correctly

### Coverage Not Generating

1. Run with `--coverage` flag
2. Check `coverage/` directory is created
3. Ensure no `.gitignore` is blocking coverage files

## 📚 Additional Resources

- **Jest Documentation**: https://jestjs.io/docs/getting-started
- **React Testing Library**: https://testing-library.com/react
- **Supertest**: https://github.com/visionmedia/supertest
- **ts-jest**: https://kulshekhar.github.io/ts-jest/

## 🎓 Example: Complete Test Suite for a Feature

Here's a complete example for testing a new feature from start to finish:

### 1. Service Test
```typescript
// backend/src/__tests__/services/NewFeatureService.test.ts
describe('NewFeatureService', () => {
  // Test all methods
});
```

### 2. Route Test
```typescript
// backend/src/__tests__/routes/newFeature.routes.test.ts
describe('NewFeature Routes', () => {
  // Test all endpoints
});
```

### 3. Component Test
```typescript
// frontend/__tests__/components/views/NewFeatureView.test.tsx
describe('NewFeatureView', () => {
  // Test rendering, interactions, data loading
});
```

### 4. Run All Tests
```bash
npm test
npm test -- --coverage
```

## ✅ Summary

- **Framework**: Jest (with ts-jest and React Testing Library)
- **Run Tests**: `npm test`
- **Coverage**: `npm test -- --coverage`
- **Watch Mode**: `npm test -- --watch` or `npm run test:watch`
- **Reports**: Check `coverage/lcov-report/index.html`

This testing setup ensures your code is reliable, maintainable, and ready for production! 🚀

