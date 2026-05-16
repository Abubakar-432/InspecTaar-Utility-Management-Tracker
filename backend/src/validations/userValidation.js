/**
 * userValidation.js — Validation Rules for User Profile Endpoints
 *
 * Updates are PARTIAL — all fields are optional (use `.optional()`). The user
 * can send any subset of editable fields.
 *
 * The .not().exists() rules at the bottom are DEFENSIVE — they reject attempts
 * to update protected fields with a clear error message. Without them, the
 * controller's whitelist would silently ignore those fields, which works but
 * doesn't tell the attacker that what they tried is forbidden. Explicit
 * rejection is clearer and easier to debug.
 */

const { body } = require('express-validator');
const { PAKISTANI_UTILITY_PROVIDERS } = require('../models/User');

const updateProfileRules = [
  // ----- Allowed (editable) fields -----
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage('Name must be between 2 and 80 characters'),

  body('phone')
    .optional({ checkFalsy: true })
    .trim()
    .matches(/^(\+92|0)?[0-9]{10}$/)
    .withMessage('Please provide a valid Pakistani phone number'),

  body('utilityProvider')
    .optional()
    .isIn(PAKISTANI_UTILITY_PROVIDERS)
    .withMessage('Invalid utility provider'),

  body('householdSize')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Household size must be between 1 and 50'),

  // ----- Forbidden fields — explicit rejection -----
  body('role')
    .not().exists()
    .withMessage('Role cannot be changed from this endpoint'),

  body('status')
    .not().exists()
    .withMessage('Status cannot be changed from this endpoint'),

  body('email')
    .not().exists()
    .withMessage('Email change requires a separate verification workflow'),

  body('passwordHash')
    .not().exists()
    .withMessage('Use /api/auth/change-password to change your password'),

  body('password')
    .not().exists()
    .withMessage('Use /api/auth/change-password to change your password'),

  body('balance')
    .not().exists()
    .withMessage('Wallet balance is managed by the backend and cannot be set directly'),
];

module.exports = { updateProfileRules };