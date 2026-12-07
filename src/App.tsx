import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { TerminalModal } from './components/TerminalModal';
import { DEVELOPER_INFO } from './data/portfolioData';

// Lazy load heavy 3D components
const HeroLazy = lazy(() => import('./components/Hero').then(m => ({ default: m.Hero })));
const ProjectsLazy = lazy(() => import('./components/Projects').then(m => ({ default: m.Projects })));
const SkillsLazy = lazy(() => import('./components/Skills').then(m => ({ default: m.Skills })));
const ServicesLazy = lazy(() => import('./components/Services').then(m => ({ default: m.Services })));
const TestimonialsLazy = lazy(() => import('./components/Testimonials').then(m => ({ default: m.Testimonials })));
const ContactLazy = lazy(() => import('./components/Contact').then(m => ({ default: m.Contact })));

const CURRENT_YEAR = new Date().getFullYear();

const SERVICE_TO_PROJECT_TYPE: Record<string, string> = {
  '3d-webgl-experience': '3d-webgl',
  'fullstack-saas-build': 'saas',
  'ai-llm-integration': 'ai-llm',
  'performance-architecture-audit': 'performance',
};

function LoadingFallback() {
  return (
    <div className="h-[60vh] flex items-center justify-center">
      <div className="flex items-center space-x-3 text-gray-500 font-mono text-sm">
        <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
        <span>Loading 3D scene...</span>
      </div>
    </div>
  );
}

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [servicesTab, setServicesTab] = useState<'services' | 'process' | 'calculator'>('services');
  const [selectedProjectType, setSelectedProjectType] = useState<string>('');

  const onOpenTerminal = useCallback(() => {
    setTerminalOpen(true);
  }, []);

  const onCloseTerminal = useCallback(() => {
    setTerminalOpen(false);
  }, []);

  const onOpenBooking = useCallback(() => {
    window.open(DEVELOPER_INFO.calComUrl, '_blank', 'noopener,noreferrer');
  }, []);

  const onOpenCalculator = useCallback(() => {
    setServicesTab('calculator');
    requestAnimationFrame(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  const onSelectService = useCallback((serviceId: string) => {
    const mappedType = SERVICE_TO_PROJECT_TYPE[serviceId] ?? 'other';
    setSelectedProjectType(mappedType);
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  // Global Cmd/Ctrl + K shortcut for Terminal CLI
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <Header
        onOpenTerminal={onOpenTerminal}
        onOpenBooking={onOpenBooking}
        onOpenCalculator={onOpenCalculator}
      />
      <main className="relative">
        <Suspense fallback={<LoadingFallback />}>
          <HeroLazy onBookingClick={onOpenBooking} onOpenTerminal={onOpenTerminal} />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <ProjectsLazy />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <SkillsLazy />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <ServicesLazy
            activeTab={servicesTab}
            onTabChange={setServicesTab}
            onOpenBooking={onOpenBooking}
            onSelectService={onSelectService}
          />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <TestimonialsLazy />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <ContactLazy
            onOpenTerminal={onOpenTerminal}
            initialProjectType={selectedProjectType}
          />
        </Suspense>
      </main>
      <footer className="relative border-t border-white/10 bg-[#07070b]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-2 text-gray-400 text-sm font-mono">
              <span>&copy;</span>
              <span>{CURRENT_YEAR}</span>
              <span>{DEVELOPER_INFO.name}.</span>
              <span className="text-purple-400">All rights reserved.</span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <a href={DEVELOPER_INFO.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
              <a href={DEVELOPER_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href={DEVELOPER_INFO.twitterUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter</a>
              <a href={`mailto:${DEVELOPER_INFO.email}`} className="hover:text-white transition-colors">Email</a>
            </div>
          </div>
        </div>
      </footer>
      <TerminalModal isOpen={terminalOpen} onClose={onCloseTerminal} />
    </>
  );
}