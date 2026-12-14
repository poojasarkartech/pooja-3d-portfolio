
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
}
