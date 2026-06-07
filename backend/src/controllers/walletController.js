const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');

const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const generateTransactionId = require('../utils/generateTransactionId');

const getWallet = asyncHandler(async (req, res) => {
  const wallet = await Wallet.findOne({ userId: req.user._id });

  if (!wallet) {
    throw new ApiError(404, 'Wallet not found');
  }

  return new ApiResponse(
    200,
    { wallet },
    'Wallet retrieved successfully'
  ).send(res);
});

const getSummary = asyncHandler(async (req, res) => {
  const wallet = await Wallet.findOne({ userId: req.user._id });

  if (!wallet) {
    throw new ApiError(404, 'Wallet not found');
  }

  return new ApiResponse(
    200,
    {
      wallet: {
        balance: wallet.balance,
        currency: wallet.currency,
        status: wallet.status,
        totalDeposits: wallet.totalDeposits,
        totalWithdrawals: wallet.totalWithdrawals,
        totalTransfersIn: wallet.totalTransfersIn,
        totalTransfersOut: wallet.totalTransfersOut,
        netInflow: wallet.netInflow,
        netOutflow: wallet.netOutflow,
      },
    },
    'Wallet summary retrieved successfully'
  ).send(res);
});

const deposit = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  const wallet = await Wallet.findOne({ userId: req.user._id });

  if (!wallet) {
    throw new ApiError(404, 'Wallet not found');
  }

  if (wallet.status !== 'active') {
    throw new ApiError(
      403,
      'Wallet is not active and cannot receive deposits'
    );
  }

  wallet.balance += amount;
  wallet.totalDeposits += amount;

  await wallet.save();

  const transaction = await Transaction.create({
    transactionId: generateTransactionId(),
    receiverId: req.user._id,
    amount,
    type: 'deposit',
    status: 'successful',
    category: 'wallet',
    description: 'Demo wallet deposit',
  });

  return new ApiResponse(
    200,
    {
      wallet,
      transaction,
    },
    'Deposit successful'
  ).send(res);
});

module.exports = {
  getWallet,
  getSummary,
  deposit,
};