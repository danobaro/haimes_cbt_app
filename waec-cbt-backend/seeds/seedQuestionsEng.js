// seedQuestions.js
const mongoose = require('mongoose');
const Question = require('../models/Question');
require('dotenv').config();

const sampleQuestions = [
  // ==============================================
  // SECTION 1: Lexis and Structure (Concord, Tenses, Prepositions)
  // ==============================================
  {
    subject: "English Language",
    year: 2023,
    topic: "Concord (Neither...nor)",
    question: "Neither the children nor their father **_____** at the ceremony yesterday.",
    options: ["was", "were", "are", "have been"],
    correctAnswer: "was",
    aiExplanation: "In sentences joined by 'neither...nor', the verb agrees with the subject closest to it (the rule of proximity). Since 'father' (singular) is closer to the verb, the singular verb 'was' is required. 'Yesterday' confirms the past tense."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Tense (Present Perfect Continuous)",
    question: "He **_____** for the examination since last year.",
    options: ["is preparing", "has been preparing", "had prepared", "was preparing"],
    correctAnswer: "has been preparing",
    aiExplanation: "The phrase 'since last year' indicates an action that started in the past and is still ongoing or has just been completed. This requires the Present Perfect Continuous tense."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Prepositions (Specific Usage)",
    question: "The little boy is highly allergic **_____** cat fur.",
    options: ["to", "at", "with", "for"],
    correctAnswer: "to",
    aiExplanation: "The adjective 'allergic' is always followed by the preposition 'to' when indicating the substance that causes the reaction."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Phrasal Verbs",
    question: "The meeting was **called off** due to the heavy rain. 'Called off' means the meeting was...",
    options: ["postponed", "cancelled", "started", "continued"],
    correctAnswer: "cancelled",
    aiExplanation: "The phrasal verb 'call off' means to cancel a planned event."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Modal Verbs",
    question: "You **_____** not enter the classroom without permission; it is strictly forbidden.",
    options: ["must", "can", "may", "should"],
    correctAnswer: "must",
    aiExplanation: "'Must' is used to express strong obligation, prohibition, or necessity, which matches the tone set by 'strictly forbidden'."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Quantifiers",
    question: "She put **_____** sugar in her tea than was necessary, making it too sweet.",
    options: ["many", "few", "little", "too much"],
    correctAnswer: "too much",
    aiExplanation: "'Sugar' is an uncountable noun. 'Too much' is the correct quantifier to use with uncountable nouns, expressing an excessive amount."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Conditionals (Type 3)",
    question: "If I **_____** known he was ill, I would have visited him.",
    options: ["had", "have", "had had", "had been"],
    correctAnswer: "had been",
    aiExplanation: "This is a Type 3 Conditional sentence, referring to an unreal past condition. The clause usually requires the Past Perfect Tense. The verb 'to know' as a state verb fits the context."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Adjectives (Order)",
    question: "We saw a **_____** elephant in the zoo.",
    options: ["large black African", "black large African", "African large black", "large African black"],
    correctAnswer: "large black African",
    aiExplanation: "The standard order of adjectives is Size (large) > Colour (black) > Origin (African)."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Relative Pronouns",
    question: "The girl **_____** father is a professor won the scholarship.",
    options: ["who", "whom", "whose", "which"],
    correctAnswer: "whose",
    aiExplanation: "'Whose' is the possessive relative pronoun used to show possession (the father belonging to the girl)."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Substitution",
    question: "We should avoid asking personal questions **_____** to the main topic.",
    options: ["relevant", "irrelevant", "pertaining", "necessary"],
    correctAnswer: "irrelevant",
    aiExplanation: "The context suggests avoiding questions that are not related. 'Irrelevant' means not connected or pertinent."
  },

  // ==============================================
  // SECTION 2: Synonyms and Antonyms
  // ==============================================
  {
    subject: "English Language",
    year: 2023,
    topic: "Synonyms (Adjective)",
    question: "The witness gave a **lucid** account of the accident. Choose the word nearest in meaning to the word in bold.",
    options: ["confusing", "clear", "false", "lengthy"],
    correctAnswer: "clear",
    aiExplanation: "'Lucid' means expressed clearly; easy to understand. 'Clear' is the best synonym."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Antonyms (Verb)",
    question: "The two parties were forced to **amalgamate** their resources. Choose the word opposite in meaning to the word in bold.",
    options: ["merge", "separate", "combine", "unite"],
    correctAnswer: "separate",
    aiExplanation: "'Amalgamate' means to combine or unite to form one organization or structure. The opposite is 'separate'."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Synonyms (Noun)",
    question: "There was **pandemonium** in the hall after the explosion. Choose the word nearest in meaning to the word in bold.",
    options: ["peace", "order", "chaos", "excitement"],
    correctAnswer: "chaos",
    aiExplanation: "'Pandemonium' means wild and noisy disorder or confusion; 'chaos' is the closest synonym."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Antonyms (Adjective)",
    question: "The crowd was **sparse** at the beginning of the concert. Choose the word opposite in meaning to the word in bold.",
    options: ["thin", "scattered", "dense", "few"],
    correctAnswer: "dense",
    aiExplanation: "'Sparse' means thinly dispersed or scattered. The opposite is 'dense' or numerous."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Synonyms (Verb)",
    question: "The team will **commence** training next week. Choose the word nearest in meaning to the word in bold.",
    options: ["postpone", "stop", "end", "begin"],
    correctAnswer: "begin",
    aiExplanation: "'Commence' means to begin or start."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Antonyms (Adverb)",
    question: "He answered the question **candidly**. Choose the word opposite in meaning to the word in bold.",
    options: ["frankly", "honestly", "deceitfully", "openly"],
    correctAnswer: "deceitfully",
    aiExplanation: "'Candidly' means in an open and honest way. The opposite is 'deceitfully' (dishonestly)."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Synonyms (Adverb)",
    question: "She accepted the award **grudgingly**. Choose the word nearest in meaning to the word in bold.",
    options: ["willingly", "unwillingly", "happily", "modestly"],
    correctAnswer: "unwillingly",
    aiExplanation: "'Grudgingly' means in a reluctant or resentful manner."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Antonyms (Noun)",
    question: "His presentation lacked **coherence**. Choose the word opposite in meaning to the word in bold.",
    options: ["consistency", "vagueness", "logic", "clarity"],
    correctAnswer: "vagueness",
    aiExplanation: "'Coherence' means the quality of being logical and consistent. The opposite idea is 'vagueness' (lack of clarity or definiteness)."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Synonyms (Prepositional Phrase)",
    question: "The car was damaged **beyond repair**. Choose the phrase nearest in meaning to the phrase in bold.",
    options: ["slightly damaged", "fixable", "irreparably", "easily fixed"],
    correctAnswer: "irreparably",
    aiExplanation: "'Beyond repair' means it cannot be fixed. 'Irreparably' means impossible to rectify or mend."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Antonyms (Verb)",
    question: "The argument served only to **exacerbate** the tension. Choose the word opposite in meaning to the word in bold.",
    options: ["worsen", "aggravate", "alleviate", "intensify"],
    correctAnswer: "alleviate",
    aiExplanation: "'Exacerbate' means to make a problem, bad situation, or negative feeling worse. The opposite is 'alleviate' (to make suffering, deficiency, or a problem less severe)."
  },

  // ==============================================
  // SECTION 3: Oral English (Vowel/Consonant/Stress)
  // ==============================================
  {
    subject: "English Language",
    year: 2023,
    topic: "Vowel Sounds (/iː/)",
    question: "Which of the following words has the same vowel sound as the 'ea' in 'leave'?",
    options: ["live", "hit", "bead", "debt"],
    correctAnswer: "bead",
    aiExplanation: "'Leave' contains the long high front vowel sound /iː/. 'Bead' also contains the /iː/ sound. 'Live' and 'hit' contain the short /ɪ/ sound."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Consonant Sounds (/ʃ/)",
    question: "Which of the following words has the consonant sound /ʃ/ (as in 'shop')?",
    options: ["vision", "measure", "cushion", "garage"],
    correctAnswer: "cushion",
    aiExplanation: "'Cushion' contains the /ʃ/ sound. 'Vision' and 'measure' contain the voiced post-alveolar fricative /ʒ/."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Word Stress (Noun/Verb)",
    question: "Which of the following words is stressed on the first syllable?",
    options: ["de-TER-mine", "re-CORD (verb)", "PRE-sent (noun)", "ap-PEAL"],
    correctAnswer: "PRE-sent (noun)",
    aiExplanation: "In the word 'present', the stress is typically on the first syllable when used as a noun (gift), and on the second syllable when used as a verb (to give)."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Vowel Sounds (/aɪ/)",
    question: "Which word rhymes with 'might'?",
    options: ["met", "kite", "mat", "mother"],
    correctAnswer: "kite",
    aiExplanation: "'Might' contains the diphthong /aɪ/ (the 'long i' sound). 'Kite' also contains the /aɪ/ sound, making it rhyme."
  },
  {
    subject: "English Language",
    topic: "Rhyming",
    year: 2019,
    question: "Which of the following words has the same vowel sound as the 'o' in 'pot'?",
    options: ["port", "caught", "cot", "pour"],
    correctAnswer: "cot",
    aiExplanation: "'Pot' contains the short low back vowel sound /ɒ/. 'Cot' also contains the /ɒ/ sound. 'Port', 'caught', and 'pour' contain the long /ɔː/ sound."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Stress Placement (Three Syllable)",
    question: "Which of the following words is stressed on the second syllable?",
    options: ["CEN-tury", "in-TER-nal", "RE-cently", "AN-cient"],
    correctAnswer: "in-TER-nal",
    aiExplanation: "The stress in 'internal' falls on the second syllable. 'Century', 'recently', and 'ancient' are stressed on the first syllable."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Vowel Sounds (/uː/)",
    question: "The underlined letters have the same vowel sound in which pair of words?",
    options: ["p**oo**l, f**u**ll", "b**oo**k, c**oo**l", "f**oo**d, t**oo**k", "l**oo**t, t**oo**"],
    correctAnswer: "l**oo**t, t**oo**",
    aiExplanation: "'Loot' and 'too' both contain the long back vowel /uː/. In the other options, one word has /uː/ and the other has the short /ʊ/ sound."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Silent Letters",
    question: "In which of the following words is the letter 'b' silent?",
    options: ["table", "debt", "baby", "obey"],
    correctAnswer: "debt",
    aiExplanation: "The letter 'b' is silent when it follows 'm' (e.g., thumb, bomb) or when it precedes 't' (e.g., debt, doubt)."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Intonation (Questions)",
    question: "Which type of question is typically said with a rising intonation?",
    options: ["Wh-question", "Tag question", "Yes/No question", "Alternative question"],
    correctAnswer: "Yes/No question",
    aiExplanation: "Yes/No questions (e.g., 'Are you coming?') typically use a rising intonation to indicate a request for confirmation."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Stress (Suffix)",
    question: "The stress of the word 'photographer' falls on the **_____** syllable.",
    options: ["first", "second", "third", "fourth"],
    correctAnswer: "third",
    aiExplanation: "Words ending in the suffix '-grapher' (and '-ic', '-sion', '-tion') typically have the stress placed on the syllable immediately preceding the suffix: pho-TO-gra-pher."
  },

  // ==============================================
  // SECTION 4: Idioms, Figures of Speech, and Literary Devices
  // ==============================================
  {
    subject: "English Language",
    year: 2023,
    topic: "Idioms (Meaning)",
    question: "The new manager often **rubs people up the wrong way**. This means the manager is...",
    options: ["very polite", "flattering", "irritating or annoying", "calm"],
    correctAnswer: "irritating or annoying",
    aiExplanation: "The idiom 'to rub someone up the wrong way' means to irritate, annoy, or offend someone without intending to."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Figure of Speech (Metaphor)",
    question: "Identify the figure of speech in the sentence: 'The politician is a **snake** in the grass'.",
    options: ["Simile", "Metaphor", "Personification", "Hyperbole"],
    correctAnswer: "Metaphor",
    aiExplanation: "A metaphor is a direct comparison between two unlike things, stating that one thing is another (the politician IS a snake), without using 'like' or 'as'."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Idioms (Completion)",
    question: "The team lost the match because the key player could not **_____** the pace.",
    options: ["keep up with", "hold up to", "run out of", "get away from"],
    correctAnswer: "keep up with",
    aiExplanation: "The idiom 'keep up with' means to move or progress at the same rate as someone or something else."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Figure of Speech (Simile)",
    question: "The brave soldier fought **like a lion**. This is an example of a...",
    options: ["Alliteration", "Metaphor", "Simile", "Euphemism"],
    correctAnswer: "Simile",
    aiExplanation: "A simile is a figure of speech involving the comparison of one thing with another thing of a different kind, used to make a description more vivid, using the words 'like' or 'as'."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Literary Devices (Onomatopoeia)",
    question: "The word in the following sentence that is an example of onomatopoeia is: 'The old rusty gate **creaked** open.'",
    options: ["old", "rusty", "gate", "creaked"],
    correctAnswer: "creaked",
    aiExplanation: "Onomatopoeia is the formation of a word from a sound associated with what is named; 'creaked' imitates the sound of the gate."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Idioms (Decision)",
    question: "After thinking for a long time, he decided to **take the plunge**. This means he decided to...",
    options: ["go swimming", "delay his action", "take a risk or make a commitment", "seek advice"],
    correctAnswer: "take a risk or make a commitment",
    aiExplanation: "'To take the plunge' is an idiom meaning to commit oneself to a course of action that is risky or irreversible."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Figure of Speech (Personification)",
    question: "The **wind whispered secrets** through the trees. The figure of speech used here is...",
    options: ["Hyperbole", "Oxymoron", "Personification", "Apostrophe"],
    correctAnswer: "Personification",
    aiExplanation: "Personification is the attribution of a human characteristic ('whispering secrets') to something non-human ('wind')."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Idioms (Failure)",
    question: "The project **fell through** at the last minute because of lack of funding.",
    options: ["succeeded", "was postponed", "failed", "was approved"],
    correctAnswer: "failed",
    aiExplanation: "The phrasal verb 'fall through' means to fail to happen or be completed."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Euphemism",
    question: "Saying a beggar is **'economically disadvantaged'** is an example of...",
    options: ["sarcasm", "euphemism", "irony", "paradox"],
    correctAnswer: "euphemism",
    aiExplanation: "A euphemism is a mild or indirect word or expression substituted for one considered to be too harsh or blunt when referring to something unpleasant or embarrassing."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Proverbs",
    question: "**A bird in the hand is worth two in the bush** means it is better to...",
    options: [
      "have something certain than risk it for something better.",
      "take great risks for greater rewards.",
      "save up your resources.",
      "be satisfied with little."
    ],
    correctAnswer: "have something certain than risk it for something better.",
    aiExplanation: "This proverb advises that it is better to rely on something you already have than to risk losing it for the possibility of getting something better."
  },

  // ==============================================
  // SECTION 5: Sentence Improvement and Logical Completion
  // ==============================================
  {
    subject: "English Language",
    year: 2023,
    topic: "Sentence Correction (Double Negative)",
    question: "The sentence that is grammatically correct is:",
    options: [
      "He didn't see nobody.",
      "He didn't see anybody.",
      "He saw nobody.",
      "Both B and C are correct."
    ],
    correctAnswer: "Both B and C are correct.",
    aiExplanation: "Options A uses a double negative ('didn't' and 'nobody') and is incorrect. Options B and C are correct ways to express the negative idea without using a double negative."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Grammatical Construction",
    question: "The new rule is different **_____** the old one.",
    options: ["than", "to", "from", "with"],
    correctAnswer: "from",
    aiExplanation: "The correct construction for comparison and distinction is 'different from'."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Adverbial Clause of Reason",
    question: "**_____** she was ill, she could not attend the class.",
    options: ["Even though", "Since", "Despite", "In spite of"],
    correctAnswer: "Since",
    aiExplanation: "'Since' introduces an adverbial clause of reason or cause. 'Even though', 'Despite', and 'In spite of' introduce a contrast."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Punctuations (Apostrophe)",
    question: "Identify the sentence with the correct use of the apostrophe.",
    options: [
      "The boys' books are on the table.",
      "The boy's books are on the table.",
      "The boys books are on the table.",
      "Both A and B are correct."
    ],
    correctAnswer: "Both A and B are correct.",
    aiExplanation: "Option A means the books belong to multiple boys (plural possessive). Option B means the books belong to one boy (singular possessive). Both are grammatically correct uses of the apostrophe, depending on context (which is often tested this way in WAEC)."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Subordinating Conjunctions",
    question: "He will not pass the exam **_____** he works harder.",
    options: ["if", "unless", "in case", "so that"],
    correctAnswer: "unless",
    aiExplanation: "'Unless' means 'if not'. The sentence means: 'He will not pass the exam if he does not work harder'."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Parallel Structure",
    question: "The teacher advised us to **study hard, eat well, and to sleep enough**.",
    options: [
      "study hard, eat well, and sleep enough.",
      "studying hard, eating well, and to sleep enough.",
      "study hard, eating well, and sleeping enough.",
      "to study hard, to eat well, and to sleep enough."
    ],
    correctAnswer: "study hard, eat well, and sleep enough.",
    aiExplanation: "Parallel structure requires that all items in a list follow the same grammatical form. Since the structure starts with the bare infinitive 'study hard', the other items must also be bare infinitives: 'eat well' and 'sleep enough'."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Parts of Speech (Adverb)",
    question: "In the sentence, 'She walks **gracefully**', the word in bold is a/an:",
    options: ["adjective", "noun", "verb", "adverb"],
    correctAnswer: "adverb",
    aiExplanation: "The word 'gracefully' modifies the verb 'walks' by describing *how* she walks, making it an adverb."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Vocabulary in Context",
    question: "The country's economy is being **plagued** by hyperinflation. 'Plagued' means the economy is being:",
    options: ["helped", "destroyed", "afflicted or troubled", "reformed"],
    correctAnswer: "afflicted or troubled",
    aiExplanation: "To be 'plagued' means to be troubled or afflicted with many problems or difficulties."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Dangling Modifiers",
    question: "Choose the correct sentence:",
    options: [
      "After running, the bus was caught by John.",
      "After running, John caught the bus.",
      "The bus was caught by John after running.",
      "Running, the bus was caught by John."
    ],
    correctAnswer: "After running, John caught the bus.",
    aiExplanation: "This corrects the dangling modifier. The action 'running' must clearly modify the subject performing the action ('John'), not the object ('the bus')."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Reported Speech (Modal)",
    question: "He said, 'I **can** fix the laptop.' In reported speech, this becomes:",
    options: [
      "He said he can fix the laptop.",
      "He said he might fix the laptop.",
      "He said he could fix the laptop.",
      "He said he would fix the laptop."
    ],
    correctAnswer: "He said he could fix the laptop.",
    aiExplanation: "When converting from direct to reported speech, the present modal verb 'can' is usually changed to the past modal verb 'could'."
  },
  
  // ==============================================
  // SECTION 6: Additional Core Structure & Vocabulary
  // ==============================================
  {
    subject: "English Language",
    year: 2023,
    topic: "Concord (Every/Each)",
    question: "Every boy and girl **_____** expected to be present.",
    options: ["is", "are", "were", "have been"],
    correctAnswer: "is",
    aiExplanation: "When subjects are preceded by 'every' or 'each', the verb is always singular, regardless of the compound subject."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Prepositions (Specific Usage)",
    question: "The teacher congratulated him **_____** his success.",
    options: ["for", "at", "on", "with"],
    correctAnswer: "on",
    aiExplanation: "The verb 'congratulate' is correctly followed by the preposition 'on'."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Adverbial Clause of Time",
    question: "**_____** I arrived, the meeting had already started.",
    options: ["While", "As soon as", "When", "Since"],
    correctAnswer: "When",
    aiExplanation: "'When' is the most appropriate conjunction to introduce a specific point in time relative to another completed past action ('had already started')."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Tense (Simple Past vs. Past Perfect)",
    question: "By the time the police arrived, the thieves **_____** escaped.",
    options: ["have", "had", "are", "were"],
    correctAnswer: "had",
    aiExplanation: "The Past Perfect tense ('had escaped') is used to show an action that was completed before another action in the past ('police arrived')."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Question Tags",
    question: "You are coming to the party, **_____**?",
    options: ["isn't it", "are you", "aren't you", "don't you"],
    correctAnswer: "aren't you",
    aiExplanation: "A positive statement requires a negative tag. The main verb 'are' is used in the tag. The structure is 'Auxiliary + not + Subject'."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Vocabulary (Homophones)",
    question: "We saw a great **_____** of people at the stadium.",
    options: ["crowd", "crewed", "crude", "cawed"],
    correctAnswer: "crowd",
    aiExplanation: "'Crowd' is the noun meaning a large group of people. The others are distractors or unrelated homophones."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Conditional (Type 1)",
    question: "If she studies hard, she **_____** pass the examination.",
    options: ["would", "will", "passed", "might have"],
    correctAnswer: "will",
    aiExplanation: "This is a Type 1 Conditional (real possibility): 'If + Simple Present (studies), then Future Simple (will pass)'."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Word Choice (Lie vs. Lay)",
    question: "Please **_____** the book on the table.",
    options: ["lie", "lay", "lied", "lain"],
    correctAnswer: "lay",
    aiExplanation: "The verb 'lay' means to put or place (it is transitive and takes an object, 'the book'). 'Lie' means to recline (it is intransitive and takes no object)."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Lexis (Formal/Informal)",
    question: "Choose the word that best completes the sentence: The chairman made some **_____** remarks before closing the meeting.",
    options: ["closing", "summary", "concluding", "ending"],
    correctAnswer: "concluding",
    aiExplanation: "'Concluding' is the most formal and appropriate adjective used to describe the final remarks in a formal setting like a meeting."
  },
  {
    subject: "English Language",
    year: 2019,
    topic: "Vocabulary (Prefixes/Suffixes)",
    question: "The word that correctly completes the sentence is: His constant **_____** made him unpopular among his peers.",
    options: ["complaining", "complain", "complaint", "complainant"],
    correctAnswer: "complaining",
    aiExplanation: "The adjective 'constant' modifies a noun. 'Complaining' (used as a gerund/verbal noun) is the correct word, referring to the act of frequent expression of dissatisfaction."
  },
  {
    subject: "English Language",
    year: 2024,
    topic: "Concord (Indefinite Pronouns)",
    question: "One of the boys **_____** broken the window.",
    options: ["have", "has", "were", "are"],
    correctAnswer: "has",
    aiExplanation: "The subject of the sentence is 'One' (singular), not 'boys'. Therefore, the singular verb 'has' is required."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Tense (Future Continuous)",
    question: "This time next week, I **_____** my final examination.",
    options: ["will write", "will be writing", "wrote", "will have written"],
    correctAnswer: "will be writing",
    aiExplanation: "The phrase 'This time next week' indicates an action that will be in progress at a specific time in the future, requiring the Future Continuous tense."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Prepositions (Specific Usage)",
    question: "The little girl is accustomed **_____** the noise in the market.",
    options: ["with", "to", "for", "at"],
    correctAnswer: "to",
    aiExplanation: "The adjective 'accustomed' (meaning familiar with or used to) is always followed by the preposition 'to'."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Auxiliary Verbs",
    question: "He didn't remember to return the book, **_____** he?",
    options: ["did", "do", "would", "had"],
    correctAnswer: "did",
    aiExplanation: "The main clause uses the past tense auxiliary 'did' in its negative form ('didn't'). The question tag must use the positive form of the same auxiliary verb in the past tense: 'did'."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Pronoun Case (Object)",
    question: "The teacher gave the assignment to John and **_____**.",
    options: ["I", "me", "mine", "myself"],
    correctAnswer: "me",
    aiExplanation: "The pronoun is the object of the preposition 'to', requiring the objective case pronoun 'me'."
  },
  {
    subject: "English Language",
    year: 2024,
    topic: "Adjectives (Participial)",
    question: "The **_____** news left the entire nation in shock.",
    options: ["shocking", "shocked", "shocks", "to shock"],
    correctAnswer: "shocking",
    aiExplanation: "The news *causes* shock, so the present participle 'shocking' (ending in -ing) is used to describe the effect it has on others. 'Shocked' (ending in -ed) describes the people who *receive* the shock."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Subjunctive Mood",
    question: "The principal insisted that the meeting **_____** held immediately.",
    options: ["is", "was", "be", "should be"],
    correctAnswer: "be",
    aiExplanation: "The verb 'insisted' often triggers the subjunctive mood, which requires the base form of the verb ('be') in the dependent clause, regardless of tense or subject."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Dangling Participle",
    question: "Choose the correct sentence: **Walking down the street**, the large clock tower came into view.",
    options: [
      "Walking down the street, the large clock tower came into view.",
      "The large clock tower came into view, walking down the street.",
      "Walking down the street, we saw the large clock tower.",
      "The large clock tower, walking down the street, came into view."
    ],
    correctAnswer: "Walking down the street, we saw the large clock tower.",
    aiExplanation: "The original sentence has a dangling participle, making it sound like the clock tower was walking. The corrected sentence ensures the subject performing the action ('we') immediately follows the participial phrase."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Comparison (Degree of Adjective)",
    question: "Of the two essays, John's was **_____** written.",
    options: ["good", "better", "best", "most good"],
    correctAnswer: "better",
    aiExplanation: "When comparing exactly two items (the two essays), the comparative degree ('better') is used."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Negative Inversion",
    question: "No sooner had I left the house **_____** it started raining.",
    options: ["when", "then", "than", "after"],
    correctAnswer: "than",
    aiExplanation: "The correlative conjunction structure 'No sooner... than' is a fixed idiom used for connecting two sequential actions in the past."
  },

  // ==============================================
  // SECTION 2: Synonyms and Antonyms (61-70)
  // ==============================================
  {
    subject: "English Language",
    year: 2024,
    topic: "Synonyms (Adjective)",
    question: "The speaker's style was **terse** and direct. Choose the word nearest in meaning to the word in bold.",
    options: ["verbose", "concise", "vague", "emotional"],
    correctAnswer: "concise",
    aiExplanation: "'Terse' means sparing in the use of words; abrupt. 'Concise' is the best synonym, meaning giving a lot of information clearly and briefly."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Antonyms (Verb)",
    question: "We must try to **ameliorate** the suffering of the poor. Choose the word opposite in meaning to the word in bold.",
    options: ["improve", "worsen", "ease", "assist"],
    correctAnswer: "worsen",
    aiExplanation: "'Ameliorate' means to make something better or more tolerable. The opposite is 'worsen'."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Synonyms (Noun)",
    question: "His sudden resignation caused a great **furore** among the staff. Choose the word nearest in meaning to the word in bold.",
    options: ["calm", "excitement", "commotion", "peace"],
    correctAnswer: "commotion",
    aiExplanation: "'Furore' means an outburst of public excitement or indignation; a great commotion."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Antonyms (Adjective)",
    question: "The results were **spurious** and could not be trusted. Choose the word opposite in meaning to the word in bold.",
    options: ["false", "genuine", "misleading", "fabricated"],
    correctAnswer: "genuine",
    aiExplanation: "'Spurious' means not being what it purports to be; false or fake. The opposite is 'genuine'."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Synonyms (Verb)",
    question: "The witness tried to **fabricate** the truth to avoid punishment. Choose the word nearest in meaning to the word in bold.",
    options: ["discover", "disclose", "invent", "confirm"],
    correctAnswer: "invent",
    aiExplanation: "'Fabricate' means to invent or concoct (something), typically with deceitful intent."
  },
  {
    subject: "English Language",
    year: 2024,
    topic: "Antonyms (Adverb)",
    question: "The criminal was treated **ignominiously**. Choose the word opposite in meaning to the word in bold.",
    options: ["shamefully", "respectfully", "disgracefully", "humbly"],
    correctAnswer: "respectfully",
    aiExplanation: "'Ignominiously' means in a way that causes or deserves shame or disgrace. The opposite is 'respectfully'."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Synonyms (Adjective)",
    question: "The patient displayed a **morose** and sullen temper. Choose the word nearest in meaning to the word in bold.",
    options: ["cheerful", "gloomy", "lively", "friendly"],
    correctAnswer: "gloomy",
    aiExplanation: "'Morose' means sullen and ill-tempered or gloomy."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Antonyms (Noun)",
    question: "The council showed great **fortitude** during the crisis. Choose the word opposite in meaning to the word in bold.",
    options: ["courage", "weakness", "resilience", "patience"],
    correctAnswer: "weakness",
    aiExplanation: "'Fortitude' means courage in pain or adversity. The opposite is 'weakness'."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Synonyms (Verb)",
    question: "His arguments only served to **obfuscate** the core issue. Choose the word nearest in meaning to the word in bold.",
    options: ["clarify", "confuse", "reveal", "simplify"],
    correctAnswer: "confuse",
    aiExplanation: "'Obfuscate' means to make something obscure, unclear, or unintelligible; to confuse."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Antonyms (Adjective)",
    question: "The speaker was lauded for his **eloquent** speech. Choose the word opposite in meaning to the word in bold.",
    options: ["fluent", "articulate", "speechless", "inarticulate"],
    correctAnswer: "inarticulate",
    aiExplanation: "'Eloquent' means fluent or persuasive in speaking or writing. The opposite is 'inarticulate' (unable to express oneself clearly or fluently)."
  },

  // ==============================================
  // SECTION 3: Oral English (71-80)
  // ==============================================
  {
    subject: "English Language",
    year: 2024,
    topic: "Vowel Sounds (/e/)",
    question: "Which of the following words has the same vowel sound as the 'e' in 'bed'?",
    options: ["bade", "said", "paid", "feed"],
    correctAnswer: "said",
    aiExplanation: "'Bed' contains the short mid front vowel /e/. 'Said' also contains the /e/ sound. 'Bade' and 'paid' have the /eɪ/ sound, and 'feed' has the /iː/ sound."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Consonant Sounds (/θ/)",
    question: "Which of the following words contains the voiceless dental fricative consonant sound /θ/ (as in 'thin')?",
    options: ["father", "there", "though", "truth"],
    correctAnswer: "truth",
    aiExplanation: "'Truth' contains the voiceless /θ/. 'Father', 'there', and 'though' contain the voiced dental fricative /ð/."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Word Stress (Noun/Verb Contrast)",
    question: "Which option represents the stress pattern for the verb 'pro-TEST'?",
    options: ["FIRST syllable", "SECOND syllable", "THIRD syllable", "NO stress"],
    correctAnswer: "SECOND syllable",
    aiExplanation: "The word 'protest' is stressed on the first syllable when it is a noun ('PRO-test') and on the second syllable when it is a verb ('pro-TEST')."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Vowel Sounds (/ɔɪ/)",
    question: "Which of these words has the diphthong /ɔɪ/ (as in 'boy')?",
    options: ["cow", "poor", "noise", "boot"],
    correctAnswer: "noise",
    aiExplanation: "'Noise' contains the /ɔɪ/ diphthong. 'Cow' contains /aʊ/, 'poor' contains /ʊə/, and 'boot' contains /uː/."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Intonation (List)",
    question: "When listing items, the speaker should use a **_____** intonation on each item before the last one.",
    options: ["falling", "rising", "level", "high"],
    correctAnswer: "rising",
    aiExplanation: "When listing items, a rising intonation is typically used on all but the last item to signal that the list is incomplete, and a falling intonation is used on the last item."
  },
  {
    subject: "English Language",
    year: 2024,
    topic: "Consonant Sounds (Minimal Pair)",
    question: "Which pair of words are minimal pairs?",
    options: ["ship, sheep", "car, truck", "walk, run", "father, mother"],
    correctAnswer: "ship, sheep",
    aiExplanation: "Minimal pairs are pairs of words that differ by only one phoneme (sound) in the same position. 'Ship' (/ɪ/) and 'sheep' (/iː/) differ only in the vowel sound."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Stress (Four Syllable)",
    question: "The word 'in-VES-ti-gate' is stressed on the **_____** syllable.",
    options: ["first", "second", "third", "fourth"],
    correctAnswer: "second",
    aiExplanation: "The stress in the verb 'investigate' falls on the second syllable (in-VES-ti-gate)."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Silent Letters",
    question: "In which of the following words is the letter 'h' silent?",
    options: ["house", "honest", "huge", "humble"],
    correctAnswer: "honest",
    aiExplanation: "The letter 'h' is silent in words derived from French like 'honest', 'hour', 'heir', and 'honour'."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Vowel Sounds (Diphthong /eɪ/)",
    question: "Which word has the same vowel sound as the 'a' in 'make'?",
    options: ["mat", "may", "mark", "mood"],
    correctAnswer: "may",
    aiExplanation: "'Make' and 'may' both contain the diphthong /eɪ/ (the 'long a' sound)."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Intonation (Exclamatory)",
    question: "The sentence 'What a fantastic goal!' is likely spoken with a **_____** intonation.",
    options: ["rising", "falling", "level", "fall-rise"],
    correctAnswer: "falling",
    aiExplanation: "Statements and exclamations (sentences expressing strong feelings) typically use a falling intonation."
  },

  // ==============================================
  // SECTION 4: Idioms, Figures of Speech (81-90)
  // ==============================================
  {
    subject: "English Language",
    year: 2024,
    topic: "Idioms (Difficulty)",
    question: "The project was a **hard nut to crack**. This means the project was...",
    options: ["easy to complete", "a difficult problem to solve", "highly profitable", "completed quickly"],
    correctAnswer: "a difficult problem to solve",
    aiExplanation: "The idiom 'a hard nut to crack' means a person or thing that is difficult to understand, deal with, or solve."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Figure of Speech (Paradox)",
    question: "Identify the figure of speech: '**Less is more**.'",
    options: ["Irony", "Paradox", "Hyperbole", "Oxymoron"],
    correctAnswer: "Paradox",
    aiExplanation: "A paradox is a seemingly absurd or self-contradictory statement that, when investigated or explained, may prove to be well founded or true. 'Less is more' is contradictory yet expresses a meaningful principle (simplicity is better)."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Idioms (Conflict)",
    question: "The two rivals are always **at loggerheads**. This means they are constantly...",
    options: ["agreeing", "arguing fiercely", "cooperating", "travelling"],
    correctAnswer: "arguing fiercely",
    aiExplanation: "The idiom 'at loggerheads' means in violent dispute or disagreement."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Figure of Speech (Irony)",
    question: "Calling a very tall person **'shorty'** is an example of...",
    options: ["Euphemism", "Metaphor", "Irony", "Simile"],
    correctAnswer: "Irony",
    aiExplanation: "Verbal irony is when a speaker says something contradictory to what they intend to mean, usually to be humorous or emphatic. Calling a tall person 'shorty' is a clear example of irony."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Idioms (Opportunity)",
    question: "He decided to **strike while the iron is hot**. This means he decided to...",
    options: ["wait for the best moment", "act immediately while the opportunity is available", "delay the action", "take a break"],
    correctAnswer: "act immediately while the opportunity is available",
    aiExplanation: "The idiom 'strike while the iron is hot' means to take advantage of an opportunity when it arises."
  },
  {
    subject: "English Language",
    year: 2024,
    topic: "Proverbs",
    question: "**He who pays the piper dictates the tune** means...",
    options: [
      "Music is expensive.",
      "The person who provides the money has the right to decide how it is spent.",
      "Never trust a person who borrows money.",
      "Musicians should be well compensated."
    ],
    correctAnswer: "The person who provides the money has the right to decide how it is spent.",
    aiExplanation: "The proverb means that the person providing the money or support for something controls how it is done."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Figure of Speech (Hyperbole)",
    question: "I have told you that a **million times**! This sentence uses the figure of speech called...",
    options: ["Understatement", "Personification", "Hyperbole", "Irony"],
    correctAnswer: "Hyperbole",
    aiExplanation: "Hyperbole is an exaggerated statement or claim not meant to be taken literally, used for emphasis or effect."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Literary Devices (Alliteration)",
    question: "The phrase with alliteration is:",
    options: ["The tall tree fell.", "Peter Piper picked a peck of pickled peppers.", "The sun is a golden ball.", "Her eyes sparkled like stars."],
    correctAnswer: "Peter Piper picked a peck of pickled peppers.",
    aiExplanation: "Alliteration is the occurrence of the same letter or sound at the beginning of closely connected words."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Idioms (Deception)",
    question: "The salesman tried to **pull the wool over my eyes**. This means he tried to...",
    options: ["help me see better", "deceive or trick me", "show me a magic trick", "comfort me"],
    correctAnswer: "deceive or trick me",
    aiExplanation: "The idiom 'pull the wool over someone's eyes' means to deceive someone by obscuring the truth."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Punctuations (Hyphenation)",
    question: "Which option correctly uses the hyphen?",
    options: ["well educated man", "well-educated-man", "well educated-man", "well-educated man"],
    correctAnswer: "well-educated man",
    aiExplanation: "When two words function together as a single adjective before a noun, they should be hyphenated ('well-educated')."
  },

  // ==============================================
  // SECTION 5: Sentence Improvement and Logical Completion (91-100)
  // ==============================================
  {
    subject: "English Language",
    year: 2024,
    topic: "Parallelism (Verbals)",
    question: "He enjoys **swimming, reading, and to hike** in the mountains.",
    options: [
      "swimming, reading, and hiking",
      "to swim, to read, and hiking",
      "swimming, reading, and to hike",
      "to swim, read, and hike"
    ],
    correctAnswer: "swimming, reading, and hiking",
    aiExplanation: "The list must maintain parallel structure. Since the first two items are gerunds ('swimming', 'reading'), the third item must also be a gerund ('hiking')."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Vocabulary in Context",
    question: "The journalist showed great **impartiality** in reporting the conflict. 'Impartiality' means...",
    options: ["prejudice", "bias", "fairness", "anger"],
    correctAnswer: "fairness",
    aiExplanation: "Impartiality means treating all rivals or disputants equally; fairness or objectivity."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Ambiguity",
    question: "The most precise statement is:",
    options: [
      "He saw the man with binoculars.",
      "With binoculars, he saw the man.",
      "The man with binoculars was seen by him.",
      "He saw the man who had binoculars."
    ],
    correctAnswer: "With binoculars, he saw the man.",
    aiExplanation: "The original sentence ('He saw the man with binoculars') is ambiguous: was the man carrying the binoculars or was he using them? Option B is the clearest structure, indicating *who* was using the binoculars (him/he)."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Word Choice (Effect vs. Affect)",
    question: "The new policy will **_____** the entire workforce.",
    options: ["effect", "affect", "effecting", "affecting"],
    correctAnswer: "affect",
    aiExplanation: "'Affect' is generally used as a verb meaning to influence or act upon. 'Effect' is usually used as a noun meaning a result (though it can be a verb meaning to bring about)."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Reported Speech (Question)",
    question: "She asked, 'Where is the nearest bus stop?' In reported speech, this is:",
    options: [
      "She asked where the nearest bus stop was.",
      "She asked where the nearest bus stop is.",
      "She asked where was the nearest bus stop.",
      "She asked where the nearest bus stop had been."
    ],
    correctAnswer: "She asked where the nearest bus stop was.",
    aiExplanation: "The tense must shift to the past (is to was), and the word order changes from question form ('was the bus stop?') to statement form ('the bus stop was') after the question word ('where')."
  },
  {
    subject: "English Language",
    year: 2024,
    topic: "Prepositions (Specific Usage)",
    question: "He is senior **_____** all his colleagues.",
    options: ["than", "to", "with", "from"],
    correctAnswer: "to",
    aiExplanation: "Adjectives ending in -ior (like senior, junior, superior, inferior) always take the preposition 'to' in comparison, not 'than'."
  },
  {
    subject: "English Language",
    year: 2023,
    topic: "Vocabulary (Homophones)",
    question: "The ship had to change its **_____** due to the storm.",
    options: ["coarse", "corse", "course", "curse"],
    correctAnswer: "course",
    aiExplanation: "'Course' is the noun meaning the direction or route followed by a ship, aircraft, or river."
  },
  {
    subject: "English Language",
    year: 2022,
    topic: "Relative Clauses (Non-restrictive)",
    question: "My brother, **_____** lives in Abuja, is a doctor.",
    options: ["that", "which", "who", "whom"],
    correctAnswer: "who",
    aiExplanation: "This is a non-restrictive clause (set off by commas), which requires 'who' for people. 'That' is typically used for restrictive clauses."
  },
  {
    subject: "English Language",
    year: 2021,
    topic: "Logical Connectors (Contrast)",
    question: "He is intelligent; **_____**, he is not a good student.",
    options: ["consequently", "moreover", "however", "therefore"],
    correctAnswer: "however",
    aiExplanation: "'However' is an adverbial conjunction that correctly introduces a contrasting or contradictory idea."
  },
  {
    subject: "English Language",
    year: 2020,
    topic: "Participles (Dangling)",
    question: "Having finished the report, **_____**.",
    options: [
      "the boss approved it.",
      "it was approved by the boss.",
      "John submitted it for approval.",
      "approval was given by John."
    ],
    correctAnswer: "John submitted it for approval.",
    aiExplanation: "The introductory participial phrase 'Having finished the report' must immediately modify the person who performed the action ('John')."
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
