# DigiKart - Modern Digital Marketplace# DigiKart - Digital & Professional Services Marketplace



A production-ready, full-stack digital marketplace platform built with React, TypeScript, Node.js, Express, MongoDB, and Tailwind CSS. Features real-time updates, payment processing, and a dedicated gaming marketplace.A modern, full-stack marketplace platform for digital assets, gaming items, and professional services built with Node.js, Express, MongoDB, and vanilla JavaScript.



## 🚀 Tech Stack## 🚀 Features



### Frontend### Frontend

- **React 18** - Modern UI library- **Modern Responsive Design** - Beautiful UI with dark theme and particle effects

- **Vite** - Lightning-fast build tool- **Multiple Marketplaces** - Main marketplace, dedicated gaming section

- **Tailwind CSS** - Utility-first CSS framework- **Real-time Search & Filtering** - Advanced filtering by category, price, platform

- **React Router** - Client-side routing- **Interactive Listings** - Detailed product pages with image galleries

- **Zustand** - Lightweight state management- **User Authentication** - Secure login/register system

- **Framer Motion** - Animation library- **Seller Dashboard** - Comprehensive dashboard for managing listings and orders

- **Axios** - HTTP client- **Real-time Notifications** - WebSocket-based notifications

- **Socket.IO Client** - Real-time communication- **Mobile Optimized** - Fully responsive design



### Backend### Backend

- **Node.js** - JavaScript runtime- **RESTful API** - Complete REST API with authentication

- **Express** - Web framework- **User Management** - User profiles, roles (buyer/seller/both)

- **TypeScript** - Type-safe JavaScript- **Listing Management** - CRUD operations for listings

- **MongoDB** - NoSQL database- **Transaction Processing** - Stripe integration for payments

- **Mongoose** - MongoDB ODM- **Real-time Features** - Socket.IO for live updates

- **JWT** - Authentication- **File Uploads** - Cloudinary integration for images

- **Socket.IO** - WebSocket server- **Security** - JWT authentication, rate limiting, input validation

- **Stripe** - Payment processing

- **Cloudinary** - Image storage### Database

- **MongoDB** - Flexible document-based storage

### DevOps- **Comprehensive Models** - Users, Listings, Categories, Transactions

- **Docker** - Containerization- **Indexed Searches** - Optimized queries for performance

- **Docker Compose** - Multi-container orchestration- **Data Relationships** - Proper referencing between collections

- **Nginx** - Reverse proxy and static file serving

- **GitHub Actions** - CI/CD (ready)## 🛠️ Technology Stack



## 📁 Project Structure### Frontend

- **HTML5/CSS3** - Modern semantic markup and styling

```- **Vanilla JavaScript** - No framework dependencies, lightweight

digikart/- **Particles.js** - Interactive background effects

├── client/                 # React frontend- **FontAwesome** - Icon library

│   ├── public/            # Static assets- **Socket.IO Client** - Real-time communication

│   ├── src/

│   │   ├── components/    # Reusable components### Backend

│   │   ├── pages/         # Page components- **Node.js** - JavaScript runtime

│   │   ├── services/      # API services- **Express.js** - Web application framework

│   │   ├── store/         # State management- **MongoDB** - NoSQL database

│   │   ├── hooks/         # Custom hooks- **Mongoose** - MongoDB object modeling

│   │   ├── utils/         # Utility functions- **JWT** - JSON Web Tokens for authentication

│   │   ├── App.jsx        # Main app component- **bcryptjs** - Password hashing

│   │   └── main.jsx       # Entry point- **Socket.IO** - Real-time communication

│   ├── Dockerfile         # Frontend container- **Stripe** - Payment processing

│   ├── nginx.conf         # Nginx configuration- **Cloudinary** - Image hosting and processing

│   ├── vite.config.js     # Vite configuration

│   ├── tailwind.config.js # Tailwind configuration## 📦 Installation

│   └── package.json       # Frontend dependencies

│### Prerequisites

├── server/                # Node.js backend- Node.js (v14 or higher)

│   ├── src/- MongoDB (local or cloud instance)

│   │   ├── config/        # Configuration files- Stripe account (for payments)

│   │   ├── controllers/   # Route controllers- Cloudinary account (for image uploads)

│   │   ├── middleware/    # Custom middleware

│   │   ├── models/        # Database models### Setup Instructions

│   │   ├── routes/        # API routes

│   │   ├── utils/         # Utility functions1. **Clone the repository**

│   │   ├── validators/    # Input validation   ```bash

