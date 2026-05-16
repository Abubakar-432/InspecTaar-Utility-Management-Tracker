/**
 * constants.js — App-wide constants
 *
 * Vite exposes env vars prefixed with VITE_ via import.meta.env.
 * The fallback (`||`) handles the case where .env is missing.
 */

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Key used to store the JWT in localStorage. Prefixed so it doesn't collide
// with other apps if someone tests on the same domain.
export const TOKEN_STORAGE_KEY = 'inspectaar_token';

export const UTILITY_PROVIDERS = [
  'IESCO', 'LESCO', 'K-Electric', 'GEPCO', 'PESCO',
  'MEPCO', 'HESCO', 'QESCO', 'TESCO', 'Other',
];