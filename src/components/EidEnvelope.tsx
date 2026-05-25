/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { audio } from "../utils/AudioEngine";
import { MailOpen, Mail, Volume2, VolumeX, Sparkles, Send } from "lucide-react";

interface EidEnvelopeProps {
  onOpenLetter: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export function EidEnvelope({ onOpenLetter, isOpen, setIsOpen }: EidEnvelopeProps) {
  const [hovered, setHovered] = useState(false);
  const [muted, setMuted] = useState(!audio.isEnabled());

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const currentState = audio.toggleSound();
    setMuted(!currentState);
    audio.playClick();
  };

  const handleOpenClick = () => {
    if (!isOpen) {
      audio.playSlideOpen();
      setIsOpen(true);
    } else {
      audio.playSlideClose();
      setIsOpen(false);
    }
  };

  const handleLetterClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOpen) {
      audio.playCorrect();
      onOpenLetter();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 z-10 w-full max-w-lg">
      {/* Sound Controller Float */}
      <div className="absolute top-6 right-6 z-50">
        <button
          onClick={handleToggleMute}
          className="p-3 bg-slate-900/80 hover:bg-slate-800/80 border border-slate-700/50 hover:border-amber-500/50 rounded-full text-slate-300 hover:text-amber-400 transition-all shadow-md backdrop-blur-md"
          title={muted ? "Unmute Audio Setup" : "Mute Sound"}
          id="sound-toggle"
        >
          {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      <div className="text-center mb-8">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-gold-primary text-xs tracking-[0.2em] uppercase mb-2 flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-primary floating-element" />
          A Personal Gift • Miss Susan
        </motion.p>
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="font-display font-light italic text-4xl sm:text-5xl text-slate-100 tracking-tight"
        >
          Your Eid Envelope
        </motion.h1>
        <p className="text-xs text-slate-400 mt-2.5 max-w-sm mx-auto font-sans">
          Hover to inspect, then break the golden wax seal to slide out your greeting message.
        </p>
      </div>

      {/* Envelope Outer Core Layer Container */}
      <motion.div
        onMouseEnter={() => {
          setHovered(true);
          audio.playTick();
        }}
        onMouseLeave={() => setHovered(false)}
        onClick={handleOpenClick}
        animate={isOpen ? { y: 20 } : { y: [0, -6, 0] }}
        transition={
          isOpen
            ? { duration: 0.3 }
            : { repeat: Infinity, duration: 4, ease: "easeInOut" }
        }
        className="relative w-80 h-52 sm:w-96 sm:h-56 bg-[#0a0b12] rounded-xl cursor-pointer p-4 select-none shadow-2xl shadow-black/90 border border-slate-900/50"
      >
        {/* ENVELOPE BACKPLANE BACKGROUND */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111322] to-[#04050a] rounded-xl border border-slate-800/40" />

        {/* --- LETTER (Glides upward dynamically based on state) --- */}
        <motion.div
          animate={isOpen ? { y: -110, scale: 0.98 } : { y: 0, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 150, damping: 20 }}
          onClick={handleLetterClick}
          className="absolute inset-x-6 top-3 bottom-3 bg-gradient-to-b from-[#faf9f5] via-white to-[#ece4da] text-slate-900 rounded-lg p-5 shadow-2xl group flex flex-col justify-between border border-[#fdfbf7]"
          style={{ zIndex: isOpen ? 25 : 5 }}
        >
          <div>
            <div className="flex justify-between items-start border-b border-amber-100 pb-2 mb-2">
              <span className="font-serif font-bold italic text-xs text-gold-dark tracking-wider">
                Eid al-Fitr Special
              </span>
              <span className="font-mono text-[9px] text-slate-500 font-bold bg-amber-55/60 px-1.5 py-0.5 rounded">
                2026 UTC
              </span>
            </div>
            <p className="font-serif text-sm font-semibold text-slate-900 mt-2 italic">
              Dear Miss Susan,
            </p>
            <p className="text-xs text-slate-700 leading-relaxed mt-1 font-serif">
              I have compiled an interactive personal surprise to celebrate the holy month. But first, you have to unlock the gate...
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] font-medium border-t border-slate-100 pt-2 mt-2">
            <span className="text-slate-500 flex items-center gap-1 font-sans">
              From: <strong className="text-slate-800 italic font-serif">Eyad Farouk</strong>
            </span>
            <span className="text-gold-dark font-serif italic flex items-center gap-1 hover:underline font-bold">
              Unfold Letter <Send className="w-3 h-3 text-gold-dark animate-pulse" />
            </span>
          </div>
        </motion.div>

        {/* --- OVERLAP SYSTEM (V-folds constructed of geometric SVG paths) --- */}
        <div className="absolute inset-0 pointer-events-none z-20">
          <svg
            viewBox="0 0 100 60"
            preserveAspectRatio="none"
            className="w-full h-full drop-shadow-[0_4px_15px_rgba(0,0,0,0.7)]"
          >
            {/* Left Pocket Fold */}
            <path
              d="M 0,0 L 50,30 L 0,60"
              fill="url(#leftGradient)"
              stroke="#07080e"
              strokeWidth="0.25"
            />
            {/* Right Pocket Fold */}
            <path
              d="M 100,0 L 50,30 L 100,60"
              fill="url(#rightGradient)"
              stroke="#07080e"
              strokeWidth="0.25"
            />
            {/* Bottom Pocket Fold */}
            <path
              d="M 0,60 L 50,28 L 100,60 Z"
              fill="url(#bottomGradient)"
              stroke="#07080e"
              strokeWidth="0.25"
            />

            {/* Gradient maps definition */}
            <defs>
              <linearGradient id="leftGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e223c" />
                <stop offset="100%" stopColor="#0d101e" />
              </linearGradient>
              <linearGradient id="rightGradient" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1e223c" />
                <stop offset="100%" stopColor="#0a0c16" />
              </linearGradient>
              <linearGradient id="bottomGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#0a0c16" />
                <stop offset="100%" stopColor="#1c1f38" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* --- TOP FLAP (3D foldable hinge with rotateX origin at top) --- */}
        <motion.div
          style={{
            transformOrigin: "top",
            perspective: 500,
          }}
          animate={{
            rotateX: isOpen ? -180 : 0,
            zIndex: isOpen ? 10 : 30,
          }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="absolute inset-x-0 top-0 h-32 pointer-events-none"
        >
          <svg
            viewBox="0 0 100 32"
            preserveAspectRatio="none"
            className="w-full h-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.5)]"
          >
            <path d="M 0,0 L 50,32 L 100,0" fill="#1c1f38" stroke="#2d325a" strokeWidth="0.2" />
          </svg>

          {/* SEAL HANDLE */}
          {!isOpen && (
            <motion.div
              animate={{ scale: hovered ? 1.08 : 1 }}
              className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 flex flex-col items-center justify-center pointer-events-auto"
            >
              {/* Wax physical gold seal circle */}
              <div className="w-13 h-13 rounded-full bg-gradient-to-tr from-[#9c7a1a] via-[#D4AF37] to-[#F3E5AB] border-2 border-[#8B6508] shadow-xl shadow-black/60 flex items-center justify-center relative">
                {/* Micro outer ridges representing pressed wax */}
                <div className="absolute inset-1 rounded-full border border-dashed border-[#8B6508]/40" />
                <span className="font-serif font-black italic text-[11px] text-[#05050A] tracking-wider drop-shadow-sm select-none">
                  EF
                </span>
              </div>
              <span className="text-[10px] text-gold-primary font-mono tracking-widest mt-2.5 uppercase drop-shadow">
                TAP TO OPEN
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* Open Glow Background Circle behind Envelope */}
        <div className={`absolute -inset-4 bg-gold-primary/10 rounded-3xl blur-2xl transition-opacity duration-500 pointer-events-none z-0 ${hovered ? "opacity-100" : "opacity-0"}`} />
      </motion.div>

      {/* FOOTER CONTROLS */}
      <div className="mt-14 flex items-center gap-4">
        <button
          onClick={handleOpenClick}
          className={`px-6 py-2.5 rounded-full font-serif font-semibold text-sm transition-all border ${
            isOpen
              ? "bg-[#0b0c16] border-slate-800 hover:border-slate-700 text-slate-300"
              : "border-gold-primary/45 bg-gold-primary/10 text-gold-primary hover:bg-gold-primary/25 hover:border-gold-primary/80 hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] active:scale-95 cursor-pointer"
          }`}
          id="btn-trigger-envelope"
        >
          {isOpen ? "Close Fold" : "Open Envelope"}
        </button>

        {isOpen && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={onOpenLetter}
            className="px-6 py-2.5 rounded-full font-serif font-semibold text-sm bg-gold-primary text-[#05050A] hover:bg-gold-cream border border-gold-primary/30 shadow-[0_0_20px_rgba(212,175,55,0.45)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            id="btn-read-letter"
          >
            Unfold Surprise Message
            <MailOpen className="w-4 h-4 text-[#05050A]" />
          </motion.button>
        )}
      </div>
    </div>
  );
}
