const { body } = require('express-validator');
const { EXPENSE_CATEGORIES } = require('../models/Expense');

const createExpenseRules = [
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Expense category is required')
    .isIn(EXPENSE_CATEGORIES)
    .withMessage('Invalid expense category'),

  body('amount')
    .notEmpty()
    .withMessage('Expense amount is required')
    .isFloat({ gt: 0 })
    .withMessage('Expense amount must be greater than 0')
    .toFloat(),

  body('billMonth')
    .trim()
    .notEmpty()
    .withMessage('Bill month is required')
    .matches(/^\d{4}-\d{2}$/)
    .withMessage('Bill month must be in YYYY-MM format'),

  body('notes')
    .optional()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Notes cannot exceed 300 characters'),
];

const updateExpenseRules = [
  body('category')
    .optional()
    .trim()
    .isIn(EXPENSE_CATEGORIES)
    .withMessage('Invalid expense category'),

  body('amount')
    .optional()
    .isFloat({ gt: 0 })
    .withMessage('Expense amount must be greater than 0')
    .toFloat(),

  body('billMonth')
    .optional()
    .trim()
    .matches(/^\d{4}-\d{2}$/)
    .withMessage('Bill month must be in YYYY-MM format'),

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
  createExpenseRules,
  updateExpenseRules,
};