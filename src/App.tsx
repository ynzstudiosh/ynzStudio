import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Infinity, Sun, Moon, ArrowUpRight } from "lucide-react";
import Lenis from "lenis";
import { Footer } from "./components/footer/Footer";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Anatomy", href: "#anatomy" },
  { label: "About", href: "#about" },
];

const SERVICES = [
  {
    number: "01",
    title: "Product Design",
    description:
      "Interfaces, design systems, and interactive prototypes shaped for clarity, speed, and unmistakable craft.",
  },
  {
    number: "02",
    title: "AI-Native Engineering",
    description:
      "End-to-end LLM workflows, grounded retrieval, structured outputs, and streaming UX built for real users.",
  },
  {
    number: "03",
    title: "0 → 1 MVP Sprints",
    description:
      "From raw concept to shipped production software in weeks—complete with auth, data layer, and deployment.",
  },
];

const WORK = [
  {
    tag: "Research · AI Agents",
    title: "Autonomous Research Copilot",
    description:
      "Multi-step retrieval, citation verification, and live streaming synthesis engineered for high-volume analyst teams.",
    stack: ["Next.js", "LLM Evals", "Postgres"],
  },
  {
    tag: "Voice · Realtime",
    title: "Low-Latency Voice Concierge",
    description:
      "Sub-second WebRTC audio pipeline with deterministic tool calling, memory state, and automated CRM handoff.",
    stack: ["TypeScript", "WebRTC", "Edge"],
  },
  {
    tag: "Data · Analytics",
    title: "Natural-Language BI Workspace",
    description:
      "Conversational query engine turning raw warehouse events into verified charts, SQL, and executive briefs.",
    stack: ["React", "Streaming", "Vector DB"],
  },
];

const ANATOMY_LAYERS = [
  {
    step: "01",
    name: "Deterministic Core",
    detail:
      "Strict TypeScript contracts, schema validation at every boundary, and idempotent APIs that never fail silently.",
  },
  {
    step: "02",
    name: "Grounded Intelligence",
    detail:
      "Hybrid retrieval pipelines, structured JSON outputs, model fallback routing, and automated evals before every release.",
  },
  {
    step: "03",
    name: "Edge & State Sync",
    detail:
      "Optimistic UI, sub-100ms token streaming, rate limiting, and resilient background queues for heavy workloads.",
  },
  {
    step: "04",
    name: "Telemetry & Guardrails",
    detail:
      "End-to-end request tracing, latency budgets, token cost visibility, and zero-downtime production rollouts.",
  },
];

const serifStyle = {
  fontFamily: "'Instrument Serif', Georgia, serif",
  fontWeight: 400,
  fontStyle: "italic" as const,
};

