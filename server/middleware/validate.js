const ApiError = require('../utils/apiError');
exports.required = (...fields) => (req, res, next) => {
  const absent = fields.filter((field) => !req.body[field]);
  if (absent.length) return next(new ApiError(400, `Missing required fields: ${absent.join(', ')}`));
  next();
};
