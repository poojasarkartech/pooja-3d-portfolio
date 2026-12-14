<<<<<<< HEAD
import React, { Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Menu, Play, X } from "lucide-react";
import HeroScene from "./Scene3D.jsx";
import ContactSection from "./contact/ContactSection.jsx";

function Photo3D() {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 16 }), sy = useSpring(my, { stiffness: 140, damping: 16 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-22, 22]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [18, -18]);
  const shineX = useTransform(sx, [-0.5, 0.5], ["20%", "80%"]);
  const shineY = useTransform(sy, [-0.5, 0.5], ["15%", "85%"]);
  const shine = useTransform([shineX, shineY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, #ffffff2e, transparent 55%)`);
  function move(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function leave() { mx.set(0); my.set(0); }
  return <div className="photo3d-stage" onPointerMove={move} onPointerLeave={leave}>
    <div className="photo3d-float">
      <motion.div className="photo3d-card" style={{ rotateX, rotateY }}>
        <div className="photo3d-back"><div className="photo3d-halo" /><div className="photo3d-ring ring-a" /><div className="photo3d-ring ring-b" /></div>
        <div className="photo3d-disc">
          <img src="/pooja-photo.jpg" alt="Pooja Sarkar portrait" />
          <motion.div className="photo3d-shine" style={{ background: shine }} />
        </div>
        <div className="photo3d-orbit"><i /><i /><i /></div>
        <span className="photo3d-badge badge-a">AI EXPLORER</span>
        <span className="photo3d-badge badge-b">CREATIVE DEV</span>
      </motion.div>
    </div>
    <div className="photo3d-shadow" />
  </div>;
}

const INSTAGRAM = "https://www.instagram.com/tech_pooja_ai/";

const slides = [
  {
    id: "home", tag: "PYTHON · AI · GENAI",
    title: <>Hi, I'm Pooja.<br /><span className="grad-cyan">Exploring the</span><br /><span className="grad-purple">Future</span> of AI.</>,
    copy: "I'm passionate about Python, AI and Generative AI. I explore emerging technologies and build practical projects.",
    primary: ["Explore My Projects", "#projects"], secondary: ["Let's Connect", "#contact"],
  },
  {
    id: "learning", tag: "LEARN WITH ME",
    title: <>Learn <span className="grad-cyan">Python.</span><br />Build Real<br />Projects.</>,
    copy: "Beginner-friendly lessons in simple Hinglish, from your first line of code to real AI apps.",
    primary: ["Start Learning", "#learning"], secondary: ["View Roadmap", "#learning"],
  },
  {
    id: "projects", tag: "FEATURED PROJECT",
    title: <>AI Knowledge<br /><span className="grad-cyan">Assistant.</span></>,
    copy: "Upload a PDF, ask questions, get answers. Built with Python, FastAPI, ChromaDB, Hugging Face and Ollama.",
    primary: ["View Project", "#projects"], secondary: ["How It Works", "#projects"],
  },
  {
    id: "videos", tag: "DAILY AI REELS",
    title: <>Learn AI in<br /><span className="grad-cyan">60 Seconds.</span></>,
    copy: "Daily Hinglish reels on AI tools, ChatGPT, prompts and GenAI, made for students and beginners.",
    primary: ["Watch Videos", "#videos"], secondary: ["@tech_pooja_ai", INSTAGRAM],
  },
];

function SlideVisual({ id }) {
  if (id === "learning") return <div className="hv hv-code">
    <span className="chip float-a">FastAPI</span>
    <div className="code-card"><i># my first AI program</i><br /><b>import</b> pandas <b>as</b> pd<br />data = pd.<em>read_csv</em>(<s>"students.csv"</s>)<br /><em>print</em>(data.head())</div>
    <div className="code-card faded"><b>def</b> <em>greet</em>(name):<br />&nbsp;&nbsp;<b>return</b> <s>f"Hello, {"{name}"}!"</s><br /><em>print</em>(greet(<s>"Tech Pooja AI"</s>))</div>
    <span className="chip float-b">NumPy</span>
  </div>;
  if (id === "projects") return <div className="hv hv-pipe">
    {[["📄", "PDF", "PyMuPDF"], ["🧠", "Embeddings", "Sentence Transformers"], ["🗄️", "ChromaDB", "Vector store"], ["💬", "Answer", "Ollama LLM"]].map(([ic, t, s], i) =>
      <div className="pipe-card" key={t} style={{ animationDelay: i * 0.15 + "s" }}><span>{ic}</span><b>{t}</b><small>{s}</small></div>)}
  </div>;
  if (id === "videos") return <div className="hv hv-reels">
    {["What is ChatGPT?", "Image Generation", "Prompt Engineering"].map((t, i) =>
      <div className={"reel-card r" + i} key={t}><Play size={14} /> {t}</div>)}
  </div>;
  return null;
}

function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI(v => (v + 1) % slides.length), 7000);
    return () => clearTimeout(t);
  }, [i, paused]);
  const s = slides[i];
  return <section className="hero" id="home" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
    <div className="hero-canvas"><Suspense fallback={null}><HeroScene slide={i} /></Suspense></div>
    <div className="hero-inner">
      <AnimatePresence mode="wait">
        <motion.div key={s.id} className="hero-text"
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -30, filter: "blur(8px)" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <span className="pill-tag">{s.tag}</span>
          <h1>{s.title}</h1>
          <p>{s.copy}</p>
          <div className="hero-actions">
            <a className="btn btn-grad" href={s.primary[1]}>{s.primary[0]}</a>
            <a className="btn btn-outline" href={s.secondary[1]} {...(s.secondary[1].startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{s.secondary[0]}</a>
          </div>
        </motion.div>
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.div key={s.id + "-v"} className="hero-visual"
          initial={{ opacity: 0, x: 60, rotateY: -25 }} animate={{ opacity: 1, x: 0, rotateY: 0 }}
          exit={{ opacity: 0, x: -40, rotateY: 20 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <SlideVisual id={s.id} />
        </motion.div>
      </AnimatePresence>
    </div>
    <div className="hero-dots">
      {slides.map((x, n) => <button key={x.id} aria-label={"Show " + x.id} className={n === i ? "on" : ""} onClick={() => setI(n)} />)}
    </div>
    <div className="hero-progress"><motion.i key={i + (paused ? "p" : "")} initial={{ width: 0 }} animate={{ width: paused ? 0 : "100%" }} transition={{ duration: paused ? 0 : 7, ease: "linear" }} /></div>
  </section>;
}

const reveal = { hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } };
const R = ({ as = "div", className, children, delay = 0, ...p }) => {
  const C = motion[as];
  return <C className={className} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ delay }} {...p}>{children}</C>;
};
function Heading({ tag, title, accent, copy }) {
  return <R className="heading"><span className="pill-tag">{tag}</span><h2>{title} <span className="grad-cyan">{accent}</span></h2>{copy && <p>{copy}</p>}</R>;
}

