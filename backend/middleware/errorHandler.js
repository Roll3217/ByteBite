// Error Handler Middleware
// This middleware catches and handles all errors in the application

// Centralized error handling middleware
// Should be placed at the end after all other middleware and routes
const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err);

  // Default error status and message
  let status = err.status || 500;
  let message = err.message || 'Internal Server Error';

  // Handle specific error types
  if (err.name === 'ValidationError') {
    status = 400;
    message = 'Validation Error: ' + err.message;
  }

  if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid ID format';
  }

  if (err.code === 'ER_DUP_ENTRY') {
    status = 400;
    message = 'This email already exists. Please use another email.';
  }

  // Send error response
  res.status(status).json({
    success: false,
    status: status,
    message: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

// 404 Not Found Handler
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
};

module.exports = {
  errorHandler,
  notFoundHandler
};
