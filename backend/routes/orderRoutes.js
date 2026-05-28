import express from 'express';
import {
  addOrderItems,
  getOrderById,
  getMyOrders,
  getOrders,
} from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Purchase items (protected) & Review all client invoices (admin only)
router.route('/')
  .post(protect, addOrderItems)
  .get(protect, admin, getOrders);

// View user's own previous orders (protected)
router.route('/myorders').get(protect, getMyOrders);

// Get specific invoices by ID (protected)
router.route('/:id').get(protect, getOrderById);

export default router;
