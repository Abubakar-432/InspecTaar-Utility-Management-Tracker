const Category = require('../models/Category');

const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({
    isActive: true,
  }).sort({ name: 1 });

  return new ApiResponse(
    200,
    { categories },
    'Categories retrieved successfully'
  ).send(res);
});

module.exports = {
  getCategories,
};