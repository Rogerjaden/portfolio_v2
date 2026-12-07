export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: '3D WebGL' | 'SaaS Platform' | 'AI Systems' | 'Fintech & Scale';
  description: string;
  fullDescription: string;
  image: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  techStack: string[];
  client: string;
  year: string;
  link: string;
  github?: string;
  featured: boolean;
  shapeType: 'cube' | 'torus' | 'icosahedron' | 'sphere' | 'dodecahedron';
  shapeColor: string;
  challenge: string;
  solution: string;
  impact: string;
}

export interface Skill {
  name: string;
  category: 'Frontend & 3D' | 'Backend & Cloud' | 'AI & Systems' | 'Architecture';
  level: number; // 0-100
  experience: string;
  color: string;
  icon: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  deliverables: string[];
  priceRange: string;
  timeline: string;
  featured: boolean;
  popularFor: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  metric: string;
  projectWorkedOn: string;
}

export const DEVELOPER_INFO = {
  name: "Roger Jaden",
  title: "Java Backend Developer | SDE | AI / ML",
  tagline: "Building practical backend systems, secure APIs, and intelligent applications.",
  location: "Tamil Nadu, India",
  timezone: "IST (UTC+5:30)",
  availability: "Open to SDE-1 and Backend Developer Opportunities",
  responseGuarantee: "Within 1–2 business days",
  yoe: "Early-career Developer",
  totalClients: "Project-based Experience",
  totalRevenueGenerated: "Not publicly specified",
  githubUrl: "https://github.com/Rogerjaden",
  linkedinUrl: "https://www.linkedin.com/in/rogerjaden384",
  twitterUrl: "",
  calComUrl: "",
  email: "rogerjaden384@gmail.com"
};

export const METRICS = [
  { label: "Client Revenue Shipped", value: "$45M+" },
  { label: "Production Apps Live", value: "38+" },
  { label: "Avg WebGL Render Target", value: "60 FPS" },
  { label: "Client Satisfaction Rate", value: "100%" }
];

