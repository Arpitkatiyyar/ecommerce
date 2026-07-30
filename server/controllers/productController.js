const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

const buildProductQuery = (query) => {
  const filter = {};

  if (query.search) {
    filter.name = { $regex: query.search, $options: 'i' };
  }

  if (query.category && query.category !== 'All') {
    filter.category = query.category;
  }

  return filter;
};

const buildSort = (sortBy) => {
  if (sortBy === 'priceLow') return { price: 1 };
  if (sortBy === 'priceHigh') return { price: -1 };
  return { createdAt: -1 };
};

const getProducts = asyncHandler(async (req, res) => {
  const filter = buildProductQuery(req.query);
  const sort = buildSort(req.query.sortBy);
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 12, 1), 50);
  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find(filter).sort(sort).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: products.length,
    total,
    page,
    pages: Math.ceil(total / limit) || 1,
    products,
  });
});

const getProductById = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  res.status(200).json({ success: true, product });
});

const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, message: 'Product created successfully.', product });
});

const updateProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  res.status(200).json({ success: true, message: 'Product updated successfully.', product });
});

const deleteProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    return next(new AppError('Product not found.', 404));
  }

  res.status(200).json({ success: true, message: 'Product deleted successfully.' });
});

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
