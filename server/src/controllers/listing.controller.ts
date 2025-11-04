import { Request, Response, NextFunction } from 'express';
import Listing from '../models/Listing';

// @desc    Get all listings
// @route   GET /api/listings
// @access  Public
export const getListings = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      condition,
      minPrice,
      maxPrice,
      search,
      sort = '-createdAt',
    } = req.query;

    // Build query
    const query: any = { status: 'active' };

    if (category) query.category = category;
    if (condition) query.condition = condition;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$text = { $search: search as string };
    }

    // Execute query with pagination
    const listings = await Listing.find(query)
      .populate('seller', 'name avatar')
      .populate('category', 'name slug')
      .sort(sort as string)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Listing.countDocuments(query);

    res.json({
      success: true,
      data: listings,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error: any) {
    next(error);
  }
};

// @desc    Get single listing
// @route   GET /api/listings/:id
// @access  Public
export const getListing = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate('seller', 'name avatar email phone')
      .populate('category', 'name slug');

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found',
      });
    }

    // Increment views
    listing.views += 1;
    await listing.save();

    res.json({
      success: true,
      data: listing,
    });
  } catch (error: any) {
    return next(error);
  }
};

// @desc    Create listing
// @route   POST /api/listings
// @access  Private
export const createListing = async (req: any, res: Response, next: NextFunction) => {
  try {
    const listingData = {
      ...req.body,
      seller: req.user.id,
    };

    const listing = await Listing.create(listingData);

    res.status(201).json({
      success: true,
      data: listing,
    });
  } catch (error: any) {
    next(error);
  }
};

// @desc    Update listing
// @route   PUT /api/listings/:id
// @access  Private
export const updateListing = async (req: any, res: Response, next: NextFunction) => {
  try {
    let listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found',
      });
    }

    // Check ownership
    if (listing.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this listing',
      });
    }

    listing = await Listing.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      data: listing,
    });
  } catch (error: any) {
    return next(error);
  }
};

// @desc    Delete listing
// @route   DELETE /api/listings/:id
// @access  Private
export const deleteListing = async (req: any, res: Response, next: NextFunction) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found',
      });
    }

    // Check ownership
    if (listing.seller.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this listing',
      });
    }

    await listing.deleteOne();

    res.json({
      success: true,
      message: 'Listing deleted successfully',
    });
  } catch (error: any) {
    return next(error);
  }
};

// @desc    Get my listings
// @route   GET /api/listings/my/all
// @access  Private
export const getMyListings = async (req: any, res: Response, next: NextFunction) => {
  try {
    const listings = await Listing.find({ seller: req.user.id })
      .populate('category', 'name slug')
      .sort('-createdAt');

    res.json({
      success: true,
      data: listings,
      count: listings.length,
    });
  } catch (error: any) {
    next(error);
  }
};
