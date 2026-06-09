const Wallet = require('../models/Wallet');
const Expense = require('../models/Expense');
const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getDashboardReport = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const wallet = await Wallet.findOne({ userId });

  const expenses = await Expense.find({ userId });

  const budgets = await Budget.find({ userId });

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const totalBudgetAmount = budgets.reduce(
    (sum, budget) => sum + budget.amount,
    0
  );

  const budgetUsagePercentage =
    totalBudgetAmount > 0
      ? Number(
          (
            (totalExpenses / totalBudgetAmount) *
            100
          ).toFixed(2)
        )
      : 0;

  return new ApiResponse(
  200,
  {
    walletBalance: wallet?.balance || 0,
    totalExpenses,
    totalBudgetAmount,
    budgetUsagePercentage,
    totalBudgets: budgets.length,
    totalExpenseRecords: expenses.length,

    expenses,
    budgets,
  },
  'Dashboard report retrieved successfully'
).send(res);
});

const getExpenseSummary = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const expenses = await Expense.find({ userId });

  const categoryTotals = {};

  expenses.forEach((expense) => {
    if (!categoryTotals[expense.category]) {
      categoryTotals[expense.category] = 0;
    }

    categoryTotals[expense.category] += expense.amount;
  });

  return new ApiResponse(
    200,
    {
      totalExpenses: expenses.length,
      categoryTotals,
    },
    'Expense summary retrieved successfully'
  ).send(res);
});

const getBudgetSummary = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const budgets = await Budget.find({ userId });

  return new ApiResponse(
    200,
    {
      totalBudgets: budgets.length,
      budgets,
    },
    'Budget summary retrieved successfully'
  ).send(res);
});

const getWalletSummary = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const wallet = await Wallet.findOne({ userId });

  const transactions = await Transaction.find({
    $or: [
      { senderId: userId },
      { receiverId: userId },
    ],
  });

  return new ApiResponse(
    200,
    {
      wallet,
      totalTransactions: transactions.length,
    },
    'Wallet summary retrieved successfully'
  ).send(res);
});

module.exports = {
  getDashboardReport,
  getExpenseSummary,
  getBudgetSummary,
  getWalletSummary,
};