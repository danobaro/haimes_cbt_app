// seedQuestions.js
const mongoose = require('mongoose');
const Question = require('../models/Question');
require('dotenv').config();

const sampleQuestions = [
  {
    "subject": "Civic Education",
    "year": 2020,
    "topic": "Rule of Law",
    "question": "Which principle of the rule of law ensures that no individual is above the law?",
    "options": ["Judicial immunity", "Equality before the law", "Delegated legislation", "Checks and balances"],
    "correctAnswer": "Equality before the law",
    "aiExplanation": "The rule of law states that all citizens, including leaders, must be subject to the same laws without discrimination."
  },
  {
    "subject": "Civic Education",
    "year": 2021,
    "topic": "Citizenship",
    "question": "A person born in a country and automatically granted citizenship is said to have acquired it by:",
    "options": ["Registration", "Naturalization", "Birth", "Marriage"],
    "correctAnswer": "Birth",
    "aiExplanation": "Citizenship by birth is obtained when a person is born within a country and qualifies under its constitutional provisions."
  },
  {
    "subject": "Civic Education",
    "year": 2022,
    "topic": "Human Rights",
    "question": "Which of the following is a civil right?",
    "options": ["Right to vote", "Right to work", "Right to shelter", "Right to clean environment"],
    "correctAnswer": "Right to vote",
    "aiExplanation": "Civil rights relate to political participation and freedom, including voting, association, and freedom of expression."
  },
  {
    "subject": "Civic Education",
    "year": 2023,
    "topic": "National Values",
    "question": "Which of these is considered a core national value in Nigeria?",
    "options": ["Dishonesty", "Indiscipline", "Integrity", "Selfishness"],
    "correctAnswer": "Integrity",
    "aiExplanation": "National values such as integrity promote trust, accountability, and moral uprightness within society."
  },
  {
    "subject": "Civic Education",
    "year": 2024,
    "topic": "Leadership",
    "question": "A leader who motivates others through personal example and integrity is demonstrating which type of leadership?",
    "options": ["Autocratic leadership", "Charismatic leadership", "Laissez-faire leadership", "Coercive leadership"],
    "correctAnswer": "Charismatic leadership",
    "aiExplanation": "Charismatic leaders influence and inspire followers through personality, trust, and strong ethical conduct."
  },
  {
    "subject": "Civic Education",
    "year": 2025,
    "topic": "Democracy",
    "question": "Which feature best describes a democratic system of government?",
    "options": ["Suppression of opposition", "Rule by a single party", "Respect for fundamental rights", "Appointment of leaders by force"],
    "correctAnswer": "Respect for fundamental rights",
    "aiExplanation": "Democracy emphasizes protection of citizens' rights, free elections, and participation in governance."
  },
  {
    "subject": "Civic Education",
    "year": 2020,
    "topic": "Traffic Rules",
    "question": "What is the primary purpose of road signs?",
    "options": ["Decoration", "Navigation and safety", "Revenue generation", "Advertising"],
    "correctAnswer": "Navigation and safety",
    "aiExplanation": "Road signs give instructions, warnings, and information to ensure safety and proper road use."
  },
  {
    "subject": "Civic Education",
    "year": 2021,
    "topic": "Security Agencies",
    "question": "Which agency in Nigeria is primarily responsible for internal security and law enforcement?",
    "options": ["Nigerian Army", "Nigerian Police Force", "Customs Service", "Immigration Service"],
    "correctAnswer": "Nigerian Police Force",
    "aiExplanation": "The Nigerian Police Force maintains internal peace, enforces laws, and prevents crime."
  },
  {
    "subject": "Civic Education",
    "year": 2022,
    "topic": "Nationalism",
    "question": "Which of the following best describes nationalism?",
    "options": ["Love for foreign cultures", "Blind obedience to leaders", "Loyalty and devotion to one's nation", "Desire to migrate permanently"],
    "correctAnswer": "Loyalty and devotion to one's nation",
    "aiExplanation": "Nationalism involves supporting and promoting the interests, culture, and unity of one’s country."
  },
  {
    "subject": "Civic Education",
    "year": 2023,
    "topic": "Corruption",
    "question": "Which act is considered a form of corruption?",
    "options": ["Saving money", "Bribery", "Volunteering", "Transparency"],
    "correctAnswer": "Bribery",
    "aiExplanation": "Bribery involves giving or receiving unlawful rewards to influence decisions, which undermines integrity and fairness."
  },
  {
    "subject": "Civic Education",
    "year": 2024,
    "topic": "Public Service",
    "question": "Which of the following is a major function of the public service?",
    "options": ["Providing entertainment", "Implementing government policies", "Organizing political campaigns", "Managing private businesses"],
    "correctAnswer": "Implementing government policies",
    "aiExplanation": "The public service is responsible for carrying out and administering government policies and programs."
  },
  {
    "subject": "Civic Education",
    "year": 2025,
    "topic": "Human Rights",
    "question": "Which right guarantees freedom to hold and express opinions?",
    "options": ["Right to dignity", "Right to expression", "Right to fair hearing", "Right to life"],
    "correctAnswer": "Right to expression",
    "aiExplanation": "Freedom of expression allows individuals to voice their opinions without fear of punishment."
  },
  {
    "subject": "Civic Education",
    "year": 2020,
    "topic": "National Identity",
    "question": "Which of these items is a symbol of national identity in Nigeria?",
    "options": ["Local attire", "National flag", "Personal passport", "Region of residence"],
    "correctAnswer": "National flag",
    "aiExplanation": "The national flag represents Nigeria’s sovereignty, unity, and identity."
  },
  {
    "subject": "Civic Education",
    "year": 2021,
    "topic": "Civic Responsibilities",
    "question": "Which of the following is a civic responsibility of Nigerian citizens?",
    "options": ["Joining a political party", "Paying taxes", "Becoming a public servant", "Running for office"],
    "correctAnswer": "Paying taxes",
    "aiExplanation": "Citizens are expected to obey laws and pay taxes to support government services and development."
  },
  {
    "subject": "Civic Education",
    "year": 2022,
    "topic": "Political Culture",
    "question": "A political system where citizens show little interest in political affairs is termed:",
    "options": ["Participant culture", "Subject culture", "Parochial culture", "Democratic culture"],
    "correctAnswer": "Parochial culture",
    "aiExplanation": "In parochial culture, citizens have minimal awareness or involvement in political activities."
  },
  {
    "subject": "Civic Education",
    "year": 2023,
    "topic": "National Unity",
    "question": "Which factor promotes national unity?",
    "options": ["Tribal discrimination", "Religious intolerance", "Fair distribution of resources", "Political violence"],
    "correctAnswer": "Fair distribution of resources",
    "aiExplanation": "Equitable resource sharing strengthens trust and unity among citizens."
  },
  {
    "subject": "Civic Education",
    "year": 2024,
    "topic": "Drug Abuse",
    "question": "Which of these is a major consequence of drug abuse?",
    "options": ["Improved concentration", "Loss of productivity", "Enhanced judgment", "Better decision-making"],
    "correctAnswer": "Loss of productivity",
    "aiExplanation": "Drug abuse impairs judgment, health, and overall productivity in individuals and communities."
  },
  {
    "subject": "Civic Education",
    "year": 2025,
    "topic": "Constitution",
    "question": "The supreme law of a nation is known as the:",
    "options": ["By-laws", "Constitution", "Acts of Parliament", "Judicial precedence"],
    "correctAnswer": "Constitution",
    "aiExplanation": "The constitution outlines the fundamental principles and laws governing a country."
  },
  {
    "subject": "Civic Education",
    "year": 2020,
    "topic": "Human Trafficking",
    "question": "Human trafficking is best described as:",
    "options": ["Voluntary migration", "Illegal movement and exploitation of persons", "Tourism activity", "Legal resettlement"],
    "correctAnswer": "Illegal movement and exploitation of persons",
    "aiExplanation": "It involves transporting individuals for forced labor, prostitution, or other exploitative purposes."
  },
  {
    "subject": "Civic Education",
    "year": 2021,
    "topic": "Environmental Issues",
    "question": "Which activity contributes most to environmental pollution?",
    "options": ["Tree planting", "Waste dumping", "Recycling", "Composting"],
    "correctAnswer": "Waste dumping",
    "aiExplanation": "Improper disposal of waste pollutes air, land, and water, harming both humans and ecosystems."
  },
  {
    "subject": "Civic Education",
    "year": 2022,
    "topic": "Security",
    "question": "Which of the following enhances community security?",
    "options": ["Neglecting suspicious activities", "Vigilante cooperation", "Ignoring communal rules", "Promoting violence"],
    "correctAnswer": "Vigilante cooperation",
    "aiExplanation": "Collaboration between residents and security groups improves surveillance and safety."
  },
  {
    "subject": "Civic Education",
    "year": 2023,
    "topic": "Conflict Resolution",
    "question": "The peaceful settlement of disputes without violence is known as:",
    "options": ["Aggression", "Conflict escalation", "Conflict resolution", "Intimidation"],
    "correctAnswer": "Conflict resolution",
    "aiExplanation": "Conflict resolution focuses on dialogue, compromise, and peaceful settlement of disagreements."
  },
  {
    "subject": "Civic Education",
    "year": 2024,
    "topic": "Government",
    "question": "The arm of government responsible for interpreting laws is the:",
    "options": ["Legislature", "Executive", "Judiciary", "Civil service"],
    "correctAnswer": "Judiciary",
    "aiExplanation": "The judiciary interprets laws and ensures justice is administered fairly."
  },
  {
    "subject": "Civic Education",
    "year": 2025,
    "topic": "National Development",
    "question": "Which of these factors is essential for national development?",
    "options": ["Political instability", "Corruption", "Effective leadership", "Social unrest"],
    "correctAnswer": "Effective leadership",
    "aiExplanation": "Strong leadership guides development policies, stability, and progress."
  },
  {
    "subject": "Civic Education",
    "year": 2020,
    "topic": "Corruption",
    "question": "Which act is commonly associated with corruption in public service?",
    "options": ["Transparency", "Bribery", "Accountability", "Integrity"],
    "correctAnswer": "Bribery",
    "aiExplanation": "Bribery involves offering or receiving unlawful benefits to influence decisions."
  },
  {
    "subject": "Civic Education",
    "year": 2021,
    "topic": "Democracy",
    "question": "What is the main feature of a democratic government?",
    "options": ["Rule by force", "Citizenship by inheritance", "Periodic elections", "Authority by divine right"],
    "correctAnswer": "Periodic elections",
    "aiExplanation": "Democratic systems allow citizens to choose leaders through free and fair elections."
  },
  {
    "subject": "Civic Education",
    "year": 2022,
    "topic": "Citizenship",
    "question": "Which of the following best describes a good citizen?",
    "options": ["Evades tax", "Obeys laws", "Encourages violence", "Destroys public property"],
    "correctAnswer": "Obeys laws",
    "aiExplanation": "Good citizens follow the laws and contribute positively to society."
  },
  {
    "subject": "Civic Education",
    "year": 2023,
    "topic": "Human Rights",
    "question": "The right to be treated fairly in legal matters is known as:",
    "options": ["Right to privacy", "Right to fair hearing", "Right to vote", "Right to education"],
    "correctAnswer": "Right to fair hearing",
    "aiExplanation": "Every citizen has the right to defend themselves in court and receive unbiased judgment."
  },
  {
    "subject": "Civic Education",
    "year": 2024,
    "topic": "National Economy",
    "question": "Which sector contributes significantly to Nigeria's national income?",
    "options": ["Fishing", "Mining (oil and gas)", "Basket weaving", "Street vending"],
    "correctAnswer": "Mining (oil and gas)",
    "aiExplanation": "Nigeria’s economy relies heavily on revenue from the oil and gas sector."
  },
  {
    "subject": "Civic Education",
    "year": 2025,
    "topic": "Values",
    "question": "Which of the following is a positive value?",
    "options": ["Fraud", "Patience", "Violence", "Dishonesty"],
    "correctAnswer": "Patience",
    "aiExplanation": "Positive values promote good character and harmonious relationships."
  },
  {
    "subject": "Civic Education",
    "year": 2020,
    "topic": "Traffic Rules",
    "question": "Which color on the traffic light instructs vehicles to stop?",
    "options": ["Green", "Amber", "Red", "Blue"],
    "correctAnswer": "Red",
    "aiExplanation": "Red light indicates a mandatory stop for road users to avoid accidents."
  },
  {
    "subject": "Civic Education",
    "year": 2021,
    "topic": "Nationalism",
    "question": "Which action demonstrates nationalism?",
    "options": ["Promoting foreign culture over local culture", "Respecting national symbols", "Destroying public property", "Evading national service"],
    "correctAnswer": "Respecting national symbols",
    "aiExplanation": "Honoring national symbols reflects loyalty and pride in one’s country."
  },
  {
    "subject": "Civic Education",
    "year": 2022,
    "topic": "Security",
    "question": "The primary duty of the Nigerian Army is to:",
    "options": ["Collect taxes", "Ensure internal policing", "Defend the country from external aggression", "Conduct elections"],
    "correctAnswer": "Defend the country from external aggression",
    "aiExplanation": "The army protects Nigeria's territorial integrity and sovereignty."
  },
  {
    "subject": "Civic Education",
    "year": 2023,
    "topic": "Leadership",
    "question": "Which characteristic is important for effective leadership?",
    "options": ["Dishonesty", "Accountability", "Laziness", "Corruption"],
    "correctAnswer": "Accountability",
    "aiExplanation": "Accountable leaders accept responsibility for their actions and decisions."
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    //await Question.deleteMany({});
    await Question.insertMany(sampleQuestions);

    console.log(`✅ Seeded ${sampleQuestions.length} questions successfully!`);
    mongoose.disconnect();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    mongoose.disconnect();
  }
}

seed();
