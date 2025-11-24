// controllers/chatController.js
const axios = require('axios');
const Chat = require('../models/Chat'); // <-- correct path

// POST /api/chat
exports.chatWithGemini = async (req, res) => {
  try {
    const { messages } = req.body;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ message: 'Messages required' });
    }

    // Format for Gemini
    const contents = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      { contents },
      { timeout: 10000 }
    );

    const reply = response.data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "I don't know.";

    // Save to DB
    try {
      await Chat.create({
        user: req.userId,
        messages,
        reply,
      });
    } catch (dbErr) {
      console.warn('Failed to save chat:', dbErr.message);
      // Don't fail chat if DB save fails
    }

    res.json({ reply });
  } catch (err) {
    console.error('Gemini error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Chat failed. Try again.' });
  }
};

// GET /api/chat/history
exports.getChatHistory = async (req, res) => {
  try {
    const chats = await Chat.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .limit(50)
      .select('messages reply createdAt');
    
    // Flatten to message list
    const history = chats.flatMap(chat => [
      ...chat.messages,
      { role: 'assistant', content: chat.reply }
    ]).reverse();

    res.json(history);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load history' });
  }
};

// DELETE /api/chat/history
exports.clearChatHistory = async (req, res) => {
  try {
    await Chat.deleteMany({ user: req.userId });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: 'Clear failed' });
  }
};