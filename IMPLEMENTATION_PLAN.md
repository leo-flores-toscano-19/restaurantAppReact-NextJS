# Restaurant Manager Dashboard - Implementation Plan

## Project Overview

This document outlines the implementation plan for recreating the Boxlang/ColdBox restaurant manager dashboard application using **React, Next.js, Node.js, and MongoDB** (starting with JSON files).

---

## Architecture Overview

### Technology Stack Mapping

| Original (Boxlang/ColdBox) | New Stack (React/Next.js/Node.js) |
|---------------------------|-----------------------------------|
| **Handlers** (Controllers) | Next.js API Routes + Express.js Routes |
| **Services** (Business Logic) | Node.js Service Classes |
| **Views** (Templates) | React Components |
| **Layouts** | Next.js Layout Components |
| **Data Files** (JSON) | JSON files → Future MongoDB Collections |
| **Dependency Injection** | Manual DI or dependency injection libraries |
| **CSS Framework** | Tailwind CSS (CDN) → Tailwind CSS (Build-time) |

### Architecture Pattern: Service-Oriented Architecture (SOA)

While the original app uses HMVC (Hierarchical MVC), the React/Next.js/Node.js stack will use a **Service-Oriented Architecture** that maintains similar separation of concerns:

```
┌─────────────────────────────────────────────────┐
│           Frontend (Next.js + React)            │
│  ┌───────────────────────────────────────────┐  │
│  │  Pages (App Router)                       │  │
│  │  └─ Components (UI + State Management)  │  │
│  └───────────────────────────────────────────┘  │
└───────────────────┬─────────────────────────────┘
                    │ HTTP/REST API
┌───────────────────▼─────────────────────────────┐
│         Backend (Node.js + Express)             │
│  ┌───────────────────────────────────────────┐  │
│  │  Routes/Controllers (Request Handling)    │  │
│  │  └─ Services (Business Logic)             │  │
│  │      └─ Data Access Layer (JSON/Database)│  │
│  └───────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

---

## Directory Structure

**Principle: One file = One responsibility. Keep files clean, focused, and small.**

```
react-nextjs-restaurant-dashboard/
├── frontend/                          # Next.js application
│   ├── app/                           # Next.js App Router
│   │   ├── api/                       # API routes (if using Next.js API)
│   │   ├── (dashboard)/              # Dashboard route group
│   │   │   └── page.tsx              # Main dashboard page (clean, minimal)
│   │   └── layout.tsx                # Root layout (clean, minimal)
│   ├── components/                    # React components
│   │   ├── dashboard/                 # Dashboard components
│   │   │   ├── DashboardContainer.tsx # Main container (logic only)
│   │   │   ├── DashboardContainer.module.css # Styles if needed
│   │   │   ├── Navigation.tsx        # Navigation component
│   │   │   ├── Navigation.module.css # Navigation styles
│   │   │   ├── ChatPanel.tsx         # Chat panel component
│   │   │   └── ChatPanel.module.css  # Chat styles
│   │   ├── views/                     # View components
│   │   │   ├── SalesView.tsx          # Sales view (clean JSX)
│   │   │   ├── SalesView.module.css   # Sales-specific styles (if needed)
│   │   │   ├── DeliveriesView.tsx
│   │   │   ├── CriticalIssuesView.tsx
│   │   │   ├── PosIssuesView.tsx
│   │   │   ├── PromotionsView.tsx
│   │   │   ├── PerformanceView.tsx
│   │   │   ├── ResponseTimeView.tsx
│   │   │   ├── WeeklyEventsView.tsx
│   │   │   └── CalendarView.tsx
│   │   ├── shared/                    # Shared components
│   │   │   ├── DataTable/
│   │   │   │   ├── DataTable.tsx      # Component (JSX only)
│   │   │   │   ├── DataTable.module.css # Styles
│   │   │   │   ├── DataTable.types.ts  # TypeScript types
│   │   │   │   └── DataTable.utils.ts # Utility functions
│   │   │   ├── LoadingSpinner/
│   │   │   │   ├── LoadingSpinner.tsx
│   │   │   │   └── LoadingSpinner.module.css
│   │   │   └── ErrorMessage/
│   │   │       ├── ErrorMessage.tsx
│   │   │       └── ErrorMessage.module.css
│   ├── hooks/                         # Custom React hooks (one per file)
│   │   ├── useDataFetching.ts         # Data fetching logic
│   │   ├── useViewState.ts            # View state management
│   │   ├── useChat.ts                 # Chat functionality
│   │   └── useSorting.ts              # Sorting logic
│   ├── lib/                           # Utility functions (pure functions)
│   │   ├── api/
│   │   │   ├── apiClient.ts           # API client setup
│   │   │   ├── sales.api.ts           # Sales endpoints
│   │   │   ├── deliveries.api.ts      # Delivery endpoints
│   │   │   └── ...
│   │   ├── utils/
│   │   │   ├── formatters.ts          # Data formatting functions
│   │   │   ├── validators.ts          # Validation functions
│   │   │   └── sorting.ts             # Sorting utilities
│   │   └── constants/
│   │       ├── routes.ts              # Route constants
│   │       └── config.ts              # App configuration
│   ├── types/                         # TypeScript types/interfaces (one per file)
│   │   ├── sales.types.ts             # Sales-related types
│   │   ├── deliveries.types.ts        # Delivery-related types
│   │   ├── common.types.ts            # Shared types
│   │   └── api.types.ts               # API response types
│   └── styles/                        # Global styles
│       ├── globals.css                 # Tailwind CSS imports
│       ├── variables.css               # CSS variables (if needed)
│       └── reset.css                   # CSS reset (if needed)
│
├── backend/                           # Node.js/Express API server
│   ├── src/
│   │   ├── routes/                    # Express routes (Controllers) - Wire up DAOs here
│   │   │   ├── sales.routes.ts        # Switch point: JSON → MongoDB
│   │   │   ├── deliveries.routes.ts
│   │   │   ├── criticalIssues.routes.ts
│   │   │   ├── posIssues.routes.ts
│   │   │   ├── promotions.routes.ts
│   │   │   ├── performance.routes.ts
│   │   │   ├── responseTime.routes.ts
│   │   │   ├── weeklyEvents.routes.ts
│   │   │   ├── calendar.routes.ts
│   │   │   ├── applicationIssue.routes.ts
│   │   │   ├── ticketStatus.routes.ts
│   │   │   ├── feedback.routes.ts
│   │   │   └── configuration.routes.ts
│   │   ├── services/                  # Business logic (Service Layer) - Uses interfaces
│   │   │   ├── SalesService.ts        # Accepts ISalesDAO interface
│   │   │   ├── DeliveryService.ts     # Accepts IDeliveryDAO interface
│   │   │   ├── CriticalIssuesService.ts
│   │   │   ├── PosService.ts
│   │   │   ├── PromotionService.ts
│   │   │   ├── PerformanceService.ts
│   │   │   ├── ResponseTimeService.ts
│   │   │   ├── WeeklyEventsService.ts
│   │   │   ├── ApplicationIssueService.ts
│   │   │   ├── TicketStatusService.ts
│   │   │   ├── FeedbackService.ts
│   │   │   └── ConfigurationService.ts
│   │   ├── data/                      # Data Access Layer (DAO Pattern)
│   │   │   ├── interfaces/            # DAO interfaces (contracts)
│   │   │   │   ├── ISalesDAO.ts       # Interface that both JSON and MongoDB implement
│   │   │   │   ├── IDeliveryDAO.ts
│   │   │   │   ├── ICriticalIssuesDAO.ts
│   │   │   │   └── ... (one interface per feature)
│   │   │   ├── implementations/       # Different implementations
│   │   │   │   ├── json/              # JSON file implementations (current)
│   │   │   │   │   ├── SalesDAOJSON.ts
│   │   │   │   │   ├── DeliveryDAOJSON.ts
│   │   │   │   │   └── ... (one DAO per feature)
│   │   │   │   └── mongodb/           # MongoDB implementations (future)
│   │   │   │       ├── SalesDAOMongo.ts
│   │   │   │       ├── DeliveryDAOMongo.ts
│   │   │   │       └── ... (one DAO per feature)
│   │   │   ├── DAOFactory.ts          # Factory to switch data sources (optional)
│   │   │   └── data/                  # JSON data files
│   │   │       ├── salesByStore.json
│   │   │       ├── storeDeliveries.json
│   │   │       └── ... (copied from Boxlang app)
│   │   ├── lib/                       # Utility libraries
│   │   │   ├── mongodb.ts             # MongoDB connection (future)
│   │   │   └── ...
│   │   ├── utils/                     # Utility functions (pure functions)
│   │   │   ├── sorting.ts             # Sorting logic (used by services)
│   │   │   ├── formatters.ts
│   │   │   └── ...
│   │   ├── middleware/                # Express middleware
│   │   │   ├── errorHandler.ts
│   │   │   └── cors.ts
│   │   ├── types/                     # TypeScript types (shared)
│   │   │   └── index.ts
│   │   └── server.ts                  # Express app setup
│   ├── package.json
│   └── tsconfig.json
│
├── shared/                            # Shared types/utilities (optional)
│   └── types/
│       └── index.ts
│
├── tests/                             # Test files
│   ├── unit/
│   │   └── services/
│   ├── integration/
│   │   └── api/
│   └── e2e/
│
└── README.md
```

---

## Code Organization Principles

### Clean Code Philosophy

**Core Principle: One file = One responsibility. Keep files small, focused, and readable.**

### File Organization Rules

1. **Separate Concerns**
   - **Components**: Only JSX and minimal logic
   - **Hooks**: Extract reusable logic to custom hooks
   - **Utils**: Pure functions in separate files
   - **Types**: TypeScript interfaces/types in dedicated files
   - **Styles**: CSS modules or Tailwind classes (no inline styles)

2. **Component Structure**
   ```typescript
   // ❌ BAD: Everything in one file
   // SalesView.tsx (200+ lines with logic, types, utils mixed)
   
   // ✅ GOOD: Separated into focused files
   // SalesView.tsx (clean JSX, ~50 lines)
   // SalesView.hooks.ts (component-specific hooks)
   // SalesView.types.ts (component-specific types)
   // SalesView.utils.ts (component-specific utilities)
   ```

3. **Clean JSX/HTML**
   ```typescript
   // ❌ BAD: Complex logic inline
   <div className={`px-${spacing} ${isActive ? 'bg-blue' : 'bg-gray'} ${error ? 'border-red' : ''}`}>
     {data.map(item => {
       const processed = processItem(item);
       const formatted = formatData(processed);
       return <div>{formatted}</div>;
     })}
   </div>
   
   // ✅ GOOD: Extract logic, use clean JSX
   const className = getContainerClassName(spacing, isActive, error);
   const processedItems = processItems(data);
   
   <div className={className}>
     {processedItems.map(item => (
       <DataItem key={item.id} item={item} />
     ))}
   </div>
   ```

4. **File Naming Conventions**
   - **Components**: `ComponentName.tsx` (PascalCase)
   - **Hooks**: `useHookName.ts` (camelCase, starts with "use")
   - **Utils**: `utilityName.ts` (camelCase)
   - **Types**: `featureName.types.ts` (camelCase, ends with `.types.ts`)
   - **Services**: `FeatureService.ts` (PascalCase, ends with "Service")
   - **CSS Modules**: `ComponentName.module.css` (matches component)

5. **Component File Size Guidelines**
   - **Components**: Max ~100-150 lines (extract logic if longer)
   - **Hooks**: Max ~50-80 lines
   - **Utils**: Max ~100 lines per function
   - **Types**: One interface/type per file for complex types

### Component Structure Example

**Clean Component Structure:**
```typescript
// components/views/SalesView.tsx (Clean JSX only)
import { SalesViewHeader } from './SalesViewHeader';
import { SalesTable } from './SalesTable';
import { useSalesData } from './useSalesData';
import type { SalesViewProps } from './SalesView.types';
import styles from './SalesView.module.css';

