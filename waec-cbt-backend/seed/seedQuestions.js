// seed/seedQuestions.js
require('dotenv').config();
const mongoose = require('mongoose');
const Question = require('../models/Question');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('🌱 Connected to MongoDB...'))
  .catch(err => console.error('Mongo connection error:', err));

const seedData = [
  {
    subject: 'Mathematics',
    topic: 'Algebra',
    question: 'If 2x + 3 = 11, what is the value of x?',
    options: ['3', '4', '5', '6'],
    correctAnswer: '4'
  },
  {
    subject: 'English',
    topic: 'Grammar',
    question: 'Choose the correct sentence:',
    options: [
      'He don’t like apples.',
      'He doesn’t likes apples.',
      'He doesn’t like apples.',
      'He don’t likes apples.'
    ],
    correctAnswer: 'He doesn’t like apples.'
  },
  {
    subject: 'Physics',
    topic: 'Mechanics',
    question: 'A body moves with a uniform velocity of 5 m/s for 10 seconds. What is the distance covered?',
    options: ['15 m', '25 m', '50 m', '100 m'],
    correctAnswer: '50 m'
  },
  {
    subject: 'Chemistry',
    topic: 'Acids and Bases',
    question: 'Which of the following is a strong acid?',
    options: ['H₂O', 'HCl', 'NH₃', 'CH₃COOH'],
    correctAnswer: 'HCl'
  },
  {
    subject: 'Biology',
    topic: 'Cell Biology',
    question: 'Which organelle is responsible for energy production in a cell?',
    options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Chloroplast'],
    correctAnswer: 'Mitochondrion'
  }
];

async function seedQuestions() {
  try {
    await Question.deleteMany({});
    await Question.insertMany(seedData);
    console.log('✅ Seed data inserted successfully');
    mongoose.disconnect();
  } catch (err) {
    console.error('❌ Error inserting seed data:', err);
    mongoose.disconnect();
  }
}

seedQuestions();
