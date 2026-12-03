import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Wrench, FileCode2, Code2 } from 'lucide-react';
import { skillsCategories } from '../data/skillsData';

const getCategoryIcon = (iconName, className = 'w-5 h-5') => {
  switch (iconName) {
    case 'Layout':
      return <Layout className={`${className} text-sky-400`} />;
    case 'Server':
      return <Server className={`${className} text-emerald-400`} />;
    case 'Database':
      return <Database className={`${className} text-cyan-400`} />;
    case 'Wrench':
      return <Wrench className={`${className} text-amber-400`} />;
    case 'FileCode2':
      return <FileCode2 className={`${className} text-indigo-400`} />;
    default:
      return <Code2 className={`${className} text-cyan-400`} />;
  }
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const filterTabs = ['All', ...skillsCategories.map((c) => c.category)];

  const visibleCategories =
    selectedCategory === 'All'
      ? skillsCategories
      : skillsCategories.filter((c) => c.category === selectedCategory);

  return (
    <section id="skills" className="py-20 bg-[#090c12]/80 light:bg-slate-50/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            Technical Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Technical Skills &amp; <span className="gradient-text">Capabilities</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Technologies and tools I use across full-stack projects, Java backend development, databases, and structured content workflows.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        {/* Interactive Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filterTabs.map((tab) => {
            const isActive = selectedCategory === tab;
            return (
              <button
                key={tab}
                onClick={() => setSelectedCategory(tab)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-slate-900/70 light:bg-white text-slate-300 light:text-slate-700 border-slate-800 light:border-slate-200 hover:border-cyan-500/40 hover:text-cyan-400'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="glass-card p-6 rounded-2xl border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-all duration-300 space-y-4 glow-on-hover"
            >
              {/* Category Header */}
              <div className="flex items-start gap-3 pb-3 border-b border-slate-800/80 light:border-slate-200">
                <div className="p-2.5 rounded-xl bg-slate-900 light:bg-slate-100 border border-slate-800 light:border-slate-200 shrink-0">
                  {getCategoryIcon(cat.iconName)}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-100 light:text-slate-900">
                    {cat.category}
                  </h3>
                  <p className="text-xs text-slate-400 light:text-slate-600 mt-0.5">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Skill Chips & Details */}
              <div className="space-y-2.5">
                {cat.skills.map((skill) => {
                  const isActive = selectedSkill?.name === skill.name;
                  return (
                    <button
                      type="button"
                      key={skill.name}
                      onClick={() => setSelectedSkill(isActive ? null : skill)}
                      onMouseEnter={() => setSelectedSkill(skill)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 ${
                        isActive
                          ? 'bg-slate-900/95 light:bg-white border-cyan-500/60 shadow-lg shadow-cyan-500/10'
                          : 'bg-slate-900/50 light:bg-slate-100/70 border-slate-800/70 light:border-slate-200 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-bold text-sm ${cat.accent}`}>
                          {skill.name}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400 light:text-slate-600">
                          {skill.summary}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 light:text-slate-600 mt-1.5 leading-relaxed">
                        {skill.context}
                      </p>
                    </button>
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
