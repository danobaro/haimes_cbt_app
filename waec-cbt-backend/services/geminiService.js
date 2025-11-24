// services/geminiService.js
const axios = require('axios');
const Question = require('../models/Question');

exports.generateExplanations = async (missedList) => {
  if (missedList.length === 0) return [];

  const uncached = [];
  const cached = [];

  for (const m of missedList) {
    const q = await Question.findById(m.questionId);
    if (q?.aiExplanation) cached.push(q.aiExplanation);
    else uncached.push(m);
  }

  if (uncached.length === 0) return cached;

  const prompt = uncached
    .map((m, i) => `Q${i + 1}: ${m.question} | Correct: ${m.correctAnswer} | Student: ${m.userAnswer}`)
    .join('\n\n');

  const fullPrompt = `
You are a helpful WAEC tutor. Explain why each correct answer is right in no more than 3 sentences.
Return in this format:
Q1: <explanation>
Q2: <explanation>

${prompt}
`;

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      { contents: [{ parts: [{ text: fullPrompt }] }] }
    );

    const text = response.data.candidates[0].content.parts[0].text;
    const lines = text.split(/\r?\n/);
    const explanations = [];
    let current = null;

    for (const line of lines) {
      const match = line.match(/^Q(\\d+):\\s*(.*)/);
      if (match) {
        current = parseInt(match[1]) - 1;
        explanations[current] = match[2].trim();
      } else if (current !== null) {
        explanations[current] += ' ' + line.trim();
      }
    }

    for (let i = 0; i < uncached.length; i++) {
      await Question.findByIdAndUpdate(uncached[i].questionId, {
        aiExplanation: explanations[i] || 'Unavailable'
      });
    }

    return [...cached, ...explanations];
  } catch (err) {
    console.error('Gemini Error:', err.message);
    return missedList.map(() => 'Explanation unavailable.');
  }
};

exports.generateSingleExplanation = async (req, res) => {
  const { questionId } = req.body;

  try {
    const question = await Question.findById(questionId);
    if (!question) return res.status(404).json({ message: 'Question not found' });

    // If already cached
    if (question.aiExplanation && question.aiExplanation !== 'Unavailable') {
      return res.json({ explanation: question.aiExplanation });
    }

    const prompt = `
You are a WAEC tutor. Explain why "${question.correctAnswer}" is correct for:

"${question.question}"

Options: ${question.options.join(', ')}

Keep it 2–3 sentences. Clear and educational.
`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    );

    const explanation = response.data.candidates[0].content.parts[0].text.trim();

    // Save to DB
    await Question.findByIdAndUpdate(questionId, { aiExplanation: explanation });

    res.json({ explanation });
  } catch (err) {
    console.error('Gemini error:', err.message);
    res.status(500).json({ explanation: 'Failed to generate explanation.' });
  }
};