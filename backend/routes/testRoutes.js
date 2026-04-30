const express = require('express');
const router = express.Router();
const {
  getTests,
  getTestById,
  createTest,
  updateTest,
  deleteTest,
} = require('../controllers/testController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getTests)
  .post(protect, admin, createTest);

router.route('/:id')
  .get(protect, getTestById)
  .put(protect, admin, updateTest)
  .delete(protect, admin, deleteTest);

module.exports = router;
