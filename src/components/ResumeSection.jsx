import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, ExternalLink, Eye, AlertCircle, X } from 'lucide-react';
import { personalData } from '../data/personalData';

export default function ResumeSection() {
  const [downloading, setDownloading] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    const link = document.createElement('a');
    link.href = personalData.resumePath;
    link.download = 'Aman_Pujara_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => setDownloading(false), 2000);
  };

  const handleOpenInNewTab = () => {
    window.open(personalData.resumePath, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-16 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-950 light:from-slate-100 light:to-white border border-cyan-500/30 p-8 sm:p-12 shadow-2xl overflow-hidden glow-on-hover"
        >
          {/* Background Decorative Blob */}
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
                <FileText className="w-3.5 h-3.5" /> Official Resume Document
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
                Curriculum Vitae & <span className="gradient-text">Professional Summary</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed max-w-2xl">
                Review my academic foundation, Aptara content publishing / XML experience, Java projects, and database skills.
              </p>

              <div className="p-3.5 rounded-xl bg-slate-950/80 light:bg-slate-200/80 border border-slate-800 light:border-slate-300 text-xs font-mono text-slate-400 light:text-slate-600 flex items-start gap-2 max-w-xl">
                <AlertCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  The button points directly to <code className="text-cyan-400">public/resume.pdf</code>. Replace this file with your physical resume PDF to keep it updated.
                </span>
              </div>
            </div>

            {/* Right Buttons */}
            <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
              <button
                onClick={handleDownload}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Downloading Resume...' : 'Download Resume (PDF)'}</span>
              </button>

              <button
                onClick={handleOpenInNewTab}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 light:bg-slate-200 border border-slate-700 light:border-slate-300 text-slate-200 light:text-slate-800 hover:text-cyan-400 text-sm font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-cyan-400" />
                <span>Open Resume in New Tab</span>
              </button>

              <button
                onClick={() => setShowPreviewModal(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-slate-400" />
                <span>Quick Document Preview</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {showPreviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPreviewModal(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl h-[85vh] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10"
            >
              <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-mono text-slate-200">
                  <FileText className="w-4 h-4 text-cyan-400" /> Aman_Pujara_Resume.pdf
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleOpenInNewTab}
                    className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-mono text-cyan-400 hover:bg-slate-700 flex items-center gap-1"
                  >
                    Open New Tab <ExternalLink className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => setShowPreviewModal(false)}
                    className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 w-full bg-slate-950 flex items-center justify-center p-4">
                <iframe
                  src={personalData.resumePath}
                  title="Aman Pujara Resume Preview"
                  className="w-full h-full rounded-xl border border-slate-800 bg-white"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
