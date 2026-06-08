const express = require('express');

const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const validateObjectId = require('../middlewares/validateObjectId');

const expenseController = require('../controllers/expenseController');

const {
  createExpenseRules,
  updateExpenseRules,
} = require('../validations/expenseValidation');

const router = express.Router();

router.use(auth);

router.post(
  '/',
  createExpenseRules,
  validate,
  expenseController.createExpense
);

router.get(
  '/',
  expenseController.getExpenses
);

router.get(
  '/:id',
  validateObjectId(),
  expenseController.getExpenseById
);

router.put(
  '/:id',
  validateObjectId(),
  updateExpenseRules,
  validate,
  expenseController.updateExpense
);

router.delete(
  '/:id',
  validateObjectId(),
  expenseController.deleteExpense
);

module.exports = router;