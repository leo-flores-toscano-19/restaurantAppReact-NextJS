# Restaurant Manager Dashboard

A modern restaurant manager dashboard application built with React, Next.js, Node.js, and Express.

## 🏗️ Architecture

This application follows a clean architecture pattern with:
- **Interface-based DAO pattern** for easy data source switching (JSON → MongoDB)
- **Service layer** for business logic
- **Clean separation** of concerns (components, hooks, utils, types in separate files)
- **Full TypeScript** support throughout

## 📁 Project Structure

```
React&NextJS/
├── frontend/          # Next.js + React application
├── backend/           # Express.js API server
├── IMPLEMENTATION_PLAN.md
├── ARCHITECTURE_EXPLANATION.md
├── TESTING_GUIDE.md
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- (Optional) MongoDB for future database integration

### Installation

1. **Install Frontend Dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

**Note:** You may see deprecation warnings for `inflight` and `glob` packages. These come from Jest's dependencies and are harmless. See [DEPRECATION_WARNINGS.md](./DEPRECATION_WARNINGS.md) for details.

### Running the Application

1. **Start Backend Server:**
   ```bash
   cd backend
   npm run dev
   ```
   Server runs on http://localhost:3001

2. **Start Frontend (in a new terminal):**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend runs on http://localhost:3000

## 📊 Features

- ✅ Sales data visualization with sortable columns
- ✅ Deliveries tracking by store
- ✅ Critical issues management with impact indicators
- ✅ Multi-agent chat interface
- ✅ Clean, modern UI with Tailwind CSS
- ✅ Full TypeScript support
- ✅ Unit and integration tests

## 🧪 Testing

### Testing Framework

This project uses **Jest** as the primary testing framework:
- **Backend**: Jest with `ts-jest` for TypeScript support
- **Frontend**: Jest with React Testing Library for component testing
- **API Testing**: Supertest for integration testing

### Quick Start: Running Tests

**1. Install Test Dependencies:**
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

**2. Run All Tests:**
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

**3. Run Tests in Watch Mode (Development):**
```bash
# Backend
cd backend
npm test -- --watch

# Frontend
cd frontend
npm run test:watch
```

### Test Coverage Validation

**Generate Coverage Reports:**
```bash
# Backend coverage
cd backend
npm test -- --coverage

# Frontend coverage
cd frontend
npm test -- --coverage
```

**View Coverage Reports:**
1. Coverage reports are generated in `coverage/` directory
2. Open `coverage/lcov-report/index.html` in your browser for interactive report
3. Terminal shows summary table with coverage percentages

**Coverage Metrics:**
- **Statements**: Percentage of code statements executed
- **Branches**: Percentage of conditional branches tested
- **Functions**: Percentage of functions called
- **Lines**: Percentage of lines executed

**Recommended Coverage Targets:**
- Statements: 80%+
- Branches: 75%+
- Functions: 80%+
- Lines: 80%+

### Test Structure

**Backend Tests:**
```
backend/src/__tests__/
├── services/          # Service layer unit tests
├── routes/            # API route integration tests
├── utils/             # Utility function tests
└── data/              # DAO implementation tests
```

**Frontend Tests:**
```
frontend/__tests__/
├── components/        # React component tests
│   ├── dashboard/
│   └── views/
```

### Adding New Tests

**Example: Adding a Service Test**
```typescript
// backend/src/__tests__/services/YourService.test.ts
import { YourService } from '../../services/YourService';

describe('YourService', () => {
  it('should do something', async () => {
    // Arrange
    const mockData = { /* test data */ };
    
    // Act
    const result = await service.method();
    
    // Assert
    expect(result).toEqual(expected);
  });
});
```

**Example: Adding a Component Test**
```typescript
// frontend/__tests__/components/YourComponent.test.tsx
import { render, screen } from '@testing-library/react';
import { YourComponent } from '@/components/YourComponent';

describe('YourComponent', () => {
  it('should render correctly', () => {
    render(<YourComponent />);
    expect(screen.getByText('Expected')).toBeInTheDocument();
  });
});
```

### Verifying Tests

**1. Run Tests:**
```bash
npm test
```

**2. Check Coverage:**
```bash
npm test -- --coverage
```

**3. View HTML Report:**
- Open `coverage/lcov-report/index.html` in browser
- Navigate through files to see:
  - ✅ Green lines = covered by tests
  - ❌ Red lines = not covered
  - 🟡 Yellow lines = partially covered (branches)

**4. Identify Gaps:**
- Look for files with low coverage (< 80%)
- Add tests for uncovered code
- Focus on business logic and error handling first

### Documentation

- **[TESTING_QUICK_START.md](./TESTING_QUICK_START.md)** - Quick start guide for verifying tests
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Complete testing guide with examples
- **[TESTING.md](./TESTING.md)** - Quick reference for testing patterns

## ⚠️ Deprecation Warnings

During `npm install`, you may see warnings about:
- `inflight@1.0.6` - deprecated package
- `glob@7.2.3` - should use v9+

**These warnings are harmless and come from Jest's dependencies.** They don't affect:
- ✅ Application functionality
- ✅ Test execution
- ✅ Build process

See [DEPRECATION_WARNINGS.md](./DEPRECATION_WARNINGS.md) for detailed explanation and solutions.

## 🔄 Switching from JSON to MongoDB

The architecture is designed for easy switching. To switch from JSON files to MongoDB:

1. Create MongoDB DAO implementation (following `SalesDAOMongo.ts` pattern)
2. In `routes/sales.routes.ts`, change these 2-3 lines:
   ```typescript
   // From:
   const salesDAO = new SalesDAOJSON();
   
   // To:
   import { SalesDAOMongo } from '../data/implementations/mongodb/SalesDAOMongo';
   const salesDAO = new SalesDAOMongo(await getMongoClient());
   ```

That's it! Services and business logic remain unchanged.

## 📝 Development Status

✅ **All core features implemented!**

- Phase 1: Project Setup ✅
- Phase 2: Data Layer ✅
- Phase 3: Backend Services & API ✅
- Phase 4: Frontend Core ✅
- Phase 5: Frontend Views ✅
- Phase 6: Chat Interface ✅
- Phase 6: Sorting Functionality ✅
- Phase 7: Styling ✅
- Phase 8: Testing Framework ✅

See `BUILD_STATUS.md` for detailed progress.

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express.js, TypeScript
- **Data:** JSON files (easily switchable to MongoDB)
- **Testing:** Jest, React Testing Library, Supertest

## 📚 Documentation

- **[IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md)** - Detailed implementation guide
- **[ARCHITECTURE_EXPLANATION.md](./ARCHITECTURE_EXPLANATION.md)** - Learning guide for the stack
- **[TESTING_QUICK_START.md](./TESTING_QUICK_START.md)** - Quick start: Verify tests & coverage
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Complete testing guide with examples
- **[TESTING.md](./TESTING.md)** - Quick reference for testing patterns
- **[DEPRECATION_WARNINGS.md](./DEPRECATION_WARNINGS.md)** - Explanation of npm warnings
- **[SETUP.md](./SETUP.md)** - Setup instructions

## 🎯 Next Steps (Optional Enhancements)

1. Add remaining views (POS Issues, Promotions, Performance, etc.)
2. Add more menu options to match original app
3. Enhance chat with more agent types
4. Add filtering/search functionality
5. Add data export features
6. Set up CI/CD pipeline

## 📄 License

ISC
