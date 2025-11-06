# Setup Instructions

## Prerequisites

Node.js 18+ and npm must be installed. If you don't have it:

### Install Node.js (macOS)

**Option 1: Using Homebrew (Recommended)**
```bash
brew install node
```

**Option 2: Using NVM (Node Version Manager)**
```bash
# Install nvm first
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Then install Node.js
nvm install 18
nvm use 18
```

**Option 3: Download from nodejs.org**
Visit https://nodejs.org/ and download the LTS version

### Verify Installation
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

## Installation Steps

1. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Install Frontend Dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

## Running the Application

### Terminal 1 - Backend Server
```bash
cd backend
npm run dev
```
Backend will run on: http://localhost:3001

### Terminal 2 - Frontend Server
```bash
cd frontend
npm run dev
```
Frontend will run on: http://localhost:3000

## Open in Browser

Once both servers are running, open:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001/api/sales/getStoreSales

## Troubleshooting

### Port Already in Use
If port 3000 or 3001 is already in use:
- Backend: Change `PORT` in `backend/src/server.ts` or set `PORT=3002` environment variable
- Frontend: Run `npm run dev -- -p 3002` to use a different port

### CORS Issues
If you see CORS errors, ensure:
- Backend server is running
- Frontend is calling `http://localhost:3001` (check `SalesView.tsx`)

### Module Not Found Errors
Make sure you've run `npm install` in both `frontend` and `backend` directories.

