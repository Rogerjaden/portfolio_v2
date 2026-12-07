import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { GitBranch, Code, CheckCircle, Calendar, Link, Globe, Terminal, Zap } from 'lucide-react';
import { DEVELOPER_INFO, METRICS, SKILLS } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/soundEffects';

const particleCount = 800;

// 3D Geometry Shapes that represent different tech categories
const TechShape = React.memo(({
  position,
  color,
  type,
  size = 1,
  rotationSpeed = { x: 0.001, y: 0.002, z: 0.001 },
  opacity = 0.6
}: {
  position: [number, number, number];
  color: string;
  type: 'torus' | 'icosahedron' | 'dodecahedron' | 'octahedron' | 'sphere';
  size?: number;
  rotationSpeed?: { x: number; y: number; z: number };
  opacity?: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += rotationSpeed.x * delta * 60;
      meshRef.current.rotation.y += rotationSpeed.y * delta * 60;
      meshRef.current.rotation.z += rotationSpeed.z * delta * 60;
    }
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.15;
    }
  });

  const getGeometry = () => {
    switch (type) {
      case 'torus':
        return <torusGeometry args={[0.5 * size, 0.18 * size, 16, 32]} />;
      case 'icosahedron':
        return <icosahedronGeometry args={[0.6 * size, 0]} />;
      case 'dodecahedron':
        return <dodecahedronGeometry args={[0.6 * size, 0]} />;
      case 'octahedron':
        return <octahedronGeometry args={[0.7 * size, 0]} />;
      case 'sphere':
        return <sphereGeometry args={[0.55 * size, 32, 32]} />;
    }
  };

  return (
    <group ref={groupRef} position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => { setHovered(true); playHoverSound(); }}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        {getGeometry()}
        <meshPhysicalMaterial
          color={color}
          metalness={0.7}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          ior={2.3}
          transmission={0.1}
          thickness={0.5}
          opacity={hovered ? 0.9 : opacity}
          transparent
          wireframe={false}
        />
      </mesh>
      {/* Glow ring */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.9 * size, 0]}
        scale={size * 1.4}
      >
        <ringGeometry args={[0.8, 1.1, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={hovered ? 0.15 : 0.08}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
});

