const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    description: {
        type: String,
        required: true,
        maxlength: 2000
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    subcategory: String,
    game: String, // For gaming items
    platform: String, // PC, PlayStation, Xbox, Mobile, etc.
    
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    
    price: {
        amount: { type: Number, required: true, min: 0 },
        currency: { type: String, default: 'INR' },
        type: { type: String, enum: ['fixed', 'negotiable'], default: 'fixed' }
    },
    
    images: [{
        url: String,
        alt: String,
        isPrimary: { type: Boolean, default: false }
    }],
    
    specifications: {
        level: Number, // For game accounts
        server: String,
        items: [String],
        skills: [String],
        achievements: [String],
        rarity: { type: String, enum: ['common', 'rare', 'epic', 'legendary'] },
        condition: { type: String, enum: ['new', 'like-new', 'good', 'fair'] }
    },
    
    delivery: {
        type: { type: String, enum: ['instant', 'manual', 'physical'], default: 'manual' },
        timeframe: String, // "Within 24 hours", "1-3 days", etc.
        method: String // "Account transfer", "In-game trade", etc.
    },
    
    status: {
        type: String,
        enum: ['active', 'sold', 'inactive', 'pending', 'banned'],
        default: 'active'
    },
    
    tags: [String],
    
    stats: {
        views: { type: Number, default: 0 },
        favorites: { type: Number, default: 0 },
        inquiries: { type: Number, default: 0 }
    },
    
    reviews: [{
        buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        rating: { type: Number, min: 1, max: 5 },
        comment: String,
        createdAt: { type: Date, default: Date.now }
    }],
    
    isPromoted: { type: Boolean, default: false },
    promotionExpires: Date,
    
    location: {
        city: String,
        state: String,
        country: String
    },
    
    featured: { type: Boolean, default: false },
    badge: String // "HOT", "NEW", "SALE", etc.
    
}, {
    timestamps: true
});

// Index for search and filtering
listingSchema.index({ title: 'text', description: 'text', tags: 'text' });
listingSchema.index({ category: 1, price: 1 });
listingSchema.index({ seller: 1, status: 1 });
listingSchema.index({ game: 1, platform: 1 });

// Virtual for average rating
listingSchema.virtual('averageRating').get(function() {
    if (this.reviews.length === 0) return 0;
    const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / this.reviews.length).toFixed(1);
});

module.exports = mongoose.model('Listing', listingSchema);