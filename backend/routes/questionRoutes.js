const express = require('express');
const router = express.Router({ mergeParams: true });
const {
  addQuestion,
  updateQuestion,
  deleteQuestion,
} = require('../controllers/questionController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, admin, addQuestion); // Base path will be /api/tests/:testId/questions in server.js

// For operations on specific questions, we'll use a different base path: /api/questions
const questionOpRouter = express.Router();
questionOpRouter.route('/:id')
  .put(protect, admin, updateQuestion)
  .delete(protect, admin, deleteQuestion);

module.exports = {
  testQuestionRouter: router,
  questionOpRouter
};
