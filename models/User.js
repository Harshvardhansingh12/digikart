const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: 3,
        maxlength: 30
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    role: {
        type: String,
        enum: ['buyer', 'seller', 'both'],
        default: 'buyer'
    },
    profile: {
        firstName: String,
        lastName: String,
        avatar: String,
        bio: String,
        phone: String,
        location: {
            city: String,
            state: String,
            country: { type: String, default: 'India' }
        }
    },
    seller: {
        isVerified: { type: Boolean, default: false },
        rating: { type: Number, default: 0 },
        totalSales: { type: Number, default: 0 },
        completedOrders: { type: Number, default: 0 },
        responseTime: { type: Number, default: 0 }, // in hours
        joinedDate: { type: Date, default: Date.now },
        specialties: [String],
        portfolio: [{
            title: String,
            description: String,
            image: String,
            url: String
        }]
    },
    buyer: {
        totalPurchases: { type: Number, default: 0 },
        wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Listing' }]
    },
    notifications: [{
        type: String,
        message: String,
        read: { type: Boolean, default: false },
        createdAt: { type: Date, default: Date.now }
    }],
    isActive: { type: Boolean, default: true },
    lastLogin: Date,
    emailVerified: { type: Boolean, default: false },
    emailVerificationToken: String,
    passwordResetToken: String,
    passwordResetExpires: Date
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Calculate seller rating
userSchema.methods.calculateRating = function() {
    // This would be implemented based on reviews
    return this.seller.rating;
};

module.exports = mongoose.model('User', userSchema);