│   │   └── index.ts       # Entry point   git clone <repository-url>

│   ├── Dockerfile         # Backend container   cd digikart-marketplace

│   ├── tsconfig.json      # TypeScript configuration   ```

│   └── package.json       # Backend dependencies

│2. **Install dependencies**

├── docker-compose.yml     # Multi-container setup   ```bash

├── .env.example           # Environment template   npm install

└── README.md             # This file   ```

```

3. **Environment Configuration**

## 🛠️ Setup & Installation   Create a `.env` file in the root directory:

   ```env

### Prerequisites   NODE_ENV=development

- Node.js 18+ and npm   PORT=3000

- MongoDB 7+   

- Docker & Docker Compose (optional)   # Database

   MONGODB_URI=mongodb://localhost:27017/digikart

### Quick Start (Local Development)   

   # JWT

1. **Clone the repository**   JWT_SECRET=your-super-secret-jwt-key

   ```bash   JWT_EXPIRE=7d

   git clone <repository-url>   

   cd Service-main   # Stripe

   ```   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key

   STRIPE_SECRET_KEY=sk_test_your_stripe_key

2. **Set up environment variables**   

   ```bash   # Cloudinary

   # Root directory   CLOUDINARY_CLOUD_NAME=your_cloud_name

   cp .env.example .env   CLOUDINARY_API_KEY=your_api_key

      CLOUDINARY_API_SECRET=your_api_secret

   # Client directory   

   cd client   # Email

   cp .env.example .env   EMAIL_HOST=smtp.gmail.com

   cd ..   EMAIL_PORT=587

   ```   EMAIL_USER=your-email@gmail.com

      EMAIL_PASS=your-app-password

   Edit `.env` files with your configuration.   ```



3. **Install dependencies**4. **Database Setup**

      Start MongoDB and seed the database:

   **Frontend:**   ```bash

   ```bash   # Start MongoDB (if running locally)

   cd client   mongod

   npm install   

   ```   # Seed the database with sample data

      node seed.js

   **Backend:**   ```

   ```bash

   cd ../server5. **Start the Application**

   npm install   ```bash

   ```   # Development mode

   npm run dev

4. **Start MongoDB**   

   ```bash   # Production mode

   # If using Docker   npm start

   docker run -d -p 27017:27017 --name mongodb mongo:7   ```

   

   # Or start your local MongoDB instance6. **Access the Application**

   ```   Open your browser and navigate to `http://localhost:3000`



5. **Run the development servers**## 📁 Project Structure

   

   **Terminal 1 - Backend:**```

   ```bashdigikart-marketplace/

   cd server├── models/                 # Database models

   npm run dev│   ├── User.js            # User model with buyer/seller profiles

   ```│   ├── Listing.js         # Product/service listings

   │   ├── Category.js        # Categories and subcategories

   **Terminal 2 - Frontend:**│   └── Transaction.js     # Purchase transactions

   ```bash├── routes/                # API routes

   cd client│   ├── auth.js           # Authentication routes

   npm run dev│   ├── users.js          # User management

   ```│   ├── listings.js       # Listing CRUD operations

│   ├── categories.js     # Category management

6. **Access the application**│   ├── transactions.js   # Payment processing

   - Frontend: http://localhost:3000│   └── chat.js           # Chat functionality

   - Backend API: http://localhost:5000/api├── public/               # Static assets

│   ├── index.html        # Main landing page

### Docker Setup (Production)│   ├── OnlyGamers.html   # Gaming marketplace

│   ├── BuyersListing.html # Browse listings page

1. **Set up environment variables**│   ├── seller.html       # Seller dashboard

   ```bash│   ├── *.css            # Stylesheets

   cp .env.example .env│   └── *.js             # Frontend JavaScript

   # Edit .env with your production values├── server.js            # Express server setup

   ```├── seed.js              # Database seeding script

├── package.json         # Dependencies and scripts

2. **Build and run with Docker Compose**└── .env                 # Environment variables

   ```bash```

   docker-compose up -d

   ```## 🔧 API Endpoints



