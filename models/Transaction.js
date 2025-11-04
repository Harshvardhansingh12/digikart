const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    listing: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Listing',
        required: true
    },
    
    amount: {
        subtotal: { type: Number, required: true },
        platformFee: { type: Number, required: true },
        paymentFee: { type: Number, default: 0 },
        total: { type: Number, required: true },
        currency: { type: String, default: 'INR' }
    },
    
    status: {
        type: String,
        enum: [
            'pending',      // Order placed, waiting for payment
            'paid',         // Payment received, waiting for delivery
            'processing',   // Seller is preparing delivery
            'delivered',    // Item delivered, waiting for confirmation
            'completed',    // Transaction completed successfully
            'cancelled',    // Cancelled by buyer/seller
            'disputed',     // Dispute raised
            'refunded'      // Money refunded
        ],
        default: 'pending'
    },
    
    payment: {
        method: { type: String, enum: ['stripe', 'paypal', 'razorpay'], required: true },
        transactionId: String,
        gatewayResponse: mongoose.Schema.Types.Mixed,
        paidAt: Date,
        refundId: String,
        refundedAt: Date
    },
    
    delivery: {
        method: String,
        instructions: String,
        deliveredAt: Date,
        confirmationCode: String,
        buyerConfirmed: { type: Boolean, default: false }
    },
    
    communication: [{
        from: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        message: String,
        timestamp: { type: Date, default: Date.now },
        type: { type: String, enum: ['message', 'system', 'dispute'], default: 'message' }
    }],
    
    dispute: {
        isDisputed: { type: Boolean, default: false },
        reason: String,
        initiatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        resolution: String,
        disputedAt: Date,
        resolvedAt: Date
    },
    
    review: {
        byBuyer: {
            rating: { type: Number, min: 1, max: 5 },
            comment: String,
            createdAt: Date
        },
        bySeller: {
            rating: { type: Number, min: 1, max: 5 },
            comment: String,
            createdAt: Date
        }
    },
    
    metadata: {
        ipAddress: String,
        userAgent: String,
        source: String // 'web', 'mobile', etc.
    }
    
}, {
    timestamps: true
});

// Indexes for efficient queries
transactionSchema.index({ buyer: 1, status: 1 });
transactionSchema.index({ seller: 1, status: 1 });
transactionSchema.index({ listing: 1 });
transactionSchema.index({ 'payment.transactionId': 1 });

module.exports = mongoose.model('Transaction', transactionSchema);