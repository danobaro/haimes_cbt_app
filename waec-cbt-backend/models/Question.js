// models/Question.js
const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  year: { type: Number, required: true }, // ← ADD THIS
  topic: String,
  question: String,
  options: [String],
  correctAnswer: String,
  aiExplanation: { type: String, default: null },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Question', questionSchema);