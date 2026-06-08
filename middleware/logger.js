// ============================================================
//  middleware/logger.js
//  Custom request logger — Signal Transmission Log
// ============================================================

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
};

module.exports = logger;
