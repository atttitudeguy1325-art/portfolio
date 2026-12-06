"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const BOOT_LOGS = [
  "[OK] Initializing CYBER_MATRIX kernel v2.6...",
  "[OK] Mounting Three.js WebGL geometry buffers...",
  "[OK] Calibrating neural shader & ASCII matrix...",
  "[OK] Establishing secure telemetry link [ANISH.DEV]...",
  "SYSTEM READY. LAUNCHING INTERFACE...",
];

export default function BootPreloader() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Only show boot sequence once per session
    const hasBooted = sessionStorage.getItem("cyber_matrix_booted");
    if (hasBooted) return;

    setVisible(true);
    sessionStorage.setItem("cyber_matrix_booted", "true");

    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev >= BOOT_LOGS.length - 1) {
          clearInterval(interval);
          setTimeout(() => setVisible(false), 380);
          return prev;
        }
        return prev + 1;
      });
    }, 240);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#020605] px-6 font-mono text-emerald-400"
        >
          <div className="w-full max-w-md rounded-xl border border-emerald-500/30 bg-[#040a08] p-6 shadow-[0_0_50px_-10px_rgba(16,185,129,0.35)]">
            <div className="mb-4 flex items-center justify-between border-b border-emerald-500/20 pb-2 text-[11px] tracking-widest text-emerald-400/75 uppercase">
              <span>BIOS // BOOT_SEQUENCE</span>
              <button
                type="button"
                onClick={() => setVisible(false)}
                className="text-emerald-300/60 transition hover:text-emerald-200"
              >
                [SKIP]
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {BOOT_LOGS.slice(0, step + 1).map((line, i) => (
                <p
                  key={i}
                  className={
                    i === BOOT_LOGS.length - 1
                      ? "pt-1 font-bold text-emerald-300"
                      : "text-emerald-200/80"
                  }
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-emerald-950">
              <motion.div
                className="h-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
                initial={{ width: "0%" }}
                animate={{ width: `${((step + 1) / BOOT_LOGS.length) * 100}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}