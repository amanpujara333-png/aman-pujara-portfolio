// Simulated activity intensity values (0: none, 1: low, 2: medium, 3: high, 4: peak)
// 52 weeks x 7 days = 364 data points
const generateActivityData = () => {
  const data = [];
  const days = 364;
  for (let i = 0; i < days; i++) {
    // Generate higher concentration of activity in recent months
    const monthFactor = i / days;
    const rand = Math.random();
    let level = 0;
    if (rand > 0.65 - monthFactor * 0.2) level = 1;
    if (rand > 0.82 - monthFactor * 0.15) level = 2;
    if (rand > 0.93 - monthFactor * 0.1) level = 3;
    if (rand > 0.98) level = 4;
    data.push(level);
  }
  return data;
};

export const githubData = {
  username: "amanpujara",
  profileUrl: "https://github.com/amanpujara",
  bio: "BCA Graduate | Java, SQL, Spring Boot & React Developer",
  publicRepos: 8,
  totalContributionsThisYear: 384,
  activityGrid: generateActivityData(),
  featuredRepos: [
    {
      name: "ai-expense-tracker",
      description: "Full-Stack AI Expense & Income Tracker with Java, Spring Boot, React, and Chart.js.",
      language: "Java / React",
      stars: 4,
      forks: 1,
      url: "https://github.com/amanpujara/ai-expense-tracker"
    },
    {
      name: "java-core-showcase",
      description: "Comprehensive suite of Core Java projects demonstrating OOP, Collections, and Exception Handling.",
      language: "Java",
      stars: 3,
      forks: 0,
      url: "https://github.com/amanpujara/java-core-showcase"
    },
    {
      name: "sql-sales-analytics",
      description: "SQL database queries, schema normalization, and performance reporting suite for e-commerce.",
      language: "SQL",
      stars: 2,
      forks: 0,
      url: "https://github.com/amanpujara/sql-sales-analytics"
    },
    {
      name: "aman-pujara-portfolio",
      description: "Modern responsive developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.",
      language: "JavaScript / React",
      stars: 5,
      forks: 2,
      url: "https://github.com/amanpujara/aman-pujara-portfolio"
    }
  ]
};
