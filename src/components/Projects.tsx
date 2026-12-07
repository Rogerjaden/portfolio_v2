import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowRight, CheckCircle, Users, Sparkles, Target, Zap, BarChart3, GitBranch as GitGithub } from 'lucide-react';
import { DEVELOPER_INFO, PROJECTS } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/soundEffects';

// Unused variable `floatSpeed` note: removed unused imports/vars

// 3D Project Card Shape
const ProjectShape = React.memo(({
  type,
  color,
  hovered,
  selected,
  size = 1
}: {
  type: 'cube' | 'torus' | 'icosahedron' | 'sphere' | 'dodecahedron';
  color: string;
  hovered: boolean;
  selected: boolean;
  size?: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_state, delta) => {
    if (meshRef.current) {
      const speed = 0.3;
      meshRef.current.rotation.x += 0.001 * delta * 60 * speed;
      meshRef.current.rotation.y += 0.002 * delta * 60 * speed;
      meshRef.current.rotation.z += 0.001 * delta * 60 * speed;
    }
  });

  const getGeometry = () => {
    switch (type) {
      case 'cube':
        return <boxGeometry args={[0.9 * size, 0.9 * size, 0.9 * size]} />;
      case 'torus':
        return <torusGeometry args={[0.65 * size, 0.22 * size, 16, 32]} />;
      case 'icosahedron':
        return <icosahedronGeometry args={[0.75 * size, 0]} />;
      case 'sphere':
        return <sphereGeometry args={[0.7 * size, 32, 32]} />;
      case 'dodecahedron':
        return <dodecahedronGeometry args={[0.75 * size, 0]} />;
    }
  };

  return (
    <mesh
      ref={meshRef}
      castShadow
      receiveShadow
      scale={hovered || selected ? 1.1 : 1}
    >
      {getGeometry()}
      <meshPhysicalMaterial
        color={color}
        metalness={selected ? 0.9 : (hovered ? 0.8 : 0.6)}
        roughness={selected ? 0.1 : (hovered ? 0.15 : 0.25)}
        clearcoat={1}
        clearcoatRoughness={0.1}
        opacity={0.92}
        transparent
        emissive={selected ? color : hovered ? color : '#000000'}
        emissiveIntensity={selected ? 0.35 : (hovered ? 0.18 : 0)}
      />
    </mesh>
  );
});

// Project Card 3D Scene
const ProjectCardScene = ({
  project,
  isHovered,
  isSelected,
}: {
  project: typeof PROJECTS[0];
  isHovered: boolean;
  isSelected: boolean;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full" style={{ width: '100%', height: '100%' }}>
      {inView ? (
        <Canvas
          camera={{ position: [0, 0, 3], fov: 35 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            preserveDrawingBuffer: false,
          }}
          dpr={[1, 1.5]}
          onCreated={({ gl }) => {
            gl.setClearColor(0x07070b, 0);
          }}
        >
          <ambientLight color="#ffffff" intensity={0.4} />
          <directionalLight position={[3, 5, 3]} color="#ffffff" intensity={2} />
          <directionalLight position={[-2, 2, -2]} color={project.shapeColor} intensity={1.5} />
          <pointLight position={[0, 0, 4]} color={project.shapeColor} intensity={10} distance={10} decay={2} />

          <ProjectShape
            type={project.shapeType}
            color={project.shapeColor}
            hovered={isHovered}
            selected={isSelected}
          />

          <mesh position={[0, -1.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.5, 32]} />
            <meshBasicMaterial
              color={project.shapeColor}
              transparent
              opacity={isSelected ? 0.2 : (isHovered ? 0.15 : 0.1)}
              depthWrite={false}
            />
          </mesh>
        </Canvas>
      ) : (
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            background: `radial-gradient(circle at center, ${project.shapeColor}22 0%, transparent 70%)`,
          }}
        />
      )}
    </div>
  );
};

// Project Card Component
interface ProjectCardProps {
  project: typeof PROJECTS[0];
  index: number;
  selectedProject: typeof PROJECTS[0] | null;
  onSelect: (project: typeof PROJECTS[0] | null) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  selectedProject,
  onSelect
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const isSelected = selectedProject?.id === project.id;

