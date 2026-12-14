import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { AlertCircle, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Instagram, Loader2, Mail, MessageSquareText, Phone, Send, User } from "lucide-react";
import { sendMessage, validate } from "./sendMessage.js";
import "./contact.css";

const ContactScene = lazy(() => import("./ContactScene.jsx"));
const INSTAGRAM = "https://www.instagram.com/tech_pooja_ai/";

function useIsMobile(bp = 760) {
  const [m, setM] = useState(() => typeof window !== "undefined" && window.innerWidth < bp);
  useEffect(() => {
    const on = () => setM(window.innerWidth < bp);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, [bp]);
  return m;
}

/* ---------- LEFT: 3D visual ---------- */
function Layer({ depth, mx, my, className, children }) {
  const x = useTransform(mx, v => v * depth);
  const y = useTransform(my, v => v * depth);
  return <motion.div className={className} style={{ x, y }}>{children}</motion.div>;
}
const bubbles = [
  { Icon: Mail, cls: "b-mail", depth: 26 },
  { Icon: Phone, cls: "b-phone", depth: 18 },
  { Icon: MessageSquareText, cls: "b-chat", depth: 22 },
  { Icon: Send, cls: "b-send", depth: 30 },
];

function ContactVisual3D() {
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const mx = useSpring(rx, { stiffness: 60, damping: 18 }), my = useSpring(ry, { stiffness: 60, damping: 18 });
  function move(e) {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    rx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    ry.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  }
  return <div className="cv" onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
    <div className="cv-canvas"><Suspense fallback={null}><ContactScene mobile={mobile} still={!!reduced} /></Suspense></div>

    <Layer depth={-10} mx={mx} my={my} className="cv-portrait-wrap">
      <div className="cv-portrait">
        <div className="cv-ring" />
        <img src="/pooja-contact.jpg" alt="Pooja, founder of Tech Pooja AI" />
        <div className="cv-grade" />
      </div>
    </Layer>

    {bubbles.map(({ Icon, cls, depth }) =>
      <Layer key={cls} depth={depth} mx={mx} my={my} className={"cv-bubble " + cls}><span><Icon strokeWidth={1.8} /></span></Layer>)}

    <Layer depth={8} mx={mx} my={my} className="cv-laptop">
      <div className="lp-lid"><div className="lp-screen"><span className="lp-chip">AI</span><b>Tech Pooja <i>AI</i></b></div></div>
      <div className="lp-base" />
    </Layer>
    <div className="cv-platform" />
  </div>;
}


/* Banner artwork slide (public/contact-banner-art.jpg) */
function BannerArt() {
  const reduced = useReducedMotion();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 70, damping: 18 }), sy = useSpring(ry, { stiffness: 70, damping: 18 });
  const rotateY = useTransform(sx, v => v * 6), rotateX = useTransform(sy, v => v * -5);
  const imgX = useTransform(sx, v => v * -14), imgY = useTransform(sy, v => v * -10);
  function move(e) {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    rx.set(((e.clientX - r.left) / r.width - 0.5) * 2); ry.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  }
  return <div className="ba" onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
    <motion.div className="ba-card" style={{ rotateX, rotateY }}>
      <motion.img src="/contact-banner-art.jpg" alt="Pooja at her Tech Pooja AI laptop" style={{ x: imgX, y: imgY }} draggable={false} />
      <div className="ba-shine" />
      <div className="ba-sparks" aria-hidden="true">{Array.from({ length: 14 }).map((_, i) => <i key={i} style={{ left: (i * 37) % 100 + "%", animationDelay: -i * 0.7 + "s", animationDuration: 5 + (i % 4) + "s" }} />)}</div>
    </motion.div>
    <span className="cv-bubble ba-mail"><span><Mail strokeWidth={1.8} /></span></span>
  </div>;
}

const visualSlides = [
  { id: "art", label: "Banner", El: BannerArt },
  { id: "3d", label: "3D globe", El: ContactVisual3D },
];

function ContactVisual() {
  const reduced = useReducedMotion();
  const [[i, dir], setSlide] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const go = (d) => setSlide(([n]) => [(n + d + visualSlides.length) % visualSlides.length, d]);
  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => go(1), 6500);
    return () => clearTimeout(t);
  }, [i, paused, reduced]);
  const { El, id } = visualSlides[i];
  return <div className="cvs" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
    <AnimatePresence initial={false} custom={dir} mode="popLayout">
      <motion.div key={id} className="cvs-slide" custom={dir}
        variants={{ enter: d => ({ x: d > 0 ? "60%" : "-60%", opacity: 0, scale: 0.92, rotateY: d > 0 ? -18 : 18 }), center: { x: 0, opacity: 1, scale: 1, rotateY: 0 }, exit: d => ({ x: d > 0 ? "-60%" : "60%", opacity: 0, scale: 0.92, rotateY: d > 0 ? 18 : -18 }) }}
        initial="enter" animate="center" exit="exit" transition={{ duration: reduced ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
        onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}>
        <El />
      </motion.div>
    </AnimatePresence>
    <div className="cvs-nav">
      <button type="button" aria-label="Previous banner" onClick={() => go(-1)}><ChevronLeft size={18} /></button>
      {visualSlides.map((s, n) => <button type="button" key={s.id} aria-label={"Show " + s.label} className={"cvs-dot" + (n === i ? " on" : "")} onClick={() => setSlide([n, n > i ? 1 : -1])} />)}
      <button type="button" aria-label="Next banner" onClick={() => go(1)}><ChevronRight size={18} /></button>
    </div>
  </div>;
}

