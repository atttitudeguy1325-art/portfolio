"use client";

import { useState, useRef, useEffect, FormEvent } from "react";

interface HistoryEntry {
  command?: string;
  output: string[];
}

const COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  about     - View system profile & background",
    "  projects  - List active CSE & AI builds",
    "  skills    - Inspect core languages & frameworks",
    "  contact   - Display GitHub & connect info",
    "  matrix    - Trigger Matrix protocol check",
    "  clear     - Clear terminal output",
  ],
  about: [
    "Anish Siddharth // Computer Science & Engineering Undergraduate",
    "Focus: Interactive WebGL interfaces, Next.js full-stack apps & Python AI automation.",
  ],
  projects: [
    "[01] Automated Shorts Engine — Python, Whisper, Neural TTS, FFmpeg",
    "[02] Cyber Matrix Portfolio — Next.js, Three.js WebGL, Tailwind CSS",
    "[03] DSA & Algorithm Lab — C++, TypeScript, Graph & Sorting Benchmarks",
  ],
  skills: [
    "Languages : C, C++, Python, TypeScript, JavaScript, SQL",
    "Frontend  : Next.js, React, Three.js / WebGL, Tailwind CSS, Framer Motion",
    "Tools     : Git, GitHub, Linux CLI, FFmpeg, Vercel",
  ],
  contact: [
    "GitHub : https://github.com/atttitudeguy1325-art",
    "Status : Open to internships, hackathons & collaborative builds.",
  ],
  matrix: [
    "Wake up, Neo...",
    "The Matrix has you. [3D Core & Rain Shaders: ACTIVE]",
  ],
};

export default function InteractiveTerminal({
  onTriggerMatrix,
}: {
  onTriggerMatrix?: () => void;
}) {
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      output: [
        "CYBER_MATRIX OS v2.6 initialized.",
        "Type 'help' or click a command below to explore.",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    if (cmd === "matrix" && onTriggerMatrix) {
      onTriggerMatrix();
    }

    const response = COMMANDS[cmd] ?? [
      `Command not found: '${rawCmd}'. Type 'help' for valid commands.`,
    ];

    setHistory((prev) => [...prev, { command: rawCmd, output: response }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="cursor-text rounded-xl border border-emerald-500/30 bg-[#030806]/95 p-5 text-xs shadow-[0_0_35px_-15px_rgba(16,185,129,0.3)] backdrop-blur-md"
    >
      {/* Window Bar */}
      <div className="mb-3 flex items-center justify-between border-b border-emerald-500/15 pb-2.5 text-emerald-400/70">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/75" />
          <span className="ml-2">anish@cyber-matrix:~ (interactive)</span>
        </div>
        <span className="text-[10px] text-emerald-400/50">BASH // TTY1</span>
      </div>

      {/* Scrollable Output */}
      <div
        ref={scrollContainerRef}
        className="h-44 space-y-2 overflow-y-auto pr-1 text-emerald-300/90"
      >
        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1">
            {entry.command && (
              <p>
                <span className="text-emerald-500">$</span>{" "}
                <span className="text-white">{entry.command}</span>
              </p>
            )}
            {entry.output.map((line, lineIdx) => (
              <p key={lineIdx} className="pl-3 leading-relaxed text-emerald-100/75">
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      {/* Live Input Prompt */}
      <form
        onSubmit={handleSubmit}
        className="mt-3 flex items-center gap-2 border-t border-emerald-500/15 pt-2.5"
      >
        <span className="font-bold text-emerald-400">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help', 'projects', 'skills'..."
          aria-label="Terminal command input"
          className="w-full bg-transparent text-base text-emerald-100 placeholder-emerald-500/40 focus:outline-none sm:text-xs"
        />
      </form>

      {/* One-Tap Quick Command Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["help", "projects", "skills", "matrix", "clear"].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(cmd);
            }}
            className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/20"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}