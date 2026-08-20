import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  FileText,
  ChevronRight,
  Terminal,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Download,
  ExternalLink
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalData } from '../data/personalData';

const codeTabs = [
  {
    id: 'java',
    filename: 'DeveloperProfile.java',
    language: 'java',
    content: `public class DeveloperProfile {
    private String name = "Aman Pujara";
    private String education = "BCA Graduate (Graphic Era University)";
    private String currentRole = "Content Publishing / XML @ Aptara";
    private String targetRole = "Software Developer / Java Backend";
    private String[] coreLearning = {"Java", "SQL", "Spring Boot", "React"};

    public boolean isBuildingProjects() {
        return true; // Actively developing software skills through practical projects
    }
}`
  },
  {
    id: 'json',
    filename: 'tech-stack.json',
    language: 'json',
    content: `{
  "developer": "Aman Pujara",
  "background": "BCA Graduate",
  "current_role": "Content Publishing / XML",
  "target_direction": "Software Development / Java Backend",
  "languages": ["Java", "JavaScript", "SQL"],
  "backend": ["Spring Boot", "REST APIs", "MySQL"],
  "frontend": ["React", "Tailwind CSS", "HTML/CSS"],
  "tools": ["Git", "GitHub", "IntelliJ IDEA", "VS Code"]
}`
  },
  {
    id: 'sql',
    filename: 'career_focus.sql',
    language: 'sql',
    content: `-- Positioning: BCA Graduate developing Java & SQL skills
SELECT candidate_name, degree, current_company, active_learning
FROM software_aspirants
WHERE degree = 'BCA'
  AND current_role = 'Content Publishing / XML'
  AND learning_stack IN ('Java', 'SQL', 'Spring Boot', 'React')
ORDER BY practical_projects DESC;`
  }
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('java');
  const [downloading, setDownloading] = useState(false);

  const currentTabContent = codeTabs.find((tab) => tab.id === activeTab);

  const handleDownloadResume = () => {
    setDownloading(true);
    const link = document.createElement('a');
    link.href = personalData.resumePath;
    link.download = 'Aman_Pujara_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => setDownloading(false), 2000);
  };

  const handleOpenResumeInNewTab = () => {
    window.open(personalData.resumePath, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden min-h-[90vh] flex items-center"
    >
      {/* Background Decorative Gradient Blobs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs sm:text-sm font-medium backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span>{personalData.statusBadge}</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 ml-1" />
            </div>

            {/* Intro Greeting & Main Title */}
            <div>
              <p className="text-cyan-400 font-mono text-sm sm:text-base mb-2 font-medium tracking-wide">
                Hi, I'm Aman Pujara
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 light:text-slate-900 leading-[1.15]">
                <span className="gradient-text">{personalData.headline}</span>
              </h1>
            </div>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-300 light:text-slate-600 max-w-2xl leading-relaxed">
              {personalData.supportingText}
            </p>

            {/* Honest background summary bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2 text-sm text-slate-300 light:text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>BCA Graduate (Graphic Era University)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300 light:text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Content Publishing / XML @ Aptara</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300 light:text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Core Java & SQL Development</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300 light:text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Spring Boot & React Projects</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personalData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/90 light:bg-slate-100 border border-slate-700 light:border-slate-300 text-slate-200 light:text-slate-800 hover:text-cyan-400 light:hover:text-cyan-600 hover:border-cyan-500/50 text-sm font-semibold transition-all duration-200"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View My GitHub</span>
              </a>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleDownloadResume}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-l-xl bg-slate-900/90 light:bg-slate-100 border border-slate-700 light:border-slate-300 border-r-0 text-slate-200 light:text-slate-800 hover:text-cyan-400 text-sm font-semibold transition-all duration-200"
                  title="Download PDF Resume"
                >
                  <Download className="w-4 h-4 text-cyan-400" />
                  <span>{downloading ? 'Downloading...' : 'Resume PDF'}</span>
                </button>
                <button
                  onClick={handleOpenResumeInNewTab}
                  className="inline-flex items-center p-3.5 rounded-r-xl bg-slate-900/90 light:bg-slate-100 border border-slate-700 light:border-slate-300 text-slate-400 hover:text-cyan-400 text-sm font-semibold transition-all duration-200"
                  title="Open Resume in New Browser Tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Developer Terminal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-800 light:border-slate-300 bg-slate-950/90 light:bg-slate-900 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm glow-on-hover">
              {/* Window Title bar */}
              <div className="bg-slate-900 light:bg-slate-800 px-4 py-3 border-b border-slate-800 light:border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs text-slate-400 flex items-center gap-1.5 font-sans">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" /> aman-pujara-profile ~ zsh
                  </span>
                </div>
              </div>

              {/* Code Editor Tabs */}
              <div className="flex border-b border-slate-800/80 light:border-slate-700 bg-slate-950/60 light:bg-slate-950 px-2 overflow-x-auto">
                {codeTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-2 text-xs font-mono border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-cyan-400 text-cyan-400 font-medium bg-slate-900/60'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Code className="w-3 h-3" />
                    {tab.filename}
                  </button>
                ))}
              </div>

              {/* Code Content View */}
              <div className="p-4 sm:p-5 text-slate-300 overflow-x-auto leading-relaxed max-h-80 sm:max-h-96">
                <pre className="text-slate-200 font-mono text-xs">
                  <code>{currentTabContent.content}</code>
                </pre>
              </div>

              {/* Terminal Footer Status */}
              <div className="bg-slate-900/80 light:bg-slate-950 px-4 py-2 border-t border-slate-800/80 light:border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> BCA Graduate | Learning & Building
                </span>
                <span className="text-slate-500">UTF-8</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
