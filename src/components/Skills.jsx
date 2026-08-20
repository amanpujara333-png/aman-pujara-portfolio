import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  FileCode,
  Sparkles,
  CheckCircle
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
      return <Wrench className="w-5 h-5 text-purple-400" />;
    case 'FileCode':
      return <FileCode className="w-5 h-5 text-rose-400" />;
    default:
      return <Code2 className="w-5 h-5 text-cyan-400" />;
  }
};

const getBadgeStyle = (level) => {
  if (level.includes('Proficient')) {
    return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
  }
  if (level.includes('Building') || level.includes('Learning')) {
    return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
  }
  if (level.includes('Practicing')) {
    return 'bg-sky-500/10 text-sky-400 border-sky-500/30';
  }
  return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-950/60 light:bg-slate-50/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            Technical Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Skills & <span className="gradient-text">Competencies</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Categorized technical stack based on active development, practical projects, and professional background.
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

              {/* Skill Items */}
              <div className="space-y-3 pt-1">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3 rounded-xl bg-slate-900/50 light:bg-slate-100/60 border border-slate-800/60 light:border-slate-200 hover:bg-slate-900 light:hover:bg-slate-100 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-semibold text-sm sm:text-base ${skill.color}`}>
                        {skill.name}
                      </span>
                      <span
                        className={`text-[11px] font-mono px-2 py-0.5 rounded-md border ${getBadgeStyle(
                          skill.level
                        )}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 light:text-slate-600 mt-1 leading-snug">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
