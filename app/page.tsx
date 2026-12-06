"use client";

import ASCIIText from "@/components/ASCIIText";
import { Terminal, TypingAnimation, AnimatedSpan } from "@/components/ui/terminal";
import { NeonGradientCard } from "@/components/ui/neon-gradient-card";
import { Terminal as TerminalIcon, Cpu, Code2, Sparkles, ArrowUpRight } from "lucide-react";

const STARTER_PROJECTS = [
  {
    status: "BUILDING NOW",
    title: "AI Viral Reels Automation",
    description:
      "Automated 9:16 short-form video pipeline powered by Whisper captions, TTS narration, and FFmpeg rendering.",
    tags: ["Python", "FFmpeg", "Whisper", "AI"],
    link: "https://github.com/atttitudeguy1325-art",
  },
  {
    status: "PROTOTYPE",
    title: "3D WebGL Cyber Portfolio",
    description:
      "Interactive developer portfolio built with Next.js, custom WebGL ASCII shaders, and 3D spatial UI components.",
    tags: ["Next.js", "Three.js", "Tailwind", "React Bits"],
    link: "https://github.com/atttitudeguy1325-art",
  },
  {
    status: "NEXT IN QUEUE",
    title: "CSE Algorithms Visualizer",
    description:
      "Interactive pathfinding and sorting visualizer built to master Data Structures & Algorithms in real time.",
    tags: ["C++", "TypeScript", "DSA"],
    link: "https://github.com/atttitudeguy1325-art",
  },
];

const CSE_SKILLS = [
  "C / C++",
  "Python",
  "JavaScript / TypeScript",
  "React & Next.js",
  "Tailwind CSS",
  "Data Structures & Algorithms",
  "Git & GitHub",
  "Linux & CLI",
];

export default function Portfolio() {
  return (
    <main className="min-h-screen font-mono text-emerald-50">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 border-b border-emerald-500/15 bg-[#030706]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-sm font-bold tracking-wider text-emerald-400">
            <TerminalIcon className="h-4 w-4" />
            <span>ANISH.DEV</span>
          </div>
          <div className="flex items-center gap-6 text-xs text-emerald-200/70">
            <a href="#about" className="transition hover:text-emerald-400">
              // ABOUT
            </a>
            <a href="#lab" className="transition hover:text-emerald-400">
              // LAB_PROJECTS
            </a>
            <a href="#stack" className="transition hover:text-emerald-400">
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
      {/* Hero Section with 3D Interactive WebGL ASCII Text */}
      <section className="relative mx-auto flex max-w-6xl flex-col items-center px-6 pt-12 pb-20 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/50 px-4 py-1 text-xs text-emerald-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span>SYSTEM ONLINE • CSE UNDERGRADUATE</span>
        </div>

        {/* Interactive 3D ASCII Canvas (Move mouse to tilt, hover to scramble, click to ripple) */}
        <div className="relative h-[260px] w-full max-w-4xl sm:h-[340px]">
          <ASCIIText
            text="ANISH"
            asciiFontSize={7}
            colors={["#10b981", "#34d399", "#06b6d4"]}
            textScale={1.1}
            blocks={0.85}
            waves={1}
            waveSpeed={1.2}
            chroma={1.2}
            tilt={1.2}
            hueShift={0.3}
            scramble={0.7}
            clickRipple
            idle
            interactive
          />
        </div>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
          Anish Siddharth
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-100/70 sm:text-base">
          Computer Science &amp; Engineering student exploring full-stack web development, 
          3D interfaces, and AI automation—building one commit at a time.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#lab"
            className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-bold text-black shadow-[0_0_25px_rgba(16,185,129,0.45)] transition hover:bg-emerald-400"
          >
            Explore My Build Lab
          </a>
          <a
            href="https://github.com/atttitudeguy1325-art"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-6 py-3 text-sm font-semibold text-emerald-200 transition hover:border-emerald-400"
          >
            Follow on GitHub
          </a>
        </div>
      </section>

      {/* Interactive Terminal Bio Section */}
      <section id="about" className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-6 flex items-center gap-2 text-xs tracking-widest text-emerald-400">
          <Cpu className="h-4 w-4" />
          <span>01 // IDENTITY_MATRIX</span>
        </div>

        <Terminal className="w-full max-w-none border-emerald-500/30 bg-[#050c0a]/90 shadow-[0_0_40px_rgba(16,185,129,0.08)]">
          <TypingAnimation className="text-emerald-400">
            $ whoami --verbose
          </TypingAnimation>
          <AnimatedSpan className="text-emerald-100/90">
            &gt; Name: Anish Siddharth
          </AnimatedSpan>
          <AnimatedSpan className="text-emerald-100/90">
            &gt; Major: B.Tech / B.E. in Computer Science &amp; Engineering (CSE)
          </AnimatedSpan>
          <AnimatedSpan className="text-emerald-100/90">
            &gt; Current Mode: Learning by building real projects &amp; open-source exploration
          </AnimatedSpan>
          <AnimatedSpan className="text-cyan-400">
            &gt; Interests: 3D Web UI, AI Video Pipelines, Algorithms, System Design
          </AnimatedSpan>
          <TypingAnimation className="text-emerald-400">
            $ cat mission.txt
          </TypingAnimation>
          <AnimatedSpan className="text-emerald-200/80">
            &quot;Turning ideas into working code. Every repo starts at 0 stars.&quot;
          </AnimatedSpan>
        </Terminal>
      </section>

      {/* Projects / Build Lab Section with 3D Hover Perspective */}
      <section id="lab" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-widest text-emerald-400">
              <Code2 className="h-4 w-4" />
              <span>02 // BUILD_LAB &amp; EXPERIMENTS</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              What I&apos;m Learning &amp; Building
            </h2>
          </div>
          <p className="text-xs text-emerald-200/60">
            * Active learning roadmap — swap with your GitHub repos as you ship
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {STARTER_PROJECTS.map((project) => (
            <NeonGradientCard
              key={project.title}
              neonColors={{ firstColor: "#10b981", secondColor: "#06b6d4" }}
              className="group transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="flex h-full flex-col justify-between rounded-xl bg-[#040a08] p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-emerald-400">
                      {project.status}
                    </span>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-emerald-400/70 transition group-hover:text-emerald-300"
                      aria-label={project.title}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-300">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-100/70">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-emerald-950/80 px-2.5 py-1 text-[11px] text-emerald-300/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </NeonGradientCard>
          ))}
        </div>
      </section>

      {/* Tech Stack Matrix */}
      <section id="stack" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-6 flex items-center gap-2 text-xs tracking-widest text-emerald-400">
          <Sparkles className="h-4 w-4" />
          <span>03 // CSE_ARSENAL</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CSE_SKILLS.map((skill) => (
            <div
              key={skill}
              className="group relative overflow-hidden rounded-lg border border-emerald-500/20 bg-[#050d0a] p-4 transition-all duration-300 hover:border-emerald-400/60 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              <div className="text-xs text-emerald-500/60">0x01</div>
              <div className="mt-1 text-sm font-semibold text-emerald-100 group-hover:text-emerald-300">
                {skill}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-emerald-500/15 py-8 text-center text-xs text-emerald-200/50">
        <p>BUILT BY ANISH SIDDHARTH • CSE STUDENT • POWERED BY NEXT.JS &amp; WEBGL</p>
      </footer>
    </main>
  );
}