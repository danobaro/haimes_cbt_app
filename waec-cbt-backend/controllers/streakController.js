// controllers/streakController.js
const User = require('../models/User');
const Session = require('../models/Session');

/**
 * PUT /api/streak
 * Update streak after completing an exam
 */
exports.updateStreak = async (req, res, internal = false) => {
  try {
    const userId = req.user?._id;
    if (!userId) throw new Error('User not authenticated');

    const user = await User.findById(userId);
    if (!user) throw new Error('User not found');

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize to midnight

    const last = user.lastActivity ? new Date(user.lastActivity) : null;
    let newStreak = user.streak || 0;

    if (!last) {
      newStreak = 1;
    } else {
      last.setHours(0, 0, 0, 0);
      const daysDiff = Math.floor((today - last) / (1000 * 60 * 60 * 24));

      if (daysDiff === 1) {
        newStreak += 1;
      } else if (daysDiff > 1) {
        newStreak = 1;
      }
      // if daysDiff === 0 → same day → no change
    }

    user.streak = newStreak;
    user.lastActivity = today;
    await user.save();

    if (!internal) {
      return res.json({
        message: 'Streak updated',
        streak: newStreak,
        lastActivity: today,
      });
    }
  } catch (err) {
    console.error('Error updating streak:', err);
    if (!internal) {
      return res.status(500).json({ message: err.message || 'Streak update failed' });
    }
  }
};

/**
 * GET /api/streak
 * Fetch current user's streak info
 */
exports.getStreak = async (req, res) => {
  try {
    if (!req.user?._id) return res.status(401).json({ message: 'Unauthorized' });

    const user = await User.findById(req.user._id).select('streak lastActivity');
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json({
      streak: user.streak || 0,
      lastActivity: user.lastActivity || null,
    });
  } catch (err) {
    console.error('Error getting streak:', err);
    res.status(500).json({ message: 'Error fetching streak' });
  }
};