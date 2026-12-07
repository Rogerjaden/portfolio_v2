import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ArrowRight, Sparkles, Zap, Target, Box, Layers, Bot, Gauge, Minus, Plus, ChevronDown, ChevronUp, Shield, Calculator } from 'lucide-react';
import { SERVICES, PROCESS_STEPS } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/soundEffects';

const TYPE_CONFIGS = {
  '3d': { baseCost: 25000, baseWeeks: 4, label: '3D/WebGL Experience', icon: Box, color: '#8b5cf6' },
  'saas': { baseCost: 35000, baseWeeks: 6, label: 'Full-Stack SaaS', icon: Layers, color: '#06b6d4' },
  'ai': { baseCost: 30000, baseWeeks: 5, label: 'AI/LLM Integration', icon: Bot, color: '#f59e0b' },
  'perf': { baseCost: 12000, baseWeeks: 2, label: 'Performance Sprint', icon: Gauge, color: '#10b981' },
} as const;

const SCOPE_MULTIPLIERS = {
  mvp: { cost: 1, weeks: 1, label: 'MVP / Prototype', desc: 'Core features, single platform' },
  full: { cost: 1.8, weeks: 1.6, label: 'Full Product', desc: 'Production-ready, multi-platform, auth, billing' },
  enterprise: { cost: 3, weeks: 2.5, label: 'Enterprise Grade', desc: 'Scale architecture, compliance, multi-region, SLA' },
} as const;

type ProjectTypeKey = keyof typeof TYPE_CONFIGS;
type ProjectScopeKey = keyof typeof SCOPE_MULTIPLIERS;

