const express = require('express');

const auth = require('../middlewares/auth');

const reportController = require('../controllers/reportController');

const router = express.Router();

router.use(auth);

router.get(
  '/dashboard',
  reportController.getDashboardReport
);

router.get(
  '/expenses-summary',
  reportController.getExpenseSummary
);

router.get(
  '/budget-summary',
  reportController.getBudgetSummary
);

router.get(
  '/wallet-summary',
  reportController.getWalletSummary
);

module.exports = router;