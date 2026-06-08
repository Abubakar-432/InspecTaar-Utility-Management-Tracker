const Expense = require('../models/Expense');

const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const createExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.create({
    userId: req.user._id,
    category: req.body.category,
    amount: req.body.amount,
    billMonth: req.body.billMonth,
    notes: req.body.notes || '',
  });

  return new ApiResponse(
    201,
    { expense },
    'Expense created successfully'
  ).send(res);
});

const getExpenses = asyncHandler(async (req, res) => {
  const expenses = await Expense.find({
    userId: req.user._id,
  }).sort({ createdAt: -1 });

  return new ApiResponse(
    200,
    { expenses },
    'Expenses retrieved successfully'
  ).send(res);
});

const getExpenseById = asyncHandler(async (req, res) => {
  const expense = await Expense.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!expense) {
    throw new ApiError(404, 'Expense not found');
  }

  return new ApiResponse(
    200,
    { expense },
    'Expense retrieved successfully'
  ).send(res);
});

const updateExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.findOneAndUpdate(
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

  if (!expense) {
    throw new ApiError(404, 'Expense not found');
  }

  return new ApiResponse(
    200,
    { expense },
    'Expense updated successfully'
  ).send(res);
});

const deleteExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!expense) {
    throw new ApiError(404, 'Expense not found');
  }

  return new ApiResponse(
    200,
    null,
    'Expense deleted successfully'
  ).send(res);
});

module.exports = {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
};