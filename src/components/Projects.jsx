import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Sparkles, FolderGit2, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/projectsData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProject = projectsData.find((p) => p.id === 'ai-expense-tracker');
  const otherProjects = projectsData.filter((p) => p.id !== 'ai-expense-tracker');

  return (
    <section id="projects" className="py-20 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
            Projects Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Featured <span className="gradient-text">Practical Applications</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Real projects demonstrating full-stack architecture, Java backend APIs, SQL schemas, and React frontends.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mt-4" />
        </div>

        {/* Featured Project Banner Card */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 light:from-white light:to-slate-100 border border-cyan-500/30 p-6 sm:p-10 shadow-2xl overflow-hidden glow-on-hover">
              {/* Top status indicator */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold">
                  <Sparkles className="w-3.5 h-3.5" /> FEATURED FULL-STACK PROJECT
                </div>
                <span className="text-xs font-mono text-slate-400">
                  React • Spring Boot • Java • SQL • Chart.js
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
                    {featuredProject.title}
                  </h3>
                  <p className="text-base sm:text-lg text-slate-300 light:text-slate-700 leading-relaxed">
                    {featuredProject.shortDescription}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {featuredProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-slate-800/80 light:bg-slate-200 text-cyan-400 light:text-cyan-700 font-mono text-xs font-medium border border-slate-700/60 light:border-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action CTA Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <button
                      onClick={() => setSelectedProject(featuredProject)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-md transition-all transform hover:-translate-y-0.5"
                    >
                      <span>Explore Architecture & Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800/90 light:bg-slate-200 hover:bg-slate-700 light:hover:bg-slate-300 text-slate-200 light:text-slate-800 font-semibold text-sm transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" /> GitHub Repository
                    </a>
                  </div>
                </div>

                {/* Right side visual representation card */}
                <div className="lg:col-span-4 flex justify-center">
                  <div
                    onClick={() => setSelectedProject(featuredProject)}
                    className="w-full max-w-sm p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-slate-200 space-y-4 cursor-pointer group hover:border-cyan-500/50 transition-all"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                      <span className="flex items-center gap-1.5 text-emerald-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Active Architecture
                      </span>
                      <span>v1.0.0</span>
                    </div>

                    <div className="space-y-2 text-xs font-mono bg-slate-900 p-3.5 rounded-xl border border-slate-800">
                      <div className="text-cyan-400 font-semibold">// Spring Boot REST Endpoints</div>
                      <div className="text-slate-300">GET /api/v1/expenses</div>
                      <div className="text-slate-300">POST /api/v1/analytics/ai-summary</div>
                      <div className="text-slate-400 mt-2">// MySQL Database Connection</div>
                      <div className="text-emerald-400">Status: 200 OK</div>
                    </div>

                    <div className="text-center pt-1 text-xs text-cyan-400 font-medium group-hover:underline flex items-center justify-center gap-1">
                      Click to View Full System Breakdown <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Sub-headline for additional projects */}
        <div className="mb-6 flex items-center gap-2 text-xl font-bold text-slate-100 light:text-slate-900">
          <FolderGit2 className="w-5 h-5 text-cyan-400" />
          <span>Java, SQL & Full-Stack Projects</span>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between space-y-5 glow-on-hover"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-mono font-medium px-2.5 py-0.5 rounded-md border ${
                      project.statusType === 'completed'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    }`}
                  >
                    {project.status}
                  </span>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-slate-400 hover:text-cyan-400 p-1"
                    title="View Details"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <h4 className="text-xl font-bold text-slate-100 light:text-slate-900">
                  {project.title}
                </h4>

                <p className="text-xs sm:text-sm text-slate-300 light:text-slate-600 line-clamp-3 leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-slate-900 light:bg-slate-100 border border-slate-800 light:border-slate-300 text-slate-300 light:text-slate-700 font-mono text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 light:border-slate-200 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  <span>View Project Modal</span>
                  <Layers className="w-3.5 h-3.5" />
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-900 light:bg-slate-100 text-slate-300 hover:text-cyan-400 border border-slate-800 light:border-slate-300 transition-colors"
                  aria-label="GitHub Repository"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal View */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
