const express = require('express');
const { body } = require('express-validator');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validationMiddleware');

const router = express.Router();

router.use(protect);

router.get('/', getCart);
router.post(
  '/',
  [
    body('productId').notEmpty().withMessage('Product ID is required'),
    body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  ],
  validateRequest,
  addToCart
);
router.put(
  '/:id',
  [body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')],
  validateRequest,
  updateCartItem
);
router.delete('/:id', removeCartItem);
router.delete('/', clearCart);

module.exports = router;
