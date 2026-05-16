/**
 * User.js — User Model
 *
 * Stores account identity, login credentials, role, and account status.
 * Field names follow the brief's database design (Section 12).
 *
 * Security notes:
 *   - passwordHash has `select: false` so it's never returned in queries by
 *     default. To get it (e.g., for login comparison), explicitly add
 *     `.select('+passwordHash')` to the query.
 *   - The pre-save hook hashes passwordHash with bcrypt automatically before
 *     saving. The controller can pass the plain password as `passwordHash`
 *     and the hook converts it.
 *   - comparePassword() is the only correct way to verify a password.
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { BCRYPT_SALT_ROUNDS } = require('../config/env');

const PAKISTANI_UTILITY_PROVIDERS = [
  'IESCO',       // Islamabad
  'LESCO',       // Lahore
  'K-Electric',  // Karachi
  'GEPCO',       // Gujranwala
  'PESCO',       // Peshawar
  'MEPCO',       // Multan
  'HESCO',       // Hyderabad
  'QESCO',       // Quetta
  'TESCO',       // Tribal areas
  'Other',
];

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password is required'],
      // Hidden from queries by default — must be explicitly selected
      select: false,
    },
    phone: {
      type: String,
      trim: true,
      match: [
        /^\+?\d{10,13}$/,
        'Please provide a valid phone number (10–13 digits, optional + prefix)',
      ],
    },
    role: {
      type: String,
      enum: {
        values: ['user', 'admin'],
        message: 'Role must be either user or admin',
      },
      default: 'user',
    },
    status: {
      type: String,
      enum: {
        values: ['active', 'blocked'],
        message: 'Status must be either active or blocked',
      },
      default: 'active',
    },
    utilityProvider: {
      type: String,
      enum: {
        values: PAKISTANI_UTILITY_PROVIDERS,
        message: 'Invalid utility provider',
      },
      default: 'Other',
    },
    householdSize: {
      type: Number,
      min: [1, 'Household size must be at least 1'],
      max: [50, 'Household size seems unrealistic'],
      default: 1,
    },
    lastLogin: {
      type: Date,
    },
    passwordChangedAt: {
      type: Date,
    },
  },
  {
    timestamps: true, // adds createdAt, updatedAt automatically
  }
);

// ---------- Indexes ----------
// email is already indexed via `unique: true`. Add indexes for fields we'll
// filter on frequently in admin queries.
userSchema.index({ role: 1 });
userSchema.index({ status: 1 });

// ---------- Pre-save hook: hash password ----------
userSchema.pre('save', async function (next) {
  // Only hash if passwordHash field was modified (e.g., on create or password change)
  if (!this.isModified('passwordHash')) return next();

  try {
    // Don't double-hash if already a bcrypt hash (defense in depth)
    if (this.passwordHash.startsWith('$2')) return next();

    const salt = await bcrypt.genSalt(BCRYPT_SALT_ROUNDS);
    this.passwordHash = await bcrypt.hash(this.passwordHash, salt);
    this.passwordChangedAt = new Date();
    next();
  } catch (err) {
    next(err);
  }
});

// ---------- Instance method: compare candidate password with stored hash ----------
userSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.passwordHash);
};

// ---------- Instance method: return user data safe to send to client ----------
userSchema.methods.toSafeJSON = function () {
  const obj = this.toObject();
  delete obj.passwordHash;
  delete obj.__v;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
module.exports.PAKISTANI_UTILITY_PROVIDERS = PAKISTANI_UTILITY_PROVIDERS;