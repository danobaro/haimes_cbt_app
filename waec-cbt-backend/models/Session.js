// models/Session.js
const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  sessionId: String,
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
  answers: [{ question: String, answer: String }],
  score: Number,
  startedAt: Date,
  submittedAt: Date
});

module.exports = mongoose.model('Session', sessionSchema);
