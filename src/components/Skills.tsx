import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Code, Server, Cpu, Layout, Box, Sparkles, CheckCircle, TrendingUp, Target } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/soundEffects';

// 3D Skill Node
const SkillNode = React.memo(({
  name,
  position,
  color,
  level,
  hovered,
  onHover,
  index
}: {
  name: string;
  position: [number, number, number];
  color: string;
  level: number;
  hovered: boolean;
  onHover: (name: string | null) => void;
  index: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const speed = hovered ? 2 : 1;
      meshRef.current.rotation.x += 0.0015 * delta * 60 * speed;
      meshRef.current.rotation.y += 0.003 * delta * 60 * speed;
    }
    if (groupRef.current) {
      const t = state.clock.getElapsedTime() + index * 0.5;
      groupRef.current.position.y = position[1] + Math.sin(t * 0.7) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Outer glow ring */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.85, 0]}
        scale={hovered ? 1.3 : 1}
      >
        <ringGeometry args={[0.7, 1.1, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={hovered ? 0.25 : 0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Main geometry - icosahedron */}
      <mesh
        ref={meshRef}
        scale={hovered ? 1.18 : 1}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(name);
          playHoverSound();
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHover(null);
        }}
      >
        <icosahedronGeometry args={[0.7, 1]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.8}
          roughness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.05}
          opacity={0.92}
          transparent
          emissive={hovered ? color : '#000000'}
          emissiveIntensity={hovered ? 0.45 : 0}
        />
      </mesh>

      {/* Level indicator ring */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.1, 0]}
        scale={0.9 + (level / 100) * 0.4}
      >
        <ringGeometry args={[0.3, 0.5, 64]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Core pulse */}
      <mesh scale={hovered ? 1.2 : 1}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
});

// Connecting lines between skills
const SkillConnections = ({ skills }: { skills: typeof SKILLS }) => {
  const lineObject = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const count = skills.length + 1;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const skill = skills[i % skills.length];
      const angle = ((i % skills.length) / skills.length) * Math.PI * 2 - Math.PI / 2;
      const radius = 4.5;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      const color = new THREE.Color(skill.color);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
    });

    return new THREE.Line(geometry, material);
  }, [skills]);

  useEffect(() => {
    return () => {
      lineObject.geometry.dispose();
      (lineObject.material as THREE.Material).dispose();
    };
  }, [lineObject]);

  return <primitive object={lineObject} />;
};

// Central Core
const CentralCore = () => {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.05;
      coreRef.current.rotation.x = Math.sin(t * 0.3) * 0.1;
      coreRef.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.03);
    }
    if (ringRef.current) {
      ringRef.current.rotation.y = -t * 0.03;
      ringRef.current.rotation.x = Math.cos(t * 0.2) * 0.15;
    }
  });

  return (
    <group>
      {/* Outer rotating ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} scale={2.2}>
        <ringGeometry args={[1.6, 1.9, 64]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Inner ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={1.8}>
        <ringGeometry args={[1.3, 1.5, 64]} />
        <meshBasicMaterial
          color="#06b6d4"
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Core sphere */}
      <mesh ref={coreRef} castShadow receiveShadow>
        <sphereGeometry args={[1.1, 48, 48]} />
        <meshPhysicalMaterial
          color="#0a0a10"
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.02}
          ior={2.5}
          transmission={0.3}
          thickness={1}
          opacity={0.95}
          transparent
          emissive="#8b5cf6"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Inner glow */}
      <mesh scale={1.5}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
};

