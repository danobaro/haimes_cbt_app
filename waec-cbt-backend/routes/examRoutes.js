// routes/examRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Question = require('../models/Question'); // ← THIS WAS MISSING!!!
const {
  startExam,
  submitExam,
  getHistory,
  clearHistory,
  getLeaderboard,
} = require('../controllers/examController');

// Start exam
router.post('/start', auth, startExam);

// Submit exam
router.post('/submit', auth, submitExam);

// Get history
router.get('/history', auth, getHistory);

// Clear history
router.delete('/history', auth, clearHistory);

// Leaderboard
router.get('/leaderboard', auth, getLeaderboard);

// routes/examRoutes.js → REPLACE THE OLD /subjects ROUTE WITH THIS
router.get('/subjects', async (req, res) => {
  try {
    // Get EXACT subject names from DB
    const dbSubjects = await Question.distinct('subject');

    // Normalize both sides: trim + exact match only
    const normalizedDb = dbSubjects.map(s => s.trim());

    const fullList = require('../data/waecSubjects');

    const subjectsWithStatus = fullList.map(name => {
      const cleanName = name.trim();
      const hasQuestions = normalizedDb.includes(cleanName); // EXACT MATCH ONLY

      return {
        name: cleanName,
        hasQuestions
      };
    });

    res.json(subjectsWithStatus);
  } catch (err) {
    console.error('Subjects route error:', err);
    const fullList = require('../data/waecSubjects');
    res.json(fullList.map(name => ({ name, hasQuestions: false })));
  }
});

module.exports = router;