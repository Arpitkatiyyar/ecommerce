const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

const createOrder = asyncHandler(async (req, res, next) => {
  const { shippingAddress, phoneNumber } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart || cart.items.length === 0) {
    return next(new AppError('Your cart is empty.', 400));
  }

  for (const item of cart.items) {
    const product = await Product.findById(item.product);
    if (!product) {
      return next(new AppError('One or more products are no longer available.', 400));
    }
    if (product.stock < item.quantity) {
      return next(new AppError(`Insufficient stock for ${product.name}.`, 400));
    }
  }

  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { stock: -item.quantity },
    });
  }

  const order = await Order.create({
    user: req.user._id,
    products: cart.items.map((item) => ({
      product: item.product,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      imageUrl: item.imageUrl,
    })),
    quantity: cart.items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: cart.totalPrice,
    shippingAddress,
    phoneNumber,
    paymentMethod: 'Cash On Delivery',
    orderStatus: 'Pending',
  });

  cart.items = [];
  cart.totalPrice = 0;
  await cart.save();

  res.status(201).json({ success: true, message: 'Order placed successfully.', order });
});

const getOrders = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { user: req.user._id };
  const orders = await Order.find(filter)
    .populate('user', 'name email role')
    .populate('products.product', 'name imageUrl price category brand')
    .sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: orders.length, orders });
});

const getOrderById = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id)
    .populate('user', 'name email role')
    .populate('products.product', 'name imageUrl price category brand');

  if (!order) {
    return next(new AppError('Order not found.', 404));
  }

  if (req.user.role !== 'admin' && order.user._id.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to view this order.', 403));
  }

  res.status(200).json({ success: true, order });
});

const updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { orderStatus: status },
    { new: true, runValidators: true }
  )
    .populate('user', 'name email role')
    .populate('products.product', 'name imageUrl price category brand');

  if (!order) {
    return next(new AppError('Order not found.', 404));
  }

  res.status(200).json({ success: true, message: 'Order status updated.', order });
});

module.exports = { createOrder, getOrders, getOrderById, updateOrderStatus };
