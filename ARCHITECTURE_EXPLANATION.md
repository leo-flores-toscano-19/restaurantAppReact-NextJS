# Architecture Explanation - Restaurant Manager Dashboard

## Learning Guide for React/Next.js/Node.js Stack

This document explains the architecture and code patterns used in this application, designed for developers new to the React/Next.js/Node.js stack.

---

## Table of Contents

1. [Overview of the Stack](#overview-of-the-stack)
2. [Architecture Layers Explained](#architecture-layers-explained)
3. [How It Maps from Boxlang/ColdBox](#how-it-maps-from-boxlangcoldbox)
4. [Service and DAO Pattern Explained](#service-and-dao-pattern-explained)
5. [Frontend Patterns (React + Next.js)](#frontend-patterns-react--nextjs)
6. [Backend Patterns (Node.js + Express)](#backend-patterns-nodejs--express)
7. [Data Flow Examples](#data-flow-examples)
8. [Key Concepts Explained](#key-concepts-explained)

---

## Overview of the Stack

### What is Next.js?

**Next.js** is a React framework that provides:
- **Server-Side Rendering (SSR)**: Pages can be rendered on the server
- **Static Site Generation (SSG)**: Pre-render pages at build time
- **API Routes**: Build API endpoints alongside your frontend
- **File-based Routing**: Create routes by adding files to folders
- **Built-in Optimizations**: Image optimization, code splitting, etc.

**Why use Next.js instead of plain React?**
- Better performance out of the box
- SEO-friendly (can render on server)
- Easier routing and navigation
- Can combine frontend and backend in one project (optional)

### What is Node.js?

**Node.js** allows JavaScript to run on the server (not just in the browser). It provides:
- File system access
- Database connections
- HTTP server creation
- Package management via npm

**Why use Node.js?**
- Same language (JavaScript/TypeScript) for frontend and backend
- Huge ecosystem of packages (npm)
- Fast and efficient for I/O operations

### What is Express.js?

**Express.js** is a web framework for Node.js that makes it easy to:
- Create REST API endpoints
- Handle HTTP requests/responses
- Add middleware (authentication, logging, etc.)
- Organize routes

**Think of it as:** The "ColdBox" framework equivalent for Node.js

---

## Architecture Layers Explained

### Three-Layer Architecture

```
┌─────────────────────────────────────┐
│   Presentation Layer (Frontend)     │
│   React Components + Next.js        │
│   - User Interface                   │
│   - User Interactions                │
│   - State Management                 │
└──────────────┬──────────────────────┘
               │ HTTP Requests
               │ (REST API)
┌──────────────▼──────────────────────┐
│   Application Layer (Backend)        │
│   Express Routes + Services          │
│   - Request Handling                 │
│   - Business Logic                   │
│   - Data Processing                  │
└──────────────┬──────────────────────┘
               │ Data Access
               │
┌──────────────▼──────────────────────┐
│   Data Layer                         │
│   JSON Files → MongoDB (future)      │
│   - Data Storage                     │
│   - Data Retrieval                   │
└──────────────────────────────────────┘
```

### Layer Responsibilities

#### 1. Presentation Layer (Frontend)
**What it does:**
- Displays data to users
- Handles user clicks, form submissions
- Manages UI state (what's visible, what's loading)
- Makes HTTP requests to backend

**Example:**
```typescript
// React component that displays sales data
const SalesView = () => {
  const [stores, setStores] = useState([]);
  
  useEffect(() => {
    // Make request to backend
    fetch('/api/sales/getStoreSales')
      .then(res => res.json())
      .then(data => setStores(data.stores));
  }, []);
  
  return (
    <table>
      {stores.map(store => (
        <tr key={store.storeName}>
          <td>{store.storeName}</td>
          <td>${store.currentSales}</td>
        </tr>
      ))}
    </table>
  );
};
```

#### 2. Application Layer (Backend)
**What it does:**
- Receives HTTP requests
- Processes business logic (sorting, filtering, calculations)
- Coordinates data access
- Returns JSON responses

**Example:**
```typescript
// Express route (like a Handler in ColdBox)
app.get('/api/sales/getStoreSales', async (req, res) => {
  // Call service to get data
  const salesService = new SalesService();
  const data = await salesService.getAllStoreSales();
  
  // Return JSON response
  res.json(data);
});

// Service (like a Service in ColdBox)
class SalesService {
  async getAllStoreSales() {
    // Access data layer
    const dao = new SalesDAO();
    const data = await dao.findAll();
    return data;
  }
}
```

#### 3. Data Layer
**What it does:**
- Reads/writes data from storage
- Handles file system or database operations
- Abstracts data source details

**Example:**
```typescript
// DAO (Data Access Object)
class SalesDAO {
  async findAll() {
    // Read JSON file
    const fileContent = await fs.readFile('./data/salesByStore.json', 'utf-8');
    return JSON.parse(fileContent);
  }
}
```

---

## How It Maps from Boxlang/ColdBox

### Handler → Route/Controller

**Boxlang/ColdBox:**
```cfml
// handlers/Sales.cfc
component {
    property name="salesService" inject="models.SalesService";
    
    function getStoreSales(event, rc, prc) {
        var salesData = salesService.getAllStoreSales();
        event.renderData(type="json", data=salesData);
    }
}
```

**Node.js/Express:**
```typescript
// routes/sales.routes.ts
import express from 'express';
import { SalesService } from '../services/SalesService';

const router = express.Router();
const salesService = new SalesService();

router.get('/getStoreSales', async (req, res) => {
  const salesData = await salesService.getAllStoreSales();
  res.json(salesData);
});

export default router;
```

**Key Differences:**
- ColdBox uses dependency injection (`inject="models.SalesService"`)
- Express uses manual instantiation or dependency injection libraries
- ColdBox uses `event.renderData()`, Express uses `res.json()`

### Service → Service (Same Concept!)

**Boxlang/ColdBox:**
```cfml
// models/SalesService.cfc
component {
    function getAllStoreSales() {
        var jsonFile = expandPath("/data/salesByStore.json");
        var jsonContent = fileRead(jsonFile);
        return deserializeJSON(jsonContent);
    }
}
```

**Node.js/TypeScript:**
```typescript
// services/SalesService.ts
import fs from 'fs/promises';
import path from 'path';

export class SalesService {
  async getAllStoreSales() {
    const jsonFile = path.join(__dirname, '../data/salesByStore.json');
    const jsonContent = await fs.readFile(jsonFile, 'utf-8');
    return JSON.parse(jsonContent);
  }
}
```

**Key Differences:**
- ColdBox uses `expandPath()` and `fileRead()`
- Node.js uses `path.join()` and `fs.readFile()`
- Node.js uses `async/await` for asynchronous operations
- Same business logic, different syntax!

### View → React Component

**Boxlang/ColdBox:**
```cfml
<!-- views/sales/index.cfm -->
<cfoutput>
  <table>
    <cfloop array="#stores#" index="store">
      <tr>
        <td>#store.storeName#</td>
        <td>#store.currentSales#</td>
      </tr>
    </cfloop>
  </table>
</cfoutput>
```

**React/TypeScript:**
```typescript
// components/views/SalesView.tsx
export const SalesView = () => {
  const [stores, setStores] = useState([]);
  
  return (
    <table>
      {stores.map(store => (
        <tr key={store.storeName}>
          <td>{store.storeName}</td>
          <td>{store.currentSales}</td>
        </tr>
      ))}
    </table>
  );
};
```

**Key Differences:**
- ColdBox uses server-side rendering with CFML tags
- React uses client-side rendering with JSX
- React needs `useState` for data management
- React uses `.map()` instead of `<cfloop>`

---

## Service and DAO Pattern Explained

### Why Separate Service and DAO?

**Service Layer (Business Logic):**
- Contains business rules
- Handles data transformation
- Coordinates multiple data sources
- Example: Sorting, filtering, calculations

**DAO Layer (Data Access):**
- Handles data storage/retrieval
- Abstracts data source (JSON file, MongoDB, etc.)
- Easy to swap data sources later

### Example: Service + DAO Pattern

```typescript
// ========== DAO Layer (Data Access) ==========
// data/SalesDAO.ts
import fs from 'fs/promises';
import path from 'path';

export class SalesDAO {
  private dataPath = path.join(__dirname, '../data/salesByStore.json');
  
  async findAll(): Promise<SalesData> {
    const fileContent = await fs.readFile(this.dataPath, 'utf-8');
    return JSON.parse(fileContent);
  }
  
  async save(data: SalesData): Promise<void> {
    await fs.writeFile(this.dataPath, JSON.stringify(data, null, 2));
  }
}

// ========== Service Layer (Business Logic) ==========
// services/SalesService.ts
import { SalesDAO } from '../data/SalesDAO';

export class SalesService {
  private salesDAO = new SalesDAO();
  
  // Simple data retrieval
  async getAllStoreSales(): Promise<SalesData> {
    return await this.salesDAO.findAll();
  }
  
  // Business logic: Sorting
  async getSortedStoreSales(
    sortBy: string, 
    sortDirection: 'asc' | 'desc'
  ): Promise<SalesData> {
    const data = await this.salesDAO.findAll();
    const stores = data.stores;
    
    // Business logic: Sort the data
    stores.sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      
      // Handle numeric values
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' 
          ? aValue - bValue 
          : bValue - aValue;
      }
      
      // Handle string values
      const aStr = String(aValue).toLowerCase();
      const bStr = String(bValue).toLowerCase();
      return sortDirection === 'asc'
        ? aStr.localeCompare(bStr)
        : bStr.localeCompare(aStr);
    });
    
    return data;
  }
}
```

### When to Use DAO vs Direct Access?

**Use DAO Pattern when:**
- You plan to migrate to MongoDB later
- You want to test easily (mock DAO)
- You have complex data access logic

**Use Direct Access when:**
- Simple prototype/MVP
- Data access is straightforward
- No plans to change data source

**For this project:** We recommend DAO pattern for easier MongoDB migration later.

---

## Frontend Patterns (React + Next.js)

### Component Structure

```typescript
// components/views/SalesView.tsx
'use client'; // Next.js directive for client components

import { useState, useEffect } from 'react';

interface Store {
  storeName: string;
  currentSales: number;
  previousYearSales: number;
  percentageChange: number;
  transactions: number;
}

export const SalesView = () => {
  // State management
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Data fetching
  useEffect(() => {
    loadSalesData();
  }, []);
  
  const loadSalesData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/sales/getStoreSales');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setStores(data.stores);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };
  
  // Render
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <h2>Store Sales</h2>
      <table>
        <thead>
          <tr>
            <th>Store Name</th>
            <th>Current Sales</th>
            <th>Previous Year</th>
            <th>Change %</th>
          </tr>
        </thead>
        <tbody>
          {stores.map(store => (
            <tr key={store.storeName}>
              <td>{store.storeName}</td>
              <td>${store.currentSales.toLocaleString()}</td>
              <td>${store.previousYearSales.toLocaleString()}</td>
              <td>{store.percentageChange}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
```

### Key React Concepts

#### 1. useState Hook
```typescript
const [stores, setStores] = useState<Store[]>([]);
```
- `stores`: Current state value
- `setStores`: Function to update state
- `useState<Store[]>([])`: Initialize with empty array, typed as Store array

#### 2. useEffect Hook
```typescript
useEffect(() => {
  // Code that runs after component renders
  loadSalesData();
}, []); // Empty array = run once on mount
```
- Runs after component renders
- Empty dependency array `[]` = run once
- `[dependency]` = run when dependency changes

#### 3. JSX Syntax
```typescript
{stores.map(store => (
  <tr key={store.storeName}>
    <td>{store.storeName}</td>
  </tr>
))}
```
- `{ }` = JavaScript expression
- `.map()` = Transform array to JSX elements
- `key` prop = Required for list items

### State Management

#### Option 1: Local State (Component-level)
```typescript
const SalesView = () => {
  const [stores, setStores] = useState([]);
  // State only in this component
};
```

#### Option 2: Context API (Global State)
```typescript
// Create context
const DashboardContext = createContext();

// Provider component
const DashboardProvider = ({ children }) => {
  const [currentView, setCurrentView] = useState('sales');
  const [stores, setStores] = useState([]);
  
  return (
    <DashboardContext.Provider value={{ currentView, stores, setView: setCurrentView }}>
      {children}
    </DashboardContext.Provider>
  );
};

// Use in components
const SalesView = () => {
  const { stores, setView } = useContext(DashboardContext);
  // Access global state
};
```

---

## Backend Patterns (Node.js + Express)

### Route Structure

```typescript
// routes/sales.routes.ts
import express from 'express';
import { SalesService } from '../services/SalesService';

const router = express.Router();
const salesService = new SalesService();

// GET /api/sales/getStoreSales
router.get('/getStoreSales', async (req, res) => {
  try {
    const data = await salesService.getAllStoreSales();
    res.json(data);
  } catch (error) {
    res.status(500).json({ 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
});

// GET /api/sales/getStoreSalesSorted?sortBy=storeName&sortDirection=asc
router.get('/getStoreSalesSorted', async (req, res) => {
  try {
    const { sortBy = 'storeName', sortDirection = 'asc' } = req.query;
    const data = await salesService.getSortedStoreSales(
      String(sortBy), 
      sortDirection as 'asc' | 'desc'
    );
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get sorted sales' });
  }
});

export default router;
```

### Express App Setup

```typescript
// server.ts
import express from 'express';
import cors from 'cors';
import salesRoutes from './routes/sales.routes';
import deliveriesRoutes from './routes/deliveries.routes';
// ... other routes

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors()); // Allow frontend to access API
app.use(express.json()); // Parse JSON request bodies

// Routes
app.use('/api/sales', salesRoutes);
app.use('/api/deliveries', deliveriesRoutes);
// ... other routes

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Key Express Concepts

#### 1. Middleware
```typescript
app.use(cors()); // Runs before routes
app.use(express.json()); // Parses request body
```
- Functions that run before route handlers
- Can modify request/response
- Can call `next()` to continue or `res.send()` to stop

#### 2. Route Handlers
```typescript
router.get('/path', async (req, res) => {
  // req = request object (query params, body, etc.)
  // res = response object (send JSON, set status, etc.)
  res.json({ data: 'value' });
});
```

#### 3. Request Object (req)
- `req.query`: URL query parameters (`?sortBy=name`)
- `req.params`: Route parameters (`/users/:id`)
- `req.body`: Request body (for POST/PUT)

#### 4. Response Object (res)
- `res.json(data)`: Send JSON response
- `res.status(500)`: Set HTTP status code
- `res.send('text')`: Send text response

---

## Data Flow Examples

### Example 1: Loading Sales Data

```
User clicks "Sales" button
    ↓
Frontend: SalesView component
    ↓
useEffect hook triggers loadSalesData()
    ↓
fetch('/api/sales/getStoreSales')
    ↓
HTTP GET request to backend
    ↓
Backend: Express route handler
    ↓
router.get('/getStoreSales', ...)
    ↓
Calls SalesService.getAllStoreSales()
    ↓
Service calls SalesDAO.findAll()
    ↓
DAO reads JSON file from filesystem
    ↓
Returns data back up the chain
    ↓
Service returns data to route
    ↓
Route sends JSON response
    ↓
Frontend receives JSON
    ↓
setStores(data.stores) updates state
    ↓
React re-renders component with new data
    ↓
User sees sales table
```

### Example 2: Sorting Sales Data

```
User clicks table header "Store Name"
    ↓
Frontend: handleSort('storeName')
    ↓
Updates sortBy state
    ↓
fetch(`/api/sales/getStoreSalesSorted?sortBy=storeName&sortDirection=asc`)
    ↓
Backend: Express route handler
    ↓
Extracts query params: req.query.sortBy, req.query.sortDirection
    ↓
Calls SalesService.getSortedStoreSales('storeName', 'asc')
    ↓
Service gets all data from DAO
    ↓
Service applies sorting logic (business logic)
    ↓
Returns sorted data
    ↓
Frontend receives sorted JSON
    ↓
Updates stores state
    ↓
Table re-renders with sorted data
```

---

## Key Concepts Explained

### 1. Asynchronous Programming (async/await)

**Why async?**
- File reading, database queries, HTTP requests take time
- Don't want to block the entire program

**Example:**
```typescript
// ❌ Blocking (bad)
const data = fs.readFileSync('file.json'); // Blocks entire program

// ✅ Non-blocking (good)
const data = await fs.readFile('file.json'); // Program continues
```

**Async function:**
```typescript
async function loadData() {
  const data = await fs.readFile('file.json');
  return JSON.parse(data);
}
```

### 2. TypeScript Types

**Why use TypeScript?**
- Catch errors before running code
- Better IDE autocomplete
- Self-documenting code

**Example:**
```typescript
// Define interface
interface Store {
  storeName: string;
  currentSales: number;
}

// Use it
const store: Store = {
  storeName: 'Downtown',
  currentSales: 1000000
};

// TypeScript will error if you try:
store.invalidProperty = 'value'; // ❌ Error!
```

### 3. ES6 Modules (import/export)

**Instead of:**
```javascript
// Old way (CommonJS)
const express = require('express');
module.exports = MyClass;
```

**Use:**
```typescript
// Modern way (ES6)
import express from 'express';
export class MyClass { }
```

### 4. Promises and async/await

**Promise (old way):**
```typescript
fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

**async/await (modern way):**
```typescript
try {
  const response = await fetch('/api/data');
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
```

---

## Common Patterns Summary

### Pattern 1: Fetch Data on Component Mount
```typescript
useEffect(() => {
  loadData();
}, []); // Empty array = run once
```

### Pattern 2: Handle Loading and Error States
```typescript
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

try {
  setLoading(true);
  const data = await fetchData();
  setData(data);
} catch (err) {
  setError(err.message);
} finally {
  setLoading(false);
}
```

### Pattern 3: Service Method Pattern
```typescript
class MyService {
  async getAll() {
    // Get all data
  }
  
  async getSorted(sortBy, direction) {
    const data = await this.getAll();
    // Sort and return
  }
}
```

### Pattern 4: Error Handling in Routes
```typescript
router.get('/path', async (req, res) => {
  try {
    const data = await service.getData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

---

## Next Steps

1. **Start with simple examples** - Get one feature working end-to-end
2. **Understand the data flow** - Trace how data moves from JSON → Service → Route → Component
3. **Practice with TypeScript** - Learn basic types and interfaces
4. **Learn React hooks** - useState, useEffect are essential
5. **Build incrementally** - Add one feature at a time

---

## Resources

- **React Documentation**: https://react.dev/
- **Next.js Documentation**: https://nextjs.org/docs
- **Express.js Documentation**: https://expressjs.com/
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/
- **Node.js Documentation**: https://nodejs.org/docs

---

This architecture maintains the same separation of concerns as the Boxlang/ColdBox application while using modern JavaScript/TypeScript patterns. The concepts are the same, just implemented with different technologies!

