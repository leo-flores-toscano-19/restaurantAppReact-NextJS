# Testing Guide

## Testing Framework Setup

### Backend Tests (Jest + ts-jest)
- **Framework**: Jest with TypeScript support (ts-jest)
- **Test Runner**: Jest
- **Location**: `backend/src/__tests__/`

### Frontend Tests (Jest + React Testing Library)
- **Framework**: Jest with React Testing Library
- **Test Runner**: Jest with jsdom environment
- **Location**: `frontend/__tests__/`

## Running Tests

### Backend Tests

```bash
cd backend
npm install  # Install test dependencies first
npm test     # Run all tests
```

### Frontend Tests

```bash
cd frontend
npm install  # Install test dependencies first
npm test     # Run all tests
npm run test:watch  # Watch mode for development
```

## Test Structure

### Backend Tests

```
backend/src/__tests__/
├── services/
│   └── SalesService.test.ts      # Service layer tests
├── routes/
│   └── sales.routes.test.ts      # API route integration tests
├── utils/
│   └── sorting.test.ts            # Utility function tests
└── data/
    └── implementations/
        └── SalesDAOJSON.test.ts   # DAO implementation tests
```

### Frontend Tests

```
frontend/__tests__/
├── components/
│   ├── dashboard/
│   │   └── Navigation.test.tsx    # Navigation component tests
│   └── views/
│       └── SalesView.test.tsx    # View component tests
```

## Test Examples Created

### 1. Service Tests (Unit Tests)
- **SalesService.test.ts**: Tests business logic
  - `getAllStoreSales()` - Should return all data
  - `getSortedStoreSales()` - Should sort correctly
  - Error handling

### 2. Utility Tests (Unit Tests)
- **sorting.test.ts**: Tests pure sorting function
  - String sorting (asc/desc)
  - Number sorting (asc/desc)
  - Immutability check

### 3. Route Tests (Integration Tests)
- **sales.routes.test.ts**: Tests API endpoints
  - GET `/api/sales/getStoreSales`
  - GET `/api/sales/getStoreSalesSorted`
  - Error responses

### 4. Component Tests
- **Navigation.test.tsx**: Tests navigation component
  - Renders all menu items
  - Highlights active view
  - Calls onViewChange handler

- **SalesView.test.tsx**: Tests sales view component
  - Loading state
  - Data display
  - Error handling

### 5. DAO Tests (Unit Tests)
- **SalesDAOJSON.test.ts**: Tests data access layer
  - File reading
  - Data parsing
  - Error handling

## Writing New Tests

### Backend Service Test Template

```typescript
import { YourService } from '../../services/YourService';
import type { IYourDAO } from '../../data/interfaces/IYourDAO';

const mockDAO: IYourDAO = {
  findAll: jest.fn(),
  // ... other methods
};

describe('YourService', () => {
  let service: YourService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new YourService(mockDAO);
  });

  it('should do something', async () => {
    // Arrange
    const mockData = { /* test data */ };
    (mockDAO.findAll as jest.Mock).mockResolvedValue(mockData);

    // Act
    const result = await service.someMethod();

    // Assert
    expect(result).toEqual(expected);
    expect(mockDAO.findAll).toHaveBeenCalledTimes(1);
  });
});
```

### Frontend Component Test Template

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { YourComponent } from '@/components/YourComponent';

describe('YourComponent', () => {
  it('should render correctly', () => {
    render(<YourComponent />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  it('should handle user interaction', () => {
    const mockHandler = jest.fn();
    render(<YourComponent onClick={mockHandler} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(mockHandler).toHaveBeenCalled();
  });
});
```

## Test Coverage

After running tests, you can generate coverage reports:

### Backend
```bash
cd backend
npm test -- --coverage
```

### Frontend
```bash
cd frontend
npm test -- --coverage
```

## Best Practices

1. **Test Isolation**: Each test should be independent
2. **Mock Dependencies**: Use mocks for external dependencies (DAOs, APIs)
3. **Arrange-Act-Assert**: Structure tests clearly
4. **Test Edge Cases**: Test error conditions, empty data, etc.
5. **Keep Tests Fast**: Unit tests should be quick (< 100ms each)
6. **Descriptive Names**: Test names should describe what they test

## Common Test Patterns

### Testing Async Functions
```typescript
it('should handle async operations', async () => {
  const result = await service.asyncMethod();
  expect(result).toBeDefined();
});
```

### Testing Error Handling
```typescript
it('should handle errors', async () => {
  (mockDAO.findAll as jest.Mock).mockRejectedValue(new Error('Test error'));
  await expect(service.method()).rejects.toThrow('Test error');
});
```

### Testing React Components
```typescript
it('should handle loading state', () => {
  render(<Component loading={true} />);
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
});
```

## Next Steps

To expand test coverage:
1. Add tests for all services (DeliveryService, CriticalIssuesService, etc.)
2. Add tests for all routes
3. Add tests for all React components
4. Add integration tests for full user flows
5. Set up CI/CD to run tests automatically

