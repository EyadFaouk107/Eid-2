/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ScienceParticles } from "./components/ScienceParticles";
import { EidEnvelope } from "./components/EidEnvelope";
import { QuizCard } from "./components/QuizCard";
import { CongratulationsCard } from "./components/CongratulationsCard";
import { audio } from "./utils/AudioEngine";
import { AppStage } from "./types";
import { Sparkles, Terminal, Mail, FlaskConical, Code } from "lucide-react";

export default function App() {
  const [stage, setStage] = useState<AppStage>("intro");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  const startExperience = () => {
    audio.playSparkleSweep();
    setStage("envelope");
  };

  const handleOpenLetter = () => {
    setStage("quiz");
  };

  const handleQuizCompleted = () => {
    setStage("message");
  };

  const handleRestart = () => {
    setEnvelopeOpen(false);
    setStage("intro");
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-slate-950 text-slate-100 select-none font-sans">
      
      {/* 1. Science particles & dark radial gradients background layer */}
      <ScienceParticles />

      {/* 2. Floating interactive atoms/grid layout */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.0125)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.0125)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* 3. Main interactive viewport */}
      <main className="w-full flex items-center justify-center z-10 px-4">
        <AnimatePresence mode="wait">
          {/* STAGE A: INTRO */}
          {stage === "intro" && (
            <motion.div
              key="intro-stage"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center text-center max-w-md"
            >
              <div className="relative mb-6">
                {/* Glowing gold nano-halo */}
                <div className="absolute -inset-4 rounded-full bg-gold-primary/10 blur-3xl opacity-90" />
                
                {/* Floating combination of Science atoms + Eid gold elements */}
                <div className="flex items-center gap-1.5">
                  <motion.div 
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    className="p-3 bg-[#0d0e1a]/80 border border-gold-primary/20 rounded-2xl shadow-xl flex items-center justify-center"
                  >
                    <FlaskConical className="w-6 h-6 text-gold-primary" />
                  </motion.div>
                  <motion.div 
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.5 }}
                    className="p-4 bg-gold-primary/10 border border-dashed border-gold-primary/30 rounded-full shadow-2xl flex items-center justify-center -mx-1"
                  >
                    <Sparkles className="w-7 h-7 text-gold-primary animate-spin-slow" />
                  </motion.div>
                  <motion.div 
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1 }}
                    className="p-3 bg-[#0d0e1a]/80 border border-gold-primary/20 rounded-2xl shadow-xl flex items-center justify-center"
                  >
                    <Code className="w-6 h-6 text-gold-primary" />
                  </motion.div>
                </div>
              </div>

              {/* Subtitle Accent */}
              <p className="font-mono text-gold-primary text-xs tracking-[0.2em] font-medium uppercase mb-3 flex items-center gap-1.5 z-10 select-none">
                <Terminal className="w-3.5 h-3.5 text-gold-primary" /> SECURE DECRYPTION PROCESSOR
              </p>

              {/* Centered Main Title */}
              <h2 className="font-display font-light italic text-3xl sm:text-4xl text-slate-100 tracking-tight leading-snug mb-3 select-none">
                “A special message is waiting for you…”
              </h2>

              <p className="font-mono text-gold-cream text-[11px] uppercase tracking-[0.25em] mb-7 select-none">
                Miss Susan — Science Dept
              </p>

              <p className="text-xs text-slate-400 max-w-xs leading-relaxed mb-8">
                Created with love and respect for Miss Susan, the world's most passionate science teacher.
              </p>

              {/* Access Button */}
              <button
                onClick={startExperience}
                className="group relative px-9 py-4 bg-gold-primary text-[#05050A] font-serif font-bold italic text-sm rounded-full overflow-hidden shadow-[0_0_25px_rgba(212,175,55,0.4)] active:scale-95 hover:scale-103 transition-all cursor-pointer select-none"
                id="btn-intro-claim"
              >
                Decrypt My Gift Envelope ✉️
              </button>
            </motion.div>
          )}

          {/* STAGE B: ENVELOPE CONTROLS */}
          {stage === "envelope" && (
            <motion.div
              key="envelope-stage"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="flex justify-center w-full"
            >
              <EidEnvelope
                isOpen={envelopeOpen}
                setIsOpen={setEnvelopeOpen}
                onOpenLetter={handleOpenLetter}
              />
            </motion.div>
          )}

          {/* STAGE C: INTERACTIVE QUIZ */}
          {stage === "quiz" && (
            <motion.div
              key="quiz-stage"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex justify-center w-full"
            >
              <QuizCard onQuizCompleted={handleQuizCompleted} />
            </motion.div>
          )}

          {/* STAGE D: CELEBRATION REVEAL */}
          {stage === "message" && (
            <motion.div
              key="message-stage"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="flex justify-center w-full"
            >
              <CongratulationsCard onRestart={handleRestart} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 4. Elegant humbler bottom footer watermarks */}
      <footer className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-[9px] text-slate-500/60 font-mono tracking-[0.2em] uppercase pointer-events-none select-none z-10 w-full px-4">
        Made with ❤️ by <strong className="text-gold-cream/70 font-semibold font-serif italic">Eyad Farouk</strong> • Happy Eid 2026
      </footer>

    </div>
  );
}
