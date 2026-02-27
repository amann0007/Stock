import express from 'express';
import { searchStock, getHistoricalData } from '../controllers/stockController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Protected routes (users must be logged in)
router.get('/search', authMiddleware, searchStock);
router.get('/history', authMiddleware, getHistoricalData);

export default router;
