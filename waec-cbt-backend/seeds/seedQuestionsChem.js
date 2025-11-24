// seedQuestions.js
const mongoose = require('mongoose');
const Question = require('../models/Question');
require('dotenv').config();

const sampleQuestions = [
  // ==========================================================
  // SECTION 1: Fundamental Chemistry and Structure (Q1 to Q20)
  // ==========================================================
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Atomic Structure",
    "question": "An element {X} has atomic number 17 and mass number 35. The number of neutrons in the nucleus of {X} is:",
    "options": ["17", "18", "35", "52"],
    "correctAnswer": "18",
    "aiExplanation": "The number of neutrons is calculated as: {Mass Number} - {Atomic Number}. 35 - 17 = 18."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Chemical Bonding",
    "question": "Which of the following compounds exhibits an electrovalent (ionic) bond?",
    "options": ["{CH}_4", "{HCl}", "{NaCl}", "{O}_2"],
    "correctAnswer": "{NaCl}",
    "aiExplanation": "Sodium chloride ({NaCl}) is formed by the transfer of electrons from Sodium ({Na}, a metal) to Chlorine ({Cl}, a non-metal), creating an electrostatic attraction (ionic bond)."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Separation Techniques",
    "question": "The best method for separating a mixture of ethanol (b.p. 78^circ{C}) and water (b.p. 100^circ{C}) is:",
    "options": ["Filtration", "Fractional distillation", "Evaporation", "Sublimation"],
    "correctAnswer": "Fractional distillation",
    "aiExplanation": "Fractional distillation is used to separate miscible liquids with close but distinct boiling points."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Periodic Table",
    "question": "Elements in the same group of the Periodic Table have the same number of:",
    "options": ["Shells", "Protons", "Neutrons", "Valence electrons"],
    "correctAnswer": "Valence electrons",
    "aiExplanation": "The group number (for representative elements) corresponds to the number of electrons in the outermost shell (valence electrons), which dictates their chemical properties."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "States of Matter",
    "question": "The conversion of a substance directly from solid to gas without passing through the liquid state is called:",
    "options": ["Melting", "Condensation", "Evaporation", "Sublimation"],
    "correctAnswer": "Sublimation",
    "aiExplanation": "Examples include solid carbon dioxide (dry ice) and iodine crystals."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Mole Concept",
    "question": "The volume occupied by 1 mole of any gas at standard temperature and pressure ({STP}) is:",
    "options": ["1.0 { dm}^3", "22.4 { dm}^3", "100 { cm}^3", "6.02 times 10^{23} { dm}^3"],
    "correctAnswer": "22.4 { dm}^3",
    "aiExplanation": "This is a fundamental definition based on Avogadro's Law. {STP} is 0^circ{C} (273{ K}) and 1{ atm} pressure."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Isotopes",
    "question": "Isotopes of an element have the same number of **_____** but different numbers of **_____**.",
    "options": ["Electrons, Protons", "Protons, Electrons", "Neutrons, Protons", "Protons, Neutrons"],
    "correctAnswer": "Protons, Neutrons",
    "aiExplanation": "Isotopes are atoms of the same element (same atomic number/protons) that have different mass numbers due to a variation in the number of neutrons."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Acids and Bases",
    "question": "A substance that produces hydrogen ions ({H}^+) as the only positive ions in aqueous solution is classified as a(n):",
    "options": ["Salt", "Base", "Acid", "Amphoteric oxide"],
    "correctAnswer": "Acid",
    "aiExplanation": "This is the Arrhenius definition of an acid. (e.g., {HCl} to {H}^+ + {Cl}^- in water)."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Kinetic Theory",
    "question": "Which state of matter has the strongest intermolecular forces of attraction?",
    "options": ["Solid", "Liquid", "Gas", "Plasma"],
    "correctAnswer": "Solid",
    "aiExplanation": "In solids, particles are held in fixed positions by strong forces, leading to definite shape and volume. Gases have the weakest forces."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Concentration",
    "question": "A solution that contains the maximum amount of solute that can be dissolved at a given temperature is called:",
    "options": ["Unsaturated", "Supersaturated", "Dilute", "Saturated"],
    "correctAnswer": "Saturated",
    "aiExplanation": "A saturated solution is at equilibrium, where the rate of dissolution equals the rate of crystallization."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Radioactivity",
    "question": "The type of radiation that is most penetrating and is uncharged is the:",
    "options": ["Alpha particle", "Beta particle", "Gamma ray", "Proton beam"],
    "correctAnswer": "Gamma ray",
    "aiExplanation": "Gamma rays are high-energy electromagnetic waves (photons) with no mass or charge. Alpha and beta particles are particulate radiation."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Chemical Formulae",
    "question": "What is the empirical formula of a compound with the molecular formula {C}_6{H}_{12}{O}_6?",
    "options": ["{C}_2{H}_4{O}_2", "{CH}_2{O}", "{CHO}", "{C}_6{H}_{12}{O}_6"],
    "correctAnswer": "{CH}_2{O}",
    "aiExplanation": "The empirical formula shows the simplest whole-number ratio of atoms. The common factor in 6, 12, 6 is 6, resulting in {C}_1{H}_2{O}_1."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Mixtures",
    "question": "A chemical substance that cannot be broken down into simpler substances by chemical means is an:",
    "options": ["Compound", "Mixture", "Element", "Isomer"],
    "correctAnswer": "Element",
    "aiExplanation": "Elements (e.g., Oxygen, Iron) are the fundamental building blocks of matter. Compounds (e.g., Water) can be broken down into elements."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Metallic Bonding",
    "question": "Metallic bonds are best described as the force of attraction between positive metal ions and:",
    "options": ["Neighboring metal ions", "Localized electrons", "A sea of mobile electrons", "Negative non-metal ions"],
    "correctAnswer": "A sea of mobile electrons",
    "aiExplanation": "Metallic bonding involves positive metal ions ({cations}) existing in a lattice surrounded by delocalized (mobile) electrons."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Separation Techniques",
    "question": "Distillation is primarily used for the purification of liquids based on differences in their:",
    "options": ["Solubility", "Density", "Boiling points", "Melting points"],
    "correctAnswer": "Boiling points",
    "aiExplanation": "Distillation separates components by selectively boiling a liquid and then condensing the resulting vapor back into a liquid form."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Quantum Numbers",
    "question": "The maximum number of electrons that can occupy the {p}-subshell is:",
    "options": ["2", "6", "10", "14"],
    "correctAnswer": "6",
    "aiExplanation": "The {p}-subshell contains three {p}-orbitals (p_x, p_y, p_z), and each orbital can hold a maximum of 2 electrons (3 times 2 = 6 electrons total)."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Oxidation States",
    "question": "What is the oxidation state of sulfur in the sulfate ion ({SO}_4^{2-})?",
    "options": ["+2", "+4", "+6", "+8"],
    "correctAnswer": "+6",
    "aiExplanation": "Let the oxidation state of {S} be x. x + 4(-2) = -2. x - 8 = -2. x = +6."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Allotropy",
    "question": "The existence of an element in two or more different forms in the same physical state (e.g., diamond and graphite) is termed:",
    "options": ["Isomerism", "Isotropy", "Allotropy", "Polymerization"],
    "correctAnswer": "Allotropy",
    "aiExplanation": "Allotropes are different structural modifications of an element (like Carbon, Sulfur, Phosphorus) in the same physical state."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Atomic Mass",
    "question": "The relative atomic mass of an element is the weighted average of the masses of its:",
    "options": ["Ions", "Isomers", "Isotopes", "Allotropes"],
    "correctAnswer": "Isotopes",
    "aiExplanation": "Relative atomic mass is calculated from the abundance and mass of each naturally occurring isotope of the element."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Mixtures",
    "question": "A colloidal system where liquid droplets are dispersed in a liquid medium is called a(n):",
    "options": ["Sol", "Gel", "Aerosol", "Emulsion"],
    "correctAnswer": "Emulsion",
    "aiExplanation": "An emulsion is a mixture of two or more liquids that are normally immiscible (unblendable or unmixable), such as oil and water, stabilized by an emulsifying agent."
  },

  // ==========================================================
  // SECTION 2: Reactions, Stoichiometry, and Energetics (Q21 to Q50)
  // ==========================================================
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Chemical Kinetics",
    "question": "Which of these factors will NOT increase the rate of a reaction?",
    "options": [
      "Increasing the temperature",
      "Using a catalyst",
      "Increasing the concentration of reactants",
      "Decreasing the surface area of solid reactants"
    ],
    "correctAnswer": "Decreasing the surface area of solid reactants",
    "aiExplanation": "Decreasing surface area reduces the points of contact between reactants, which decreases the frequency of effective collisions and thus slows the reaction rate."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Equilibrium (Le Chatelier)",
    "question": "For the reaction {N}_2({g}) + 3{H}_2({g}) rightleftharpoons 2{NH}_3({g}) quad Delta{H} = -92 { kJ/mol}, increasing the pressure will favour the formation of:",
    "options": ["{N}_2", "{H}_2", "{NH}_3", "Neither product nor reactant"],
    "correctAnswer": "{NH}_3",
    "aiExplanation": "By Le Chatelier's Principle, increasing pressure shifts the equilibrium to the side with fewer moles of gas. (Reactants: 1+3=4 moles; Product: 2 moles). The shift is to the right, favoring {NH}_3."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Redox Reactions",
    "question": "In the reaction {Zn} + {Cu}^{2+} to {Zn}^{2+} + {Cu}, the reducing agent is:",
    "options": ["{Zn}", "{Cu}^{2+}", "{Zn}^{2+}", "{Cu}"],
    "correctAnswer": "{Zn}",
    "aiExplanation": "Zinc ({Zn}) loses electrons ({Zn} to {Zn}^{2+} + 2{e}^-), undergoing oxidation. The substance oxidized is the reducing agent."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Stoichiometry",
    "question": "What is the mass of {NaOH} required to prepare 2 { dm}^3 of a 0.5 { mol/dm}^3 solution? ({Na}=23, {O}=16, {H}=1)",
    "options": ["40 { g}", "20 { g}", "80 { g}", "10 { g}"],
    "correctAnswer": "40 { g}",
    "aiExplanation": "Molar Mass of {NaOH} = 23+16+1 = 40 { g/mol}. Moles needed = Conc times Vol = 0.5 { mol/dm}^3 times 2 { dm}^3 = 1.0 { mole}. Mass = Moles times {MM} = 1.0 times 40 = 40 { g}."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Acids, Bases, and Salt",
    "question": "In a neutralization reaction, an acid reacts with a base to form:",
    "options": ["An oxide and water", "An acid salt and hydrogen", "A normal salt and water", "An acid and a base"],
    "correctAnswer": "A normal salt and water",
    "aiExplanation": "The reaction is: {Acid} + {Base} to {Salt} + {Water}. E.g., {HCl} + {NaOH} to {NaCl} + {H}_2{O}."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Thermodynamics",
    "question": "A reaction in which heat is absorbed from the surroundings is described as:",
    "options": ["Exothermic", "Endothermic", "Isothermal", "Adiabatic"],
    "correctAnswer": "Endothermic",
    "aiExplanation": "Endothermic reactions (Delta{H} > 0) absorb energy, causing the temperature of the surroundings to decrease. Exothermic reactions (Delta{H} < 0) release heat."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Catalysis",
    "question": "A catalyst increases the rate of a chemical reaction by:",
    "options": [
      "Increasing the temperature of the reactants",
      "Increasing the concentration of the products",
      "Lowering the activation energy",
      "Making the reaction more exothermic"
    ],
    "correctAnswer": "Lowering the activation energy",
    "aiExplanation": "A catalyst provides an alternative reaction pathway with a lower activation energy, thereby increasing the number of effective collisions. "
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Electrolysis",
    "question": "The electrode where oxidation takes place during electrolysis is the:",
    "options": ["Cathode", "Anode", "Electrolyte", "Salt bridge"],
    "correctAnswer": "Anode",
    "aiExplanation": "Oxidation (loss of electrons) occurs at the Anode, and reduction (gain of electrons) occurs at the Cathode. (An {Ox} {Red} {Cat})."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Equilibrium",
    "question": "At chemical equilibrium, the concentrations of reactants and products are:",
    "options": [
      "Equal",
      "Constant",
      "Zero",
      "Changing rapidly"
    ],
    "correctAnswer": "Constant",
    "aiExplanation": "Equilibrium is a dynamic state where the rate of the forward reaction equals the rate of the reverse reaction, leading to *constant* (but usually not equal) concentrations."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Redox Reactions",
    "question": "Which of the following processes involves reduction?",
    "options": ["{Fe}^{2+} to {Fe}^{3+}", "{Cl}^- to {Cl}_2", "{Cu}^{2+} + 2{e}^- to {Cu}", "{Mg} to {Mg}^{2+}"],
    "correctAnswer": "{Cu}^{2+} + 2{e}^- to {Cu}",
    "aiExplanation": "Reduction is the gain of electrons or a decrease in oxidation number. {Cu}^{2+} gaining 2 electrons to form {Cu} is a reduction."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Stoichiometry",
    "question": "If 10 { g} of calcium carbonate ({CaCO}_3) is reacted completely with excess hydrochloric acid, what volume of {CO}_2 gas is produced at {STP}? ({Ca}=40, {C}=12, {O}=16)",
    "options": ["1.12 { dm}^3", "2.24 { dm}^3", "4.48 { dm}^3", "22.4 { dm}^3"],
    "correctAnswer": "2.24 { dm}^3",
    "aiExplanation": "{MM} of {CaCO}_3 = 100 { g/mol}. Moles of {CaCO}_3 = 10/100 = 0.1 { mol}. From the equation {CaCO}_3 + 2{HCl} to {CaCl}_2 + {CO}_2 + {H}_2{O}, 1 { mole } {CaCO}_3 yields 1 { mole } {CO}_2. {Vol } {CO}_2 = 0.1 times 22.4 { dm}^3/ {mol} = 2.24 { dm}^3."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Rate Law",
    "question": "The rate of a reaction is proportional to the product of the concentration of reactants raised to some power. This is the definition of the:",
    "options": ["Equilibrium constant", "Rate equation (Rate law)", "Collision theory", "Activation energy"],
    "correctAnswer": "Rate equation (Rate law)",
    "aiExplanation": "The Rate Law mathematically relates the reaction rate to the molar concentrations of the reactants. {Rate} = k[{A}]^x[{B}]^y."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Acids and Bases ({pH})",
    "question": "A solution with a {pH} of 2 is **_____** times more acidic than a solution with a {pH} of 5.",
    "options": ["3", "100", "1000", "0.003"],
    "correctAnswer": "1000",
    "aiExplanation": "The {pH} scale is logarithmic (base 10). The difference is 5 - 2 = 3. The factor is 10^3 = 1000 times more acidic (higher {H}^+ concentration)."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Electrolysis (Faraday's Law)",
    "question": "The mass of a substance deposited during electrolysis is directly proportional to the quantity of electricity passed. This is a statement of:",
    "options": ["Ohm's Law", "Faraday's First Law", "Faraday's Second Law", "Avogadro's Law"],
    "correctAnswer": "Faraday's First Law",
    "aiExplanation": "Faraday's First Law of Electrolysis relates the mass (m) deposited to the charge (Q): m propto Q or m = zQ."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Heat of Reaction",
    "question": "The energy required to break one mole of a particular bond is called the:",
    "options": ["Heat of formation", "Heat of combustion", "Bond energy", "Activation energy"],
    "correctAnswer": "Bond energy",
    "aiExplanation": "Bond energy is the specific measure of the energy needed to break a chemical bond in one mole of gaseous molecules."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Redox Reactions",
    "question": "Which substance acts as an oxidizing agent in the reaction: {Cl}_2 + 2{I}^- to 2{Cl}^- + {I}_2?",
    "options": ["{Cl}_2", "{I}^-", "{Cl}^-", "{I}_2"],
    "correctAnswer": "{Cl}_2",
    "aiExplanation": "Chlorine ({Cl}_2) is reduced (oxidation state 0 to -1). The substance that is reduced is the oxidizing agent (it causes the oxidation of {I}^-)."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Stoichiometry",
    "question": "If 5 { L} of {H}_2 reacts with 2 { L} of {O}_2 to form water vapor, what volume of {H}_2 is left unreacted? (2{H}_2({g}) + {O}_2({g}) to 2{H}_2{O}({g}))",
    "options": ["1 { L}", "2 { L}", "3 { L}", "4 { L}"],
    "correctAnswer": "1 { L}",
    "aiExplanation": "Based on the 2:1 mole ratio (Gay-Lussac's Law of Combining Volumes), 2 { L} of {O}_2 reacts with 2 times 2 { L} = 4 { L} of {H}_2. {H}_2 unreacted = 5 { L} - 4 { L} = 1 { L}."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Solubility",
    "question": "An increase in temperature usually **_____** the solubility of most solids in a liquid solvent.",
    "options": ["Decreases", "Increases", "Does not affect", "First decreases then increases"],
    "correctAnswer": "Increases",
    "aiExplanation": "Dissolving most solids is an endothermic process. By Le Chatelier's Principle, increasing temperature shifts the equilibrium to the right (dissolving), increasing solubility."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Hydrolysis",
    "question": "A salt solution formed from a strong acid and a weak base will be:",
    "options": ["Neutral", "Alkaline", "Acidic", "Amphoteric"],
    "correctAnswer": "Acidic",
    "aiExplanation": "The cation of the weak base hydrolyzes water to produce {H}^+ ions, resulting in an acidic solution. (e.g., {NH}_4{Cl})."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Electrochemistry",
    "question": "In a voltaic (galvanic) cell, chemical energy is converted to:",
    "options": ["Heat energy", "Mechanical energy", "Electrical energy", "Light energy"],
    "correctAnswer": "Electrical energy",
    "aiExplanation": "Voltaic cells use spontaneous redox reactions to generate a flow of electrons (electrical energy). Electrolytic cells use electrical energy to drive non-spontaneous reactions."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Stoichiometry",
    "question": "The term **limiting reactant** in a chemical reaction refers to the reactant that:",
    "options": [
      "Has the highest molar mass",
      "Is left over after the reaction",
      "Is used up completely and determines the amount of product",
      "Reacts the slowest"
    ],
    "correctAnswer": "Is used up completely and determines the amount of product",
    "aiExplanation": "The limiting reactant dictates the theoretical yield of the products, as the reaction stops once it is completely consumed."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Chemical Equilibrium",
    "question": "The **equilibrium constant** ({K}_c) for a reaction is a measure of the reaction's:",
    "options": ["Speed", "Heat released", "Extent of reaction", "Activation energy"],
    "correctAnswer": "Extent of reaction",
    "aiExplanation": "A large {K}_c means the equilibrium lies far to the right (products favored). A small {K}_c means the equilibrium lies to the left (reactants favored). It only changes with temperature."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Acid-Base (Lewis)",
    "question": "According to the Lewis concept, a base is a substance that is an electron pair:",
    "options": ["Donor", "Acceptor", "Proton donor", "Proton acceptor"],
    "correctAnswer": "Donor",
    "aiExplanation": "Lewis definition: An acid is an electron pair acceptor, and a base is an electron pair donor. (Contrast with Bronsted-Lowry: {Acid} is {H}^+ donor, {Base} is {H}^+ acceptor)."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Kinetics",
    "question": "Which of these is the most effective way to store reactive chemicals like {Na} metal?",
    "options": ["In water", "Exposed to air", "Under kerosene/oil", "In dilute acid"],
    "correctAnswer": "Under kerosene/oil",
    "aiExplanation": "Highly reactive alkali metals like Sodium ({Na}) and Potassium ({K}) must be stored under kerosene or mineral oil to prevent contact with moisture and oxygen in the air."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Thermodynamics",
    "question": "The term 'enthalpy' ({H}) is a measure of the **_____** content of a system.",
    "options": ["Temperature", "Entropy", "Heat", "Pressure"],
    "correctAnswer": "Heat",
    "aiExplanation": "Enthalpy is the total heat content of a system at constant pressure. Delta{H} is the heat absorbed or evolved during a reaction."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Indicators",
    "question": "Which acid-base indicator turns red in the presence of an excess of alkali?",
    "options": ["Methyl orange", "Litmus", "Phenolphthalein", "Universal indicator"],
    "correctAnswer": "Phenolphthalein",
    "aiExplanation": "Phenolphthalein is colorless in acidic and neutral solutions but turns pink/red in alkaline solutions ({pH} > 8.3). Methyl orange is yellow/orange in alkali."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Stoichiometry (Yield)",
    "question": "The ratio of the actual yield of a product to the theoretical yield, expressed as a percentage, is the:",
    "options": ["Mole ratio", "Limiting ratio", "Percentage composition", "Percentage yield"],
    "correctAnswer": "Percentage yield",
    "aiExplanation": "{Percentage Yield} = ({Actual Yield} / {Theoretical Yield}) times 100%."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Gas Laws",
    "question": "Charles' Law states that for a fixed mass of gas at constant pressure, the volume is directly proportional to its:",
    "options": ["Celsius temperature", "Pressure", "Absolute temperature", "Density"],
    "correctAnswer": "Absolute temperature",
    "aiExplanation": "Charles' Law is {V} propto {T} (where {T} is in Kelvin, the absolute scale). {V}/{T} = {constant}."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Hydrolysis",
    "question": "The reaction of an ester with a hot aqueous solution of sodium hydroxide is known as:",
    "options": ["Esterification", "Saponification", "Hydrogenation", "Polymerization"],
    "correctAnswer": "Saponification",
    "aiExplanation": "Saponification is the alkaline hydrolysis of an ester (typically a fat or oil) to produce an alcohol and a carboxylate salt (soap)."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Ionic Equations",
    "question": "The spectator ions in the reaction {BaCl}_2({aq}) + {Na}_2{SO}_4({aq}) to {BaSO}_4({s}) + 2{NaCl}({aq}) are:",
    "options": ["{Ba}^{2+} and {SO}_4^{2-}", "{Na}^+ and {Cl}^-", "{BaSO}_4 and {NaCl}", "{BaCl}_2 and {Na}_2{SO}_4"],
    "correctAnswer": "{Na}^+ and {Cl}^-",
    "aiExplanation": "Spectator ions are those that remain dissolved and unchanged on both sides of the net ionic equation. The net ionic equation is {Ba}^{2+}({aq}) + {SO}_4^{2-}({aq}) to {BaSO}_4({s})."
  },

  // ==========================================================
  // SECTION 3: Inorganic and Environmental Chemistry (Q51 to Q80)
  // ==========================================================
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Halogens",
    "question": "The halogen that is a liquid at room temperature and pressure is:",
    "options": ["Fluorine", "Chlorine", "Bromine", "Iodine"],
    "correctAnswer": "Bromine",
    "aiExplanation": "Fluorine ({F}_2) and Chlorine ({Cl}_2) are gases; Bromine ({Br}_2) is a red-brown liquid; Iodine ({I}_2) is a grey-black solid."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Water Treatment",
    "question": "The addition of chlorine to water during treatment is primarily for:",
    "options": ["Softening the water", "Removing suspended solids", "Killing harmful bacteria", "Improving the taste"],
    "correctAnswer": "Killing harmful bacteria",
    "aiExplanation": "Chlorination is a disinfection process used to kill or inactivate pathogenic microorganisms in drinking water."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Metals (Reactivity)",
    "question": "Which of these metals will displace hydrogen from dilute hydrochloric acid?",
    "options": ["Copper ({Cu})", "Silver ({Ag})", "Zinc ({Zn})", "Gold ({Au})"],
    "correctAnswer": "Zinc ({Zn})",
    "aiExplanation": "Metals above hydrogen in the electrochemical series (like {Zn}) are more reactive and can displace hydrogen from dilute acids. {Cu}, {Ag}, {Au} are below {H} and cannot."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Air Pollution",
    "question": "The main component of smog that causes respiratory problems and acid rain is:",
    "options": ["Nitrogen gas", "Carbon monoxide", "Sulphur dioxide", "Argon gas"],
    "correctAnswer": "Sulphur dioxide",
    "aiExplanation": "Sulphur dioxide ({SO}_2), mainly from burning fossil fuels, is a major air pollutant that irritates the lungs and reacts with water to form sulfuric acid ({H}_2{SO}_4, a component of acid rain)."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Non-metals (Carbon)",
    "question": "Graphite is used as a lubricant and in pencil cores because its layers are held by:",
    "options": ["Strong covalent bonds", "Ionic bonds", "Weak van der Waals forces", "Metallic bonds"],
    "correctAnswer": "Weak van der Waals forces",
    "aiExplanation": "In graphite, carbon atoms within layers are covalently bonded, but the layers are held together by weak van der Waals forces, allowing them to slide easily over one another."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Alkali Metals",
    "question": "Alkali metals (Group {I}) are characterized by their:",
    "options": [
      "High ionization energies and low reactivity",
      "Low ionization energies and high reactivity",
      "Ability to form anions easily",
      "High melting points"
    ],
    "correctAnswer": "Low ionization energies and high reactivity",
    "aiExplanation": "Alkali metals have one valence electron, which they readily lose (low ionization energy) to form stable {+1} ions, making them the most reactive metals."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Hard Water",
    "question": "Temporary hardness of water is caused by the presence of dissolved:",
    "options": [
      "Sulphates of Calcium and Magnesium",
      "Chlorides of Sodium and Potassium",
      "Bicarbonates of Calcium and Magnesium",
      "Nitrates of Sodium and Calcium"
    ],
    "correctAnswer": "Bicarbonates of Calcium and Magnesium",
    "aiExplanation": "Temporary hardness is due to {Ca}({HCO}_3)_2 and {Mg}({HCO}_3)_2. It can be removed by boiling."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Industrial Processes",
    "question": "The process used for the manufacture of ammonia gas is the:",
    "options": ["Frasch process", "Haber process", "Contact process", "Blast furnace process"],
    "correctAnswer": "Haber process",
    "aiExplanation": "The Haber process is the industrial method for synthesizing ammonia from atmospheric nitrogen ({N}_2) and hydrogen ({H}_2)."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Oxides",
    "question": "Which of these oxides will react with both acids and bases?",
    "options": ["{Na}_2{O}", "{SO}_2", "{Al}_2{O}_3", "{CaO}"],
    "correctAnswer": "{Al}_2{O}_3",
    "aiExplanation": "Amphoteric oxides, such as {Al}_2{O}_3 and {ZnO}, can react with both acids (acting as a base) and bases (acting as an acid). {Na}_2{O} and {CaO} are basic oxides; {SO}_2 is an acidic oxide."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Extraction of Metals",
    "question": "The main ore from which aluminum is extracted is:",
    "options": ["Haematite", "Galena", "Bauxite", "Magnetite"],
    "correctAnswer": "Bauxite",
    "aiExplanation": "Bauxite, primarily hydrated aluminum oxide ({Al}_2{O}_3 cdot {x}{H}_2{O}), is the chief ore of aluminum. Iron is extracted from Haematite and Magnetite."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Transition Metals",
    "question": "A characteristic property of transition metals is their ability to form compounds with:",
    "options": [
      "Only one oxidation state",
      "No color",
      "Variable oxidation states",
      "Fixed valency of +1"
    ],
    "correctAnswer": "Variable oxidation states",
    "aiExplanation": "Transition metals can lose varying numbers of {s} and {d} orbital electrons, leading to multiple stable oxidation states (e.g., {Fe}^{2+} and {Fe}^{3+})."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Noble Gases",
    "question": "The inert nature of the noble gases is due to their:",
    "options": [
      "High boiling points",
      "Full valence electron shells",
      "Low atomic masses",
      "Liquefaction at low temperatures"
    ],
    "correctAnswer": "Full valence electron shells",
    "aiExplanation": "Noble gases (Group 18) have a stable octet (or duet for {He}), which means they are chemically unreactive or 'inert'."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Metallurgy",
    "question": "The removal of impurities from an ore before reduction is referred to as:",
    "options": ["Sintering", "Roasting", "Concentration (or Beneficiation)", "Smelting"],
    "correctAnswer": "Concentration (or Beneficiation)",
    "aiExplanation": "Ore concentration is the process of physically or chemically separating the valuable minerals from the unwanted gangue (impurities) before the high-temperature processes like roasting or smelting."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Industrial Processes",
    "question": "The main raw materials required for the manufacture of cement are:",
    "options": [
      "Limestone and carbon",
      "Limestone and clay",
      "Sand and gravel",
      "Gypsum and water"
    ],
    "correctAnswer": "Limestone and clay",
    "aiExplanation": "Cement is primarily made by heating a mixture of limestone ({CaCO}_3) and clay ({Al}_2{O}_3, {SiO}_2) in a rotary kiln."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Acid Rain",
    "question": "Which substance, when dissolved in rainwater, contributes most to acid rain?",
    "options": ["{CO}_2", "{N}_2", "{SO}_3", "{CH}_4"],
    "correctAnswer": "{SO}_3",
    "aiExplanation": "Sulphur trioxide ({SO}_3), formed by the oxidation of {SO}_2, reacts with water to form strong sulfuric acid: {SO}_3 + {H}_2{O} to {H}_2{SO}_4."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Alloys",
    "question": "An alloy of copper and zinc is known as:",
    "options": ["Bronze", "Steel", "Solder", "Brass"],
    "correctAnswer": "Brass",
    "aiExplanation": "Brass is an alloy of Copper ({Cu}) and Zinc ({Zn}). Bronze is an alloy of Copper and Tin ({Sn})."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Water (Reactions)",
    "question": "The reaction of steam with red-hot carbon produces a mixture of {CO} and {H}_2 called:",
    "options": ["Producer gas", "Synthesis gas (Water gas)", "Coal gas", "Natural gas"],
    "correctAnswer": "Synthesis gas (Water gas)",
    "aiExplanation": "The reaction is {C}({s}) + {H}_2{O}({g}) to {CO}({g}) + {H}_2({g}). This is an important industrial feedstock known as water gas or synthesis gas."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Chlorine",
    "question": "The industrial preparation of chlorine gas involves the electrolysis of concentrated brine (sodium chloride solution) in the:",
    "options": ["Contact tower", "Catalytic converter", "Blast furnace", "Diaphragm cell (or Chlor-alkali process)"],
    "correctAnswer": "Diaphragm cell (or Chlor-alkali process)",
    "aiExplanation": "The Chlor-alkali process electrolyzes aqueous {NaCl} (brine) to produce Chlorine gas, Sodium Hydroxide, and Hydrogen gas."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Gases (Hydrogen)",
    "question": "Hydrogen gas is generally prepared in the laboratory by reacting dilute acids with:",
    "options": ["Copper ({Cu})", "Potassium ({K})", "Sodium ({Na})", "Zinc ({Zn})"],
    "correctAnswer": "Zinc ({Zn})",
    "aiExplanation": "Zinc is a moderately reactive metal that safely displaces hydrogen from dilute acids: {Zn} + 2{HCl} to {ZnCl}_2 + {H}_2. Highly reactive metals like {K} and {Na} are too vigorous and dangerous."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Metallurgy",
    "question": "During the extraction of iron, limestone ({CaCO}_3) is added to the blast furnace to:",
    "options": [
      "Increase the temperature",
      "Act as a catalyst",
      "Reduce the iron oxide",
      "Remove impurities (as slag)"
    ],
    "correctAnswer": "Remove impurities (as slag)",
    "aiExplanation": "Limestone decomposes to Calcium Oxide ({CaO}), which acts as a flux. It reacts with the acidic impurities (e.g., {SiO}_2) to form molten slag ({CaSiO}_3), which is easily tapped off."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Ammonia",
    "question": "Ammonia gas is collected by the downward delivery of air because it is:",
    "options": ["Insoluble in water", "Denser than air", "Lighter than air", "Acidic"],
    "correctAnswer": "Lighter than air",
    "aiExplanation": "Ammonia is less dense than air ({MM} {NH}_3 = 17 { g/mol}, {MM} Air approx 29 { g/mol}) and highly soluble in water, so it is collected by downward delivery (upward displacement) of air."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Pollution",
    "question": "The primary substance in the atmosphere responsible for the depletion of the ozone layer is:",
    "options": ["{CO}_2", "{SO}_2", "{CFC}s (Chlorofluorocarbons)", "Methane"],
    "correctAnswer": "{CFC}s (Chlorofluorocarbons)",
    "aiExplanation": "CFCs release chlorine free radicals in the stratosphere, which catalyze the decomposition of ozone ({O}_3) molecules."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Sulphuric Acid",
    "question": "Sulphuric acid acts as a dehydrating agent because it:",
    "options": [
      "Is a strong acid",
      "Is non-volatile",
      "Has a high affinity for water",
      "Is an oxidizing agent"
    ],
    "correctAnswer": "Has a high affinity for water",
    "aiExplanation": "Concentrated {H}_2{SO}_4 readily removes water molecules from compounds (dehydration), as seen in its reaction with sugar or ethanol."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Group II Metals",
    "question": "Which of the following is commonly used as an antacid to neutralize stomach acidity?",
    "options": ["{NaOH}", "{CaCO}_3", "{Mg}({OH})_2", "{HNO}_3"],
    "correctAnswer": "{Mg}({OH})_2",
    "aiExplanation": "Magnesium hydroxide ({Mg}({OH})_2, milk of magnesia) is a weak base used as an antacid. {NaOH} is too caustic; {HNO}_3 is an acid."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Air",
    "question": "The noble gas used in filling electric filament light bulbs to prevent the vaporization of the filament is:",
    "options": ["Helium", "Neon", "Argon", "Xenon"],
    "correctAnswer": "Argon",
    "aiExplanation": "Argon is cheap, chemically inert, and denser than {He} or {Ne}, which makes it effective at reducing the rate of tungsten evaporation at high temperatures."
  },

  // ==========================================================
  // SECTION 4: Organic Chemistry (Q81 to Q100)
  // ==========================================================
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Alkanes",
    "question": "The general molecular formula for the alkane homologous series is:",
    "options": ["{C}_n{H}_{2n}", "{C}_n{H}_{2n-2}", "{C}_n{H}_{2n+2}", "{C}_n{H}_{2n+1}"],
    "correctAnswer": "{C}_n{H}_{2n+2}",
    "aiExplanation": "Alkanes are saturated hydrocarbons containing only single bonds. (Alkenes: {C}_n{H}_{2n}; Alkynes: {C}_n{H}_{2n-2})."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Functional Groups",
    "question": "The functional group characterizing the alkanoic acids (carboxylic acids) is:",
    "options": ["-{OH}", "-{CHO}", "-{COOH}", "-{COO}{R}"],
    "correctAnswer": "-{COOH}",
    "aiExplanation": "The -{COOH} group is the carboxyl functional group. -{OH} is alcohol; -{CHO} is aldehyde; -{COO}{R} is ester."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Alkenes (Reactions)",
    "question": "The reaction of ethene ({C}_2{H}_4) with bromine water (orange-brown) causes the color to disappear. This is a test for:",
    "options": ["Saturation", "Polymerization", "Unsaturation", "Substitution"],
    "correctAnswer": "Unsaturation",
    "aiExplanation": "The decolorization of bromine water is a classic test for unsaturation (presence of double or triple bonds). It is an addition reaction where bromine adds across the double bond."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Polymers",
    "question": "The process by which small organic molecules (monomers) are linked to form giant molecules (polymers) is:",
    "options": ["Cracking", "Fermentation", "Polymerization", "Hydrolysis"],
    "correctAnswer": "Polymerization",
    "aiExplanation": "Polymerization can be addition or condensation. For example, ethene monomers polymerize to form polythene."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Alkanols",
    "question": "The complete oxidation of a primary alkanol (e.g., ethanol) first yields an aldehyde and finally a(n):",
    "options": ["Ketone", "Alkane", "Alkenoate", "Alkanoic acid"],
    "correctAnswer": "Alkanoic acid",
    "aiExplanation": "Primary Alcohol to Aldehyde to Carboxylic Acid. Secondary Alcohols oxidize to Ketones."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Isomerism",
    "question": "Isomers are organic compounds with the same molecular formula but different:",
    "options": ["Molecular weights", "Empirical formulae", "Structural formulae", "Physical states"],
    "correctAnswer": "Structural formulae",
    "aiExplanation": "Isomerism occurs when compounds share the same formula but have different arrangements of atoms in space (structural or stereoisomers)."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Alkanes (Preparation)",
    "question": "Natural gas is composed mainly of the simplest alkane, which is:",
    "options": ["Ethane", "Propane", "Methane", "Butane"],
    "correctAnswer": "Methane",
    "aiExplanation": "Methane ({CH}_4) typically makes up the largest proportion (sim 70%-90%) of natural gas."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Alkanoates (Esters)",
    "question": "The reaction between an alkanoic acid and an alkanol in the presence of an acid catalyst produces:",
    "options": ["A soap", "An ester and water", "An ether", "A ketone"],
    "correctAnswer": "An ester and water",
    "aiExplanation": "This reaction is called esterification: {Alkanoic Acid} + {Alkanol} rightleftharpoons {Ester} + {Water}. Esters are responsible for the fruity smells of many flowers and fruits."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Crude Oil",
    "question": "The fraction of crude oil with the lowest boiling point, obtained from fractional distillation, is:",
    "options": ["Kerosene", "Diesel", "Refinery gas", "Lubricating oil"],
    "correctAnswer": "Refinery gas",
    "aiExplanation": "Crude oil is separated into fractions based on boiling points. Refinery gases (e.g., propane and butane) have the lowest boiling points and are collected at the top of the fractionating column."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Carbohydrates",
    "question": "Glucose and fructose are monosaccharides with the same molecular formula ({C}_6{H}_{12}{O}_6) but different functional groups. They are examples of:",
    "options": ["Tautomers", "Stereoisomers", "Chain isomers", "Functional group isomers"],
    "correctAnswer": "Functional group isomers",
    "aiExplanation": "Glucose is an aldehyde sugar (aldose), and fructose is a ketone sugar (ketose). They are isomers because they have the same formula but different functional groups."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Nomenclature",
    "question": "The IUPAC name for {CH}_3{CH}_2{CH}({CH}_3){CH}_3 is:",
    "options": ["2-Methylbutane", "Pentane", "2-Ethylpropane", "3-Methylbutane"],
    "correctAnswer": "2-Methylbutane",
    "aiExplanation": "The longest carbon chain is 4 carbons (butane). The methyl ({CH}_3) substituent is on the second carbon. (Note: {CH}_3{CH}_2{CH}({CH}_3){CH}_3 is not 3-methylbutane, which would require numbering from the other end and is incorrect naming for this structure)."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Fermentation",
    "question": "The conversion of sugars into ethanol and carbon dioxide using yeast is known as:",
    "options": ["Hydrolysis", "Distillation", "Fermentation", "Saponification"],
    "correctAnswer": "Fermentation",
    "aiExplanation": "Yeast enzymes (zymase) break down glucose ({C}_6{H}_{12}{O}_6) into ethanol ({C}_2{H}_5{OH}) and carbon dioxide ({CO}_2) under anaerobic conditions."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Alkanes (Reactions)",
    "question": "The characteristic reaction of saturated hydrocarbons (alkanes) under normal conditions is:",
    "options": ["Addition", "Polymerization", "Substitution", "Oxidation"],
    "correctAnswer": "Substitution",
    "aiExplanation": "Alkanes primarily undergo substitution reactions (e.g., halogenation in the presence of {UV} light) because they lack the pi-bonds necessary for addition reactions."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Isomerism",
    "question": "Which of these pairs of organic compounds are structural isomers of each other?",
    "options": [
      "Ethane and ethene",
      "Propan-1-ol and propan-2-ol",
      "Ethanol and ethanal",
      "Methanol and ethanol"
    ],
    "correctAnswer": "Propan-1-ol and propan-2-ol",
    "aiExplanation": "Propan-1-ol ({CH}_3{CH}_2{CH}_2{OH}) and propan-2-ol ({CH}_3{CH}({OH}){CH}_3) share the formula {C}_3{H}_8{O} but differ in the position of the -{OH} group (positional isomers)."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Fats and Oils",
    "question": "Hardening of oils to produce margarine is achieved by the process of:",
    "options": ["Oxidation", "Esterification", "Hydrogenation", "Saponification"],
    "correctAnswer": "Hydrogenation",
    "aiExplanation": "Hydrogenation is the addition of hydrogen across the double bonds in unsaturated oils (e.g., vegetable oils) to convert them into saturated, solid fats (e.g., margarine)."
  },
  {
    "subject": "Chemistry",
    "year": 2024,
    "topic": "Homologous Series",
    "question": "Successive members of a homologous series differ in their molecular formula by a unit of:",
    "options": ["{CH}", "{CH}_2", "{CH}_3", "{CH}_4"],
    "correctAnswer": "{CH}_2",
    "aiExplanation": "Homologous series members (e.g., {CH}_4, {C}_2{H}_6, {C}_3{H}_8) have similar chemical properties and differ by one {CH}_2 group, causing a regular gradation in physical properties."
  },
  {
    "subject": "Chemistry",
    "year": 2023,
    "topic": "Carboxylic Acids",
    "question": "Which of the following organic compounds will turn blue litmus paper red?",
    "options": ["Ethanol", "Ethane", "Ethanamide", "Ethanoic acid"],
    "correctAnswer": "Ethanoic acid",
    "aiExplanation": "Acids turn blue litmus red. Ethanoic acid (acetic acid, {CH}_3{COOH}) is a weak acid due to the presence of the carboxyl group."
  },
  {
    "subject": "Chemistry",
    "year": 2022,
    "topic": "Alkanols",
    "question": "The classification of butan-2-ol is a **_____** alkanol.",
    "options": ["Primary", "Secondary", "Tertiary", "Quaternary"],
    "correctAnswer": "Secondary",
    "aiExplanation": "In butan-2-ol, the hydroxyl group ({OH}) is attached to a carbon atom that is bonded to two other carbon atoms, classifying it as a secondary alcohol."
  },
  {
    "subject": "Chemistry",
    "year": 2021,
    "topic": "Fossil Fuels",
    "question": "The chemical process used to break down long-chain hydrocarbon molecules into shorter, more useful fractions is:",
    "options": ["Refining", "Polymerization", "Cracking", "Distillation"],
    "correctAnswer": "Cracking",
    "aiExplanation": "Cracking (thermal or catalytic) breaks large, less useful fractions (like heavy fuel oil) into smaller, more valuable fractions (like gasoline and kerosene)."
  },
  {
    "subject": "Chemistry",
    "year": 2020,
    "topic": "Organic Compounds",
    "question": "The burning of hydrocarbons in excess air is known as:",
    "options": ["Incomplete combustion", "Substitution", "Complete combustion", "Pyrolysis"],
    "correctAnswer": "Complete combustion",
    "aiExplanation": "Complete combustion occurs when sufficient oxygen is available, yielding only carbon dioxide ({CO}_2), water ({H}_2{O}), and heat."
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    //await Question.deleteMany({});
    await Question.insertMany(sampleQuestions);

    console.log(`✅ Seeded {sampleQuestions.length} questions successfully!`);
    mongoose.disconnect();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    mongoose.disconnect();
  }
}

seed();
