/**
 * auth.js — JWT Authentication Middleware
 *
 * Protects routes by verifying the Bearer token in the Authorization header.
 * Attaches the authenticated user to req.user for downstream handlers.
 *
 * Flow:
 *   1. Extract token from Authorization: Bearer <token>
 *   2. Verify token signature and expiry with JWT_SECRET
 *   3. Re-fetch user from DB (so a user blocked between requests is rejected)
 *   4. Reject if user no longer exists or has been blocked
 *   5. Attach user to req.user, call next()
 *
 * Why re-fetch on every request instead of trusting the JWT payload?
 *   - If the admin blocks a user, the user's existing token would still be
 *     "valid" (signature checks out). Re-fetching catches this.
 *   - If the user changes their password, old tokens stay technically valid.
 *     We could compare passwordChangedAt vs token iat to invalidate old tokens.
 *
 * Performance trade-off: one extra DB query per protected request.
 * Acceptable for a demo educational app; production might use Redis cache.
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { JWT_SECRET } = require('../config/env');

const auth = asyncHandler(async (req, res, next) => {
  // ---------- Extract token from Authorization header ----------
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    throw new ApiError(401, 'Authentication required: missing or malformed token');
  }

  const token = authHeader.replace('Bearer ', '').trim();
  if (!token) {
    throw new ApiError(401, 'Authentication required: token is empty');
  }

  // ---------- Verify token (throws on invalid/expired — caught by errorHandler) ----------
  const decoded = jwt.verify(token, JWT_SECRET);

  // ---------- Re-fetch user from DB ----------
  const user = await User.findById(decoded.id);

  if (!user) {
    throw new ApiError(401, 'Authentication failed: user no longer exists');
  }

  if (user.status === 'blocked') {
    throw new ApiError(
      403,
      'Your account has been blocked. Please contact support.'
    );
  }

  // ---------- Attach user to request ----------
  req.user = user;
  req.token = token;

  next();
});

module.exports = auth;