3. **Access the application**### Authentication

   - Frontend: http://localhost- `POST /api/auth/register` - User registration

   - Backend API: http://localhost:5000/api- `POST /api/auth/login` - User login

   - MongoDB: localhost:27017- `GET /api/auth/me` - Get current user

- `POST /api/auth/logout` - User logout

4. **View logs**

   ```bash### Users

   docker-compose logs -f- `GET /api/users/profile` - Get user profile

   ```- `PUT /api/users/profile` - Update user profile

- `GET /api/users/seller-stats` - Get seller statistics

5. **Stop containers**- `POST /api/users/wishlist/:listingId` - Add to wishlist

   ```bash

   docker-compose down### Listings

   ```- `GET /api/listings` - Get all listings (with filters)

- `GET /api/listings/:id` - Get single listing

## 📝 Available Scripts- `POST /api/listings` - Create new listing

- `PUT /api/listings/:id` - Update listing

### Frontend (client/)- `DELETE /api/listings/:id` - Delete listing

```bash- `GET /api/listings/user/my-listings` - Get user's listings

npm run dev      # Start development server

npm run build    # Build for production### Categories

npm run preview  # Preview production build- `GET /api/categories` - Get all categories

npm run lint     # Run ESLint- `GET /api/categories/:slug` - Get category by slug

```

### Transactions

### Backend (server/)- `POST /api/transactions/create-payment-intent` - Create payment

```bash- `POST /api/transactions/confirm-payment` - Confirm payment

npm run dev      # Start development server with nodemon- `GET /api/transactions/my-transactions` - Get user transactions

npm run build    # Build TypeScript to JavaScript- `PUT /api/transactions/:id/status` - Update transaction status

npm start        # Run production build

npm run lint     # Run ESLint## 🎨 Features Showcase

npm test         # Run tests

npm run seed     # Seed database with sample data### Main Landing Page

```- Hero section with role selection (Buyer/Seller/Gamer)

- Service categories with interactive cards

## 🔧 Configuration- "How it works" section

- Responsive design with particle effects

### Frontend Environment Variables (client/.env)

```env### Gaming Marketplace (OnlyGamers)

VITE_API_URL=http://localhost:5000/api- Video header background

```- Gaming-specific categories

- Enhanced visual effects

### Backend Environment Variables (server/.env or root .env)- Platform-specific filtering

```env

NODE_ENV=production### Seller Dashboard

PORT=5000- Comprehensive analytics and statistics

MONGODB_URI=mongodb://localhost:27017/digikart- Listing management with CRUD operations

JWT_SECRET=your_secret_key- Order tracking and management

CLIENT_URL=http://localhost:3000- Real-time messaging system

STRIPE_SECRET_KEY=sk_test_...- Profile customization

CLOUDINARY_CLOUD_NAME=your_cloud

CLOUDINARY_API_KEY=your_key### Buyer Experience

CLOUDINARY_API_SECRET=your_secret- Advanced search and filtering

```- Detailed product pages

- Wishlist functionality

## 🎨 Features- Secure checkout process

- Review and rating system

### Core Features

- ✅ User authentication (JWT)## 🔒 Security Features

- ✅ Product listings with images

- ✅ Shopping cart- **JWT Authentication** - Secure token-based authentication

- ✅ Checkout process- **Password Hashing** - bcrypt for password security

