import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Mail, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { personalData } from '../data/personalData';

export default function Opportunities() {
  return (
    <section id="opportunities" className="py-16 bg-[#07090e] light:bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-gradient-to-br from-slate-900/90 via-[#0d1422] to-slate-950 light:from-slate-100 light:to-white border border-cyan-500/30 p-8 sm:p-12 shadow-2xl overflow-hidden glow-on-hover"
        >
          <div className="absolute -right-16 -top-16 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-xs font-mono uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" /> Career Status
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
                {personalData.opportunities.heading}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed max-w-2xl">
                {personalData.opportunities.description}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {personalData.opportunities.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 light:bg-white border border-slate-800 light:border-slate-200 text-xs font-medium text-slate-200 light:text-slate-800"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 light:text-slate-600 mb-1">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>{personalData.location}</span>
              </div>

              <a
                href="#contact"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
