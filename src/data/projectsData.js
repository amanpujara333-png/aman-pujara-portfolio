export const projectsData = [
  {
    id: "ai-expense-tracker",
    title: "AI Expense Tracker",
    status: "Featured Project",
    statusType: "completed",
    shortDescription:
      "Full-stack expense and income tracker with interactive charts, category budgeting, and smart analytics summary.",
    techStack: ["React", "Spring Boot", "Java", "Tailwind CSS", "MySQL", "Chart.js"],
    githubUrl: "https://github.com/amanpujara333-png",
    profileUrl: "https://github.com/amanpujara333-png",
    liveDemoUrl: "",
    hasLiveDemo: false,
    problem:
      "Managing personal finances across multiple dynamic spending categories often leads to unorganized tracking, manual calculation errors, and a lack of visual trend analysis.",
    solution:
      "Engineered an interactive web platform with a Java/Spring Boot backend supplying REST API endpoints for income and expense transactions, paired with a React frontend that dynamically renders budget breakdowns and visual charts using Chart.js.",
    keyFeatures: [
      "User Transaction Management: Log, edit, and categorize income and expenses with real-time total balance calculations.",
      "Visual Analytics Dashboard: Interactive doughnut and bar charts visualizing monthly expenditure distribution.",
      "Category Budgeting & Alerts: Custom category filters and warning indicators when expenditure exceeds thresholds.",
      "Smart Expense Insights: Rule-based summary generating monthly spending summaries and savings recommendations.",
      "Responsive Glassmorphic UI: Styled with Tailwind CSS for seamless mobile, tablet, and desktop experiences."
    ],
    whatILearned: [
      "Designing clean REST API endpoints using Spring Boot Controllers and RequestMapping.",
      "Integrating Chart.js with React state and custom hooks for smooth data re-rendering.",
      "Structuring relational database tables in MySQL with Foreign Key relationships for transaction categories.",
      "Implementing stateful form validation and reactive UI updates in React."
    ],
    challenges: [
      "Synchronizing state across multiple dynamic filter dropdowns while preserving Chart.js animation performance.",
      "Handling edge-case database transactions when deleting or updating parent income/expense categories."
    ],
    futureImprovements: [
      "Implement Spring Security with JWT authentication for user accounts.",
      "Add automated CSV / PDF export capabilities for financial reports.",
      "Integrate OpenAI API for natural language expense tagging."
    ]
  },
  {
    id: "java-oop-showcase",
    title: "Java Core & OOP Showcase",
    status: "Completed Suite",
    statusType: "completed",
    shortDescription:
      "A curated repository of practical Java projects demonstrating Core Java, OOP principles, Collections, and Exception Handling.",
    techStack: ["Java", "OOP", "Collections API", "IntelliJ IDEA"],
    githubUrl: "https://github.com/amanpujara333-png",
    profileUrl: "https://github.com/amanpujara333-png",
    liveDemoUrl: "",
    hasLiveDemo: false,
    problem:
      "Mastering core software engineering principles requires moving beyond theory to writing modular, object-oriented code with clean exception handling and efficient data structure selection.",
    solution:
      "Created a structured collection of Java applications—including a Banking System Simulator, Library Book Manager, and Student Grade Evaluator—built strictly using OOP best practices.",
    keyFeatures: [
      "Encapsulation & Inheritance: Robust class hierarchies modeling real-world domain objects.",
      "Collections Framework Usage: Efficient data retrieval using ArrayLists, HashMaps, and HashSets.",
      "Custom Exception Architecture: Handling invalid inputs gracefully with user-defined exceptions.",
      "Console CLI Interface: Interactive terminal-based menus with input validation."
    ],
    whatILearned: [
      "Designing clean class abstractions and interface contracts.",
      "Optimizing data retrieval time using HashMaps vs Lists based on lookup requirements.",
      "Debugging runtime errors using IntelliJ IDEA debugging tools."
    ],
    challenges: [
      "Structuring class hierarchies without creating tight coupling between domain entities."
    ],
    futureImprovements: [
      "Add File I/O persistence to store application states in JSON/TXT files.",
      "Connect the Java console application to a MySQL database using JDBC."
    ]
  },
  {
    id: "sql-sales-analytics",
    title: "SQL Sales Analytics Engine",
    status: "In Progress",
    statusType: "in-progress",
    shortDescription:
      "Database schema design and analytical SQL query suite for analyzing retail sales data, customer retention, and revenue metrics.",
    techStack: ["SQL", "MySQL", "Database Design", "ER Diagrams"],
    githubUrl: "https://github.com/amanpujara333-png",
    profileUrl: "https://github.com/amanpujara333-png",
    liveDemoUrl: "",
    hasLiveDemo: false,
    problem:
      "E-commerce datasets require structured normalization, multi-table joins, and aggregate analytical queries to extract actionable business insights.",
    solution:
      "Designed a normalized relational schema (3NF) for an e-commerce platform and wrote optimized SQL queries using Joins, Subqueries, GROUP BY aggregations, and Window Functions.",
    keyFeatures: [
      "Normalized Schema Design: Tables for Customers, Orders, OrderItems, Products, and Payments.",
      "Advanced Aggregation Queries: Monthly revenue trends, top-performing product categories, customer lifetime value (CLV).",
      "Performance Views & Indexes: Created SQL Views and Indexes for frequently queried reports."
    ],
    whatILearned: [
      "Applying INNER, LEFT, and RIGHT JOINs across complex multi-table relationships.",
      "Writing aggregated GROUP BY queries with HAVING clauses and SQL Window functions.",
      "Understanding query execution plans and indexing strategies in MySQL."
    ],
    challenges: [
      "Preventing duplicate record counts when joining multiple one-to-many relationship tables."
    ],
    futureImprovements: [
      "Connect database to a Python/React dashboard for real-time visual charts.",
      "Add stored procedures for automated transaction auditing."
    ]
  },
  {
    id: "employee-management-system",
    title: "Employee Management System",
    status: "In Progress / Building",
    statusType: "in-progress",
    shortDescription:
      "Full-stack CRUD application connecting a React frontend with a Spring Boot REST API and MySQL database.",
    techStack: ["Java", "Spring Boot", "React", "MySQL", "REST APIs"],
    githubUrl: "https://github.com/amanpujara333-png",
    profileUrl: "https://github.com/amanpujara333-png",
    liveDemoUrl: "",
    hasLiveDemo: false,
    problem:
      "Organizations need a centralized digital interface to add, update, search, and manage employee records with departmental classification.",
    solution:
      "Building a full-stack Spring Boot + React application providing complete CRUD operations, database persistence via Spring Data JPA, and a modern responsive dashboard.",
    keyFeatures: [
      "Full CRUD Operations: Add new employees, update details, assign departments, and remove records.",
      "Spring Data JPA Persistence: Automatic ORM mapping between Java entities and MySQL database tables.",
      "RESTful API Endpoints: Standard GET, POST, PUT, DELETE HTTP endpoints.",
      "Search & Pagination: Dynamic search filtering by name or department."
    ],
    whatILearned: [
      "Connecting React frontend fetch/Axios calls to Spring Boot REST Controllers.",
      "Configuring Spring Data JPA Repositories for seamless database interactions.",
      "Managing CORS configurations between local frontend and backend ports."
    ],
    challenges: [
      "Resolving Cross-Origin Resource Sharing (CORS) header configuration between React dev server and Spring Boot server."
    ],
    futureImprovements: [
      "Implement role-based access control (Admin vs Employee permissions).",
      "Deploy backend on cloud hosting and database on Remote MySQL service."
    ]
  }
];