const lessons = [
  ["🐍", "Python Basics", "Variables, loops and functions explained in simple Hinglish."],
  ["📊", "Pandas & NumPy", "Work with real data: CSV files, tables and quick analysis."],
  ["⚡", "FastAPI", "Turn your Python code into a real web API."],
  ["🤖", "GenAI & Prompts", "Use ChatGPT, LLMs and prompts to build smart apps."],
];
const tools = ["Python", "ChatGPT", "Hugging Face", "Ollama", "ChromaDB", "FastAPI", "Pandas", "NumPy", "Sentence Transformers", "PyMuPDF"];
const reels = [["What is ChatGPT?", "c0"], ["Image Generation", "c1"], ["Prompt Engineering", "c2"], ["AI Tools for Students", "c3"]];

export default function App() {
  const [open, setOpen] = useState(false);
  const nav = [["Home", "#home"], ["About", "#about"], ["Projects", "#projects"], ["AI Tools", "#tools"], ["Learning", "#learning"], ["Videos", "#videos"]];
  return <main>
    <div className="space-bg" />
    <header className="topbar">
      <a className="logo" href="#home"><b>Tech Pooja <span>AI</span></b><small>EXPLORE · LEARN · CREATE</small></a>
      <nav className={open ? "nav open" : "nav"}>
        {nav.map(([t, h]) => <a key={t} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a className="btn btn-grad btn-sm" href="#contact" onClick={() => setOpen(false)}>Let's Connect</a>
      </nav>
      <button className="menu" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>

    <Hero />

    <section className="section" id="about">
      <div className="about-grid">
        <R className="photo-card"><div className="real-photo-wrap"><Photo3D /></div></R>
        <R className="about-text" delay={0.1}>
          <span className="pill-tag">ABOUT ME</span>
          <h2>Namaste! I'm <span className="grad-cyan">Pooja.</span></h2>
          <p>I'm passionate about Python, AI and Generative AI. I explore emerging technologies, build practical projects and share what I learn in simple Hinglish, so anyone can start their AI journey.</p>
          <div className="stats">
            <div><b>Python</b><span>Core skill</span></div>
            <div><b>GenAI</b><span>Daily explorer</span></div>
            <div><b>Hinglish</b><span>Simple lessons</span></div>
          </div>
        </R>
      </div>
    </section>

    <section className="section" id="learning">
      <Heading tag="02 · LEARNING" title="Python + AI" accent="Lessons." copy="Step by step lessons, from your very first line of code to building real AI projects." />
      <div className="grid4">{lessons.map(([ic, t, d], n) =>
        <R as="article" className="glass-card lesson" key={t} delay={n * 0.08} whileHover={{ y: -10, rotateX: 6, rotateY: -6 }}>
          <span className="icon3d">{ic}</span><span className="num">0{n + 1}</span><h3>{t}</h3><p>{d}</p>
        </R>)}
      </div>
    </section>

    <section className="section" id="projects">
      <Heading tag="03 · PROJECTS" title="AI Knowledge" accent="Assistant." copy="Upload a PDF, ask questions, get answers. A practical RAG project built with open-source AI tools." />
      <R className="project-feature">
        <div className="pipeline">
          {[["📄", "Upload PDF", "PyMuPDF reads the text"], ["🧠", "Embeddings", "Sentence Transformers"], ["🗄️", "ChromaDB", "Stores the vectors"], ["💬", "Answer", "Ollama + Hugging Face LLM"]].map(([ic, t, s], n) =>
            <React.Fragment key={t}><div className="pipe-step"><span>{ic}</span><b>{t}</b><small>{s}</small></div>{n < 3 && <i className="pipe-arrow">→</i>}</React.Fragment>)}
        </div>
        <div className="feature-foot">
          <div className="tags">{["Python", "FastAPI", "ChromaDB", "Hugging Face", "Ollama"].map(t => <span key={t}>{t}</span>)}</div>
          <a className="btn btn-grad" href="#contact">View Project</a>
        </div>
      </R>
    </section>

    <section className="section" id="tools">
      <Heading tag="AI TOOLS" title="Tools I" accent="work with." />
      <div className="tool-cloud">{tools.map((t, n) => <R as="span" className="tool" key={t} delay={n * 0.04}>{t}</R>)}</div>
    </section>

    <section className="section" id="videos">
      <Heading tag="04 · VIDEOS" title="Daily" accent="AI Reels." copy="Learn AI in 60 seconds: tools, ChatGPT, prompts and GenAI in simple Hinglish." />
      <div className="reels">{reels.map(([t, c], n) =>
        <R as="a" href={INSTAGRAM} target="_blank" rel="noreferrer" className={"reel " + c} key={t} delay={n * 0.08} whileHover={{ y: -10, scale: 1.03 }}>
          <span className="reel-play"><Play size={22} /></span><b>{t}</b><small>@tech_pooja_ai</small>
        </R>)}
      </div>
    </section>

    <ContactSection />

    <footer className="footer"><b>Tech Pooja <span>AI</span></b><span>EXPLORE · LEARN · CREATE</span><span>© {new Date().getFullYear()} Tech Pooja AI</span></footer>
  </main>;
=======

import React, { Suspense, useRef, useState } from "react";

import { Canvas, useFrame } from "@react-three/fiber";

import {
  Float,
  OrbitControls,
  Sparkles,
  Stars,
  ContactShadows,
} from "@react-three/drei";

import { motion } from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Cuboid,
  Globe2,
  Layers3,
  Mail,
  Menu,
  Send,
  X,
} from "lucide-react";

// ==========================================
// 1. 3D TREE COMPONENT
// ==========================================

function Tree({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.1, 0.8, 8]} />
        <meshStandardMaterial color="#79513b" />
      </mesh>

      <mesh position={[0, 0.95, 0]} castShadow>
        <icosahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#42cf88" />
      </mesh>

      <mesh position={[0.1, 1.22, 0]} castShadow>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial color="#83f0ad" />
      </mesh>
    </group>
  );
}

