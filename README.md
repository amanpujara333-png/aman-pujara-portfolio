# Aman Pujara - Developer Portfolio

A production-ready, modern, responsive developer portfolio website built for **Aman Pujara** (BCA Graduate transitioning toward Software Development / Java Backend / Full Stack).

![Portfolio Preview Banner](https://img.shields.io/badge/Aman_Pujara-Portfolio-06b6d4?style=for-the-badge&logo=react)
![Tech Stack](https://img.shields.io/badge/Stack-React_%7C_Vite_%7C_Tailwind_%7C_Framer_Motion-3b82f6?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production_Ready-emerald?style=for-the-badge)

---

## 🌟 Key Highlights & Features

- 🎯 **Truthful & Authentic Profile**: Accurately highlights Aman's BCA degree from Graphic Era University and professional experience at Aptara in Content Publishing / XML, while showcasing his active skill growth in Java, SQL, Spring Boot, and React.
- 🌓 **Theme Switcher**: Dark-first developer theme with a seamless Light/Dark toggle preserved in `localStorage`.
- ⚡ **Interactive Hero & Terminal**: Live interactive developer code card featuring preview tabs (`DeveloperProfile.java`, `tech-stack.json`, `career_query.sql`).
- 📁 **Featured Projects Showcase**: Highlight card for the **AI Expense Tracker** project + interactive project cards with expandable detail modals (**Problem, Solution, Key Features, Tech Stack, What I Learned, Challenges, Future Roadmap**).
- 🗺️ **Learning Roadmap**: Visual step-by-step learning progression from Core Java & OOP to database microservices.
- 🐙 **GitHub Section**: GitHub profile integration (`@amanpujara`), simulated 52-week activity heatmap visualizer, and repository highlight cards.
- 📄 **Resume Integration**: PDF download trigger (`/resume.pdf`) and document preview modal.
- 📱 **100% Mobile Responsive**: Tested from 320px screens up to 1440px+ desktops with mobile drawer navigation and zero horizontal scrolling.
- 🛠️ **Modular Data Layer**: All content is separated into clean JavaScript files in `src/data/` for simple updates without touching UI code.

---

## 📂 Project Architecture

```
aman-pujara-portfolio/
├── public/
│   ├── favicon.svg          # Custom AP monogram SVG icon
│   ├── resume.pdf           # PDF resume file for download
│   └── resume-placeholder.txt
├── src/
│   ├── assets/
│   ├── components/          # Modular React UI Components
│   │   ├── Navbar.jsx       # Sticky header, mobile drawer & theme switcher
│   │   ├── Hero.jsx         # Headline, status pill & interactive terminal
│   │   ├── About.jsx        # Story & Career Focus pillars
│   │   ├── Experience.jsx   # Timeline for Aptara XML role
│   │   ├── Skills.jsx       # Categorized technical skill cards
│   │   ├── Projects.jsx     # Featured project & project grid
│   │   ├── ProjectModal.jsx # Deep-dive modal window for project architecture
│   │   ├── LearningRoadmap.jsx # Visual step roadmap
│   │   ├── GitHubSection.jsx   # Profile, activity visualizer & repos
│   │   ├── Education.jsx    # Graphic Era University BCA section
│   │   ├── ResumeSection.jsx # Download & preview triggers
│   │   ├── Contact.jsx      # Contact form & social cards
│   │   └── Footer.jsx       # Dynamic copyright & back-to-top button
│   ├── context/
│   │   └── ThemeContext.jsx # Dark/light theme state provider
│   ├── data/                # Editable content files
│   │   ├── personalData.js  # Bio, headline, email, social links
│   │   ├── experienceData.js # Aptara role details
│   │   ├── skillsData.js    # Categorized skill badges
│   │   ├── projectsData.js  # Project details & architectural notes
│   │   ├── learningData.js  # Learning roadmap steps
│   │   ├── githubData.js    # GitHub username & repo details
│   │   └── educationData.js # Degree details
│   ├── index.css            # Tailwind directives, theme tokens, glassmorphism
│   ├── App.jsx
│   └── main.jsx
├── index.html               # Meta tags, SEO & Google Fonts
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18.x or higher)
- npm or yarn

### 2. Installation & Local Development

```bash
# Clone or navigate into project directory
cd aman-pujara-portfolio

# Install dependencies
npm install

# Start local Vite development server
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## ✏️ How to Customize Personal Information

You do **not** need to edit UI components to change your information! Simply edit the corresponding files in `src/data/`:

1. **Personal Details & Social Links**: Edit [`src/data/personalData.js`](src/data/personalData.js)
   - Update `email`, `githubUrl`, `linkedinUrl`, `supportingText`.
2. **Experience Details**: Edit [`src/data/experienceData.js`](src/data/experienceData.js)
   - Customize responsibilities and dates for your Aptara XML role.
3. **Projects**: Edit [`src/data/projectsData.js`](src/data/projectsData.js)
   - Add new projects, update GitHub URLs, or add live demo links.
4. **Skills**: Edit [`src/data/skillsData.js`](src/data/skillsData.js)
5. **Resume**: Replace the file at `public/resume.pdf` with your actual PDF resume!

---

## 🛠️ Build & Verification

To verify that the application bundles cleanly without errors:

```bash
npm run build
```

This generates an optimized production bundle inside the `dist/` directory.

To preview the production build locally:
```bash
npm run preview
```

---

## 🐙 Pushing to GitHub

To put this repository on your GitHub account (`amanpujara`):

```bash
# Initialize git repository (if not already initialized)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Production-ready developer portfolio for Aman Pujara"

# Rename branch to main
git branch -M main

# Add remote GitHub repository link
git remote add origin https://github.com/amanpujara/aman-pujara-portfolio.git

# Push to GitHub
git push -u origin main
```

---

## 🌐 Deploying to Vercel

1. Log into your [Vercel Account](https://vercel.com).
2. Click **Add New** -> **Project**.
3. Import your GitHub repository: `amanpujara/aman-pujara-portfolio`.
4. Vercel will automatically detect **Vite** configuration:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**. Your live portfolio will be deployed instantly with SSL HTTPS!
