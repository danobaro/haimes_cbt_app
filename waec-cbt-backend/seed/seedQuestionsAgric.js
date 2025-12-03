// seedQuestions.js
const mongoose = require('mongoose');
const Question = require('../models/Question');
require('dotenv').config();

const sampleQuestions =[
  {
    "subject": "Agricultural Science",
    "year": 2020,
    "topic": "Soil Science",
    "question": "Which component of soil is responsible for holding the largest amount of water?",
    "options": ["Sand", "Clay", "Silt", "Gravel"],
    "correctAnswer": "Clay",
    "aiExplanation": "Clay particles are very small and have a large surface area, allowing them to retain more water."
  },
  {
    "subject": "Agricultural Science",
    "year": 2020,
    "topic": "Crop Production",
    "question": "Maize belongs to which of the following plant families?",
    "options": ["Leguminosae", "Solanaceae", "Gramineae", "Cruciferae"],
    "correctAnswer": "Gramineae",
    "aiExplanation": "Maize is a cereal crop and cereals belong to the grass family Gramineae."
  },
  {
    "subject": "Agricultural Science",
    "year": 2020,
    "topic": "Agricultural Economics",
    "question": "The reward for entrepreneurship in agriculture is known as:",
    "options": ["Wage", "Profit", "Interest", "Rent"],
    "correctAnswer": "Profit",
    "aiExplanation": "Entrepreneurs earn profit for organizing and managing the factors of production."
  },
  {
    "subject": "Agricultural Science",
    "year": 2020,
    "topic": "Animal Production",
    "question": "Which of the following animals is a ruminant?",
    "options": ["Pig", "Rabbit", "Goat", "Dog"],
    "correctAnswer": "Goat",
    "aiExplanation": "Ruminants such as goats have a four-chambered stomach for digesting fibrous feeds."
  },
  {
    "subject": "Agricultural Science",
    "year": 2020,
    "topic": "Crop Protection",
    "question": "The use of living organisms to control pests is known as:",
    "options": ["Cultural control", "Chemical control", "Biological control", "Mechanical control"],
    "correctAnswer": "Biological control",
    "aiExplanation": "Biological control involves using natural predators or parasites to reduce pest populations."
  },

  {
    "subject": "Agricultural Science",
    "year": 2021,
    "topic": "Farm Tools",
    "question": "Which farm tool is used for making narrow furrows for planting?",
    "options": ["Hoe", "Cutlass", "Dibber", "Rake"],
    "correctAnswer": "Dibber",
    "aiExplanation": "A dibber is used to make small holes or furrows for planting seeds and seedlings."
  },
  {
    "subject": "Agricultural Science",
    "year": 2021,
    "topic": "Soil Fertility",
    "question": "Green manure is best described as:",
    "options": ["Animal waste applied to soil", "Fresh plant material plowed into soil", "Chemical fertilizer", "Irrigation water with nutrients"],
    "correctAnswer": "Fresh plant material plowed into soil",
    "aiExplanation": "Green manure adds organic matter and nutrients by incorporating fresh leafy plants into the soil."
  },
  {
    "subject": "Agricultural Science",
    "year": 2021,
    "topic": "Livestock Nutrition",
    "question": "Which nutrient is primarily responsible for muscle development in animals?",
    "options": ["Carbohydrates", "Vitamins", "Proteins", "Fats"],
    "correctAnswer": "Proteins",
    "aiExplanation": "Proteins supply amino acids needed for growth and repair of body tissues."
  },
  {
    "subject": "Agricultural Science",
    "year": 2021,
    "topic": "Crop Production",
    "question": "The process of removing weak and diseased seedlings from a nursery bed is called:",
    "options": ["Thinning", "Transplanting", "Pruning", "Weeding"],
    "correctAnswer": "Thinning",
    "aiExplanation": "Thinning reduces competition and allows healthy seedlings to grow properly."
  },
  {
    "subject": "Agricultural Science",
    "year": 2021,
    "topic": "Agric Economics",
    "question": "A demand curve generally slopes:",
    "options": ["Upward", "Downward", "Horizontally", "Vertically"],
    "correctAnswer": "Downward",
    "aiExplanation": "Demand decreases as price increases, hence the downward slope."
  },

  {
    "subject": "Agricultural Science",
    "year": 2022,
    "topic": "Soil Conservation",
    "question": "Which method is used to control soil erosion on steep slopes?",
    "options": ["Contour ploughing", "Mulching", "Irrigation", "Fallowing"],
    "correctAnswer": "Contour ploughing",
    "aiExplanation": "Contour ploughing slows down water flow and reduces erosion on slopes."
  },
  {
    "subject": "Agricultural Science",
    "year": 2022,
    "topic": "Animal Husbandry",
    "question": "The act of removing the testicles of male livestock is called:",
    "options": ["Debeaking", "Weaning", "Castration", "Branding"],
    "correctAnswer": "Castration",
    "aiExplanation": "Castration reduces aggression and improves meat quality in male animals."
  },
  {
    "subject": "Agricultural Science",
    "year": 2022,
    "topic": "Farm Management",
    "question": "An item that lasts for more than one production cycle on a farm is classified as:",
    "options": ["Inventory", "Fixed asset", "Variable input", "Working capital"],
    "correctAnswer": "Fixed asset",
    "aiExplanation": "Fixed assets like tractors or buildings serve the farm for many years."
  },
  {
    "subject": "Agricultural Science",
    "year": 2022,
    "topic": "Crop Diseases",
    "question": "Maize streak virus is transmitted by:",
    "options": ["Termites", "Aphids", "Grasshoppers", "Leafhoppers"],
    "correctAnswer": "Leafhoppers",
    "aiExplanation": "Leafhoppers feed on maize sap and spread the Maize Streak Virus."
  },
  {
    "subject": "Agricultural Science",
    "year": 2022,
    "topic": "Soil Science",
    "question": "The proportion of sand, silt and clay in a soil is its:",
    "options": ["Structure", "Texture", "Porosity", "Fertility"],
    "correctAnswer": "Texture",
    "aiExplanation": "Soil texture describes the relative percentages of sand, silt and clay."
  },

  {
    "subject": "Agricultural Science",
    "year": 2023,
    "topic": "Irrigation",
    "question": "Which irrigation method conserves the most water?",
    "options": ["Flood irrigation", "Sprinkler irrigation", "Drip irrigation", "Furrow irrigation"],
    "correctAnswer": "Drip irrigation",
    "aiExplanation": "Drip irrigation delivers water directly to plant roots, reducing wastage."
  },
  {
    "subject": "Agricultural Science",
    "year": 2023,
    "topic": "Animal Health",
    "question": "Which organism causes anthrax in cattle?",
    "options": ["Virus", "Bacterium", "Protozoan", "Fungus"],
    "correctAnswer": "Bacterium",
    "aiExplanation": "Anthrax is caused by the bacterium Bacillus anthracis."
  },
  {
    "subject": "Agricultural Science",
    "year": 2023,
    "topic": "Crop Production",
    "question": "The practice of growing one crop species on the same piece of land season after season is called:",
    "options": ["Mixed cropping", "Crop rotation", "Monocropping", "Intercropping"],
    "correctAnswer": "Monocropping",
    "aiExplanation": "Monocropping can deplete nutrients and increase pest risks because the same crop is grown repeatedly."
  },
  {
    "subject": "Agricultural Science",
    "year": 2023,
    "topic": "Farm Power",
    "question": "Which source of farm power is renewable?",
    "options": ["Diesel engines", "Petrol engines", "Wind energy", "Generators"],
    "correctAnswer": "Wind energy",
    "aiExplanation": "Wind is a natural and renewable source of power for agricultural operations."
  },
  {
    "subject": "Agricultural Science",
    "year": 2023,
    "topic": "Agric Economics",
    "question": "The point where marginal cost equals marginal revenue indicates:",
    "options": ["Loss", "Maximum output", "Profit maximization", "Break-even only"],
    "correctAnswer": "Profit maximization",
    "aiExplanation": "Firms maximize profit when marginal cost equals marginal revenue."
  },

  {
    "subject": "Agricultural Science",
    "year": 2024,
    "topic": "Pest Control",
    "question": "Chemicals used to kill weeds are called:",
    "options": ["Insecticides", "Herbicides", "Fungicides", "Rodenticides"],
    "correctAnswer": "Herbicides",
    "aiExplanation": "Herbicides specifically target and kill weed plants."
  },
  {
    "subject": "Agricultural Science",
    "year": 2024,
    "topic": "Animal Nutrition",
    "question": "Which vitamin prevents rickets in young animals?",
    "options": ["Vitamin A", "Vitamin B1", "Vitamin C", "Vitamin D"],
    "correctAnswer": "Vitamin D",
    "aiExplanation": "Vitamin D aids calcium absorption needed for strong bones."
  },
  {
    "subject": "Agricultural Science",
    "year": 2024,
    "topic": "Soil Science",
    "question": "Loamy soil is considered ideal for farming because it:",
    "options": ["Has only sand and clay", "Is nutrient poor", "Has balanced sand, silt and clay", "Is always waterlogged"],
    "correctAnswer": "Has balanced sand, silt and clay",
    "aiExplanation": "Loam combines good drainage, aeration, and water retention."
  },
  {
    "subject": "Agricultural Science",
    "year": 2024,
    "topic": "Crop Protection",
    "question": "Which pest feeds on stored grains?",
    "options": ["Armyworm", "Weevil", "Cutworm", "Aphid"],
    "correctAnswer": "Weevil",
    "aiExplanation": "Weevils bore into stored grains causing major post-harvest losses."
  },
  {
    "subject": "Agricultural Science",
    "year": 2024,
    "topic": "Livestock Management",
    "question": "Which system allows animals to graze freely on large areas of land?",
    "options": ["Intensive system", "Semi-intensive system", "Extensive system", "Zero grazing"],
    "correctAnswer": "Extensive system",
    "aiExplanation": "Extensive systems rely on natural vegetation and require large grazing fields."
  },

  {
    "subject": "Agricultural Science",
    "year": 2025,
    "topic": "Crop Production",
    "question": "The removal of male flowers from maize to prevent self-pollination is called:",
    "options": ["Thinning", "Detasseling", "Debranching", "Dehusking"],
    "correctAnswer": "Detasseling",
    "aiExplanation": "Detasseling prevents self-pollination and is used in hybrid seed production."
  },
  {
    "subject": "Agricultural Science",
    "year": 2025,
    "topic": "Agric Economics",
    "question": "The point where total cost equals total revenue is the:",
    "options": ["Loss point", "Break-even point", "Profit point", "Selling point"],
    "correctAnswer": "Break-even point",
    "aiExplanation": "Break-even occurs when the farmer makes no profit and no loss."
  },
  {
    "subject": "Agricultural Science",
    "year": 2025,
    "topic": "Soil Conservation",
    "question": "Planting trees to protect soil from erosion is known as:",
    "options": ["Afforestation", "Overgrazing", "Land clearing", "Scalping"],
    "correctAnswer": "Afforestation",
    "aiExplanation": "Trees reduce erosion by shielding soil and holding it together with their roots."
  },
  {
    "subject": "Agricultural Science",
    "year": 2025,
    "topic": "Animal Production",
    "question": "Which class of animals has a single stomach?",
    "options": ["Ruminants", "Pseudo-ruminants", "Monogastrics", "Polygastrics"],
    "correctAnswer": "Monogastrics",
    "aiExplanation": "Monogastrics like pigs and poultry have one stomach chamber."
  },
  {
    "subject": "Agricultural Science",
    "year": 2025,
    "topic": "Farm Structures",
    "question": "A building used for storing hay and grains is called a:",
    "options": ["Kraal", "Barn", "Silo", "Stable"],
    "correctAnswer": "Barn",
    "aiExplanation": "Barns store hay, straw, and sometimes livestock."
  },

  {
    "subject": "Agricultural Science",
    "year": 2020,
    "topic": "Farm Records",
    "question": "Which farm record shows daily activities performed on the farm?",
    "options": ["Inventory record", "Input record", "Farm diary", "Sales record"],
    "correctAnswer": "Farm diary",
    "aiExplanation": "A farm diary records day-to-day operations for planning and evaluation."
  },
  {
    "subject": "Agricultural Science",
    "year": 2021,
    "topic": "Pasture Management",
    "question": "The deliberate planting of grasses and legumes for livestock feeding is called:",
    "options": ["Grazing", "Pasture establishment", "Fallowing", "Deforestation"],
    "correctAnswer": "Pasture establishment",
    "aiExplanation": "Pasture establishment ensures quality forage for livestock production."
  },
  {
    "subject": "Agricultural Science",
    "year": 2022,
    "topic": "Crop Physiology",
    "question": "The movement of water through a plant from roots to leaves is known as:",
    "options": ["Osmosis", "Diffusion", "Transpiration stream", "Aeration"],
    "correctAnswer": "Transpiration stream",
    "aiExplanation": "Water moves upward through xylem due to transpiration pull."
  },
  {
    "subject": "Agricultural Science",
    "year": 2023,
    "topic": "Environmental Pollution",
    "question": "Oil spillage primarily affects:",
    "options": ["Forest soil only", "Aquatic life", "Livestock sheds", "Crop roots only"],
    "correctAnswer": "Aquatic life",
    "aiExplanation": "Oil spills reduce oxygen levels and destroy aquatic organisms."
  },
  {
    "subject": "Agricultural Science",
    "year": 2024,
    "topic": "Agric Engineering",
    "question": "A device used to separate grains from chaff is:",
    "options": ["Plough", "Harvester", "Winnower", "Ridger"],
    "correctAnswer": "Winnower",
    "aiExplanation": "Winnowing removes light chaff from heavier grains."
  },

  {
    "subject": "Agricultural Science",
    "year": 2025,
    "topic": "Animal Reproduction",
    "question": "The period between fertilization and birth in animals is called:",
    "options": ["Weaning", "Gestation", "Parturition", "Ovulation"],
    "correctAnswer": "Gestation",
    "aiExplanation": "Gestation is the pregnancy period during which the fetus develops."
  }
]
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
