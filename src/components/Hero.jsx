import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
  CheckCircle2,
  Terminal
} from 'lucide-react';
import { personalData } from '../data/personalData';

export default function Hero() {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadResume = () => {
    setDownloading(true);
    const link = document.createElement('a');
    link.href = personalData.resumePath;
    link.download = 'Aman_Pujara_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => setDownloading(false), 2000);
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden min-h-[92vh] flex items-center"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Introduction & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-medium backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span className="leading-snug">{personalData.statusBadge}</span>
            </div>

            {/* Greeting & Headline */}
            <div className="space-y-3">
              <p className="text-cyan-400 font-mono text-sm sm:text-base font-semibold tracking-wide">
                Hi, I&apos;m {personalData.name}.
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-slate-100 light:text-slate-900 leading-[1.12]">
                <span className="gradient-text">{personalData.roleTitle}</span>
              </h1>
              <p className="font-mono text-xs sm:text-sm text-slate-400 light:text-slate-600 tracking-wide">
                Java • React • Spring Boot • JavaScript • MySQL
              </p>
            </div>

            {/* Intro Narrative */}
            <div className="space-y-3 text-sm sm:text-base text-slate-300 light:text-slate-600 max-w-2xl leading-relaxed">
              {personalData.heroIntro.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Quick Location & Highlights */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-slate-300 light:text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                {personalData.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                BCA Graduate (Graphic Era University)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                Ex-Aptara (PPC / XML Workflows)
              </span>
            </div>

            {/* Hero CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 light:bg-white border border-slate-700/80 light:border-slate-300 hover:border-cyan-500/60 text-slate-100 light:text-slate-900 font-semibold text-sm transition-all transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>{downloading ? 'Downloading...' : 'Download Resume'}</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/50 light:bg-slate-100 border border-slate-800 light:border-slate-300 hover:border-cyan-500/50 text-slate-300 light:text-slate-700 hover:text-cyan-400 font-semibold text-sm transition-all"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Futuristic Profile Photo & Developer Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              {/* Outer Glow Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-500/30 via-blue-500/20 to-indigo-500/30 blur-xl opacity-75 pointer-events-none" />

              <div className="relative glass-card rounded-3xl p-5 sm:p-6 border border-slate-800/90 light:border-slate-200 shadow-2xl space-y-5">
                {/* Top Terminal Bar */}
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800/80 light:border-slate-200 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-slate-400">aman-pujara.profile</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <Sparkles className="w-3 h-3" /> Available
                  </span>
                </div>

                {/* Profile Image Composition */}
                <div className="relative mx-auto w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-2 border-cyan-500/40 shadow-xl shadow-cyan-500/10 group">
                  <img
                    src={personalData.profileImage}
                    alt="Aman Pujara — Full Stack Developer Aspirant"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#07090e]/90 via-[#07090e]/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-white bg-slate-950/75 px-2.5 py-1 rounded-lg border border-cyan-500/30 backdrop-blur-sm">
                      Greater Noida, IN
                    </span>
                    <span className="text-[11px] font-mono text-cyan-300 bg-slate-950/75 px-2 py-1 rounded-lg border border-slate-700/70">
                      BCA &apos;26
                    </span>
                  </div>
                </div>

                {/* Compact Stack Snippet */}
                <div className="rounded-2xl bg-[#07090e]/90 light:bg-slate-900 border border-slate-800 p-4 font-mono text-xs space-y-1.5">
                  <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>focus_stack</span>
                  </div>
                  <div className="text-slate-300">
                    <span className="text-slate-500">backend:</span> [&quot;Java&quot;, &quot;Spring Boot&quot;, &quot;REST APIs&quot;]
                  </div>
                  <div className="text-slate-300">
                    <span className="text-slate-500">frontend:</span> [&quot;React&quot;, &quot;JavaScript&quot;, &quot;Tailwind&quot;]
                  </div>
                  <div className="text-slate-300">
                    <span className="text-slate-500">database:</span> [&quot;MySQL&quot;, &quot;MongoDB&quot;, &quot;SQL&quot;]
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
