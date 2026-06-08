const Notification = require('../models/Notification');

const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({
    userId: req.user._id,
  }).sort({ createdAt: -1 });

  return new ApiResponse(
    200,
    { notifications },
    'Notifications retrieved successfully'
  ).send(res);
});

const getUnreadNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({
    userId: req.user._id,
    isRead: false,
  }).sort({ createdAt: -1 });

  return new ApiResponse(
    200,
    { notifications },
    'Unread notifications retrieved successfully'
  ).send(res);
});

const markAsRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    {
      _id: req.params.id,
      userId: req.user._id,
    },
    {
      isRead: true,
    },
    {
      new: true,
    }
  );

  if (!notification) {
    throw new ApiError(
      404,
      'Notification not found'
    );
  }

  return new ApiResponse(
    200,
    { notification },
    'Notification marked as read'
  ).send(res);
});

module.exports = {
  getNotifications,
  getUnreadNotifications,
  markAsRead,
};