  const handleMouseEnter = () => {
    setIsHovered(true);
    playHoverSound();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleClick = () => {
    playClickSound();
    onSelect(isSelected ? null : project);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative glass-panel-hover rounded-3xl overflow-hidden cursor-pointer ${
        isSelected ? 'ring-2 ring-purple-500/50 scale-[1.02] z-10' : ''
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        borderColor: isSelected ? 'rgba(139, 92, 246, 0.5)' : 'rgba(255, 255, 255, 0.08)',
        boxShadow: isSelected
          ? '0 25px 50px -12px rgba(139, 92, 246, 0.25), 0 0 0 1px rgba(139, 92, 246, 0.3)'
          : isHovered
            ? '0 20px 40px -10px rgba(139, 92, 246, 0.15)'
            : 'none'
      }}
    >
      {/* 3D Canvas Area */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0a0a10]">
        <ProjectCardScene
          project={project}
          isHovered={isHovered}
          isSelected={isSelected}
        />

        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium font-mono glass-panel border border-white/10 backdrop-blur">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.shapeColor }} />
            <span className="text-white">{project.category}</span>
          </span>
        </div>

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-4 right-4 z-10">
            <span className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-medium font-mono glass-panel border border-yellow-500/30 backdrop-blur text-yellow-300">
              <Sparkles className="w-3 h-3" />
              <span>FEATURED</span>
            </span>
          </div>
        )}

        {/* Hover Overlay */}
        <AnimatePresence>
          {(isHovered || isSelected) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-t from-[#07070b]/95 via-transparent to-transparent flex items-end p-6 pointer-events-none"
            >
              <div className="w-full space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <ArrowRight className="w-5 h-5 text-purple-400 group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-sm text-gray-400 line-clamp-2">{project.subtitle}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card Content */}
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-gray-400">{project.subtitle}</p>
          </div>
          <span className="text-2xl font-bold gradient-text-purple-cyan whitespace-nowrap">
            {project.year}
          </span>
        </div>

        <p className="text-sm text-gray-500 line-clamp-2">{project.description}</p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/5">
          {project.metrics.map((metric, i) => (
            <div key={i} className="text-center p-3 rounded-xl glass-panel">
              <div className="text-lg font-bold text-white gradient-text-purple-cyan">
                {metric.value}
              </div>
              <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wider mt-0.5">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 6).map((tech, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-full text-xs font-medium glass-panel border border-white/10 text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              playClickSound();
              onSelect(project);
            }}
            className="flex items-center space-x-1.5 text-sm font-medium text-purple-400 hover:text-purple-300 group"
          >
            <span>View Case Study</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              onClick={(e) => { e.stopPropagation(); playClickSound(); }}
              className="p-2 rounded-lg glass-panel border border-white/10 text-gray-400 hover:text-white hover:border-purple-500/50 transition-all group"
            >
              <GitGithub className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

// Project Detail Modal
const ProjectDetailModal: React.FC<{
  project: typeof PROJECTS[0];
  onClose: () => void;
}> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playClickSound();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07070b]/95 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass-panel border border-white/10 rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 3D Hero in Modal */}
        <div className="relative aspect-video w-full bg-[#0a0a10] rounded-t-3xl overflow-hidden">
          <ProjectCardScene
            project={project}
            isHovered={false}
            isSelected={true}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070b]/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium font-mono glass-panel border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.shapeColor }} />
                <span className="text-white">{project.category}</span>
              </span>
              <h2 id="project-detail-title" className="text-2xl sm:text-3xl font-bold text-white mt-2">{project.title}</h2>
              <p className="text-gray-400 mt-1">{project.subtitle}</p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="p-3 rounded-xl glass-panel border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all shrink-0"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        {/* Detail Content */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Overview */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
              <Zap className="w-5 h-5 text-purple-400" />
              <span>Project Overview</span>
            </h3>
            <p className="text-gray-300 leading-relaxed">{project.fullDescription}</p>
          </div>

          {/* Challenge / Solution / Impact */}
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: Target, title: 'Challenge', content: project.challenge, color: '#ef4444' },
              { icon: Sparkles, title: 'Solution', content: project.solution, color: '#8b5cf6' },
              { icon: BarChart3, title: 'Impact', content: project.impact, color: '#10b981' },
            ].map((item, i) => (
              <div key={i} className="glass-panel p-5 rounded-2xl border border-white/10">
                <div className="flex items-center space-x-2 mb-3">
                  <item.icon className="w-5 h-5" style={{ color: item.color }} />
                  <h4 className="font-semibold text-white">{item.title}</h4>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">{item.content}</p>
              </div>
            ))}
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.metrics.map((metric, i) => (
              <div key={i} className="glass-panel p-5 rounded-2xl border border-white/10 text-center">
                <div className="text-3xl font-bold gradient-text-purple-cyan">{metric.value}</div>
                <div className="text-xs text-gray-400 font-mono uppercase tracking-wider mt-1">{metric.label}</div>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <span>Technology Stack</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-full text-sm font-medium glass-panel border border-white/10 text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Client Info */}
          <div className="flex items-center justify-between pt-6 border-t border-white/10">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-400">Client</div>
                <div className="font-semibold text-white">{project.client}</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClickSound}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl font-medium text-sm shimmer-btn text-white group"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClickSound}
                  className="flex items-center space-x-2 px-4 py-2 rounded-xl font-medium text-sm glass-panel-hover border border-white/10 text-gray-300 group"
                >
                  <GitGithub className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Main Projects Section
export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const categories = ['all', ...new Set(PROJECTS.map(p => p.category))];

  const filteredProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section
      id="projects"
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
          <span className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-purple-500/30 text-purple-400 text-sm font-mono tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>3D VAULT</span>
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Selected{' '}
            <span className="gradient-text-purple-cyan">Work</span>
            <span className="text-white/70">.</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Production-grade 3D experiences, AI systems, and high-scale platforms delivered for clients worldwide.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setFilter(cat); playClickSound(); }}
              onMouseEnter={playHoverSound}
              className={`px-4 py-2 rounded-full text-sm font-medium font-mono transition-all ${
                filter === cat
                  ? 'shimmer-btn text-white shadow-lg shadow-purple-500/30'
                  : 'glass-panel-hover text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              {cat === 'all' ? 'ALL PROJECTS' : cat.toUpperCase()}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              selectedProject={selectedProject}
              onSelect={setSelectedProject}
            />
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-center pt-8"
        >
          <button
            onClick={() => {
              playClickSound();
              window.open(DEVELOPER_INFO.githubUrl, '_blank', 'noopener,noreferrer');
            }}
            onMouseEnter={playHoverSound}
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-medium text-sm glass-panel-hover border border-white/10 text-gray-300 group"
          >
            <GitGithub className="w-4 h-4 group-hover:text-purple-400 transition-colors" />
            <span>View All {PROJECTS.length} Projects on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </motion.div>

      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
