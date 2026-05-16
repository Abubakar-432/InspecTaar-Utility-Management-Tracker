/**
 * authRoutes.js — Authentication Route Definitions
 *
 * Mounts auth endpoints at /api/auth/*. Public endpoints (register, login)
 * use the strict authLimiter to prevent brute-force attacks. Protected
 * endpoints (me, logout, change-password) require the auth middleware.
 *
 * Mapped to brief's required endpoints (Section 13):
 *   POST /api/auth/register         public  — create user + wallet
 *   POST /api/auth/login            public  — authenticate, return JWT
 *   GET  /api/auth/me               protected — return logged-in user
 *   POST /api/auth/logout           protected — stateless logout
 *   PUT  /api/auth/change-password  protected — change own password
 */

const express = require('express');

const authController = require('../controllers/authController');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { authLimiter } = require('../middlewares/rateLimiter');
const {
  registerRules,
  loginRules,
  changePasswordRules,
} = require('../validations/authValidation');

const router = express.Router();

// ----- Public endpoints (rate-limited) -----
router.post(
  '/register',
  authLimiter,
  registerRules,
  validate,
  authController.register
);

router.post(
  '/login',
  authLimiter,
  loginRules,
  validate,
  authController.login
);

// ----- Protected endpoints -----
router.get('/me', auth, authController.getMe);

router.post('/logout', auth, authController.logout);

router.put(
  '/change-password',
  auth,
  changePasswordRules,
  validate,
  authController.changePassword
);

module.exports = router;