const express = require('express');

const auth = require('../middlewares/auth');
const transactionController = require('../controllers/transactionController');

const router = express.Router();

router.use(auth);

router.get('/', transactionController.getTransactions);

router.get(
  '/recent',
  transactionController.getRecentTransactions
);

router.get(
  '/:transactionId',
  transactionController.getTransactionById
);

module.exports = router;