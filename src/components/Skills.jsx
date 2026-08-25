import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Sparkles,
  Info
} from 'lucide-react';
import { skillsCategories } from '../data/skillsData';

// Dynamic icon mapper helper
const getCategoryIcon = (iconName) => {
  switch (iconName) {
    case 'Code2':
      return <Code2 className="w-5 h-5 text-amber-400" />;
    case 'Layout':
      return <Layout className="w-5 h-5 text-sky-400" />;
    case 'Server':
      return <Server className="w-5 h-5 text-emerald-400" />;
    case 'Database':
      return <Database className="w-5 h-5 text-blue-400" />;
    case 'Wrench':
      return <Wrench className="w-5 h-5 text-orange-400" />;
    default:
      return <Code2 className="w-5 h-5 text-cyan-400" />;
  }
};

export default function Skills() {
  const [activeHoverSkill, setActiveHoverSkill] = useState(null);

  return (
    <section id="skills" className="py-20 bg-slate-950/60 light:bg-slate-50/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            Technical Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Technical Skills & <span className="gradient-text">Competencies</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Hover over any skill card for detailed technical context, practical use cases, and proficiency background.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-all duration-300 space-y-4 glow-on-hover"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 pb-3 border-b border-slate-800/80 light:border-slate-200">
                <div className="p-2.5 rounded-xl bg-slate-900 light:bg-slate-100 border border-slate-800 light:border-slate-300">
                  {getCategoryIcon(cat.iconName)}
                </div>
                <h3 className="font-bold text-lg text-slate-100 light:text-slate-900">
                  {cat.category}
                </h3>
              </div>

              {/* Skill Items with Interactive Hover Tooltips */}
              <div className="space-y-3 pt-1">
                {cat.skills.map((skill) => {
                  const isHovered = activeHoverSkill?.name === skill.name;
                  return (
                    <div
                      key={skill.name}
                      className="relative group"
                      onMouseEnter={() => setActiveHoverSkill(skill)}
                      onMouseLeave={() => setActiveHoverSkill(null)}
                      onFocus={() => setActiveHoverSkill(skill)}
                      onBlur={() => setActiveHoverSkill(null)}
                      tabIndex={0}
                    >
                      <motion.div
                        whileHover={{ scale: 1.02, x: 3 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isHovered
                            ? 'bg-slate-900 light:bg-white border-cyan-500/60 shadow-lg shadow-cyan-500/10'
                            : 'bg-slate-900/50 light:bg-slate-100/60 border-slate-800/60 light:border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`font-bold text-sm sm:text-base ${skill.color}`}>
                            {skill.name}
                          </span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium">
                            {skill.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 light:text-slate-600 mt-1 leading-snug">
                          {skill.level}
                        </p>
                      </motion.div>

                      {/* Interactive Smooth Hover Tooltip Popup */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.96 }}
                            transition={{ duration: 0.15 }}
                            className="absolute left-0 right-0 z-30 top-full mt-2 p-3.5 rounded-xl bg-slate-900 light:bg-slate-900 text-slate-100 border border-cyan-500/50 shadow-2xl space-y-1.5 pointer-events-none"
                          >
                            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-400">
                              <Info className="w-3.5 h-3.5 text-cyan-400" />
                              <span>{skill.name} • Overview</span>
                            </div>
                            <p className="text-xs text-slate-300 light:text-slate-300 leading-relaxed font-sans">
                              {skill.tooltip}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
