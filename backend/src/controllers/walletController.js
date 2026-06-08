const User = require('../models/User');
const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');

const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const generateTransactionId = require('../utils/generateTransactionId');
const { checkSuspiciousActivity } = require('../utils/suspiciousRules');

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

  const wallet = await Wallet.findOne({
    userId: req.user._id,
  });

  if (!wallet) {
    throw new ApiError(404, 'Wallet not found');
  }

  if (wallet.status !== 'active') {
    throw new ApiError(
      403,
      'Wallet is not active and cannot receive deposits'
    );
  }

  const suspiciousData =
    await checkSuspiciousActivity({
      user: req.user,
      amount,
      type: 'deposit',
    });

  wallet.balance += amount;
  wallet.totalDeposits += amount;

  await wallet.save();

  const transaction = await Transaction.create({
    transactionId: generateTransactionId(),
    receiverId: req.user._id,
    amount,
    type: 'deposit',
    status: suspiciousData.suspiciousFlag
      ? 'flagged'
      : 'successful',
    category: 'wallet',
    description: 'Demo wallet deposit',
    suspiciousFlag:
      suspiciousData.suspiciousFlag,
    suspiciousReasons:
      suspiciousData.suspiciousReasons,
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

const withdraw = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  const wallet = await Wallet.findOne({
    userId: req.user._id,
  });

  if (!wallet) {
    throw new ApiError(404, 'Wallet not found');
  }

  if (wallet.status !== 'active') {
    throw new ApiError(
      403,
      'Wallet is not active'
    );
  }

  if (wallet.balance < amount) {
    await Transaction.create({
      transactionId: generateTransactionId(),
      senderId: req.user._id,
      amount,
      type: 'withdrawal',
      status: 'failed',
      category: 'wallet',
      description: 'Insufficient balance',
    });

    throw new ApiError(
      400,
      'Insufficient wallet balance'
    );
  }

  const suspiciousData =
    await checkSuspiciousActivity({
      user: req.user,
      amount,
      type: 'withdrawal',
    });

  wallet.balance -= amount;
  wallet.totalWithdrawals += amount;

  await wallet.save();

  const transaction = await Transaction.create({
    transactionId: generateTransactionId(),
    senderId: req.user._id,
    amount,
    type: 'withdrawal',
    status: suspiciousData.suspiciousFlag
      ? 'flagged'
      : 'successful',
    category: 'wallet',
    description: 'Wallet withdrawal',
    suspiciousFlag:
      suspiciousData.suspiciousFlag,
    suspiciousReasons:
      suspiciousData.suspiciousReasons,
  });

  return new ApiResponse(
    200,
    {
      wallet,
      transaction,
    },
    'Withdrawal successful'
  ).send(res);
});

const transfer = asyncHandler(async (req, res) => {
  const { receiverEmail, amount } = req.body;

  const sender = req.user;

  const receiver = await User.findOne({
    email: receiverEmail.toLowerCase(),
  });

  if (!receiver) {
    throw new ApiError(
      404,
      'Receiver account not found'
    );
  }

  if (
    receiver._id.toString() ===
    sender._id.toString()
  ) {
    throw new ApiError(
      400,
      'You cannot transfer funds to yourself'
    );
  }

  if (receiver.status !== 'active') {
    throw new ApiError(
      403,
      'Receiver account is not active'
    );
  }

  const senderWallet = await Wallet.findOne({
    userId: sender._id,
  });

  const receiverWallet = await Wallet.findOne({
    userId: receiver._id,
  });

  if (!senderWallet || !receiverWallet) {
    throw new ApiError(
      404,
      'Wallet not found'
    );
  }

  if (senderWallet.balance < amount) {
    await Transaction.create({
      transactionId: generateTransactionId(),
      senderId: sender._id,
      receiverId: receiver._id,
      amount,
      type: 'transfer',
      status: 'failed',
      category: 'wallet',
      description: 'Insufficient balance',
    });

    throw new ApiError(
      400,
      'Insufficient wallet balance'
    );
  }

  const suspiciousData =
    await checkSuspiciousActivity({
      user: sender,
      amount,
      receiverId: receiver._id,
      type: 'transfer',
    });

  senderWallet.balance -= amount;
  senderWallet.totalTransfersOut += amount;

  receiverWallet.balance += amount;
  receiverWallet.totalTransfersIn += amount;

  await senderWallet.save();
  await receiverWallet.save();

  const transaction = await Transaction.create({
    transactionId: generateTransactionId(),
    senderId: sender._id,
    receiverId: receiver._id,
    amount,
    type: 'transfer',
    status: suspiciousData.suspiciousFlag
      ? 'flagged'
      : 'successful',
    category: 'wallet',
    description: `Transfer to ${receiver.email}`,
    suspiciousFlag:
      suspiciousData.suspiciousFlag,
    suspiciousReasons:
      suspiciousData.suspiciousReasons,
  });

  return new ApiResponse(
    200,
    {
      transaction,
      senderBalance:
        senderWallet.balance,
    },
    'Transfer successful'
  ).send(res);
});

module.exports = {
  getWallet,
  getSummary,
  deposit,
  withdraw,
  transfer,
};