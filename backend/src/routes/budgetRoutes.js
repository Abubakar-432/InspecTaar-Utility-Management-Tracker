const express = require('express');

const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const validateObjectId = require('../middlewares/validateObjectId');

const budgetController = require('../controllers/budgetController');

const {
  createBudgetRules,
  updateBudgetRules,
} = require('../validations/budgetValidation');

const router = express.Router();

router.use(auth);

router.post(
  '/',
  createBudgetRules,
  validate,
  budgetController.createBudget
);

router.get(
  '/',
  budgetController.getBudgets
);

router.get(
  '/:id',
  validateObjectId(),
  budgetController.getBudgetById
);

router.get(
  '/:id/progress',
  validateObjectId(),
  budgetController.getBudgetProgress
);

router.put(
  '/:id',
  validateObjectId(),
  updateBudgetRules,
  validate,
  budgetController.updateBudget
);

router.delete(
  '/:id',
  validateObjectId(),
  budgetController.deleteBudget
);

module.exports = router;