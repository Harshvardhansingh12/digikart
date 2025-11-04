import { Router } from 'express';
import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/category.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// GET /api/categories
router.get('/', getCategories);

// GET /api/categories/:slug
router.get('/:slug', getCategory);

// POST /api/categories (Admin only)
router.post('/', authenticate, authorize('admin'), createCategory);

// PUT /api/categories/:id (Admin only)
router.put('/:id', authenticate, authorize('admin'), updateCategory);

// DELETE /api/categories/:id (Admin only)
router.delete('/:id', authenticate, authorize('admin'), deleteCategory);

export default router;
