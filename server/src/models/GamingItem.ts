import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IGamingItem extends Document {
  title: string;
  game: string; // Game name (e.g., "Fortnite", "Minecraft")
  itemType: 'account' | 'skin' | 'currency' | 'weapon' | 'item' | 'boost' | 'other';
  description: string;
  price: number;
  images: string[];
  seller: Types.ObjectId;
  platform: 'pc' | 'playstation' | 'xbox' | 'nintendo' | 'mobile' | 'cross-platform';
  region?: string;
  level?: number;
  rank?: string;
  specs?: Map<string, any>; // Custom specs like "Wins", "K/D", "Hours played"
  featured: boolean;
  status: 'active' | 'sold' | 'reserved' | 'inactive';
  tags: string[];
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const GamingItemSchema = new Schema<IGamingItem>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    game: {
      type: String,
      required: [true, 'Game name is required'],
      trim: true,
      index: true,
    },
    itemType: {
      type: String,
      enum: ['account', 'skin', 'currency', 'weapon', 'item', 'boost', 'other'],
      required: [true, 'Item type is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    images: {
      type: [String],
      validate: [
        (val: string[]) => val.length > 0 && val.length <= 10,
        'Must have between 1 and 10 images',
      ],
    },
    seller: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Seller is required'],
    },
    platform: {
      type: String,
      enum: ['pc', 'playstation', 'xbox', 'nintendo', 'mobile', 'cross-platform'],
      required: [true, 'Platform is required'],
    },
    region: {
      type: String,
      trim: true,
    },
    level: {
      type: Number,
      min: 0,
    },
    rank: {
      type: String,
      trim: true,
    },
    specs: {
      type: Map,
      of: Schema.Types.Mixed,
      default: {},
    },
    featured: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['active', 'sold', 'reserved', 'inactive'],
      default: 'active',
    },
    tags: {
      type: [String],
      default: [],
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for faster queries
GamingItemSchema.index({ game: 1, status: 1 });
GamingItemSchema.index({ seller: 1 });
GamingItemSchema.index({ platform: 1 });
GamingItemSchema.index({ itemType: 1 });
GamingItemSchema.index({ featured: -1, createdAt: -1 });
GamingItemSchema.index({ title: 'text', description: 'text' }); // Text search

export default mongoose.model<IGamingItem>('GamingItem', GamingItemSchema);
