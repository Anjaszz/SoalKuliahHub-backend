const mongoose = require('mongoose');

// Schema untuk soal pilihan ganda individual
const multipleChoiceItemSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
  explanation: String,
}, { _id: false });

// Schema untuk soal essay individual
const essayItemSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
}, { _id: false });

const postSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ['multiple-choice', 'essay', 'document'],
    },
    title: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    description: String,

    // For multiple choice posts (array of questions)
    multipleChoiceQuestions: [multipleChoiceItemSchema],

    // For essay posts (array of questions)
    essayQuestions: [essayItemSchema],

    // For document posts
    documentType: {
      type: String,
      enum: ['makalah', 'laporan', 'tugas'],
    },
    documentUrl: String,

    tags: [String],
  },
  {
    timestamps: true,
  }
);

// Index for search
postSchema.index({ title: 'text', subject: 'text', category: 'text', description: 'text' });

module.exports = mongoose.model('Post', postSchema);
