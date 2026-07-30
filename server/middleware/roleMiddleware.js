const AppError = require('../utils/AppError');

const userOnly = (req, res, next) => {
  if (req.user && req.user.role === 'user') {
    return next();
  }

  return next(new AppError('User access required.', 403));
};

module.exports = userOnly;
