#!/bin/bash
# Cross-platform start script for Mac/Linux
# Starts both backend and frontend servers and opens the browser

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Starting Restaurant Dashboard Application...${NC}"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}❌ Node.js is not installed. Please install Node.js 18+ first.${NC}"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${YELLOW}❌ npm is not installed. Please install npm first.${NC}"
    exit 1
fi

# Function to check if a port is in use
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1 ; then
        return 0
    else
        return 1
    fi
}

# Check if ports are already in use
if check_port 3001; then
    echo -e "${YELLOW}⚠️  Port 3001 is already in use. Backend may already be running.${NC}"
fi

if check_port 3000; then
    echo -e "${YELLOW}⚠️  Port 3000 is already in use. Frontend may already be running.${NC}"
fi

# Start backend server in background
echo -e "${GREEN}📦 Starting backend server...${NC}"
cd "$SCRIPT_DIR/backend"
npm run dev > ../backend.log 2>&1 &
BACKEND_PID=$!
echo $BACKEND_PID > ../backend.pid

# Wait a bit for backend to start
sleep 3

# Start frontend server in background
echo -e "${GREEN}📦 Starting frontend server...${NC}"
cd "$SCRIPT_DIR/frontend"
npm run dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
echo $FRONTEND_PID > ../frontend.pid

# Wait for frontend to be ready
echo -e "${BLUE}⏳ Waiting for servers to start...${NC}"
sleep 5

# Check if servers are running
if ! kill -0 $BACKEND_PID 2>/dev/null; then
    echo -e "${YELLOW}❌ Backend server failed to start. Check backend.log for details.${NC}"
    exit 1
fi

if ! kill -0 $FRONTEND_PID 2>/dev/null; then
    echo -e "${YELLOW}❌ Frontend server failed to start. Check frontend.log for details.${NC}"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

# Open browser
echo -e "${GREEN}🌐 Opening browser...${NC}"
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    open http://localhost:3000
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    if command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:3000
    elif command -v gnome-open &> /dev/null; then
        gnome-open http://localhost:3000
    else
        echo -e "${YELLOW}⚠️  Could not automatically open browser. Please open http://localhost:3000 manually.${NC}"
    fi
else
    echo -e "${YELLOW}⚠️  Could not automatically open browser. Please open http://localhost:3000 manually.${NC}"
fi

echo -e "${GREEN}✅ Application started successfully!${NC}"
echo -e "${BLUE}📍 Frontend: http://localhost:3000${NC}"
echo -e "${BLUE}📍 Backend:  http://localhost:3001${NC}"
echo -e "${YELLOW}💡 To stop the servers, run: ./stop.sh${NC}"
echo -e "${YELLOW}💡 Or press Ctrl+C and run: ./stop.sh${NC}"

# Keep script running
wait

