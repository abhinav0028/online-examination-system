const Question = require('../models/Question');
const Test = require('../models/Test');

// @desc    Add question to test
// @route   POST /api/tests/:testId/questions
// @access  Private/Admin
const addQuestion = async (req, res) => {
  try {
    const { testId } = req.params;
    const { questionText, options, correctAnswer } = req.body;

    const test = await Test.findById(testId);

    if (!test) {
      return res.status(404).json({ message: 'Test not found' });
    }

    const question = await Question.create({
      questionText,
      options,
      correctAnswer,
      testId,
    });

    test.questions.push(question._id);
    await test.save();

    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update question
// @route   PUT /api/questions/:id
// @access  Private/Admin
const updateQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const updatedQuestion = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedQuestion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete question
// @route   DELETE /api/questions/:id
// @access  Private/Admin
const deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const testId = question.testId;
    
    await question.deleteOne();

    // Remove reference from Test
    await Test.findByIdAndUpdate(testId, {
      $pull: { questions: req.params.id }
    });

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addQuestion,
  updateQuestion,
  deleteQuestion,
};
