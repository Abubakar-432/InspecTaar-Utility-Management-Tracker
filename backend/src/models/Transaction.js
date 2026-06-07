const mongoose = require('mongoose');

const TRANSACTION_TYPES = [
  'deposit',
  'withdrawal',
  'transfer',
  'refund',
  'fee',
  'billPayment',
];

const TRANSACTION_STATUSES = [
  'pending',
  'successful',
  'failed',
  'flagged',
];

const transactionSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },

    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },

    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },

    amount: {
      type: Number,
      required: [true, 'Transaction amount is required'],
      min: [0.01, 'Transaction amount must be greater than 0'],
    },

    type: {
      type: String,
      required: true,
      enum: {
        values: TRANSACTION_TYPES,
        message: 'Invalid transaction type',
      },
      index: true,
    },

    status: {
      type: String,
      enum: {
        values: TRANSACTION_STATUSES,
        message: 'Invalid transaction status',
      },
      default: 'successful',
      index: true,
    },

    category: {
      type: String,
      trim: true,
      default: 'wallet',
    },

    description: {
      type: String,
      trim: true,
      maxlength: [300, 'Description cannot exceed 300 characters'],
      default: '',
    },

    suspiciousFlag: {
      type: Boolean,
      default: false,
      index: true,
    },

    suspiciousReasons: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

transactionSchema.index({ createdAt: -1 });
transactionSchema.index({ senderId: 1, createdAt: -1 });
transactionSchema.index({ receiverId: 1, createdAt: -1 });
transactionSchema.index({ type: 1, status: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);

module.exports.TRANSACTION_TYPES = TRANSACTION_TYPES;
module.exports.TRANSACTION_STATUSES = TRANSACTION_STATUSES;