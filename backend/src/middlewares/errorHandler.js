/**
 * errorHandler.js — Centralized Error Handler
 *
 * This is the LAST middleware in the chain. Any error from any route
 * controller, middleware, or async handler ends up here.
 *
 * Responsibilities:
 *   1. Translate framework-specific errors into ApiError shape
 *      (Mongoose validation, CastError, duplicate key, JWT errors)
 *   2. Send a consistent JSON response: { success: false, message, errors }
 *   3. Hide stack traces in production (security)
 *   4. Log unexpected errors for debugging
 *
 * The brief explicitly requires centralized error handling (NFR 12).
 * This is the file that satisfies that requirement.
 */

const ApiError = require('../utils/ApiError');
const { NODE_ENV } = require('../config/env');

/* eslint-disable no-unused-vars */
const errorHandler = (err, req, res, next) => {
  let error = err;

  // ----- Mongoose validation error -----
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    error = new ApiError(400, 'Validation failed', messages);
  }

  // ----- Mongoose CastError (e.g., invalid ObjectId in URL) -----
  if (err.name === 'CastError') {
    error = new ApiError(400, `Invalid ${err.path}: ${err.value}`);
  }

  // ----- Mongoose duplicate key error (e.g., email already exists) -----
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    error = new ApiError(409, `${field} already exists`);
  }

  // ----- JWT errors -----
  if (err.name === 'JsonWebTokenError') {
    error = new ApiError(401, 'Invalid authentication token');
  }
  if (err.name === 'TokenExpiredError') {
    error = new ApiError(401, 'Authentication token has expired');
  }

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal server error';
  const errors = error.errors || [];

  // Log unexpected (non-operational) errors so we can debug them
  if (!error.isOperational) {
    console.error('UNEXPECTED ERROR:', err);
  }

  // Send consistent error response
  res.status(statusCode).json({
    success: false,
    message,
    errors,
    // Stack trace only in development — never in production for security
    ...(NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;