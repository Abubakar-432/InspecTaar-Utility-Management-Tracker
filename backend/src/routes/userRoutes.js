/**
 * userRoutes.js — User Profile Route Definitions
 *
 * Mounts user profile endpoints at /api/users/*.
 * Both endpoints require authentication.
 *
 * Mapped to brief's required endpoints (Section 13):
 *   GET /api/users/profile  — view own profile
 *   PUT /api/users/profile  — update own allowed fields
 */

const express = require('express');

const userController = require('../controllers/userController');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { updateProfileRules } = require('../validations/userValidation');

const router = express.Router();

router.get('/profile', auth, userController.getProfile);

router.put(
  '/profile',
  auth,
  updateProfileRules,
  validate,
  userController.updateProfile
);

module.exports = router;