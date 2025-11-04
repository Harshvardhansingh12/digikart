import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// GET /api/users/profile
router.get('/profile', (_req, res) => {
  res.json({ message: 'Get user profile' });
});

// PUT /api/users/profile
router.put('/profile', (_req, res) => {
  res.json({ message: 'Update user profile' });
});

// GET /api/users/stats
router.get('/stats', (_req, res) => {
  res.json({ message: 'Get user statistics' });
});

export default router;
