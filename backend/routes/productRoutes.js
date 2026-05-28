import express from 'express';
import {
  getProducts,
  getProductById,
  deleteProduct,
  createProduct,
  updateProduct,
  createProductReview,
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Fetch products (public) & Add products (admin only)
router.route('/')
  .get(getProducts)
  .post(protect, admin, createProduct);

// Fetch details, update properties, or erase item
router.route('/:id')
  .get(getProductById)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

// Submit product feedback & review rating stars (protected)
router.route('/:id/reviews').post(protect, createProductReview);

export default router;