// ==========================================
// 2. FLOATING ISLAND COMPONENT
// ==========================================

function FloatingIsland() {
  const island = useRef();

  useFrame((state, delta) => {
    if (island.current) {
      island.current.rotation.y += delta * 0.12;

      island.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.35) * 0.025;
    }
  });

  return (
    <group ref={island}>

      {/* Island base */}
      <mesh position={[0, -0.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.9, 1.25, 0.8, 7]} />
        <meshStandardMaterial
          color="#344b76"
          roughness={0.75}
          metalness={0.2}
        />
      </mesh>

      {/* Grass surface */}
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <cylinderGeometry args={[1.92, 1.9, 0.16, 7]} />
        <meshStandardMaterial color="#55c88d" />
      </mesh>

      {/* Main house */}
      <mesh position={[-0.15, 0.48, 0]} castShadow>
        <boxGeometry args={[0.95, 0.72, 0.72]} />
        <meshStandardMaterial color="#e7edf7" />
      </mesh>

      {/* Roof */}
      <mesh position={[-0.15, 0.95, 0]} castShadow>
        <coneGeometry args={[0.72, 0.5, 4]} />
        <meshStandardMaterial color="#5d7cff" />
      </mesh>

      {/* Glowing window */}
      <mesh position={[-0.15, 0.52, 0.37]}>
        <boxGeometry args={[0.2, 0.3, 0.025]} />
        <meshStandardMaterial
          color="#ffb86b"
          emissive="#ff9b4d"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Trees */}
      <Tree position={[0.82, 0.08, 0.1]} scale={0.85} />
      <Tree position={[-1, 0.05, 0.48]} scale={0.65} />

      {/* Waterfall */}
      <mesh position={[0.92, -0.65, 0.12]}>
        <boxGeometry args={[0.15, 0.8, 0.17]} />
        <meshStandardMaterial
          color="#45ddff"
          emissive="#20bfff"
          emissiveIntensity={2}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Neon ring */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0.12, 0]}
      >
        <torusGeometry args={[2.05, 0.018, 10, 120]} />
        <meshStandardMaterial
          color="#5ceaff"
          emissive="#2bdfff"
          emissiveIntensity={2}
        />
      </mesh>

    </group>
  );
}

