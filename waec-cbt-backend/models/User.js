// backend/models/User.js
const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
  subject: { type: String, required: true },
  year: { type: Number, default: null },
  score: { type: Number, required: true },  // e.g. 85.00
  date: { type: Date, default: Date.now },
  submittedAt: { type: Date, default: Date.now },
  sessionId: { type: String }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  avatar: { type: String, default: null },
  motivationalQuote: { type: String, default: '' },
  streak: { type: Number, default: 0 },
  lastActivity: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now },
  
  // THIS WAS MISSING — NOW ADDED!
  history: [historySchema]
});

module.exports = mongoose.model('User', userSchema);