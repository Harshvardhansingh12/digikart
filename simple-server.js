const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001;

// Serve static files
app.use(express.static(path.join(__dirname)));

// Basic routes without MongoDB dependency
app.get('/', (req, res) => {
    console.log('Request for root route');
    const filePath = path.join(__dirname, 'digikart-index.html');
    console.log('Serving file:', filePath);
    res.sendFile(filePath, (err) => {
        if (err) {
            console.error('Error serving file:', err);
            res.status(500).send('Error loading page');
        }
    });
});

app.get('/gaming', (req, res) => {
    console.log('Request for gaming route');
    const filePath = path.join(__dirname, 'digikart-gaming.html');
    console.log('Serving file:', filePath);
    res.sendFile(filePath, (err) => {
        if (err) {
            console.error('Error serving file:', err);
            res.status(500).send('Error loading gaming page');
        }
    });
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

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-login.html'));
});

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-signup.html'));
});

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

app.get('/products', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-products.html'));
});

app.get('/cart', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-cart.html'));
});

app.get('/checkout', (req, res) => {
    res.sendFile(path.join(__dirname, 'digikart-checkout.html'));
});

// Gaming data endpoints (static data without MongoDB)
app.get('/api/gaming-data/items', (req, res) => {
    try {
        const { gamingItems } = require('./gaming-data');
        res.json(gamingItems);
    } catch (error) {
        res.json([]);
    }
});

app.get('/api/gaming-data/categories', (req, res) => {
    try {
        const { gamingCategories } = require('./gaming-data');
        res.json(gamingCategories);
    } catch (error) {
        res.json([]);
    }
});

// Error handling middleware
app.use((req, res) => {
    res.status(404).send(`
        <html>
            <head><title>Page Not Found</title></head>
            <body>
                <h1>404 - Page Not Found</h1>
                <p>The requested URL ${req.url} was not found on this server.</p>
                <p><a href="/">Go to Home</a></p>
            </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Simple DigiKart server running on port ${PORT}`);
    console.log(`Visit: http://localhost:${PORT}`);
    console.log('Available routes:');
    console.log('  / - Main website');
    console.log('  /gaming - Gaming section');
    console.log('  /gamers - Gaming section (alt)');
    console.log('  /games - Gaming section (alt)');
});