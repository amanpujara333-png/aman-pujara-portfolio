import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, ShieldCheck, Edit3 } from 'lucide-react';
import { experienceData } from '../data/experienceData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Real industry experience managing structured data, XML publishing pipelines, and digital content quality control.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        <div className="max-w-4xl mx-auto">
          {experienceData.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative pl-6 sm:pl-8 border-l-2 border-slate-800 light:border-slate-300 space-y-6"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 ring-4 ring-slate-950 light:ring-white shadow-lg shadow-cyan-500/50" />

              {/* Card Container */}
              <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-6 border border-slate-800 light:border-slate-200">
                {/* Header info */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 light:border-slate-200 pb-4">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 text-xs font-mono font-medium mb-2">
                      {exp.badge}
                    </span>
                    <h3 className="text-2xl font-bold text-slate-100 light:text-slate-900">
                      {exp.role}
                    </h3>
                    <div className="text-lg font-semibold text-cyan-400 mt-0.5">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-400 light:text-slate-600 font-mono">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Responsibilities */}
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-200 light:text-slate-900 uppercase font-mono tracking-wide text-xs">
                    Key Responsibilities & Workflow:
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-300 light:text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Transferable Skills for Software Dev */}
                <div className="pt-4 border-t border-slate-800/80 light:border-slate-200">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>ENGINEERING TRANSFERABLE SKILLS:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.transferableSkills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-slate-900 light:bg-slate-100 border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Editable data note */}
                <div className="flex items-center gap-2 text-xs text-slate-400 light:text-slate-600 bg-slate-900/60 light:bg-slate-100/60 p-3 rounded-xl border border-slate-800/50">
                  <Edit3 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>
                    Note: Responsibilities and dates are modularly editable inside{' '}
                    <code className="text-cyan-400 font-mono">src/data/experienceData.js</code>.
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
