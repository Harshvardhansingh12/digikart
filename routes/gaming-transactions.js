const express = require('express');
const router = express.Router();
const { GamingItem, GamingTransaction } = require('../models/gaming');

// POST /api/gaming-transactions/create - Create new gaming transaction
router.post('/create', async (req, res) => {
    try {
        const {
            itemId,
            buyerId,
            sellerId,
            amount,
            paymentMethod,
            deliveryMethod,
            deliveryDetails
        } = req.body;

        // Validate required fields
        if (!itemId || !buyerId || !sellerId || !amount || !paymentMethod || !deliveryMethod) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        // Check if item exists and is available
        const item = await GamingItem.findById(itemId);
        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Gaming item not found'
            });
        }

        if (item.availability !== 'Available') {
            return res.status(400).json({
                success: false,
                message: 'Item is not available for purchase'
            });
        }

        // Generate unique transaction ID
        const transactionId = 'GT' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();

        // Create transaction
        const transaction = new GamingTransaction({
            transactionId,
            buyer: buyerId,
            seller: sellerId,
            item: itemId,
            amount,
            paymentMethod,
            deliveryMethod,
            deliveryDetails,
            status: 'Pending'
        });

        await transaction.save();

        // Update item status to Reserved
        await GamingItem.findByIdAndUpdate(itemId, {
            availability: 'Reserved'
        });

        res.status(201).json({
            success: true,
            message: 'Gaming transaction created successfully',
            data: {
                transactionId: transaction.transactionId,
                status: transaction.status,
                amount: transaction.amount
            }
        });

    } catch (error) {
        console.error('Error creating gaming transaction:', error);
        res.status(500).json({
            success: false,
            message: 'Server error creating transaction'
        });
    }
});

// GET /api/gaming-transactions/:id - Get transaction details
router.get('/:transactionId', async (req, res) => {
    try {
        const { transactionId } = req.params;

        const transaction = await GamingTransaction.findOne({ transactionId })
            .populate('buyer', 'username email')
            .populate('seller', 'username email')
            .populate('item', 'name game category price');

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaction not found'
            });
        }

        res.json({
            success: true,
            data: transaction
        });

    } catch (error) {
        console.error('Error fetching transaction:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching transaction'
        });
    }
});

// PUT /api/gaming-transactions/:id/status - Update transaction status
router.put('/:transactionId/status', async (req, res) => {
    try {
        const { transactionId } = req.params;
        const { status, userId } = req.body;

        if (!status || !userId) {
            return res.status(400).json({
                success: false,
                message: 'Status and userId are required'
            });
        }

        const validStatuses = ['Pending', 'Processing', 'Completed', 'Cancelled', 'Disputed'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status'
            });
        }

        const transaction = await GamingTransaction.findOne({ transactionId })
            .populate('item');

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaction not found'
            });
        }

        // Check if user is authorized to update this transaction
        if (transaction.buyer.toString() !== userId && transaction.seller.toString() !== userId) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this transaction'
            });
        }

        // Update transaction status
        const updateData = { status };
        if (status === 'Completed') {
            updateData.completedAt = new Date();
        }

        await GamingTransaction.findOneAndUpdate(
            { transactionId },
            updateData
        );

        // Update item availability based on status
        let itemAvailability = 'Available';
        if (status === 'Completed') {
            itemAvailability = 'Sold';
        } else if (status === 'Processing') {
            itemAvailability = 'Reserved';
        } else if (status === 'Cancelled') {
            itemAvailability = 'Available';
        }

        await GamingItem.findByIdAndUpdate(transaction.item._id, {
            availability: itemAvailability
        });

        res.json({
            success: true,
            message: 'Transaction status updated successfully',
            data: { status, transactionId }
        });

    } catch (error) {
        console.error('Error updating transaction status:', error);
        res.status(500).json({
            success: false,
            message: 'Server error updating transaction'
        });
    }
});

// POST /api/gaming-transactions/:id/rating - Add rating and review
router.post('/:transactionId/rating', async (req, res) => {
    try {
        const { transactionId } = req.params;
        const { userId, rating, review, userType } = req.body;

        if (!userId || !rating || !userType) {
            return res.status(400).json({
                success: false,
                message: 'UserId, rating, and userType are required'
            });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: 'Rating must be between 1 and 5'
            });
        }

        if (!['buyer', 'seller'].includes(userType.toLowerCase())) {
            return res.status(400).json({
                success: false,
                message: 'UserType must be either buyer or seller'
            });
        }

        const transaction = await GamingTransaction.findOne({ transactionId });
        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaction not found'
            });
        }

        // Check if transaction is completed
        if (transaction.status !== 'Completed') {
            return res.status(400).json({
                success: false,
                message: 'Can only rate completed transactions'
            });
        }

        // Check authorization
        const isAuthorized = (userType.toLowerCase() === 'buyer' && transaction.buyer.toString() === userId) ||
                           (userType.toLowerCase() === 'seller' && transaction.seller.toString() === userId);

        if (!isAuthorized) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to rate this transaction'
            });
        }

        // Update rating
        const updateData = {};
        if (userType.toLowerCase() === 'buyer') {
            updateData['ratings.buyerRating'] = rating;
            if (review) updateData['ratings.buyerReview'] = review;
        } else {
            updateData['ratings.sellerRating'] = rating;
            if (review) updateData['ratings.sellerReview'] = review;
        }

        await GamingTransaction.findOneAndUpdate(
            { transactionId },
            updateData
        );

        res.json({
            success: true,
            message: 'Rating submitted successfully'
        });

    } catch (error) {
        console.error('Error submitting rating:', error);
        res.status(500).json({
            success: false,
            message: 'Server error submitting rating'
        });
    }
});

// GET /api/gaming-transactions/user/:userId - Get user's transactions
router.get('/user/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const { type, status, page = 1, limit = 10 } = req.query;

        let filter = {
            $or: [
                { buyer: userId },
                { seller: userId }
            ]
        };

        if (type === 'buyer') {
            filter = { buyer: userId };
        } else if (type === 'seller') {
            filter = { seller: userId };
        }

        if (status) {
            filter.status = status;
        }

        const skip = (page - 1) * limit;

        const transactions = await GamingTransaction.find(filter)
            .populate('buyer', 'username')
            .populate('seller', 'username')
            .populate('item', 'name game category price')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await GamingTransaction.countDocuments(filter);

        res.json({
            success: true,
            data: {
                transactions,
                pagination: {
                    current: parseInt(page),
                    total: Math.ceil(total / limit),
                    count: transactions.length,
                    totalTransactions: total
                }
            }
        });

    } catch (error) {
        console.error('Error fetching user transactions:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching transactions'
        });
    }
});

module.exports = router;