export const SalesView = (props: SalesViewProps) => {
  const { data, loading, error } = useSalesData();
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  
  return (
    <div className={styles.container}>
      <SalesViewHeader />
      <SalesTable data={data} />
    </div>
  );
};
```

**Separated Files:**
```typescript
// components/views/SalesView.types.ts (Types only)
export interface SalesViewProps {
  initialData?: SalesData;
}

export interface SalesData {
  stores: Store[];
  total: number;
}
```

```typescript
// components/views/useSalesData.ts (Logic only)
import { useState, useEffect } from 'react';
import { fetchSalesData } from '@/lib/api/sales.api';
import type { SalesData } from './SalesView.types';

export const useSalesData = () => {
  const [data, setData] = useState<SalesData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    loadData();
  }, []);
  
  const loadData = async () => {
    setLoading(true);
    try {
      const result = await fetchSalesData();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };
  
  return { data, loading, error, refetch: loadData };
};
```

```typescript
// components/views/SalesViewHeader.tsx (Sub-component)
export const SalesViewHeader = () => {
  return (
    <header className="mb-6">
      <h2 className="text-2xl font-bold">Store Sales</h2>
    </header>
  );
};
```

```typescript
// components/views/SalesTable.tsx (Sub-component)
import type { SalesData } from './SalesView.types';

