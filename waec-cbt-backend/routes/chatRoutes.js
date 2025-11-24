// routes/chatRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { chatWithGemini, clearChatHistory, getChatHistory } = require('../controllers/chatController');

// Chat endpoints
router.post('/', auth, chatWithGemini);
router.get('/history', auth, getChatHistory);
router.delete('/history', auth, clearChatHistory);

module.exports = router;
