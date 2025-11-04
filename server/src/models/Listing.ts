import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IListing extends Document {
  title: string;
  description: string;
  price: number;
  category: Types.ObjectId;
  subcategory?: string;
  images: string[];
  condition: 'new' | 'like-new' | 'good' | 'fair' | 'poor';
  seller: Types.ObjectId;
  status: 'active' | 'sold' | 'pending' | 'inactive';
  tags: string[];
  location?: {
    city?: string;
    state?: string;
    country?: string;
  };
  shipping: {
    available: boolean;
    cost?: number;
    methods?: string[];
  };
  stock: number;
  views: number;
  favorites: number;
  createdAt: Date;
  updatedAt: Date;
}

const ListingSchema = new Schema<IListing>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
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
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
    },
    subcategory: {
      type: String,
      trim: true,
    },
    images: {
      type: [String],
      validate: [
        (val: string[]) => val.length > 0 && val.length <= 10,
        'Must have between 1 and 10 images',
      ],
    },
    condition: {
      type: String,
      enum: ['new', 'like-new', 'good', 'fair', 'poor'],
      required: [true, 'Condition is required'],
    },
    seller: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Seller is required'],
    },
    status: {
      type: String,
      enum: ['active', 'sold', 'pending', 'inactive'],
      default: 'active',
    },
    tags: {
      type: [String],
      default: [],
    },
    location: {
      city: String,
      state: String,
      country: String,
    },
    shipping: {
      available: {
        type: Boolean,
        default: true,
      },
      cost: {
        type: Number,
        min: 0,
      },
      methods: {
        type: [String],
        default: ['standard'],
      },
    },
    stock: {
      type: Number,
      default: 1,
      min: [0, 'Stock cannot be negative'],
    },
    views: {
      type: Number,
      default: 0,
    },
    favorites: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for faster queries
ListingSchema.index({ seller: 1, status: 1 });
ListingSchema.index({ category: 1, status: 1 });
ListingSchema.index({ price: 1 });
ListingSchema.index({ createdAt: -1 });
ListingSchema.index({ title: 'text', description: 'text' }); // Text search

export default mongoose.model<IListing>('Listing', ListingSchema);
