const mongoose = require('mongoose');

const testSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a test title'],
      trim: true,
    },
    duration: {
      type: Number,
      required: [true, 'Please add the test duration in minutes'],
    },
    questions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Question',
      }
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Test', testSchema);
