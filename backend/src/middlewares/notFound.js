/**
 * notFound.js — 404 Handler
 *
 * Registered AFTER all routes. If no route matched, this catches the request
 * and forwards a 404 ApiError to the centralized error handler.
 *
 * Without this, Express would send the default HTML 404 page, which would
 * break the consistent JSON response contract our frontend depends on.
 */

const ApiError = require('../utils/ApiError');

const notFound = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

module.exports = notFound;