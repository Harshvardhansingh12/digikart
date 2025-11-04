const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    description: String,
    icon: String, // FontAwesome icon class
    image: String, // Category banner image
    
    parent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        default: null
    },
    
    subcategories: [{
        name: String,
        slug: String,
        description: String,
        icon: String
    }],
    
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    
    metadata: {
        listingCount: { type: Number, default: 0 },
        avgPrice: { type: Number, default: 0 },
        popularTags: [String]
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Category', categorySchema);