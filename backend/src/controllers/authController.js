/**
 * authController.js — Authentication Controller
 *
 * Handlers for register, login, getMe, logout, and changePassword.
 * Uses asyncHandler so any thrown error auto-forwards to errorHandler.
 *
 * Key design decisions:
 *   - register() auto-creates a wallet for the new user (Brief Section 6 obj 2)
 *   - login() updates lastLogin for activity tracking
 *   - getMe() reads from req.user populated by auth middleware
 *   - logout() is stateless (frontend just discards token)
 *   - changePassword requires current password (defense against session hijack)
 */

const User = require('../models/User');
const Wallet = require('../models/Wallet');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');

// ============================================================
// POST /api/auth/register
// ============================================================
const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, utilityProvider, householdSize } =
    req.body;

  // Check if email already exists (case-insensitive — schema lowercases on save)
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  // Create user — pre-save hook hashes the password automatically
  const user = await User.create({
    name,
    email,
    passwordHash: password, // hook will hash before saving
    phone,
    utilityProvider: utilityProvider || 'Other',
    householdSize: householdSize || 1,
  });

  // Auto-create wallet for the new user
  // (If wallet creation fails, we should ideally roll back the user — but for
  //  educational simplicity we let the catch in errorHandler surface the error)
  await Wallet.create({
    userId: user._id,
    balance: 0,
    currency: 'PKR',
    status: 'active',
  });

  // Generate token so user is logged in immediately after registering
  const token = generateToken(user);

  return new ApiResponse(
    201,
    {
      user: user.toSafeJSON(),
      token,
    },
    'Account created successfully. Welcome to Inspec-Taar!'
  ).send(res);
});

// ============================================================
// POST /api/auth/login
// ============================================================
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Explicitly select passwordHash since it has select:false in the schema
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    '+passwordHash'
  );

  // Use a generic error message for both cases to avoid leaking which emails exist
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (user.status === 'blocked') {
    throw new ApiError(
      403,
      'Your account has been blocked. Please contact support.'
    );
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password');
  }

  // Update lastLogin
  user.lastLogin = new Date();
  await user.save();

  const token = generateToken(user);

  return new ApiResponse(
    200,
    {
      user: user.toSafeJSON(),
      token,
    },
    'Logged in successfully'
  ).send(res);
});

// ============================================================
// GET /api/auth/me  (protected)
// ============================================================
const getMe = asyncHandler(async (req, res) => {
  // req.user is populated by auth middleware
  return new ApiResponse(
    200,
    { user: req.user.toSafeJSON() },
    'User profile retrieved'
  ).send(res);
});

// ============================================================
// POST /api/auth/logout  (protected)
// ============================================================
// JWT is stateless — the actual logout happens client-side by discarding
// the token. This endpoint exists for symmetry and future extensions
// (e.g., adding the token to a server-side blacklist).
const logout = asyncHandler(async (req, res) => {
  return new ApiResponse(
    200,
    null,
    'Logged out successfully. Please discard your token on the client.'
  ).send(res);
});

// ============================================================
// PUT /api/auth/change-password  (protected)
// ============================================================
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  // Re-fetch with passwordHash so we can compare current password
  const user = await User.findById(req.user._id).select('+passwordHash');
  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  const isValid = await user.comparePassword(currentPassword);
  if (!isValid) {
    throw new ApiError(401, 'Current password is incorrect');
  }

  if (currentPassword === newPassword) {
    throw new ApiError(400, 'New password must be different from current password');
  }

  user.passwordHash = newPassword; // pre-save hook will hash it
  await user.save();

  return new ApiResponse(200, null, 'Password changed successfully').send(res);
});

module.exports = {
  register,
  login,
  getMe,
  logout,
  changePassword,
};