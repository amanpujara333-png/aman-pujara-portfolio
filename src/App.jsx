import React from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import ParticlesBackground from './components/ParticlesBackground';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GitHubSection from './components/GitHubSection';
import Education from './components/Education';
import InteractiveTerminal from './components/InteractiveTerminal';
import Opportunities from './components/Opportunities';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#050508] light:bg-slate-50 text-slate-100 light:text-slate-900 transition-colors duration-300 font-sans selection:bg-indigo-500 selection:text-white bg-grid-pattern">
          <ParticlesBackground />
          <CursorGlow />
          <div className="relative z-10">
            <Navbar />
            <main>
              <Hero />
              <About />
              <Experience />
              <Skills />
              <Projects />
              <GitHubSection />
              <Education />
              <InteractiveTerminal />
              <Opportunities />
              <ResumeSection />
              <Contact />
            </main>
            <Footer />
          </div>
          <BackToTop />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
