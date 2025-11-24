// seedQuestions.js
const mongoose = require('mongoose');
const Question = require('../models/Question');
require('dotenv').config();

const sampleQuestions = [
  // ✅ Mathematics
  {
    subject: 'Mathematics',
    topic: 'Algebra',
    question: 'If 2x + 3 = 11, what is the value of x?',
    options: ['3', '4', '5', '6'],
    correctAnswer: '4',
  },
  {
    subject: 'Mathematics',
    topic: 'Geometry',
    question: 'The sum of angles in a triangle is:',
    options: ['90°', '120°', '180°', '360°'],
    correctAnswer: '180°',
  },
  {
    subject: 'Mathematics',
    topic: 'Statistics',
    question: 'Find the mean of the numbers 4, 6, 8, 10, 12.',
    options: ['7', '8', '9', '10'],
    correctAnswer: '8',
  },
  {
    subject: 'Mathematics',
    topic: 'Trigonometry',
    question: 'What is sin(90°)?',
    options: ['0', '1', '0.5', 'undefined'],
    correctAnswer: '1',
  },

  // ✅ English Language
  {
    subject: 'English Language',
    topic: 'Grammar',
    question: 'Which of the following is a noun?',
    options: ['Quickly', 'Table', 'Run', 'Beautiful'],
    correctAnswer: 'Table',
  },
  {
    subject: 'English Language',
    topic: 'Comprehension',
    question: 'The synonym of “happy” is:',
    options: ['Sad', 'Joyful', 'Angry', 'Bored'],
    correctAnswer: 'Joyful',
  },
  {
    subject: 'English Language',
    topic: 'Vocabulary',
    question: 'Choose the correct spelling:',
    options: ['Accomodation', 'Acommodation', 'Accommodation', 'Acomodation'],
    correctAnswer: 'Accommodation',
  },
  {
    subject: 'English Language',
    topic: 'Structure',
    question: 'She ______ to school every day.',
    options: ['go', 'goes', 'gone', 'going'],
    correctAnswer: 'goes',
  },

  // ✅ Physics
  {
    subject: 'Physics',
    topic: 'Mechanics',
    question: 'Which of the following quantities is a vector?',
    options: ['Speed', 'Mass', 'Force', 'Energy'],
    correctAnswer: 'Force',
  },
  {
    subject: 'Physics',
    topic: 'Waves',
    question: 'Sound waves are:',
    options: ['Transverse', 'Longitudinal', 'Electromagnetic', 'Polarized'],
    correctAnswer: 'Longitudinal',
  },
  {
    subject: 'Physics',
    topic: 'Electricity',
    question: 'The SI unit of electric current is:',
    options: ['Coulomb', 'Volt', 'Ampere', 'Ohm'],
    correctAnswer: 'Ampere',
  },
  {
    subject: 'Physics',
    topic: 'Light',
    question: 'Light travels in:',
    options: ['Straight lines', 'Curves', 'Zigzag', 'Circular paths'],
    correctAnswer: 'Straight lines',
  },

  // ✅ Chemistry
  {
    subject: 'Chemistry',
    topic: 'Atomic Structure',
    question: 'The number of protons in an atom is called:',
    options: ['Atomic mass', 'Atomic number', 'Mass number', 'Neutron number'],
    correctAnswer: 'Atomic number',
  },
  {
    subject: 'Chemistry',
    topic: 'Chemical Bonding',
    question: 'The bond formed by sharing of electrons is called:',
    options: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'],
    correctAnswer: 'Covalent',
  },
  {
    subject: 'Chemistry',
    topic: 'Acids and Bases',
    question: 'A base reacts with an acid to form:',
    options: ['Salt and water', 'Water only', 'Salt only', 'Gas and salt'],
    correctAnswer: 'Salt and water',
  },
  {
    subject: 'Chemistry',
    topic: 'Periodic Table',
    question: 'Which element is a noble gas?',
    options: ['Oxygen', 'Nitrogen', 'Helium', 'Hydrogen'],
    correctAnswer: 'Helium',
  },

  // ✅ Biology
  {
    subject: 'Biology',
    topic: 'Cell Biology',
    question: 'The basic unit of life is the:',
    options: ['Organ', 'Tissue', 'Cell', 'Organ system'],
    correctAnswer: 'Cell',
  },
  {
    subject: 'Biology',
    topic: 'Respiration',
    question: 'Which gas is released during respiration?',
    options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
    correctAnswer: 'Carbon dioxide',
  },
  {
    subject: 'Biology',
    topic: 'Ecology',
    question: 'The natural home of an organism is called its:',
    options: ['Niche', 'Habitat', 'Biome', 'Territory'],
    correctAnswer: 'Habitat',
  },
  {
    subject: 'Biology',
    topic: 'Reproduction',
    question: 'The fusion of male and female gametes is called:',
    options: ['Pollination', 'Fertilization', 'Germination', 'Ovulation'],
    correctAnswer: 'Fertilization',
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Question.deleteMany({});
    await Question.insertMany(sampleQuestions);

    console.log(`✅ Seeded ${sampleQuestions.length} questions successfully!`);
    mongoose.disconnect();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    mongoose.disconnect();
  }
}

seed();
