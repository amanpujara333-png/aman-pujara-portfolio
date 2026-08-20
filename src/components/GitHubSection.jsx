import React from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, ExternalLink, Code, Activity, Sparkles } from 'lucide-react';
import { GithubIcon } from './Icons';
import { githubData } from '../data/githubData';

// Intensity color mapper for simulated contribution grid
const getCellColor = (level) => {
  switch (level) {
    case 1:
      return 'bg-cyan-900/60 border-cyan-800/40';
    case 2:
      return 'bg-cyan-700/70 border-cyan-600/50';
    case 3:
      return 'bg-cyan-500 border-cyan-400';
    case 4:
      return 'bg-emerald-400 border-emerald-300 shadow-sm shadow-emerald-400/50';
    default:
      return 'bg-slate-900/60 light:bg-slate-200 border-slate-800/50 light:border-slate-300';
  }
};

export default function GitHubSection() {
  return (
    <section className="py-20 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            Open Source & Version Control
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            GitHub <span className="gradient-text">Activity & Code</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Active version control history under user profile{' '}
            <code className="text-cyan-400 font-mono">@{githubData.username}</code>.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        {/* GitHub Contribution Grid Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 light:border-slate-200 space-y-6 mb-12 shadow-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 light:border-slate-200 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-slate-900 light:bg-slate-100 border border-slate-800 text-cyan-400">
                <GithubIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-100 light:text-slate-900 flex items-center gap-2">
                  github.com/{githubData.username}
                </h3>
                <p className="text-xs text-slate-400 light:text-slate-600 font-mono">
                  {githubData.totalContributionsThisYear}+ commits and activity logs in past year
                </p>
              </div>
            </div>

            <a
              href={githubData.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 light:bg-slate-100 hover:bg-slate-800 light:hover:bg-slate-200 text-cyan-400 font-semibold text-xs sm:text-sm border border-slate-800 light:border-slate-300 transition-colors"
            >
              <span>Visit GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Activity Grid Visualizer */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400" /> Contribution Timeline Visualizer
              </span>
              <div className="flex items-center gap-1.5 text-[11px]">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-900 border border-slate-800 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-sm bg-cyan-900 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-sm bg-cyan-700 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-sm bg-cyan-500 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block"></span>
                <span>More</span>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[650px] p-2 bg-slate-950/80 rounded-xl border border-slate-800/80">
                {githubData.activityGrid.map((level, i) => (
                  <div
                    key={i}
                    className={`w-2.5 h-2.5 rounded-sm border ${getCellColor(level)} transition-colors`}
                    title={`Day ${i + 1}: Activity Level ${level}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Repository Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {githubData.featuredRepos.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-all duration-300 space-y-4 group glow-on-hover"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 text-slate-100 light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                  <Code className="w-5 h-5 text-cyan-400" />
                  <h4 className="font-bold text-lg font-mono tracking-tight">{repo.name}</h4>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </div>

              <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 leading-relaxed">
                {repo.description}
              </p>

              <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/60 light:border-slate-200">
                <span className="text-cyan-400 font-semibold">{repo.language}</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400" /> {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5 text-slate-400" /> {repo.forks}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
