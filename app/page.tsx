"use client";

import { useState } from "react";
import CyberCore3D from "@/components/CyberCore3D";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import SpotlightCard from "@/components/SpotlightCard";
import MatrixRain from "@/components/MatrixRain";
import ASCIIText from "@/components/ASCIIText";
import { motion, useScroll, useSpring } from "motion/react";
import {
  Terminal as TerminalIcon,
  Cpu,
  Code2,
  Sparkles,
  ArrowUpRight,
  Layers,
} from "lucide-react";

const LAB_PROJECTS = [
  {
    badge: "AI_PIPELINE",
    title: "Automated Shorts Engine",
    description:
      "End-to-end 9:16 vertical video generator combining Whisper transcription, neural TTS narration, and automated FFmpeg rendering.",
    tags: ["Python", "Whisper", "FFmpeg"],
    link: "https://github.com/atttitudeguy1325-art",
  },
  {
    badge: "WEBGL_3D",
    title: "Cyber Matrix Portfolio",
    description:
      "Interactive dark-mode developer portfolio featuring WebGL ASCII shaders, a cursor-tracking 3D wireframe core, and an interactive CLI.",
    tags: ["Next.js", "Three.js", "Tailwind"],
    link: "https://github.com/atttitudeguy1325-art",
  },
  {
    badge: "CSE_CORE",
    title: "DSA & Algorithm Lab",
    description:
      "Clean implementations and visual benchmarks of core data structures, sorting routines, and graph traversal algorithms.",
    tags: ["C++", "TypeScript", "Algorithms"],
    link: "https://github.com/atttitudeguy1325-art",
  },
];

const TECH_STACK = [
  { name: "C / C++", role: "Core Programming & DSA" },
  { name: "Python", role: "AI & Media Automation" },
  { name: "TypeScript", role: "Type-Safe Web Apps" },
  { name: "Next.js & React", role: "Full-Stack Frontend" },
  { name: "Three.js / WebGL", role: "Interactive 3D Graphics" },
  { name: "Tailwind CSS", role: "Cyber UI Architecture" },
  { name: "Git & GitHub", role: "Version Control" },
  { name: "Linux & CLI", role: "System Environments" },
];