interface SalesTableProps {
  data: SalesData;
}

export const SalesTable = ({ data }: SalesTableProps) => {
  return (
    <table className="min-w-full">
      {/* Table JSX */}
    </table>
  );
};
```

```css
/* components/views/SalesView.module.css (Styles only) */
.container {
  @apply p-6 bg-white rounded-lg shadow;
}
```

### Backend File Organization

**Service Structure:**
```typescript
// services/SalesService.ts (Business logic only)
import { SalesDAO } from '../data/SalesDAO';
import { sortStores } from '../utils/sorting';
import type { SalesData, SortOptions } from '../types/sales.types';

export class SalesService {
  private salesDAO = new SalesDAO();
  
  async getAllStoreSales(): Promise<SalesData> {
    return await this.salesDAO.findAll();
  }
  
  async getSortedStoreSales(options: SortOptions): Promise<SalesData> {
    const data = await this.salesDAO.findAll();
    return sortStores(data, options);
  }
}
```

**Separated Utility:**
```typescript
// utils/sorting.ts (Pure function, no dependencies on services)
import type { SalesData, SortOptions } from '../types/sales.types';

export const sortStores = (data: SalesData, options: SortOptions): SalesData => {
  // Pure sorting logic
  const sorted = [...data.stores].sort((a, b) => {
    // Sorting implementation
  });
  return { ...data, stores: sorted };
};
```

### Code Quality Rules

1. **No Inline Complex Logic**
   - Extract calculations to utility functions
   - Extract conditionals to helper functions
   - Extract data transformations to separate files

2. **Minimal JSX Logic**
   - Use ternary for simple conditionals: `{condition ? <A /> : <B />}`
   - Extract complex conditionals to variables or functions
   - Use `.map()` for lists, but extract item rendering to sub-components

3. **Type Safety**
   - Define types in separate `.types.ts` files
   - Import types explicitly
   - No `any` types (use `unknown` if needed)

4. **Function Purity**
   - Utils should be pure functions (no side effects)
   - Extract impure operations (API calls, state updates) to hooks/services

5. **Import Organization**
   ```typescript
   // 1. React imports
   import { useState, useEffect } from 'react';
   
   // 2. External libraries
   import clsx from 'clsx';
   
   // 3. Internal components
   import { DataTable } from '@/components/shared/DataTable';
   
   // 4. Hooks
   import { useSalesData } from './useSalesData';
   
   // 5. Utils
   import { formatCurrency } from '@/lib/utils/formatters';
   
   // 6. Types
   import type { SalesViewProps } from './SalesView.types';
   
   // 7. Styles
   import styles from './SalesView.module.css';
   ```

### Example: Refactoring from Messy to Clean

**Before (Messy):**
```typescript
// SalesView.tsx - 200+ lines with everything mixed
export const SalesView = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState('name');
  const [sortDir, setSortDir] = useState('asc');
  
  useEffect(() => {
    setLoading(true);
    fetch('/api/sales/getStoreSales')
      .then(res => res.json())
      .then(data => {
        const sorted = data.stores.sort((a, b) => {
          if (sortBy === 'name') {
            return sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
          }
          // ... more sorting logic
        });
        setStores(sorted);
        setLoading(false);
      });
  }, [sortBy, sortDir]);
  
  return (
    <div style={{ padding: '24px', backgroundColor: '#fff' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px' }}>
        Store Sales
      </h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table>
          {stores.map(store => (
            <tr key={store.id}>
              <td>{store.name}</td>
              <td>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(store.sales)}</td>
            </tr>
          ))}
        </table>
      )}
    </div>
  );
};
```

**After (Clean):**
```typescript
// SalesView.tsx - Clean JSX only (~30 lines)
import { SalesViewHeader } from './SalesViewHeader';
import { SalesTable } from './SalesTable';
import { useSalesData } from './useSalesData';
import { useSorting } from './useSorting';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import styles from './SalesView.module.css';

