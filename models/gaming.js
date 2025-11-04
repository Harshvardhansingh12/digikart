const mongoose = require('mongoose');

// Gaming Item Schema
const gamingItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    game: {
        type: String,
        required: true,
        enum: ['Steam', 'MMORPG', 'Mobile Games', 'Console Games', 'Game Currency', 'Rare Items']
    },
    category: {
        type: String,
        required: true,
        enum: ['Weapon', 'Armor', 'Currency', 'Account', 'Item', 'Skin', 'Character', 'Boost']
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    originalPrice: {
        type: Number,
        default: null
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    images: [{
        url: String,
        alt: String
    }],
    gameSpecificData: {
        server: String,
        level: Number,
        rarity: {
            type: String,
            enum: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic']
        },
        condition: {
            type: String,
            enum: ['New', 'Like New', 'Good', 'Fair', 'Poor']
        },
        accountDetails: {
            username: String,
            level: Number,
            achievements: [String],
            playtime: String
        }
    },
    availability: {
        type: String,
        enum: ['Available', 'Sold', 'Reserved', 'Pending'],
        default: 'Available'
    },
    featured: {
        type: Boolean,
        default: false
    },
    views: {
        type: Number,
        default: 0
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    tags: [String],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Gaming Transaction Schema
const gamingTransactionSchema = new mongoose.Schema({
    transactionId: {
        type: String,
        required: true,
        unique: true
    },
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
    item: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'GamingItem',
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Processing', 'Completed', 'Cancelled', 'Disputed'],
        default: 'Pending'
    },
    paymentMethod: {
        type: String,
        enum: ['Razorpay', 'Paytm', 'UPI', 'Cryptocurrency', 'Steam Wallet'],
        required: true
    },
    deliveryMethod: {
        type: String,
        enum: ['Trade', 'Account Transfer', 'Steam Gift', 'Direct Transfer'],
        required: true
    },
    deliveryDetails: {
        steamId: String,
        gameAccount: String,
        server: String,
        specialInstructions: String
    },
    escrowDetails: {
        isEscrow: { type: Boolean, default: true },
        releaseConditions: String,
        releasedAt: Date
    },
    ratings: {
        buyerRating: { type: Number, min: 1, max: 5 },
        sellerRating: { type: Number, min: 1, max: 5 },
        buyerReview: String,
        sellerReview: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    completedAt: Date
});

// Gaming Wishlist Schema
const gamingWishlistSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    items: [{
        item: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'GamingItem'
        },
        addedAt: {
            type: Date,
            default: Date.now
        }
    }]
});

// Gaming Review Schema
const gamingReviewSchema = new mongoose.Schema({
    reviewer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    reviewee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    transaction: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'GamingTransaction',
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    review: {
        type: String,
        required: true
    },
    reviewType: {
        type: String,
        enum: ['Buyer', 'Seller'],
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = {
    GamingItem: mongoose.model('GamingItem', gamingItemSchema),
    GamingTransaction: mongoose.model('GamingTransaction', gamingTransactionSchema),
    GamingWishlist: mongoose.model('GamingWishlist', gamingWishlistSchema),
    GamingReview: mongoose.model('GamingReview', gamingReviewSchema)
};