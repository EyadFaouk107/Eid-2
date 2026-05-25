/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { audio } from "../utils/AudioEngine";
import { QuizQuestion } from "../types";
import { CheckCircle, AlertTriangle, Cpu, Terminal, GraduationCap } from "lucide-react";

interface QuizCardProps {
  onQuizCompleted: () => void;
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Which type of chemical bond involves the sharing of electron pairs between atoms to achieve chemical stability?",
    options: ["Covalent Bond", "Ionic Bond", "Hydrogen Bond", "Metallic Bond"],
    correctAnswer: "Covalent Bond",
  },
  {
    id: 2,
    question: "What is the primary biological process that cells use to convert glucose and oxygen into energy (ATP)?",
    options: ["Cellular Respiration", "Photosynthesis", "Lactic Acid Fermentation", "Cellular Mitosis"],
    correctAnswer: "Cellular Respiration",
  },
  {
    id: 3,
    question: "In thermodynamics, what temperature scale absolute value represents the technical point where all atomic motion stops?",
    options: ["Absolute Zero (0 Kelvin)", "Centigrade Zero (0°C)", "Fahrenheit Zero (0°F)", "Vacuum Constant (-100°C)"],
    correctAnswer: "Absolute Zero (0 Kelvin)",
  },
  {
    id: 4,
    question: "Who is officially categorized as the most passionate, Inspiring, and respected Science Teacher in the galaxy?",
    options: ["Miss Susan", "Other Science Teachers"],
    correctAnswer: "Miss Susan",
  },
  {
    id: 5,
    question: "In the absolute spectrum of academic metrics, who is officially your favorite student?",
    options: ["Eyad Farouk", "A random researcher", "Under investigation"],
    correctAnswer: "Eyad Farouk",
  },
];