// Particle atmosphere
const SkillAtmosphere = () => {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.00008;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.02;
    }
  });

  useEffect(() => {
    if (pointsRef.current && !pointsRef.current.geometry.attributes.position) {
      const count = 500;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const sizes = new Float32Array(count);

      const color1 = new THREE.Color('#8b5cf6');
      const color2 = new THREE.Color('#06b6d4');

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const radius = 3 + Math.random() * 5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
        positions[i3 + 2] = radius * Math.cos(phi);

        const t = i / count;
        const color = new THREE.Color().lerpColors(color1, color2, t);
        colors[i3] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;

        sizes[i] = Math.random() * 1.5 + 0.3;
      }

      pointsRef.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      pointsRef.current.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      pointsRef.current.geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    }
  }, []);

  return (
    <points ref={pointsRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.07}
        sizeAttenuation
        transparent
        opacity={0.55}
        vertexColors
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Skills 3D Scene
const SkillsCanvas = ({
  hoveredSkill,
  onHoverSkill,
}: {
  hoveredSkill: string | null;
  onHoverSkill: (name: string | null) => void;
}) => {
  const { gl } = useThree();

  useEffect(() => {
    gl.setClearColor(0x07070b, 0);
  }, [gl]);

  return (
    <>
      <ambientLight color="#ffffff" intensity={0.3} />
      <directionalLight position={[5, 10, 5]} color="#c084fc" intensity={2} castShadow />
      <directionalLight position={[-5, 5, -5]} color="#06b6d4" intensity={1.5} />
      <pointLight position={[0, 5, 0]} color="#ffffff" intensity={20} distance={20} decay={2} />

      <SkillAtmosphere />
      <CentralCore />
      <SkillConnections skills={SKILLS} />

      {/* Skill nodes positioned in a circle */}
      {SKILLS.map((skill, i) => {
        const angle = (i / SKILLS.length) * Math.PI * 2 - Math.PI / 2;
        const radius = 4.5;
        return (
          <SkillNode
            key={skill.name}
            name={skill.name}
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
            color={skill.color}
            level={skill.level}
            hovered={hoveredSkill === skill.name}
            onHover={onHoverSkill}
            index={i}
          />
        );
      })}
    </>
  );
};

// Skill Card Component
interface SkillCardProps {
  skill: typeof SKILLS[0];
  index: number;
  hoveredSkill: string | null;
  onHover: (name: string | null) => void;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill, index, hoveredSkill, onHover }) => {
  const isHovered = hoveredSkill === skill.name;
  const categoryIcons = {
    'Frontend & 3D': Box,
    'Backend & Cloud': Server,
    'AI & Systems': Cpu,
    'Architecture': Layout,
  };

  const CategoryIcon = categoryIcons[skill.category] || Code;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative glass-panel-hover rounded-2xl p-6 cursor-pointer transition-all ${
        isHovered ? 'ring-2 ring-purple-500/50 scale-[1.02] z-10' : ''
      }`}
      onMouseEnter={() => { onHover(skill.name); playHoverSound(); }}
      onMouseLeave={() => onHover(null)}
      style={{
        borderColor: isHovered ? 'rgba(139, 92, 246, 0.5)' : 'rgba(255, 255, 255, 0.08)',
        background: isHovered
          ? `linear-gradient(135deg, rgba(${parseInt(skill.color.slice(1, 3), 16)}, ${parseInt(skill.color.slice(3, 5), 16)}, ${parseInt(skill.color.slice(5, 7), 16)}, 0.15) 0%, rgba(15, 15, 23, 0.8) 100%)`
          : 'rgba(15, 15, 23, 0.7)'
      }}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center space-x-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
            style={{ background: `linear-gradient(135deg, ${skill.color}, ${skill.color}dd)` }}
          >
            <CategoryIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
              {skill.name}
            </h3>
            <div className="flex items-center space-x-2 text-xs text-gray-400 font-mono mt-1">
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">{skill.category}</span>
              <span className="text-emerald-400">{skill.experience}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold gradient-text-purple-cyan">{skill.level}%</div>
          <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Proficiency</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-gray-800 rounded-full overflow-hidden mb-4">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 1.2, delay: 0.3 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full relative"
          style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}aa)` }}
        >
          {isHovered && (
            <div className="absolute inset-0 animate-pulse" style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88, ${skill.color})`, backgroundSize: '200% 100%' }} />
          )}
        </motion.div>
      </div>

      <p className="text-sm text-gray-400 leading-relaxed mb-4">{skill.description}</p>

      {/* Key Strengths */}
      <div className="flex flex-wrap gap-2">
        {['Production Ready', 'Scalable', 'Optimized', 'Maintained'].slice(0, 3).map((tag, i) => (
          <span
            key={i}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
              isHovered
                ? 'bg-white/10 text-white border border-white/20'
                : 'glass-panel border border-white/10 text-gray-500'
            }`}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Hover Glow Effect */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            boxShadow: `0 0 30px ${skill.color}66, inset 0 0 30px ${skill.color}33`,
            border: `1px solid ${skill.color}88`
          }}
        />
      )}
    </motion.article>
  );
};

