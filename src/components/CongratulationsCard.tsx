/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { audio } from "../utils/AudioEngine";
import { Heart, Stars, Gift, Coins, Share2, Sparkles, BookOpen } from "lucide-react";

interface CongratulationsCardProps {
  onRestart: () => void;
}

const FULL_TEXT = "Happy Eid, Miss Susan ❤️ Wishing you endless happiness, health, and beautiful moments. You are the most caring and sweet teacher of all time, and truly the best teacher I have ever had!";

export function CongratulationsCard({ onRestart }: CongratulationsCardProps) {
  const [typedText, setTypedText] = useState("");
  const [endingVisible, setEndingVisible] = useState(false);
  const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number; scale: number }>>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 1. Typing effect sequence (Responsive 30ms rate)
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(FULL_TEXT.slice(0, index + 1));
      index++;
      if (index % 5 === 0) {
        audio.playTick();
      }
      if (index >= FULL_TEXT.length) {
        clearInterval(interval);
        // Play final sweep
        audio.playSparkleSweep();
        // Trigger high-fives confetti
        triggerEpicConfetti();
        
        // Show heartfelt design greeting after a delay
        setTimeout(() => {
          setEndingVisible(true);
        }, 1200);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // 2. Generate floating hearts array
  useEffect(() => {
    const list = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 85 + 5, // Percent
      delay: Math.random() * 5, // Seconds
      scale: Math.random() * 0.6 + 0.6,
    }));
    setHearts(list);
  }, []);

  // 3. Multi-shot celebratory confetti routine
  const triggerEpicConfetti = () => {
    const duration = 4.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 25, spread: 360, ticks: 50, zIndex: 100 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 45 * (timeLeft / duration);
      // Confetti firework effects
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 280);
  };

  // 4. Background Canvas Firework blooms
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    interface FireworkParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
      size: number;
      decay: number;
    }

    let activeParticles: FireworkParticle[] = [];

    const triggerBurst = (x: number, y: number) => {
      const colors = ["#fbbf24", "#f472b6", "#60a5fa", "#34d399", "#a78bfa", "#f59e0b"];
      const burstColor = colors[Math.floor(Math.random() * colors.length)];
      
      for (let i = 0; i < 30; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2.8 + 1;
        activeParticles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1.0,
          color: burstColor,
          size: Math.random() * 2 + 1.2,
          decay: Math.random() * 0.015 + 0.01,
        });
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    let animationId: number;
    let frameCount = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Periodically trigger a random gentle firework burst
      frameCount++;
      if (frameCount % 120 === 0 && activeParticles.length < 150) {
        triggerBurst(Math.random() * (width - 100) + 50, Math.random() * (height / 2.2) + 50);
        audio.playTick();
      }

      activeParticles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04; // Gravity pull
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          activeParticles.splice(idx, 1);
          return;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationId = requestAnimationFrame(tick);
    };

    tick();

    // Trigger initial bursts on load
    setTimeout(() => triggerBurst(width / 3, height / 3.5), 600);
    setTimeout(() => triggerBurst((width * 2) / 3, height / 4), 1300);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="w-full max-w-lg z-10 px-4 py-6 relative">
      {/* Absolute canvas specifically for fireworks overlay behind this component card */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Floating Hearts background lane */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "-10%", opacity: [0, 0.65, 0.65, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              delay: h.delay,
              ease: "easeOut",
            }}
            style={{
              left: `${h.left}%`,
              scale: h.scale,
              position: "absolute",
            }}
          >
            <Heart className="w-4 h-4 text-rose-500/30 fill-rose-500/20" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="glass-panel rounded-2xl p-6 sm:p-8 border border-gold-primary/25 shadow-2xl relative overflow-hidden z-10 animate-fade-in"
      >
        {/* Golden glow back drop */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-gold-primary to-transparent shadow-[0_0_20px_rgba(212,175,55,0.85)]" />

        {/* Traditional Stars/Crescents aesthetics header */}
        <div className="flex flex-col items-center text-center pb-4 mb-6 border-b border-white/5">
          <div className="p-3.5 bg-gold-primary/10 rounded-full border border-gold-primary/20 mb-3 relative">
            <Gift className="w-6 h-6 text-gold-primary floating-element" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              className="absolute -inset-1 border border-dashed border-gold-primary/20 rounded-full"
            />
          </div>
          <span className="font-serif italic text-xs text-gold-primary uppercase tracking-[0.18em] flex items-center gap-1">
            <Stars className="w-3.5 h-3.5" /> Eid Mubarak Greeting <Stars className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Typed letter section with premium science notepad backdrop */}
        <div className="bg-[#05060b]/85 border border-white/5 p-5 rounded-xl min-h-24 flex items-center justify-center relative shadow-inner">
          <div className="absolute top-2 left-3 font-mono text-[9px] text-gold-cream/40 flex items-center gap-1 select-none">
            <BookOpen className="w-3 h-3 text-gold-primary/50" /> personal_greeting_miss_susan.md
          </div>
          <p className="font-serif font-light text-xl sm:text-2xl text-center leading-relaxed text-white tracking-wide pt-5 italic relative">
            {typedText}
            {typedText.length < FULL_TEXT.length && (
              <span className="inline-block w-2.5 h-5 ml-1 bg-gold-primary animate-pulse rounded" />
            )}
          </p>
        </div>

        {/* Heartfelt science dedication signature block */}
        <AnimatePresence>
          {endingVisible && (
            <motion.div
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: "auto", opacity: 1, marginTop: 24 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 18 }}
              className="border-t border-white/5 pt-6 text-center overflow-hidden"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: [0.95, 1.02, 1] }}
                className="mb-5 inline-flex items-center gap-2 bg-gold-primary/10 border border-gold-primary/30 text-gold-cream px-5 py-2 rounded-full font-serif italic text-xs tracking-wider"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold-primary animate-pulse" />
                DEDICATED SCIENCE TRIBUTE
              </motion.div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed max-w-sm mx-auto mb-6">
                “Miss Susan, your exceptional guidance in biology, chemistry, and physics does not just fill notebooks—it sparks lifelong curiosity and colors the world with understanding.”
              </p>

              <div className="flex flex-col items-center justify-center py-2.5 mb-2 relative">
                <span className="text-[10px] text-gold-primary font-mono tracking-[0.2em] uppercase">
                  Signed with deep respect & gratitude
                </span>
                <span className="font-serif italic font-extrabold text-lg text-white mt-1">
                  Eyad Farouk
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer actions loop */}
        {endingVisible && (
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 justify-center border-t border-white/5 pt-5">
            <button
              onClick={() => {
                audio.playClick();
                onRestart();
              }}
              className="text-xs text-slate-500 hover:text-gold-primary underline font-mono tracking-wider transition-colors cursor-pointer"
              id="btn-restart"
            >
              Restart Eid Experience
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
