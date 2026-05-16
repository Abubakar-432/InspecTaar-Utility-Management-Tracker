/**
 * env.js — Environment Variable Validation & Export
 *
 * Loads required env vars and FAILS FAST if any are missing.
 * This prevents the app from silently running with broken config.
 *
 * All other files import config from here, never from process.env directly.
 * This makes it easy to spot missing config and to mock for tests.
 */

const requiredEnvVars = ['MONGODB_URI', 'JWT_SECRET'];

requiredEnvVars.forEach((varName) => {
  if (!process.env[varName]) {
    console.error(`FATAL: Missing required environment variable: ${varName}`);
    console.error('Check your .env file or deployment environment configuration.');
    process.exit(1);
  }
});

module.exports = {
  // Server
  PORT: parseInt(process.env.PORT, 10) || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',

  // Database
  MONGODB_URI: process.env.MONGODB_URI,

  // JWT
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',

  // CORS
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',

  // Security
  BCRYPT_SALT_ROUNDS: 10,

  // Suspicious transaction thresholds (with sensible defaults)
  SUSPICIOUS: {
    HIGH_VALUE_PKR:
      parseInt(process.env.SUSPICIOUS_HIGH_VALUE_PKR, 10) || 100000,
    BURST_COUNT: parseInt(process.env.SUSPICIOUS_BURST_COUNT, 10) || 5,
    BURST_WINDOW_MIN:
      parseInt(process.env.SUSPICIOUS_BURST_WINDOW_MIN, 10) || 10,
    FAILED_WITHDRAWAL_COUNT:
      parseInt(process.env.SUSPICIOUS_FAILED_WITHDRAWAL_COUNT, 10) || 3,
    NEWBIE_HOURS: parseInt(process.env.SUSPICIOUS_NEWBIE_HOURS, 10) || 24,
    NEWBIE_AMOUNT_PKR:
      parseInt(process.env.SUSPICIOUS_NEWBIE_AMOUNT_PKR, 10) || 25000,
    REPETITION_COUNT:
      parseInt(process.env.SUSPICIOUS_REPETITION_COUNT, 10) || 3,
    REPETITION_WINDOW_MIN:
      parseInt(process.env.SUSPICIOUS_REPETITION_WINDOW_MIN, 10) || 60,
  },
};