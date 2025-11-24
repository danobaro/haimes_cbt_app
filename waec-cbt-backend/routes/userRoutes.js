// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getProfile,
  updateProfile,
  uploadAvatar,
  updateQuote,
  getLeaderboard,
} = require('../controllers/userController');
const multer = require('multer');
const path = require('path');

// Multer storage

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/avatars'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const userId = req.user?._id || 'anon';
    cb(null, `${userId}-${Date.now()}${ext}`);
  },
});
const upload = multer({ storage });

router.get('/me', auth, getProfile);
router.put('/me', auth, updateProfile);
router.put('/me/quote', auth, updateQuote);
router.post('/me/avatar', auth, upload.single('avatar'), uploadAvatar);
router.get('/leaderboard', getLeaderboard);


module.exports = router;
