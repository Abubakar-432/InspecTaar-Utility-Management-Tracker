const express = require('express');

const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const validateObjectId = require('../middlewares/validateObjectId');

const adminController = require('../controllers/adminController');

const router = express.Router();

router.use(auth);
router.use(role('admin'));

router.get(
  '/users',
  adminController.getAllUsers
);

router.get(
  '/users/:id',
  validateObjectId(),
  adminController.getUserById
);

router.put(
  '/users/:id/block',
  validateObjectId(),
  adminController.blockUser
);

router.put(
  '/users/:id/unblock',
  validateObjectId(),
  adminController.unblockUser
);

router.get(
  '/suspicious-transactions',
  adminController.getSuspiciousTransactions
);

router.get(
  '/statistics',
  adminController.getAdminStatistics
);

module.exports = router;