/**
 * userController.js — User Profile Controller
 *
 * Two handlers:
 *   - getProfile: returns the logged-in user plus a wallet summary
 *   - updateProfile: whitelist-filtered partial update of own profile
 *
 * Why a whitelist instead of just spreading req.body?
 *   If we wrote `User.findByIdAndUpdate(req.user._id, req.body)`, a malicious
 *   user could send { role: 'admin' } and promote themselves. The whitelist
 *   guarantees only specific fields can ever reach the database.
 *
 *   Defense in depth: the validation rules also reject forbidden fields with
 *   a 400 error, so an attacker gets an explicit "no" instead of a silent ignore.
 *
 * This satisfies Brief Section 8.2 Profile Module + Functional Req 14
 * (system shall prevent a normal user from changing their role).
 */

const User = require('../models/User');
const Wallet = require('../models/Wallet');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

// Fields a user is allowed to update on their own profile
const ALLOWED_PROFILE_UPDATE_FIELDS = [
  'name',
  'phone',
  'utilityProvider',
  'householdSize',
];

// ============================================================
// GET /api/users/profile  (protected)
// ============================================================
const getProfile = asyncHandler(async (req, res) => {
  // req.user is already populated by auth middleware

  // Fetch the wallet summary so the frontend can display it on the profile page
  const wallet = await Wallet.findOne({ userId: req.user._id });

  return new ApiResponse(
    200,
    {
      user: req.user.toSafeJSON(),
      wallet: wallet
        ? {
            balance: wallet.balance,
            currency: wallet.currency,
            status: wallet.status,
            totalDeposits: wallet.totalDeposits,
            totalWithdrawals: wallet.totalWithdrawals,
            totalTransfersIn: wallet.totalTransfersIn,
            totalTransfersOut: wallet.totalTransfersOut,
          }
        : null,
    },
    'Profile retrieved'
  ).send(res);
});

// ============================================================
// PUT /api/users/profile  (protected)
// ============================================================
const updateProfile = asyncHandler(async (req, res) => {
  // Whitelist: build update object with ONLY allowed fields
  const updates = {};
  for (const field of ALLOWED_PROFILE_UPDATE_FIELDS) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    throw new ApiError(
      400,
      `No valid fields to update. Allowed fields: ${ALLOWED_PROFILE_UPDATE_FIELDS.join(', ')}`
    );
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,           // return the updated document
    runValidators: true, // run schema validators on update
  });

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return new ApiResponse(
    200,
    { user: user.toSafeJSON() },
    'Profile updated successfully'
  ).send(res);
});

module.exports = {
  getProfile,
  updateProfile,
  ALLOWED_PROFILE_UPDATE_FIELDS,
};