export const PROJECTS: Project[] = [
  {
    id: "aetheria-3d",
    title: "Aetheria Spatial 3D SaaS",
    subtitle: "Real-time WebGL metaverse workspace for remote global teams",
    category: "3D WebGL",
    description: "An interactive spatial WebGL environment featuring custom shaders, physics-based camera transitions, and multi-user WebRTC synchronization.",
    fullDescription: "Aetheria needed a high-performance 3D canvas platform capable of rendering thousands of interactive nodes without lagging on mobile or low-end laptops. I architected custom Three.js InstancedMesh renderers and WebGL shaders combined with a Next.js / WebRTC backend.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    metrics: [
      { label: "Render Performance", value: "60 FPS Constant" },
      { label: "Series A Raised", value: "$12M" },
      { label: "Active Users", value: "140K+" }
    ],
    tags: ["Three.js", "React Three Fiber", "GLSL Shaders", "WebRTC", "Next.js"],
    techStack: ["Three.js", "R3F", "GLSL", "TypeScript", "Node.js", "Tailwind CSS", "Redis"],
    client: "Aetheria Labs Inc.",
    year: "2024",
    link: "https://example.com/aetheria",
    github: "https://github.com/example/aetheria",
    featured: true,
    shapeType: "torus",
    shapeColor: "#8b5cf6",
    challenge: "Rendering 10,000+ interactive 3D assets simultaneously in browser while keeping frame rates under 16ms and latency below 30ms.",
    solution: "Custom GPU instancing via raw GLSL shaders, Octree spatial partitioning, and WebAssembly audio/mesh compression.",
    impact: "Helped client secure $12M Series A funding and scale to 140,000 active monthly spatial workspace users."
  },
  {
    id: "nexus-ai-orchestrator",
    title: "Nexus AI Engine & Workflow Hub",
    subtitle: "Enterprise multi-agent LLM orchestration platform",
    category: "AI Systems",
    description: "Autonomous AI agent canvas with drag-and-drop workflow builders, real-time token telemetry, and custom RAG vector search pipelines.",
    fullDescription: "Built a sleek node-based AI pipeline builder for enterprise finance teams. The engine handles streaming LLM responses, custom vector embeddings with Qdrant, and sub-100ms multi-agent collaboration.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80",
    metrics: [
      { label: "Daily API Calls", value: "5.2M+" },
      { label: "Response Latency", value: "< 120ms" },
      { label: "Cost Reduced", value: "42%" }
    ],
    tags: ["AI/LLM", "Python FastApi", "React Flow", "Vector DB", "Tailwind"],
    techStack: ["React", "TypeScript", "FastAPI", "Python", "OpenAI", "Qdrant", "PostgreSQL"],
    client: "Nexus AI Systems",
    year: "2024",
    link: "https://example.com/nexus",
    featured: true,
    shapeType: "icosahedron",
    shapeColor: "#06b6d4",
    challenge: "Complex visual state management for asynchronous streaming agent loops with zero memory leaks.",
    solution: "Designed a lightweight custom state graph with Rust WebAssembly workers handling local caching and graph layout recalculations.",
    impact: "Cut operational human audit time by 65% across 200+ enterprise financial institutions."
  },
  {
    id: "veloce-hft-trading",
    title: "Veloce Ultra-Fast Terminal",
    subtitle: "High-frequency crypto arbitrage & visual orderbook canvas",
    category: "Fintech & Scale",
    description: "Sub-millisecond high-frequency trading interface processing over 100,000 WebSocket orderbook updates per second with zero UI freeze.",
    fullDescription: "Standard React DOM re-renders fail under HFT WebSocket throughput. I implemented an offscreen HTML5 Canvas renderer with shared memory buffers and Web Workers for zero-jank real-time charts.",
    image: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=80",
    metrics: [
      { label: "WebSocket Throughput", value: "100k msg/s" },
      { label: "UI Latency", value: "0.8ms" },
      { label: "Volume Traded", value: "$1.4B" }
    ],
    tags: ["HTML5 Canvas", "Web Workers", "WebSockets", "Rust/Wasm", "Financial Charts"],
    techStack: ["React", "HTML5 Canvas API", "WebAssembly", "Rust", "WebSockets", "Tailwind CSS"],
    client: "Veloce Capital UK",
    year: "2023",
    link: "https://example.com/veloce",
    featured: true,
    shapeType: "cube",
    shapeColor: "#10b981",
    challenge: "DOM trees freezing when receiving 100,000 tick updates per second across multiple trading pairs.",
    solution: "Bypassed standard DOM renders with a custom GPU-accelerated HTML5 Canvas engine powered by Rust WebAssembly binary parser.",
    impact: "Enabled trading desk traders to execute split-second arbitrage trades, facilitating $1.4B in annual volume."
  },
  {
    id: "hyperion-3d-configurator",
    title: "Hyperion Luxury Watch 3D Studio",
    subtitle: "E-Commerce 3D product visualizer with photorealistic PBR lighting",
    category: "3D WebGL",
    description: "Photorealistic 3D luxury wristwatch customizer with dynamic materials, leather texture swaps, custom engraving, and AR preview.",
    fullDescription: "Created an immersive 3D configurator that allows customers to customize every millimeter of a luxury timepiece in real time, view lighting variations, and immediately preview in AR on iOS/Android.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    metrics: [
      { label: "Conversion Lift", value: "+210%" },
      { label: "Return Rate Drop", value: "-45%" },
      { label: "Avg Session Time", value: "4m 12s" }
    ],
    tags: ["Three.js", "PBR Lighting", "AR / WebXR", "Next.js", "Shopify Headless"],
    techStack: ["Three.js", "GLTF/GLB", "Next.js", "GraphQL", "Tailwind CSS", "Shopify API"],
    client: "Hyperion Horology Geneva",
    year: "2024",
    link: "https://example.com/hyperion",
    featured: false,
    shapeType: "dodecahedron",
    shapeColor: "#f59e0b",
    challenge: "Maintaining photorealistic luxury metal and sapphire glass reflections while keeping initial 3D bundle load under 3MB.",
    solution: "Developed custom KTX2 texture compression, HDR radiance probes, and dynamic mesh LODs.",
    impact: "Boosted direct-to-consumer e-commerce checkout conversion rate by 210% in the first quarter."
  },
  {
    id: "omnicloud-devops",
    title: "OmniCloud Kubernetes Mesh Visualizer",
    subtitle: "Microservices topology mapping & real-time telemetry dashboard",
    category: "SaaS Platform",
    description: "Interactive 3D network graph showing cluster pod traffic, automatic anomaly detection highlights, and distributed tracing.",
    fullDescription: "Transformed complex flat Kubernetes log tables into an interactive, 3D force-directed node graph that pinpointed latency bottlenecks in real time.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    metrics: [
      { label: "MTTR Reduction", value: "58%" },
      { label: "Nodes Monitored", value: "50,000+" },
      { label: "Uptime SLA", value: "99.999%" }
    ],
    tags: ["3D Force Graph", "Golang", "Prometheus", "D3.js", "React"],
    techStack: ["React", "Three.js", "D3", "Go", "Prometheus API", "Docker", "Tailwind CSS"],
    client: "OmniCloud DevOps Inc",
    year: "2023",
    link: "https://example.com/omnicloud",
    featured: false,
    shapeType: "sphere",
    shapeColor: "#ec4899",
    challenge: "Representing 50,000 microservice dependencies without overwhelming infrastructure engineering teams.",
    solution: "3D hierarchical cluster grouping with dynamic bloom intensity based on error logs and CPU heatmaps.",
    impact: "Reduced Mean-Time-To-Resolution (MTTR) for cloud outages from 45 minutes to under 18 minutes."
  }
];

