const express = require('express');

const auth = require('../middlewares/auth');
const validateObjectId = require('../middlewares/validateObjectId');

const notificationController = require('../controllers/notificationController');

const router = express.Router();

router.use(auth);

router.get(
  '/',
  notificationController.getNotifications
);

router.get(
  '/unread',
  notificationController.getUnreadNotifications
);

router.put(
  '/:id/read',
  validateObjectId(),
  notificationController.markAsRead
);

module.exports = router;