// ==========================================
// 3. THREE.JS HERO SCENE
// ==========================================

function ThreeHero() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.5, 6.6], fov: 38 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#090a20"]} />

      <fog attach="fog" args={["#090a20", 9, 18]} />

      <ambientLight intensity={1.15} />

      <directionalLight
        position={[4, 6, 5]}
        intensity={2.3}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <pointLight
        position={[-4, 1, 2]}
        intensity={2}
        color="#6b5cff"
      />

      <pointLight
        position={[3, -1, 1]}
        intensity={1.6}
        color="#22d9ff"
      />

      <Suspense fallback={null}>

        <Stars
          radius={35}
          depth={20}
          count={850}
          factor={2}
          fade
          speed={0.35}
        />

        <Sparkles
          count={65}
          scale={7}
          size={2}
          speed={0.25}
          color="#a9efff"
        />

        <Float
          speed={1.1}
          rotationIntensity={0.12}
          floatIntensity={0.35}
        >
          <FloatingIsland />
        </Float>

        <ContactShadows
          position={[0, -1.45, 0]}
          opacity={0.35}
          scale={6}
          blur={2.5}
        />

      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.25}
        minPolarAngle={Math.PI / 2.8}
        maxPolarAngle={Math.PI / 1.8}
      />

    </Canvas>
  );
}

// ==========================================
// 4. SERVICES DATA
// ==========================================

