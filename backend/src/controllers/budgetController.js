const Budget = require('../models/Budget');
const Expense = require('../models/Expense');
const createBudgetNotification = require('../utils/createBudgetNotification');

const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const createBudget = asyncHandler(async (req, res) => {
  const budget = await Budget.create({
    userId: req.user._id,
    category: req.body.category,
    amount: req.body.amount,
    month: req.body.month,
    notes: req.body.notes || '',
  });

  return new ApiResponse(
    201,
    { budget },
    'Budget created successfully'
  ).send(res);
});

const getBudgets = asyncHandler(async (req, res) => {
  const budgets = await Budget.find({
    userId: req.user._id,
  }).sort({ createdAt: -1 });

  return new ApiResponse(
    200,
    { budgets },
    'Budgets retrieved successfully'
  ).send(res);
});

const getBudgetById = asyncHandler(async (req, res) => {
  const budget = await Budget.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!budget) {
    throw new ApiError(404, 'Budget not found');
  }

  return new ApiResponse(
    200,
    { budget },
    'Budget retrieved successfully'
  ).send(res);
});

const updateBudget = asyncHandler(async (req, res) => {
  const budget = await Budget.findOneAndUpdate(
    {
      _id: req.params.id,
      userId: req.user._id,
    },
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!budget) {
    throw new ApiError(404, 'Budget not found');
  }

  return new ApiResponse(
    200,
    { budget },
    'Budget updated successfully'
  ).send(res);
});

const deleteBudget = asyncHandler(async (req, res) => {
  const budget = await Budget.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!budget) {
    throw new ApiError(404, 'Budget not found');
  }

  return new ApiResponse(
    200,
    null,
    'Budget deleted successfully'
  ).send(res);
});

const getBudgetProgress = asyncHandler(async (req, res) => {
  const budget = await Budget.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!budget) {
    throw new ApiError(404, 'Budget not found');
  }

  const expenses = await Expense.find({
    userId: req.user._id,
    category: budget.category,
    billMonth: budget.month,
  });

  const spentAmount = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const remainingAmount = budget.amount - spentAmount;

  const percentageUsed =
    budget.amount > 0
      ? Number(
          ((spentAmount / budget.amount) * 100).toFixed(2)
        )
      : 0;

  let status = 'safe';

  if (percentageUsed >= 100) {
    status = 'exceeded';
  } else if (percentageUsed >= 90) {
    status = 'warning';
  } else if (percentageUsed >= 75) {
    status = 'watch';
  }

  await createBudgetNotification({
  userId: req.user._id,
  category: budget.category,
  percentageUsed,
});

  return new ApiResponse(
    200,
    {
      budget,
      progress: {
        budgetAmount: budget.amount,
        spentAmount,
        remainingAmount,
        percentageUsed,
        status,
      },
    },
    'Budget progress retrieved successfully'
  ).send(res);
});

module.exports = {
  createBudget,
  getBudgets,
  getBudgetById,
  updateBudget,
  deleteBudget,
  getBudgetProgress,
};