- ✅ User profiles- **Input Validation** - Joi validation for all inputs

- ✅ Seller dashboard- **Rate Limiting** - Protection against spam and abuse

- ✅ Real-time notifications- **CORS Protection** - Cross-origin request handling

- ✅ Search and filtering- **Helmet.js** - Security headers

- ✅ Responsive design- **Environment Variables** - Sensitive data protection



### Gaming Marketplace## 🌟 Advanced Features

- ✅ Dedicated gaming section

- ✅ Game-specific categories### Real-time Functionality

- ✅ Rarity and rank display- WebSocket connections for live updates

- ✅ Gaming item listings- Real-time notifications

- ✅ Seller reputation- Live chat system (foundation)

- Instant order status updates

### Admin Features (Coming Soon)

- ⏳ Admin dashboard### Payment Integration

- ⏳ User management- Stripe payment processing

- ⏳ Analytics and reporting- Secure payment intent creation

- ⏳ Content moderation- Transaction tracking

- Refund capabilities

## 🚢 Deployment

### File Management

### Deploy to Production- Image upload and processing

- Multiple image support per listing

1. **Set production environment variables**- Optimized image delivery

2. **Build the application**- Cloudinary integration

   ```bash

   # Frontend## 📱 Mobile Responsiveness

   cd client

   npm run build- Mobile-first design approach

   - Touch-friendly interfaces

   # Backend- Optimized for all screen sizes

   cd ../server- Progressive Web App features

   npm run build

   ```## 🚀 Deployment



3. **Deploy with Docker**### Production Deployment

   ```bash1. Set `NODE_ENV=production` in environment

   docker-compose -f docker-compose.yml up -d2. Configure production database

   ```3. Set up SSL certificates

4. Use process manager (PM2)

### Deploy to Cloud Platforms5. Configure reverse proxy (Nginx)



**Vercel (Frontend)**### Docker Deployment

```bash```dockerfile

cd client# Dockerfile example

vercel --prodFROM node:16-alpine

```WORKDIR /app

COPY package*.json ./

**Railway/Render (Backend)**RUN npm ci --only=production

- Connect your GitHub repositoryCOPY . .

- Set environment variablesEXPOSE 3000

- Deploy from `server` directoryCMD ["npm", "start"]

```

**MongoDB Atlas (Database)**

- Create cluster at mongodb.com/atlas## 🧪 Testing

- Get connection string

- Update MONGODB_URIRun tests with:

```bash

## 📚 API Documentationnpm test

```

### Authentication

- `POST /api/auth/register` - Register new user## 📄 Sample Data

- `POST /api/auth/login` - Login user

- `POST /api/auth/logout` - Logout userThe application comes with pre-seeded data including:

- `GET /api/auth/me` - Get current user- Sample categories (Gaming, Digital Art, Tech Services, etc.)

- Demo user accounts

### Listings- Example listings

- `GET /api/listings` - Get all listings- Test transactions

- `GET /api/listings/:id` - Get single listing

- `POST /api/listings` - Create listing (auth required)## 🤝 Contributing

- `PUT /api/listings/:id` - Update listing (auth required)

- `DELETE /api/listings/:id` - Delete listing (auth required)1. Fork the repository

2. Create a feature branch

### Gaming3. Make your changes

- `GET /api/gaming/items` - Get gaming items4. Add tests if applicable

- `GET /api/gaming/categories` - Get gaming categories5. Submit a pull request



[Full API documentation available in /docs]## 📞 Support



## 🧪 TestingFor support and questions:

- Create an issue on GitHub

```bash- Contact: developer@digikart.com

# Backend tests

cd server## 📜 License

npm test

This project is licensed under the MIT License - see the LICENSE file for details.

# Frontend tests (add testing library)

cd client---

npm test

```**DigiKart** - Empowering digital commerce in India 🇮🇳

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS
- Express.js community
- MongoDB team
- All open-source contributors

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Email: support@digikart.com

---

**DigiKart** - Modern Digital Marketplace Platform 🚀
