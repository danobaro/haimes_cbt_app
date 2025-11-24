// routes/streakRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { updateStreak, getStreak } = require('../controllers/streakController');

// ✅ Update streak after completing exam
router.put('/', auth, updateStreak);

// ✅ Fetch current streak info (Dashboard/Profile)
router.get('/', auth, getStreak);

module.exports = router;