const fadeUp = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className="min-h-screen bg-[#efe6d5] dark:bg-[#161310] text-[#1a1613] dark:text-[#efe6d5] antialiased selection:bg-[#1a1613] selection:text-[#efe6d5] dark:selection:bg-[#efe6d5] dark:selection:text-[#161310] transition-colors duration-300 flex flex-col">
      {/* Top Header Bar — borderless */}
      <header className="px-6 py-6 sm:px-10 sm:py-8 flex flex-wrap items-center justify-between gap-y-4">
        {/* Upper-left branding */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-sm"
          aria-label="ynzstudio home"
        >
          <Infinity className="w-6 h-6 text-[#1a1613] dark:text-[#efe6d5]" strokeWidth={2.2} />
          <span className="font-semibold text-lg sm:text-xl tracking-tight font-sans">
            ynzstudio
          </span>
        </a>

        {/* Center navigation links */}
        <nav
          aria-label="Primary navigation"
          className="order-3 md:order-2 w-full md:w-auto flex items-center justify-center gap-6 sm:gap-8 text-sm font-medium text-[#635747] dark:text-[#b0a08c]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#1a1613] dark:hover:text-[#efe6d5] transition-colors duration-200 tracking-tight"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Upper-right controls: Dark Mode Toggle + Book a Call */}
        <div className="order-2 md:order-3 flex items-center gap-3 sm:gap-4">
          <button
            onClick={toggleTheme}
            type="button"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#ded3bf] dark:border-[#2c251f] bg-[#f5ece0] dark:bg-[#1f1a15] flex items-center justify-center text-[#1a1613] dark:text-[#efe6d5] hover:border-[#1a1613]/30 dark:hover:border-[#efe6d5]/30 transition-all duration-200 cursor-pointer shadow-xs"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -45, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 45, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="w-4 h-4" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 45, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -45, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-4 h-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <a
            href="mailto:hello@ynz.studio?subject=Project%20Inquiry%20-%20ynzstudio"
            className="group inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-tight transition-all duration-200 bg-[#1a1613] text-[#efe6d5] hover:bg-black dark:bg-[#efe6d5] dark:text-[#161310] dark:hover:bg-white shadow-sm hover:shadow active:scale-[0.98]"
          >
            <span>Book a call</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="min-h-[calc(100vh-7rem)] flex items-center justify-center px-6 py-12 md:py-20">
          <motion.div
            key="hero"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.18,
                  delayChildren: 0.08,
                },
              },
            }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.12] tracking-tight text-[#1a1613] dark:text-[#efe6d5]"
              style={serifStyle}
            >
              Design. Build. Ship.
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl font-sans font-normal not-italic text-[#635747] dark:text-[#b0a08c] leading-relaxed max-w-2xl mx-auto"
            >
              An independent AI-native product studio led by{" "}
              <span className="text-[#1a1613] dark:text-[#efe6d5] font-medium">
                Mohd Kaif
              </span>
              —partnering with ambitious founders to turn raw ideas into fast, durable software.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="mailto:hello@ynz.studio?subject=Project%20Inquiry%20-%20ynzstudio"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium tracking-tight transition-all duration-200 bg-[#1a1613] text-[#efe6d5] hover:bg-black dark:bg-[#efe6d5] dark:text-[#161310] dark:hover:bg-white shadow-sm hover:shadow active:scale-[0.98]"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center px-5 py-3 rounded-full text-sm font-medium tracking-tight border border-[#ded3bf] dark:border-[#2c251f] text-[#1a1613] dark:text-[#efe6d5] hover:border-[#1a1613]/40 dark:hover:border-[#efe6d5]/40 transition-colors"
              >
                View work
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="scroll-mt-12 max-w-6xl mx-auto px-6 sm:px-10 py-20 sm:py-28"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#635747] dark:text-[#b0a08c] mb-3">
              Services
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#1a1613] dark:text-[#efe6d5]">
              From zero to{" "}
              <span style={serifStyle} className="text-4xl sm:text-5xl md:text-6xl">
                production.
              </span>
            </h2>
          </motion.div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
            {SERVICES.map((service) => (
              <motion.div
                key={service.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                className="rounded-2xl border border-[#ded3bf] dark:border-[#2c251f] bg-[#f5ece0]/70 dark:bg-[#1f1a15]/70 p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#1a1613]/25 dark:hover:border-[#efe6d5]/25"
              >
                <div>
                  <span
                    style={serifStyle}
                    className="text-2xl text-[#635747] dark:text-[#b0a08c]"
                  >
                    {service.number}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#1a1613] dark:text-[#efe6d5]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#635747] dark:text-[#b0a08c]">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Work Section */}
        <section
          id="work"
          className="scroll-mt-12 max-w-6xl mx-auto px-6 sm:px-10 py-20 sm:py-28"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#635747] dark:text-[#b0a08c] mb-3">
              Work
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#1a1613] dark:text-[#efe6d5]">
              Built to{" "}
              <span style={serifStyle} className="text-4xl sm:text-5xl md:text-6xl">
                ship,
              </span>{" "}
              built to scale.
            </h2>
          </motion.div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
            {WORK.map((project) => (
              <motion.article
                key={project.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                className="group rounded-2xl border border-[#ded3bf] dark:border-[#2c251f] bg-[#f5ece0]/70 dark:bg-[#1f1a15]/70 p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#1a1613]/25 dark:hover:border-[#efe6d5]/25"
              >
                <div>
                  <span className="text-xs font-medium tracking-wide text-[#635747] dark:text-[#b0a08c]">
                    {project.tag}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#1a1613] dark:text-[#efe6d5]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#635747] dark:text-[#b0a08c]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full text-xs border border-[#ded3bf] dark:border-[#2c251f] text-[#635747] dark:text-[#b0a08c]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* System Anatomy Section */}
        <section
          id="anatomy"
          className="scroll-mt-12 max-w-6xl mx-auto px-6 sm:px-10 py-20 sm:py-28"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="max-w-2xl"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#635747] dark:text-[#b0a08c] mb-3">
              System Anatomy
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#1a1613] dark:text-[#efe6d5]">
              How we engineer{" "}
              <span style={serifStyle} className="text-4xl sm:text-5xl md:text-6xl">
                production
              </span>{" "}
              systems.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#635747] dark:text-[#b0a08c] leading-relaxed">
              Every product ships on four foundational layers—built to hold up under real traffic, real users, and real edge cases.
            </p>
          </motion.div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
            {ANATOMY_LAYERS.map((layer) => (
              <motion.div
                key={layer.step}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                className="rounded-2xl border border-[#ded3bf] dark:border-[#2c251f] bg-[#f5ece0]/70 dark:bg-[#1f1a15]/70 p-7 sm:p-8 flex gap-5 items-start"
              >
                <span
                  style={serifStyle}
                  className="text-3xl sm:text-4xl leading-none text-[#635747] dark:text-[#b0a08c] shrink-0"
                >
                  {layer.step}
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#1a1613] dark:text-[#efe6d5]">
                    {layer.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#635747] dark:text-[#b0a08c]">
                    {layer.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="scroll-mt-12 max-w-6xl mx-auto px-6 sm:px-10 py-20 sm:py-28"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="rounded-3xl border border-[#ded3bf] dark:border-[#2c251f] bg-[#f5ece0]/70 dark:bg-[#1f1a15]/70 p-8 sm:p-12 md:p-16"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#635747] dark:text-[#b0a08c] mb-4">
              About
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl leading-[1.3] tracking-tight text-[#1a1613] dark:text-[#efe6d5] max-w-3xl">
              ynzstudio is an independent AI-native product studio led by{" "}
              <span style={serifStyle} className="text-3xl sm:text-4xl md:text-5xl">
                Mohd Kaif,
              </span>{" "}
              partnering with ambitious founders to turn raw ideas into fast, durable software.
            </h2>

            <div className="mt-10 pt-8 border-t border-[#ded3bf] dark:border-[#2c251f] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#635747] dark:text-[#b0a08c]">
                <span>Weeks, not quarters</span>
                <span>Senior-only execution</span>
                <span>Design + Engineering unified</span>
              </div>

              <a
                href="mailto:hello@ynz.studio?subject=Project%20Inquiry%20-%20ynzstudio"
                className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium tracking-tight transition-all duration-200 bg-[#1a1613] text-[#efe6d5] hover:bg-black dark:bg-[#efe6d5] dark:text-[#161310] dark:hover:bg-white shadow-sm self-start sm:self-auto"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Animated Baroque Footer */}
      <Footer />
    </div>
  );
}
