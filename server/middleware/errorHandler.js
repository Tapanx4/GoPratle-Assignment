const errorHandler = (err, req, res, next) => {
  // If status code is 200 (success), default to 500 error
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  console.error('Error Stack:', err.stack);

  res.status(statusCode).json({
    success: false,
    message: err.message,
    // Only show stack trace in development mode
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = errorHandler;