// ROI Calculator Component
const ROICalculator: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const [projectType, setProjectType] = useState<ProjectTypeKey>('3d');
  const [projectScope, setProjectScope] = useState<ProjectScopeKey>('mvp');
  const [timeline, setTimeline] = useState(4); // weeks
  const [teamSize, setTeamSize] = useState(1); // additional devs

  const config = TYPE_CONFIGS[projectType];
  const scope = SCOPE_MULTIPLIERS[projectScope];
  const recommendedWeeks = Math.max(2, Math.min(16, Math.round(config.baseWeeks * scope.weeks)));
  const rushFactor = timeline < recommendedWeeks
    ? 1 + Math.min(0.35, (recommendedWeeks - timeline) * 0.05)
    : 1;

  const estimatedCost = Math.round(config.baseCost * scope.cost * (1 + (teamSize - 1) * 0.3) * rushFactor);
  const roiMultiple = projectType === 'ai' ? 8 : projectType === '3d' ? 6 : projectType === 'saas' ? 5 : 4;
  const projectedRevenue = estimatedCost * roiMultiple;

  const handleSelectType = (nextType: ProjectTypeKey) => {
    setProjectType(nextType);
    const nextWeeks = Math.max(2, Math.min(16, Math.round(TYPE_CONFIGS[nextType].baseWeeks * SCOPE_MULTIPLIERS[projectScope].weeks)));
    setTimeline(nextWeeks);
    playClickSound();
  };

  const handleSelectScope = (nextScope: ProjectScopeKey) => {
    setProjectScope(nextScope);
    const nextWeeks = Math.max(2, Math.min(16, Math.round(TYPE_CONFIGS[projectType].baseWeeks * SCOPE_MULTIPLIERS[nextScope].weeks)));
    setTimeline(nextWeeks);
    playClickSound();
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);
  };

  return (
    <motion.div
      id="calculator"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel rounded-3xl p-6 lg:p-8 border border-white/10"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center space-x-2">
            <Calculator className="w-5 h-5 text-purple-400" />
            <span>ROI &amp; Investment Calculator</span>
          </h3>
          <p className="text-sm text-gray-400 mt-1">Estimate your project investment and projected returns</p>
        </div>
        <div className="sm:text-right">
          <div className="text-3xl font-bold gradient-text-purple-cyan">{formatCurrency(estimatedCost)}</div>
          <div className="text-xs text-gray-500 font-mono">
            Estimated Investment {rushFactor > 1 ? '(Expedited)' : ''}
          </div>
        </div>
      </div>

      {/* Project Type Selector */}
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">Project Type</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(Object.entries(TYPE_CONFIGS) as Array<[ProjectTypeKey, typeof TYPE_CONFIGS[ProjectTypeKey]]>).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectType(key)}
                onMouseEnter={playHoverSound}
                className={`relative p-4 rounded-xl transition-all text-left ${
                  projectType === key
                    ? 'bg-gradient-to-br from-purple-950/50 to-cyan-950/30 border-2 border-purple-500/50'
                    : 'glass-panel-hover border border-white/10'
                }`}
              >
                <cfg.icon className="w-5 h-5 mb-2" style={{ color: cfg.color }} />
                <div className="font-medium text-white">{cfg.label}</div>
                <div className="text-xs text-gray-400 mt-1">From {formatCurrency(cfg.baseCost)}</div>
                {projectType === key && (
                  <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Scope Selector */}
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">Scope Level</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(Object.entries(SCOPE_MULTIPLIERS) as Array<[ProjectScopeKey, typeof SCOPE_MULTIPLIERS[ProjectScopeKey]]>).map(([key, sc]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectScope(key)}
                onMouseEnter={playHoverSound}
                className={`relative p-4 rounded-xl transition-all text-left ${
                  projectScope === key
                    ? 'bg-gradient-to-br from-purple-950/50 to-cyan-950/30 border-2 border-purple-500/50'
                    : 'glass-panel-hover border border-white/10'
                }`}
              >
                <div className="font-medium text-white">{sc.label}</div>
                <div className="text-xs text-gray-400 mt-1">{sc.desc}</div>
                <div className="text-xs font-mono text-purple-400 mt-2">{sc.cost}x base cost</div>
                {projectScope === key && (
                  <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Slider */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label htmlFor="roi-timeline" className="text-sm font-medium text-gray-300">
              Target Timeline {timeline < recommendedWeeks && <span className="text-xs text-yellow-400 font-mono ml-2">(Expedited +{Math.round((rushFactor - 1) * 100)}%)</span>}
            </label>
            <span className="text-sm font-mono text-purple-400">{timeline} weeks</span>
          </div>
          <input
            id="roi-timeline"
            type="range"
            min="2"
            max="16"
            value={timeline}
            onChange={(e) => { setTimeline(Number(e.target.value)); playHoverSound(); }}
            onMouseUp={() => playClickSound()}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />
          <div className="flex justify-between text-xs text-gray-500 font-mono mt-2">
            <span>2 weeks</span>
            <span>Recommended: {recommendedWeeks} weeks</span>
            <span>16 weeks</span>
          </div>
        </div>

        {/* Team Size */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label htmlFor="roi-team-size" className="text-sm font-medium text-gray-300">Engineers Assigned</label>
            <span className="text-sm font-mono text-purple-400">{teamSize}</span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              type="button"
              aria-label="Decrease team size"
              onClick={() => { setTeamSize(Math.max(1, teamSize - 1)); playClickSound(); }}
              onMouseEnter={playHoverSound}
              className="w-10 h-10 rounded-xl glass-panel-hover border border-white/10 flex items-center justify-center text-white hover:bg-white/10"
            >
              <Minus className="w-4 h-4" />
            </button>
            <input
              id="roi-team-size"
              type="range"
              min="1"
              max="5"
              value={teamSize}
              onChange={(e) => { setTeamSize(Number(e.target.value)); playHoverSound(); }}
              onMouseUp={() => playClickSound()}
              className="flex-1 h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <button
              type="button"
              aria-label="Increase team size"
              onClick={() => { setTeamSize(Math.min(5, teamSize + 1)); playClickSound(); }}
              onMouseEnter={playHoverSound}
              className="w-10 h-10 rounded-xl glass-panel-hover border border-white/10 flex items-center justify-center text-white hover:bg-white/10"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="glass-panel p-5 rounded-2xl border border-white/10 text-center">
          <div className="text-2xl font-bold gradient-text-purple-cyan">{formatCurrency(estimatedCost)}</div>
          <div className="text-xs text-gray-400 font-mono uppercase tracking-wider mt-1">Total Investment</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-white/10 text-center">
          <div className="text-2xl font-bold text-cyan-400">{timeline} weeks</div>
          <div className="text-xs text-gray-400 font-mono uppercase tracking-wider mt-1">Delivery Timeline</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-white/10 text-center">
          <div className="text-2xl font-bold text-emerald-400">{formatCurrency(projectedRevenue)}</div>
          <div className="text-xs text-gray-400 font-mono uppercase tracking-wider mt-1">Projected Revenue (Year 1)</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-white/10 text-center">
          <div className="text-2xl font-bold text-yellow-400">{roiMultiple}x</div>
          <div className="text-xs text-gray-400 font-mono uppercase tracking-wider mt-1">ROI Multiple</div>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="text-center sm:text-left">
          <p className="text-sm text-gray-400">Ready to move forward?</p>
          <p className="text-lg font-semibold text-white">Book a strategy call to finalize scope &amp; timeline</p>
        </div>
        <button
          type="button"
          onClick={() => {
            playClickSound();
            onOpenBooking();
          }}
          onMouseEnter={playHoverSound}
          className="px-6 py-3 rounded-xl font-semibold text-sm tracking-wider text-white shimmer-btn hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center space-x-2"
        >
          <span>Schedule Call</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </motion.div>
  );
};

// Service Card
interface ServiceCardProps {
  service: typeof SERVICES[0];
  index: number;
  onSelectService: (serviceId: string) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index, onSelectService }) => {
  const [expanded, setExpanded] = useState(false);

  const icons = {
    Sparkles,
    Layers,
    Bot,
    Gauge,
  };

  const ServiceIcon = icons[service.icon as keyof typeof icons] || Sparkles;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative glass-panel-hover rounded-3xl overflow-hidden group flex flex-col justify-between ${
        service.featured ? 'ring-1 ring-purple-500/30' : ''
      }`}
      onMouseEnter={playHoverSound}
    >
      {/* Header & Body */}
      <div className="p-6 lg:p-7 space-y-4">
        <div className="flex items-start justify-between">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}>
            <ServiceIcon className="w-7 h-7 text-white" />
          </div>
          {service.featured && (
            <span className="flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium font-mono glass-panel border border-yellow-500/30 text-yellow-300">
              <Sparkles className="w-3 h-3" />
              <span>MOST POPULAR</span>
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white">{service.title}</h3>
          <p className="text-sm text-purple-400 font-medium">{service.tagline}</p>
        </div>

        <p className="text-sm text-gray-400 leading-relaxed">{service.description}</p>

        {/* Price & Timeline */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
          <div className="glass-panel p-3.5 rounded-xl">
            <div className="text-[11px] text-gray-500 font-mono uppercase tracking-wider mb-1">Investment</div>
            <div className="text-base sm:text-lg font-bold gradient-text-purple-cyan">{service.priceRange}</div>
          </div>
          <div className="glass-panel p-3.5 rounded-xl">
            <div className="text-[11px] text-gray-500 font-mono uppercase tracking-wider mb-1">Timeline</div>
            <div className="text-base sm:text-lg font-bold text-cyan-400">{service.timeline}</div>
          </div>
        </div>

        {/* Ideal For */}
        <div className="glass-panel p-4 rounded-xl border border-white/10">
          <div className="flex items-center space-x-2 text-xs text-gray-500 font-mono uppercase tracking-wider mb-2">
            <Target className="w-3.5 h-3.5 text-purple-400" />
            <span>Ideal For</span>
          </div>
          <p className="text-sm text-gray-300">{service.popularFor}</p>
        </div>

        {/* Deliverables */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => { setExpanded(!expanded); playClickSound(); }}
            onMouseEnter={playHoverSound}
            aria-expanded={expanded}
            className="w-full flex items-center justify-between py-1 text-left group/deliv"
          >
            <span className="text-sm font-medium text-gray-300 group-hover/deliv:text-white transition-colors">
              Deliverables ({service.deliverables.length})
            </span>
            <span className="p-1 rounded-lg text-gray-400 group-hover/deliv:text-white group-hover/deliv:bg-white/10 transition-all">
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2 overflow-hidden pt-1"
              >
                {service.deliverables.map((deliverable, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start space-x-3 text-sm text-gray-300"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{deliverable}</span>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="p-6 lg:px-7 lg:pb-7 pt-4 border-t border-white/10 bg-[#07070b]/40">
        <button
          type="button"
          onClick={() => {
            playClickSound();
            onSelectService(service.id);
          }}
          onMouseEnter={playHoverSound}
          className={`w-full py-3 rounded-xl font-semibold text-sm tracking-wider text-white transition-all ${
            service.featured
              ? 'shimmer-btn hover:scale-[1.01]'
              : 'glass-panel-hover border border-white/10 hover:bg-white/10'
          }`}
        >
          {service.featured ? 'Start This Project →' : 'Inquire About This →'}
        </button>
      </div>
    </motion.article>
  );
};

// Process Step Card
const ProcessStepCard: React.FC<{
  step: { number: string; title: string; description: string };
  index: number;
  total: number;
}> = ({ step, index, total }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex-1 min-w-[240px]"
    >
      {/* Connecting line */}
      {index < total - 1 && (
        <div className="hidden md:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-3rem)] h-0.5 bg-gradient-to-r from-purple-500/40 to-transparent" />
      )}

      <div className="relative z-10 space-y-4">
        {/* Step Number */}
        <div className="flex items-center justify-center">
          <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center glass-panel border border-white/10" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.1))' }}>
            <span className="text-2xl font-bold font-mono gradient-text-purple-cyan">{step.number}</span>
            {/* Pulse ring */}
            <div className="absolute inset-0 rounded-2xl border border-purple-500/30 animate-ping opacity-50" />
          </div>
        </div>

        <div className="text-center space-y-3">
          <h3 className="text-lg font-semibold text-white">{step.title}</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
        </div>

        {/* Deliverables preview */}
        <div className="grid grid-cols-2 gap-2">
          {['Specification', 'Architecture', 'Implementation', 'Testing', 'Deployment', 'Handoff'].slice(index * 2, index * 2 + 2).map((item, i) => (
            <div key={i} className="glass-panel p-3 rounded-xl text-center">
              <div className="text-xs font-mono text-purple-400">✓</div>
              <div className="text-xs text-gray-300">{item}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

interface ServicesProps {
  activeTab: 'services' | 'process' | 'calculator';
  onTabChange: (tab: 'services' | 'process' | 'calculator') => void;
  onOpenBooking: () => void;
  onSelectService: (serviceId: string) => void;
}

// Main Services Section
export const Services: React.FC<ServicesProps> = ({
  activeTab,
  onTabChange,
  onOpenBooking,
  onSelectService,
}) => {
  return (
    <section
      id="services"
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
          <span className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-cyan-500/30 text-cyan-400 text-sm font-mono tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ENGAGEMENTS</span>
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Services &{' '}
            <span className="gradient-text-purple-cyan">Engagement Models</span>
            <span className="text-white/70">.</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Fixed-scope, fixed-price engagements with clear deliverables, timelines, and a 30-day warranty.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-2 glass-panel p-1 rounded-2xl border border-white/10 w-fit mx-auto"
        >
          {[
            { id: 'services', label: 'Services', icon: Sparkles },
            { id: 'process', label: 'Process', icon: Zap },
            { id: 'calculator', label: 'ROI Calculator', icon: Calculator },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => { onTabChange(tab.id as 'services' | 'process' | 'calculator'); playClickSound(); }}
              onMouseEnter={playHoverSound}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {SERVICES.map((service, index) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    index={index}
                    onSelectService={onSelectService}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'process' && (
            <motion.div
              key="process"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col md:flex-row items-stretch gap-4">
                {PROCESS_STEPS.map((step, index) => (
                  <ProcessStepCard key={step.number} step={step} index={index} total={PROCESS_STEPS.length} />
                ))}
              </div>

              {/* Guarantee Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-12 glass-panel rounded-3xl p-8 border border-white/10"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)' }}>
                    <Shield className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 space-y-3">
                    <h3 className="text-xl font-bold text-white">30-Day Post-Launch Warranty</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Every engagement includes a comprehensive 30-day warranty period. If any bugs, performance regressions, or integration issues arise from my delivered code, I'll fix them at zero additional cost. This includes critical bug fixes, performance optimization, and minor scope adjustments.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-4">
                      {['Bug Fixes Included', 'Performance Tuning', 'Scope Adjustments', 'Priority Support', 'Code Review Access'].map((item, i) => (
                        <span key={i} className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium glass-panel border border-white/10 text-gray-300">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'calculator' && (
            <motion.div
              key="calculator"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <ROICalculator onOpenBooking={onOpenBooking} />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
