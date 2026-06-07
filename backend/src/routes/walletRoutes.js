const express = require('express');

const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { walletLimiter } = require('../middlewares/rateLimiter');

const walletController = require('../controllers/walletController');
const { depositRules } = require('../validations/walletValidation');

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

module.exports = router;