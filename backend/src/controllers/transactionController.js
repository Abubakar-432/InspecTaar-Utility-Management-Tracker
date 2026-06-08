const Transaction = require('../models/Transaction');

const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getTransactions = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({
    $or: [
      { senderId: req.user._id },
      { receiverId: req.user._id },
    ],
  })
    .sort({ createdAt: -1 });

  return new ApiResponse(
    200,
    { transactions },
    'Transactions retrieved successfully'
  ).send(res);
});

const getRecentTransactions = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({
    $or: [
      { senderId: req.user._id },
      { receiverId: req.user._id },
    ],
  })
    .sort({ createdAt: -1 })
    .limit(5);

  return new ApiResponse(
    200,
    { transactions },
    'Recent transactions retrieved successfully'
  ).send(res);
});

const getTransactionById = asyncHandler(async (req, res) => {
  const transaction = await Transaction.findOne({
    transactionId: req.params.transactionId,
    $or: [
      { senderId: req.user._id },
      { receiverId: req.user._id },
    ],
  });

  if (!transaction) {
    throw new ApiError(
      404,
      'Transaction not found'
    );
  }

  return new ApiResponse(
    200,
    { transaction },
    'Transaction retrieved successfully'
  ).send(res);
});

module.exports = {
  getTransactions,
  getRecentTransactions,
  getTransactionById,
};