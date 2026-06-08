// ============================================================
//  middleware/validate.js
//  THE GATEKEEPER RULE (PDF Slide 11)
//  "Never Trust the Client"
//  Syntactic Validation: Is the format correct?
//  Semantic Validation : Is the logic valid?
// ============================================================

const validateContact = (req, res, next) => {
  const { name, email, message } = req.body;
  const errors = [];

  // ── SYNTACTIC VALIDATION ─── Is the format correct? ──────
  // Check required fields exist
  if (!name    || typeof name    !== 'string') errors.push('name is required and must be a string.');
  if (!email   || typeof email   !== 'string') errors.push('email is required and must be a string.');
  if (!message || typeof message !== 'string') errors.push('message is required and must be a string.');

  // Check field lengths
  if (name    && name.trim().length    < 2)   errors.push('name must be at least 2 characters.');
  if (name    && name.trim().length    > 100)  errors.push('name must not exceed 100 characters.');
  if (message && message.trim().length < 10)  errors.push('message must be at least 10 characters.');
  if (message && message.trim().length > 1000) errors.push('message must not exceed 1000 characters.');

  // ── SEMANTIC VALIDATION ── Is the logic valid? ────────────
  // Email format check (regex)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email.trim())) {
    errors.push('email format is invalid.');
  }

  // If any validation errors — 400 Bad Request (PDF Slide 14)
  if (errors.length > 0) {
    return res.status(400).json({
      status  : 400,
      success : false,
      error   : 'Bad Request',
      message : 'Validation failed. Please fix the following errors:',
      errors  : errors
    });
  }

  // All good — pass to controller
  next();
};

module.exports = { validateContact };
