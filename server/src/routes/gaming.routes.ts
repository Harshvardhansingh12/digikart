import { Router } from 'express';
import {
  getGamingItems,
  getGamingItem,
  createGamingItem,
  getGamingCategories,
  getFeaturedGamingItems,
} from '../controllers/gaming.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/gaming/categories
router.get('/categories', getGamingCategories);

// GET /api/gaming/featured
router.get('/featured', getFeaturedGamingItems);

// GET /api/gaming/items
router.get('/items', getGamingItems);

// GET /api/gaming/items/:id
router.get('/items/:id', getGamingItem);

// POST /api/gaming/items
router.post('/items', authenticate, createGamingItem);

export default router;
