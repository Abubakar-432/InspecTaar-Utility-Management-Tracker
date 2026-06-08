const Transaction = require('../models/Transaction');
const { SUSPICIOUS } = require('../config/env');

const checkSuspiciousActivity = async ({
  user,
  amount,
  receiverId = null,
  type,
}) => {
  const reasons = [];

  // 1. HIGH_VALUE

  if (amount > SUSPICIOUS.HIGH_VALUE_PKR) {
    reasons.push('HIGH_VALUE');
  }

  // 2. NEWBIE_LARGE

  const accountAgeHours =
    (Date.now() - new Date(user.createdAt).getTime()) /
    (1000 * 60 * 60);

  if (
    accountAgeHours < SUSPICIOUS.NEWBIE_HOURS &&
    amount > SUSPICIOUS.NEWBIE_AMOUNT_PKR
  ) {
    reasons.push('NEWBIE_LARGE');
  }

  // 3. BURST

  if (type === 'transfer') {
    const burstWindow = new Date(
      Date.now() -
        SUSPICIOUS.BURST_WINDOW_MIN * 60 * 1000
    );

    const recentTransfers = await Transaction.countDocuments({
      senderId: user._id,
      type: 'transfer',
      createdAt: { $gte: burstWindow },
    });

    if (recentTransfers >= SUSPICIOUS.BURST_COUNT) {
      reasons.push('BURST');
    }
  }

  // 4. REPETITION

  if (type === 'transfer' && receiverId) {
    const repetitionWindow = new Date(
      Date.now() -
        SUSPICIOUS.REPETITION_WINDOW_MIN * 60 * 1000
    );

    const repeatedTransfers = await Transaction.countDocuments({
      senderId: user._id,
      receiverId,
      amount,
      type: 'transfer',
      createdAt: { $gte: repetitionWindow },
    });

    if (
      repeatedTransfers >=
      SUSPICIOUS.REPETITION_COUNT
    ) {
      reasons.push('REPETITION');
    }
  }

  return {
    suspiciousFlag: reasons.length > 0,
    suspiciousReasons: reasons,
  };
};

module.exports = {
  checkSuspiciousActivity,
};