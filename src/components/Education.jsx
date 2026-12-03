import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen, Award } from 'lucide-react';
import { educationData, certificationsData } from '../data/educationData';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-[#090c12]/80 light:bg-slate-50/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            Academic Qualifications
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Education &amp; <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 light:border-slate-200 space-y-6 shadow-xl"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 light:border-slate-200 pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-medium">
                      {edu.status}
                    </span>
                    {edu.cgpa && (
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono font-medium">
                        {edu.cgpa}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
                    <GraduationCap className="w-6 h-6 text-cyan-400 shrink-0" />
                    <span>{edu.degree}</span>
                  </h3>
                  <div className="text-lg font-semibold text-cyan-400">
                    {edu.institution}
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-400 light:text-slate-600 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
                {edu.description}
              </p>

              <div>
                <h4 className="text-xs font-mono uppercase text-slate-400 font-semibold mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> Key Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-slate-900 light:bg-slate-100 border border-slate-800 light:border-slate-300 text-xs text-slate-300 light:text-slate-700 font-medium"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="glass-card p-6 sm:p-7 rounded-3xl border border-slate-800 light:border-slate-200 space-y-4"
          >
            <h3 className="text-base font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-cyan-400" />
              <span>Certifications</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certificationsData.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200"
                >
                  <div className="font-semibold text-sm text-slate-100 light:text-slate-900">
                    {cert.title}
                  </div>
                  <div className="text-xs font-mono text-cyan-400 mt-1">
                    {cert.issuer}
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
