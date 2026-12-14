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
}
