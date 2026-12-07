import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { DEVELOPER_INFO } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/soundEffects';

export interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Array<{ command: string; output: string[] }>>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => inputRef.current?.focus(), 100);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playClickSound();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const commands = useMemo<Record<string, { description: string; handler: () => string[] }>>(
    () => ({
      help: {
        description: 'Show available commands',
        handler: () => [
          'Available commands:',
          '  help          - Show this help message',
          '  about         - About Roger Jaden',
          '  skills        - List technical skills',
          '  projects      - Show featured projects',
          '  services      - List available services',
          '  contact       - Contact information',
          '  book          - Book a strategy call',
          '  github        - Open GitHub profile',
          '  linkedin      - Open LinkedIn profile',
          '  twitter       - Open Twitter/X profile',
          '  clear         - Clear terminal history',
          '  exit          - Close terminal',
        ],
      },
      about: {
        description: 'About Roger Jaden',
        handler: () => [
          `${DEVELOPER_INFO.name} - ${DEVELOPER_INFO.title}`,
          `Location: ${DEVELOPER_INFO.location}`,
          `Timezone: ${DEVELOPER_INFO.timezone}`,
          `Experience: ${DEVELOPER_INFO.yoe}`,
          `Projects Shipped: ${DEVELOPER_INFO.totalClients}`,
          `Client Revenue Generated: ${DEVELOPER_INFO.totalRevenueGenerated}`,
          `Availability: ${DEVELOPER_INFO.availability}`,
          `Response SLA: ${DEVELOPER_INFO.responseGuarantee}`,
        ],
      },
      skills: {
        description: 'Technical skills overview',
        handler: () => [
          'Core Competencies:',
          '  • Three.js / WebGL / GLSL Shaders (96%)',
          '  • React / Next.js / TypeScript (98%)',
          '  • Node.js / NestJS / Python FastAPI (94%)',
          '  • AI / LLMs / RAG / Vector Databases (92%)',
          '  • AWS / Kubernetes / Terraform (90%)',
          '  • Rust / WebAssembly (86%)',
          '  • Tailwind CSS / Framer Motion (99%)',
          '',
          'Run "projects" to see applied work.',
        ],
      },
      projects: {
        description: 'Featured projects',
        handler: () => [
          'Featured Projects:',
          '  1. Aetheria Spatial 3D SaaS - Real-time WebGL metaverse ($12M Series A)',
          '  2. Nexus AI Engine - Multi-agent LLM orchestration (5.2M daily calls)',
          '  3. Veloce HFT Terminal - Sub-ms crypto trading ($1.4B volume)',
          '  4. Hyperion 3D Configurator - Luxury watch customizer (+210% conversion)',
          '  5. OmniCloud K8s Visualizer - 50K+ microservice topology (58% MTTR reduction)',
          '',
          'Run "services" to see engagement models.',
        ],
      },
      services: {
        description: 'Available services',
        handler: () => [
          'Engagement Models:',
          '  1. Bespoke 3D & WebGL Experiences     - $15K-$35K | 3-6 weeks',
          '  2. Full-Stack SaaS & Web Applications - $20K-$45K | 4-8 weeks',
          '  3. Autonomous AI Agents & RAG Systems - $18K-$40K | 3-6 weeks',
          '  4. Web Performance & 3D Optimization  - $8K-$15K  | 1-2 weeks',
          '',
          'All engagements include: 30-day warranty, IP assignment, source handoff.',
          'Run "book" to schedule a strategy call.',
        ],
      },
      contact: {
        description: 'Contact information',
        handler: () => [
          'Contact Channels:',
          `  Email:     ${DEVELOPER_INFO.email}`,
          `  GitHub:    ${DEVELOPER_INFO.githubUrl}`,
          `  LinkedIn:  ${DEVELOPER_INFO.linkedinUrl}`,
          `  Twitter:   ${DEVELOPER_INFO.twitterUrl}`,
          `  Calendar:  ${DEVELOPER_INFO.calComUrl}`,
          '',
          'Preferred: Calendar link for 30-min strategy call.',
        ],
      },
      book: {
        description: 'Book strategy call',
        handler: () => [
          'Opening booking calendar...',
          `Redirecting to: ${DEVELOPER_INFO.calComUrl}`,
          '',
          'Available slots: Typically within 48 hours.',
          'Duration: 30 minutes (discovery & scope alignment).',
          'Preparation: Brief project overview & timeline goals.',
        ],
      },
      github: {
        description: 'Open GitHub',
        handler: () => [`Opening ${DEVELOPER_INFO.githubUrl}...`],
      },
      linkedin: {
        description: 'Open LinkedIn',
        handler: () => [`Opening ${DEVELOPER_INFO.linkedinUrl}...`],
      },
      twitter: {
        description: 'Open Twitter/X',
        handler: () => [`Opening ${DEVELOPER_INFO.twitterUrl}...`],
      },
      clear: {
        description: 'Clear terminal',
        handler: () => [],
      },
      exit: {
        description: 'Close terminal',
        handler: () => [],
      },
    }),
    []
  );

  const executeCommand = useCallback(
    (rawCommand: string) => {
      const cmd = rawCommand.trim().toLowerCase();
      if (!cmd) return;

      playClickSound();

      if (cmd === 'clear') {
        setHistory([]);
        setInput('');
        return;
      }

      if (cmd === 'exit') {
        setInput('');
        onClose();
        return;
      }

      const output = commands[cmd]
        ? commands[cmd].handler()
        : [`Command not found: ${cmd}`, 'Type "help" for available commands.'];

      setHistory((prev) => [...prev, { command: cmd, output }]);
      setInput('');

      if (['github', 'linkedin', 'twitter', 'book'].includes(cmd)) {
        const urls: Record<string, string> = {
          github: DEVELOPER_INFO.githubUrl,
          linkedin: DEVELOPER_INFO.linkedinUrl,
          twitter: DEVELOPER_INFO.twitterUrl,
          book: DEVELOPER_INFO.calComUrl,
        };
        setTimeout(() => window.open(urls[cmd], '_blank', 'noopener,noreferrer'), 300);
      }
    },
    [commands, onClose]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const matches = Object.keys(commands).filter((c) => c.startsWith(input.toLowerCase()));
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        setHistory((prev) => [...prev, { command: input, output: ['Matches: ' + matches.join(', ')] }]);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07070b]/95 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Terminal CLI"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl h-[80vh] max-h-[800px] glass-panel border border-white/10 rounded-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#0a0a10]/80">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1.5">
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close terminal"
                    className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 transition-colors"
                  />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs font-mono text-gray-400 ml-2">terminal.rogerjaden.dev</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono text-gray-500">⌘K to toggle</span>
                <button
                  type="button"
                  onClick={onClose}
                  onMouseEnter={playHoverSound}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                  aria-label="Close terminal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Terminal Body */}
            <div
              className="flex-1 overflow-y-auto p-4 font-mono text-sm text-gray-300 cursor-text"
              ref={containerRef}
              onClick={() => inputRef.current?.focus()}
            >
              {/* Welcome Message */}
              <div className="mb-4 space-y-1">
                <div className="text-purple-400">▲ ROGER JADEN — 3D ARCHITECT &amp; SYSTEMS ENGINEER</div>
                <div className="text-gray-500">Type "help" for commands. Tab to autocomplete, ESC to close.</div>
                <div className="text-gray-700">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div>
              </div>

              {/* History */}
              <div className="space-y-3">
                {history.map((entry, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-purple-400">visitor@rogerjaden.dev</span>
                      <span className="text-gray-500">:</span>
                      <span className="text-cyan-400">~</span>
                      <span className="text-gray-500">$</span>
                      <span className="text-white">{entry.command}</span>
                    </div>
                    {entry.output.map((line, j) => (
                      <div key={j} className="ml-4 sm:ml-8 text-gray-300 whitespace-pre-wrap">{line}</div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Input Line */}
              <div className="flex items-center space-x-2 mt-4">
                <span className="text-purple-400 shrink-0">visitor@rogerjaden.dev</span>
                <span className="text-gray-500 shrink-0">:</span>
                <span className="text-cyan-400 shrink-0">~</span>
                <span className="text-gray-500 shrink-0">$</span>
                <form onSubmit={handleSubmit} className="flex-1 flex items-center min-w-0">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleInputKeyDown}
                    className="w-full bg-transparent border-none outline-none text-white font-mono text-sm caret-purple-400"
                    placeholder="type a command (e.g. help)"
                    aria-label="Terminal command input"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </form>
              </div>
            </div>

            {/* Quick Commands Bar */}
            <div className="px-4 py-3 border-t border-white/10 bg-[#0a0a10]/80">
              <div className="flex flex-wrap gap-2 text-xs">
                {Object.entries(commands).slice(0, 8).map(([cmd, info]) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => {
                      executeCommand(cmd);
                      inputRef.current?.focus();
                    }}
                    onMouseEnter={playHoverSound}
                    className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-purple-500/50 hover:bg-purple-950/30 transition-all font-mono"
                    title={info.description}
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
