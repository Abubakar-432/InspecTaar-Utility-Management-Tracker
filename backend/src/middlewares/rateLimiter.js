/**
 * rateLimiter.js — Rate Limiting Middleware
 *
 * The brief requires rate limiting on authentication and financial routes
 * (NFR 8 + Security Req 8). We export multiple limiters with different
 * thresholds to use on different routes.
 *
 *   apiLimiter     — applied globally to /api (loose: 200/15min)
 *   authLimiter    — applied to /api/auth/login + register (strict: 10/15min)
 *   walletLimiter  — applied to /api/wallet financial actions (30/min)
 *
 * Each limiter sends our consistent error response shape on rejection.
 */

const rateLimit = require('express-rate-limit');

// General limiter for the whole /api surface
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: {
    success: false,
    message: 'Too many requests. Please try again in 15 minutes.',
    errors: [],
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Strict limiter for auth endpoints (prevent brute-force)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again in 15 minutes.',
    errors: [],
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Medium limiter for wallet/financial endpoints
const walletLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30,
  message: {
    success: false,
    message: 'Too many financial requests. Please slow down.',
    errors: [],
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { apiLimiter, authLimiter, walletLimiter };