const express = require('express');
const router = express.Router();
const { GamingItem, GamingTransaction, GamingWishlist, GamingReview } = require('../models/gaming');
const { body, validationResult, param, query } = require('express-validator');

// GET /api/gaming/items - Get all gaming items with filtering
router.get('/items', [
    query('game').optional().isIn(['Steam', 'MMORPG', 'Mobile Games', 'Console Games', 'Game Currency', 'Rare Items']),
    query('category').optional().isIn(['Weapon', 'Armor', 'Currency', 'Account', 'Item', 'Skin', 'Character', 'Boost']),
    query('minPrice').optional().isNumeric().toFloat(),
    query('maxPrice').optional().isNumeric().toFloat(),
    query('rarity').optional().isIn(['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic']),
    query('search').optional().isString(),
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('limit').optional().isInt({ min: 1, max: 50 }).toInt()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const {
            game,
            category,
            minPrice,
            maxPrice,
            rarity,
            search,
            page = 1,
            limit = 20
        } = req.query;

        // Build filter object
        const filter = { availability: 'Available' };
        
        if (game) filter.game = game;
        if (category) filter.category = category;
        if (rarity) filter['gameSpecificData.rarity'] = rarity;
        
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = minPrice;
            if (maxPrice) filter.price.$lte = maxPrice;
        }
        
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
                { tags: { $in: [new RegExp(search, 'i')] } }
            ];
        }

        const skip = (page - 1) * limit;
        
        const items = await GamingItem.find(filter)
            .populate('seller', 'username avatar rating')
            .sort({ featured: -1, createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await GamingItem.countDocuments(filter);

        res.json({
            success: true,
            data: {
                items,
                pagination: {
                    current: page,
                    total: Math.ceil(total / limit),
                    count: items.length,
                    totalItems: total
                }
            }
        });
    } catch (error) {
        console.error('Error fetching gaming items:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET /api/gaming/items/featured - Get featured gaming items
router.get('/items/featured', async (req, res) => {
    try {
        const featuredItems = await GamingItem.find({ 
            featured: true, 
            availability: 'Available' 
        })
        .populate('seller', 'username avatar rating')
        .sort({ createdAt: -1 })
        .limit(8);

        res.json({
            success: true,
            data: featuredItems
        });
    } catch (error) {
        console.error('Error fetching featured items:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET /api/gaming/items/:id - Get single gaming item
router.get('/items/:id', [
    param('id').isMongoId().withMessage('Invalid item ID')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const item = await GamingItem.findById(req.params.id)
            .populate('seller', 'username avatar rating createdAt');

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        // Increment view count
        await GamingItem.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });

        res.json({
            success: true,
            data: item
        });
    } catch (error) {
        console.error('Error fetching item:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// POST /api/gaming/items - Create new gaming item
router.post('/items', [
    body('name').notEmpty().trim().withMessage('Item name is required'),
    body('game').isIn(['Steam', 'MMORPG', 'Mobile Games', 'Console Games', 'Game Currency', 'Rare Items']),
    body('category').isIn(['Weapon', 'Armor', 'Currency', 'Account', 'Item', 'Skin', 'Character', 'Boost']),
    body('description').notEmpty().trim().withMessage('Description is required'),
    body('price').isNumeric().withMessage('Price must be a number'),
    body('seller').isMongoId().withMessage('Valid seller ID required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const newItem = new GamingItem(req.body);
        await newItem.save();

        const populatedItem = await GamingItem.findById(newItem._id)
            .populate('seller', 'username avatar rating');

        res.status(201).json({
            success: true,
            message: 'Gaming item listed successfully',
            data: populatedItem
        });
    } catch (error) {
        console.error('Error creating gaming item:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// POST /api/gaming/transactions - Create new transaction
router.post('/transactions', [
    body('buyer').isMongoId().withMessage('Valid buyer ID required'),
    body('seller').isMongoId().withMessage('Valid seller ID required'),
    body('item').isMongoId().withMessage('Valid item ID required'),
    body('amount').isNumeric().withMessage('Amount must be a number'),
    body('paymentMethod').isIn(['Razorpay', 'Paytm', 'UPI', 'Cryptocurrency', 'Steam Wallet']),
    body('deliveryMethod').isIn(['Trade', 'Account Transfer', 'Steam Gift', 'Direct Transfer'])
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        // Generate unique transaction ID
        const transactionId = 'GT' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();

        const transaction = new GamingTransaction({
            ...req.body,
            transactionId
        });

        await transaction.save();

        // Update item availability
        await GamingItem.findByIdAndUpdate(req.body.item, { 
            availability: 'Reserved' 
        });

        const populatedTransaction = await GamingTransaction.findById(transaction._id)
            .populate('buyer', 'username avatar')
            .populate('seller', 'username avatar')
            .populate('item', 'name game category price');

        res.status(201).json({
            success: true,
            message: 'Transaction created successfully',
            data: populatedTransaction
        });
    } catch (error) {
        console.error('Error creating transaction:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET /api/gaming/transactions/:id - Get transaction details
router.get('/transactions/:id', [
    param('id').isMongoId().withMessage('Invalid transaction ID')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const transaction = await GamingTransaction.findById(req.params.id)
            .populate('buyer', 'username avatar')
            .populate('seller', 'username avatar')
            .populate('item');

        if (!transaction) {
            return res.status(404).json({ success: false, message: 'Transaction not found' });
        }

        res.json({
            success: true,
            data: transaction
        });
    } catch (error) {
        console.error('Error fetching transaction:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// PUT /api/gaming/transactions/:id/status - Update transaction status
router.put('/transactions/:id/status', [
    param('id').isMongoId().withMessage('Invalid transaction ID'),
    body('status').isIn(['Pending', 'Processing', 'Completed', 'Cancelled', 'Disputed'])
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { status } = req.body;
        const updateData = { status };

        if (status === 'Completed') {
            updateData.completedAt = new Date();
        }

        const transaction = await GamingTransaction.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        ).populate('buyer seller item');

        if (!transaction) {
            return res.status(404).json({ success: false, message: 'Transaction not found' });
        }

        // Update item availability based on status
        let itemAvailability = 'Available';
        if (status === 'Completed') itemAvailability = 'Sold';
        else if (status === 'Processing') itemAvailability = 'Reserved';
        else if (status === 'Cancelled') itemAvailability = 'Available';

        await GamingItem.findByIdAndUpdate(transaction.item._id, {
            availability: itemAvailability
        });

        res.json({
            success: true,
            message: 'Transaction status updated',
            data: transaction
        });
    } catch (error) {
        console.error('Error updating transaction:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// POST /api/gaming/wishlist - Add item to wishlist
router.post('/wishlist', [
    body('user').isMongoId().withMessage('Valid user ID required'),
    body('item').isMongoId().withMessage('Valid item ID required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { user, item } = req.body;

        let wishlist = await GamingWishlist.findOne({ user });
        
        if (!wishlist) {
            wishlist = new GamingWishlist({ user, items: [] });
        }

        // Check if item already in wishlist
        const itemExists = wishlist.items.some(wishItem => 
            wishItem.item.toString() === item
        );

        if (itemExists) {
            return res.status(400).json({ 
                success: false, 
                message: 'Item already in wishlist' 
            });
        }

        wishlist.items.push({ item });
        await wishlist.save();

        res.json({
            success: true,
            message: 'Item added to wishlist',
            data: wishlist
        });
    } catch (error) {
        console.error('Error adding to wishlist:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET /api/gaming/stats - Get gaming marketplace statistics
router.get('/stats', async (req, res) => {
    try {
        const totalItems = await GamingItem.countDocuments();
        const availableItems = await GamingItem.countDocuments({ availability: 'Available' });
        const totalTransactions = await GamingTransaction.countDocuments();
        const completedTransactions = await GamingTransaction.countDocuments({ status: 'Completed' });
        
        // Get popular games
        const popularGames = await GamingItem.aggregate([
            { $group: { _id: '$game', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        // Get recent transactions
        const recentTransactions = await GamingTransaction.find()
            .populate('buyer', 'username')
            .populate('seller', 'username')
            .populate('item', 'name game')
            .sort({ createdAt: -1 })
            .limit(10);

        res.json({
            success: true,
            data: {
                totalItems,
                availableItems,
                totalTransactions,
                completedTransactions,
                popularGames,
                recentTransactions
            }
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;