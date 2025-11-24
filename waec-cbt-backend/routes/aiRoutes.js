// routes/aiRoutes.js
const express = require('express');
const router = express.Router();
const { generateSingleExplanation } = require('../services/geminiService');
const auth = require('../middleware/auth');

router.post('/explain', auth, generateSingleExplanation);

module.exports = router;