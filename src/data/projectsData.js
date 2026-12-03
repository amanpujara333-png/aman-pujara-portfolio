export const projectsData = [
  {
    id: "ai-expense-tracker",
    title: "AI Expense Tracker",
    category: "Full-Stack Web Application",
    status: "Completed",
    statusType: "completed",
    previewType: "expense-tracker",
    shortDescription:
      "A full-stack expense tracking application designed to help users manage income, expenses and financial transactions through an interactive interface.",
    techStack: ["Java", "Spring Boot", "MySQL", "React", "HTML", "CSS", "JavaScript", "Tailwind CSS"],
    githubUrl: "https://github.com/amanpujara333-png/smart-ai-expense-tracker",
    liveDemoUrl: "",
    hasLiveDemo: false,
    problem:
      "Tracking daily income and expenses manually makes it difficult to monitor category-wise spending, spot financial patterns, and maintain accurate personal records.",
    solution:
      "Built a full-stack application pairing a Java/Spring Boot REST backend (with Spring Security JWT authentication, Spring Data JPA, and MySQL) with a React + Tailwind CSS + Recharts frontend for interactive dashboards and transaction management.",
    keyFeatures: [
      "User Authentication: JWT-based signup and login endpoints via Spring Security and AuthController.",
      "Expense & Income Management: Full CRUD operations for logging, updating, and deleting transactions with categories and timestamps.",
      "Financial Analytics: Category-wise spending summaries and analytics endpoints powered by AnalyticsController.",
      "Interactive Dashboard & Charts: Visual spending breakdowns and trend charts rendered with Recharts in React.",
      "Profile & Transaction History: Dedicated views for managing user profiles and filtering financial records."
    ],
    whatILearned: [
      "Designing Spring Boot REST controllers (AuthController, TransactionController, AnalyticsController, UserController).",
      "Securing API endpoints with Spring Security and JSON Web Tokens (JWT).",
      "Connecting a React + Vite frontend to a Java backend using Axios and React Router.",
      "Persisting and querying relational transaction data in MySQL with Spring Data JPA."
    ],
    challenges: [
      "Coordinating JWT token state between the React login/signup flow and protected Spring Boot endpoints.",
      "Structuring category-wise analytics queries so dashboard charts update cleanly as transactions change."
    ],
    futureImprovements: [
      "Expand AI-assisted spending insights beyond rule-based summaries.",
      "Add CSV/PDF export for monthly financial statements."
    ]
  },
  {
    id: "jarvis-ai-assistant",
    title: "Jarvis AI Assistant",
    category: "Python & AI Interaction",
    status: "Completed",
    statusType: "completed",
    previewType: "jarvis-ai",
    shortDescription:
      "A personal AI assistant project developed as part of my programming journey, focused on voice and text-based interaction through a real-time web interface.",
    techStack: ["Python", "Flask", "Flask-SocketIO", "Gemini API", "SpeechRecognition", "HTML", "CSS", "JavaScript"],
    githubUrl: "",
    liveDemoUrl: "",
    hasLiveDemo: false,
    problem:
      "Exploring how to combine conversational AI, browser-based UI, and voice/text input—including Hindi/Hinglish queries—into a responsive personal assistant.",
    solution:
      "Built a Python backend using Flask and Flask-SocketIO for real-time WebSocket communication with a custom HTML/CSS/JS interface, connected to Google Gemini REST APIs along with speech recognition and translation utilities.",
    keyFeatures: [
      "Voice & Text Interaction: Real-time two-way messaging over WebSockets (Flask-SocketIO) between the browser UI and Python backend.",
      "Google Gemini Integration: Conversational response generation via Gemini REST API calls in jarvis_brain.py.",
      "Speech & Language Handling: Server-side speech-to-text (SpeechRecognition) plus Hindi/Hinglish detection and translation (langdetect & deep-translator).",
      "Utility Modules: Integrated helper modules for current date/time, weather lookup, and Google search queries."
    ],
    whatILearned: [
      "Building real-time event-driven communication with Flask-SocketIO and browser WebSockets.",
      "Integrating external REST APIs (Gemini API) with fallback model handling in Python.",
      "Handling audio/speech input and multilingual text normalization (Hindi/Hinglish to English)."
    ],
    challenges: [
      "Managing reliable REST API calls and environment configuration across local Python virtual environments.",
      "Keeping browser-to-server WebSocket state responsive during voice and text exchanges."
    ],
    futureImprovements: [
      "Publish a cleaned, documented public repository with setup instructions.",
      "Add persistent conversation history storage."
    ]
  },
  {
    id: "personal-developer-portfolio",
    title: "Personal Developer Portfolio",
    category: "Frontend Web Application",
    status: "Active",
    statusType: "completed",
    previewType: "portfolio",
    shortDescription:
      "My personal portfolio website showcasing my professional journey, Aptara corporate experience, technical skills, development projects and career goals.",
    techStack: ["React", "Vite", "JavaScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/amanpujara333-png/aman-pujara-portfolio",
    liveDemoUrl: "",
    hasLiveDemo: false,
    problem:
      "Presenting a BCA graduate's transition from corporate XML content publishing into Full Stack Software Development in a clear, truthful, and recruiter-friendly format.",
    solution:
      "Designed and built a dark-themed, responsive React + Vite portfolio featuring interactive project breakdowns, categorized skills, resume download/preview, and direct contact links.",
    keyFeatures: [
      "Interactive Project Showcase: Custom visual previews with detailed architecture modals for each project.",
      "Categorized Technical Skills: Filterable skill groups covering Frontend, Backend, Database, Tools, and XML publishing.",
      "Resume Access: Direct PDF download, new-tab view, and in-page modal preview.",
      "Responsive Dark/Light UI: Smooth scroll navigation, subtle particle background, and accessible mobile menu."
    ],
    whatILearned: [
      "Structuring modular React components and centralized data files for maintainability.",
      "Implementing smooth, GPU-friendly Framer Motion transitions and Tailwind CSS responsive layouts.",
      "Optimizing SEO metadata, Open Graph tags, and Vite production builds."
    ],
    challenges: [
      "Balancing rich visual presentation and interactive motion with fast load times and mobile readability."
    ],
    futureImprovements: [
      "Deploy to a live custom domain and add live demo links as backend projects are hosted."
    ]
  },
  {
    id: "java-dsa-sql-learning",
    title: "Java DSA & SQL Learning",
    category: "Core Programming & Databases",
    status: "Ongoing Practice",
    statusType: "in-progress",
    previewType: "dsa-sql",
    shortDescription:
      "A collection of programming practice, problem-solving exercises and database learning work that reflects my continuous development journey.",
    techStack: ["Java", "DSA", "SQL", "MySQL", "JDBC"],
    githubUrl: "",
    liveDemoUrl: "",
    hasLiveDemo: false,
    problem:
      "Building strong problem-solving fundamentals and database fluency requires consistent hands-on practice beyond framework tutorials.",
    solution:
      "Compiled structured Java practice modules (arrays, 2D arrays & strings, functions, recursion, sorting, and pattern logic) alongside SQL query practice and JDBC/MySQL console applications like a Student Result Management System.",
    keyFeatures: [
      "Java DSA Practice: Step-by-step problem sets covering arrays, 2D arrays, strings, recursion, and sorting algorithms.",
      "OOP & Console Applications: Modular Java console work including Student Result Management using OOP principles.",
      "SQL & MySQL Practice: Relational table design, CRUD operations, and JDBC database connectivity exercises."
    ],
    whatILearned: [
      "Breaking down algorithmic problems using recursion, sorting, and array/string manipulation.",
      "Connecting Java applications to MySQL databases via JDBC for CRUD operations.",
      "Writing cleaner, modular Java methods and practicing consistent problem-solving."
    ],
    challenges: [
      "Translating recursive and sorting logic into clean, bug-free Java implementations with edge-case handling."
    ],
    futureImprovements: [
      "Organize solved DSA problems and SQL scripts into a well-documented GitHub repository."
    ]
  }
];
