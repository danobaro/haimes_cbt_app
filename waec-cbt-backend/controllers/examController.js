// controllers/examController.js
const Question = require('../models/Question');
const ExamSession = require('../models/ExamSession');
const User = require('../models/User');
const { v4: uuidv4 } = require('uuid');

/**
 * @route   POST /api/exams/start
 * @desc    Start an exam for a given subject + year (optional)
 */
exports.startExam = async (req, res) => {
  try {
    const { subject, year, numQuestions = 5 } = req.body;

    if (!subject) return res.status(400).json({ message: 'Subject required' });

    const query = { subject };
    if (year) query.year = Number(year);

    let questions = await Question.find(query).lean();

    if (questions.length === 0) {
      return res.status(404).json({
        message: year
          ? `No ${subject} questions for ${year}`
          : `No questions found for ${subject}`
      });
    }

    // Shuffle questions
    questions = questions.sort(() => Math.random() - 0.5).slice(0, numQuestions);

    // Shuffle options + map correct answer to new position
    const processedQuestions = questions.map(q => {
      const shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);
      const correctIndex = shuffledOptions.indexOf(q.correctAnswer);
      const correctLetter = String.fromCharCode(65 + correctIndex); // A, B, C, D

      return {
        _id: q._id,
        question: q.question,
        options: shuffledOptions,
        correctAnswer: correctLetter,
        subject: q.subject,
        year: q.year,
      };
    });

    const sessionId = uuidv4();

    await ExamSession.create({
      sessionId,
      user: req.user._id,
      subject,
      year: year ? Number(year) : null,
      questions: processedQuestions.map(q => q._id),
      startedAt: new Date(),
    });

    res.json({
      sessionId,
      questions: processedQuestions,
      durationSec: numQuestions * 60,
    });

  } catch (err) {
    console.error('startExam error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @route   POST /api/exams/submit
 * @desc    Submit exam and save score
 */
exports.submitExam = async (req, res) => {
  try {
    if (!req.user?._id) return res.status(401).json({ message: 'Unauthorized' });

    const { sessionId, answers } = req.body;

    const session = await ExamSession.findOne({
      sessionId,
      user: req.user._id,
    }).populate('questions');

    if (!session) return res.status(404).json({ message: 'Session not found' });

    let score = 0;
    const details = session.questions.map((q) => {
      const userAnswer = answers[q._id];
      const correct = q.correctAnswer === userAnswer;
      if (correct) score++;

      return {
        questionId: q._id,
        question: q.question,
        userAnswer: userAnswer || null,
        correctAnswer: q.correctAnswer,
        isCorrect: correct,
        aiExplanation: q.aiExplanation || 'No explanation provided.',
      };
    });

    const percentage = ((score / session.questions.length) * 100).toFixed(2);

    session.score = percentage;
    session.percent = percentage;
    session.completed = true;
    session.completedAt = new Date();
    await session.save();

    // Save to user history
    await User.findByIdAndUpdate(req.user._id, {
      $push: {
        history: {
          subject: session.subject,
          year: session.year,
          score: percentage,
          date: new Date(),
        },
      },
    });

    // Update streak
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const user = await User.findById(req.user._id);
    const last = user.lastActivity ? new Date(user.lastActivity) : null;
    let newStreak = user.streak || 0;

    if (!last) {
      newStreak = 1;
    } else {
      last.setHours(0, 0, 0, 0);
      const daysDiff = Math.floor((today - last) / (1000 * 60 * 60 * 24));
      if (daysDiff === 1) newStreak += 1;
      else if (daysDiff > 1) newStreak = 1;
    }

    await User.findByIdAndUpdate(req.user._id, {
      streak: newStreak,
      lastActivity: today,
    });

    res.json({
      message: 'Exam submitted successfully',
      result: {
        score,
        total: session.questions.length,
        percentage,
        subject: session.subject,
        year: session.year,
        details,
      },
    });
  } catch (err) {
    console.error('Submit exam error:', err);
    res.status(500).json({ message: 'Failed to submit exam' });
  }
};

/**
 * @route   GET /api/exams/history
 */
exports.getHistory = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('history');
    res.json(user.history || []);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch history' });
  }
};

/**
 * @route   DELETE /api/exams/history
 */
exports.clearHistory = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, { $set: { history: [] } });
    res.json({ message: 'History cleared' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to clear history' });
  }
};

/**
 * NEW ENDPOINT
 * @route   GET /api/exams/leaderboard?year=2024
 * @desc    Get top 50 users by average score for a year
 */
exports.getLeaderboard = async (req, res) => {
  try {
    const { year } = req.query;

    const match = year
      ? {
          'history.year': Number(year),
        }
      : {};

    const leaderboard = await User.aggregate([
      { $match: { history: { $exists: true, $ne: [] } } },
      { $unwind: '$history' },
      { $match: match },
      {
        $group: {
          _id: '$_id',
          name: { $first: '$name' },
          avgScore: { $avg: '$history.score' },
          totalExams: { $sum: 1 },
        },
      },
      { $sort: { avgScore: -1, totalExams: -1 } },
      { $limit: 50 },
      {
        $project: {
          _id: 0,
          name: 1,
          avgScore: { $round: ['$avgScore', 1] },
        },
      },
    ]);

    res.json(leaderboard);
  } catch (err) {
    console.error('Leaderboard error:', err);
    res.status(500).json({ message: 'Failed to load leaderboard' });
  }
};