export const SalesView = () => {
  const { data, loading, error } = useSalesData();
  const { sortedData, sortBy, sortDirection, handleSort } = useSorting(data?.stores || []);
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  
  return (
    <div className={styles.container}>
      <SalesViewHeader />
      <SalesTable 
        stores={sortedData} 
        sortBy={sortBy}
        sortDirection={sortDirection}
        onSort={handleSort}
      />
    </div>
  );
};
```

**Separated Files:**
- `useSalesData.ts` - Data fetching logic
- `useSorting.ts` - Sorting logic
- `SalesViewHeader.tsx` - Header component
- `SalesTable.tsx` - Table component
- `SalesView.module.css` - Styles
- `SalesView.types.ts` - Types

---

## Service and DAO Pattern - Easy Data Source Switching

### Design Goal: 2-3 Line Code Change to Switch from JSON to Database

**Critical Requirement:** The architecture must allow switching from JSON files to MongoDB (or any database) with minimal code changes - ideally just 2-3 lines.

### Understanding Service vs DAO Pattern

**Service Layer (Business Logic):**
- Contains business rules and data transformation
- **NEVER directly accesses files or database**
- Uses DAO interface for all data operations
- Example: `SalesService.getSortedStoreSales(sortBy, sortDirection)`

**DAO Layer (Data Access Object) - The Abstraction:**
- **Abstracts data source completely**
- Defines interface that Services depend on
- Implementation can be JSON files, MongoDB, PostgreSQL, etc.
- Provides methods like `findAll()`, `findById()`, `save()`, `delete()`
- **This is the key to easy switching!**

### Implementation Strategy: Interface-Based DAO

**Step 1: Define the DAO Interface (Contract)**
```typescript
// data/interfaces/ISalesDAO.ts - The contract that both implementations follow
export interface ISalesDAO {
  findAll(): Promise<SalesData>;
  findById(id: string): Promise<Store | null>;
  save(data: SalesData): Promise<void>;
  delete(id: string): Promise<void>;
}

export interface SalesData {
  stores: Store[];
  total?: number;
}

export interface Store {
  id?: string;
  storeName: string;
  currentSales: number;
  previousYearSales: number;
  percentageChange: number;
  transactions: number;
}
```

**Step 2: JSON File Implementation**
```typescript
// data/implementations/SalesDAOJSON.ts - JSON file implementation
import fs from 'fs/promises';
import path from 'path';
import type { ISalesDAO, SalesData, Store } from '../interfaces/ISalesDAO';

export class SalesDAOJSON implements ISalesDAO {
  private dataPath = path.join(__dirname, '../../data/salesByStore.json');
  
  async findAll(): Promise<SalesData> {
    const fileContent = await fs.readFile(this.dataPath, 'utf-8');
    return JSON.parse(fileContent);
  }
  
  async findById(id: string): Promise<Store | null> {
    const data = await this.findAll();
    return data.stores.find(store => store.id === id) || null;
  }
  
  async save(data: SalesData): Promise<void> {
    await fs.writeFile(this.dataPath, JSON.stringify(data, null, 2), 'utf-8');
  }
  
  async delete(id: string): Promise<void> {
    const data = await this.findAll();
    data.stores = data.stores.filter(store => store.id !== id);
    await this.save(data);
  }
}
```

**Step 3: MongoDB Implementation (Future)**
```typescript
// data/implementations/SalesDAOMongo.ts - MongoDB implementation
import { MongoClient, Collection } from 'mongodb';
import type { ISalesDAO, SalesData, Store } from '../interfaces/ISalesDAO';

export class SalesDAOMongo implements ISalesDAO {
  private collection: Collection<Store>;
  
  constructor(client: MongoClient) {
    this.collection = client.db('restaurant').collection<Store>('stores');
  }
  
  async findAll(): Promise<SalesData> {
    const stores = await this.collection.find({}).toArray();
    return { stores };
  }
  
  async findById(id: string): Promise<Store | null> {
    return await this.collection.findOne({ _id: id });
  }
  
  async save(data: SalesData): Promise<void> {
    // Upsert all stores
    for (const store of data.stores) {
      await this.collection.replaceOne(
        { _id: store.id },
        store,
        { upsert: true }
      );
    }
  }
  
  async delete(id: string): Promise<void> {
    await this.collection.deleteOne({ _id: id });
  }
}
```

**Step 4: Service Uses DAO Interface (No Direct File/Database Access)**
```typescript
// services/SalesService.ts - Uses interface, not implementation
import type { ISalesDAO, SalesData } from '../data/interfaces/ISalesDAO';
import { sortStores } from '../utils/sorting';

export class SalesService {
  // Accept DAO via constructor (Dependency Injection)
  constructor(private salesDAO: ISalesDAO) {}
  
  async getAllStoreSales(): Promise<SalesData> {
    // Service doesn't know if it's JSON or MongoDB!
    return await this.salesDAO.findAll();
  }
  
  async getSortedStoreSales(
    sortBy: string, 
    sortDirection: 'asc' | 'desc'
  ): Promise<SalesData> {
    const data = await this.salesDAO.findAll();
    // Business logic: sorting (same regardless of data source)
    return sortStores(data, { sortBy, sortDirection });
  }
  
  async getStoreById(id: string) {
    return await this.salesDAO.findById(id);
  }
}
```

**Step 5: Wire Up in Route/Server (THIS IS WHERE YOU SWITCH!)**
```typescript
// routes/sales.routes.ts - Change implementation here (2-3 lines!)
import { SalesService } from '../services/SalesService';

// ========== JSON FILE VERSION (Current) ==========
import { SalesDAOJSON } from '../data/implementations/SalesDAOJSON';
const salesDAO = new SalesDAOJSON();
const salesService = new SalesService(salesDAO);

