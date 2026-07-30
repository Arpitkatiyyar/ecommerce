const express = require('express');
const { body } = require('express-validator');
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validationMiddleware');

const router = express.Router();

router.use(protect);

router.post(
  '/',
  [
    body('shippingAddress.fullName').trim().notEmpty().withMessage('Full name is required'),
    body('shippingAddress.mobileNumber').trim().notEmpty().withMessage('Mobile number is required'),
    body('shippingAddress.address').trim().notEmpty().withMessage('Address is required'),
    body('shippingAddress.city').trim().notEmpty().withMessage('City is required'),
    body('shippingAddress.state').trim().notEmpty().withMessage('State is required'),
    body('shippingAddress.pinCode').trim().notEmpty().withMessage('PIN code is required'),
    body('phoneNumber').trim().notEmpty().withMessage('Phone number is required'),
  ],
  validateRequest,
  createOrder
);

router.get('/', getOrders);
router.get('/:id', getOrderById);
router.put('/:id/status', adminOnly, [body('status').isIn(['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']).withMessage('Invalid order status')], validateRequest, updateOrderStatus);

module.exports = router;
