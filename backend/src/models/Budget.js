const mongoose = require('mongoose');

const BUDGET_CATEGORIES = [
  'Electricity',
  'Gas',
  'Water',
  'Internet',
  'Other',
];

const budgetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    category: {
      type: String,
      required: [true, 'Budget category is required'],
      enum: {
        values: BUDGET_CATEGORIES,
        message: 'Invalid budget category',
      },
    },

    amount: {
      type: Number,
      required: [true, 'Budget amount is required'],
      min: [1, 'Budget amount must be greater than 0'],
    },

    month: {
      type: String,
      required: [true, 'Budget month is required'],
      match: [
        /^\d{4}-\d{2}$/,
        'Month must be in YYYY-MM format',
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

/*
One budget per category per month per user
Example:
Electricity + 2026-06 can only exist once
for the same user
*/
budgetSchema.index(
  {
    userId: 1,
    category: 1,
    month: 1,
  },
  {
    unique: true,
  }
);

budgetSchema.index({ userId: 1 });
budgetSchema.index({ category: 1 });
budgetSchema.index({ month: 1 });

module.exports = mongoose.model(
  'Budget',
  budgetSchema
);

module.exports.BUDGET_CATEGORIES =
  BUDGET_CATEGORIES;