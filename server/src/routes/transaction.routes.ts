import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

// GET /api/transactions
router.get('/', (req, res) => {
  res.json({ message: 'Get user transactions', data: [] });
});

// POST /api/transactions/create-payment
router.post('/create-payment', (req, res) => {
  res.json({ message: 'Create payment intent' });
});

// POST /api/transactions/confirm-payment
router.post('/confirm-payment', (req, res) => {
  res.json({ message: 'Confirm payment' });
});

export default router;