// Floating particle field
const ParticleField = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const positionsRef = useRef<Float32Array | null>(null);

  useFrame((state, delta) => {
    if (pointsRef.current && positionsRef.current) {
      const positions = positionsRef.current;
      const time = state.clock.getElapsedTime();

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3 + 1] += Math.sin(time * 0.5 + i) * 0.0008;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      pointsRef.current.rotation.y += delta * 0.03;
    }
  });

  // Initialize particles
  useEffect(() => {
    if (pointsRef.current && !positionsRef.current) {
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const sizes = new Float32Array(particleCount);

      const color1 = new THREE.Color('#8b5cf6');
      const color2 = new THREE.Color('#06b6d4');

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        // Spherical distribution with density variation
        const radius = 8 + Math.random() * 12;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.4;
        positions[i3 + 2] = radius * Math.cos(phi);

        // Color gradient based on position
        const t = (i / particleCount);
        const color = new THREE.Color().lerpColors(color1, color2, t);
        colors[i3] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;

        sizes[i] = Math.random() * 2.5 + 0.5;
      }

      pointsRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pointsRef.current.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      pointsRef.current.geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
      positionsRef.current = positions;
    }
  }, []);

  return (
    <points ref={pointsRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.08}
        sizeAttenuation
        transparent
        opacity={0.75}
        vertexColors
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Orbital tech rings around center
const OrbitalRings = () => {
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ringsRef.current) {
      const t = state.clock.getElapsedTime();
      ringsRef.current.rotation.x = Math.sin(t * 0.15) * 0.15;
      ringsRef.current.rotation.y = t * 0.02;
      ringsRef.current.rotation.z = Math.cos(t * 0.1) * 0.08;
    }
  });

  const ringData = [
    { radius: 6.5, color: '#8b5cf6', opacity: 0.08, width: 0.03, segments: 128 },
    { radius: 8.2, color: '#06b6d4', opacity: 0.05, width: 0.02, segments: 128 },
    { radius: 10, color: '#10b981', opacity: 0.04, width: 0.025, segments: 128 },
  ];

  return (
    <group ref={ringsRef}>
      {ringData.map((ring, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[ring.radius, ring.radius + ring.width, ring.segments]} />
          <meshBasicMaterial
            color={ring.color}
            transparent
            opacity={ring.opacity}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
};

// Hero 3D Scene
const HeroCanvas = () => {
  const { gl } = useThree();

  useEffect(() => {
    gl.setClearColor(0x07070b, 1);
  }, [gl]);

  return (
    <>
      {/* Atmospheric lighting */}
      <ambientLight color="#1a1a2e" intensity={0.3} />

      {/* Key directional light */}
      <directionalLight
        position={[10, 15, 10]}
        color="#c084fc"
        intensity={2.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-bias={-0.0001}
      />

      {/* Cyan rim light */}
      <directionalLight
        position={[-10, 5, -10]}
        color="#06b6d4"
        intensity={1.2}
      />

      {/* Emerald fill light */}
      <directionalLight
        position={[0, -10, 0]}
        color="#10b981"
        intensity={0.5}
      />

      {/* Point lights for shape accents */}
      <pointLight position={[6, 3, 6]} color="#8b5cf6" intensity={30} distance={15} decay={2} />
      <pointLight position={[-6, 3, -6]} color="#06b6d4" intensity={25} distance={15} decay={2} />
      <pointLight position={[0, -5, 0]} color="#10b981" intensity={20} distance={15} decay={2} />

      {/* Particle field */}
      <ParticleField />

      {/* Orbital rings */}
      <OrbitalRings />

      {/* Central Hero Shapes - representing core competencies */}
      <TechShape
        position={[0, 0, 0]}
        color="#8b5cf6"
        type="torus"
        size={1.6}
        rotationSpeed={{ x: 0.0005, y: 0.0012, z: 0.0008 }}
        opacity={0.8}
      />

      {/* Orbiting satellite shapes */}
      <TechShape
        position={[-3.5, 1.8, 2.5]}
        color="#06b6d4"
        type="icosahedron"
        size={0.7}
        rotationSpeed={{ x: 0.002, y: 0.003, z: 0.001 }}
      />
      <TechShape
        position={[3.8, -1.2, -2.2]}
        color="#10b981"
        type="dodecahedron"
        size={0.65}
        rotationSpeed={{ x: 0.0015, y: 0.0025, z: 0.002 }}
      />
      <TechShape
        position={[-2.8, -2.5, 3.2]}
        color="#f59e0b"
        type="octahedron"
        size={0.55}
        rotationSpeed={{ x: 0.003, y: 0.001, z: 0.0025 }}
      />
      <TechShape
        position={[4.2, 2.2, 1.5]}
        color="#ec4899"
        type="sphere"
        size={0.5}
        rotationSpeed={{ x: 0.001, y: 0.002, z: 0.0015 }}
      />

      {/* Camera subtle movement */}
      <CameraController />
    </>
  );
};

const CameraController = () => {
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    state.camera.position.set(
      Math.sin(t * 0.08) * 1.2,
      Math.cos(t * 0.06) * 0.6,
      8 + Math.sin(t * 0.05) * 0.5
    );
    state.camera.lookAt(0, 0, 0);
  });

  return null;
};

// Main Hero Component
export const Hero: React.FC<{ onBookingClick: () => void; onOpenTerminal: () => void }> = ({
  onBookingClick,
  onOpenTerminal,
}) => {
  return (
    <section
      id="overview"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#07070b]"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute inset-0 bg-dots-pattern opacity-30" />

      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent animate-scanline"
          style={{ top: '0' }}
        />
      </div>

      {/* 3D Canvas - Full Screen */}
      <div className="absolute inset-0 z-0" style={{ width: '100%', height: '100%' }}>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true,
            preserveDrawingBuffer: false,
          }}
          shadows
          dpr={[1, 2]}
        >
          <HeroCanvas />
        </Canvas>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Hero Text & Stats */}
          <div className="space-y-8">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center space-x-3 px-4 py-2 rounded-full glass-panel border-purple-500/30"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-lg shadow-emerald-400/50" />
              <span className="text-xs font-mono text-emerald-400 tracking-wider">
                {DEVELOPER_INFO.availability}
              </span>
              <span className="text-xs text-gray-500">|</span>
              <span className="text-xs font-mono text-cyan-400">
                {DEVELOPER_INFO.responseGuarantee} Response SLA
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
                <span className="text-white">Principal</span>{' '}
                <span className="gradient-text-purple-cyan">3D Architect</span>{' '}
                <span className="text-white/70">&</span>{' '}
                <span className="gradient-text-gold">Systems Engineer</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 max-w-xl leading-relaxed">
                {DEVELOPER_INFO.tagline}
              </p>
            </motion.div>

            {/* Key Metrics Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 gap-4 sm:gap-6"
            >
              {METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="relative glass-panel-hover p-4 sm:p-5 rounded-2xl group"
                  onMouseEnter={playHoverSound}
                >
                  <div className="text-3xl sm:text-4xl font-bold text-white gradient-text-purple-cyan">
                    {metric.value}
                  </div>
                  <div className="text-xs text-gray-400 mt-1 font-mono tracking-wider uppercase">
                    {metric.label}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <button
                onClick={() => { playClickSound(); onBookingClick(); }}
                onMouseEnter={playHoverSound}
                className="relative group w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-sm tracking-wider text-white shimmer-btn hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Start a Project →</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-lg" />
              </button>

              <button
                onClick={() => {
                  playClickSound();
                  window.open(DEVELOPER_INFO.githubUrl, '_blank', 'noopener,noreferrer');
                }}
                onMouseEnter={playHoverSound}
                className="relative w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-sm tracking-wider text-gray-200 glass-panel-hover border border-white/10 flex items-center justify-center space-x-2"
              >
                <GitBranch className="w-4 h-4" />
                <span>View GitHub Repos</span>
              </button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-500"
            >
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>NDA-Ready</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>IP Assignment</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>30-Day Warranty</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Source Code Handoff</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Visual Skill Rings & Quick Links */}
          <div className="relative">
            {/* Mobile Skill Grid Fallback */}
            <div className="grid grid-cols-2 gap-3 sm:hidden">
              {SKILLS.slice(0, 6).map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.06 }}
                  className="glass-panel-hover p-3 rounded-xl border border-white/10"
                  onMouseEnter={playHoverSound}
                >
                  <div className="flex items-center space-x-2.5">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: `linear-gradient(135deg, ${skill.color}, ${skill.color}dd)` }}
                    >
                      <Code className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">{skill.name}</div>
                      <div className="text-[11px] text-gray-400 font-mono">{skill.experience}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Desktop/Tablet Skill Ring Visualization */}
            <div className="hidden sm:block relative aspect-square max-w-[480px] mx-auto">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Outer Ring - Skills */}
                <div className="relative w-full h-full">
                  {SKILLS.slice(0, 6).map((skill, idx) => {
                    const angle = (idx / 6) * Math.PI * 2 - Math.PI / 2;
                    const radius = 170;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;
                    return (
                      <div
                        key={skill.name}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={{
                          left: `calc(50% + ${x}px)`,
                          top: `calc(50% + ${y}px)`,
                        }}
                      >
                        <motion.div
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.3 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                          className="glass-panel-hover p-3 rounded-xl cursor-pointer border border-white/10 w-[168px]"
                          onMouseEnter={playHoverSound}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `linear-gradient(135deg, ${skill.color}, ${skill.color}dd)` }}>
                              <Code className="w-5 h-5 text-white" />
                            </div>
                            <div className="text-left min-w-0 flex-1">
                              <div className="text-sm font-semibold text-white truncate">{skill.name}</div>
                              <div className="text-xs text-gray-400 font-mono">{skill.experience}</div>
                              <div className="mt-1.5 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${skill.level}%` }}
                                  transition={{ duration: 1, delay: 0.5 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                  className="h-full rounded-full"
                                  style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}aa)` }}
                                />
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>

                {/* Center Core */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute w-36 h-36 rounded-full flex items-center justify-center"
                  style={{
                    background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.3) 0%, rgba(6,182,212,0.15) 50%, transparent 70%)',
                    border: '1px solid rgba(139, 92, 246, 0.3)'
                  }}
                >
                  <div className="relative z-10 w-28 h-28 rounded-full flex items-center justify-center glass-panel border border-white/10">
                    <Zap className="w-10 h-10 text-purple-400" />
                  </div>
                  {/* Pulse rings */}
                  <div className="absolute inset-0 rounded-full border border-purple-500/40 animate-ping opacity-75" />
                  <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-ping opacity-50" style={{ animationDelay: '1s' }} />
                </motion.div>
              </div>
            </div>

            {/* Social / Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            >
              <a
                href={DEVELOPER_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                onMouseEnter={playHoverSound}
                className="glass-panel-hover p-3 rounded-xl border border-white/10 flex items-center justify-center transition-all group"
              >
                <GitBranch className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:scale-110 transition-all" />
              </a>
              <a
                href={DEVELOPER_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                onMouseEnter={playHoverSound}
                className="glass-panel-hover p-3 rounded-xl border border-white/10 flex items-center justify-center transition-all group"
              >
                <Link className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:scale-110 transition-all" />
              </a>
              <a
                href={DEVELOPER_INFO.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X profile"
                onMouseEnter={playHoverSound}
                className="glass-panel-hover p-3 rounded-xl border border-white/10 flex items-center justify-center transition-all group"
              >
                <Globe className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:scale-110 transition-all" />
              </a>
              <button
                onClick={() => {
                  playClickSound();
                  onOpenTerminal();
                }}
                onMouseEnter={playHoverSound}
                className="glass-panel-hover px-5 py-3 rounded-xl border border-white/10 flex items-center space-x-2 text-sm font-medium text-gray-300 group"
              >
                <Terminal className="w-4 h-4 text-purple-400 group-hover:text-cyan-400 transition-colors" />
                <span>Open CLI Terminal</span>
                <kbd className="bg-white/5 text-gray-400 text-[10px] px-1.5 rounded border border-white/10 ml-1">⌘K</kbd>
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 text-gray-500"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 border border-white/20 rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 6, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-purple-400"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};