# DigiKart - Digital & Professional Services Marketplace

A modern, full-stack marketplace platform for digital assets, gaming items, and professional services built with Node.js, Express, MongoDB, and vanilla JavaScript.

## 🚀 Features

### Frontend
- **Modern Responsive Design** - Beautiful UI with dark theme and particle effects
- **Multiple Marketplaces** - Main marketplace, dedicated gaming section
- **Real-time Search & Filtering** - Advanced filtering by category, price, platform
- **Interactive Listings** - Detailed product pages with image galleries
- **User Authentication** - Secure login/register system
- **Seller Dashboard** - Comprehensive dashboard for managing listings and orders
- **Real-time Notifications** - WebSocket-based notifications
- **Mobile Optimized** - Fully responsive design

### Backend
- **RESTful API** - Complete REST API with authentication
- **User Management** - User profiles, roles (buyer/seller/both)
- **Listing Management** - CRUD operations for listings
- **Transaction Processing** - Stripe integration for payments
- **Real-time Features** - Socket.IO for live updates
- **File Uploads** - Cloudinary integration for images
- **Security** - JWT authentication, rate limiting, input validation

### Database
- **MongoDB** - Flexible document-based storage
- **Comprehensive Models** - Users, Listings, Categories, Transactions
- **Indexed Searches** - Optimized queries for performance
- **Data Relationships** - Proper referencing between collections

## 🛠️ Technology Stack

### Frontend
- **HTML5/CSS3** - Modern semantic markup and styling
- **Vanilla JavaScript** - No framework dependencies, lightweight
- **Particles.js** - Interactive background effects
- **FontAwesome** - Icon library
- **Socket.IO Client** - Real-time communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Socket.IO** - Real-time communication
- **Stripe** - Payment processing
- **Cloudinary** - Image hosting and processing

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Stripe account (for payments)
- Cloudinary account (for image uploads)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd digikart-marketplace
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=3000
   
   # Database
   MONGODB_URI=mongodb://localhost:27017/digikart
   
   # JWT
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRE=7d
   
   # Stripe
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key
   STRIPE_SECRET_KEY=sk_test_your_stripe_key
   
   # Cloudinary
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   
   # Email
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

4. **Database Setup**
   Start MongoDB and seed the database:
   ```bash
   # Start MongoDB (if running locally)
   mongod
   
   # Seed the database with sample data
   node seed.js
   ```

5. **Start the Application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Access the Application**
   Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
digikart-marketplace/
├── models/                 # Database models
│   ├── User.js            # User model with buyer/seller profiles
│   ├── Listing.js         # Product/service listings
│   ├── Category.js        # Categories and subcategories
│   └── Transaction.js     # Purchase transactions
├── routes/                # API routes
│   ├── auth.js           # Authentication routes
│   ├── users.js          # User management
│   ├── listings.js       # Listing CRUD operations
│   ├── categories.js     # Category management
│   ├── transactions.js   # Payment processing
│   └── chat.js           # Chat functionality
├── public/               # Static assets
│   ├── index.html        # Main landing page
│   ├── OnlyGamers.html   # Gaming marketplace
│   ├── BuyersListing.html # Browse listings page
│   ├── seller.html       # Seller dashboard
│   ├── *.css            # Stylesheets
│   └── *.js             # Frontend JavaScript
├── server.js            # Express server setup
├── seed.js              # Database seeding script
├── package.json         # Dependencies and scripts
└── .env                 # Environment variables
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/seller-stats` - Get seller statistics
- `POST /api/users/wishlist/:listingId` - Add to wishlist

### Listings
- `GET /api/listings` - Get all listings (with filters)
- `GET /api/listings/:id` - Get single listing
- `POST /api/listings` - Create new listing
- `PUT /api/listings/:id` - Update listing
- `DELETE /api/listings/:id` - Delete listing
- `GET /api/listings/user/my-listings` - Get user's listings

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:slug` - Get category by slug

### Transactions
- `POST /api/transactions/create-payment-intent` - Create payment
- `POST /api/transactions/confirm-payment` - Confirm payment
- `GET /api/transactions/my-transactions` - Get user transactions
- `PUT /api/transactions/:id/status` - Update transaction status

## 🎨 Features Showcase

### Main Landing Page
- Hero section with role selection (Buyer/Seller/Gamer)
- Service categories with interactive cards
- "How it works" section
- Responsive design with particle effects

### Gaming Marketplace (OnlyGamers)
- Video header background
- Gaming-specific categories
- Enhanced visual effects
- Platform-specific filtering

### Seller Dashboard
- Comprehensive analytics and statistics
- Listing management with CRUD operations
- Order tracking and management
- Real-time messaging system
- Profile customization

### Buyer Experience
- Advanced search and filtering
- Detailed product pages
- Wishlist functionality
- Secure checkout process
- Review and rating system

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcrypt for password security
- **Input Validation** - Joi validation for all inputs
- **Rate Limiting** - Protection against spam and abuse
- **CORS Protection** - Cross-origin request handling
- **Helmet.js** - Security headers
- **Environment Variables** - Sensitive data protection

## 🌟 Advanced Features

### Real-time Functionality
- WebSocket connections for live updates
- Real-time notifications
- Live chat system (foundation)
- Instant order status updates

### Payment Integration
- Stripe payment processing
- Secure payment intent creation
- Transaction tracking
- Refund capabilities

### File Management
- Image upload and processing
- Multiple image support per listing
- Optimized image delivery
- Cloudinary integration

## 📱 Mobile Responsiveness

- Mobile-first design approach
- Touch-friendly interfaces
- Optimized for all screen sizes
- Progressive Web App features

## 🚀 Deployment

### Production Deployment
1. Set `NODE_ENV=production` in environment
2. Configure production database
3. Set up SSL certificates
4. Use process manager (PM2)
5. Configure reverse proxy (Nginx)

### Docker Deployment
```dockerfile
# Dockerfile example
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🧪 Testing

Run tests with:
```bash
npm test
```

## 📄 Sample Data

The application comes with pre-seeded data including:
- Sample categories (Gaming, Digital Art, Tech Services, etc.)
- Demo user accounts
- Example listings
- Test transactions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Contact: developer@digikart.com

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**DigiKart** - Empowering digital commerce in India 🇮🇳