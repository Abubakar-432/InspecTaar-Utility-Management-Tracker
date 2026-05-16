/**
 * generateToken.js — JWT Issuance Helper
 *
 * Centralizes token creation so the same payload structure and expiry are
 * used everywhere a token is issued (register, login, refresh if added).
 *
 * Payload is intentionally minimal: only the user id and role.
 *   - id is needed to fetch the user on every request
 *   - role is included so role middleware can check it without an extra DB query
 *
 * NEVER include passwords, emails, or sensitive data in the JWT payload —
 * JWTs are base64-encoded, NOT encrypted. Anyone with the token can decode it.
 */

const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/env');

const generateToken = (user) => {
  const payload = {
    id: user._id.toString(),
    role: user.role,
  };

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

module.exports = generateToken;