export function QuizCard({ onQuizCompleted }: QuizCardProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [shakeCount, setShakeCount] = useState(0);

  const question = QUESTIONS[currentIdx];

  const handleOptionSelect = (option: string) => {
    if (feedback === "correct") return; // Keep from double-clicking
    setSelectedOption(option);
    audio.playClick();
  };

  const handleVerify = () => {
    if (!selectedOption) return;

    if (selectedOption === question.correctAnswer) {
      setFeedback("correct");
      audio.playCorrect();
      
      // Explosion confetti burst
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#22c55e", "#eab308", "#10b981", "#fbbf24"],
      });

      // Staggered side bursts
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#22c55e", "#ffffff"],
        });
      }, 200);

      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#22c55e", "#ffffff"],
        });
      }, 300);

    } else {
      setFeedback("wrong");
      setShakeCount((prev) => prev + 1);
      audio.playWrong();
      
      // Reset feedback after shake completes so they can try again
      setTimeout(() => {
        setFeedback(null);
        setSelectedOption(null);
      }, 1000);
    }
  };

  const handleNext = () => {
    setFeedback(null);
    setSelectedOption(null);

    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      audio.playTick();
    } else {
      onQuizCompleted();
    }
  };

  return (
    <div className="w-full max-w-md z-10 p-1">
      {/* Quiz Board Outer Frame */}
      <motion.div
        key={currentIdx}
        animate={feedback === "wrong" ? { x: [-10, 10, -8, 8, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.5 }}
        className={`glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl relative border overflow-hidden ${
          feedback === "correct"
            ? "border-green-500/50 shadow-green-950/10"
            : feedback === "wrong"
            ? "border-rose-500/50 shadow-rose-950/10"
            : "border-gold-primary/15"
        }`}
      >
        {/* Subtle Luxury Header Line */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-6">
          <span className="flex items-center gap-1.5 text-[10px] font-mono text-gold-cream/80 font-bold uppercase tracking-[0.16em]">
            <Cpu className="w-3.5 h-3.5 text-gold-primary animate-pulse" />
            Science Lab Security Decryption
          </span>
          <span className="text-[10px] font-mono font-bold text-gold-primary bg-[#0d0e1a] px-2 py-0.5 rounded border border-gold-primary/20">
            SECURE STAGE {currentIdx + 1}
          </span>
        </div>

        {/* Question Panel */}
        <div className="mb-6">
          <div className="flex gap-2.5 items-start">
            <GraduationCap className="w-5.5 h-5.5 text-gold-primary shrink-0 mt-1" />
            <h2 className="font-serif font-light text-xl leading-relaxed text-[#ffffff] italic">
              {question.question}
            </h2>
          </div>
        </div>

        {/* Options Stack */}
        <div className="space-y-3.5 mb-6">
          {question.options.map((option) => {
            const isSelected = selectedOption === option;
            const isCorrectAnswer = option === question.correctAnswer;
            
            let btnStyle = "bg-white/4 border-white/10 hover:border-gold-primary/45 hover:bg-white/8 text-slate-200";
            if (isSelected) {
              btnStyle = "bg-gold-primary/10 border-gold-primary text-gold-cream shadow-md shadow-gold-primary/10";
            }
            if (feedback === "correct" && isCorrectAnswer) {
              btnStyle = "bg-green-950/40 border-green-500/70 text-green-250 shadow-lg shadow-green-950/20";
            }
            if (feedback === "wrong" && isSelected) {
              btnStyle = "bg-rose-950/40 border-rose-500/70 text-rose-250 shake shadow-lg";
            }

            return (
              <button
                key={option}
                onClick={() => handleOptionSelect(option)}
                className={`w-full py-4 px-5 rounded-xl border text-left font-sans text-sm font-medium transition-all duration-200 flex items-center justify-between cursor-pointer ${btnStyle}`}
                disabled={feedback === "correct"}
              >
                <span>{option}</span>
                {isSelected && (
                  <div className="w-2.5 h-2.5 rounded-full bg-gold-primary animate-ping" />
                )}
              </button>
            );
          })}
        </div>

        {/* Action Button Segment */}
        <AnimatePresence mode="wait">
          {feedback === "correct" ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-center gap-2 text-green-400 bg-green-950/30 border border-green-500/20 py-3.5 px-4 rounded-xl text-sm font-sans font-bold">
                <CheckCircle className="w-5 h-5 text-green-400" />
                Access Approved: Correct 😎
              </div>

              <button
                onClick={handleNext}
                className="w-full py-3.5 rounded-xl bg-gold-primary text-[#05050A] font-serif font-bold text-sm tracking-wide shadow-lg shadow-gold-primary/25 active:scale-98 transition-transform cursor-pointer"
                id="btn-quiz-next"
              >
                {currentIdx < QUESTIONS.length - 1 ? "Advance Phase" : "Reveal Final Decrypted Surprise"}
              </button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {feedback === "wrong" && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 text-rose-400 bg-rose-950/30 border border-rose-500/20 py-3 px-4 rounded-xl text-sm font-sans font-semibold"
                >
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  Try again 💀
                </motion.div>
              )}

              <button
                onClick={handleVerify}
                className={`w-full py-3.5 rounded-xl font-serif font-bold text-sm tracking-wide transition-all ${
                  selectedOption
                    ? "bg-[#FAF9F6] border border-gold-primary/30 text-[#05050A] shadow-md hover:bg-white cursor-pointer active:scale-98"
                    : "bg-slate-900 border border-slate-800/60 text-slate-500 cursor-not-allowed"
                }`}
                disabled={!selectedOption}
                id="btn-quiz-verify"
              >
                Submit Decryption Answer
              </button>
            </div>
          )}
        </AnimatePresence>

        {/* Glowing Accent Ring */}
        <div className="absolute top-0 right-1/4 w-32 h-0.5 bg-gradient-to-r from-transparent via-gold-primary to-transparent" />
      </motion.div>
    </div>
  );
}
