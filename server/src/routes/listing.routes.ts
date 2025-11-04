import { Router } from 'express';
import {
  getListings,
  getListing,
  createListing,
  updateListing,
  deleteListing,
  getMyListings,
} from '../controllers/listing.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/listings/my/all (must be before /:id)
router.get('/my/all', authenticate, getMyListings);

// GET /api/listings
router.get('/', getListings);

// GET /api/listings/:id
router.get('/:id', getListing);

// POST /api/listings
router.post('/', authenticate, createListing);

// PUT /api/listings/:id
router.put('/:id', authenticate, updateListing);

// DELETE /api/listings/:id
router.delete('/:id', authenticate, deleteListing);

export default router;
