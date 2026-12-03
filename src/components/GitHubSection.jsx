import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { githubData } from '../data/githubData';

export default function GitHubSection() {
  return (
    <section className="py-20 bg-[#07090e] light:bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            Version Control &amp; Code
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            GitHub <span className="gradient-text">Repositories</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Explore my public repositories and codebases under{' '}
            <code className="text-cyan-400 font-mono">@{githubData.username}</code>.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 light:border-slate-200 space-y-6 shadow-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 light:border-slate-200 pb-5">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-slate-900 light:bg-slate-100 border border-slate-800 light:border-slate-200 text-cyan-400">
                <GithubIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-100 light:text-slate-900">
                  github.com/{githubData.username}
                </h3>
                <p className="text-xs text-slate-400 light:text-slate-600 font-mono">
                  {githubData.bio}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {githubData.featuredRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-slate-900/60 light:bg-slate-100/70 border border-slate-800 light:border-slate-200 hover:border-cyan-500/50 transition-all group flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono font-bold text-sm sm:text-base text-slate-100 light:text-slate-900 group-hover:text-cyan-400 transition-colors">
                      <FolderGit2 className="w-4 h-4 text-cyan-400" />
                      {repo.name}
                    </span>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div>
                  <span className="inline-block px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs">
                    {repo.language}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