/* ---------- RIGHT: form ---------- */
const fields = [
  { name: "name", label: "Full Name", placeholder: "Enter your full name", Icon: User, type: "text", autoComplete: "name" },
  { name: "phone", label: "Phone Number", placeholder: "Enter your phone number", Icon: Phone, type: "tel", autoComplete: "tel", inputMode: "tel" },
  { name: "email", label: "Email Address", placeholder: "Enter your email address", Icon: Mail, type: "email", autoComplete: "email" },
  { name: "message", label: "Message", placeholder: "Write your message here...", Icon: MessageSquareText, textarea: true },
];
const empty = { name: "", phone: "", email: "", message: "", website: "" };

function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");
  const sending = useRef(false);

  function update(e) {
    const v = { ...values, [e.target.name]: e.target.value };
    setValues(v);
    if (touched[e.target.name]) setErrors(validate(v));
    if (status === "error") setStatus("idle");
  }
  function blur(e) {
    setTouched(t => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  }
  async function submit(e) {
    e.preventDefault();
    if (sending.current) return; // block double submits
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, phone: true, email: true, message: true });
    if (Object.keys(errs).length) {
      document.getElementById("cf-" + Object.keys(errs)[0])?.focus();
      return;
    }
    if (values.website) { setStatus("success"); return; } // honeypot: silently drop bots
    sending.current = true;
    setStatus("sending");
    setServerError("");
    try {
      await sendMessage(values);
      setStatus("success");
      setValues(empty);
      setTouched({});
    } catch (err) {
      setServerError(err.message);
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return <motion.div className="cf-panel" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
    <div className="cf-border" aria-hidden="true" />
    <h3 className="cf-title">Let's <span>Connect</span></h3>
    <p className="cf-sub">Have a project, opportunity or question? Let's connect!</p>

    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div key="ok" className="cf-success" role="status" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
          <CheckCircle2 size={54} />
          <h4>Message sent!</h4>
          <p>Thank you for reaching out. I'll get back to you soon.</p>
          <button type="button" className="cf-btn cf-btn-ghost" onClick={() => setStatus("idle")}>Send another message</button>
        </motion.div>
      ) : (
        <motion.form key="form" className="cf-form" noValidate onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          {fields.map(({ name, label, placeholder, Icon, textarea, ...rest }, i) => {
            const err = touched[name] && errors[name];
            const Tag = textarea ? "textarea" : "input";
            return <motion.div className={"cf-field" + (err ? " has-error" : "") + (values[name] && !errors[name] ? " is-valid" : "")} key={name}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.08 }}>
              <span className="cf-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>
              <div className="cf-control">
                <label htmlFor={"cf-" + name}>{label} <em>*</em></label>
                <Tag id={"cf-" + name} name={name} placeholder={placeholder} value={values[name]} onChange={update} onBlur={blur}
                  disabled={status === "sending"} aria-invalid={!!err} aria-describedby={err ? "cf-err-" + name : undefined}
                  maxLength={textarea ? 3000 : 120} {...rest} />
                <AnimatePresence>{err && <motion.small id={"cf-err-" + name} className="cf-error" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{err}</motion.small>}</AnimatePresence>
              </div>
            </motion.div>;
          })}
          {/* honeypot field for spam bots, hidden from people */}
          <input className="cf-hp" type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update} aria-hidden="true" />

          <AnimatePresence>{status === "error" &&
            <motion.div className="cf-alert" role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
              <AlertCircle size={18} /> <span>{serverError}</span>
            </motion.div>}
          </AnimatePresence>

          <button className="cf-btn" type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
            {status === "sending" ? <><Loader2 className="cf-spin" size={20} /> Sending...</> : <><Send size={20} /> Send Message <ArrowRight size={18} /></>}
          </button>
          <a className="cf-insta" href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={16} /> or follow @tech_pooja_ai</a>
        </motion.form>
      )}
    </AnimatePresence>
  </motion.div>;
}

export default function ContactSection() {
  return <section className="contact3d" id="contact">
    <div className="c3-grid-bg" aria-hidden="true" />
    <motion.header className="c3-head" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
      <span className="c3-brand"><span className="c3-chip">AI</span> Tech Pooja <i>AI</i></span>
      <h2>Contact <span>Me</span></h2>
      <p>Have a project, opportunity or question? Let's connect!</p>
      <span className="c3-line" />
    </motion.header>
    <div className="c3-layout">
      <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1 }}>
        <ContactVisual />
      </motion.div>
      <ContactForm />
    </div>
  </section>;
}