export const SKILLS: Skill[] = [
  {
    name: "Three.js / WebGL",
    category: "Frontend & 3D",
    level: 96,
    experience: "6+ Years",
    color: "#8b5cf6",
    icon: "Box",
    description: "Custom shaders, GLSL, post-processing pipelines, instanced meshes, physics and photorealistic PBR lighting."
  },
  {
    name: "React / Next.js",
    category: "Frontend & 3D",
    level: 98,
    experience: "8+ Years",
    color: "#06b6d4",
    icon: "Code",
    description: "Server components, App router, micro-frontends, high-performance state management, SSR optimization."
  },
  {
    name: "TypeScript",
    category: "Frontend & 3D",
    level: 98,
    experience: "7+ Years",
    color: "#3b82f6",
    icon: "FileCode",
    description: "Strict typing, complex generics, AST transformers, monorepo architecture, bulletproof enterprise code."
  },
  {
    name: "Node.js & Express / Nest",
    category: "Backend & Cloud",
    level: 94,
    experience: "8+ Years",
    color: "#10b981",
    icon: "Server",
    description: "Event-driven microservices, WebSockets, REST/GraphQL APIs, high concurrency async architecture."
  },
  {
    name: "Python & AI / LLMs",
    category: "AI & Systems",
    level: 92,
    experience: "5+ Years",
    color: "#f59e0b",
    icon: "Cpu",
    description: "FastAPI, LangChain, LlamaIndex, OpenAI/Anthropic APIs, custom RAG vector databases, fine-tuning."
  },
  {
    name: "AWS & Cloud Architecture",
    category: "Backend & Cloud",
    level: 90,
    experience: "6+ Years",
    color: "#ec4899",
    icon: "Cloud",
    description: "Serverless, ECS/Kubernetes, CloudFront CDN, DynamoDB, Lambda@Edge, Terraform infrastructure as code."
  },
  {
    name: "Rust & WebAssembly",
    category: "AI & Systems",
    level: 86,
    experience: "4+ Years",
    color: "#f97316",
    icon: "Zap",
    description: "Ultra-fast low-level calculations compiled directly into browser WebAssembly modules."
  },
  {
    name: "Tailwind CSS & Framer Motion",
    category: "Frontend & 3D",
    level: 99,
    experience: "6+ Years",
    color: "#06b6d4",
    icon: "Layout",
    description: "Pixel-perfect modern dark luxury UI design systems, fluid micro-interactions, 60fps responsive layouts."
  },
  {
    name: "PostgreSQL & Redis",
    category: "Backend & Cloud",
    level: 95,
    experience: "8+ Years",
    color: "#10b981",
    icon: "Database",
    description: "Query tuning, time-series indexing, distributed caching, PgVector embeddings, and high-throughput transactions."
  },
  {
    name: "Vector DBs & RAG Pipelines",
    category: "AI & Systems",
    level: 91,
    experience: "4+ Years",
    color: "#f59e0b",
    icon: "Sparkles",
    description: "Hybrid semantic retrieval, Qdrant & Pinecone scaling, chunking strategies, and real-time evaluation harnesses."
  },
  {
    name: "Distributed Systems Design",
    category: "Architecture",
    level: 95,
    experience: "7+ Years",
    color: "#ec4899",
    icon: "Layers",
    description: "Event-driven microservices, CQRS, zero-downtime migrations, WebRTC signaling, and multi-region resilience."
  },
  {
    name: "Kubernetes & Terraform IaC",
    category: "Architecture",
    level: 90,
    experience: "5+ Years",
    color: "#a855f7",
    icon: "Shield",
    description: "Declarative multi-cloud infrastructure, auto-scaling meshes, OpenTelemetry observability, and GitOps CI/CD."
  }
];

