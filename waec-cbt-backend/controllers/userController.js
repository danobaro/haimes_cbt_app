// controllers/userController.js
const User = require('../models/User');
const Session = require('../models/Session');


// controllers/userController.js
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const history = await Session.find({ user: req.user._id })
      .sort({ submittedAt: -1 })
      .limit(3)
      .select('subject score submittedAt');

    res.json({ user, recentHistory: history });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching profile' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name },
      { new: true }
    ).select('-password');
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Error updating profile' });
  }
};

// controllers/userController.js
exports.uploadAvatar = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const avatarUrl = `/uploads/avatars/${req.file.filename}`;
    await User.findByIdAndUpdate(req.user._id, { avatar: avatarUrl });

    const updatedUser = await User.findById(req.user._id);
    res.json({ user: updatedUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.updateQuote = async (req, res) => {
  try {
    const { quote } = req.body;
    if (quote && quote.length > 100)
      return res.status(400).json({ message: 'Quote too long' });
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { quote },
      { new: true }
    ).select('-password');
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Error updating quote' });
  }
};

exports.updateStreak = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const today = new Date();
    const last = user.lastActivity ? new Date(user.lastActivity) : null;

    let newStreak = user.streak || 0;

    const daysDiff = last ? (today - last) / (1000 * 60 * 60 * 24) : Infinity;

    if (daysDiff >= 2) {
      newStreak = 1;
    } else if (daysDiff >= 1) {
      newStreak += 1;
    } else {
      // same day → no change
    }

    user.streak = newStreak;
    user.lastActivity = today;
    await user.save();

    res.json({ streak: newStreak, lastActivity: today });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating streak' });
  }
};

exports.getUserStats = async (req, res) => {
  try {
    const userId = req.params.id;
    const sessions = await Session.find({ user: userId })
      .sort({ submittedAt: -1 })
      .limit(5)
      .select('score');

    const avgScore =
      sessions.length > 0
        ? sessions.reduce((a, b) => a + b.score, 0) / sessions.length
        : 0;

    res.json({
      avgScore,
      totalExams: await Session.countDocuments({ user: userId }),
      scores: sessions.map((s) => s.score),
    });
  } catch (err) {
    console.error('getUserStats error:', err.message);
    res.status(500).json({ message: 'Error fetching stats' });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const users = await User.aggregate([
      {
        $lookup: {
          from: 'sessions',
          localField: '_id',
          foreignField: 'user',
          as: 'sessions',
        },
      },
      {
        $addFields: {
          avgScore: { $avg: '$sessions.score' },
        },
      },
      { $sort: { avgScore: -1 } },
      { $project: { name: 1, email: 1, avatar: 1, avgScore: 1 } },
    ]);
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching leaderboard' });
  }
};
