import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "motion/react";
import {
  FileText, FileType, StickyNote, Youtube, Mic, Link2, Sparkles, Brain,
  Calendar, Video, Megaphone, Wand2, BarChart3, Users, Zap, ArrowRight,
  Check, Linkedin, Twitter, Instagram, Facebook, ArrowUpRight, Play, Plus,
  TrendingUp, Quote, ChevronRight,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShareOn — The AI Operating System for Personal Branding" },
      { name: "description", content: "Transform your knowledge into content, videos, and growth. ShareOn learns your voice and publishes everywhere — automatically." },
      { property: "og:title", content: "ShareOn — AI OS for Personal Branding" },
      { property: "og:description", content: "Knowledge in. Content, videos, and audience out. Powered by the ShareOn Brain." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip text-foreground">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Transformation />
        <BrainSection />
        <Journey />
        <LiveProduct />
        <BrandScore />
        <Stories />
        <Pricing />
        <Footer />
      </main>
    </div>
  );
}

/* ---------------- NAV ---------------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}>
      <div className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${scrolled ? "glass aurora-ring" : ""}`}>
        <a href="#top" className="flex items-center gap-2">
          <BrainMark className="h-7 w-7" />
          <span className="text-[15px] font-semibold tracking-tight">ShareOn</span>
        </a>
        <nav className="hidden items-center gap-7 text-[13px] text-muted-foreground md:flex">
          <a className="hover:text-foreground transition" href="#brain">The Brain</a>
          <a className="hover:text-foreground transition" href="#journey">How it works</a>
          <a className="hover:text-foreground transition" href="#score">Brand Score</a>
          <a className="hover:text-foreground transition" href="#pricing">Pricing</a>
        </nav>
        <div className="flex items-center gap-2">
          <button className="hidden text-[13px] text-muted-foreground hover:text-foreground sm:block">Sign in</button>
          <button className="rounded-full bg-foreground px-4 py-1.5 text-[13px] font-medium text-background transition hover:opacity-90">
            Start free
          </button>
        </div>
      </div>
    </header>
  );
}

function BrainMark({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,oklch(0.82_0.16_210),oklch(0.62_0.22_290)_55%,oklch(0.82_0.13_330))]" />
      <div className="absolute inset-[2px] rounded-full bg-background/70 backdrop-blur" />
      <div className="absolute inset-0 animate-[pulse-glow_3s_ease-in-out_infinite] rounded-full" style={{ boxShadow: "0 0 18px oklch(0.82 0.16 210 / 0.6)" }} />
    </div>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-24 sm:pt-44 sm:pb-32">
      <AuroraBackdrop />
      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mx-auto inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[12px] text-muted-foreground"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
          Introducing the ShareOn Brain™
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-balance text-5xl font-semibold tracking-[-0.04em] sm:text-7xl"
        >
          The operating system for{" "}
          <span className="text-aurora">personal branding</span>.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-muted-foreground"
        >
          Upload your knowledge. ShareOn learns your voice and turns it into posts, threads, blogs, newsletters, and AI videos — published everywhere you grow.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex items-center justify-center gap-3"
        >
          <button className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90">
            Train your Brain
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </button>
          <button className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-medium">
            <Play className="h-3.5 w-3.5 fill-current" /> Watch the film
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.4 }}
          className="relative mx-auto mt-20 max-w-4xl"
        >
          <HeroBrainViz />
        </motion.div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground/70">
          <span>Founders</span><span>·</span><span>Coaches</span><span>·</span>
          <span>Consultants</span><span>·</span><span>Agencies</span><span>·</span>
          <span>Educators</span><span>·</span><span>Creators</span>
        </div>
      </div>
    </section>
  );
}

function AuroraBackdrop() {
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] opacity-80"
        style={{ background: "radial-gradient(60% 50% at 50% 0%, oklch(0.55 0.18 290 / 0.5), transparent 70%)" }}/>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -z-10 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.82 0.16 210 / 0.6), transparent)" }}/>
    </>
  );
}

function HeroBrainViz() {
  return (
    <div className="relative aspect-[16/10] w-full rounded-3xl glass aurora-ring p-6 overflow-hidden">
      <div className="absolute inset-0 opacity-50"
        style={{ background: "radial-gradient(circle at 50% 55%, oklch(0.45 0.2 290 / 0.6), transparent 60%)" }} />
      {/* grid */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden>
        <defs>
          <pattern id="g" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#g)" />
      </svg>

      {/* Orbiting nodes */}
      <div className="absolute inset-0 grid place-items-center">
        <Brain3D />
      </div>

      {/* corner UI chips */}
      <div className="absolute left-5 top-5 glass rounded-xl px-3 py-2 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2"><FileText className="h-3.5 w-3.5 text-primary"/> deep-work.pdf · indexed</div>
      </div>
      <div className="absolute right-5 top-5 glass rounded-xl px-3 py-2 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2"><Linkedin className="h-3.5 w-3.5 text-primary"/> Posted · 4.2k impressions</div>
      </div>
      <div className="absolute bottom-5 left-5 glass rounded-xl px-3 py-2 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2"><Video className="h-3.5 w-3.5 text-accent"/> Avatar video · rendering</div>
      </div>
      <div className="absolute bottom-5 right-5 glass rounded-xl px-3 py-2 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2"><TrendingUp className="h-3.5 w-3.5 text-accent"/> Authority +18 this week</div>
      </div>
    </div>
  );
}

