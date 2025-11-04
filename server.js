const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const listingRoutes = require('./routes/listings');
const categoryRoutes = require('./routes/categories');
const transactionRoutes = require('./routes/transactions');
const chatRoutes = require('./routes/chat');
const gamingRoutes = require('./routes/gaming');
const gamingTransactionRoutes = require('./routes/gaming-transactions');

// Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname)));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/digikart', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/gaming', gamingRoutes);
app.use('/api/gaming-transactions', gamingTransactionRoutes);

// Serve HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-index.html'));
});

app.get('/gaming', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-gaming.html'));
});

app.get('/gamers', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-gaming.html'));
});

app.get('/games', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-gaming.html'));
});

app.get('/browse', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-listings.html'));
});

app.get('/seller', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-seller.html'));
});

// Authentication routes
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-login.html'));
});

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-signup.html'));
});

// Information pages
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-about.html'));
});

app.get('/how-it-works', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-how-it-works.html'));
});

app.get('/digital-assets', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-digital-assets.html'));
});

app.get('/professional-services', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-professional-services.html'));
});

app.get('/gamers-only', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-gaming.html'));
});

app.get('/gaming-listings', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-gaming-listings.html'));
});

app.get('/gaming/browse', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-gaming-listings.html'));
});

// Update browse route to use new products page
app.get('/browse', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-products.html'));
});

// Products and cart routes
app.get('/products', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-products.html'));
});

app.get('/cart', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-cart.html'));
});

app.get('/checkout', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-checkout.html'));
});

app.get('/product/:id', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-product-detail.html'));
});

// Gaming data endpoints
app.get('/api/gaming-data/items', (req, res) => {
    const { gamingItems } = require('./gaming-data');
    res.json({ success: true, data: gamingItems });
});

app.get('/api/gaming-data/categories', (req, res) => {
    const { gamingCategories } = require('./gaming-data');
    res.json({ success: true, data: gamingCategories });
});

app.get('/api/gaming-data/transactions', (req, res) => {
    const { gamingTransactions } = require('./gaming-data');
    res.json({ success: true, data: gamingTransactions });
});

// Socket.IO for real-time features
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    
    // Join user to their room
    socket.on('join', (userId) => {
        socket.join(userId);
        console.log(`User ${userId} joined their room`);
    });
    
    // Handle chat messages
    socket.on('send_message', (data) => {
        socket.to(data.recipientId).emit('receive_message', {
            senderId: data.senderId,
            message: data.message,
            timestamp: new Date()
        });
    });
    
    // Handle notifications
    socket.on('send_notification', (data) => {
        socket.to(data.userId).emit('receive_notification', data);
    });
    
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'development' ? err.message : {}
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log(`DigiKart server running on port ${PORT}`);
    console.log(`Visit: http://localhost:${PORT}`);
});

module.exports = app;