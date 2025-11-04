# DigiKart Quick Start Guide

## Prerequisites Checklist

Before you begin, ensure you have:

- [ ] Node.js 18+ installed ([Download](https://nodejs.org/))
- [ ] npm or yarn package manager
- [ ] MongoDB 7+ installed (or MongoDB Atlas account)
- [ ] Git installed
- [ ] Code editor (VS Code recommended)
- [ ] Terminal/Command Prompt

## Installation Steps

### 1. Initial Setup

```bash
# Clone or navigate to the project
cd Service-main

# Install all dependencies (root, client, server)
npm run setup
```

This will:
- Install root dependencies
- Install client dependencies
- Install server dependencies
- Create .env files from examples

### 2. Configure Environment

Edit the generated `.env` files:

**Root `.env`** (or `server/.env`):
```env
MONGODB_URI=mongodb://localhost:27017/digikart
JWT_SECRET=your_generated_secret
STRIPE_SECRET_KEY=sk_test_...  # Get from stripe.com
CLOUDINARY_CLOUD_NAME=...      # Get from cloudinary.com
```

**Client `.env`**:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development

**Option A: Run both servers concurrently**
```bash
npm run dev
```

**Option B: Run separately**

Terminal 1:
```bash
cd server
npm run dev
```

Terminal 2:
```bash
cd client
npm run dev
```

**Option C: Docker (easiest for production-like environment)**
```bash
npm run docker:up
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Health Check**: http://localhost:5000/api/health

## Common Commands

```bash
# Development
npm run dev              # Start both servers
npm run dev:client       # Start only frontend
npm run dev:server       # Start only backend

# Building
npm run build            # Build both client and server
npm run build:client     # Build only frontend
npm run build:server     # Build only backend

# Docker
npm run docker:up        # Start all containers
npm run docker:down      # Stop all containers
npm run docker:logs      # View container logs
npm run docker:build     # Rebuild containers

# Testing
npm test                 # Run all tests
npm run test:client      # Run frontend tests
npm run test:server      # Run backend tests

# Maintenance
npm run clean            # Remove all node_modules and build files
npm run lint             # Lint all code
```

## Troubleshooting

### Port Already in Use

If you get "port already in use" error:

**Windows:**
```powershell
# Find process on port 3000 or 5000
netstat -ano | findstr :3000
netstat -ano | findstr :5000

# Kill process by PID
taskkill /PID <PID> /F
```

**Linux/Mac:**
```bash
# Find and kill process
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Error

1. Make sure MongoDB is running:
   ```bash
   # Check MongoDB status
   mongosh --eval "db.adminCommand('ping')"
   ```

2. Or use Docker:
   ```bash
   docker run -d -p 27017:27017 --name mongodb mongo:7
   ```

3. Or use MongoDB Atlas (cloud):
   - Create free cluster at mongodb.com/atlas
   - Update `MONGODB_URI` in `.env`

### Module Not Found Errors

```bash
# Reinstall all dependencies
npm run clean
npm run install:all
```

### TypeScript Errors in Server

```bash
cd server
npm install --save-dev @types/express @types/node
```

## Project Structure Overview

```
Service-main/
├── client/          # React frontend (Vite + Tailwind)
├── server/          # Express backend (TypeScript)
├── scripts/         # Setup and utility scripts
├── docker-compose.yml  # Multi-container setup
└── package.json     # Root package (run scripts from here)
```

## Next Steps

1. **Explore the frontend**: http://localhost:3000
2. **Test API endpoints**: Use Postman or Thunder Client
3. **Read full documentation**: See README.md
4. **Start building features**: Check `client/src` and `server/src`

## Getting Help

- Check README.md for detailed documentation
- Review code comments in source files
- Open an issue on GitHub
- Contact: support@digikart.com

---

Happy coding! 🚀
