const express = require('express');
const Transaction = require('../models/Transaction');
const Listing = require('../models/Listing');
const jwt = require('jsonwebtoken');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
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

// Create payment intent
router.post('/create-payment-intent', authMiddleware, async (req, res) => {
    try {
        const { listingId } = req.body;

        const listing = await Listing.findById(listingId).populate('seller');
        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        if (listing.status !== 'active') {
            return res.status(400).json({ message: 'Listing is not available' });
        }

        // Calculate fees
        const subtotal = listing.price.amount;
        const platformFee = Math.round(subtotal * 0.05); // 5% platform fee
        const paymentFee = Math.round(subtotal * 0.029) + 30; // Stripe fees
        const total = subtotal + platformFee + paymentFee;

        // Create payment intent
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(total * 100), // Convert to cents
            currency: 'inr',
            metadata: {
                listingId: listingId,
                buyerId: req.userId,
                sellerId: listing.seller._id.toString()
            }
        });

        // Create transaction record
        const transaction = new Transaction({
            buyer: req.userId,
            seller: listing.seller._id,
            listing: listingId,
            amount: {
                subtotal,
                platformFee,
                paymentFee,
                total,
                currency: 'INR'
            },
            payment: {
                method: 'stripe',
                transactionId: paymentIntent.id
            },
            status: 'pending'
        });

        await transaction.save();

        res.json({
            clientSecret: paymentIntent.client_secret,
            transactionId: transaction._id
        });

    } catch (error) {
        console.error('Create payment intent error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Confirm payment
router.post('/confirm-payment', authMiddleware, async (req, res) => {
    try {
        const { transactionId, paymentIntentId } = req.body;

        const transaction = await Transaction.findById(transactionId);
        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }

        // Verify payment with Stripe
        const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
        
        if (paymentIntent.status === 'succeeded') {
            transaction.status = 'paid';
            transaction.payment.paidAt = new Date();
            transaction.payment.gatewayResponse = paymentIntent;
            await transaction.save();

            // Update listing status
            await Listing.findByIdAndUpdate(transaction.listing, { status: 'sold' });

            res.json({ message: 'Payment confirmed', transaction });
        } else {
            res.status(400).json({ message: 'Payment not successful' });
        }

    } catch (error) {
        console.error('Confirm payment error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get user transactions
router.get('/my-transactions', authMiddleware, async (req, res) => {
    try {
        const { type = 'all', status, page = 1, limit = 10 } = req.query;

        let query = {};
        
        if (type === 'purchases') {
            query.buyer = req.userId;
        } else if (type === 'sales') {
            query.seller = req.userId;
        } else {
            query.$or = [
                { buyer: req.userId },
                { seller: req.userId }
            ];
        }

        if (status) {
            query.status = status;
        }

        const skip = (page - 1) * limit;

        const transactions = await Transaction.find(query)
            .populate('buyer', 'username profile')
            .populate('seller', 'username profile')
            .populate('listing', 'title images price')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Transaction.countDocuments(query);

        res.json({
            transactions,
            pagination: {
                current: parseInt(page),
                pages: Math.ceil(total / limit),
                total
            }
        });

    } catch (error) {
        console.error('Get transactions error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update transaction status
router.put('/:id/status', authMiddleware, async (req, res) => {
    try {
        const { status } = req.body;
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }

        // Check if user is involved in the transaction
        if (transaction.buyer.toString() !== req.userId && 
            transaction.seller.toString() !== req.userId) {
            return res.status(403).json({ message: 'Not authorized' });
        }

        transaction.status = status;
        
        if (status === 'delivered') {
            transaction.delivery.deliveredAt = new Date();
        }
        
        if (status === 'completed') {
            transaction.delivery.buyerConfirmed = true;
        }

        await transaction.save();

        res.json({ message: 'Transaction status updated', transaction });

    } catch (error) {
        console.error('Update transaction status error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;