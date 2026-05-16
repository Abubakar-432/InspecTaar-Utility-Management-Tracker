/**
 * Wallet.js — Wallet Model
 *
 * Each user has exactly one wallet (1:1 relationship). The wallet stores the
 * demo PKR balance and lifetime running totals for analytics.
 *
 * Critical rule: balance is updated ONLY by backend wallet controllers.
 * No route should ever accept "balance" from the frontend. The brief
 * repeats this in three places (Section 11 backend rules, Section 15
 * security, Section "Backend Must Control Financial Logic").
 *
 * userId is unique — enforced at the schema level so a user can never have
 * two wallets. The auto-creation logic in authController also checks for
 * this before creating.
 */

const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    balance: {
      type: Number,
      default: 0,
      min: [0, 'Balance cannot be negative'],
    },
    currency: {
      type: String,
      default: 'PKR',
      enum: ['PKR'], // demo app — only PKR supported
    },
    status: {
      type: String,
      enum: {
        values: ['active', 'frozen'],
        message: 'Wallet status must be active or frozen',
      },
      default: 'active',
    },

    // Lifetime running totals — updated by transaction controllers
    totalDeposits: { type: Number, default: 0, min: 0 },
    totalWithdrawals: { type: Number, default: 0, min: 0 },
    totalTransfersIn: { type: Number, default: 0, min: 0 },
    totalTransfersOut: { type: Number, default: 0, min: 0 },
  },
  {
    timestamps: true,
  }
);

// ---------- Virtual: net activity (handy for reports) ----------
walletSchema.virtual('netInflow').get(function () {
  return this.totalDeposits + this.totalTransfersIn;
});

walletSchema.virtual('netOutflow').get(function () {
  return this.totalWithdrawals + this.totalTransfersOut;
});

// Make virtuals show up in JSON responses
walletSchema.set('toJSON', { virtuals: true });
walletSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Wallet', walletSchema);