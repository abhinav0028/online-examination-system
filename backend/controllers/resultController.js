const Result = require('../models/Result');
const Test = require('../models/Test');
const Question = require('../models/Question');

// @desc    Submit a test and calculate result
// @route   POST /api/results
// @access  Private/Student
const submitTest = async (req, res) => {
  try {
    const { testId, answers } = req.body;

    const test = await Test.findById(testId).populate('questions');
    if (!test) {
      return res.status(404).json({ message: 'Test not found' });
    }

    let score = 0;
    const evaluatedAnswers = [];

    // Evaluate answers
    test.questions.forEach((question) => {
      const studentAnswer = answers.find(
        (a) => a.questionId.toString() === question._id.toString()
      );

      const isCorrect = studentAnswer && studentAnswer.selectedOption === question.correctAnswer;
      if (isCorrect) score += 1;

      evaluatedAnswers.push({
        questionId: question._id,
        selectedOption: studentAnswer ? studentAnswer.selectedOption : null,
        isCorrect,
      });
    });

    // Check if result already exists for this test and user
    const existingResult = await Result.findOne({ userId: req.user.id, testId });
    if (existingResult) {
      return res.status(400).json({ message: 'Test already submitted' });
    }

    const result = await Result.create({
      userId: req.user.id,
      testId,
      answers: evaluatedAnswers,
      score,
      totalQuestions: test.questions.length,
    });

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's results
// @route   GET /api/results/myresults
// @access  Private/Student
const getMyResults = async (req, res) => {
  try {
    const results = await Result.find({ userId: req.user.id }).populate('testId', 'title duration');
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all results
// @route   GET /api/results
// @access  Private/Admin
const getAllResults = async (req, res) => {
  try {
    const results = await Result.find()
      .populate('userId', 'name email')
      .populate('testId', 'title duration');
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  submitTest,
  getMyResults,
  getAllResults,
};
