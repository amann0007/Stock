import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import adminMiddleware from '../middleware/adminMiddleware.js';
import {
  signup,
  login,
  getCurrentUser,
  getAllUsers
} from '../controllers/authController.js';

const router = express.Router();

// Public routes
router.post('/signup', signup);
router.post('/login', login);

// Protected routes
router.get('/user', authMiddleware, getCurrentUser);
router.get('/users', authMiddleware, adminMiddleware, getAllUsers);

export default router;
