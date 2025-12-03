// seedQuestions.js
const mongoose = require('mongoose');
const Question = require('../models/Question');
require('dotenv').config();

const sampleQuestions =[
  // ==========================================================
  // SECTION 1: Fundamentals of Computing (Q1 to Q25) - [Based on Original Q1-Q25 format]
  // ==========================================================
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Input Devices",
    "question": "Which of the following input devices is used to convert an image or a document into a digital format?",
    "options": ["Mouse", "Keyboard", "Scanner", "Light Pen"],
    "correctAnswer": "Scanner",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "Output Devices",
    "question": "The quality of a printer's output is measured in:",
    "options": ["Bytes per second (BPS)", "Dots per inch (DPI)", "Hertz (Hz)", "Pages per minute (PPM)"],
    "correctAnswer": "Dots per inch (DPI)",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Memory",
    "question": "Which type of memory is volatile and loses its contents when the power is turned off?",
    "options": ["ROM", "Flash Memory", "RAM", "Hard Disk"],
    "correctAnswer": "RAM",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "Generations of Computers",
    "question": "The use of **Integrated Circuits (ICs)** is a characteristic of which generation of computers?",
    "options": ["First Generation", "Second Generation", "Third Generation", "Fourth Generation"],
    "correctAnswer": "Third Generation",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Software Classification",
    "question": "Software designed to perform specific tasks for the user, such as word processing or spreadsheets, is called:",
    "options": ["System Software", "Utility Software", "Application Software", "Operating System"],
    "correctAnswer": "Application Software",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Data Representation",
    "question": "Convert the binary number $1011_2$ to its decimal equivalent.",
    "options": ["10", "11", "12", "13"],
    "correctAnswer": "11",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "Operating Systems",
    "question": "What primary function does a **device driver** perform in an operating system?",
    "options": ["Manages network traffic", "Translates high-level language into machine code", "Manages the interaction between the OS and hardware devices", "Encrypts user files"],
    "correctAnswer": "Manages the interaction between the OS and hardware devices",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Central Processing Unit (CPU)",
    "question": "Which component of the CPU is responsible for carrying out arithmetic and logical operations?",
    "options": ["Control Unit (CU)", "Register", "Arithmetic Logic Unit (ALU)", "Cache"],
    "correctAnswer": "Arithmetic Logic Unit (ALU)",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "Number Systems",
    "question": "Convert the decimal number 27 to its hexadecimal equivalent.",
    "options": ["$1A_{16}$", "$1B_{16}$", "$1C_{16}$", "$1D_{16}$"],
    "correctAnswer": "$1B_{16}$",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Internet and Web",
    "question": "The standard protocol used for transferring hypermedia documents (web pages) on the World Wide Web is:",
    "options": ["FTP", "SMTP", "HTTP", "TCP"],
    "correctAnswer": "HTTP",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Data Transmission",
    "question": "Which transmission medium offers the fastest data transfer rates over long distances?",
    "options": ["Coaxial cable", "Twisted-pair cable", "Fiber optic cable", "Radio waves"],
    "correctAnswer": "Fiber optic cable",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "Computer Security",
    "question": "A piece of malicious software that replicates itself and spreads to other computers is known as a:",
    "options": ["Trojan Horse", "Worm", "Spyware", "Phishing"],
    "correctAnswer": "Worm",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Programming Concepts",
    "question": "Which of the following is a characteristic of a **high-level programming language**?",
    "options": ["Uses only binary code", "Requires an interpreter or compiler", "Is hardware-dependent", "Execution is faster than machine code"],
    "correctAnswer": "Requires an interpreter or compiler",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "Flowchart Symbols",
    "question": "In a flowchart, the symbol used to represent an input or output operation is a:",
    "options": ["Rectangle", "Diamond", "Parallelogram", "Oval"],
    "correctAnswer": "Parallelogram",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Database Concepts",
    "question": "A **field** in a database context is equivalent to a:",
    "options": ["Record", "Table", "Row", "Column"],
    "correctAnswer": "Column",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Word Processing",
    "question": "The feature used to automatically indent the first line of a paragraph in a word processor is:",
    "options": ["Tab stop", "Margin", "Header", "Ruler"],
    "correctAnswer": "Tab stop",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "Spreadsheets",
    "question": "Which of the following is an example of an **absolute cell reference** in a spreadsheet?",
    "options": ["A1", "A:A", "$A$1", "1A"],
    "correctAnswer": "$A$1",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Network Topologies",
    "question": "In which network topology is every device directly connected to a central hub or switch?",
    "options": ["Bus Topology", "Ring Topology", "Mesh Topology", "Star Topology"],
    "correctAnswer": "Star Topology",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Programming Languages",
    "question": "Which type of language translator executes a high-level program one statement at a time?",
    "options": ["Compiler", "Assembler", "Linker", "Interpreter"],
    "correctAnswer": "Interpreter",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Digital Logic",
    "question": "The output of an **OR gate** is 0 only when:",
    "options": ["All inputs are 1", "At least one input is 1", "All inputs are 0", "The inputs are different"],
    "correctAnswer": "All inputs are 0",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "Storage Devices",
    "question": "Which storage device relies on magnetic properties for data storage and retrieval?",
    "options": ["CD-ROM", "Flash Drive", "Hard Disk Drive (HDD)", "Blu-ray Disc"],
    "correctAnswer": "Hard Disk Drive (HDD)",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Data Security",
    "question": "The process of scrambling data so that it cannot be read without a specific key is called:",
    "options": ["Decryption", "Authentication", "Encryption", "Verification"],
    "correctAnswer": "Encryption",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "Data Types",
    "question": "Which data type is most appropriate for storing a whole number (e.g., 500) that will be used in calculations?",
    "options": ["String", "Boolean", "Character", "Integer"],
    "correctAnswer": "Integer",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Internet Services",
    "question": "What is the acronym for the unique address assigned to every device on the internet?",
    "options": ["HTTP", "HTML", "IP", "URL"],
    "correctAnswer": "IP",
    "aiExplanation": ""
  },

  // ==========================================================
  // SECTION 2: Algorithm, Programming, and Data Structures (Q26 to Q50) - [Based on Original Q26-Q50 format]
  // ==========================================================
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Algorithm Analysis",
    "question": "Which of the following best describes an algorithm?",
    "options": ["A type of computer virus", "A set of coded instructions in a program", "A step-by-step procedure for solving a problem", "A hardware component"],
    "correctAnswer": "A step-by-step procedure for solving a problem",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "Programming Constructs",
    "question": "A programming construct that allows a set of instructions to be executed repeatedly is known as:",
    "options": ["Selection", "Sequence", "Iteration", "Declaration"],
    "correctAnswer": "Iteration",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Data Structures",
    "question": "Which data structure operates on a **Last-In, First-Out (LIFO)** principle?",
    "options": ["Queue", "Array", "Linked List", "Stack"],
    "correctAnswer": "Stack",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "Error Types",
    "question": "An error that occurs when a program is logically incorrect, but runs without crashing, is a:",
    "options": ["Syntax Error", "Logic Error", "Run-time Error", "Compiler Error"],
    "correctAnswer": "Logic Error",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "HTML",
    "question": "The HTML tag used to define a hyperlink is:",
    "options": ["$<body>$", "$<link>$", "$<a>$", "$<h>$"],
    "correctAnswer": "$<a>$",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Boolean Algebra",
    "question": "Simplify the Boolean expression $A + \\bar{A}B$.",
    "options": ["$A+B$", "$A$", "$B$", "$A\\cdot B$"],
    "correctAnswer": "$A+B$",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "Programming Terms",
    "question": "The step in the program development cycle where the programmer translates the algorithm into a specific programming language is:",
    "options": ["Testing", "Documentation", "Coding", "Maintenance"],
    "correctAnswer": "Coding",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Arrays",
    "question": "A collection of data items of the **same type** under a single variable name is called a/an:",
    "options": ["Record", "File", "Array", "Pointer"],
    "correctAnswer": "Array",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "Programming Libraries",
    "question": "In Python, the **math** module is used for:",
    "options": ["Graphical user interface development", "Database connectivity", "Mathematical functions (e.g., $\\sin$, $\\cos$)", "Web server hosting"],
    "correctAnswer": "Mathematical functions (e.g., $\\sin$, $\\cos$)",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Data Structure Operations",
    "question": "The operation of adding an element to the end of a Queue is called:",
    "options": ["POP", "PUSH", "ENQUEUE", "DEQUEUE"],
    "correctAnswer": "ENQUEUE",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Problem Solving",
    "question": "The process of tracking the execution of an algorithm manually with sample data is called:",
    "options": ["Debugging", "Testing", "Dry Run", "Compiling"],
    "correctAnswer": "Dry Run",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "Digital Logic Gates",
    "question": "Which logic gate's output is 1 only when **all** its inputs are 1?",
    "options": ["OR", "NOT", "NAND", "AND"],
    "correctAnswer": "AND",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Software Development Life Cycle (SDLC)",
    "question": "In the SDLC, what immediately follows the **Design** phase?",
    "options": ["Analysis", "Implementation (Coding)", "Testing", "Maintenance"],
    "correctAnswer": "Implementation (Coding)",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "Python Fundamentals",
    "question": "Which of the following is a valid **comment** in Python?",
    "options": ["// This is a comment", "/* This is a comment */", "# This is a comment", ""],
    "correctAnswer": "# This is a comment",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Relational Databases",
    "question": "A column in a relational table that uniquely identifies each row is called the:",
    "options": ["Foreign Key", "Secondary Key", "Composite Key", "Primary Key"],
    "correctAnswer": "Primary Key",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Network Protocols",
    "question": "Which protocol is primarily responsible for establishing and maintaining a reliable connection between two applications on different hosts?",
    "options": ["IP", "TCP", "UDP", "ARP"],
    "correctAnswer": "TCP",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "Binary Arithmetic",
    "question": "Perform the binary addition: $101_2 + 11_2$.",
    "options": ["$1000_2$", "$111_2$", "$1100_2$", "$1001_2$"],
    "correctAnswer": "$1000_2$",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Internet Addressing",
    "question": "What does **URL** stand for?",
    "options": ["Universal Resource Link", "Uniform Resource Locator", "Unique Resource Linkage", "Universal Reference Locator"],
    "correctAnswer": "Uniform Resource Locator",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "Multimedia",
    "question": "The technique used to reduce the size of an image file by discarding some of the original data is known as:",
    "options": ["Lossless compression", "Resolution adjustment", "Lossy compression", "Sampling"],
    "correctAnswer": "Lossy compression",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Object-Oriented Programming (OOP)",
    "question": "The concept in OOP that bundles data and the methods that operate on that data into a single unit is called:",
    "options": ["Inheritance", "Polymorphism", "Abstraction", "Encapsulation"],
    "correctAnswer": "Encapsulation",
    "aiExplanation": ""
  },

  // ==========================================================
  // SECTION 3: Systems Development and Emerging Tech (Q51 to Q75) - [Based on Original Q51-Q75 format]
  // ==========================================================
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Artificial Intelligence",
    "question": "Which term describes a computer's ability to learn from data without being explicitly programmed?",
    "options": ["Robotics", "Virtual Reality", "Machine Learning", "Data Mining"],
    "correctAnswer": "Machine Learning",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "E-Commerce",
    "question": "E-commerce transaction model where a business sells products/services directly to a consumer is called:",
    "options": ["B2B", "C2C", "G2C", "B2C"],
    "correctAnswer": "B2C",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Ergonomics",
    "question": "The study of designing and arranging workplace tools and equipment so that people can interact safely and efficiently is:",
    "options": ["Biometrics", "Telecommuting", "Ergonomics", "Cybernetics"],
    "correctAnswer": "Ergonomics",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "System Analyst Role",
    "question": "The person responsible for designing and developing a new information system for an organization is the:",
    "options": ["Database Administrator", "Network Engineer", "System Analyst", "Data Entry Clerk"],
    "correctAnswer": "System Analyst",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Data Backup",
    "question": "The type of backup that copies only the files that have changed since the last full backup is called:",
    "options": ["Full Backup", "Incremental Backup", "Mirror Backup", "Archival Backup"],
    "correctAnswer": "Incremental Backup",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Cloud Computing",
    "question": "Which cloud service model provides consumers with computing resources like virtual machines, storage, and networks?",
    "options": ["SaaS", "PaaS", "IaaS", "DaaS"],
    "correctAnswer": "IaaS",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "System Testing",
    "question": "Testing conducted by actual users to determine if the system meets their needs in a real-world environment is called:",
    "options": ["Unit Testing", "Integration Testing", "Alpha Testing", "Beta Testing"],
    "correctAnswer": "Beta Testing",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Emerging Technologies",
    "question": "What is the key technology underlying **cryptocurrencies** like Bitcoin?",
    "options": ["Virtual Reality", "Blockchain", "Quantum Computing", "Biometrics"],
    "correctAnswer": "Blockchain",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "Ethics and Security",
    "question": "The unethical practice of gaining unauthorized access to a computer system is known as:",
    "options": ["Phishing", "Hacking", "Spamming", "Cracking"],
    "correctAnswer": "Hacking",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Data Processing Modes",
    "question": "A system where transactions are collected and processed as a single group at scheduled intervals is called:",
    "options": ["Real-time Processing", "Interactive Processing", "Batch Processing", "Online Processing"],
    "correctAnswer": "Batch Processing",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Web Development",
    "question": "Which language is used to define the visual styling and layout of web pages?",
    "options": ["HTML", "JavaScript", "Python", "CSS"],
    "correctAnswer": "CSS",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2023,
    "topic": "Input/Output Methods",
    "question": "Which I/O method requires the CPU to constantly check the status of an I/O device?",
    "options": ["Interrupt-driven I/O", "Programmed I/O", "DMA", "Polling"],
    "correctAnswer": "Polling",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2022,
    "topic": "Database Keys",
    "question": "A key in one table that links to the primary key of another table is called a:",
    "options": ["Candidate Key", "Super Key", "Foreign Key", "Secondary Key"],
    "correctAnswer": "Foreign Key",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2021,
    "topic": "Malware",
    "question": "Malware that disguises itself as a legitimate program but is designed to steal information is a:",
    "options": ["Rootkit", "Adware", "Trojan Horse", "Worm"],
    "correctAnswer": "Trojan Horse",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2020,
    "topic": "Computer Architecture",
    "question": "Which component manages the fetching, decoding, and execution of instructions?",
    "options": ["ALU", "Main Memory", "Control Unit", "Buses"],
    "correctAnswer": "Control Unit",
    "aiExplanation": ""
  },
  {
    "subject": "Computer Studies",
    "year": 2024,
    "topic": "Spreadsheet Formulas",
    "question": "The function used to calculate the highest value in a range of cells (A1 to A10) is:",
    "options": ["=SUM(A1:A10)", "=AVERAGE(A1:A10)", "=MAX(A1:A10)", "=MIN(A1:A10)"],
    "correctAnswer": "=MAX(A1:A10)",
    "aiExplanation": ""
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
