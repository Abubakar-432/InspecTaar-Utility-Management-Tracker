const mongoose = require('mongoose');

const EXPENSE_CATEGORIES = [
  'Electricity',
  'Gas',
  'Water',
  'Internet',
  'Other',
];

const expenseSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    category: {
      type: String,
      required: [true, 'Expense category is required'],
      enum: {
        values: EXPENSE_CATEGORIES,
        message: 'Invalid expense category',
      },
    },

    amount: {
      type: Number,
      required: [true, 'Expense amount is required'],
      min: [0.01, 'Expense amount must be greater than 0'],
    },

    billMonth: {
      type: String,
      required: [true, 'Bill month is required'],
      match: [
        /^\d{4}-\d{2}$/,
        'Bill month must be in YYYY-MM format',
      ],
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [300, 'Notes cannot exceed 300 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

expenseSchema.index({ userId: 1, createdAt: -1 });
expenseSchema.index({ category: 1 });
expenseSchema.index({ billMonth: 1 });

module.exports = mongoose.model(
  'Expense',
  expenseSchema
);

module.exports.EXPENSE_CATEGORIES =
  EXPENSE_CATEGORIES;