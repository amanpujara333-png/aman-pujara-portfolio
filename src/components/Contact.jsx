import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Send,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalData } from '../data/personalData';

const PURPOSE_OPTIONS = [
  'Job Opportunity',
  'Freelance Project',
  'Collaboration',
  'Other'
];

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    purpose: 'Job Opportunity',
    message: '',
    botcheck: false
  });
  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: ''
  });

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (status.error) {
      setStatus((prev) => ({ ...prev, error: '' }));
    }
  };

  const validateForm = () => {
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!PURPOSE_OPTIONS.includes(formData.purpose)) {
      return 'Please select a valid purpose.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      return 'Please enter a message (at least 10 characters).';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.submitting || status.submitted) return;

    const validationError = validateForm();
    if (validationError) {
      setStatus({ submitting: false, submitted: false, error: validationError });
      return;
    }

    if (!accessKey || accessKey.trim() === '') {
      setStatus({
        submitting: false,
        submitted: false,
        error:
          'Contact form key (VITE_WEB3FORMS_ACCESS_KEY) is not configured yet. Please email amanpujara333@gmail.com directly or add your Web3Forms key in .env / Vercel.'
      });
      return;
    }

    setStatus({ submitting: true, submitted: false, error: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portfolio] ${formData.purpose} from ${formData.name.trim()}`,
          from_name: 'Aman Pujara Portfolio',
          name: formData.name.trim(),
          email: formData.email.trim(),
          purpose: formData.purpose,
          message: formData.message.trim(),
          botcheck: formData.botcheck
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({ submitting: false, submitted: true, error: '' });
        setFormData({
          name: '',
          email: '',
          purpose: 'Job Opportunity',
          message: '',
          botcheck: false
        });
      } else {
        setStatus({
          submitting: false,
          submitted: false,
          error: result.message || 'Unable to send message right now. Please try emailing directly.'
        });
      }
    } catch {
      setStatus({
        submitting: false,
        submitted: false,
        error: 'Network error while sending message. Please check your connection or email directly.'
      });
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#080a10] light:bg-slate-50/90 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 light:text-indigo-600 text-xs font-mono uppercase tracking-wider mb-3">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light:text-slate-900 tracking-tight">
            Contact &amp; <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 light:text-slate-600 mt-2 max-w-xl">
            Based in Greater Noida and open to Full Stack, Java, and Software Engineering Trainee opportunities or freelance collaborations.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-indigo-500/20 light:border-slate-200 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-100 light:text-slate-900">
                Direct Contact Information
              </h3>

              {/* Email Card */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200 hover:border-indigo-500/40 transition-colors">
                <a
                  href={`mailto:${personalData.email}`}
                  className="flex items-center gap-3.5 min-w-0 flex-1 group"
                >
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-sky-400 light:text-indigo-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400 font-mono">Email Address</div>
                    <div className="text-sm font-semibold text-slate-100 light:text-slate-900 group-hover:text-sky-400 light:group-hover:text-indigo-600 transition-colors truncate">
                      {personalData.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-slate-800 light:bg-slate-200 text-slate-300 light:text-slate-700 hover:text-sky-400 transition-colors shrink-0"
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
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200 hover:border-indigo-500/40 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-sky-400 light:text-indigo-600 shrink-0">
                    <LinkedinIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400 font-mono">LinkedIn Profile</div>
                    <div className="text-sm font-semibold text-slate-100 light:text-slate-900 group-hover:text-sky-400 light:group-hover:text-indigo-600 transition-colors truncate">
                      linkedin.com/in/aman-pujara3742
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-sky-400 shrink-0" />
              </a>

              {/* GitHub Card */}
              <a
                href={personalData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200 hover:border-indigo-500/40 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-sky-400 light:text-indigo-600 shrink-0">
                    <GithubIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400 font-mono">GitHub Profile</div>
                    <div className="text-sm font-semibold text-slate-100 light:text-slate-900 group-hover:text-sky-400 light:group-hover:text-indigo-600 transition-colors truncate">
                      github.com/{personalData.githubUsername}
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-sky-400 shrink-0" />
              </a>

              {/* Location Card */}
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-900/70 light:bg-slate-100 border border-slate-800 light:border-slate-200">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-sky-400 light:text-indigo-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Location</div>
                  <div className="text-sm font-semibold text-slate-100 light:text-slate-900">
                    {personalData.location}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadResume}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 light:bg-slate-200 border border-slate-700 light:border-slate-300 text-slate-200 light:text-slate-800 hover:border-indigo-400/50 hover:text-sky-400 font-semibold text-sm transition-colors"
            >
              <Download className="w-4 h-4 text-indigo-400" />
              <span>Download Resume (PDF)</span>
            </button>
          </motion.div>

          {/* Right Column: Working Web3Forms Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-indigo-500/25 light:border-slate-200"
          >
            <h3 className="text-xl font-bold text-slate-100 light:text-slate-900 mb-1">
              Send a Direct Message
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 mb-6">
              Have a software role, freelance project, or collaboration in mind? Fill out the form below and it will be sent straight to my inbox.
            </p>

            {status.submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-slate-100 light:text-slate-900">
                  Message Sent Successfully!
                </h4>
                <p className="text-sm text-slate-300 light:text-slate-700">
                  Thank you for reaching out. I&apos;ve received your message and will reply to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus({ submitting: false, submitted: false, error: '' })}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 light:text-emerald-700 text-xs font-mono transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Honeypot spam protection */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={formData.botcheck}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., Rahul Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-white border border-slate-800 light:border-slate-300 text-sm text-slate-100 light:text-slate-900 placeholder-slate-500 focus:border-indigo-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-white border border-slate-800 light:border-slate-300 text-sm text-slate-100 light:text-slate-900 placeholder-slate-500 focus:border-indigo-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-purpose"
                    className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-1.5"
                  >
                    Purpose *
                  </label>
                  <select
                    id="contact-purpose"
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-white border border-slate-800 light:border-slate-300 text-sm text-slate-100 light:text-slate-900 focus:border-indigo-500 focus:outline-none transition-colors"
                  >
                    {PURPOSE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono text-slate-300 light:text-slate-700 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 light:bg-white border border-slate-800 light:border-slate-300 text-sm text-slate-100 light:text-slate-900 placeholder-slate-500 focus:border-indigo-500 focus:outline-none transition-colors resize-y"
                  />
                </div>

                {status.error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 light:text-rose-700 text-xs sm:text-sm"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p>{status.error}</p>
                      <a
                        href={`mailto:${personalData.email}?subject=${encodeURIComponent(
                          `[Portfolio] ${formData.purpose}`
                        )}&body=${encodeURIComponent(formData.message)}`}
                        className="inline-block underline font-semibold hover:text-white light:hover:text-rose-900"
                      >
                        Or open in your email client →
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all"
                >
                  {status.submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
