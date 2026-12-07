import React, { useState, useEffect } from 'react';
import { DEVELOPER_INFO } from '../data/portfolioData';
import { Volume2, VolumeX, Terminal, Calendar, Menu, X, Sparkles } from 'lucide-react';
import { setSoundEnabled, playClickSound, playHoverSound } from '../utils/soundEffects';

interface HeaderProps {
  onOpenTerminal: () => void;
  onOpenBooking: () => void;
  onOpenCalculator: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenTerminal, onOpenBooking, onOpenCalculator }) => {
  const [time, setTime] = useState<string>('');
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format as EST/NYC time
      const estTime = now.toLocaleTimeString('en-US', {
        timeZone: 'America/New_York',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setTime(estTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playClickSound();
  };

  const navLinks = [
    { name: 'Overview', href: '#overview' },
    { name: '3D Vault', href: '#projects' },
    { name: 'Skills & Tech', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'ROI Calculator', href: '#calculator' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07070b]/85 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl shadow-purple-950/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo & Status */}
          <div className="flex items-center space-x-4">
            <a
              href="#overview"
              onMouseEnter={playHoverSound}
              onClick={playClickSound}
              className="group flex items-center space-x-3 text-left focus:outline-none"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-cyan-500 p-[1px] shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#0a0a10] rounded-[11px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-400 group-hover:rotate-12 transition-transform duration-300" />
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-base tracking-wider text-white group-hover:text-purple-300 transition-colors">
                    ROGER JADEN
                  </span>
                  <span className="hidden sm:inline-block text-[10px] uppercase tracking-widest font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                    3D ARCHITECT
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-mono text-gray-400">
                  <span className="text-emerald-400 font-medium">NYC {time || '14:30:00'} EST</span>
                </div>
              </div>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1 glass-panel px-4 py-1.5 rounded-full border border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onMouseEnter={playHoverSound}
                onClick={(e) => {
                  playClickSound();
                  if (link.href === '#calculator') {
                    e.preventDefault();
                    onOpenCalculator();
                  }
                }}
                className="text-xs font-medium text-gray-300 hover:text-white px-3 py-1.5 rounded-full hover:bg-white/10 transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-3">

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              onMouseEnter={playHoverSound}
              title={soundOn ? 'Mute SFX' : 'Enable SFX'}
              aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 hover:text-white transition-all text-xs flex items-center justify-center"
            >
              {soundOn ? (
                <Volume2 className="w-4 h-4 text-purple-400 animate-pulse" />
              ) : (
                <VolumeX className="w-4 h-4 text-gray-500" />
              )}
            </button>

            {/* Terminal CLI Modal Button */}
            <button
              onClick={() => {
                playClickSound();
                onOpenTerminal();
              }}
              onMouseEnter={playHoverSound}
              className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-purple-950/40 border border-purple-500/30 hover:border-purple-400 text-purple-300 hover:text-white transition-all text-xs font-mono group"
            >
              <Terminal className="w-3.5 h-3.5 text-purple-400 group-hover:text-cyan-400 transition-colors" />
              <span>CLI</span>
              <kbd className="bg-purple-900/50 text-purple-200 text-[10px] px-1 rounded border border-purple-500/30">⌘K</kbd>
            </button>

            {/* Book Call Primary CTA */}
            <button
              onClick={() => {
                playClickSound();
                onOpenBooking();
              }}
              onMouseEnter={playHoverSound}
              className="relative inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-white transition-all duration-300 rounded-lg group shimmer-btn hover:shadow-lg hover:shadow-purple-500/40"
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              <span>Book Strategy Call</span>
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0a10]/95 border-b border-white/10 px-4 pt-3 pb-6 mt-2 backdrop-blur-xl">
          <div className="flex flex-col space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-xs font-mono text-emerald-400">{DEVELOPER_INFO.availability}</span>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTerminal();
                }}
                className="flex items-center space-x-1.5 text-xs font-mono text-purple-400 bg-purple-950/60 px-2.5 py-1 rounded border border-purple-500/30"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Open Terminal CLI</span>
              </button>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  playClickSound();
                  setMobileMenuOpen(false);
                  if (link.href === '#calculator') {
                    e.preventDefault();
                    onOpenCalculator();
                  }
                }}
                className="text-sm font-medium text-gray-300 hover:text-white py-2 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
