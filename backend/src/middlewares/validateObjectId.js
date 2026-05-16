/**
 * validateObjectId.js — ObjectId URL Parameter Validator
 *
 * Returns middleware that rejects requests with malformed MongoDB ObjectId
 * in URL params (e.g., /api/expenses/abc123 where abc123 isn't a valid ObjectId).
 *
 * The brief explicitly requires ObjectId validation (NFR 22, Security Req 11).
 * Without it, Mongoose throws a CastError on every malformed ID — slower and
 * leaks framework details.
 *
 * Usage:
 *   router.get('/:id', validateObjectId(), controller.getOne);
 *   router.get('/:expenseId', validateObjectId('expenseId'), controller.getOne);
 */

const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');

const validateObjectId = (paramName = 'id') => {
  return (req, res, next) => {
    const value = req.params[paramName];
    if (!mongoose.Types.ObjectId.isValid(value)) {
      return next(new ApiError(400, `Invalid ${paramName}: "${value}" is not a valid ID`));
    }
    next();
  };
};

module.exports = validateObjectId;