// seedQuestions.js
const mongoose = require('mongoose');
const Question = require('../models/Question');
require('dotenv').config();

const sampleQuestions = [
  // ==========================================================
  // SECTION 1: Mechanics (Motion, Force, Energy) - Q1 to Q20
  // ==========================================================
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Kinematics",
    "question": "A car accelerates uniformly from rest to 30{m/s} in 10{s}. Calculate its acceleration.",
    "options": ["1.5{m/s}^2", "3.0{m/s}^2", "5.0{m/s}^2", "15{m/s}^2"],
    "correctAnswer": "3.0{m/s}^2",
    "aiExplanation": "Using v = u + at: 30{m/s} = 0 + a(10{s}). a = 30/10 = 3.0{m/s}^2."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Newton's Second Law",
    "question": "A net force of 50{N} acts on a mass of 10{kg}. What is the acceleration produced?",
    "options": ["0.2{m/s}^2", "5.0{m/s}^2", "500{m/s}^2", "10{m/s}^2"],
    "correctAnswer": "5.0{m/s}^2",
    "aiExplanation": "From Newton's Second Law, F = ma. a = F/m = 50{N} / 10{kg} = 5.0{m/s}^2."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Momentum and Impulse",
    "question": "A body of mass 4{kg} moving at 5{m/s} collides with a stationary body and sticks to it. If the combined velocity after collision is 2{m/s}, what is the mass of the second body?",
    "options": ["6{kg}", "8{kg}", "10{kg}", "4{kg}"],
    "correctAnswer": "6{kg}",
    "aiExplanation": "Conservation of momentum: m_1 u_1 + m_2 u_2 = (m_1 + m_2) v. (4)(5) + m_2(0) = (4 + m_2)(2). 20 = 8 + 2m_2. 12 = 2m_2. m_2 = 6{kg}."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Work and Power",
    "question": "A pump raises 100{kg} of water through a height of 5{m} in 10{s}. Calculate the power of the pump. ({g} = 10{m/s}^2)",
    "options": ["50{W}", "500{W}", "5,000{W}", "100{W}"],
    "correctAnswer": "500{W}",
    "aiExplanation": "Work done W = mgh = 100{kg} times 10{m/s}^2 times 5{m} = 5000{J}. Power P = W/t = 5000{J} / 10{s} = 500{W}."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Simple Machines (Efficiency)",
    "question": "A machine with a velocity ratio of 5 lifts a load of 500{N} when an effort of 125{N} is applied. Calculate the efficiency.",
    "options": ["80%", "75%", "25%", "90%"],
    "correctAnswer": "80%",
    "aiExplanation": "Mechanical Advantage {M.A.} = {Load}/{Effort} = 500{N} / 125{N} = 4. Efficiency eta = ({M.A.}/{V.R.}) times 100% = (4/5) times 100% = 80%."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Pressure",
    "question": "What is the pressure exerted by a force of 20{N} acting normally on an area of 0.5{m}^2?",
    "options": ["10{Pa}", "40{Pa}", "20{Pa}", "0.4{Pa}"],
    "correctAnswer": "40{Pa}",
    "aiExplanation": "Pressure P = {Force} / {Area} = 20{N} / 0.5{m}^2 = 40{N/m}^2 (or 40{Pa})."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Uniform Circular Motion",
    "question": "A body moves in a circle at a constant speed. Which of the following statements is true?",
    "options": [
      "The velocity is constant.",
      "The acceleration is zero.",
      "The velocity is tangential and changing.",
      "The acceleration is tangential."
    ],
    "correctAnswer": "The velocity is tangential and changing.",
    "aiExplanation": "Speed is constant, but velocity (which is a vector) is changing because its direction (tangential) is continuously changing. This change in velocity causes centripetal acceleration."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Projectile Motion",
    "question": "Ignoring air resistance, which of the following remains constant for a projectile?",
    "options": ["Horizontal speed", "Vertical speed", "Kinetic energy", "Total velocity"],
    "correctAnswer": "Horizontal speed",
    "aiExplanation": "In projectile motion (ignoring air resistance), the only force acting is gravity, which acts vertically. Therefore, the horizontal component of velocity remains constant."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Conservation of Energy",
    "question": "A ball of mass 0.5{kg} is dropped from a height of 10{m}. What is its kinetic energy just before hitting the ground? ({g} = 10{m/s}^2)",
    "options": ["5{J}", "50{J}", "25{J}", "100{J}"],
    "correctAnswer": "50{J}",
    "aiExplanation": "By conservation of energy, {KE}_{{final}} = {PE}_{{initial}} = mgh. {KE} = 0.5{kg} times 10{m/s}^2 times 10{m} = 50{J}."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Density",
    "question": "A liquid has a mass of 500{g} and occupies a volume of 250{cm}^3. What is its density in {kg/m}^3?",
    "options": ["2000{kg/m}^3", "2{kg/m}^3", "0.5{kg/m}^3", "20{kg/m}^3"],
    "correctAnswer": "2000{kg/m}^3",
    "aiExplanation": "Density rho = frac{m}{V} = frac{500{g}}{250{cm}^3} = 2{g/cm}^3. Conversion: 1{g/cm}^3 = 1000{kg/m}^3. So, 2{g/cm}^3 = 2000{kg/m}^3."
  },
  
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Friction",
    "question": "Which of the following is NOT a method of reducing friction?",
    "options": ["Lubrication", "Streamlining", "Polishing surfaces", "Increasing the surface area"],
    "correctAnswer": "Increasing the surface area",
    "aiExplanation": "Friction force is independent of the surface area in contact. The other options reduce friction."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Scalars and Vectors",
    "question": "Which of these pairs consists of a scalar and a vector quantity respectively?",
    "options": ["Force and velocity", "Mass and acceleration", "Power and force", "Speed and distance"],
    "correctAnswer": "Power and force",
    "aiExplanation": "Power is a scalar (magnitude only), and Force is a vector (magnitude and direction)."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Fluid Dynamics",
    "question": "The rise or fall of liquids in a narrow tube is due to...",
    "options": ["Viscosity", "Surface tension", "Osmosis", "Diffusion"],
    "correctAnswer": "Surface tension",
    "aiExplanation": "Capillarity, or the rise/fall of a liquid in a narrow tube, is a direct result of surface tension and the adhesive/cohesive forces between the liquid and the tube wall."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Gravity",
    "question": "The weight of an object is different on the moon compared to on Earth because...",
    "options": [
      "The mass of the object changes.",
      "The gravitational field strength is different.",
      "The object's density changes.",
      "The object's volume changes."
    ],
    "correctAnswer": "The gravitational field strength is different.",
    "aiExplanation": "Weight W = mg. Mass (m) is constant everywhere. The gravitational field strength (g) of the moon is lower than that of the Earth, hence the difference in weight."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Elasticity (Hooke's Law)",
    "question": "If a force of 10{N} produces an extension of 5{cm} in a spring, what force is needed to produce an extension of 12{cm}?",
    "options": ["20{N}", "12{N}", "24{N}", "2.4{N}"],
    "correctAnswer": "24{N}",
    "aiExplanation": "Hooke's Law: F = ke. k = F/e = 10{N}/5{cm} = 2{N/cm}. New force F = k times {New extension} = 2{N/cm} times 12{cm} = 24{N}."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Momentum",
    "question": "The unit of impulse is the same as the unit of...",
    "options": ["Force", "Momentum", "Power", "Work"],
    "correctAnswer": "Momentum",
    "aiExplanation": "Impulse is defined as the change in momentum. Therefore, the unit of impulse ({N}cdot{s}) is the same as the unit of momentum ({kg}cdot{m/s})."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Energy",
    "question": "A body is momentarily at rest at the highest point of its vertical motion. At this point, it possesses maximum...",
    "options": ["Kinetic energy", "Potential energy", "Velocity", "Acceleration"],
    "correctAnswer": "Potential energy",
    "aiExplanation": "At the highest point, velocity is zero ({KE}=0), and height is maximum, meaning Potential Energy ({PE} = mgh) is maximum. The acceleration is still g (downwards)."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Fluid Pressure",
    "question": "The pressure in a liquid at a depth h is given by the formula P = rho gh. The term rho represents the...",
    "options": ["Viscosity of the liquid", "Mass of the liquid", "Density of the liquid", "Relative density of the liquid"],
    "correctAnswer": "Density of the liquid",
    "aiExplanation": "The formula for pressure at a depth in a liquid is P = rho gh, where rho is the density of the fluid."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Motion Graphs",
    "question": "The gradient of a velocity-time graph represents the...",
    "options": ["Distance travelled", "Acceleration", "Displacement", "Speed"],
    "correctAnswer": "Acceleration",
    "aiExplanation": "Gradient is frac{{Change in y}}{{Change in x}} = frac{{Change in velocity}}{{Change in time}}, which is the definition of acceleration."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Equilibrium",
    "question": "Which of the following describes a body in stable equilibrium?",
    "options": [
      "Its {CG} is high and returns when slightly disturbed.",
      "Its {CG} is low and returns when slightly disturbed.",
      "Its {CG} moves to a new position when disturbed.",
      "It topples over when slightly disturbed."
    ],
    "correctAnswer": "Its {CG} is low and returns when slightly disturbed.",
    "aiExplanation": "Stable equilibrium occurs when the center of gravity ({CG}) is at its lowest possible position. When disturbed, the {CG} is raised, and the object returns to its original position."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Fluid Dynamics",
    "question": "The main reason why raindrops are spherical is due to...",
    "options": ["Adhesion", "Cohesion", "Surface tension", "Capillarity"],
    "correctAnswer": "Surface tension",
    "aiExplanation": "Surface tension causes the liquid surface to contract and try to take a shape with the minimum surface area for a given volume, which is a sphere."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Viscosity",
    "question": "A lubricant is a substance used to reduce friction primarily by reducing the liquid's...",
    "options": ["Adhesion", "Cohesion", "Viscosity", "Density"],
    "correctAnswer": "Viscosity",
    "aiExplanation": "While lubricants affect friction, the term 'viscosity' is a measure of a fluid's resistance to flow. Low-viscosity lubricants flow easily and form a thin layer to reduce solid-to-solid contact."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Hooke's Law",
    "question": "Hooke's Law is valid only within the...",
    "options": ["Fracture point", "Yield point", "Elastic limit", "Limit of proportionality"],
    "correctAnswer": "Limit of proportionality",
    "aiExplanation": "Hooke's Law states that the extension of a spring is directly proportional to the applied force, provided the elastic limit is not exceeded. The proportionality ends at the Limit of Proportionality, which is slightly lower than the Elastic Limit."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Mechanical Energy",
    "question": "An object of mass 2{kg} is moving at a speed of 3{m/s}. Its kinetic energy is...",
    "options": ["9{J}", "6{J}", "3{J}", "18{J}"],
    "correctAnswer": "9{J}",
    "aiExplanation": "Kinetic Energy {KE} = frac{1}{2}mv^2. {KE} = frac{1}{2} times 2{kg} times (3{m/s})^2 = 9{J}."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Archimedes' Principle",
    "question": "A body floats in water when the upthrust is equal to the...",
    "options": ["Mass of the body", "Weight of the liquid displaced", "Weight of the body", "Density of the body"],
    "correctAnswer": "Weight of the body",
    "aiExplanation": "A floating body is in equilibrium. According to the Principle of Flotation (derived from Archimedes' Principle), a floating body displaces its own weight of the fluid in which it floats."
  },

  // ==========================================================
  // SECTION 2: Heat and Properties of Matter - Q21 to Q40
  // ==========================================================
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Specific Heat Capacity",
    "question": "The quantity of heat required to raise the temperature of a unit mass of a substance by 1{K} is called...",
    "options": ["Latent heat", "Heat capacity", "Specific heat capacity", "Calorific value"],
    "correctAnswer": "Specific heat capacity",
    "aiExplanation": "Specific heat capacity (c) is the heat energy required to raise the temperature of a unit mass of a substance by one degree (Celsius or Kelvin)."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Latent Heat",
    "question": "The specific latent heat of fusion of ice is 3.36 times 10^5{J/kg}. How much heat is required to melt 0.1{kg} of ice at 0^circ{C}?",
    "options": ["3.36 times 10^4{J}", "3.36 times 10^6{J}", "3.36 times 10^3{J}", "33.6{J}"],
    "correctAnswer": "3.36 times 10^4{J}",
    "aiExplanation": "Heat required Q = mL_f. Q = 0.1{kg} times 3.36 times 10^5{J/kg} = 3.36 times 10^4{J}."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Thermal Expansion (Linear)",
    "question": "A metal rod has a coefficient of linear expansion of 2.0 times 10^{-5}{K}^{-1}. If its length at 10^circ{C} is 100{m}, what is the increase in length when its temperature is raised to 50^circ{C}?",
    "options": ["0.08{m}", "0.008{m}", "0.8{m}", "8{m}"],
    "correctAnswer": "0.08{m}",
    "aiExplanation": "Change in length Delta L = alpha L_1 Delta theta. Delta L = (2.0 times 10^{-5}{K}^{-1}) times 100{m} times (50^circ{C} - 10^circ{C}). Delta L = 2 times 10^{-3} times 40 = 0.08{m}."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Modes of Heat Transfer",
    "question": "Which of the following modes of heat transfer does NOT require a medium?",
    "options": ["Conduction", "Convection", "Radiation", "Vaporization"],
    "correctAnswer": "Radiation",
    "aiExplanation": "Radiation involves the transfer of heat through electromagnetic waves (infrared), which can travel through a vacuum (e.g., heat from the sun)."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Thermometry",
    "question": "A temperature of 25^circ{C} is equivalent to what temperature on the Kelvin scale?",
    "options": ["248{K}", "298{K}", "25{K}", "300{K}"],
    "correctAnswer": "298{K}",
    "aiExplanation": "Kelvin temperature T_K = T_C + 273. T_K = 25 + 273 = 298{K}."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Ideal Gas Law",
    "question": "If the volume of a fixed mass of gas is doubled and its temperature is doubled, the pressure of the gas will...",
    "options": ["Be halved", "Remain the same", "Be doubled", "Be quadrupled"],
    "correctAnswer": "Remain the same",
    "aiExplanation": "From the combined gas law frac{P_1 V_1}{T_1} = frac{P_2 V_2}{T_2}. If V_2 = 2V_1 and T_2 = 2T_1: frac{P_1 V_1}{T_1} = frac{P_2 (2V_1)}{2T_1}. frac{P_1 V_1}{T_1} = frac{P_2 V_1}{T_1}. Thus, P_2 = P_1 (Pressure remains the same)."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Humidity",
    "question": "The ratio of the mass of water vapour actually present in a volume of air to the mass of water vapour required to saturate it at the same temperature is known as...",
    "options": ["Saturated vapour pressure", "Dew point", "Relative humidity", "Absolute humidity"],
    "correctAnswer": "Relative humidity",
    "aiExplanation": "Relative humidity is the ratio of the partial pressure of water vapour in the air to the saturated vapour pressure at the same temperature, often expressed as a percentage."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Convection",
    "question": "Convection is the predominant mode of heat transfer in...",
    "options": ["Solids and vacuum", "Liquids and gases", "Solids only", "Vacuum only"],
    "correctAnswer": "Liquids and gases",
    "aiExplanation": "Convection involves the movement of the fluid itself due to density differences created by heating, which occurs readily in fluids (liquids and gases)."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Thermal Conductivity",
    "question": "Which of these materials is the poorest conductor of heat?",
    "options": ["Silver", "Copper", "Wood", "Aluminium"],
    "correctAnswer": "Wood",
    "aiExplanation": "Metals (Silver, Copper, Aluminium) are generally excellent heat conductors. Wood is a non-metal and a poor conductor (an insulator)."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Evaporation",
    "question": "Evaporation causes cooling because the molecules that escape are those with...",
    "options": [
      "Low average kinetic energy",
      "Low potential energy",
      "High average kinetic energy",
      "High potential energy"
    ],
    "correctAnswer": "High average kinetic energy",
    "aiExplanation": "Only the molecules with kinetic energy high enough to overcome the surface tension forces escape. This loss of high-energy molecules lowers the average kinetic energy (temperature) of the remaining liquid."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Boiling Point",
    "question": "Boiling point of water at the peak of Mount Everest will be...",
    "options": [
      "Higher than 100^circ{C}",
      "Lower than 100^circ{C}",
      "Exactly 100^circ{C}",
      "Dependent on humidity"
    ],
    "correctAnswer": "Lower than 100^circ{C}",
    "aiExplanation": "At high altitudes, atmospheric pressure is lower. Since boiling occurs when the saturated vapour pressure equals the external pressure, the boiling point is reduced (lower than 100^circ{C})."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Thermodynamics",
    "question": "The first law of thermodynamics is an expression of the principle of conservation of...",
    "options": ["Mass", "Momentum", "Energy", "Entropy"],
    "correctAnswer": "Energy",
    "aiExplanation": "The First Law states that the change in the internal energy of a system is equal to the heat added to the system minus the work done by the system (Delta U = Q - W). This is a statement of energy conservation."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Heat Transfer (Radiation)",
    "question": "Which surface is the best absorber of thermal radiation?",
    "options": ["Smooth, polished silver", "Smooth, white plastic", "Rough, black surface", "Rough, yellow surface"],
    "correctAnswer": "Rough, black surface",
    "aiExplanation": "Black, rough surfaces are the best absorbers and emitters of thermal radiation (Kirchhoff's law of radiation)."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Thermal Expansion (Volume)",
    "question": "The relationship between the coefficient of linear expansion (alpha) and the coefficient of volume expansion (gamma) is...",
    "options": ["gamma = alpha^3", "gamma = 2alpha", "gamma = 3alpha", "gamma = alpha"],
    "correctAnswer": "gamma = 3alpha",
    "aiExplanation": "For isotropic solids, the coefficient of volume expansion (gamma) is approximately three times the coefficient of linear expansion (alpha). gamma approx 3alpha."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Calorimetry",
    "question": "In the method of mixtures, heat lost by the hot body is equal to heat gained by the cold body and the calorimeter, assuming no heat loss to the surroundings. This principle is based on...",
    "options": ["Conservation of mass", "Conservation of momentum", "Conservation of energy", "Newton's First Law"],
    "correctAnswer": "Conservation of energy",
    "aiExplanation": "Calorimetry relies on the principle that energy is conserved within a closed system ({Heat Lost} = {Heat Gained})."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Thermometers",
    "question": "The property of a substance that changes uniformly with temperature and is used in a thermometer is called the...",
    "options": ["Fixed point", "Fundamental interval", "Thermostatic property", "Thermometric property"],
    "correctAnswer": "Thermometric property",
    "aiExplanation": "A thermometric property is a physical property (like length, resistance, or volume) that changes measurably with temperature."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Dew Point",
    "question": "The temperature at which water vapour in the air begins to condense is known as the...",
    "options": ["Boiling point", "Melting point", "Dew point", "Triple point"],
    "correctAnswer": "Dew point",
    "aiExplanation": "The dew point is the temperature to which air must be cooled at constant pressure for it to become saturated with water vapour."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Gas Laws (Isothermal)",
    "question": "If the temperature of a gas is kept constant, its pressure is inversely proportional to its volume. This is a statement of...",
    "options": ["Charles' Law", "Gay-Lussac's Law", "Boyle's Law", "Ideal Gas Law"],
    "correctAnswer": "Boyle's Law",
    "aiExplanation": "Boyle's Law states that for a fixed mass of gas at constant temperature, P propto frac{1}{V}, or PV = {constant}."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Heat Capacity Calculation",
    "question": "A substance requires 2000{J} of heat to raise its temperature by 5{K}. Calculate the heat capacity of the substance.",
    "options": ["400{J/K}", "10000{J/K}", "500{J/K}", "2020{J/K}"],
    "correctAnswer": "400{J/K}",
    "aiExplanation": "Heat Capacity C = frac{Q}{Delta theta}. C = frac{2000{J}}{5{K}} = 400{J/K}."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Molecular Theory",
    "question": "The average kinetic energy of the molecules of a gas is proportional to the gas's...",
    "options": ["Volume", "Density", "Absolute temperature", "Pressure"],
    "correctAnswer": "Absolute temperature",
    "aiExplanation": "According to the kinetic theory of gases, the average kinetic energy of the molecules is directly proportional to the absolute (Kelvin) temperature of the gas."
  },

  // ==========================================================
  // SECTION 3: Waves and Optics - Q41 to Q60
  // ==========================================================
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Wave Properties (Speed)",
    "question": "A wave has a frequency of 5{Hz} and a wavelength of 2{m}. What is its speed?",
    "options": ["2.5{m/s}", "10{m/s}", "0.4{m/s}", "7{m/s}"],
    "correctAnswer": "10{m/s}",
    "aiExplanation": "Wave speed v = flambda. v = 5{Hz} times 2{m} = 10{m/s}."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Refraction",
    "question": "When a ray of light passes from air into glass, it is bent **_____** the normal, and its speed **_____**.",
    "options": [
      "away from; increases",
      "towards; increases",
      "away from; decreases",
      "towards; decreases"
    ],
    "correctAnswer": "towards; decreases",
    "aiExplanation": "Light bends *towards* the normal when entering a denser medium (like glass) because its speed *decreases*."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Snell's Law",
    "question": "If the refractive index of glass is 1.5, what is the critical angle for light moving from glass to air?",
    "options": ["41.8^circ", "48.6^circ", "60^circ", "30^circ"],
    "correctAnswer": "41.8^circ",
    "aiExplanation": "Critical Angle sin C = frac{1}{n}. sin C = frac{1}{1.5} = 0.6667. C = arcsin(0.6667) approx 41.8^circ."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Sound Waves",
    "question": "The characteristic of a sound that determines its loudness is the...",
    "options": ["Frequency", "Wavelength", "Amplitude", "Speed"],
    "correctAnswer": "Amplitude",
    "aiExplanation": "Loudness is related to the intensity of the sound wave, which is proportional to the square of its amplitude."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Electromagnetic Spectrum",
    "question": "Which of the following electromagnetic waves has the longest wavelength?",
    "options": ["Gamma rays", "Visible light", "Radio waves", "X-rays"],
    "correctAnswer": "Radio waves",
    "aiExplanation": "The electromagnetic spectrum in order of increasing wavelength is Gamma, X-ray, UV, Visible, IR, Microwave, Radio. Radio waves have the longest wavelength."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Mirrors (Concave)",
    "question": "Where must an object be placed in front of a concave mirror to produce a real, inverted image of the same size as the object?",
    "options": ["At the principal focus (F)", "At the center of curvature (C)", "Between F and the pole", "Between C and F"],
    "correctAnswer": "At the center of curvature (C)",
    "aiExplanation": "When an object is placed at the center of curvature (C), a concave mirror forms an image that is real, inverted, and the same size as the object, also located at C."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Lenses (Power)",
    "question": "A converging lens has a focal length of 20{cm}. Calculate its power.",
    "options": ["-5{D}", "+5{D}", "+0.05{D}", "+2{D}"],
    "correctAnswer": "+5{D}",
    "aiExplanation": "Power P = frac{1}{f} { (in meters)}. f = 20{cm} = 0.2{m}. P = frac{1}{0.2{m}} = 5{D}. Converging lenses have positive power."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Interference",
    "question": "The superimposition of two waves resulting in a net amplitude that is less than the sum of the individual amplitudes is called...",
    "options": ["Constructive interference", "Diffraction", "Destructive interference", "Polarization"],
    "correctAnswer": "Destructive interference",
    "aiExplanation": "Destructive interference occurs when waves meet out of phase, leading to a cancellation or reduction of the resultant amplitude."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Sound (Pitch)",
    "question": "The pitch of a sound note is determined by its...",
    "options": ["Amplitude", "Frequency", "Wavelength", "Intensity"],
    "correctAnswer": "Frequency",
    "aiExplanation": "Pitch is the subjective perception of frequency. Higher frequency means higher pitch."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Transverse Waves",
    "question": "In a transverse wave, the particles of the medium vibrate...",
    "options": [
      "Parallel to the direction of wave propagation.",
      "Perpendicular to the direction of wave propagation.",
      "In circles.",
      "In the same direction as the wave."
    ],
    "correctAnswer": "Perpendicular to the direction of wave propagation.",
    "aiExplanation": "In transverse waves (e.g., light, water surface waves), the oscillation of the particles is at right angles (90^circ) to the direction the wave travels."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Reflection",
    "question": "If a ray of light strikes a plane mirror at an angle of incidence of 40^circ, what is the angle between the incident ray and the reflected ray?",
    "options": ["40^circ", "50^circ", "80^circ", "10^circ"],
    "correctAnswer": "80^circ",
    "aiExplanation": "Angle of reflection = Angle of incidence = 40^circ. The angle between the incident ray and the reflected ray is 40^circ + 40^circ = 80^circ."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Diffraction",
    "question": "The spreading of waves as they pass through a small opening or around a sharp edge is called...",
    "options": ["Interference", "Diffraction", "Refraction", "Polarization"],
    "correctAnswer": "Diffraction",
    "aiExplanation": "Diffraction is the phenomenon where waves spread out or bend when passing through an aperture or around an obstacle."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Sound (Echo)",
    "question": "A student stands 50{m} from a high wall and claps. If the speed of sound is 340{m/s}, what is the time taken for the echo to be heard?",
    "options": ["0.147{s}", "0.294{s}", "0.588{s}", "1.47{s}"],
    "correctAnswer": "0.294{s}",
    "aiExplanation": "Distance travelled by sound D = 2 times 50{m} = 100{m}. Time t = {Distance} / {Speed} = 100{m} / 340{m/s} approx 0.294{s}."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Plane Mirrors",
    "question": "The image formed by a plane mirror is always...",
    "options": ["Real and inverted", "Virtual and inverted", "Real and upright", "Virtual and upright"],
    "correctAnswer": "Virtual and upright",
    "aiExplanation": "Plane mirrors form virtual images (cannot be projected), which are the same size as the object and upright."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Dispersion",
    "question": "The splitting of white light into its component colors when passing through a prism is known as...",
    "options": ["Refraction", "Diffraction", "Dispersion", "Polarization"],
    "correctAnswer": "Dispersion",
    "aiExplanation": "Dispersion occurs because different wavelengths (colors) of light travel at slightly different speeds in the medium, causing them to refract at different angles."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Light (Myopia)",
    "question": "A person suffering from myopia (short-sightedness) uses which type of lens to correct the defect?",
    "options": ["Concave lens", "Convex lens", "Cylindrical lens", "Plane glass"],
    "correctAnswer": "Concave lens",
    "aiExplanation": "Myopia occurs when light focuses in front of the retina. A concave (diverging) lens is used to push the focal point back onto the retina."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Wave Types",
    "question": "Which of the following is an example of a longitudinal wave?",
    "options": ["Water wave", "Light wave", "Sound wave", "Radio wave"],
    "correctAnswer": "Sound wave",
    "aiExplanation": "Longitudinal waves (like sound) are waves in which the particles of the medium vibrate parallel to the direction of wave travel."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Lenses (Image Formation)",
    "question": "A convex lens is used as a magnifying glass when the object is placed...",
    "options": [
      "At the principal focus (F).",
      "Between F and 2F.",
      "Between the principal focus (F) and the optical center (O).",
      "At 2F."
    ],
    "correctAnswer": "Between the principal focus (F) and the optical center (O).",
    "aiExplanation": "A convex (converging) lens produces a magnified, virtual, and upright image only when the object is placed between the focal point and the optical center."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Wave Terminology",
    "question": "The distance between two successive crests or troughs of a wave is its...",
    "options": ["Period", "Frequency", "Wavelength", "Amplitude"],
    "correctAnswer": "Wavelength",
    "aiExplanation": "Wavelength (lambda) is defined as the spatial period of a periodic wave, the distance over which the wave's shape repeats."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Sound Intensity",
    "question": "The unit of measurement for sound intensity level is the...",
    "options": ["Hertz ({Hz})", "Decibel ({dB})", "Ampere ({A})", "Watt ({W}/{m}^2)"],
    "correctAnswer": "Decibel ({dB})",
    "aiExplanation": "While sound intensity is measured in {W/m}^2, the sound intensity *level* (which relates to human perception) is measured in Decibels ({dB})."
  },

  // ==========================================================
  // SECTION 4: Electricity and Magnetism - Q61 to Q80
  // ==========================================================
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Ohm's Law",
    "question": "A resistor of 10Omega is connected to a 12{V} battery. What is the current flowing through the resistor?",
    "options": ["1.2{A}", "0.83{A}", "120{A}", "10{A}"],
    "correctAnswer": "1.2{A}",
    "aiExplanation": "From Ohm's Law, V = IR. I = V/R = 12{V} / 10Omega = 1.2{A}."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Resistors in Series",
    "question": "Three resistors of 2Omega, 3Omega, and 5Omega are connected in series. What is the equivalent resistance?",
    "options": ["10Omega", "1.9Omega", "0.9Omega", "1Omega"],
    "correctAnswer": "10Omega",
    "aiExplanation": "For series connection, {R}_{eq} = R_1 + R_2 + R_3. {R}_{eq} = 2Omega + 3Omega + 5Omega = 10Omega."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Electric Power",
    "question": "An electric iron rated 1000{W} is used for 2{hours}. Calculate the energy consumed in joules.",
    "options": ["2000{J}", "7,200,000{J}", "3,600,000{J}", "1,000{J}"],
    "correctAnswer": "7,200,000{J}",
    "aiExplanation": "Energy E = P times t. Time in seconds t = 2{hr} times 3600{s/hr} = 7200{s}. E = 1000{W} times 7200{s} = 7,200,000{J}."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Electrolysis",
    "question": "Which of the following is deposited at the anode during the electrolysis of copper(II) sulphate using copper electrodes?",
    "options": ["Oxygen gas", "Hydrogen gas", "Copper", "Sulphate ions"],
    "correctAnswer": "Copper",
    "aiExplanation": "Using active copper electrodes, the anode (positive) dissolves: {Cu} to {Cu}^{2+} + 2e^-. The copper from the anode is deposited at the cathode. **Note:** If inert electrodes (e.g., carbon) were used, Oxygen would be liberated at the anode."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Magnetism",
    "question": "The region around a magnet where its influence can be detected is called the...",
    "options": ["Magnetic pole", "Magnetic flux", "Magnetic field", "Magnetic axis"],
    "correctAnswer": "Magnetic field",
    "aiExplanation": "The magnetic field is the area around a magnet in which there is a magnetic force."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Capacitors",
    "question": "A capacitor stores energy in the form of...",
    "options": ["Magnetic field", "Kinetic energy", "Electric field", "Chemical energy"],
    "correctAnswer": "Electric field",
    "aiExplanation": "A capacitor stores electric potential energy by holding separated electric charges (one positive plate, one negative plate), creating an electric field between them."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Transformer",
    "question": "A transformer is used to change the magnitude of...",
    "options": ["Resistance", "Power", "Voltage", "Current and resistance"],
    "correctAnswer": "Voltage",
    "aiExplanation": "A transformer is a device that transfers electrical energy between two or more circuits through electromagnetic induction, usually to step up or step down the alternating current (AC) voltage."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Electromagnetic Induction (Lenz's Law)",
    "question": "Lenz's Law is a consequence of the conservation of...",
    "options": ["Charge", "Momentum", "Energy", "Magnetic flux"],
    "correctAnswer": "Energy",
    "aiExplanation": "Lenz's law states that the induced current flows in a direction that opposes the change in magnetic flux that produced it, which ensures that energy is conserved."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Internal Resistance",
    "question": "When the terminal potential difference of a cell is less than its {e.m.f.}, the difference is due to the...",
    "options": ["External resistor", "Internal resistance", "Length of the wire", "Current flowing"],
    "correctAnswer": "Internal resistance",
    "aiExplanation": "{e.m.f.} = V + Ir. The lost potential difference (Ir) is the voltage drop across the cell's internal resistance (r). Thus, V = {e.m.f.} - Ir."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Magnetism (Demagnetization)",
    "question": "Which of these is NOT a method of demagnetizing a magnet?",
    "options": ["Heating to Curie temperature", "Hammering/rough handling", "Placing it in the Earth's magnetic field", "AC demagnetization"],
    "correctAnswer": "Placing it in the Earth's magnetic field",
    "aiExplanation": "The Earth's magnetic field is generally too weak to significantly demagnetize a permanent magnet; it is often used as a method of magnetization."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Coulomb's Law",
    "question": "Coulomb's Law describes the force between...",
    "options": ["Moving charges", "Magnetic poles", "Parallel wires", "Stationary charges"],
    "correctAnswer": "Stationary charges",
    "aiExplanation": "Coulomb's Law states that the force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Faraday's Law",
    "question": "The magnitude of the {e.m.f.} induced in a circuit is directly proportional to the rate of change of magnetic flux. This is a statement of...",
    "options": ["Lenz's Law", "Faraday's Law of Induction", "Ohm's Law", "Ampere's Law"],
    "correctAnswer": "Faraday's Law of Induction",
    "aiExplanation": "Faraday's Law quantifies the induced {e.m.f.}: {e.m.f.} = -N frac{Delta Phi_B}{Delta t} (Lenz's Law provides the negative sign/direction)."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Heating Effect (Joule's Law)",
    "question": "If a current of 2{A} flows through a 5Omega resistor for 10{s}, the heat produced is...",
    "options": ["100{J}", "200{J}", "400{J}", "20{J}"],
    "correctAnswer": "200{J}",
    "aiExplanation": "Heat produced H = I^2 R t. H = (2{A})^2 times 5Omega times 10{s} = 4 times 50 = 200{J}."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Conductors",
    "question": "The charge carriers in metals are...",
    "options": ["Positive ions", "Negative ions", "Free electrons", "Holes"],
    "correctAnswer": "Free electrons",
    "aiExplanation": "Metals are characterized by their delocalized (free) electrons, which are responsible for carrying electric current."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Resistivity",
    "question": "Which physical property of a wire depends only on the material and temperature?",
    "options": ["Resistance", "Length", "Resistivity", "Area of cross-section"],
    "correctAnswer": "Resistivity",
    "aiExplanation": "Resistivity (rho) is an intrinsic property of a material, independent of its geometry (length and cross-sectional area). Resistance (R) depends on rho and geometry (R = frac{rho L}{A})."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Power Transmission",
    "question": "Electric power is transmitted at high voltages to minimize power loss due to...",
    "options": ["High current in transmission lines", "Low resistance of cables", "High resistance of cables", "Low current in transmission lines"],
    "correctAnswer": "High current in transmission lines",
    "aiExplanation": "Power loss P_{{loss}} = I^2 R. By stepping up the voltage, the current (I) required to transmit the same power (P = IV) is significantly reduced, thus minimizing power loss."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Resistors in Parallel",
    "question": "Two 6Omega resistors are connected in parallel. Their equivalent resistance is...",
    "options": ["3Omega", "6Omega", "12Omega", "0.33Omega"],
    "correctAnswer": "3Omega",
    "aiExplanation": "For parallel connection: frac{1}{R_{eq}} = frac{1}{R_1} + frac{1}{R_2}. frac{1}{R_{eq}} = frac{1}{6} + frac{1}{6} = frac{2}{6} = frac{1}{3}. R_{eq} = 3Omega."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Cathode Rays",
    "question": "Cathode rays are beams of...",
    "options": ["Protons", "Neutrons", "Electrons", "Gamma radiation"],
    "correctAnswer": "Electrons",
    "aiExplanation": "Cathode rays are streams of electrons observed in a vacuum tube (e.g., Crookes tube or cathode ray oscilloscope)."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Electrostatics",
    "question": "What is the force between two positive charges?",
    "options": ["Attractive", "Repulsive", "Zero", "Magnetic"],
    "correctAnswer": "Repulsive",
    "aiExplanation": "Like charges (positive-positive or negative-negative) repel each other, while unlike charges (positive-negative) attract."
  },

  // ==========================================================
  // SECTION 5: Modern Physics and Measurement - Q81 to Q100
  // ==========================================================
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Radioactivity",
    "question": "The half-life of a radioactive substance is 5{days}. How long will it take for frac{7}{8} of the substance to decay?",
    "options": ["5{days}", "10{days}", "15{days}", "20{days}"],
    "correctAnswer": "15{days}",
    "aiExplanation": "If frac{7}{8} decays, frac{1}{8} remains. Remaining fraction = (frac{1}{2})^n. frac{1}{8} = (frac{1}{2})^3. So, n=3 half-lives. Time taken = 3 times 5{days} = 15{days}."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Mass-Energy Equivalence",
    "question": "The famous equation E = mc^2 relates mass and energy. The term 'c' represents the...",
    "options": ["Speed of sound", "Speed of light", "Wavelength", "Charge of an electron"],
    "correctAnswer": "Speed of light",
    "aiExplanation": "In Einstein's mass-energy equivalence equation, E is energy, m is mass, and c is the speed of light in a vacuum (3.0 times 10^8{m/s})."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Atomic Structure",
    "question": "The nucleus of an atom consists of...",
    "options": ["Protons and electrons", "Neutrons and electrons", "Protons and neutrons", "Electrons only"],
    "correctAnswer": "Protons and neutrons",
    "aiExplanation": "The atomic nucleus is the small, dense region consisting of positively charged protons and neutral neutrons. Electrons orbit the nucleus."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Photoelectric Effect",
    "question": "The photoelectric effect can be best explained by the concept that light behaves as...",
    "options": ["Particles", "Waves", "Both particles and waves", "A magnetic field"],
    "correctAnswer": "Particles",
    "aiExplanation": "The photoelectric effect (the ejection of electrons when light hits a surface) demonstrates the particle nature of light (photons), as proposed by Einstein."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "X-rays",
    "question": "X-rays are electromagnetic waves with wavelengths that are generally **_____** than those of visible light.",
    "options": ["Shorter", "Longer", "The same as", "Twice as long"],
    "correctAnswer": "Shorter",
    "aiExplanation": "X-rays are higher frequency and higher energy than visible light, and according to v=flambda, this means they have shorter wavelengths."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Nuclear Fission",
    "question": "The splitting of a heavy nucleus into two lighter nuclei with the release of a large amount of energy is called...",
    "options": ["Nuclear fusion", "Chain reaction", "Nuclear fission", "Radioactivity"],
    "correctAnswer": "Nuclear fission",
    "aiExplanation": "Nuclear fission is the process where a heavy nucleus, like Uranium-235, is split, typically by a neutron, producing two smaller nuclei and energy."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Fundamental Quantities",
    "question": "Which of these is a fundamental unit in the {SI} system?",
    "options": ["Newton ({N})", "Joule ({J})", "Ampere ({A})", "Volt ({V})"],
    "correctAnswer": "Ampere ({A})",
    "aiExplanation": "Fundamental ({SI} base) units are meter, kilogram, second, **Ampere** (electric current), Kelvin, mole, and candela. Newton, Joule, and Volt are derived units."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Measurement (Vernier Caliper)",
    "question": "A measurement of 4.38{cm} was taken with a Vernier caliper. What is the precision of the instrument?",
    "options": ["1{cm}", "0.1{cm}", "0.01{cm}", "0.001{cm}"],
    "correctAnswer": "0.01{cm}",
    "aiExplanation": "The last digit of a measurement indicates the precision of the instrument. The Vernier caliper usually reads to two decimal places in centimeters, meaning a precision of 0.01{cm}."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Radioactivity (Penetration)",
    "question": "Which type of radiation is stopped by a thin sheet of paper?",
    "options": ["Alpha (alpha) rays", "Beta (beta) rays", "Gamma (gamma) rays", "X-rays"],
    "correctAnswer": "Alpha (alpha) rays",
    "aiExplanation": "Alpha particles have the largest mass and charge, giving them the lowest penetrating power. They can be stopped by a few centimeters of air or a sheet of paper."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Nuclear Fusion",
    "question": "Nuclear fusion primarily occurs in which astronomical body?",
    "options": ["Earth", "Moon", "Sun", "Jupiter"],
    "correctAnswer": "Sun",
    "aiExplanation": "Nuclear fusion, the process of combining light nuclei (like hydrogen) to form a heavier nucleus (like helium) with energy release, powers stars like the sun."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Units",
    "question": "The {SI} unit of density is...",
    "options": ["{g/cm}^3", "{kg/m}^3", "{kg/m}^2", "{g/cm}^2"],
    "correctAnswer": "{kg/m}^3",
    "aiExplanation": "Density is mass per unit volume. The {SI} base units for mass and length are kilograms ({kg}) and meters ({m}), respectively. Thus, the {SI} unit of density is {kg/m}^3."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Logic Gates",
    "question": "Which logic gate gives an output of '1' only when all its inputs are '1'?",
    "options": ["OR gate", "NOT gate", "NAND gate", "AND gate"],
    "correctAnswer": "AND gate",
    "aiExplanation": "The AND gate performs a logical conjunction, meaning its output is 'True' (1) only if all of its inputs are 'True' (1)."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Atomic Number",
    "question": "The atomic number of an element is equal to the number of **_____** in its nucleus.",
    "options": ["Neutrons", "Protons", "Electrons", "Nucleons"],
    "correctAnswer": "Protons",
    "aiExplanation": "The atomic number (Z) uniquely identifies a chemical element and is equal to the number of protons found in the nucleus of every atom of that element."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Measurement (Micrometer Screw Gauge)",
    "question": "If the reading on a micrometer screw gauge is 5.37{mm}, the reading on the thimble scale is...",
    "options": ["37{mm}", "0.37{mm}", "37 divisions", "3.7{mm}"],
    "correctAnswer": "37 divisions",
    "aiExplanation": "The main scale reads 5.0{mm}. The decimal part 0.37{mm} is read from the thimble scale. Since the standard thimble scale has 50 divisions, each representing 0.01{mm}, the reading is frac{0.37}{0.01} = 37 divisions."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Radioactivity (Gamma Rays)",
    "question": "Gamma rays are essentially high-energy...",
    "options": ["Electrons", "Protons", "Neutrons", "Photons"],
    "correctAnswer": "Photons",
    "aiExplanation": "Gamma (gamma) rays are electromagnetic radiation (photons) of extremely high frequency and energy, usually emitted following alpha or beta decay."
  },
  {
    "subject": "Physics",
    "year": 2024,
    "topic": "Dimensional Analysis",
    "question": "The dimension of pressure is...",
    "options": ["[{MLT}^{-2}]", "[{ML}^{-1}{T}^{-2}]", "[{ML}^2{T}^{-2}]", "[{MLT}^{-1}]"],
    "correctAnswer": "[{ML}^{-1}{T}^{-2}]",
    "aiExplanation": "Pressure P = {Force}/{Area}. Force has dimensions [{MLT}^{-2}], Area has [{L}^2]. P = [{MLT}^{-2}] / [{L}^2] = [{ML}^{-1}{T}^{-2}]."
  },
  {
    "subject": "Physics",
    "year": 2023,
    "topic": "Digital Electronics",
    "question": "In digital electronics, the terms '1' and '0' usually represent...",
    "options": ["Attraction and repulsion", "High voltage and low voltage", "AC and DC", "Input and output"],
    "correctAnswer": "High voltage and low voltage",
    "aiExplanation": "In binary logic, the logic '1' represents a high voltage level (or 'on' state), and logic '0' represents a low voltage level (or 'off' state)."
  },
  {
    "subject": "Physics",
    "year": 2022,
    "topic": "Quanta (Planck's Constant)",
    "question": "The energy of a photon of light is given by E = hf. The term 'h' is known as...",
    "options": ["Wave speed", "Wavelength", "Planck's constant", "Frequency"],
    "correctAnswer": "Planck's constant",
    "aiExplanation": "Planck's constant (h) is a fundamental physical constant that quantifies the energy of a photon relative to its frequency."
  },
  {
    "subject": "Physics",
    "year": 2021,
    "topic": "Isotopes",
    "question": "Isotopes are atoms of the same element with the same number of **_____** but different numbers of **_____**.",
    "options": ["Electrons, protons", "Neutrons, protons", "Protons, neutrons", "Protons, electrons"],
    "correctAnswer": "Protons, neutrons",
    "aiExplanation": "Isotopes have the same atomic number (Z, number of protons) but different mass numbers (A) because they have a different number of neutrons."
  },
  {
    "subject": "Physics",
    "year": 2020,
    "topic": "Measurement (Errors)",
    "question": "If a measuring instrument registers a non-zero reading when it should read zero, the error is known as...",
    "options": ["Parallax error", "Random error", "Systematic error", "Zero error"],
    "correctAnswer": "Zero error",
    "aiExplanation": "A zero error is a specific type of systematic error where the instrument does not read zero when the quantity being measured is zero. This error must be subtracted from the final reading."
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
