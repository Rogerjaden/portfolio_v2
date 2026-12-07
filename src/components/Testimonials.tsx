import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle, Users, Shield, DollarSign, Zap, BarChart3, TrendingUp } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/soundEffects';

// Star Rating Component
const StarRating: React.FC<{ rating: number; size?: number }> = ({ rating = 5, size = 16 }) => {
  return (
    <div className="flex items-center space-x-0.5" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: i * 0.05 }}
          className={i < rating ? 'text-yellow-400' : 'text-gray-700'}
        >
          <Star style={{ width: size, height: size }} className="fill-current" />
        </motion.span>
      ))}
    </div>
  );
};

// Testimonial Card
interface TestimonialCardProps {
  testimonial: typeof TESTIMONIALS[0];
  isActive: boolean;
  index: number;
  onSelect: () => void;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial, isActive, index, onSelect }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative glass-panel-hover rounded-3xl p-6 lg:p-8 group cursor-pointer transition-all h-full flex flex-col justify-between ${
        isActive ? 'ring-2 ring-purple-500/50 lg:scale-[1.02] z-10' : ''
      }`}
      onClick={onSelect}
      onMouseEnter={() => { setHovered(true); playHoverSound(); }}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderColor: isActive ? 'rgba(139, 92, 246, 0.5)' : 'rgba(255, 255, 255, 0.08)',
        boxShadow: isActive
          ? '0 25px 50px -12px rgba(139, 92, 246, 0.2), 0 0 0 1px rgba(139, 92, 246, 0.3)'
          : hovered
            ? '0 20px 40px -10px rgba(139, 92, 246, 0.1)'
            : 'none'
      }}
    >
      {/* Quote Icon */}
      <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
        <Quote className="w-16 h-16 text-purple-500" />
      </div>

      {/* Rating */}
      <div className="mb-4">
        <StarRating rating={testimonial.rating} size={20} />
      </div>

      {/* Quote Text */}
      <blockquote className="text-lg lg:text-xl text-gray-200 leading-relaxed mb-6 relative z-10">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Metric Highlight */}
      <div className="glass-panel p-4 rounded-2xl border border-white/10 mb-6 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}>
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-sm font-bold text-white gradient-text-purple-cyan">{testimonial.metric}</div>
            <div className="text-xs text-gray-400 font-mono">{testimonial.projectWorkedOn}</div>
          </div>
        </div>
      </div>

      {/* Author Info */}
      <div className="flex items-center space-x-4 relative z-10">
        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-purple-500/50">
          <img
            src={testimonial.avatar}
            alt={testimonial.author}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-white truncate">{testimonial.author}</div>
          <div className="text-sm text-gray-400 truncate">{testimonial.role} at {testimonial.company}</div>
        </div>
      </div>

      {/* Active Indicator */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute bottom-4 right-4 flex items-center space-x-1.5 px-3 py-1.5 rounded-full glass-panel border border-purple-500/30 text-purple-400 text-xs font-mono"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
          <span>Active</span>
        </motion.div>
      )}
    </motion.article>
  );
};

// Carousel Navigation
const CarouselNav: React.FC<{
  onPrev: () => void;
  onNext: () => void;
  disabled?: boolean;
}> = ({ onPrev, onNext, disabled }) => {
  return (
    <div className="flex items-center justify-center space-x-3">
      <button
        onClick={onPrev}
        onMouseEnter={playHoverSound}
        disabled={disabled}
        className="w-12 h-12 rounded-xl glass-panel-hover border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={onNext}
        onMouseEnter={playHoverSound}
        disabled={disabled}
        className="w-12 h-12 rounded-xl glass-panel-hover border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        aria-label="Next testimonial"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

// Trust Badges
const TrustBadges: React.FC = () => {
  const badges = [
    { icon: Shield, label: 'NDA Compliant', desc: 'Enterprise-ready agreements' },
    { icon: CheckCircle, label: 'IP Assignment', desc: 'Full code ownership transfer' },
    { icon: Zap, label: '30-Day Warranty', desc: 'Post-launch support included' },
    { icon: TrendingUp, label: 'ROI Focused', desc: 'Measurable business impact' },
    { icon: Users, label: 'Direct Access', desc: 'No middlemen, no agencies' },
    { icon: DollarSign, label: 'Fixed Price', desc: 'No surprise invoices' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {badges.map((badge, i) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel-hover p-5 rounded-2xl group text-center"
          onMouseEnter={playHoverSound}
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.1))' }}>
            <badge.icon className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="font-semibold text-white text-sm">{badge.label}</div>
          <div className="text-xs text-gray-400 mt-1">{badge.desc}</div>
        </motion.div>
      ))}
    </div>
  );
};

// Main Testimonials Section
export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  // Auto-play carousel
  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [autoPlay]);

  const goToPrev = useCallback(() => {
    playClickSound();
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  const goToNext = useCallback(() => {
    playClickSound();
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const goToIndex = useCallback((index: number) => {
    playClickSound();
    setAutoPlay(false);
    setCurrentIndex(index);
  }, []);

  return (
    <section
      id="testimonials"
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
            <CheckCircle className="w-3.5 h-3.5" />
            <span>TRUSTED BY</span>
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Client{' '}
            <span className="gradient-text-purple-cyan">Testimonials</span>
            <span className="text-white/70">.</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Real feedback from founders, CTOs, and product leaders who shipped with me.
          </p>
        </motion.div>

        {/* Carousel / Responsive Showcase */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative"
        >
          {/* Desktop 3-column grid (cycles active spotlight cleanly without blank space) */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-6 items-stretch">
            {TESTIMONIALS.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                isActive={index === currentIndex}
                index={index}
                onSelect={() => goToIndex(index)}
              />
            ))}
          </div>

          {/* Mobile / Tablet 1-card slider */}
          <div className="lg:hidden overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {TESTIMONIALS.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-1">
                  <TestimonialCard
                    testimonial={testimonial}
                    isActive={index === currentIndex}
                    index={index}
                    onSelect={() => goToIndex(index)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls & Dots */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <CarouselNav onPrev={goToPrev} onNext={goToNext} />
            <div className="flex items-center space-x-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goToIndex(index)}
                  onMouseEnter={playHoverSound}
                  className={`h-2.5 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-purple-400 w-8 shadow-lg shadow-purple-500/40'
                      : 'bg-gray-700 hover:bg-gray-500 w-2.5'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <TrustBadges />
        </motion.div>

        {/* Aggregate Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '100%', label: 'Client Satisfaction', icon: Star, color: '#fbbf24' },
            { value: '38+', label: 'Projects Delivered', icon: CheckCircle, color: '#8b5cf6' },
            { value: '$45M+', label: 'Client Revenue', icon: DollarSign, color: '#10b981' },
            { value: '<2hr', label: 'Response SLA', icon: Zap, color: '#06b6d4' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-panel-hover p-6 rounded-2xl text-center group"
              onMouseEnter={playHoverSound}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `linear-gradient(135deg, ${stat.color}33, ${stat.color}11)` }}>
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <div className="text-3xl sm:text-4xl font-bold gradient-text-purple-cyan">{stat.value}</div>
              <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
