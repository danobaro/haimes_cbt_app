// seedQuestions.js
const mongoose = require('mongoose');
const Question = require('../models/Question');
require('dotenv').config();

const sampleQuestions = [
  // ==========================================================
  // SECTION 1: Ecology and Environment (Q1 to Q20)
  // ==========================================================
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Ecology (Trophic Levels)",
    "question": "In a food chain, plants are classified as:",
    "options": ["Tertiary consumers", "Primary consumers", "Producers", "Decomposers"],
    "correctAnswer": "Producers",
    "aiExplanation": "Producers (autotrophs) are organisms that synthesize their own food, usually through photosynthesis, forming the base of every food chain."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Pollution",
    "question": "The major cause of acid rain is the release of oxides of **_____** and **_____** into the atmosphere.",
    "options": ["Carbon and Sulfur", "Sulfur and Nitrogen", "Nitrogen and Carbon", "Oxygen and Hydrogen"],
    "correctAnswer": "Sulfur and Nitrogen",
    "aiExplanation": "Sulfur dioxide ({SO}_2) and nitrogen oxides ({NO}_x), primarily from industrial and vehicular exhaust, dissolve in rainwater to form sulfuric and nitric acids."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Population Density",
    "question": "The number of individuals of a species per unit area of a habitat is defined as its:",
    "options": ["Population size", "Population density", "Population distribution", "Carrying capacity"],
    "correctAnswer": "Population density",
    "aiExplanation": "Population density is a measure of the number of organisms in a particular area, calculated as {Number of Individuals} / {Area}."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Conservation",
    "question": "The establishment of game reserves and national parks is a strategy for:",
    "options": ["Ex-situ conservation", "In-situ conservation", "Afforestation", "Erosion control"],
    "correctAnswer": "In-situ conservation",
    "aiExplanation": "In-situ conservation is the protection of species in their natural habitat, which is the primary role of national parks and game reserves."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Biotic Factors",
    "question": "Which of the following is a biotic factor in an ecosystem?",
    "options": ["Rainfall", "Temperature", "Predators", "Soil {pH}"],
    "correctAnswer": "Predators",
    "aiExplanation": "Biotic factors are living components of an ecosystem. Predators, herbivores, and decomposers are biotic; the others are abiotic (non-living)."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Water Cycle",
    "question": "The process by which plants lose water vapor to the atmosphere is called:",
    "options": ["Evaporation", "Condensation", "Transpiration", "Precipitation"],
    "correctAnswer": "Transpiration",
    "aiExplanation": "Transpiration is the passive movement of water through a plant and its evaporation from aerial parts, such as leaves, stems, and flowers."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Nutrient Cycling",
    "question": "The main organisms responsible for converting atmospheric nitrogen into usable nitrates in the soil are:",
    "options": ["Denitrifying bacteria", "Nitrifying bacteria", "Nitrogen-fixing bacteria", "Fungi"],
    "correctAnswer": "Nitrogen-fixing bacteria",
    "aiExplanation": "Nitrogen-fixing bacteria (e.g., *Rhizobium* in legume root nodules) convert gaseous nitrogen ({N}_2) into ammonia, which is then converted to nitrites and nitrates by nitrifying bacteria."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Ecosystem Organization",
    "question": "A community and its non-living environment interacting as a system is called a(n):",
    "options": ["Habitat", "Population", "Ecosystem", "Biome"],
    "correctAnswer": "Ecosystem",
    "aiExplanation": "An ecosystem is defined by the interaction between the biotic (living) community and the abiotic (non-living) environment."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Succession",
    "question": "The first group of organisms (pioneer species) to colonize a bare rock surface typically consists of:",
    "options": ["Grasses", "Shrubs", "Trees", "Lichens and Mosses"],
    "correctAnswer": "Lichens and Mosses",
    "aiExplanation": "Lichens and mosses are pioneer species in primary succession, as they can live on bare rock and initiate the process of soil formation."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Adaptation",
    "question": "Xerophytes are plants adapted to survive in areas with limited:",
    "options": ["Light", "Water", "Nutrients", "Oxygen"],
    "correctAnswer": "Water",
    "aiExplanation": "Xerophytes (like cacti) are adapted to arid conditions (deserts or dry regions) and have features to minimize water loss (e.g., thick cuticles, reduced leaves)."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Decomposition",
    "question": "Organisms that feed on dead organic matter are specifically referred to as:",
    "options": ["Parasites", "Decomposers/Saprotrophs", "Omnivores", "Herbivores"],
    "correctAnswer": "Decomposers/Saprotrophs",
    "aiExplanation": "Saprotrophs (mostly bacteria and fungi) break down dead or decaying organic matter, recycling nutrients back into the ecosystem."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Pest Control",
    "question": "The use of natural enemies to control the population of pests is known as:",
    "options": ["Chemical control", "Biological control", "Cultural control", "Genetic engineering"],
    "correctAnswer": "Biological control",
    "aiExplanation": "Biological control involves introducing or encouraging predators, parasites, or pathogens to reduce the population of a pest species."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Habitat Types",
    "question": "A habitat characterized by flowing freshwater, such as a river or stream, is classified as:",
    "options": ["Lentic", "Marine", "Estuarine", "Lotic"],
    "correctAnswer": "Lotic",
    "aiExplanation": "Lotic habitats are flowing water bodies (rivers, streams), while Lentic habitats are stationary water bodies (lakes, ponds)."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Nitrogen Cycle",
    "question": "In the nitrogen cycle, the process of converting ammonia to nitrites and then to nitrates is called:",
    "options": ["Denitrification", "Ammonification", "Nitrification", "Nitrogen fixation"],
    "correctAnswer": "Nitrification",
    "aiExplanation": "Nitrification is a two-step process carried out by nitrifying bacteria (like *Nitrosomonas* and *Nitrobacter*) that oxidizes ammonia to nitrites and nitrates."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Food Web",
    "question": "What is the key difference between a food chain and a food web?",
    "options": [
      "A food chain is aquatic, a food web is terrestrial.",
      "A food chain is a single path, a food web is a network of interconnected chains.",
      "A food chain shows energy flow, a food web shows nutrient flow.",
      "A food web contains only producers and consumers."
    ],
    "correctAnswer": "A food chain is a single path, a food web is a network of interconnected chains.",
    "aiExplanation": "A food chain is a simple, linear model of energy transfer; a food web is a complex, more realistic model showing multiple feeding relationships."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Conservation",
    "question": "What is the primary danger posed by habitat fragmentation?",
    "options": [
      "Increased soil {pH}",
      "Increased biodiversity",
      "Decreased population size and genetic diversity",
      "Increased water pollution"
    ],
    "correctAnswer": "Decreased population size and genetic diversity",
    "aiExplanation": "Fragmentation isolates populations, making them smaller and more susceptible to inbreeding and extinction due to reduced genetic flow."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Greenhouse Effect",
    "question": "The primary greenhouse gas that contributes to global warming is:",
    "options": ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen sulfide"],
    "correctAnswer": "Carbon dioxide",
    "aiExplanation": "Carbon dioxide ({CO}_2), released mainly through burning fossil fuels, is the most significant anthropogenic greenhouse gas trapping heat in the atmosphere."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Parasitism",
    "question": "Which of the following describes the relationship between a tapeworm and a human host?",
    "options": ["Mutualism", "Commensalism", "Parasitism", "Symbiosis"],
    "correctAnswer": "Parasitism",
    "aiExplanation": "Parasitism is a relationship where one organism (the parasite, e.g., tapeworm) benefits at the expense of another (the host, e.g., human)."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Pollution",
    "question": "Eutrophication in a body of water is primarily caused by an excess of:",
    "options": ["Oxygen and {CO}_2", "Heavy metals and oil", "Nitrates and phosphates", "Sulphur and chlorine"],
    "correctAnswer": "Nitrates and phosphates",
    "aiExplanation": "Eutrophication is caused by nutrient pollution (nitrates and phosphates) leading to excessive growth of algae, which then die and deplete oxygen when decomposed."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Carbon Cycle",
    "question": "The main process by which carbon is removed from the atmosphere and incorporated into the biotic component of an ecosystem is:",
    "options": ["Respiration", "Combustion", "Decomposition", "Photosynthesis"],
    "correctAnswer": "Photosynthesis",
    "aiExplanation": "Photosynthesis uses atmospheric {CO}_2 to synthesize organic compounds, effectively locking carbon into the biomass of producers."
  },

  // ==========================================================
  // SECTION 2: Cell and General Biology (Q21 to Q40)
  // ==========================================================
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Cell Structure",
    "question": "Which cell organelle is primarily responsible for the synthesis of proteins?",
    "options": ["Mitochondrion", "Ribosome", "Lysosome", "Golgi apparatus"],
    "correctAnswer": "Ribosome",
    "aiExplanation": "Ribosomes are the sites of protein synthesis (translation) in both prokaryotic and eukaryotic cells."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Transport (Osmosis)",
    "question": "A cell placed in a hypotonic solution will likely:",
    "options": ["Shrink", "Swell and burst", "Remain unchanged", "Lose salts rapidly"],
    "correctAnswer": "Swell and burst",
    "aiExplanation": "A hypotonic solution has a lower solute concentration than the cell's cytoplasm. Water moves into the cell by osmosis, causing it to swell and potentially lyse (burst)."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Enzymes",
    "question": "Enzymes are generally described as biological catalysts because they:",
    "options": [
      "Are used up in reactions.",
      "Increase the yield of products.",
      "Slow down reaction rates.",
      "Speed up reactions without being consumed."
    ],
    "correctAnswer": "Speed up reactions without being consumed.",
    "aiExplanation": "Catalysts increase the rate of a chemical reaction by lowering the activation energy, and they remain chemically unchanged after the reaction."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Photosynthesis",
    "question": "The essential requirement for the light-dependent stage of photosynthesis to occur is:",
    "options": ["{CO}_2", "Glucose", "Light energy", "Oxygen"],
    "correctAnswer": "Light energy",
    "aiExplanation": "The light-dependent stage uses light energy to convert {ADP} and {NADP}^+ into energy-carrying molecules ({ATP} and {NADPH})."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Microscope",
    "question": "The total magnification of a microscope with a 10{x} eyepiece and a 40{x} objective lens is:",
    "options": ["40{x}", "50{x}", "400{x}", "100{x}"],
    "correctAnswer": "400{x}",
    "aiExplanation": "Total Magnification = Eyepiece Magnification times Objective Lens Magnification. 10{x} times 40{x} = 400{x}."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Cell Division (Mitosis)",
    "question": "Which of these processes is the primary function of mitosis?",
    "options": ["Production of gametes", "Reduction of chromosome number", "Growth and repair of tissues", "Genetic variation"],
    "correctAnswer": "Growth and repair of tissues",
    "aiExplanation": "Mitosis produces two genetically identical diploid cells, essential for growth, asexual reproduction, and repair of damaged tissues."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Classification (Kingdoms)",
    "question": "Which kingdom consists mainly of unicellular eukaryotes like amoeba and paramecium?",
    "options": ["Monera", "Fungi", "Plantae", "Protista"],
    "correctAnswer": "Protista",
    "aiExplanation": "Kingdom Protista is a diverse group that includes mostly single-celled eukaryotes that do not fit into the other eukaryotic kingdoms (Fungi, Plantae, Animalia)."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Food Substances (Test)",
    "question": "The reagent used to test for the presence of starch in a food sample is:",
    "options": ["Benedict's solution", "Sudan {III} stain", "Iodine solution", "Biuret solution"],
    "correctAnswer": "Iodine solution",
    "aiExplanation": "Iodine solution turns blue-black in the presence of starch. Benedict's tests for reducing sugars; Sudan {III} for lipids; Biuret for proteins."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Cell Membrane",
    "question": "The 'fluid mosaic model' describes the structure of the:",
    "options": ["Nucleus", "Cell wall", "Cell membrane", "Chloroplast"],
    "correctAnswer": "Cell membrane",
    "aiExplanation": "The fluid mosaic model describes the cell membrane as a flexible phospholipid bilayer with proteins embedded in it, allowing for movement."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Water (Properties)",
    "question": "The property of water that allows insects like water striders to walk on its surface is:",
    "options": ["Viscosity", "Capillarity", "Surface tension", "Specific heat capacity"],
    "correctAnswer": "Surface tension",
    "aiExplanation": "Surface tension results from the cohesive forces between water molecules, creating a 'skin' at the surface strong enough to support light objects."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Heterotrophic Nutrition",
    "question": "Saprotrophic organisms are essential in the ecosystem because they:",
    "options": [
      "Produce food for primary consumers.",
      "Convert light energy to chemical energy.",
      "Recycle nutrients by decomposition.",
      "Fix atmospheric nitrogen."
    ],
    "correctAnswer": "Recycle nutrients by decomposition.",
    "aiExplanation": "Saprotrophs (decomposers) break down dead organic matter, making essential inorganic nutrients available for producers."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Cell Organelles",
    "question": "The primary role of the vacuole in a plant cell is:",
    "options": ["Energy production", "Protein synthesis", "Storage and maintaining turgor pressure", "Cell division"],
    "correctAnswer": "Storage and maintaining turgor pressure",
    "aiExplanation": "The large central vacuole stores water, waste, and nutrients, and its pressure against the cell wall (turgor) maintains the cell's rigid shape."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Movement across Membrane",
    "question": "The movement of molecules from a region of lower concentration to a region of higher concentration, requiring energy, is called:",
    "options": ["Osmosis", "Diffusion", "Active transport", "Plasmolysis"],
    "correctAnswer": "Active transport",
    "aiExplanation": "Active transport is the movement against the concentration gradient (from low to high concentration) and requires metabolic energy ({ATP}). Diffusion and osmosis are passive processes."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Respiration",
    "question": "The largest amount of energy ({ATP}) from the breakdown of glucose is released during:",
    "options": ["Glycolysis", "Kreb's cycle", "Electron transport chain", "Fermentation"],
    "correctAnswer": "Electron transport chain",
    "aiExplanation": "The Electron Transport Chain (oxidative phosphorylation) yields the majority of the {ATP} (about 32-34 molecules) produced during aerobic respiration."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Virus",
    "question": "A virus is classified as non-living when outside a host cell because it lacks:",
    "options": ["Genetic material ({DNA} or {RNA})", "A protein coat", "The ability to reproduce independently", "Cell wall"],
    "correctAnswer": "The ability to reproduce independently",
    "aiExplanation": "Viruses are obligate intracellular parasites; they cannot carry out metabolic processes or reproduce without the machinery of a living host cell."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Enzyme Action",
    "question": "The specific region of an enzyme that binds to the substrate is called the:",
    "options": ["Co-factor site", "Inhibitor site", "Active site", "Catalytic site"],
    "correctAnswer": "Active site",
    "aiExplanation": "The active site is the pocket on the enzyme molecule where the specific substrate fits, forming the enzyme-substrate complex (lock-and-key model)."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Chemical Composition",
    "question": "Which of these is a polysaccharide that provides structural support in plants?",
    "options": ["Glucose", "Starch", "Glycogen", "Cellulose"],
    "correctAnswer": "Cellulose",
    "aiExplanation": "Cellulose is a complex carbohydrate that forms the main structural component of the plant cell wall. Starch and glycogen are energy storage polysaccharides."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Microorganisms",
    "question": "Penicillin, a common antibiotic, is derived from a type of:",
    "options": ["Bacterium", "Alga", "Virus", "Fungus"],
    "correctAnswer": "Fungus",
    "aiExplanation": "The antibiotic penicillin is produced naturally by the mould *Penicillium rubens* (a fungus)."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Energy Source",
    "question": "In living organisms, the immediate source of energy for most cellular activities is:",
    "options": ["Fats", "Glucose", "Adenosine triphosphate ({ATP})", "Starch"],
    "correctAnswer": "Adenosine triphosphate ({ATP})",
    "aiExplanation": "{ATP} is the primary energy currency of the cell. Glucose, fats, and starch are used to synthesize {ATP} through cellular respiration."
  },

  // ==========================================================
  // SECTION 3: Plant and Animal Physiology (Q41 to Q80)
  // ==========================================================
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Plant Nutrition",
    "question": "The major function of the xylem tissue in a plant is the transport of:",
    "options": ["Manufactured food", "Hormones", "Water and mineral salts", "Gaseous substances"],
    "correctAnswer": "Water and mineral salts",
    "aiExplanation": "Xylem vessels transport water and dissolved minerals from the roots up to the rest of the plant. Phloem transports manufactured food (sugars)."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Circulatory System",
    "question": "Which component of blood is responsible for clotting?",
    "options": ["Red blood cells", "White blood cells", "Plasma", "Platelets"],
    "correctAnswer": "Platelets",
    "aiExplanation": "Platelets (thrombocytes) are cell fragments that initiate blood clotting to prevent excessive blood loss."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Reproduction (Hormones)",
    "question": "The hormone responsible for stimulating ovulation in the female reproductive cycle is:",
    "options": ["Estrogen", "Progesterone", "Luteinizing hormone ({LH})", "Follicle-stimulating hormone ({FSH})"],
    "correctAnswer": "Luteinizing hormone ({LH})",
    "aiExplanation": "A surge in {LH} released by the pituitary gland triggers ovulation (the release of the mature egg) at the midpoint of the menstrual cycle."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Digestion",
    "question": "Which enzyme acts on starch in the mouth and small intestine?",
    "options": ["Lipase", "Pepsin", "Amylase", "Maltase"],
    "correctAnswer": "Amylase",
    "aiExplanation": "Amylase (salivary and pancreatic) breaks down starch into smaller sugar molecules (maltose)."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Nervous System",
    "question": "A reflex action is a rapid, involuntary response initiated at the:",
    "options": ["Cerebrum", "Cerebellum", "Spinal cord", "Medulla oblongata"],
    "correctAnswer": "Spinal cord",
    "aiExplanation": "Simple reflex actions (like quickly withdrawing a hand from heat) bypass the brain and are coordinated entirely within the spinal cord."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Gaseous Exchange",
    "question": "In man, the process of breathing out (exhalation) involves the diaphragm:",
    "options": ["Contracting and flattening", "Relaxing and becoming dome-shaped", "Remaining stationary", "Contracting and moving down"],
    "correctAnswer": "Relaxing and becoming dome-shaped",
    "aiExplanation": "During exhalation, the diaphragm relaxes and moves up (dome-shaped), and the intercostal muscles relax, decreasing chest volume and forcing air out."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Circulatory System (Heart)",
    "question": "The chamber of the heart that pumps oxygenated blood to the rest of the body is the:",
    "options": ["Right atrium", "Left atrium", "Right ventricle", "Left ventricle"],
    "correctAnswer": "Left ventricle",
    "aiExplanation": "The left ventricle receives oxygenated blood from the left atrium and pumps it forcefully into the aorta for systemic circulation. "
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Plant Transport",
    "question": "Translocation in plants is the movement of sugars primarily through the:",
    "options": ["Epidermis", "Cortex", "Xylem", "Phloem"],
    "correctAnswer": "Phloem",
    "aiExplanation": "Phloem tissue is responsible for translocating organic solutes (sugars, mainly sucrose) from the leaves (source) to other parts (sinks)."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Immunity",
    "question": "The type of immunity acquired after an individual recovers from an infectious disease is:",
    "options": ["Artificial active immunity", "Natural passive immunity", "Artificial passive immunity", "Natural active immunity"],
    "correctAnswer": "Natural active immunity",
    "aiExplanation": "Natural active immunity is gained when the body mounts its own immune response and develops memory cells after a natural infection."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Sense Organs (Eye)",
    "question": "The part of the eye that contains light-sensitive cells (rods and cones) is the:",
    "options": ["Cornea", "Lens", "Retina", "Iris"],
    "correctAnswer": "Retina",
    "aiExplanation": "The retina is the innermost layer at the back of the eye that contains photoreceptor cells (rods for dim light, cones for color) that convert light into nerve signals."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Skeletal System",
    "question": "The tough, fibrous tissue that connects bone to bone at a joint is called a:",
    "options": ["Tendon", "Cartilage", "Ligament", "Muscle"],
    "correctAnswer": "Ligament",
    "aiExplanation": "Ligaments connect bones to bones, stabilizing joints. Tendons connect muscles to bones."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Nutrition (Vitamins)",
    "question": "A deficiency of Vitamin {D} in children leads to the condition known as:",
    "options": ["Scurvy", "Pellagra", "Rickets", "Beriberi"],
    "correctAnswer": "Rickets",
    "aiExplanation": "Vitamin {D} is crucial for calcium absorption. Its deficiency in children causes Rickets (soft and weak bones)."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Homeostasis (Blood Sugar)",
    "question": "When blood sugar level is too high, the pancreas releases the hormone:",
    "options": ["Thyroxine", "Adrenaline", "Insulin", "Glucagon"],
    "correctAnswer": "Insulin",
    "aiExplanation": "Insulin is released by the beta cells of the pancreas to lower high blood glucose levels by promoting glucose uptake by cells and storage as glycogen."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Reproduction (Asexual)",
    "question": "Asexual reproduction resulting from the outgrowth of a part of a cell or body organism, as seen in yeast, is called:",
    "options": ["Binary fission", "Fragmentation", "Sporulation", "Budding"],
    "correctAnswer": "Budding",
    "aiExplanation": "Budding involves a new organism developing from an outgrowth or bud due to cell division at one particular site, common in yeast and hydra."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Plant Growth",
    "question": "The growth movement of a plant part in response to gravity is termed:",
    "options": ["Hydrotropism", "Phototropism", "Thigmotropism", "Geotropism"],
    "correctAnswer": "Geotropism",
    "aiExplanation": "Geotropism (or Gravitropism) is a plant's growth response to the force of gravity (roots show positive geotropism; shoots show negative geotropism)."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Respiration",
    "question": "In man, the primary gaseous exchange occurs in the:",
    "options": ["Trachea", "Bronchi", "Bronchioles", "Alveoli"],
    "correctAnswer": "Alveoli",
    "aiExplanation": "Alveoli are tiny air sacs in the lungs where oxygen diffuses into the blood and carbon dioxide diffuses out."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Excretion (Urine Composition)",
    "question": "Which of these substances is normally NOT found in the urine of a healthy person?",
    "options": ["Urea", "Water", "Salts", "Glucose"],
    "correctAnswer": "Glucose",
    "aiExplanation": "In a healthy person, all glucose filtered by the kidneys is completely reabsorbed back into the blood. Its presence in urine (glycosuria) indicates a potential problem like diabetes."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Photosynthesis (Limiting Factors)",
    "question": "The concept that the rate of photosynthesis is limited by the factor that is nearest to its minimum required value is known as the Law of:",
    "options": ["Limiting resources", "Photosynthetic efficiency", "Minimum", "Optimum conditions"],
    "correctAnswer": "Minimum",
    "aiExplanation": "Blackman's Law of Limiting Factors states that when a process depends on several factors, its rate is limited by the pace of the slowest factor."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Circulatory System",
    "question": "The blood vessel that carries deoxygenated blood from the heart to the lungs is the:",
    "options": ["Aorta", "Pulmonary artery", "Vena cava", "Pulmonary vein"],
    "correctAnswer": "Pulmonary artery",
    "aiExplanation": "The pulmonary artery is unique: it carries deoxygenated blood from the right ventricle of the heart to the lungs for oxygenation."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Sense Organs (Ear)",
    "question": "The semicircular canals in the inner ear are primarily responsible for:",
    "options": ["Hearing sounds", "Detecting pitch", "Maintaining balance", "Magnifying sound waves"],
    "correctAnswer": "Maintaining balance",
    "aiExplanation": "The semicircular canals are part of the vestibular system, which detects rotational movement and helps the body maintain equilibrium and balance."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Locomotion (Muscle)",
    "question": "Muscles are attached to bones by tough, inelastic cords known as:",
    "options": ["Ligaments", "Cartilage", "Fascia", "Tendons"],
    "correctAnswer": "Tendons",
    "aiExplanation": "Tendons connect skeletal muscles to bones, enabling the movement of the skeleton when muscles contract."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Reproduction (Gametogenesis)",
    "question": "The production of sperms in male mammals occurs in the:",
    "options": ["Prostate gland", "Seminal vesicle", "Epididymis", "Testes"],
    "correctAnswer": "Testes",
    "aiExplanation": "Spermatogenesis (sperm production) occurs in the seminiferous tubules located within the testes."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Immunity",
    "question": "The blood cells primarily involved in defending the body against disease are the:",
    "options": ["Platelets", "Red blood cells", "White blood cells (Leukocytes)", "Phagocytes only"],
    "correctAnswer": "White blood cells (Leukocytes)",
    "aiExplanation": "Leukocytes, or white blood cells, are the components of the immune system responsible for recognizing and neutralizing pathogens."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Hormones",
    "question": "Hormones are chemical messengers transported in the body via the:",
    "options": ["Nervous system", "Lymphatic system", "Digestive system", "Bloodstream"],
    "correctAnswer": "Bloodstream",
    "aiExplanation": "Hormones are secreted by endocrine glands directly into the bloodstream, which transports them to target organs."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Gaseous Exchange",
    "question": "In terrestrial insects, gaseous exchange occurs through a network of tubes called:",
    "options": ["Gill filaments", "Spiracles", "Tracheoles", "Alveoli"],
    "correctAnswer": "Tracheoles",
    "aiExplanation": "Insects use a system of tracheal tubes that branch into fine tracheoles, which deliver oxygen directly to tissues. Air enters through external openings called spiracles."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Coordination",
    "question": "The nervous system and the endocrine system are the two major systems responsible for:",
    "options": ["Digestion", "Excretion", "Locomotion", "Coordination and Homeostasis"],
    "correctAnswer": "Coordination and Homeostasis",
    "aiExplanation": "These two systems work together (neuro-hormonal control) to coordinate the body's activities and maintain a stable internal environment (homeostasis)."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Plant Structure",
    "question": "Secondary growth (increase in girth) in dicot stems is due to the activity of the:",
    "options": ["Apical meristem", "Vascular cambium", "Phloem parenchyma", "Xylem vessels"],
    "correctAnswer": "Vascular cambium",
    "aiExplanation": "The vascular cambium is the lateral meristem that produces secondary xylem (wood) and secondary phloem, leading to an increase in stem diameter."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Reproduction (Seed)",
    "question": "The structure in a flowering plant that develops into the fruit is the:",
    "options": ["Ovule", "Style", "Ovary", "Stamen"],
    "correctAnswer": "Ovary",
    "aiExplanation": "After fertilization, the ovule develops into the seed, and the entire ovary usually develops into the fruit."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Bones",
    "question": "The main component of the mineral matrix of bones and teeth is:",
    "options": ["Iron phosphate", "Sodium chloride", "Calcium phosphate", "Potassium chloride"],
    "correctAnswer": "Calcium phosphate",
    "aiExplanation": "Bones are primarily composed of a protein matrix (collagen) hardened by mineral salts, mainly calcium phosphate ({Ca}_3({PO}_4)_2) and calcium carbonate."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Tissues",
    "question": "Epithelial tissues are mainly involved in which function?",
    "options": ["Contraction and movement", "Support and transport", "Covering, lining, and protection", "Coordination and response"],
    "correctAnswer": "Covering, lining, and protection",
    "aiExplanation": "Epithelial tissues form the covering of all body surfaces (skin), line body cavities and hollow organs, and are the major tissue in glands."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Skin",
    "question": "The skin functions as an excretory organ by releasing **_____** through sweat.",
    "options": ["Uric acid and water", "Urea and excess salts", "Glucose and amino acids", "Bile pigments and fatty acids"],
    "correctAnswer": "Urea and excess salts",
    "aiExplanation": "Sweat primarily consists of water, but it also contains trace amounts of metabolic waste, notably urea and excess mineral salts."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Plant Hormones",
    "question": "Which plant hormone is primarily responsible for cell elongation and phototropism?",
    "options": ["Cytokinins", "Gibberellins", "Abscisic acid", "Auxins"],
    "correctAnswer": "Auxins",
    "aiExplanation": "Auxins (e.g., {IAA}) are responsible for apical dominance, cell elongation, and differential growth that causes shoots to bend towards light (phototropism)."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Nutrition (Dental)",
    "question": "The tooth specialized for tearing food in carnivorous mammals is the:",
    "options": ["Incisor", "Canine", "Premolar", "Molar"],
    "correctAnswer": "Canine",
    "aiExplanation": "Canines are long, pointed teeth used for piercing and tearing flesh, most prominent in carnivores."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Immunity (Vaccine)",
    "question": "A vaccine provides protection against a disease by stimulating the body to produce:",
    "options": ["New blood cells", "Antibiotics", "Antigens", "Antibodies"],
    "correctAnswer": "Antibodies",
    "aiExplanation": "Vaccines introduce weakened or harmless forms of a pathogen ({antigens}), prompting the immune system to generate specific {antibodies} and memory cells for future defense."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Digestion (Liver)",
    "question": "Which of these functions is performed by the liver in digestion?",
    "options": [
      "Secreting hydrochloric acid",
      "Producing bile for fat emulsification",
      "Storing digested amino acids",
      "Absorbing water and mineral salts"
    ],
    "correctAnswer": "Producing bile for fat emulsification",
    "aiExplanation": "The liver produces bile, which is stored in the gall bladder and released into the small intestine to emulsify fats, aiding lipase action."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Homeostasis",
    "question": "The maintenance of a constant internal body temperature in warm-blooded animals is called:",
    "options": ["Osmoregulation", "Excretion", "Thermoregulation", "Ectothermy"],
    "correctAnswer": "Thermoregulation",
    "aiExplanation": "Thermoregulation is the process that allows the body to maintain its core internal temperature within a narrow range, characteristic of endotherms (warm-blooded animals)."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Nervous System (Neuron)",
    "question": "The part of a neuron that transmits nerve impulses away from the cell body is the:",
    "options": ["Dendrite", "Axon", "Synapse", "Myelin sheath"],
    "correctAnswer": "Axon",
    "aiExplanation": "Dendrites receive impulses and transmit them *towards* the cell body; the {axon} transmits impulses *away* from the cell body to other neurons or effectors."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Circulatory System",
    "question": "The lymphatic system plays a major role in:",
    "options": [
      "Transport of oxygen only",
      "Gaseous exchange in the lungs",
      "Immune response and fat transport",
      "Filtering blood of toxins"
    ],
    "correctAnswer": "Immune response and fat transport",
    "aiExplanation": "The lymphatic system collects tissue fluid, houses white blood cells (immune function), and absorbs and transports fats (as chylomicrons) from the small intestine."
  },

  // ==========================================================
  // SECTION 4: Genetics and Evolution (Q81 to Q100)
  // ==========================================================
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Genetics (Alleles)",
    "question": "Alternative forms of a gene occupying the same position on homologous chromosomes are called:",
    "options": ["Chromatids", "Loci", "Alleles", "Genotypes"],
    "correctAnswer": "Alleles",
    "aiExplanation": "Alleles are different versions of a gene (e.g., the gene for eye color may have an allele for blue and an allele for brown) found at the same locus."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Heredity (Monohybrid)",
    "question": "In a monohybrid cross between two heterozygotes ({Tt} times {Tt}), what is the expected ratio of the genotype?",
    "options": ["3:1", "1:2:1", "1:1", "9:3:3:1"],
    "correctAnswer": "1:2:1",
    "aiExplanation": "The genotypic ratio is {TT}: {Tt}: {tt}, which is 1 { homozygous dominant} : 2 { heterozygous} : 1 { homozygous recessive}."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Sex-linked Traits",
    "question": "Haemophilia and color blindness are examples of traits that are:",
    "options": ["Autosomal dominant", "Recessive", "Sex-linked", "Non-hereditary"],
    "correctAnswer": "Sex-linked",
    "aiExplanation": "These conditions are caused by recessive alleles located on the {X} chromosome, making them sex-linked traits that affect males more frequently."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Evolution (Lamarckism)",
    "question": "The theory of evolution based on the inheritance of acquired characteristics was proposed by:",
    "options": ["Charles Darwin", "Gregor Mendel", "Alfred Wallace", "Jean-Baptiste Lamarck"],
    "correctAnswer": "Jean-Baptiste Lamarck",
    "aiExplanation": "Lamarckism (1809) proposed that traits acquired by an organism during its lifetime can be inherited by its offspring. This contrasts with Darwin's theory of Natural Selection."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Meiosis",
    "question": "Which of the following processes occurs only during meiosis and contributes significantly to genetic variation?",
    "options": ["Duplication of {DNA}", "Cytokinesis", "Crossing over", "Attachment of spindle fibers"],
    "correctAnswer": "Crossing over",
    "aiExplanation": "Crossing over, the exchange of genetic material between homologous chromosomes during prophase {I} of meiosis, creates new combinations of alleles, ensuring genetic diversity."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Variation",
    "question": "Discontinuous variation in a human population is exemplified by:",
    "options": ["Height", "Skin colour", "Blood groups", "Weight"],
    "correctAnswer": "Blood groups",
    "aiExplanation": "Discontinuous variation results in distinct, non-overlapping categories (like blood groups {A}, {B}, {AB}, {O}), often controlled by one or a few genes. The others are continuous variation, controlled by multiple genes."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Adaptation",
    "question": "Camouflage is an adaptation primarily used by organisms for:",
    "options": ["Increased reproduction", "Competition for food", "Defense against predation", "Osmoregulation"],
    "correctAnswer": "Defense against predation",
    "aiExplanation": "Camouflage is a form of structural adaptation where an organism blends in with its environment, making it harder for predators (or prey) to detect it."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Evolution (Evidence)",
    "question": "The study of similar bone structures (e.g., pentadactyl limb) in different species, suggesting common ancestry, is evidence from:",
    "options": ["Biochemistry", "Fossil record", "Comparative anatomy", "Embryology"],
    "correctAnswer": "Comparative anatomy",
    "aiExplanation": "Comparative anatomy examines similarities and differences in the anatomy of different species. Homologous structures (like the pentadactyl limb) support evolution from a common ancestor."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Genetics (Dihybrid)",
    "question": "The phenotypic ratio for a dihybrid cross between two double heterozygotes ({RrYy} times {RrYy}) is typically:",
    "options": ["1:2:1", "3:1", "9:3:3:1", "1:1:1:1"],
    "correctAnswer": "9:3:3:1",
    "aiExplanation": "This is Mendel's Second Law (Law of Independent Assortment). The phenotypic ratio is 9 { dominant/dominant}: 3 { dominant/recessive}: 3 { recessive/dominant}: 1 { recessive/recessive}."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Inheritance",
    "question": "An organism whose genotype consists of two identical alleles for a particular trait is described as:",
    "options": ["Heterozygous", "Dominant", "Recessive", "Homozygous"],
    "correctAnswer": "Homozygous",
    "aiExplanation": "Homozygous means having two identical alleles ({TT} or {tt}). Heterozygous means having two different alleles ({Tt})."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Mutation",
    "question": "A sudden change in the genetic material of an organism is called a:",
    "options": ["Recombination", "Mutation", "Hybridization", "Cloning"],
    "correctAnswer": "Mutation",
    "aiExplanation": "A mutation is a spontaneous or induced change in the {DNA} sequence of an organism, which can be passed to daughter cells."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Genetic Terms",
    "question": "The observable physical or biochemical characteristics of an organism, determined by its genotype and environment, is the:",
    "options": ["Gene", "Allele", "Phenotype", "Locus"],
    "correctAnswer": "Phenotype",
    "aiExplanation": "Phenotype is what is outwardly expressed (e.g., blue eyes, tall height). Genotype is the underlying genetic makeup (e.g., {bb} or {Tt})."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Evolution (Natural Selection)",
    "question": "According to the theory of Natural Selection, the driving force behind evolution is the:",
    "options": [
      "Overproduction of offspring",
      "Survival of the fittest",
      "Mutations in the {DNA}",
      "Environmental catastrophes"
    ],
    "correctAnswer": "Survival of the fittest",
    "aiExplanation": "Natural selection is summarized by the phrase 'survival of the fittest,' where organisms best adapted to their environment are more likely to survive and reproduce."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Blood Groups",
    "question": "A person with blood group {O} can safely donate blood to a person with blood group {AB} because the {O} blood cells lack:",
    "options": ["Antibodies", "Plasma", "Antigens", "Platelets"],
    "correctAnswer": "Antigens",
    "aiExplanation": "Blood group {O} is the universal donor because its red blood cells lack both {A} and {B} antigens, so they will not be recognized as foreign by the recipient's antibodies."
  },
  {
    "subject": "Biology",
    "year": 2024,
    "topic": "Biotechnology",
    "question": "Which of these is NOT a direct product or application of genetic engineering?",
    "options": [
      "Insulin production by bacteria",
      "Production of genetically modified organisms ({GMO})",
      "Tissue culture for plant propagation",
      "Gene therapy to treat diseases"
    ],
    "correctAnswer": "Tissue culture for plant propagation",
    "aiExplanation": "Tissue culture is a micropropagation technique that involves growing plant cells under sterile conditions. It is a form of asexual reproduction, not genetic modification."
  },
  {
    "subject": "Biology",
    "year": 2023,
    "topic": "Meiosis",
    "question": "Meiosis typically results in the formation of **_____** cells.",
    "options": ["Two haploid", "Four diploid", "Two diploid", "Four haploid"],
    "correctAnswer": "Four haploid",
    "aiExplanation": "Meiosis consists of two divisions and reduces the chromosome number by half (diploid to haploid), resulting in four genetically distinct haploid cells (gametes)."
  },
  {
    "subject": "Biology",
    "year": 2022,
    "topic": "Evolution (Fossils)",
    "question": "Fossils found in the deepest rock layers are typically **_____** than those in the upper layers.",
    "options": ["Younger", "More complex", "More recently evolved", "Older and simpler"],
    "correctAnswer": "Older and simpler",
    "aiExplanation": "The law of superposition states that in an undisturbed sequence of rocks, the oldest layers are at the bottom. This supports the idea that life forms have become more complex over geological time."
  },
  {
    "subject": "Biology",
    "year": 2021,
    "topic": "Genetics (Sex Determination)",
    "question": "In human males, the sex chromosomes are represented as:",
    "options": ["{XX}", "{XO}", "{XY}", "{YY}"],
    "correctAnswer": "{XY}",
    "aiExplanation": "Human females have two {X} chromosomes ({XX}), while human males have one {X} and one {Y} chromosome ({XY}). The {Y} chromosome determines maleness."
  },
  {
    "subject": "Biology",
    "year": 2020,
    "topic": "Variation",
    "question": "Variation within a species is essential because it:",
    "options": [
      "Prevents mutation",
      "Leads to extinction",
      "Increases the chance of survival in a changing environment",
      "Makes all organisms identical"
    ],
    "correctAnswer": "Increases the chance of survival in a changing environment",
    "aiExplanation": "Variation ensures that some individuals will possess traits that allow them to adapt to new environmental pressures (e.g., disease or climate change), thereby driving evolution."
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
