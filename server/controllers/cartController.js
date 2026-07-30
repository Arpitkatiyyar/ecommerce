const Cart = require('../models/Cart');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

const calculateTotals = (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [], totalPrice: 0 });
  }
  return cart;
};

const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  res.status(200).json({ success: true, cart });
});

const addToCart = asyncHandler(async (req, res, next) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);

  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  if (product.stock < quantity) {
    return next(new AppError('Requested quantity exceeds available stock.', 400));
  }

  const cart = await getOrCreateCart(req.user._id);
  const existingItem = cart.items.find((item) => item.product.toString() === productId);

  if (existingItem) {
    const newQuantity = existingItem.quantity + quantity;
    if (newQuantity > product.stock) {
      return next(new AppError('Requested quantity exceeds available stock.', 400));
    }
    existingItem.quantity = newQuantity;
  } else {
    cart.items.push({
      product: product._id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity,
      stock: product.stock,
    });
  }

  cart.totalPrice = calculateTotals(cart.items);
  await cart.save();
  await cart.populate('items.product');

  res.status(200).json({ success: true, message: 'Product added to cart.', cart });
});

const updateCartItem = asyncHandler(async (req, res, next) => {
  const { quantity } = req.body;
  const productId = req.params.id;
  const cart = await getOrCreateCart(req.user._id);
  const item = cart.items.find((entry) => entry.product.toString() === productId);

  if (!item) {
    return next(new AppError('Cart item not found.', 404));
  }

  const product = await Product.findById(productId);
  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  if (quantity < 1) {
    return next(new AppError('Quantity must be at least 1.', 400));
  }

  if (quantity > product.stock) {
    return next(new AppError('Requested quantity exceeds available stock.', 400));
  }

  item.quantity = quantity;
  cart.totalPrice = calculateTotals(cart.items);
  await cart.save();
  await cart.populate('items.product');

  res.status(200).json({ success: true, message: 'Cart updated.', cart });
});

const removeCartItem = asyncHandler(async (req, res, next) => {
  const cart = await getOrCreateCart(req.user._id);
  const initialLength = cart.items.length;
  cart.items = cart.items.filter((item) => item.product.toString() !== req.params.id);

  if (cart.items.length === initialLength) {
    return next(new AppError('Cart item not found.', 404));
  }

  cart.totalPrice = calculateTotals(cart.items);
  await cart.save();
  await cart.populate('items.product');

  res.status(200).json({ success: true, message: 'Cart item removed.', cart });
});

const clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  cart.totalPrice = 0;
  await cart.save();

  res.status(200).json({ success: true, message: 'Cart cleared.', cart });
});

module.exports = { getCart, addToCart, updateCartItem, removeCartItem, clearCart };
