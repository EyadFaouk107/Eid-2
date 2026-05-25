/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppStage = "intro" | "envelope" | "quiz" | "message" | "ending";

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface ScienceParticleType {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  type: "atom" | "sparkle" | "element" | "flask" | "heart" | "code";
  symbol?: string;
  rotation: number;
  rotationSpeed: number;
}
