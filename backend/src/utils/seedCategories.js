require('dotenv').config();

const mongoose = require('mongoose');

const connectDB = require('../config/db');
const Category = require('../models/Category');

const categories = [
  {
    name: 'Electricity',
    description: 'Electricity utility expenses',
  },
  {
    name: 'Gas',
    description: 'Gas utility expenses',
  },
  {
    name: 'Water',
    description: 'Water utility expenses',
  },
  {
    name: 'Internet',
    description: 'Internet utility expenses',
  },
  {
    name: 'Other',
    description: 'Other household utility expenses',
  },
];

const seedCategories = async () => {
  try {
    await connectDB();

    await Category.deleteMany({});

    await Category.insertMany(categories);

    console.log('Categories seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Category seeding failed:', error);
    process.exit(1);
  }
};

seedCategories();