export default function Portfolio() {
  const [matrixBoost, setMatrixBoost] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const handleTriggerMatrix = () => {
    setMatrixBoost(true);
    setTimeout(() => setMatrixBoost(false), 6000);
  };

  return (
    <main className="relative min-h-screen bg-[#020605] font-mono text-emerald-50 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background Matrix Digital Rain */}
      <MatrixRain boost={matrixBoost} />

      {/* Top Scroll-Linked Cyber Telemetry Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-emerald-500 via-emerald-300 to-teal-400 shadow-[0_0_12px_rgba(16,185,129,0.9)]"
      />

      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 border-b border-emerald-500/15 bg-[#030706]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-bold tracking-wider text-emerald-400"
          >
            <TerminalIcon className="h-4 w-4" />
            <span>ANISH.DEV</span>
          </a>

          <div className="flex items-center gap-6 text-xs text-emerald-200/70">
            <a href="#about" className="hidden transition hover:text-emerald-400 sm:inline">
              // ABOUT
            </a>
            <a href="#lab" className="hidden transition hover:text-emerald-400 sm:inline">
              // LAB_PROJECTS
            </a>
            <a href="#stack" className="hidden transition hover:text-emerald-400 sm:inline">
              // STACK
            </a>
            <a
              href="https://github.com/atttitudeguy1325-art"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 text-emerald-300 transition hover:bg-emerald-500/20"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pt-14 pb-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.16),transparent_70%)]" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs text-emerald-300 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            <span>SYSTEM ONLINE // CSE UNDERGRADUATE</span>
          </div>

          {/* 3D ASCII Header */}
          <div className="relative mx-auto h-[150px] w-full max-w-3xl sm:h-[190px]">
            <ASCIIText text="ANISH.DEV" enableWaves={true} asciiFontSize={7} />
          </div>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-emerald-100/75 sm:text-base">
            Computer Science &amp; Engineering student crafting interactive 3D web interfaces, full-stack applications, and automated AI media workflows.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#lab"
              className="rounded-lg bg-emerald-500 px-6 py-3 text-xs font-bold tracking-wider text-slate-950 uppercase shadow-[0_0_25px_rgba(16,185,129,0.45)] transition hover:bg-emerald-400"
            >
              Initialize Lab_Projects
            </a>
            <a
              href="https://github.com/atttitudeguy1325-art"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-emerald-500/35 bg-emerald-950/40 px-6 py-3 text-xs font-semibold tracking-wider text-emerald-200 uppercase backdrop-blur-sm transition hover:border-emerald-400 hover:bg-emerald-500/15"
            >
              Inspect Source // GitHub
            </a>
          </div>
        </motion.div>
      </section>

      {/* About, Interactive CLI & 3D Matrix Cyber-Core Section */}
      <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Column: About & Playable CLI */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="text-xs tracking-widest text-emerald-400 uppercase">
              // 01. SYSTEM_PROFILE &amp; INTERACTIVE_CLI
            </div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Engineering interactive software &amp; 3D web systems.
            </h2>
            <p className="text-sm leading-relaxed text-emerald-100/75 sm:text-base">
              I&apos;m <span className="font-semibold text-emerald-300">Anish Siddharth</span>, a CSE student focused on turning core computer science fundamentals into fast, tactile web experiences and open-source automation tools.
            </p>

            {/* Playable Command-Line Interface */}
            <InteractiveTerminal onTriggerMatrix={handleTriggerMatrix} />
          </motion.div>

          {/* Right Column: Interactive 3D Matrix Cyber-Core */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <CyberCore3D />
          </motion.div>
        </div>
      </section>

      {/* Lab Projects Section with 3D Spotlight Cards */}
      <section id="lab" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-widest text-emerald-400 uppercase">
              <Code2 className="h-4 w-4" />
              <span>// 02. LAB_PROJECTS</span>
            </div>
            <h2 className="mt-2 text-3xl font-bold text-white">Active Builds &amp; Modules</h2>
          </div>
          <p className="text-xs text-emerald-300/60">Hover cards to engage 3D spotlight telemetry</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {LAB_PROJECTS.map((project) => (
            <SpotlightCard
              key={project.title}
              className="flex h-full flex-col justify-between rounded-2xl border border-emerald-500/25 bg-[#040a08]/90 p-6 backdrop-blur-md transition-colors hover:border-emerald-400/60"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-emerald-300">
                    {project.badge}
                  </span>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-2 text-emerald-300 transition hover:bg-emerald-500/25 hover:text-white"
                    aria-label={project.title}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                <p className="mt-2.5 text-xs leading-relaxed text-emerald-100/70">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-emerald-500/20 bg-emerald-950/40 px-2.5 py-1 text-[11px] text-emerald-300/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="stack" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-center gap-2 text-xs tracking-widest text-emerald-400 uppercase">
          <Layers className="h-4 w-4" />
          <span>// 03. SYSTEM_STACK</span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {TECH_STACK.map((item) => (
            <div
              key={item.name}
              className="group rounded-xl border border-emerald-500/20 bg-[#040a08]/85 p-5 backdrop-blur-sm transition hover:border-emerald-400/50 hover:bg-emerald-950/30"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white group-hover:text-emerald-300">
                  {item.name}
                </span>
                <Cpu className="h-3.5 w-3.5 text-emerald-500/50 group-hover:text-emerald-400" />
              </div>
              <p className="mt-1.5 text-xs text-emerald-200/60">{item.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-emerald-500/15 py-10 text-center text-xs text-emerald-300/50">
        <p>// ANISH SIDDHARTH • BUILT WITH NEXT.JS, THREE.JS &amp; TAILWIND CSS</p>
      </footer>
    </main>
  );
}