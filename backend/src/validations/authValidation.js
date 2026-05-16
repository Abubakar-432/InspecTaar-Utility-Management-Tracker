/**
 * authValidation.js — Request Validation Rules for Auth Endpoints
 *
 * Each export is an array of express-validator chains. The arrays are
 * spread into route definitions before the `validate` middleware which
 * collects any errors and produces a 400 response.
 *
 * Frontend should also validate, but backend validation is FINAL
 * (NFR 9 + Security Req 9-10 in the brief).
 */

const { body } = require('express-validator');
const { PAKISTANI_UTILITY_PROVIDERS } = require('../models/User');

const registerRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 80 })
    .withMessage('Name must be between 2 and 80 characters'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/[A-Z]/)
    .withMessage('Password must contain at least one uppercase letter')
    .matches(/[0-9]/)
    .withMessage('Password must contain at least one number'),

  body('phone')
    .optional({ checkFalsy: true })
    .trim()
    .matches(/^\+?\d{10,13}$/)
    .withMessage('Please provide a valid phone number (10–13 digits, optional + prefix)'),

  body('utilityProvider')
    .optional()
    .isIn(PAKISTANI_UTILITY_PROVIDERS)
    .withMessage('Invalid utility provider'),

  body('householdSize')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Household size must be between 1 and 50'),
];

const loginRules = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),

  body('password').notEmpty().withMessage('Password is required'),
];

const changePasswordRules = [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),

  body('newPassword')
    .notEmpty()
    .withMessage('New password is required')
    .isLength({ min: 8 })
    .withMessage('New password must be at least 8 characters')
    .matches(/[A-Z]/)
    .withMessage('New password must contain at least one uppercase letter')
    .matches(/[0-9]/)
    .withMessage('New password must contain at least one number'),
];

module.exports = {
  registerRules,
  loginRules,
  changePasswordRules,
};