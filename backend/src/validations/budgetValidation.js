const { body } = require('express-validator');
const { BUDGET_CATEGORIES } = require('../models/Budget');

const createBudgetRules = [
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Budget category is required')
    .isIn(BUDGET_CATEGORIES)
    .withMessage('Invalid budget category'),

  body('amount')
    .notEmpty()
    .withMessage('Budget amount is required')
    .isFloat({ gt: 0 })
    .withMessage('Budget amount must be greater than 0')
    .toFloat(),

  body('month')
    .trim()
    .notEmpty()
    .withMessage('Budget month is required')
    .matches(/^\d{4}-\d{2}$/)
    .withMessage('Month must be in YYYY-MM format'),

  body('notes')
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Notes cannot exceed 300 characters'),
];

const updateBudgetRules = [
  body('category')
    .optional()
    .trim()
    .isIn(BUDGET_CATEGORIES)
    .withMessage('Invalid budget category'),

  body('amount')
    .optional()
    .isFloat({ gt: 0 })
    .withMessage('Budget amount must be greater than 0')
    .toFloat(),

  body('month')
    .optional()
    .trim()
    .matches(/^\d{4}-\d{2}$/)
    .withMessage('Month must be in YYYY-MM format'),

  body('notes')
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Notes cannot exceed 300 characters'),

  body('userId')
    .not()
    .exists()
    .withMessage('userId cannot be modified'),
];

module.exports = {
  createBudgetRules,
  updateBudgetRules,
};