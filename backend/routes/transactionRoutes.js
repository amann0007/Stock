import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import adminMiddleware from '../middleware/adminMiddleware.js';
import {
  submitTransaction,
  getUserTransactions,
  getAllTransactions,
  approveTransaction,
  rejectTransaction
} from '../controllers/transactionController.js';

const router = express.Router();

// User routes
router.post('/submit', authMiddleware, submitTransaction);
router.get('/user', authMiddleware, getUserTransactions);

// Admin routes
router.get('/all', authMiddleware, adminMiddleware, getAllTransactions);
router.post('/approve/:transactionId', authMiddleware, adminMiddleware, approveTransaction);
router.post('/reject/:transactionId', authMiddleware, adminMiddleware, rejectTransaction);

export default router;
