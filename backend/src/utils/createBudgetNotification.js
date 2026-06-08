const Notification = require('../models/Notification');

const createBudgetNotification = async ({
  userId,
  category,
  percentageUsed,
}) => {
  let type = null;
  let title = '';
  let message = '';

  if (percentageUsed >= 100) {
    type = 'budget_exceeded';

    title = `${category} Budget Exceeded`;

    message =
      `You have exceeded your ${category} budget. ` +
      `Current usage: ${percentageUsed}%`;
  } else if (percentageUsed >= 90) {
    type = 'budget_warning';

    title = `${category} Budget Warning`;

    message =
      `You have used ${percentageUsed}% ` +
      `of your ${category} budget.`;
  } else if (percentageUsed >= 75) {
    type = 'budget_watch';

    title = `${category} Budget Watch`;

    message =
      `You have used ${percentageUsed}% ` +
      `of your ${category} budget.`;
  } else {
    return null;
  }

  const existing = await Notification.findOne({
    userId,
    type,
    title,
    isRead: false,
  });

  if (existing) {
    return existing;
  }

  return Notification.create({
    userId,
    title,
    message,
    type,
  });
};

module.exports = createBudgetNotification;