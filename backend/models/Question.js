const mongoose = require('mongoose');

const questionSchema = mongoose.Schema(
  {
    questionText: {
      type: String,
      required: [true, 'Please add the question text'],
    },
    options: {
      type: [String],
      required: [true, 'Please provide options'],
      validate: [v => v.length === 4, 'There must be exactly 4 options'],
    },
    correctAnswer: {
      type: String,
      required: [true, 'Please add the correct answer'],
    },
    testId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Test',
      required: true,
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Question', questionSchema);
