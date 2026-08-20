import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Code2, Database, Rocket, Server, CheckCircle2 } from 'lucide-react';
import { personalData } from '../data/personalData';

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-950/60 light:bg-slate-50/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Background & <span className="gradient-text">Career Direction</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-4 text-slate-300 light:text-slate-700 leading-relaxed">
              <h3 className="text-xl font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                Academic & Professional Journey
              </h3>

              {personalData.bioStory.map((paragraph, index) => (
                <p key={index} className="text-sm sm:text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Credibility highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="glass-card p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-cyan-400">BCA</div>
                <div className="text-xs text-slate-400 light:text-slate-600 font-mono mt-1">
                  Graphic Era University
                </div>
              </div>

              <div className="glass-card p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-blue-400">Aptara</div>
                <div className="text-xs text-slate-400 light:text-slate-600 font-mono mt-1">
                  Content Publishing / XML
                </div>
              </div>

              <div className="glass-card p-4 rounded-xl text-center col-span-2 sm:col-span-1">
                <div className="text-2xl font-bold text-emerald-400">Java + SQL</div>
                <div className="text-xs text-slate-400 light:text-slate-600 font-mono mt-1">
                  Backend Target Focus
                </div>
              </div>
            </div>
          </motion.div>

          {/* Career Focus Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 space-y-4"
          >
            <h3 className="text-xl font-bold text-slate-100 light:text-slate-900 flex items-center gap-2 px-1">
              <Rocket className="w-5 h-5 text-cyan-400" />
              Career Focus Pillars
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {personalData.careerFocus.map((focus, idx) => (
                <div
                  key={idx}
                  className="glass-card p-5 rounded-2xl hover:border-cyan-500/40 transition-all duration-300 group hover:translate-x-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform">
                      {idx === 0 && <Server className="w-5 h-5" />}
                      {idx === 1 && <Database className="w-5 h-5" />}
                      {idx === 2 && <Code2 className="w-5 h-5" />}
                      {idx === 3 && <Briefcase className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-100 light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                        {focus.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 mt-1 leading-normal">
                        {focus.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
