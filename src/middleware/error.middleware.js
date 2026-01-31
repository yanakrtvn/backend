const ApiError = require('../utils/ApiError');

const notFoundHandler = (req, res, next) => {
  const error = new ApiError(404, `Маршрут не найден: ${req.originalUrl}`);
  next(error);
};

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  
  if (err.name === 'CastError') {
    const message = 'Ресурс не найден с указанным ID';
    error = new ApiError(404, message);
  }
  
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message).join(', ');
    error = new ApiError(400, message);
  }
  
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const message = `Дублирование значения для поля ${field}`;
    error = new ApiError(400, message);
  }
  
  res.status(error.statusCode || 500).json({
    success: false,
    error: error.message || 'Ошибка сервера',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = {
  notFoundHandler,
  errorHandler
};