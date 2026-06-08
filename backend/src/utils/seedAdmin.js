require('dotenv').config();

const connectDB = require('../config/db');
const User = require('../models/User');

const seedAdmin = async () => {
  try {
    await connectDB();

    const adminEmail =
      process.env.ADMIN_EMAIL ||
      'admin@inspectaar.pk';

    const existingAdmin =
      await User.findOne({
        email: adminEmail.toLowerCase(),
      });

    if (existingAdmin) {
      console.log(
        'Admin already exists:',
        adminEmail
      );

      process.exit(0);
    }

    const admin = await User.create({
      name:
        process.env.ADMIN_NAME ||
        'System Administrator',

      email: adminEmail,

      passwordHash:
        process.env.ADMIN_PASSWORD ||
        'ChangeMeImmediately@123',

      role: 'admin',

      status: 'active',

      utilityProvider: 'Other',

      householdSize: 1,
    });

    console.log(
      'Admin created successfully'
    );

    console.log(
      'Email:',
      admin.email
    );

    process.exit(0);
  } catch (error) {
    console.error(
      'Admin seeding failed:',
      error
    );

    process.exit(1);
  }
};

seedAdmin();