// ========== MONGODB VERSION (Future - just swap the 2 lines above) ==========
// import { SalesDAOMongo } from '../data/implementations/SalesDAOMongo';
// import { getMongoClient } from '../lib/mongodb';
// const salesDAO = new SalesDAOMongo(await getMongoClient());
// const salesService = new SalesService(salesDAO);

const router = express.Router();

router.get('/getStoreSales', async (req, res) => {
  try {
    const data = await salesService.getAllStoreSales();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sales' });
  }
});
```

### The Magic: Switching in 2-3 Lines!

**Current (JSON Files):**
```typescript
// routes/sales.routes.ts - Lines 3-4
import { SalesDAOJSON } from '../data/implementations/SalesDAOJSON';
const salesDAO = new SalesDAOJSON();
```

**Future (MongoDB):**
```typescript
// routes/sales.routes.ts - Lines 3-4 (just change these!)
import { SalesDAOMongo } from '../data/implementations/SalesDAOMongo';
import { getMongoClient } from '../lib/mongodb';
const salesDAO = new SalesDAOMongo(await getMongoClient());
```

**That's it!** The Service layer doesn't change at all because it depends on the interface, not the implementation.

### Directory Structure for Easy Switching

```
backend/src/
├── data/
│   ├── interfaces/                      # DAO interfaces (contracts)
│   │   ├── ISalesDAO.ts
│   │   ├── IDeliveryDAO.ts
│   │   └── ...
│   ├── implementations/                 # Different implementations
│   │   ├── json/                       # JSON file implementations
│   │   │   ├── SalesDAOJSON.ts
│   │   │   ├── DeliveryDAOJSON.ts
│   │   │   └── ...
│   │   └── mongodb/                    # MongoDB implementations (future)
│   │       ├── SalesDAOMongo.ts
│   │       ├── DeliveryDAOMongo.ts
│   │       └── ...
│   └── data/                           # JSON data files
│       ├── salesByStore.json
│       └── ...
├── services/                           # Services use interfaces, not implementations
│   ├── SalesService.ts
│   └── ...
└── routes/                             # Wire up implementations here (switch point)
    ├── sales.routes.ts
    └── ...
```

### Factory Pattern for Easy Switching

**Even Better: Use a Factory to Switch in One Place**
```typescript
// data/DAOFactory.ts - Central place to switch data sources
import { SalesDAOJSON } from './implementations/json/SalesDAOJSON';
import { SalesDAOMongo } from './implementations/mongodb/SalesDAOMongo';
import type { ISalesDAO } from './interfaces/ISalesDAO';
import { getMongoClient } from '../lib/mongodb';

// Environment variable to switch: DATA_SOURCE=json|mongodb
const DATA_SOURCE = process.env.DATA_SOURCE || 'json';

export const createSalesDAO = async (): Promise<ISalesDAO> => {
  if (DATA_SOURCE === 'mongodb') {
    const client = await getMongoClient();
    return new SalesDAOMongo(client);
  }
  // Default to JSON
  return new SalesDAOJSON();
};

// Usage in routes:
// const salesDAO = await createSalesDAO();
// const salesService = new SalesService(salesDAO);
```

**Switch via environment variable:**
```bash
# .env file
DATA_SOURCE=json        # Use JSON files
# DATA_SOURCE=mongodb  # Use MongoDB
```

**Or in code (one line change):**
```typescript
// data/DAOFactory.ts - Line 8
const DATA_SOURCE = 'mongodb'; // Change this one line!
```

### Complete Example: Sales Feature

**1. Interface (Contract):**
```typescript
// data/interfaces/ISalesDAO.ts
export interface ISalesDAO {
  findAll(): Promise<SalesData>;
}
```

**2. JSON Implementation:**
```typescript
// data/implementations/json/SalesDAOJSON.ts
export class SalesDAOJSON implements ISalesDAO {
  async findAll() { /* read JSON file */ }
}
```

**3. MongoDB Implementation (Future):**
```typescript
// data/implementations/mongodb/SalesDAOMongo.ts
export class SalesDAOMongo implements ISalesDAO {
  async findAll() { /* query MongoDB */ }
}
```

**4. Service (Uses Interface):**
```typescript
// services/SalesService.ts
export class SalesService {
  constructor(private salesDAO: ISalesDAO) {} // Interface, not implementation!
  async getAllStoreSales() {
    return await this.salesDAO.findAll(); // Works with any implementation
  }
}
```

**5. Route (Wire Up - This is where you switch!):**
```typescript
// routes/sales.routes.ts
import { SalesDAOJSON } from '../data/implementations/json/SalesDAOJSON';
// import { SalesDAOMongo } from '../data/implementations/mongodb/SalesDAOMongo'; // Future

const salesDAO = new SalesDAOJSON(); // Change this line to switch!
const salesService = new SalesService(salesDAO);
```

### Benefits of This Approach

1. **Easy Switching**: Change 2-3 lines to switch data sources
2. **Testable**: Easy to mock DAO for testing
3. **Flexible**: Can support multiple data sources simultaneously
4. **Clean Separation**: Services don't know about data source
5. **Type Safe**: TypeScript ensures implementations match interface

### Migration Checklist

When ready to switch to MongoDB:

1. ✅ Create `SalesDAOMongo.ts` implementing `ISalesDAO`
2. ✅ Update `routes/sales.routes.ts` - change 2-3 lines
3. ✅ Test endpoints (no other code changes needed!)
4. ✅ Services, business logic unchanged

**That's the whole migration!**

---

## API Design Patterns

### RESTful Endpoint Structure

**Convention:** `/api/[feature]/[action]`

Examples:
- `GET /api/sales/getStoreSales` - Get all sales data
- `GET /api/sales/getStoreSalesSorted?sortBy=storeName&sortDirection=asc` - Get sorted sales
- `GET /api/criticalIssues/getCriticalIssues` - Get critical issues
- `GET /api/deliveries/getStoreDeliveries` - Get deliveries

### Response Format

**Success Response:**
```json
{
  "stores": [...],
  "total": 100
}
```

**Error Response:**
```json
{
  "error": "Error message",
  "statusCode": 500
}
```

---

## Frontend Architecture (React + Next.js)

### State Management Pattern

**Option 1: React Context + useState (Recommended for this app)**
```typescript
// Context for global state
const DashboardContext = createContext<DashboardState>({
  currentView: 'weeklyevents',
  stores: [],
  loading: false,
  // ...
});

