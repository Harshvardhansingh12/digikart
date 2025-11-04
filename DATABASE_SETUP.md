# 🚀 Database Connection Setup Guide

Your DigiKart application is now connected to MongoDB! Follow these steps to get everything running.

## 📋 Prerequisites

- Node.js 18+ installed
- MongoDB installed locally OR use MongoDB Atlas (cloud)

## 🗄️ Option 1: Local MongoDB (Easiest)

### Using Docker (Recommended)
```powershell
# Start MongoDB in a Docker container
docker run -d -p 27017:27017 --name digikart-mongo mongo:7

# Verify it's running
docker ps
```

### Using MongoDB Installed Locally
```powershell
# Start MongoDB service (if installed)
net start MongoDB
```

## ☁️ Option 2: MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Update `.env` file with your connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/digikart
   ```

## ⚙️ Setup Steps

### 1. Install Dependencies

```powershell
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install

# Go back to root
cd ..
```

### 2. Setup Environment Variables

```powershell
# Copy the example .env file in server directory
cd server
Copy-Item .env.example .env

# Edit .env and update if needed (JWT_SECRET, etc.)
# For development, the defaults should work fine
```

### 3. Seed the Database

```powershell
# From server directory
cd server
npm run seed
```

This will create:
- ✅ 4 test users (seller, buyer, gamer, admin)
- ✅ 5 categories
- ✅ 4 sample listings
- ✅ 6 gaming items

**Test Accounts:**
```
Seller: seller@digikart.com / password123
Buyer:  buyer@digikart.com / password123
Gamer:  gamer@digikart.com / password123
Admin:  admin@digikart.com / password123
```

## 🚀 Run the Application

### Development Mode (Recommended)

```powershell
# From root directory - runs both client and server
npm run dev

# OR run separately in 2 terminals:

# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

**Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

### Using Docker (Production-like)

```powershell
# From root directory
docker-compose up -d

# View logs
docker-compose logs -f

# Stop everything
docker-compose down
```

## 🧪 Testing the API

### Register a New User
```powershell
curl -X POST http://localhost:5000/api/auth/register `
  -H "Content-Type: application/json" `
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "buyer"
  }'
```

### Login
```powershell
curl -X POST http://localhost:5000/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{
    "email": "buyer@digikart.com",
    "password": "password123"
  }'
```

### Get Listings
```powershell
curl http://localhost:5000/api/listings
```

### Get Gaming Items
```powershell
curl http://localhost:5000/api/gaming/items
```

### Get Categories
```powershell
curl http://localhost:5000/api/categories
```

## 📊 Database Models

### User
- Authentication and user profiles
- Roles: buyer, seller, gamer, admin
- Password hashing with bcrypt

### Listing
- General marketplace items
- Categories, pricing, images
- Stock management

### GamingItem
- Gaming-specific items (accounts, skins, currency)
- Game-specific specs and metadata
- Platform and region support

### Category
- Hierarchical categories
- Subcategories and ordering

### Transaction
- Order tracking
- Payment integration
- Shipping details

## 🔧 Useful Commands

```powershell
# Install all dependencies
npm run install:all

# Build for production
npm run build

# Run seed script
cd server && npm run seed

# Start MongoDB (Docker)
docker start digikart-mongo

# Stop MongoDB (Docker)
docker stop digikart-mongo

# View MongoDB data (Docker)
docker exec -it digikart-mongo mongosh
```

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
```powershell
# Check if MongoDB is running
docker ps
# OR
Get-Service MongoDB

# Start MongoDB
docker start digikart-mongo
# OR
net start MongoDB
```

### "Port already in use"
```powershell
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process
taskkill /PID <PID> /F
```

### "Module not found" errors
```powershell
# Clean install
cd server
Remove-Item node_modules -Recurse -Force
Remove-Item package-lock.json
npm install
```

### TypeScript errors
```powershell
# Rebuild
cd server
npm run build
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user (Protected)

### Listings
- `GET /api/listings` - Get all listings (with filters)
- `GET /api/listings/:id` - Get single listing
- `POST /api/listings` - Create listing (Protected)
- `PUT /api/listings/:id` - Update listing (Protected)
- `DELETE /api/listings/:id` - Delete listing (Protected)
- `GET /api/listings/my/all` - Get my listings (Protected)

### Gaming
- `GET /api/gaming/items` - Get gaming items (with filters)
- `GET /api/gaming/items/:id` - Get single gaming item
- `POST /api/gaming/items` - Create gaming item (Protected)
- `GET /api/gaming/categories` - Get gaming categories
- `GET /api/gaming/featured` - Get featured items

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:slug` - Get single category
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

## 🎉 Next Steps

1. ✅ Start MongoDB
2. ✅ Install dependencies
3. ✅ Setup .env file
4. ✅ Run seed script
5. ✅ Start the application
6. 🚀 Start building features!

**Your database is now connected and ready to use!**
