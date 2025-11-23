# How to Run the Restaurant Manager Dashboard

Quick start guide to get the application running on your local machine.

## 📋 Prerequisites

- **Node.js** 18 or higher
- **npm** (comes with Node.js)
- **Terminal/Command Line** access

### Verify Installation

```bash
node --version  # Should show v18.0.0 or higher
npm --version   # Should show 8.0.0 or higher
```

---

## 🚀 Quick Start

### Option 1: Automated Scripts (Recommended) ⚡

The easiest way to start the application is using the provided start scripts. They will automatically start both servers and open your browser.

#### On Mac/Linux:
```bash
./start.sh
```

#### On Windows:
```cmd
start.bat
```

The script will:
- ✅ Check for Node.js and npm
- ✅ Start the backend server on port 3001
- ✅ Start the frontend server on port 3000
- ✅ Automatically open your browser to http://localhost:3000
- ✅ Show status messages and instructions

**To stop the servers:**
- **Mac/Linux:** Run `./stop.sh` or press `Ctrl + C` in the terminal
- **Windows:** Run `stop.bat` or close the server windows

---

### Option 2: Manual Start (Alternative)

If you prefer to start the servers manually or need more control:

#### Step 1: Install Dependencies

**Install Backend Dependencies:**
```bash
cd backend
npm install
```

**Install Frontend Dependencies:**
```bash
cd frontend
npm install
```

**Note:** You may see deprecation warnings for `inflight` and `glob`. These are harmless and come from Jest's dependencies. They don't affect functionality.

#### Step 2: Start the Backend Server

Open a terminal and run:

```bash
cd backend
npm run dev
```

You should see:
```
🚀 Server running on port 3001
```

The backend API is now running at **http://localhost:3001**

#### Step 3: Start the Frontend Server

Open a **new terminal window** and run:

```bash
cd frontend
npm run dev
```

You should see:
```
  ▲ Next.js 14.2.5
  - Local:        http://localhost:3000
```

The frontend is now running at **http://localhost:3000**

#### Step 4: Open in Browser

Open your web browser and navigate to:
- **http://localhost:3000**

The application should load and be fully functional!

---

## 🛑 Stopping the Servers

### Using Stop Scripts (Recommended):
- **Mac/Linux:** Run `./stop.sh` in the project root
- **Windows:** Run `stop.bat` in the project root

### Manual Stop:
- Press `Ctrl + C` in each terminal window where the servers are running

---

## 📝 Available Scripts

### Project-Level Scripts

**Start Application:**
- **Mac/Linux:** `./start.sh` - Starts both servers and opens browser
- **Windows:** `start.bat` - Starts both servers and opens browser

**Stop Application:**
- **Mac/Linux:** `./stop.sh` - Stops both servers
- **Windows:** `stop.bat` - Stops both servers

### Backend Scripts

```bash
cd backend

npm run dev      # Start development server with hot reload
npm run build    # Build TypeScript to JavaScript
npm start        # Start production server (requires build first)
npm test         # Run tests
npm test:watch   # Run tests in watch mode
npm test:coverage # Run tests with coverage report
```

### Frontend Scripts

```bash
cd frontend

npm run dev      # Start development server with hot reload
npm run build    # Build for production
npm start        # Start production server (requires build first)
npm test         # Run tests
npm test:watch   # Run tests in watch mode
npm test:coverage # Run tests with coverage report
npm run lint     # Run ESLint
```

---

## 🔧 Troubleshooting

### Port Already in Use

If you see an error that port 3000 or 3001 is already in use:

**Using Stop Script (Easiest):**
- **Mac/Linux:** Run `./stop.sh` to kill processes on both ports
- **Windows:** Run `stop.bat` to kill processes on both ports

**Manual Method (Mac/Linux):**
```bash
# For port 3000 (frontend)
lsof -ti :3000 | xargs kill

# For port 3001 (backend)
lsof -ti :3001 | xargs kill
```

**Manual Method (Windows):**
```cmd
# Find and kill process on port 3000
netstat -ano | findstr :3000
taskkill /F /PID <PID_NUMBER>

# Find and kill process on port 3001
netstat -ano | findstr :3001
taskkill /F /PID <PID_NUMBER>
```

Or change the ports in the configuration files.

### Backend Won't Start

1. Check if Node.js is installed: `node --version`
2. Verify dependencies are installed: `cd backend && npm install`
3. Check for TypeScript errors: `cd backend && npm run build`

### Frontend Won't Start

1. Check if Node.js is installed: `node --version`
2. Verify dependencies are installed: `cd frontend && npm install`
3. Check for build errors: `cd frontend && npm run build`

### API Connection Issues

If the frontend can't connect to the backend:

1. **Verify backend is running:** Check terminal for "Server running on port 3001"
2. **Test backend health:** Open http://localhost:3001/health in browser (should show `{"status":"ok"}`)
3. **Check browser console:** Open browser DevTools (F12) and check for errors
4. **Verify CORS:** Backend should allow requests from http://localhost:3000

---

## 📦 Project Structure

```
React&NextJS/
├── backend/              # Express.js API server
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   ├── data/         # Data access layer
│   │   └── server.ts     # Entry point
│   └── package.json
│
├── frontend/             # Next.js React application
│   ├── components/       # React components
│   ├── app/              # Next.js app router
│   └── package.json
│
└── howToRun.md          # This file
```

---

## 🌐 Access Points

Once running, you can access:

- **Frontend Application:** http://localhost:3000
- **Backend API Health Check:** http://localhost:3001/health
- **Backend API Base:** http://localhost:3001/api

---

## 📚 Additional Documentation

For more detailed information, see:

- **[README.md](./README.md)** - Project overview and features
- **[SETUP.md](./SETUP.md)** - Detailed setup instructions
- **[ARCHITECTURE_EXPLANATION.md](./ARCHITECTURE_EXPLANATION.md)** - Architecture details

---

## ✅ Verification Checklist

After starting both servers (using scripts or manually), verify:

- [ ] Backend shows "Server running on port 3001" (or check backend.log)
- [ ] Frontend shows "Local: http://localhost:3000" (or check frontend.log)
- [ ] Browser automatically opens to http://localhost:3000 (if using start script)
- [ ] Application loads without errors
- [ ] Navigation menu appears on the left
- [ ] Right panel appears on the right
- [ ] Can navigate between different views
- [ ] API calls work (check browser DevTools Network tab)

---

## 🎯 Next Steps

Once the application is running:

1. Explore the different views and features
2. Check out the "About This App" section (right panel, bottom)
3. Review the code structure
4. Run tests: `npm test` in both backend and frontend
5. Check test coverage: `npm test -- --coverage`

---

**Happy Coding! 🚀**

