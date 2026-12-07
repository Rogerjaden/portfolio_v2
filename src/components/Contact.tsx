import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, MapPin, Clock, CheckCircle, Loader2, Terminal, Code, Sparkles, ArrowRight, Link, Globe, GitBranch, Calendar as CalendarIcon } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/portfolioData';
import { playHoverSound, playClickSound, playSuccessSound } from '../utils/soundEffects';

// Contact Form
const ContactForm: React.FC<{ initialProjectType?: string }> = ({ initialProjectType = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: initialProjectType,
    budget: '',
    timeline: '',
    message: '',
  });
  const [prevInitialType, setPrevInitialType] = useState(initialProjectType);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<typeof formData>>({});

  if (initialProjectType !== prevInitialType) {
    setPrevInitialType(initialProjectType);
    if (initialProjectType) {
      setFormData(prev => ({ ...prev, projectType: initialProjectType }));
    }
  }

  const validate = () => {
    const newErrors: Partial<typeof formData> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.projectType) newErrors.projectType = 'Select a project type';
    if (!formData.budget) newErrors.budget = 'Select a budget range';
    if (!formData.timeline) newErrors.timeline = 'Select a timeline';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 50) newErrors.message = 'Message too short (min 50 chars)';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    playClickSound();
    setStatus('submitting');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // In production, this would be a real API call
    // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });

    setStatus('success');
    playSuccessSound();

    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', email: '', projectType: '', budget: '', timeline: '', message: '' });
    }, 5000);
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleChange('name', formData.name)}
            onMouseEnter={playHoverSound}
            className={`w-full px-4 py-3 rounded-xl glass-panel border transition-all ${
              errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-purple-500/50'
            } focus:outline-none focus:ring-1 focus:ring-purple-500/20 text-white placeholder-gray-500`}
            placeholder="John Doe"
            disabled={status === 'submitting'}
          />
          {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleChange('email', formData.email)}
            onMouseEnter={playHoverSound}
            className={`w-full px-4 py-3 rounded-xl glass-panel border transition-all ${
              errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-purple-500/50'
            } focus:outline-none focus:ring-1 focus:ring-purple-500/20 text-white placeholder-gray-500`}
            placeholder="john@company.com"
            disabled={status === 'submitting'}
          />
          {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label htmlFor="projectType" className="block text-sm font-medium text-gray-300 mb-2">Project Type</label>
          <select
            id="projectType"
            value={formData.projectType}
            onChange={(e) => handleChange('projectType', e.target.value)}
            onMouseEnter={playHoverSound}
            className={`w-full px-4 py-3 rounded-xl glass-panel border transition-all appearance-none ${
              errors.projectType ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-purple-500/50'
            } focus:outline-none focus:ring-1 focus:ring-purple-500/20 text-white bg-[#0a0a10]`}
            disabled={status === 'submitting'}
          >
            <option value="" disabled>Select project type</option>
            <option value="3d-webgl">3D / WebGL Experience</option>
            <option value="saas">Full-Stack SaaS Application</option>
            <option value="ai-llm">AI / LLM Integration</option>
            <option value="performance">Performance Optimization</option>
            <option value="consulting">Technical Consulting / Architecture</option>
            <option value="other">Other / Not Sure Yet</option>
          </select>
          {errors.projectType && <p className="text-red-400 text-sm mt-1">{errors.projectType}</p>}
        </div>
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-gray-300 mb-2">Budget Range</label>
          <select
            id="budget"
            value={formData.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
            onMouseEnter={playHoverSound}
            className={`w-full px-4 py-3 rounded-xl glass-panel border transition-all appearance-none ${
              errors.budget ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-purple-500/50'
            } focus:outline-none focus:ring-1 focus:ring-purple-500/20 text-white bg-[#0a0a10]`}
            disabled={status === 'submitting'}
          >
            <option value="" disabled>Select budget</option>
            <option value="10-25k">$10K - $25K</option>
            <option value="25-50k">$25K - $50K</option>
            <option value="50-100k">$50K - $100K</option>
            <option value="100k+">$100K+</option>
            <option value="not-sure">Not Sure / Need Guidance</option>
          </select>
          {errors.budget && <p className="text-red-400 text-sm mt-1">{errors.budget}</p>}
        </div>
        <div>
          <label htmlFor="timeline" className="block text-sm font-medium text-gray-300 mb-2">Desired Timeline</label>
          <select
            id="timeline"
            value={formData.timeline}
            onChange={(e) => handleChange('timeline', e.target.value)}
            onMouseEnter={playHoverSound}
            className={`w-full px-4 py-3 rounded-xl glass-panel border transition-all appearance-none ${
              errors.timeline ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-purple-500/50'
            } focus:outline-none focus:ring-1 focus:ring-purple-500/20 text-white bg-[#0a0a10]`}
            disabled={status === 'submitting'}
          >
            <option value="" disabled>Select timeline</option>
            <option value="asap">ASAP / Urgent</option>
            <option value="1-2-months">1-2 Months</option>
            <option value="3-4-months">3-4 Months</option>
            <option value="flexible">Flexible / Planning Phase</option>
          </select>
          {errors.timeline && <p className="text-red-400 text-sm mt-1">{errors.timeline}</p>}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="message" className="block text-sm font-medium text-gray-300">Project Details</label>
          <span className={`text-xs font-mono ${formData.message.trim().length >= 50 ? 'text-emerald-400' : 'text-gray-500'}`}>
            {formData.message.trim().length}/50 min chars
          </span>
        </div>
        <textarea
          id="message"
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          onBlur={() => handleChange('message', formData.message)}
          onMouseEnter={playHoverSound}
          rows={5}
          className={`w-full px-4 py-3 rounded-xl glass-panel border transition-all resize-none ${
            errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-purple-500/50'
          } focus:outline-none focus:ring-1 focus:ring-purple-500/20 text-white placeholder-gray-500`}
          placeholder="Describe your project, goals, technical requirements, current stack, team size, and any specific challenges..."
          disabled={status === 'submitting'}
        />
        {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
      </div>

      <div className="flex items-start space-x-3 p-4 glass-panel rounded-xl border border-white/10">
        <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-gray-300">
          <p className="font-medium text-white mb-1">What happens next?</p>
          <ul className="space-y-1 list-disc list-inside">
            <li>I'll review your inquiry within 2 hours (usually much faster)</li>
            <li>We'll schedule a 30-min strategy call to align on scope</li>
            <li>You'll receive a fixed-price proposal with timeline &amp; deliverables</li>
            <li>Upon agreement, we kick off with a detailed architecture session</li>
          </ul>
        </div>
      </div>

      <button
        type="submit"
        onMouseEnter={playHoverSound}
        disabled={status === 'submitting'}
        className={`w-full py-4 rounded-xl font-semibold text-sm tracking-wider text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
          status === 'submitting'
            ? 'bg-gray-700'
            : 'shimmer-btn hover:scale-[1.01] active:scale-[0.99]'
        }`}
      >
        <AnimatePresence mode="wait">
          {status === 'submitting' ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center space-x-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Sending...</span>
            </motion.div>
          ) : status === 'success' ? (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center justify-center space-x-2 text-emerald-400">
              <CheckCircle className="w-5 h-5" />
              <span>Message Sent! I'll reply within 2 hours.</span>
            </motion.div>
          ) : (
            <motion.div key="default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center space-x-2">
              <span>Send Project Inquiry</span>
              <Send className="w-4 h-4" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </form>
  );
};

// Contact Info Card
const ContactInfoCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  action?: () => void;
  actionLabel?: string;
  index: number;
}> = ({ icon, title, value, description, action, actionLabel, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel-hover p-6 rounded-2xl group"
      onMouseEnter={playHoverSound}
    >
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.1))' }}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white">{title}</h3>
          <p className="text-sm text-gray-300 mt-1 break-all">{value}</p>
          <p className="text-xs text-gray-500 mt-2">{description}</p>
          {action && actionLabel && (
            <button
              onClick={action}
              onMouseEnter={playHoverSound}
              className="mt-3 inline-flex items-center space-x-1.5 text-sm font-medium text-purple-400 hover:text-purple-300 group"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

interface ContactProps {
  onOpenTerminal: () => void;
  initialProjectType?: string;
}

// Main Contact Section
export const Contact: React.FC<ContactProps> = ({ onOpenTerminal, initialProjectType = '' }) => {
  const openTerminal = () => {
    playClickSound();
    onOpenTerminal();
  };

  const openBooking = () => {
    playClickSound();
    window.open(DEVELOPER_INFO.calComUrl, '_blank', 'noopener,noreferrer');
  };

  const contactCards = [
    {
      icon: <Mail className="w-6 h-6 text-purple-400" />,
      title: 'Direct Email',
      value: DEVELOPER_INFO.email,
      description: 'Best for detailed project briefs & NDAs',
      action: () => {
        playClickSound();
        window.location.href = `mailto:${DEVELOPER_INFO.email}`;
      },
      actionLabel: 'Compose Email',
      index: 0,
    },
    {
      icon: <CalendarIcon className="w-6 h-6 text-cyan-400" />,
      title: 'Book Strategy Call',
      value: '30-min Discovery Session',
      description: 'Cal.com link — typically available within 48hrs',
      action: openBooking,
      actionLabel: 'Open Calendar',
      index: 1,
    },
    {
      icon: <GitBranch className="w-6 h-6 text-emerald-400" />,
      title: 'GitHub Profile',
      value: DEVELOPER_INFO.githubUrl.replace('https://', ''),
      description: 'Public repos, contributions, code samples',
      action: () => {
        playClickSound();
        window.open(DEVELOPER_INFO.githubUrl, '_blank', 'noopener,noreferrer');
      },
      actionLabel: 'View GitHub',
      index: 2,
    },
    {
      icon: <Link className="w-6 h-6 text-blue-400" />,
      title: 'LinkedIn',
      value: DEVELOPER_INFO.linkedinUrl.replace('https://', ''),
      description: 'Professional background & recommendations',
      action: () => {
        playClickSound();
        window.open(DEVELOPER_INFO.linkedinUrl, '_blank', 'noopener,noreferrer');
      },
      actionLabel: 'Connect',
      index: 3,
    },
    {
      icon: <Globe className="w-6 h-6 text-sky-400" />,
      title: 'Twitter / X',
      value: DEVELOPER_INFO.twitterUrl.replace('https://', ''),
      description: 'Tech threads, project updates, insights',
      action: () => {
        playClickSound();
        window.open(DEVELOPER_INFO.twitterUrl, '_blank', 'noopener,noreferrer');
      },
      actionLabel: 'Follow',
      index: 4,
    },
    {
      icon: <Terminal className="w-6 h-6 text-yellow-400" />,
      title: 'Interactive CLI',
      value: 'terminal.rogerjaden.dev',
      description: 'Run "help" for commands, "book" to schedule',
      action: openTerminal,
      actionLabel: 'Open Terminal',
      index: 5,
    },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#07070b]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="absolute inset-0 bg-dots-pattern opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center space-y-6"
        >
          <span className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-emerald-500/30 text-emerald-400 text-sm font-mono tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LET'S BUILD</span>
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Start Your{' '}
            <span className="gradient-text-purple-cyan">Project</span>
            <span className="text-white/70">.</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Select a channel below or fill out the form for a detailed proposal within 2 hours.
          </p>
        </motion.div>

        {/* Quick Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {contactCards.map((card) => (
            <ContactInfoCard key={card.title} {...card} />
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-3xl p-6 lg:p-8 border border-white/10"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center space-x-2">
                <Code className="w-5 h-5 text-purple-400" />
                <span>Project Inquiry Form</span>
              </h3>
              <p className="text-sm text-gray-400 mt-1">Detailed brief for accurate scope & timeline estimation</p>
            </div>
            <div className="hidden lg:flex items-center space-x-4 text-sm text-gray-500 font-mono">
              <div className="flex items-center space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Response SLA: <span className="text-emerald-400">&lt;2hrs</span></span>
              </div>
              <div className="flex items-center space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-yellow-400" />
                <span>Slots Left: <span className="text-yellow-400">2</span></span>
              </div>
            </div>
          </div>

          <ContactForm initialProjectType={initialProjectType} />
        </motion.div>

        {/* Availability Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-2xl p-6 border border-white/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}>
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-[3px] border-[#07070b] animate-pulse" />
              </div>
              <div>
                <div className="text-lg font-bold text-white flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Currently Available for Q1 Contracts</span>
                </div>
                <div className="text-sm text-gray-400 mt-1">2 engagement slots remaining for January start</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span>{DEVELOPER_INFO.location}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span>{DEVELOPER_INFO.timezone}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Code className="w-4 h-4 text-emerald-400" />
                <span>Remote Worldwide</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

    </section>
  );
};
