/**
 * db.js — MongoDB Connection
 *
 * Connects to MongoDB Atlas using the URI from environment variables.
 * Sets up listeners for connection lifecycle events so we can see what's
 * happening in the logs.
 *
 * Mongoose 8+ already has good defaults so we don't need to pass many options.
 */

const mongoose = require('mongoose');
const { MONGODB_URI, NODE_ENV } = require('./env');

const connectDB = async () => {
  try {
    // Strict query mode prevents queries with fields not in the schema
    mongoose.set('strictQuery', true);

    const conn = await mongoose.connect(MONGODB_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    throw error;
  }

  // Connection lifecycle listeners
  mongoose.connection.on('error', (err) => {
    console.error('MongoDB error after initial connection:', err);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected');
  });

  mongoose.connection.on('reconnected', () => {
    console.log('MongoDB reconnected');
  });

  // Graceful shutdown
  if (NODE_ENV !== 'test') {
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed through app termination');
      process.exit(0);
    });
  }
};

module.exports = connectDB;