function Brain3D({ size = 260 }: { size?: number }) {
  // animated brain centerpiece
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* outer rings */}
      <div className="absolute inset-0 rounded-full border border-white/10 animate-[aurora-spin_28s_linear_infinite]"
        style={{ boxShadow: "inset 0 0 60px oklch(0.82 0.16 210 / 0.2)" }}/>
      <div className="absolute inset-4 rounded-full border border-white/10 animate-[aurora-spin_18s_linear_infinite_reverse]" />
      <div className="absolute inset-10 rounded-full border border-white/10 animate-[aurora-spin_12s_linear_infinite]" />

      {/* core */}
      <div className="absolute inset-[28%] rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 30%, oklch(0.95 0.05 210), oklch(0.62 0.22 290) 45%, oklch(0.82 0.13 330) 90%)",
          boxShadow: "0 0 80px oklch(0.62 0.22 290 / 0.7), inset 0 0 30px oklch(1 0 0 / 0.3)",
        }}/>
      <div className="absolute inset-[28%] rounded-full mix-blend-overlay animate-[pulse-glow_4s_ease-in-out_infinite]"
        style={{ background: "radial-gradient(circle, white, transparent 60%)" }}/>

      {/* orbiting nodes */}
      {[
        { icon: FileText, angle: 0, color: "oklch(0.82 0.16 210)" },
        { icon: Youtube, angle: 60, color: "oklch(0.82 0.13 330)" },
        { icon: Mic, angle: 120, color: "oklch(0.82 0.16 210)" },
        { icon: StickyNote, angle: 180, color: "oklch(0.82 0.13 330)" },
        { icon: Link2, angle: 240, color: "oklch(0.82 0.16 210)" },
        { icon: FileType, angle: 300, color: "oklch(0.82 0.13 330)" },
      ].map((n, i) => {
        const r = size * 0.46;
        const rad = (n.angle * Math.PI) / 180;
        const x = Math.cos(rad) * r;
        const y = Math.sin(rad) * r;
        const Icon = n.icon;
        return (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ x, y }}
            animate={{ y: [y - 4, y + 4, y - 4] }}
            transition={{ duration: 4 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="grid h-9 w-9 place-items-center rounded-xl glass aurora-ring">
              <Icon className="h-4 w-4" style={{ color: n.color }} />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ---------------- PROBLEM ---------------- */
function Problem() {
  return (
    <Section eyebrow="The gap" id="problem">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Most experts have knowledge.
            <br/>
            <span className="text-muted-foreground">Few have distribution.</span>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            You've spent years collecting research, drafts, notes, and frameworks. The world never sees most of it. ShareOn turns the archive in your head — and your hard drive — into a daily presence.
          </p>
        </div>
        <PaperStack />
      </div>
    </Section>
  );
}

function PaperStack() {
  const items = [
    { name: "deep-work-frameworks.pdf", tag: "PDF", w: "94%" },
    { name: "Q3-leadership-memo.docx", tag: "DOCX", w: "86%" },
    { name: "thoughts-on-ai-2026.md", tag: "NOTE", w: "78%" },
    { name: "interview-paul-graham.mp3", tag: "AUDIO", w: "70%" },
    { name: "talk-stanford.mp4", tag: "VIDEO", w: "62%" },
  ];
  return (
    <div className="relative h-[380px]">
      {items.map((it, i) => (
        <motion.div
          key={it.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="absolute left-1/2 glass aurora-ring rounded-2xl p-4 -translate-x-1/2"
          style={{ top: i * 46, width: it.w, zIndex: items.length - i, transform: `translateX(-50%) rotate(${(i - 2) * 1.2}deg)` }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-background/60">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-[13px] font-medium">{it.name}</div>
                <div className="text-[11px] text-muted-foreground">{it.tag} · never published</div>
              </div>
            </div>
            <div className="text-[11px] text-muted-foreground/70">unseen</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------------- TRANSFORMATION ---------------- */
function Transformation() {
  const outputs = [
    { icon: Linkedin, label: "LinkedIn post", meta: "1,240 words · ready" },
    { icon: Twitter, label: "X thread", meta: "9 tweets · drafted" },
    { icon: FileText, label: "Blog article", meta: "1,800 words · SEO-tuned" },
    { icon: Megaphone, label: "Newsletter", meta: "Friday issue · queued" },
    { icon: Youtube, label: "YouTube script", meta: "7 min · scene by scene" },
    { icon: Video, label: "AI avatar video", meta: "60s · rendering" },
  ];
  return (
    <Section eyebrow="One input · infinite output" id="transform">
      <h2 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
        Drop one PDF. <span className="text-aurora">Walk away with a week of content.</span>
      </h2>
      <div className="mt-14 grid items-center gap-8 lg:grid-cols-[360px_1fr]">
        {/* input */}
        <div className="relative">
          <div className="glass aurora-ring rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-background/60">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-medium">first-principles.pdf</div>
                <div className="text-[12px] text-muted-foreground">42 pages · just uploaded</div>
              </div>
            </div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-background/60">
              <motion.div
                initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, var(--aurora-cyan), var(--aurora-magenta))" }}
              />
            </div>
            <div className="mt-2 text-[11px] text-muted-foreground">Indexing · embedding · learning voice</div>
          </div>
        </div>

        {/* outputs */}
        <div className="relative">
          <FlowLines />
          <div className="relative grid gap-3 sm:grid-cols-2">
            {outputs.map((o, i) => (
              <motion.div
                key={o.label}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="glass rounded-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-background/60">
                    <o.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-[13px] font-medium">{o.label}</div>
                    <div className="text-[11px] text-muted-foreground">{o.meta}</div>
                  </div>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function FlowLines() {
  return (
    <svg className="pointer-events-none absolute -left-32 top-1/2 hidden h-40 w-32 -translate-y-1/2 lg:block" viewBox="0 0 120 160" fill="none">
      {[20, 50, 80, 110, 140].map((y, i) => (
        <motion.path
          key={y}
          d={`M0 80 C 40 80, 60 ${y}, 120 ${y}`}
          stroke="url(#flow)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: i * 0.1 }}
        />
      ))}
      <defs>
        <linearGradient id="flow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="oklch(0.82 0.16 210)" />
          <stop offset="100%" stopColor="oklch(0.82 0.13 330)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ---------------- BRAIN SECTION ---------------- */
function BrainSection() {
  const sources = [
    { icon: FileText, label: "PDFs" },
    { icon: FileType, label: "Documents" },
    { icon: Youtube, label: "YouTube" },
    { icon: Mic, label: "Voice notes" },
    { icon: StickyNote, label: "Research" },
  ];
  const engines = [
    { icon: Sparkles, label: "Content engine" },
    { icon: Video, label: "Video engine" },
    { icon: Wand2, label: "Voice engine" },
    { icon: Megaphone, label: "Publishing engine" },
  ];
  return (
    <Section eyebrow="ShareOn Brain™" id="brain" pad="lg">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
          A living intelligence,
          <br/>
          <span className="text-aurora">trained on you</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          The Brain learns your knowledge, your audience, and the way you write. Every piece of content that leaves ShareOn sounds unmistakably like you.
        </p>
      </div>

      <div className="relative mx-auto mt-20 grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
        {/* sources */}
        <div className="space-y-3">
          {sources.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-xl px-4 py-3 flex items-center gap-3">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-background/60">
                <s.icon className="h-4 w-4 text-primary" />
              </div>
              <span className="text-sm">{s.label}</span>
              <span className="ml-auto text-[11px] text-muted-foreground">streaming</span>
            </motion.div>
          ))}
        </div>

        {/* brain core */}
        <div className="relative grid place-items-center py-6">
          <Brain3D size={320} />
        </div>

        {/* engines */}
        <div className="space-y-3">
          {engines.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="text-[11px] text-muted-foreground">live</span>
              <span className="ml-auto text-sm">{s.label}</span>
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-background/60">
                <s.icon className="h-4 w-4 text-accent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- JOURNEY ---------------- */
function Journey() {
  const steps = [
    { n: "01", t: "Upload knowledge", d: "Drag in PDFs, docs, notes, YouTube links, voice memos. The Brain indexes everything in minutes.", icon: FileText },
    { n: "02", t: "Train brand voice", d: "ShareOn analyzes your writing to build a tone profile — your cadence, your phrases, your taste.", icon: Wand2 },
    { n: "03", t: "Generate content", d: "Posts, threads, essays, newsletters — written in your voice, grounded in your expertise.", icon: Sparkles },
    { n: "04", t: "Create videos", d: "Documents become scripts, scripts become AI avatar videos, ready to ship.", icon: Video },
    { n: "05", t: "Publish everywhere", d: "LinkedIn, X, YouTube, TikTok, Instagram, Facebook — one calendar, one click.", icon: Megaphone },
    { n: "06", t: "Track growth", d: "Authority score, reach, engagement, and AI recommendations on what to ship next.", icon: BarChart3 },
  ];
  return (
    <Section eyebrow="The journey" id="journey">
      <div className="flex items-end justify-between gap-6">
        <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Six steps from <span className="text-aurora">archive</span> to <span className="text-aurora">audience</span>.
        </h2>
        <div className="hidden text-[12px] text-muted-foreground sm:block">scroll →</div>
      </div>
      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <motion.div key={s.n}
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.06 }}
            className="group relative bg-background p-7 transition hover:bg-card">
            <div className="flex items-start justify-between">
              <span className="text-[11px] tracking-[0.2em] text-muted-foreground">{s.n}</span>
              <s.icon className="h-4 w-4 text-primary opacity-70 transition group-hover:opacity-100" />
            </div>
            <h3 className="mt-8 text-[22px] font-medium tracking-tight">{s.t}</h3>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{s.d}</p>
            <div className="mt-8 h-px w-12 bg-gradient-to-r from-primary to-accent opacity-60 transition group-hover:w-24" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- LIVE PRODUCT ---------------- */
function LiveProduct() {
  return (
    <Section eyebrow="Live product" id="live" pad="lg">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
          A command center that <span className="text-aurora">never sleeps</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          Watch your knowledge become a calendar. Watch the calendar become a following.
        </p>
      </div>
      <div className="mt-16">
        <CommandCenterMock />
      </div>
    </Section>
  );
}

function CommandCenterMock() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2200);
    return () => clearInterval(id);
  }, []);
  const drafts = [
    "How to think in first principles — a 9-tweet thread",
    "The 80/20 of building a personal brand in 2026",
    "Why distribution is the new moat",
    "Notes from a week of deep work",
  ];
  const visible = drafts.slice(0, (tick % drafts.length) + 1);

  return (
    <div className="relative rounded-3xl glass aurora-ring overflow-hidden">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70"/>
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70"/>
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/70"/>
        <div className="ml-4 text-[11px] text-muted-foreground">shareon.app / command-center</div>
      </div>

      <div className="grid gap-px bg-border lg:grid-cols-[260px_1fr_300px]">
        {/* left: knowledge */}
        <div className="bg-background/60 p-4">
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Knowledge</div>
          <div className="mt-3 space-y-2">
            {["first-principles.pdf","leadership-memo.docx","ai-2026.md","stanford-talk.mp4"].map((f) => (
              <div key={f} className="flex items-center gap-2 rounded-lg bg-card/60 px-2.5 py-2 text-[12px]">
                <FileText className="h-3.5 w-3.5 text-primary"/>
                <span className="truncate">{f}</span>
              </div>
            ))}
            <button className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-border py-2 text-[12px] text-muted-foreground hover:text-foreground">
              <Plus className="h-3.5 w-3.5"/> Add source
            </button>
          </div>
        </div>

        {/* center: brain + drafts */}
        <div className="relative bg-background/80 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">ShareOn Brain</div>
              <div className="mt-1 text-sm">Drafting in your voice…</div>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary"/> active
            </div>
          </div>
          <div className="my-6 grid place-items-center">
            <Brain3D size={160}/>
          </div>
          <div className="space-y-2">
            <AnimatePresence initial={false}>
              {visible.map((d) => (
                <motion.div key={d}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="rounded-lg bg-card/60 px-3 py-2 text-[12.5px]">
                  <span className="text-muted-foreground">drafted ·</span> {d}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* right: publishing + analytics */}
        <div className="bg-background/60 p-4">
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Channels</div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[Linkedin, Twitter, Youtube, Instagram, Facebook, Megaphone].map((I, i) => (
              <div key={i} className="grid aspect-square place-items-center rounded-lg bg-card/60">
                <I className="h-4 w-4 text-primary"/>
              </div>
            ))}
          </div>
          <div className="mt-5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">This week</div>
          <Mini metric="Reach" v="184.2k" delta="+42%"/>
          <Mini metric="Engagement" v="9.1k" delta="+28%"/>
          <Mini metric="Followers" v="+1,204" delta="+12%"/>
        </div>
      </div>
    </div>
  );
}

function Mini({ metric, v, delta }: { metric: string; v: string; delta: string }) {
  return (
    <div className="mt-2 flex items-end justify-between rounded-lg bg-card/60 px-3 py-2">
      <div>
        <div className="text-[10.5px] text-muted-foreground">{metric}</div>
        <div className="text-sm font-medium">{v}</div>
      </div>
      <div className="text-[11px] text-primary">{delta}</div>
    </div>
  );
}

/* ---------------- BRAND SCORE ---------------- */
function BrandScore() {
  return (
    <Section eyebrow="Brand Authority Score™" id="score">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            One number that measures <span className="text-aurora">your gravity</span>.
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            A single, honest score from 0 to 100 — calculated from consistency, reach, engagement, and content quality. The Brain tells you exactly what to ship next to move it.
          </p>
          <div className="mt-8 space-y-3">
            {[
              { l: "Consistency", v: 92 },
              { l: "Engagement quality", v: 78 },
              { l: "Reach velocity", v: 84 },
              { l: "Voice clarity", v: 88 },
            ].map((f, i) => (
              <motion.div key={f.l}
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}>
                <div className="mb-1 flex justify-between text-[12px] text-muted-foreground">
                  <span>{f.l}</span><span>{f.v}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-card">
                  <motion.div className="h-full" style={{ background: "linear-gradient(90deg, var(--aurora-cyan), var(--aurora-magenta))" }}
                    initial={{ width: 0 }} whileInView={{ width: `${f.v}%` }} viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut", delay: 0.1 + i * 0.08 }}/>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative">
          <ScoreDial value={86}/>
        </div>
      </div>
    </Section>
  );
}

function ScoreDial({ value }: { value: number }) {
  const r = 110, c = 2 * Math.PI * r;
  const offset = c - (c * value) / 100;
  return (
    <div className="relative mx-auto grid h-[340px] w-[340px] place-items-center">
      <svg className="-rotate-90" width="320" height="320">
        <defs>
          <linearGradient id="dial" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.82 0.16 210)"/>
            <stop offset="100%" stopColor="oklch(0.82 0.13 330)"/>
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r={r} stroke="oklch(0.28 0.06 270 / 0.7)" strokeWidth="14" fill="none"/>
        <motion.circle cx="160" cy="160" r={r} stroke="url(#dial)" strokeWidth="14" fill="none" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          style={{ filter: "drop-shadow(0 0 12px oklch(0.82 0.16 210 / 0.6))" }}/>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Authority</div>
          <div className="mt-1 text-7xl font-semibold tracking-tight">{value}</div>
          <div className="mt-1 text-[12px] text-primary">+12 this month · top 6%</div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STORIES ---------------- */
function Stories() {
  const stories = [
    { name: "Maya Chen", role: "Founder, Loop AI", before: "2 posts/mo", after: "30 posts/mo", lift: "10×", quote: "ShareOn turned a folder of memos into a daily presence. We closed 3 enterprise deals from inbound in a quarter." },
    { name: "David Okafor", role: "Executive coach", before: "Sporadic", after: "Daily", lift: "4×", quote: "It writes like me — clearer. My waitlist has tripled and I haven't touched my CMS in months." },
    { name: "Priya Raman", role: "Researcher", before: "PDFs in Drive", after: "Newsletter + threads", lift: "8.2k subs", quote: "My research finally has an audience. The Brain knows my arguments better than my interns." },
  ];
  return (
    <Section eyebrow="Operators using ShareOn" id="stories">
      <h2 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
        Quiet experts. <span className="text-aurora">Loud results.</span>
      </h2>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {stories.map((s, i) => (
          <motion.div key={s.name}
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-2xl p-6">
            <Quote className="h-5 w-5 text-primary" />
            <p className="mt-4 text-[14.5px] leading-relaxed text-foreground/90">"{s.quote}"</p>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
              <div>
                <div className="text-sm font-medium">{s.name}</div>
                <div className="text-[12px] text-muted-foreground">{s.role}</div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-muted-foreground">{s.before} → {s.after}</div>
                <div className="text-aurora text-lg font-semibold">{s.lift}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- PRICING ---------------- */
function Pricing() {
  const [yearly, setYearly] = useState(true);
  const plans = [
    { name: "Spark", desc: "For starter creators finding their voice.", m: 19, y: 15, features: ["1 Brain", "60 AI posts / month", "5 AI videos / month", "2 channels", "Content calendar"] },
    { name: "Creator", desc: "For growing personal brands.", m: 49, y: 39, features: ["3 Brains", "Unlimited AI posts", "30 AI videos / month", "All channels", "Brand voice training", "Authority Score™"], featured: true },
    { name: "Pro", desc: "For power creators and small teams.", m: 129, y: 99, features: ["Unlimited Brains", "Avatar Studio Pro", "Team collaboration", "Approval workflow", "API + integrations", "Priority models"] },
  ];
  return (
    <Section eyebrow="Pricing" id="pricing" pad="lg">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
          Plans for every <span className="text-aurora">stage of presence</span>.
        </h2>
        <div className="mt-8 inline-flex rounded-full glass p-1 text-sm">
          <button onClick={() => setYearly(false)} className={`rounded-full px-4 py-1.5 transition ${!yearly ? "bg-foreground text-background" : "text-muted-foreground"}`}>Monthly</button>
          <button onClick={() => setYearly(true)} className={`rounded-full px-4 py-1.5 transition ${yearly ? "bg-foreground text-background" : "text-muted-foreground"}`}>
            Yearly <span className="ml-1 text-[11px] text-primary">−20%</span>
          </button>
        </div>
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {plans.map((p) => {
          const price = yearly ? p.y : p.m;
          return (
            <div key={p.name}
              className={`relative rounded-3xl p-7 ${p.featured ? "aurora-ring bg-card" : "glass"}`}>
              {p.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-foreground px-3 py-0.5 text-[11px] font-medium text-background">
                  Most popular
                </div>
              )}
              <div className="text-sm font-medium">{p.name}</div>
              <div className="mt-1 text-[13px] text-muted-foreground">{p.desc}</div>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-semibold tracking-tight">${price}</span>
                <span className="text-[13px] text-muted-foreground">/mo</span>
              </div>
              <div className="text-[11px] text-muted-foreground">{yearly ? "billed yearly" : "billed monthly"}</div>
              <button className={`mt-6 w-full rounded-full px-4 py-2.5 text-sm font-medium transition ${p.featured ? "bg-foreground text-background hover:opacity-90" : "glass hover:bg-card"}`}>
                Start with {p.name}
              </button>
              <ul className="mt-7 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13.5px] text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary"/>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <BrainMark className="h-7 w-7"/>
              <span className="text-[15px] font-semibold tracking-tight">ShareOn</span>
            </div>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
              The operating system for personal branding. Your knowledge, distributed.
            </p>
          </div>
          {[
            { t: "Product", l: ["The Brain","Content Engine","Avatar Studio","Publishing","Authority Score"] },
            { t: "Company", l: ["About","Manifesto","Careers","Press","Contact"] },
            { t: "Resources", l: ["Docs","Changelog","Community","Status","Security"] },
          ].map((c) => (
            <div key={c.t}>
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{c.t}</div>
              <ul className="mt-4 space-y-2">
                {c.l.map((x) => <li key={x}><a className="text-[13px] text-foreground/80 hover:text-foreground" href="#">{x}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-[12px] text-muted-foreground">
          <div>© 2026 ShareOn Labs. Knowledge into gravity.</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- SHARED ---------------- */
function Section({ id, eyebrow, children, pad = "md" }: { id?: string; eyebrow?: string; children: React.ReactNode; pad?: "md"|"lg" }) {
  return (
    <section id={id} className={`relative ${pad === "lg" ? "py-32 sm:py-40" : "py-24 sm:py-28"}`}>
      <div className="mx-auto max-w-6xl px-6">
        {eyebrow && (
          <div className="mb-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span className="h-1 w-1 rounded-full bg-primary"/>
            {eyebrow}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
