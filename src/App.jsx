import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import LearningRoadmap from './components/LearningRoadmap';
import GitHubSection from './components/GitHubSection';
import Education from './components/Education';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-950 light:bg-slate-50 text-slate-100 light:text-slate-900 transition-colors duration-300 font-sans selection:bg-cyan-500 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <LearningRoadmap />
          <GitHubSection />
          <Education />
          <ResumeSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
