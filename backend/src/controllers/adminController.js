const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Expense = require('../models/Expense');
const Budget = require('../models/Budget');

const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find()
    .select('-passwordHash')
    .sort({ createdAt: -1 });

  return new ApiResponse(
    200,
    { users },
    'Users retrieved successfully'
  ).send(res);
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)
    .select('-passwordHash');

  if (!user) {
    throw new ApiError(
      404,
      'User not found'
    );
  }

  return new ApiResponse(
    200,
    { user },
    'User retrieved successfully'
  ).send(res);
});

const blockUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw new ApiError(
      404,
      'User not found'
    );
  }

  if (user.role === 'admin') {
    throw new ApiError(
      400,
      'Admin accounts cannot be blocked'
    );
  }

  user.status = 'blocked';

  await user.save();

  return new ApiResponse(
    200,
    { user: user.toSafeJSON() },
    'User blocked successfully'
  ).send(res);
});

const unblockUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw new ApiError(
      404,
      'User not found'
    );
  }

  user.status = 'active';

  await user.save();

  return new ApiResponse(
    200,
    { user: user.toSafeJSON() },
    'User unblocked successfully'
  ).send(res);
});

const getSuspiciousTransactions = asyncHandler(
  async (req, res) => {
    const transactions =
      await Transaction.find({
        suspiciousFlag: true,
      })
        .sort({ createdAt: -1 })
        .populate(
          'senderId',
          'name email'
        )
        .populate(
          'receiverId',
          'name email'
        );

    return new ApiResponse(
      200,
      { transactions },
      'Suspicious transactions retrieved successfully'
    ).send(res);
  }
);

const getAdminStatistics = asyncHandler(
  async (req, res) => {
    const [
      totalUsers,
      activeUsers,
      blockedUsers,
      totalTransactions,
      totalExpenses,
      totalBudgets,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({
        status: 'active',
      }),
      User.countDocuments({
        status: 'blocked',
      }),
      Transaction.countDocuments(),
      Expense.countDocuments(),
      Budget.countDocuments(),
    ]);

    return new ApiResponse(
      200,
      {
        totalUsers,
        activeUsers,
        blockedUsers,
        totalTransactions,
        totalExpenses,
        totalBudgets,
      },
      'Admin statistics retrieved successfully'
    ).send(res);
  }
);

module.exports = {
  getAllUsers,
  getUserById,
  blockUser,
  unblockUser,
  getSuspiciousTransactions,
  getAdminStatistics,
};