const services = [
  [
    Globe2,
    "Website Development",
    "Responsive business, portfolio and landing-page experiences.",
  ],
  [
    Cuboid,
    "3D Interactive Web",
    "Immersive 3D scenes, 3D objects and interactive experiences.",
  ],
  [
    BrainCircuit,
    "AI-Powered Solutions",
    "AI image-generation interfaces, chatbots and workflow concepts.",
  ],
  [
    Layers3,
    "UI & Experience Design",
    "Beautiful layouts, modern interfaces and smooth animations.",
  ],
];

// ==========================================
// 5. PROJECT DATA
// ==========================================

const projects = [
  [
    "01",
    "3D Interactive Website",
    "Web experience",
    "Immersive 3D scene with smooth movement and interactive elements.",
    ["React", "Three.js", "R3F"],
  ],
  [
    "02",
    "AI Image Generator",
    "AI concept",
    "An interface concept for turning text prompts into original visual ideas.",
    ["Generative AI", "UI/UX", "React"],
  ],
  [
    "03",
    "Creative Portfolio",
    "Digital presence",
    "A responsive portfolio to present services, work and ideas.",
    ["Responsive", "Motion", "Design"],
  ],
];

// ==========================================
// 6. SECTION TITLE
// ==========================================

function Title({ eyebrow, children, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{children}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

// ==========================================
// 7. MAIN APP
// ==========================================

export default function App() {
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [notice, setNotice] = useState(false);

  function submit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(
      "Project enquiry from " + form.name
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:YOUR-EMAIL@example.com?subject=${subject}&body=${body}`;

    setNotice(true);
  }

  return (
    <main>

      {/* HEADER */}

      <header className="topbar">

        <a className="brand" href="#home">
          <span className="brand-mark">
            <BrainCircuit />
          </span>
          Tech Pooja <b>AI</b>
        </a>

        <button
          className="menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav open" : "nav"}>
          {["About", "Services", "Projects", "Contact"].map((x) => (
            <a
              key={x}
              href={"#" + x.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {x}
            </a>
          ))}

          <a className="nav-cta" href="#contact">
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>

      </header>

      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-copy">

          <div className="status">
            <i />
            Available for select projects
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
          >
            I build digital
            <br />
            <em>experiences</em>
            <br />
            that move ideas.
          </motion.h1>

          <p>
            Creative websites, interactive 3D experiences
            and practical AI-powered solutions — designed
            to make your next idea real.
          </p>

          <div className="actions">
            <a className="btn primary" href="#projects">
              Explore my work <ArrowUpRight />
            </a>

            <a className="btn secondary" href="#contact">
              Start a project <Send />
            </a>
          </div>

          <div className="meta">
            <span>CREATIVE DEVELOPMENT</span>
            <span>NEW DELHI · INDIA</span>
          </div>

        </div>

        {/* NEW 3D FLOATING ISLAND */}

        <div className="visual">

          <div className="canvas">
            <ThreeHero />

            <div className="canvas-label">
              INTERACTIVE 3D WORLD
            </div>
          </div>

          <div className="note n1">
            Ideas → Experiences
          </div>

          <div className="note n2">
            ● Built with curiosity
          </div>

        </div>

        <a className="scroll" href="#about">
          <ArrowDown size={14} />
          Scroll to explore
        </a>

      </section>

      {/* TICKER */}

      <div className="ticker">
        DESIGN WITH PURPOSE
        <b>✳</b>
        BUILD WITH CODE
        <b>✳</b>
        EXPLORE WITH AI
        <b>✳</b>
        DESIGN WITH PURPOSE
      </div>

      {/* ABOUT */}

      <section className="section about" id="about">

        <Title
          eyebrow="ABOUT TECH POOJA AI"
          text="I’m building at the intersection of technology, design and imagination. My focus is on making digital experiences clear, useful and memorable."
        >
          Ideas deserve
          <br />
          <em>beautiful execution.</em>
        </Title>

        <div className="about-card">

          <span className="big-num">01</span>

          <div>
            <h3>Technology should feel human.</h3>

            <p>
              From a small business website to an experimental
              3D scene, every project starts with understanding
              the people who will use it. I combine thoughtful
              design with modern tools to shape useful digital products.
            </p>

            <div className="chips">
              <span>Creative thinking</span>
              <span>Modern web</span>
              <span>AI exploration</span>
            </div>
          </div>

        </div>

      </section>

      {/* SERVICES */}

      <section className="section" id="services">

        <Title
          eyebrow="WHAT I CAN HELP WITH"
          text="Flexible creative and development support for people and teams with ideas to bring online."
        >
          From first sketch to
          <br />
          <em>digital experience.</em>
        </Title>

        <div className="service-grid">

          {services.map(([Icon, title, desc], i) => (
            <motion.article
              whileHover={{ y: -6 }}
              className="service"
              key={title}
            >

              <div className="service-icon">
                <Icon />
              </div>

              <small>0{i + 1}</small>

              <h3>{title}</h3>

              <p>{desc}</p>

              <ArrowUpRight className="arrow" />

            </motion.article>
          ))}

        </div>

      </section>

      {/* PROJECTS */}

      <section className="section" id="projects">

        <Title
          eyebrow="SELECTED CONCEPTS"
          text="Replace these concept cards with your finished work, screenshots and live links."
        >
          A few things I’m
          <br />
          <em>exploring and building.</em>
        </Title>

        <div className="project-grid">

          {projects.map(([n, title, type, desc, tags], i) => (
            <article
              className={"project " + ["violet", "cyan", "pink"][i]}
              key={n}
            >

              <div className="art">

                <span>{type}</span>

                {i === 0 ? (
                  <div className="floating-island">
                    <i />
                  </div>
                ) : i === 1 ? (
                  <div className="ai-symbol">
                    ✦
                    <b>
                      CREATE
                      <br />
                      WITH AI
                    </b>
                  </div>
                ) : (
                  <div className="bars">
                    <i />
                    <i />
                    <i />
                  </div>
                )}

              </div>

              <div className="project-info">

                <small>{n} / CONCEPT</small>

                <h3>{title}</h3>

                <p>{desc}</p>

                <div className="chips">
                  {tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

              </div>

            </article>
          ))}

        </div>

      </section>

      {/* PROCESS */}

      <section className="section">

        <Title eyebrow="HOW I WORK">
          Good work is a
          <br />
          <em>thoughtful process.</em>
        </Title>

        <div className="process">

          {[
            ["01", "Discover", "Understand your goal, audience and the problem to solve."],
            ["02", "Shape", "Plan the structure, visual direction and key interactions."],
            ["03", "Build", "Develop, test and refine across screen sizes."],
            ["04", "Launch", "Prepare the handover and support the next iteration."],
          ].map(([n, t, d]) => (

            <div className="process-row" key={n}>

              <b>{n}</b>

              <h3>{t}</h3>

              <p>{d}</p>

              <ArrowUpRight />

            </div>

          ))}

        </div>

      </section>

      {/* CONTACT */}

      <section className="section" id="contact">

        <div className="contact">

          <div>

            <span className="eyebrow">
              HAVE AN IDEA?
            </span>

            <h2>
              Let’s make
              <br />
              <em>something matter.</em>
            </h2>

            <p>
              Tell me a little about what you’re planning.
              I’d love to hear about your website, 3D or AI project.
            </p>

            <a
              className="email"
              href="mailto:YOUR-EMAIL@example.com"
            >
              <Mail />
              YOUR-EMAIL@example.com
            </a>

            <small>
              Replace the sample email with your real email.
            </small>

          </div>

          <form onSubmit={submit}>

            <label>
              Your name

              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Name"
              />
            </label>

            <label>
              Email address

              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="you@example.com"
              />
            </label>

            <label>
              Tell me about your project

              <textarea
                required
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="I’m looking for..."
              />
            </label>

            <button className="btn primary" type="submit">
              Send enquiry <ArrowUpRight />
            </button>

            {notice && (
              <small>
                Your email app should open with the enquiry drafted.
              </small>
            )}

          </form>

        </div>

      </section>

      {/* FOOTER */}

      <footer>

        <a className="brand" href="#home">
          Tech Pooja <b>AI</b>
        </a>

        <span>
          Making AI & Technology Easy for Everyone.
        </span>

        <span>
          © {new Date().getFullYear()} Tech Pooja AI
        </span>

      </footer>

    </main>
  );
>>>>>>> origin/premium-3d-upgrade
}
