import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Rocket
} from 'lucide-react';
import { experienceData, journeyTimeline } from '../data/experienceData';

const getStepIcon = (type) => {
  switch (type) {
    case 'Education':
      return <GraduationCap className="w-4 h-4 text-sky-400" />;
    case 'Current Focus':
      return <Rocket className="w-4 h-4 text-purple-400" />;
    default:
      return <Briefcase className="w-4 h-4 text-indigo-400" />;
  }
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-[#050508] light:bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 light:text-indigo-600 text-xs font-mono uppercase tracking-wider mb-3">
            Experience &amp; Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Professional <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-2xl">
            My progression from computer science education and corporate BPO &amp; Aptara XML workflows into Full Stack Software Development.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 rounded-full mt-4" />
        </div>

        {/* Unified 4-Stage Journey Timeline */}
        <div className="max-w-4xl mx-auto space-y-8 mb-14">
          {journeyTimeline.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative pl-7 sm:pl-9 border-l-2 border-indigo-500/30 light:border-indigo-200"
            >
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-gradient-to-tr from-sky-500 to-purple-500 ring-4 ring-[#050508] light:ring-white shadow-md shadow-indigo-500/30" />

              <div className="glass-card p-6 rounded-2xl border border-slate-800/90 light:border-slate-200 hover:border-indigo-500/40 transition-all glow-on-hover space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400 light:text-indigo-600">
                      {getStepIcon(item.type)}
                      <span>{item.type}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-100 light:text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-indigo-300 light:text-indigo-700">
                      {item.organization}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 light:text-indigo-700">
                      {item.period}
                    </span>
                    <span className="text-slate-400 light:text-slate-600">{item.badge}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
                  {item.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-slate-900/90 light:bg-slate-100 border border-slate-800 light:border-slate-200 text-xs font-mono text-slate-300 light:text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Aptara Corporate Breakdown */}
        <div className="max-w-4xl mx-auto">
          {experienceData.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-6 sm:p-8 rounded-2xl space-y-6 border border-indigo-500/20 light:border-slate-200"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 light:border-slate-200 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-slate-800 light:bg-slate-200 text-slate-300 light:text-slate-700 text-xs font-mono font-medium">
                      {exp.employmentStatus}
                    </span>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 light:text-indigo-700 border border-indigo-500/25 text-xs font-mono font-medium">
                      {exp.department}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-100 light:text-slate-900">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-base font-semibold text-sky-400 light:text-indigo-600 mt-1">
                    <Building2 className="w-4 h-4" />
                    <span>{exp.company}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5 text-xs text-slate-400 light:text-slate-600 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Duration: {exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-slate-200 light:text-slate-900 uppercase font-mono tracking-wide text-xs">
                  Key Work &amp; Production Workflows
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {exp.responsibilities.map((resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-300 light:text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-400 light:text-indigo-600 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800/80 light:border-slate-200 flex flex-wrap items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-purple-400 mr-1" />
                {exp.valueGained.map((val) => (
                  <span
                    key={val}
                    className="px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-xs font-mono text-purple-300 light:text-purple-700"
                  >
                    {val}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
