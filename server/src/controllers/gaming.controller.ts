import { Request, Response, NextFunction } from 'express';
import GamingItem from '../models/GamingItem';

// @desc    Get gaming items
// @route   GET /api/gaming/items
// @access  Public
export const getGamingItems = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      page = 1,
      limit = 12,
      game,
      itemType,
      platform,
      minPrice,
      maxPrice,
      featured,
      search,
      sort = '-createdAt',
    } = req.query;

    // Build query
    const query: any = { status: 'active' };

    if (game) query.game = game;
    if (itemType) query.itemType = itemType;
    if (platform) query.platform = platform;
    if (featured) query.featured = featured === 'true';
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$text = { $search: search as string };
    }

    // Execute query
    const items = await GamingItem.find(query)
      .populate('seller', 'name avatar')
      .sort(sort as string)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await GamingItem.countDocuments(query);

    res.json({
      success: true,
      data: items,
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

// @desc    Get single gaming item
// @route   GET /api/gaming/items/:id
// @access  Public
export const getGamingItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await GamingItem.findById(req.params.id)
      .populate('seller', 'name avatar email');

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gaming item not found',
      });
    }

    // Increment views
    item.views += 1;
    await item.save();

    res.json({
      success: true,
      data: item,
    });
  } catch (error: any) {
    next(error);
  }
};

// @desc    Create gaming item
// @route   POST /api/gaming/items
// @access  Private
export const createGamingItem = async (req: any, res: Response, next: NextFunction) => {
  try {
    const itemData = {
      ...req.body,
      seller: req.user.id,
    };

    const item = await GamingItem.create(itemData);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error: any) {
    next(error);
  }
};

// @desc    Get gaming categories (unique games)
// @route   GET /api/gaming/categories
// @access  Public
export const getGamingCategories = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const games = await GamingItem.distinct('game', { status: 'active' });

    // Get count for each game
    const categoriesWithCount = await Promise.all(
      games.map(async (game) => {
        const count = await GamingItem.countDocuments({ game, status: 'active' });
        return { name: game, count };
      })
    );

    res.json({
      success: true,
      data: categoriesWithCount.sort((a, b) => b.count - a.count),
    });
  } catch (error: any) {
    next(error);
  }
};

// @desc    Get featured gaming items
// @route   GET /api/gaming/featured
// @access  Public
export const getFeaturedGamingItems = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await GamingItem.find({ featured: true, status: 'active' })
      .populate('seller', 'name avatar')
      .sort('-createdAt')
      .limit(8);

    res.json({
      success: true,
      data: items,
    });
  } catch (error: any) {
    next(error);
  }
};
