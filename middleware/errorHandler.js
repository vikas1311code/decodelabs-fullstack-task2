// ============================================================
//  middleware/errorHandler.js
//  Global Error Handler — Error Handling Protocol (PDF Slide 15)
//  500 Internal Server Error — Last line of defense
// ============================================================

const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);
  console.error(err.stack);

  res.status(err.status || 500).json({
    status  : err.status || 500,
    success : false,
    error   : 'Internal Server Error',
    message : err.message || 'An unexpected error occurred on the server.'
  });
};

module.exports = errorHandler;
