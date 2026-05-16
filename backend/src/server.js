/**
 * server.js — Application Entry Point
 *
 * Responsibilities:
 *   1. Load environment variables from .env
 *   2. Connect to MongoDB Atlas
 *   3. Start the Express server on configured port
 *   4. Handle uncaught exceptions and unhandled promise rejections gracefully
 *
 * The order matters: DB must be connected BEFORE the server starts accepting
 * requests, otherwise early requests will fail with database errors.
 */

require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');
const { PORT, NODE_ENV } = require('./config/env');

const startServer = async () => {
  try {
    // Connect to MongoDB before starting Express
    await connectDB();

    // Start listening for requests
    app.listen(PORT, () => {
      console.log('=================================================');
      console.log(`  Inspec-Taar API`);
      console.log(`  Environment : ${NODE_ENV}`);
      console.log(`  Listening   : http://localhost:${PORT}`);
      console.log(`  Health check: http://localhost:${PORT}/api/health`);
      console.log('=================================================');
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

// Catch any synchronous error that escaped a try/catch
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION:', err);
  process.exit(1);
});

// Catch any rejected promise that wasn't caught with .catch()
process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION:', err);
  process.exit(1);
});

startServer();