// Custom hook
function useDashboard() {
  const context = useContext(DashboardContext);
  return context;
}
```

**Option 2: Zustand (Lightweight state management)**
```typescript
import create from 'zustand';

interface DashboardStore {
  currentView: string;
  stores: Store[];
  setView: (view: string) => void;
  loadSalesData: () => Promise<void>;
}

const useDashboardStore = create<DashboardStore>((set) => ({
  currentView: 'weeklyevents',
  stores: [],
  setView: (view) => set({ currentView: view }),
  loadSalesData: async () => {
    // Fetch data
  },
}));
```

**Recommendation:** Start with **React Context + useState** for simplicity. If state becomes complex, migrate to Zustand or Redux Toolkit.

### View Switching Pattern

```typescript
// Main dashboard component
const DashboardContainer = () => {
  const { currentView } = useDashboard();
  
  return (
    <div>
      <Navigation />
      {currentView === 'sales' && <SalesView />}
      {currentView === 'deliveries' && <DeliveriesView />}
      {currentView === 'criticalIssues' && <CriticalIssuesView />}
      {/* ... other views */}
    </div>
  );
};
```

### Data Fetching Pattern

```typescript
// Custom hook for data fetching
function useDataFetching<T>(endpoint: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api${endpoint}`);
      if (!response.ok) throw new Error('Failed to fetch');
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [endpoint]);
  
  useEffect(() => {
    fetchData();
  }, [fetchData]);
  
  return { data, loading, error, refetch: fetchData };
}
```

---

## CSS and Styling with Tailwind CSS

### Overview

The original Boxlang application uses **Tailwind CSS via CDN** (`<script src="https://cdn.tailwindcss.com"></script>`). For the Next.js/React application, we'll use **Tailwind CSS properly integrated** via npm, which provides better performance, tree-shaking, and customization options.

**Key Difference:**
- **Original**: Tailwind via CDN (runtime compilation, larger bundle)
- **New Stack**: Tailwind via PostCSS (build-time compilation, optimized bundle)

### Tailwind CSS Setup in Next.js

#### 1. Installation

```bash
cd frontend
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

This creates:
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS configuration

#### 2. Configuration Files

**tailwind.config.js:**
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Custom colors matching original app (if needed)
        primary: {
          50: '#f0f9ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        },
      },
    },
  },
  plugins: [],
}
```

**postcss.config.js:**
```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

#### 3. Global Styles

**styles/globals.css:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom CSS (if needed) */
@layer base {
  body {
    @apply bg-gray-50 text-gray-900;
  }
}

@layer components {
  /* Custom component classes */
  .btn-primary {
    @apply bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded;
  }
  
  .table-header {
    @apply bg-gray-100 text-left font-semibold text-gray-700 px-4 py-3;
  }
}
```

#### 4. Import in Next.js Layout

**app/layout.tsx:**
```typescript
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

### Using Tailwind in React Components

**Example Component:**
```typescript
// components/views/SalesView.tsx
export const SalesView = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Store Sales</h2>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Store Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Current Sales
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {stores.map((store) => (
              <tr key={store.storeName} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {store.storeName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  ${store.currentSales.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
```

### Key Tailwind Concepts for React

#### 1. Conditional Classes
```typescript
// Using template literals
<div className={`px-4 py-2 ${isActive ? 'bg-blue-500' : 'bg-gray-200'}`}>

// Using clsx utility (recommended)
import clsx from 'clsx';

<div className={clsx(
  'px-4 py-2',
  {
    'bg-blue-500': isActive,
    'bg-gray-200': !isActive,
  }
)}>
```

#### 2. Responsive Design
```typescript
// Mobile-first approach
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>

// Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
```

#### 3. Hover and Interactive States
```typescript
<button className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 
                  transition-colors duration-200">
  Click me
</button>
```

#### 4. Loading States
```typescript
{loading && (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
    <span className="ml-2 text-gray-600">Loading...</span>
  </div>
)}
```

### Comparison: Original vs New Stack

| Feature | Original (CDN) | New Stack (Build-time) |
|---------|---------------|------------------------|
| **Setup** | `<script>` tag | npm install + config |
| **Performance** | Runtime compilation | Build-time compilation |
| **Bundle Size** | Full Tailwind (~3MB) | Only used classes (~10-50KB) |
| **Customization** | Limited | Full (theme config) |
| **Purging** | Not available | Automatic unused class removal |
| **Development** | Slower (runtime) | Faster (build-time) |

### Additional CSS Utilities

#### Install clsx for Conditional Classes
```bash
npm install clsx
```

**Usage:**
```typescript
import clsx from 'clsx';

<div className={clsx(
  'base-class',
  condition && 'conditional-class',
  anotherCondition && 'another-class'
)}>
```

#### Optional: tailwind-merge for Class Conflicts
```bash
npm install tailwind-merge
```

**Usage:**
```typescript
import { twMerge } from 'tailwind-merge';

// Prevents class conflicts
<div className={twMerge('px-4 py-2', 'px-8')}> // px-8 wins
```

### Styling Strategy

1. **Utility-First**: Use Tailwind utility classes directly
2. **Component Classes**: Create reusable component classes in `globals.css` for repeated patterns
3. **Custom Colors**: Match original app colors in `tailwind.config.js`
4. **Responsive**: Mobile-first design with Tailwind breakpoints
5. **Dark Mode** (optional): Can be added later if needed

### Design System Matching Original App

Based on the original app screenshots, we'll use:
- **Color Scheme**: Gray/blue tones (professional, minimalistic)
- **Typography**: Clean, readable fonts
- **Spacing**: Consistent padding and margins
- **Tables**: Clean, bordered tables with hover states
- **Buttons**: Minimal, clear CTAs
- **Cards**: White backgrounds with subtle shadows
- **Navigation**: Sidebar or top navigation

### Example: Matching Original Dashboard Layout

```typescript
// Main dashboard container
<div className="min-h-screen bg-gray-50">
  {/* Sidebar Navigation */}
  <aside className="w-64 bg-white shadow-sm fixed left-0 top-0 h-full">
    <nav className="p-4">
      {/* Navigation items */}
    </nav>
  </aside>
  
  {/* Main Content */}
  <main className="ml-64 p-8">
    {/* Dashboard content */}
  </main>
  
  {/* Chat Panel (if visible) */}
  <aside className="w-80 bg-white shadow-lg fixed right-0 top-0 h-full">
    {/* Chat interface */}
  </aside>
</div>
```

### CSS Best Practices

1. **No Inline Styles**: Use Tailwind classes instead
2. **Consistent Spacing**: Use Tailwind spacing scale (p-4, m-2, etc.)
3. **Component Reusability**: Extract common patterns to component classes
4. **Responsive Design**: Always consider mobile, tablet, desktop
5. **Accessibility**: Use semantic HTML and ARIA attributes with Tailwind
6. **Performance**: Let Tailwind purge unused classes automatically

---

## Implementation Phases

### Phase 1: Project Setup (Tasks 1-2)
- Initialize Next.js project with TypeScript
- Set up Node.js/Express backend
- Configure development environment
- Set up package managers and dependencies
- **Install and configure Tailwind CSS** (see CSS and Styling section)
- Set up PostCSS and Tailwind config files
- Create global styles file with Tailwind directives

### Phase 2: Data Layer (Task 3)
- Copy JSON data files from Boxlang app
- Create data access layer (DAO or direct file access)
- Set up TypeScript interfaces for data types

### Phase 3: Backend Services & API (Tasks 4-5)
- Implement all service classes
- Create Express routes/controllers
- Test API endpoints with Postman/Thunder Client

### Phase 4: Frontend Core (Tasks 6-8)
- Build main dashboard page
- Implement state management
- Create view switching logic
- Build navigation component

### Phase 5: Frontend Views (Task 7)
- Create React components for each view
- Implement data fetching hooks
- Add loading and error states

### Phase 6: Advanced Features (Tasks 9-10)
- Build chat interface
- Implement table sorting/filtering
- Add calendar functionality

### Phase 7: Styling (Task 11)
- **Tailwind CSS already set up in Phase 1** - Verify configuration
- Style all components with Tailwind utility classes
- Create reusable component classes in `globals.css` for common patterns
- Match original app design (minimalistic, professional, gray/blue tones)
- Ensure responsive design (mobile-first approach)
- Add hover states, transitions, and loading states
- Style tables, buttons, cards, and navigation to match original aesthetic

### Phase 8: Testing (Tasks 12-13)
- Set up Jest/Vitest
- Write unit tests for services
- Write API integration tests
- Write React component tests

### Phase 9: Documentation (Task 14)
- Document architecture decisions
- Create code comments
- Write README with setup instructions

---

## Key Design Decisions

### 1. Separation of Concerns
- **Routes**: Handle HTTP requests/responses only
- **Services**: All business logic and data processing
- **Components**: Presentation and user interaction only

### 2. TypeScript Throughout
- Use TypeScript for type safety
- Define interfaces for all data structures
- Enable strict mode for better code quality

### 3. API Design
- RESTful endpoints matching original app
- Consistent error handling
- JSON responses

### 4. State Management
- Start simple (Context + useState)
- Scale up if needed (Zustand/Redux)
- Keep state as local as possible

### 5. CSS/Styling Strategy
- **Tailwind CSS** for utility-first styling (same as original)
- Build-time compilation (better performance than CDN)
- Component classes in `globals.css` for reusable patterns
- Mobile-first responsive design
- Match original app's minimalistic, professional aesthetic

### 6. Data Access Abstraction (Critical!)
- **Interface-Based DAO Pattern** - Services depend on interfaces, not implementations
- **Easy Switching** - Change 2-3 lines to switch from JSON to MongoDB
- **No Service Changes** - Business logic stays the same regardless of data source
- **Testable** - Easy to mock DAOs for testing
- **Factory Pattern** - Optional single-point switching via environment variable

### 7. Testing Strategy
- Unit tests for services (business logic)
- Integration tests for API endpoints
- Component tests for React components
- Mock DAOs for isolated service testing

---

## Migration Path to MongoDB - 2-3 Line Switch!

When ready to migrate from JSON to MongoDB, the process is incredibly simple thanks to the interface-based DAO pattern.

### Step-by-Step Migration (Super Easy!)

**Step 1: Install MongoDB Dependencies**
```bash
cd backend
npm install mongodb
# Optionally: npm install mongoose (if you prefer Mongoose over native driver)
```

**Step 2: Create MongoDB Connection Utility**
```typescript
// lib/mongodb.ts
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const client = new MongoClient(uri);

export async function getMongoClient(): Promise<MongoClient> {
  if (!client.isConnected()) {
    await client.connect();
  }
  return client;
}
```

**Step 3: Create MongoDB DAO Implementation**
```typescript
// data/implementations/mongodb/SalesDAOMongo.ts
import { MongoClient, Collection } from 'mongodb';
import type { ISalesDAO, SalesData, Store } from '../../interfaces/ISalesDAO';

export class SalesDAOMongo implements ISalesDAO {
  private collection: Collection<Store>;
  
  constructor(client: MongoClient) {
    this.collection = client.db('restaurant').collection<Store>('stores');
  }
  
  async findAll(): Promise<SalesData> {
    const stores = await this.collection.find({}).toArray();
    return { stores };
  }
  
  async findById(id: string): Promise<Store | null> {
    return await this.collection.findOne({ _id: id });
  }
  
  async save(data: SalesData): Promise<void> {
    for (const store of data.stores) {
      await this.collection.replaceOne(
        { _id: store.id },
        store,
        { upsert: true }
      );
    }
  }
  
  async delete(id: string): Promise<void> {
    await this.collection.deleteOne({ _id: id });
  }
}
```

**Step 4: Switch Implementation in Routes (2-3 Lines!)**

**Before (JSON):**
```typescript
// routes/sales.routes.ts - Lines 3-4
import { SalesDAOJSON } from '../data/implementations/json/SalesDAOJSON';
const salesDAO = new SalesDAOJSON();
```

**After (MongoDB) - Just change these 2-3 lines:**
```typescript
// routes/sales.routes.ts - Lines 3-5 (changed!)
import { SalesDAOMongo } from '../data/implementations/mongodb/SalesDAOMongo';
import { getMongoClient } from '../lib/mongodb';
const salesDAO = new SalesDAOMongo(await getMongoClient());
```

**That's it!** Services, business logic, API endpoints - everything else stays the same!

### Alternative: Using Factory Pattern (Even Easier!)

**Option: Use Factory for Single-Point Switching**

```typescript
// data/DAOFactory.ts - Change one line here, affects all routes!
const DATA_SOURCE = process.env.DATA_SOURCE || 'json'; // Change to 'mongodb'

export const createSalesDAO = async (): Promise<ISalesDAO> => {
  if (DATA_SOURCE === 'mongodb') {
    const client = await getMongoClient();
    return new SalesDAOMongo(client);
  }
  return new SalesDAOJSON();
};
```

**In routes:**
```typescript
// routes/sales.routes.ts
import { createSalesDAO } from '../data/DAOFactory';
const salesDAO = await createSalesDAO();
const salesService = new SalesService(salesDAO);
```

**Switch via environment variable:**
```bash
# .env
DATA_SOURCE=mongodb
```

### Data Migration (One-Time Setup)

**Step 5: Seed MongoDB with JSON Data (One-time script)**
```typescript
// scripts/seed-mongodb.ts
import { getMongoClient } from '../lib/mongodb';
import { SalesDAOJSON } from '../data/implementations/json/SalesDAOJSON';
import { SalesDAOMongo } from '../data/implementations/mongodb/SalesDAOMongo';

async function seed() {
  const jsonDAO = new SalesDAOJSON();
  const jsonData = await jsonDAO.findAll();
  
  const client = await getMongoClient();
  const mongoDAO = new SalesDAOMongo(client);
  
  await mongoDAO.save(jsonData);
  console.log('Data seeded successfully!');
}

seed();
```

**Run once:**
```bash
npm run seed
```

### Migration Checklist

- [ ] Install `mongodb` package
- [ ] Create `lib/mongodb.ts` connection utility
- [ ] Create MongoDB DAO implementations (one per feature)
- [ ] Update routes to use MongoDB DAO (2-3 lines per route)
- [ ] Or use Factory pattern (change one line)
- [ ] Seed MongoDB with JSON data (one-time)
- [ ] Test endpoints (no other changes needed!)
- [ ] Services, business logic unchanged ✅

### What Doesn't Change

- ✅ **Services** - No changes needed
- ✅ **Routes** - Only DAO initialization changes
- ✅ **Business Logic** - Unchanged
- ✅ **API Endpoints** - Same URLs, same responses
- ✅ **Frontend** - No changes needed
- ✅ **Types/Interfaces** - Unchanged

### Benefits of This Approach

1. **Zero Business Logic Changes** - Services stay the same
2. **Easy Testing** - Can test with JSON, deploy with MongoDB
3. **Gradual Migration** - Can migrate one feature at a time
4. **Rollback Easy** - Just change back 2-3 lines
5. **Type Safe** - TypeScript ensures compatibility

---

## Testing Strategy

### Unit Tests (Services)
```typescript
describe('SalesService', () => {
  it('should return all store sales', async () => {
    const service = new SalesService();
    const result = await service.getAllStoreSales();
    expect(result.stores).toHaveLength(10);
  });
  
  it('should sort stores by name ascending', async () => {
    const service = new SalesService();
    const result = await service.getSortedStoreSales('storeName', 'asc');
    expect(result.stores[0].storeName).toBe('Central Market');
  });
});
```

### Integration Tests (API)
```typescript
describe('GET /api/sales/getStoreSales', () => {
  it('should return sales data', async () => {
    const response = await request(app)
      .get('/api/sales/getStoreSales')
      .expect(200);
    
    expect(response.body).toHaveProperty('stores');
  });
});
```

### Component Tests (React)
```typescript
describe('SalesView', () => {
  it('should render sales table', () => {
    render(<SalesView />);
    expect(screen.getByText('Store Name')).toBeInTheDocument();
  });
});
```

---

## Next Steps

1. Review this implementation plan
2. Start with Phase 1: Project Setup
3. Follow the phases sequentially
4. Test each phase before moving to the next
5. Document any deviations or decisions made during implementation

---

## Questions or Clarifications Needed?

- Do you want to use Next.js API routes or separate Express server?
- Preferred state management library? (Context, Zustand, Redux Toolkit)
- Testing framework preference? (Jest, Vitest)
- UI component library? (Tailwind CSS only, or add shadcn/ui, Material-UI?)

Let's discuss and proceed with implementation!

