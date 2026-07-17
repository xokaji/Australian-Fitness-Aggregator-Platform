const { validationResult } = require('express-validator');

/**
 * Runs after a chain of express-validator checks. If any failed, responds
 * with 400 and a clean list of field-level messages instead of letting a
 * bad request reach the controller.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

module.exports = validate;
