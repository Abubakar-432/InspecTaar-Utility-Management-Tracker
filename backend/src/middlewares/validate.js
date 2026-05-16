/**
 * validate.js — express-validator Result Handler
 *
 * Used after a chain of express-validator validators to convert any
 * accumulated errors into a single 400 ApiError response.
 *
 * Usage:
 *   router.post('/register',
 *     registerRules,    // array of validators from validations/authValidation.js
 *     validate,         // <- this middleware
 *     authController.register
 *   );
 */

const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) return next();

  const messages = errors.array().map((e) => `${e.path}: ${e.msg}`);
  next(new ApiError(400, 'Validation failed', messages));
};

module.exports = validate;