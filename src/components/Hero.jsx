import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
  CheckCircle2,
  Terminal
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalData } from '../data/personalData';

export default function Hero() {
  const [downloading, setDownloading] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const roles = personalData.animatedRoles || [personalData.roleTitle];
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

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

  const roles = personalData.animatedRoles || [personalData.roleTitle];
  const currentRole = roles[roleIndex];

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden min-h-[92vh] flex items-center"
    >
      {/* Subtle Purple & Electric Blue Ambient Glows */}
      <div className="absolute top-16 left-8 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-8 w-96 h-96 bg-sky-500/12 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Introduction & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Availability Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-sky-300 light:text-indigo-700 text-xs font-medium backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="leading-snug">{personalData.statusBadge}</span>
            </div>

            {/* Greeting & Animated Role Headline */}
            <div className="space-y-3">
              <p className="text-sky-400 light:text-indigo-600 font-mono text-sm sm:text-base font-semibold tracking-wide">
                Hi, I&apos;m {personalData.name}
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-slate-100 light:text-slate-900 leading-[1.12] min-h-[1.2em]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentRole}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="gradient-text inline-block"
                  >
                    {currentRole}
                  </motion.span>
                </AnimatePresence>
              </h1>
              <p className="text-base sm:text-lg font-medium text-slate-200 light:text-slate-800 max-w-2xl">
                {personalData.heroTagline}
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
                <MapPin className="w-4 h-4 text-sky-400 light:text-indigo-600 shrink-0" />
                {personalData.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 light:text-indigo-600 shrink-0" />
                BCA Graduate (Graphic Era University)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-purple-400 light:text-purple-600 shrink-0" />
                BPO &amp; Aptara Experience
              </span>
            </div>

            {/* Hero CTA Buttons + Social Links */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 hover:brightness-110 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 light:bg-white border border-slate-700/80 light:border-slate-300 hover:border-indigo-400/60 text-slate-100 light:text-slate-900 font-semibold text-sm transition-all transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-sky-400 light:text-indigo-600" />
                <span>{downloading ? 'Downloading...' : 'Download Resume'}</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/50 light:bg-slate-100 border border-slate-800 light:border-slate-300 hover:border-indigo-400/50 text-slate-300 light:text-slate-700 hover:text-sky-400 light:hover:text-indigo-600 font-semibold text-sm transition-all"
              >
                <Mail className="w-4 h-4 text-indigo-400 light:text-indigo-600" />
                <span>Contact Me</span>
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={personalData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-xl bg-slate-900/80 light:bg-white border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 hover:text-sky-400 hover:border-indigo-400/50 transition-all"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href={personalData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-xl bg-slate-900/80 light:bg-white border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 hover:text-sky-400 hover:border-indigo-400/50 transition-all"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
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
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-sky-500/25 via-indigo-500/25 to-purple-500/25 blur-xl opacity-80 pointer-events-none" />

              <div className="relative glass-card rounded-3xl p-5 sm:p-6 border border-indigo-500/25 light:border-slate-200 shadow-2xl space-y-5">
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
                <div className="relative mx-auto w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shadow-xl shadow-indigo-500/15 group">
                  <img
                    src={personalData.profileImage}
                    alt="Aman Pujara — Aspiring Full Stack Developer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050508]/90 via-[#050508]/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-white bg-slate-950/75 px-2.5 py-1 rounded-lg border border-indigo-500/35 backdrop-blur-sm">
                      Greater Noida, IN
                    </span>
                    <span className="text-[11px] font-mono text-sky-300 bg-slate-950/75 px-2 py-1 rounded-lg border border-slate-700/70">
                      BCA &apos;26
                    </span>
                  </div>
                </div>

                {/* Compact Stack Snippet */}
                <div className="rounded-2xl bg-[#070910]/95 light:bg-slate-900 border border-slate-800 p-4 font-mono text-xs space-y-1.5">
                  <div className="flex items-center gap-2 text-sky-400 font-semibold">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>focus_stack</span>
                  </div>
                  <div className="text-slate-300">
                    <span className="text-slate-500">backend:</span> [&quot;Java&quot;, &quot;Spring Boot&quot;, &quot;REST APIs&quot;]
                  </div>
                  <div className="text-slate-300">
                    <span className="text-slate-500">frontend:</span> [&quot;React&quot;, &quot;JavaScript&quot;, &quot;Tailwind CSS&quot;]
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
