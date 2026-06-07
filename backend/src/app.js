/**
 * app.js — Express Application Setup
 *
 * Builds the Express app and registers middleware in the CORRECT ORDER.
 * Order matters in Express: each middleware runs in the order it's registered.
 *
 * The chain we use:
 *   1. helmet            — set secure HTTP headers
 *   2. cors              — allow only our frontend domain to make requests
 *   3. express.json      — parse JSON request bodies
 *   4. morgan            — log every request (dev only)
 *   5. apiLimiter        — rate-limit /api routes
 *   6. health route      — public health check
 *   7. feature routes    — auth, wallet, etc. (added in later steps)
 *   8. notFound          — catch unmatched routes
 *   9. errorHandler      — central error handler (MUST be last)
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const { CLIENT_URL, NODE_ENV } = require('./config/env');
const errorHandler = require('./middlewares/errorHandler');
const notFound = require('./middlewares/notFound');
const { apiLimiter } = require('./middlewares/rateLimiter');

const app = express();

// ----- Security headers -----
app.use(helmet());

// ----- CORS: allow only our frontend to hit the API -----
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

// ----- Body parsing -----
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ----- Request logging (development only) -----
if (NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ----- Rate limiting on all /api routes -----
app.use('/api', apiLimiter);

// ----- Public health check -----
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Inspec-Taar API is running',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
    uptime: `${Math.floor(process.uptime())}s`,
  });
});

// ----- API Routes (mounted module by module) -----
app.use('/api/auth', require('./routes/authRoutes')); // Phase 1 Step 1.3 — done
app.use('/api/users', require('./routes/userRoutes')); // Phase 1 Step 1.4 — done

// PHASE 2 ROUTES
app.use('/api/wallet', require('./routes/walletRoutes'));
// Phase 2 Step 2.2: app.use('/api/wallet', require('./routes/walletRoutes'));
// Phase 2 Step 2.2: app.use('/api/wallet', require('./routes/walletRoutes'));
// Phase 2 Step 2.4: app.use('/api/transactions', require('./routes/transactionRoutes'));
// Phase 2 Step 2.5: app.use('/api/expenses', require('./routes/expenseRoutes'));
// Phase 2 Step 2.6: app.use('/api/budgets', require('./routes/budgetRoutes'));
// Phase 2 Step 2.7: app.use('/api/notifications', require('./routes/notificationRoutes'));
// Phase 3 Step 3.1: app.use('/api/admin', require('./routes/adminRoutes'));

// ----- 404 handler (after all routes) -----
app.use(notFound);

// ----- Centralized error handler (must be LAST) -----
app.use(errorHandler);

module.exports = app;