// Category Summary Cards
const CategoryCard: React.FC<{
  title: string;
  icon: React.ReactNode;
  count: number;
  avgLevel: number;
  color: string;
  description: string;
  index: number;
}> = ({ title, icon, count, avgLevel, color, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel-hover p-6 rounded-2xl group"
      onMouseEnter={playHoverSound}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${color}, ${color}dd)` }}>
          {icon}
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold" style={{ background: `linear-gradient(135deg, ${color}, ${color}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {count}
          </div>
          <div className="text-[10px] text-gray-500 font-mono uppercase">Technologies</div>
        </div>
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400 mb-4">{description}</p>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${avgLevel}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
        />
      </div>
      <div className="text-xs text-gray-500 font-mono mt-2 text-right">Avg Mastery: {avgLevel}%</div>
    </motion.div>
  );
};

// Main Skills Section
export const Skills: React.FC = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [show3D, setShow3D] = useState(true);

  // Calculate category stats
  const categories = [
    {
      title: 'Frontend & 3D',
      icon: <Box className="w-6 h-6 text-white" />,
      color: '#8b5cf6',
      description: 'High-performance 3D web experiences, modern React ecosystems, pixel-perfect UI systems',
      skills: SKILLS.filter(s => s.category === 'Frontend & 3D'),
    },
    {
      title: 'Backend & Cloud',
      icon: <Server className="w-6 h-6 text-white" />,
      color: '#10b981',
      description: 'Scalable microservices, cloud-native architecture, real-time systems at enterprise scale',
      skills: SKILLS.filter(s => s.category === 'Backend & Cloud'),
    },
    {
      title: 'AI & Systems',
      icon: <Cpu className="w-6 h-6 text-white" />,
      color: '#f59e0b',
      description: 'LLM orchestration, RAG pipelines, vector databases, autonomous agent architectures',
      skills: SKILLS.filter(s => s.category === 'AI & Systems'),
    },
    {
      title: 'Architecture',
      icon: <Layout className="w-6 h-6 text-white" />,
      color: '#ec4899',
      description: 'System design, performance engineering, DevOps automation, technical leadership',
      skills: SKILLS.filter(s => s.category === 'Architecture'),
    },
  ];

  const categoryStats = categories.map(cat => ({
    ...cat,
    count: cat.skills.length,
    avgLevel: cat.skills.length > 0
      ? Math.round(cat.skills.reduce((a, b) => a + b.level, 0) / cat.skills.length)
      : 0,
  }));

  const activeSkillObj = hoveredSkill ? SKILLS.find(s => s.name === hoveredSkill) : null;

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#07070b]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="absolute inset-0 bg-dots-pattern opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-16">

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
            <span>TECH STACK</span>
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Technical{' '}
            <span className="gradient-text-purple-cyan">Mastery</span>
            <span className="text-white/70">.</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Deep expertise across the full stack — from custom WebGL shaders to autonomous AI agent orchestration.
          </p>
        </motion.div>

        {/* 3D Interactive Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative aspect-square max-w-[600px] mx-auto">
            {show3D ? (
              <div className="absolute inset-0" style={{ width: '100%', height: '100%' }}>
                <Canvas
                  camera={{ position: [0, 3.5, 9.5], fov: 42 }}
                  gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: 'high-performance',
                    preserveDrawingBuffer: false,
                  }}
                  dpr={[1, 2]}
                  onCreated={({ gl }) => gl.setClearColor(0x07070b, 0)}
                >
                  <SkillsCanvas hoveredSkill={hoveredSkill} onHoverSkill={setHoveredSkill} />
                </Canvas>
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="w-full h-full rounded-3xl glass-panel border border-white/10 p-6 flex flex-col justify-center">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {SKILLS.map((skill) => {
                      const isActive = hoveredSkill === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onMouseEnter={() => { setHoveredSkill(skill.name); playHoverSound(); }}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            isActive ? 'border-purple-400 bg-purple-950/40 scale-[1.02]' : 'border-white/10 bg-white/5'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: skill.color }} />
                            <span className="text-xs font-mono text-gray-300">{skill.level}%</span>
                          </div>
                          <div className="text-xs font-semibold text-white truncate">{skill.name}</div>
                          <div className="text-[10px] text-gray-400 font-mono truncate">{skill.category}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Legend overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md px-4 pb-4">
                <div className="glass-panel p-3 rounded-xl border border-white/10 text-center">
                  <p className="text-xs text-gray-300 font-mono tracking-wider uppercase mb-2">
                    {activeSkillObj
                      ? `${activeSkillObj.name} — ${activeSkillObj.level}% (${activeSkillObj.experience})`
                      : 'Hover a node to explore'}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
                    <div className="flex items-center space-x-1.5 text-purple-400">
                      <div className="w-2 h-2 rounded-full bg-purple-500" />
                      <span>Frontend &amp; 3D</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-emerald-400">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>Backend &amp; Cloud</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-yellow-400">
                      <div className="w-2 h-2 rounded-full bg-yellow-500" />
                      <span>AI &amp; Systems</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-pink-400">
                      <div className="w-2 h-2 rounded-full bg-pink-500" />
                      <span>Architecture</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Toggle 3D/2D */}
          <div className="absolute top-4 right-4 flex items-center space-x-2">
            <button
              onClick={() => { setShow3D(!show3D); playClickSound(); }}
              onMouseEnter={playHoverSound}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium font-mono transition-all ${
                show3D
                  ? 'shimmer-btn text-white'
                  : 'glass-panel-hover border border-white/10 text-gray-400'
              }`}
            >
              {show3D ? '3D VIEW' : '2D VIEW'}
            </button>
          </div>
        </motion.div>

        {/* Category Summary Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {categoryStats.map((cat, i) => (
            <CategoryCard
              key={cat.title}
              title={cat.title}
              icon={cat.icon}
              count={cat.count}
              avgLevel={cat.avgLevel}
              color={cat.color}
              description={cat.description}
              index={i}
            />
          ))}
        </motion.div>

        {/* Detailed Skill Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKILLS.map((skill, index) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                index={index}
                hoveredSkill={hoveredSkill}
                onHover={setHoveredSkill}
              />
            ))}
          </div>
        </motion.div>

        {/* Certifications / Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {[
            { icon: CheckCircle, title: 'AWS Solutions Architect', issuer: 'Amazon Web Services', year: '2023', color: '#FF9900' },
            { icon: TrendingUp, title: 'Google Cloud Professional', issuer: 'Google Cloud', year: '2022', color: '#4285F4' },
            { icon: Target, title: 'Three.js Masterclass', issuer: 'Bruno Simon', year: '2021', color: '#8b5cf6' },
          ].map((cert) => (
            <div
              key={cert.title}
              className="glass-panel-hover p-5 rounded-2xl group flex items-start space-x-4"
              onMouseEnter={playHoverSound}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `linear-gradient(135deg, ${cert.color}, ${cert.color}dd)` }}>
                <cert.icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-white group-hover:text-purple-300 transition-colors">{cert.title}</h4>
                <p className="text-sm text-gray-400">{cert.issuer}</p>
                <p className="text-xs font-mono text-gray-500 mt-1">{cert.year}</p>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