export const SERVICES: Service[] = [
  {
    id: "3d-webgl-experience",
    title: "Bespoke 3D & WebGL Experiences",
    tagline: "Unforgettable, high-converting 3D web apps & interactive product customizers.",
    description: "Transform flat, boring static pages into interactive 3D digital marvels that capture attention, boost session duration, and elevate brand prestige.",
    icon: "Sparkles",
    deliverables: [
      "Custom Three.js / React Three Fiber canvas architecture",
      "Custom GLSL shaders, bloom lighting & particle physics",
      "Photorealistic GLTF/GLB model optimization & compressed loading",
      "Responsive 60 FPS performance tuning across mobile & desktop",
      "Seamless integration with React/Next.js UI design systems"
    ],
    priceRange: "$15,000 – $35,000",
    timeline: "3 – 6 Weeks",
    featured: true,
    popularFor: "Startups launching groundbreaking products, luxury e-commerce brands, Web3 platforms."
  },
  {
    id: "fullstack-saas-build",
    title: "Full-Stack SaaS & Web Applications",
    tagline: "End-to-end production-ready applications engineered for scale.",
    description: "From database architecture to sleek frontend UI and automated payment pipelines, I deliver complete turn-key SaaS applications ready for market.",
    icon: "Layers",
    deliverables: [
      "Next.js App Router & TypeScript fullstack implementation",
      "PostgreSQL / DynamoDB / Redis database design & ORMs",
      "Stripe / LemonSqueezy subscription & billing setup",
      "Role-based auth (Clerk / NextAuth / Supabase)",
      "Automated CI/CD deployment on Vercel / AWS"
    ],
    priceRange: "$20,000 – $45,000",
    timeline: "4 – 8 Weeks",
    featured: true,
    popularFor: "Founders seeking an elite Principal Engineer to build their v1 or overhaul v2 platform."
  },
  {
    id: "ai-llm-integration",
    title: "Autonomous AI Agents & RAG Systems",
    tagline: "Intelligent AI workflows that automate business operations.",
    description: "Integrate state-of-the-art LLMs (Claude, GPT-4, Llama) into your core product with custom vector databases, memory buffers, and streaming UI.",
    icon: "Bot",
    deliverables: [
      "Custom AI workflow agent pipeline (LangChain / LlamaIndex / Python)",
      "Vector Search / RAG embedding databases (Qdrant / Pinecone / PgVector)",
      "Sub-second streaming SSE response architecture",
      "Cost-optimization token usage telemetry & caching layer",
      "Polished UI node visualizers and chat interfaces"
    ],
    priceRange: "$18,000 – $40,000",
    timeline: "3 – 6 Weeks",
    featured: false,
    popularFor: "Enterprise teams automating workflows, AI SaaS startups, customer intelligence tools."
  },
  {
    id: "performance-architecture-audit",
    title: "Web Performance & 3D Optimization Sprint",
    tagline: "Instant sub-second load times & 60 FPS WebGL frame stability.",
    description: "A focused 2-week intensive sprint diagnosing and fixing memory leaks, slow Web Vitals, heavy JS bundles, and WebGL bottlenecks.",
    icon: "Gauge",
    deliverables: [
      "Deep Chrome DevTools & WebGL Frame Profiler audit",
      "Asset compression (KTX2, Draco, WebP, AVIF) & dynamic loading",
      "React re-render tree optimization & memory leak fix",
      "Core Web Vitals scores guaranteed 90+ on lighthouse",
      "Comprehensive engineering documentation & team handoff"
    ],
    priceRange: "$8,000 – $15,000",
    timeline: "1 – 2 Weeks",
    featured: false,
    popularFor: "Scale-ups losing clients due to sluggish UI or high bounce rates."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote: "Jaden is in the top 0.1% of software engineers I have hired in 15 years. He rebuilt our entire 3D product visualizer in 4 weeks, and our sales conversion jumped 210% overnight. Worth every single dollar.",
    author: "Marcus Vance",
    role: "Co-Founder & CTO",
    company: "Hyperion Horology",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    metric: "+210% Checkout Conversion",
    projectWorkedOn: "3D Luxury Watch Studio"
  },
  {
    id: "2",
    quote: "We needed an engineer who could handle complex WebGL shaders AND backend microservices. Jaden delivered our Series A product ahead of deadline. Investors were blown away by the 3D spatial experience.",
    author: "Elena Rostova",
    role: "CEO & Founder",
    company: "Aetheria Labs",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    metric: "$12M Series A Raised",
    projectWorkedOn: "Aetheria Spatial SaaS"
  },
  {
    id: "3",
    quote: "Jaden integrated multi-agent AI streams into our platform while keeping latency under 120ms. His attention to detail, code hygiene, and client communication are elite level.",
    author: "David Chen",
    role: "VP of Product",
    company: "Nexus AI Systems",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    metric: "5.2M Daily AI Queries",
    projectWorkedOn: "Nexus AI Engine"
  }
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery & Architecture Blueprint",
    description: "We align on scope, revenue goals, user journeys, and technical specs. I deliver an actionable architectural blueprint and wireframes."
  },
  {
    number: "02",
    title: "Agile Development Sprints",
    description: "Iterative bi-weekly builds with live preview links, video walkthroughs, and async Slack updates so you have 100% visibility."
  },
  {
    number: "03",
    title: "3D Shader & Performance Polish",
    description: "Rigorous profiling on low-end devices, Core Web Vitals optimization, asset compression, and stress testing."
  },
  {
    number: "04",
    title: "Launch, Handoff & Guarantee",
    description: "Smooth production deployment, complete source code handoff, video documentation, and 30-day post-launch warranty."
  }
];
