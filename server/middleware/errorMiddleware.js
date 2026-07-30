const AppError = require('../utils/AppError');

const handleCastErrorDB = (error) => {
  const message = `Invalid ${error.path}: ${error.value}`;
  return new AppError(message, 400);
};

const handleDuplicateFieldsDB = (error) => {
  const value = error.keyValue ? Object.values(error.keyValue).join(', ') : 'duplicate value';
  return new AppError(`Duplicate field value: ${value}. Please use another value.`, 400);
};

const handleValidationErrorDB = (error) => {
  const messages = Object.values(error.errors).map((err) => err.message);
  return new AppError(messages.join('. '), 400);
};

const sendErrorDev = (error, res) => {
  res.status(error.statusCode || 500).json({
    status: error.status || 'error',
    message: error.message,
    stack: error.stack,
    error,
  });
};

const sendErrorProd = (error, res) => {
  if (error.isOperational) {
    return res.status(error.statusCode || 500).json({
      status: error.status || 'error',
      message: error.message,
    });
  }

  console.error('Unexpected error', error);
  return res.status(500).json({
    status: 'error',
    message: 'Something went wrong on the server.',
  });
};

const errorMiddleware = (error, req, res, next) => {
  let currentError = { ...error };
  currentError.message = error.message;

  if (currentError.name === 'CastError') currentError = handleCastErrorDB(currentError);
  if (currentError.code === 11000) currentError = handleDuplicateFieldsDB(currentError);
  if (currentError.name === 'ValidationError') currentError = handleValidationErrorDB(currentError);

  if (currentError.name === 'JsonWebTokenError') currentError = new AppError('Invalid token. Please log in again.', 401);
  if (currentError.name === 'TokenExpiredError') currentError = new AppError('Token expired. Please log in again.', 401);

  if (process.env.NODE_ENV === 'production') {
    sendErrorProd(currentError, res);
  } else {
    sendErrorDev(currentError, res);
  }
};

const notFound = (req, res, next) => {
  next(new AppError(`Route not found - ${req.originalUrl}`, 404));
};

module.exports = { errorMiddleware, notFound };
