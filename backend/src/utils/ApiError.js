/**
 * ApiError.js — Custom Operational Error Class
 *
 * Extends the built-in Error so we can attach an HTTP status code and a
 * structured "errors" array (useful for validation failures).
 *
 * "isOperational = true" means the error was expected and handled — it's not
 * a bug. The error handler uses this flag to decide whether to log a stack
 * trace or just send a clean message back.
 *
 * Usage in a controller:
 *   throw new ApiError(404, 'User not found');
 *   throw new ApiError(400, 'Validation failed', ['Email is required']);
 */

class ApiError extends Error {
  constructor(statusCode, message, errors = []) {
    super(message);
    this.statusCode = statusCode;
    this.success = false;
    this.errors = errors;
    this.isOperational = true;

    // Preserve a clean stack trace pointing to where the error was thrown
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;