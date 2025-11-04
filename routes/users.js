const express = require('express');
const User = require('../models/User');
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

// Get user profile
router.get('/profile', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);

    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update user profile
router.put('/profile', authMiddleware, async (req, res) => {
    try {
        const allowedUpdates = [
            'profile.firstName',
            'profile.lastName',
            'profile.bio',
            'profile.phone',
            'profile.avatar',
            'profile.location',
            'seller.specialties'
        ];

        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Update nested fields
        Object.keys(req.body).forEach(key => {
            if (key.includes('.')) {
                const keys = key.split('.');
                if (keys[0] === 'profile') {
                    user.profile[keys[1]] = req.body[key];
                } else if (keys[0] === 'seller') {
                    user.seller[keys[1]] = req.body[key];
                }
            } else if (allowedUpdates.includes(key)) {
                user[key] = req.body[key];
            }
        });

        await user.save();

        res.json({ message: 'Profile updated successfully', user });

    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get seller stats
router.get('/seller-stats', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // You would calculate these from transactions and listings
        const stats = {
            totalListings: 0,
            totalSales: user.seller.totalSales,
            totalEarnings: 0,
            averageRating: user.seller.rating,
            completedOrders: user.seller.completedOrders,
            responseTime: user.seller.responseTime
        };

        res.json(stats);

    } catch (error) {
        console.error('Get seller stats error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Add to wishlist
router.post('/wishlist/:listingId', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const listingId = req.params.listingId;
        
        if (!user.buyer.wishlist.includes(listingId)) {
            user.buyer.wishlist.push(listingId);
            await user.save();
        }

        res.json({ message: 'Added to wishlist' });

    } catch (error) {
        console.error('Add to wishlist error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Remove from wishlist
router.delete('/wishlist/:listingId', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.buyer.wishlist = user.buyer.wishlist.filter(
            id => id.toString() !== req.params.listingId
        );
        await user.save();

        res.json({ message: 'Removed from wishlist' });

    } catch (error) {
        console.error('Remove from wishlist error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get wishlist
router.get('/wishlist', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId)
            .populate({
                path: 'buyer.wishlist',
                populate: {
                    path: 'seller',
                    select: 'username profile'
                }
            });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user.buyer.wishlist);

    } catch (error) {
        console.error('Get wishlist error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;