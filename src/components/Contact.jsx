import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, CheckCircle2, Copy, Download, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalData } from '../data/personalData';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = personalData.resumePath;
    link.download = 'Aman_Pujara_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="contact" className="py-20 bg-[#090c12]/80 light:bg-slate-50/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Contact &amp; <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Based in Greater Noida and open to Full Stack, Java, and Software Engineering Trainee opportunities.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 light:border-slate-200 space-y-4"
          >
            <h3 className="text-xl font-bold text-slate-100 light:text-slate-900 mb-2">
              Direct Contact Information
            </h3>

            {/* Email Card */}
            <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-colors">
              <a
                href={`mailto:${personalData.email}`}
                className="flex items-center gap-3.5 min-w-0 flex-1 group"
              >
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 font-mono">Email Address</div>
                  <div className="text-sm sm:text-base font-semibold text-slate-100 light:text-slate-900 group-hover:text-cyan-400 transition-colors truncate">
                    {personalData.email}
                  </div>
                </div>
              </a>

              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl bg-slate-800 light:bg-slate-200 text-slate-300 light:text-slate-700 hover:text-cyan-400 transition-colors shrink-0"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={personalData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-colors group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 font-mono">LinkedIn Profile</div>
                  <div className="text-sm sm:text-base font-semibold text-slate-100 light:text-slate-900 group-hover:text-cyan-400 transition-colors truncate">
                    linkedin.com/in/aman-pujara3742
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0" />
            </a>

            {/* GitHub Card */}
            <a
              href={personalData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-colors group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 font-mono">GitHub Profile</div>
                  <div className="text-sm sm:text-base font-semibold text-slate-100 light:text-slate-900 group-hover:text-cyan-400 transition-colors truncate">
                    github.com/{personalData.githubUsername}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0" />
            </a>

            {/* Location Card */}
            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-mono">Location</div>
                <div className="text-sm sm:text-base font-semibold text-slate-100 light:text-slate-900">
                  {personalData.location}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quick Actions Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-cyan-500/25 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
                Recruiter Quick Actions
              </span>
              <h3 className="text-2xl font-extrabold text-slate-100 light:text-slate-900">
                Ready to Discuss a Role or Project?
              </h3>
              <p className="text-sm text-slate-300 light:text-slate-600 leading-relaxed">
                Reach out directly via email or LinkedIn, or download my resume PDF to review my qualifications and project work.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${personalData.email}?subject=${encodeURIComponent('Software Developer Opportunity - Aman Pujara')}`}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>

              <button
                onClick={handleDownloadResume}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 light:bg-white border border-slate-700 light:border-slate-300 hover:border-cyan-500/60 text-slate-100 light:text-slate-900 font-semibold text-sm transition-all"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume (PDF)</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
