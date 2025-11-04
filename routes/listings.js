const express = require('express');
const Listing = require('../models/Listing');
const Category = require('../models/Category');
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const router = express.Router();

// Middleware to verify JWT token
const authMiddleware = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
};

// Get all listings with filtering and search
router.get('/', async (req, res) => {
    try {
        const {
            search,
            category,
            game,
            platform,
            minPrice,
            maxPrice,
            sort,
            page = 1,
            limit = 20
        } = req.query;

        let query = { status: 'active' };

        // Search functionality
        if (search) {
            query.$text = { $search: search };
        }

        // Category filter
        if (category) {
            query.category = category;
        }

        // Game filter
        if (game) {
            query.game = new RegExp(game, 'i');
        }

        // Platform filter
        if (platform) {
            query.platform = platform;
        }

        // Price range filter
        if (minPrice || maxPrice) {
            query['price.amount'] = {};
            if (minPrice) query['price.amount'].$gte = parseFloat(minPrice);
            if (maxPrice) query['price.amount'].$lte = parseFloat(maxPrice);
        }

        // Sorting
        let sortOption = {};
        switch (sort) {
            case 'price_low':
                sortOption['price.amount'] = 1;
                break;
            case 'price_high':
                sortOption['price.amount'] = -1;
                break;
            case 'newest':
                sortOption.createdAt = -1;
                break;
            case 'popular':
                sortOption['stats.views'] = -1;
                break;
            default:
                sortOption.createdAt = -1;
        }

        const skip = (page - 1) * limit;

        const listings = await Listing.find(query)
            .populate('seller', 'username profile.firstName profile.lastName seller.rating')
            .populate('category', 'name')
            .sort(sortOption)
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Listing.countDocuments(query);

        res.json({
            listings,
            pagination: {
                current: parseInt(page),
                pages: Math.ceil(total / limit),
                total
            }
        });

    } catch (error) {
        console.error('Get listings error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get single listing
router.get('/:id', async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id)
            .populate('seller', 'username profile seller.rating seller.completedOrders seller.responseTime')
            .populate('category', 'name')
            .populate('reviews.buyer', 'username profile.firstName profile.lastName');

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        // Increment view count
        listing.stats.views += 1;
        await listing.save();

        res.json(listing);

    } catch (error) {
        console.error('Get listing error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create new listing
router.post('/', authMiddleware, [
    body('title').isLength({ min: 3, max: 100 }).withMessage('Title must be 3-100 characters'),
    body('description').isLength({ min: 10, max: 2000 }).withMessage('Description must be 10-2000 characters'),
    body('category').notEmpty().withMessage('Category is required'),
    body('price.amount').isFloat({ min: 0 }).withMessage('Price must be a positive number')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const listing = new Listing({
            ...req.body,
            seller: req.userId
        });

        await listing.save();
        await listing.populate('seller', 'username profile');
        await listing.populate('category', 'name');

        res.status(201).json(listing);

    } catch (error) {
        console.error('Create listing error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update listing
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        // Check if user owns the listing
        if (listing.seller.toString() !== req.userId) {
            return res.status(403).json({ message: 'Not authorized to update this listing' });
        }

        Object.assign(listing, req.body);
        await listing.save();

        await listing.populate('seller', 'username profile');
        await listing.populate('category', 'name');

        res.json(listing);

    } catch (error) {
        console.error('Update listing error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete listing
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        // Check if user owns the listing
        if (listing.seller.toString() !== req.userId) {
            return res.status(403).json({ message: 'Not authorized to delete this listing' });
        }

        await Listing.findByIdAndDelete(req.params.id);

        res.json({ message: 'Listing deleted successfully' });

    } catch (error) {
        console.error('Delete listing error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get user's listings
router.get('/user/my-listings', authMiddleware, async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        
        let query = { seller: req.userId };
        if (status && status !== 'all') {
            query.status = status;
        }

        const skip = (page - 1) * limit;

        const listings = await Listing.find(query)
            .populate('category', 'name')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Listing.countDocuments(query);

        res.json({
            listings,
            pagination: {
                current: parseInt(page),
                pages: Math.ceil(total / limit),
                total
            }
        });

    } catch (error) {
        console.error('Get user listings error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Add to favorites
router.post('/:id/favorite', authMiddleware, async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);
        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        // Add to user's wishlist (implement in user route)
        listing.stats.favorites += 1;
        await listing.save();

        res.json({ message: 'Added to favorites' });

    } catch (error) {
        console.error('Add favorite error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;