import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Sparkles, RotateCcw } from 'lucide-react';
import { personalData } from '../data/personalData';
import { skillsCategories } from '../data/skillsData';
import { projectsData } from '../data/projectsData';

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'contact', 'clear'];

function getCommandOutput(cmd) {
  switch (cmd) {
    case 'help':
      return [
        'Available commands:',
        '  about      - Background, education, and corporate experience',
        '  skills     - Programming, frontend, backend, database & tools',
        '  projects   - Featured repositories and applications',
        '  experience - Education, BPO, Aptara & learning timeline',
        '  contact    - Email, GitHub, LinkedIn & location',
        '  clear      - Reset terminal output'
      ];
    case 'about':
      return [
        `${personalData.name} — ${personalData.roleTitle}`,
        `Location: ${personalData.location}`,
        'Education: BCA Graduate, Graphic Era (Deemed to be University), Dehradun (2023–2026)',
        'Experience: Previous BPO experience + Aptara (PPC Dept, XML publishing workflows)',
        'Focus: Java, Spring Boot, REST APIs, React, MySQL & MongoDB'
      ];
    case 'skills':
      return skillsCategories.map(
        (cat) => `${cat.category}: ${cat.skills.map((s) => s.name).join(', ')}`
      );
    case 'projects':
      return projectsData.map(
        (p, i) => `${i + 1}. ${p.title} [${p.status}] — ${p.techStack.slice(0, 4).join(', ')}`
      );
    case 'experience':
      return [
        '• 2023–2026: BCA — Graphic Era (Deemed to be University), Dehradun',
        '• Prior Role: Customer Support & Operations (BPO)',
        '• 3 Months: Aptara (PPC Department) — XML Content Publishing',
        '• Ongoing: Full Stack Development (Java, Spring Boot, React, SQL)'
      ];
    case 'contact':
      return [
        `Email:    ${personalData.email}`,
        `GitHub:   ${personalData.githubUrl}`,
        `LinkedIn: ${personalData.linkedinUrl}`,
        `Location: ${personalData.location}`,
        'Tip: Scroll to #contact to send a direct message via Web3Forms.'
      ];
    default:
      return [`Command not found: "${cmd}". Type "help" to see available commands.`];
  }
}

export default function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      command: 'welcome',
      output: [
        `Connected to ${personalData.name}'s interactive portfolio shell.`,
        'Type a command (e.g. "about", "skills", "projects", "contact") or click a chip below.'
      ]
    }
  ]);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const output = getCommandOutput(cmd);
    setHistory((prev) => [...prev, { command: cmd, output }]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <section id="terminal" className="py-16 bg-[#050508] light:bg-slate-50 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 light:text-indigo-600 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Shell
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Explore via <span className="gradient-text">Developer Terminal</span>
          </h2>
          <p className="text-sm text-slate-400 light:text-slate-600 mt-2">
            Query my profile, stack, projects, and contact info directly.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-[#090b12] light:bg-slate-900 border border-indigo-500/25 shadow-2xl overflow-hidden"
        >
          {/* Window Bar */}
          <div className="px-4 py-3 bg-[#0e111b] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" /> aman@portfolio:~
              </span>
            </div>
            <button
              type="button"
              onClick={() => setHistory([])}
              className="text-xs font-mono text-slate-400 hover:text-indigo-400 inline-flex items-center gap-1 transition-colors"
              aria-label="Clear terminal"
            >
              <RotateCcw className="w-3 h-3" /> reset
            </button>
          </div>

          {/* Quick Command Pills */}
          <div className="px-4 py-2.5 bg-[#0b0e17] border-b border-slate-800/80 flex flex-wrap gap-2">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-indigo-500/20 border border-slate-700 hover:border-indigo-400/50 text-xs font-mono text-sky-300 transition-colors"
              >
                $ {cmd}
              </button>
            ))}
          </div>

          {/* Output History */}
          <div
            ref={bodyRef}
            className="p-5 h-64 overflow-y-auto font-mono text-xs sm:text-sm space-y-4 text-slate-200"
          >
            {history.length === 0 && (
              <p className="text-slate-500">Terminal cleared. Type &quot;help&quot; to begin.</p>
            )}
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center gap-2 text-indigo-400">
                  <span>aman@portfolio:~$</span>
                  <span className="text-slate-100">{entry.command}</span>
                </div>
                <div className="pl-4 space-y-1 text-slate-300">
                  {entry.output.map((line, i) => (
                    <div key={i} className="leading-relaxed break-words">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Input Prompt */}
          <form
            onSubmit={handleSubmit}
            className="px-5 py-3 bg-[#0c0f18] border-t border-slate-800 flex items-center gap-2 font-mono text-xs sm:text-sm"
          >
            <label htmlFor="terminal-input" className="text-indigo-400 shrink-0">
              aman@portfolio:~$
            </label>
            <input
              id="terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type help, about, skills, projects, contact..."
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
              autoComplete="off"
              spellCheck={false}
            />
          </form>
        </motion.div>
      </div>
    </section>
  );
}
