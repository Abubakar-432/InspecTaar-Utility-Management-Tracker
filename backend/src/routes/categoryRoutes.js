const express = require('express');

const auth = require('../middlewares/auth');
const categoryController = require('../controllers/categoryController');

const router = express.Router();

router.use(auth);

router.get(
  '/',
  categoryController.getCategories
);

module.exports = router;