import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  addWatchlist,
  removeWatchlist,
  getWatchlist
} from '../controllers/watchlistController.js';

const router = express.Router();

// All routes are protected
router.post('/add', authMiddleware, addWatchlist);
router.post('/remove', authMiddleware, removeWatchlist);
router.get('/', authMiddleware, getWatchlist);

export default router;
