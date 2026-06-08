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

const withdrawRules = [
  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isFloat({ gt: 0 })
    .withMessage('Amount must be greater than 0'),

  body('amount').toFloat(),
];

const transferRules = [
  body('receiverEmail')
    .trim()
    .notEmpty()
    .withMessage('Receiver email is required')
    .isEmail()
    .withMessage('Please provide a valid receiver email')
    .normalizeEmail(),

  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isFloat({ gt: 0 })
    .withMessage('Amount must be greater than 0'),

  body('amount').toFloat(),
];

module.exports = {
  depositRules,
  withdrawRules,
  transferRules,
};
