import express from 'express';
import {
  authUser,
  registerUser,
  getUserProfile,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes for user onboarding & session authentication
router.post('/', registerUser);
router.post('/login', authUser);

// Protected user profile query
router.route('/profile').get(protect, getUserProfile);

export default router;
