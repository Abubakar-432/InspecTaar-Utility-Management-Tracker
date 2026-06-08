const express = require('express');

const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { walletLimiter } = require('../middlewares/rateLimiter');

const walletController = require('../controllers/walletController');

const {
  depositRules,
  withdrawRules,
  transferRules,
} = require('../validations/walletValidation');

const router = express.Router();

router.use(auth);
router.use(walletLimiter);

router.get('/', walletController.getWallet);

router.get('/summary', walletController.getSummary);

router.post(
  '/deposit',
  depositRules,
  validate,
  walletController.deposit
);

router.post(
  '/withdraw',
  withdrawRules,
  validate,
  walletController.withdraw
);

router.post(
  '/transfer',
  transferRules,
  validate,
  walletController.transfer
);

module.exports = router;