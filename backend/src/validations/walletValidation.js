const { body } = require('express-validator');

const depositRules = [
  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isFloat({ gt: 0 })
    .withMessage('Amount must be greater than 0'),

  body('amount')
    .toFloat(),
];

module.exports = {
  depositRules,
};