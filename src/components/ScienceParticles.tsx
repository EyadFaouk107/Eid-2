/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";
import { ScienceParticleType } from "../types";

export function ScienceParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: ScienceParticleType[] = [];
    const elementsList = ["H", "O", "C", "N", "Au", "Ag", "Fe"];
    const quotesList = ["H₂O", "E=mc²", "F=ma", "NaCl", "CO₂", "{" + "}", "</>"];

    // Initialize particles
    const createParticle = (index: number, initY = false): ScienceParticleType => {
      const types: Array<ScienceParticleType["type"]> = ["atom", "sparkle", "element", "flask", "code"];
      const type = types[Math.floor(Math.random() * types.length)];
      
      let symbol = "";
      if (type === "element") {
        symbol = elementsList[Math.floor(Math.random() * elementsList.length)];
      } else if (type === "code") {
        symbol = quotesList[Math.floor(Math.random() * quotesList.length)];
      }

      const colors = [
        "rgba(212, 175, 55, 0.55)", // Luxury Gold (#D4AF37)
        "rgba(245, 230, 196, 0.45)", // Shimmering Gold Cream
        "rgba(14, 165, 233, 0.35)",  // Soft Science Neon Blue
        "rgba(236, 72, 153, 0.35)",  // Pink Sparkle Node
        "rgba(212, 175, 55, 0.4)",   // Translucent Amber
      ];

      return {
        id: index,
        x: Math.random() * width,
        y: initY ? Math.random() * height : height + 50,
        size: Math.random() * 12 + 10,
        speedX: (Math.random() * 0.8 - 0.4),
        speedY: -(Math.random() * 0.7 + 0.35),
        color: colors[Math.floor(Math.random() * colors.length)],
        type,
        symbol,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() * 0.02 - 0.01),
      };
    };

    // Populate initial batch
    for (let i = 0; i < 40; i++) {
      particles.push(createParticle(i, true));
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Radial dark luxurious core glow
      const radialGlow = ctx.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.max(width, height)
      );
      radialGlow.addColorStop(0, "#10152A");
      radialGlow.addColorStop(0.65, "#060710");
      radialGlow.addColorStop(1, "#030306");
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // Draw each science particle
      particles.forEach((p, idx) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        // Reset if goes off top or sides
        if (p.y < -50 || p.x < -50 || p.x > width + 50) {
          particles[idx] = createParticle(p.id, false);
          return;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        // Core glow configuration
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;

        if (p.type === "atom") {
          // Draw Atom nucleus
          ctx.beginPath();
          ctx.arc(0, 0, 3, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          // Draw orbits
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 0.5;
          ctx.globalAlpha = 0.4;
          
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size / 3, Math.PI / 4, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size / 3, -Math.PI / 4, 0, Math.PI * 2);
          ctx.stroke();

          // Orbital electrons
          const t = Date.now() * 0.002;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 1.0;
          ctx.beginPath();
          ctx.arc(Math.cos(t) * p.size, Math.sin(t) * (p.size / 3), 1.5, 0, Math.PI * 2);
          ctx.fill();

        } else if (p.type === "element" && p.symbol) {
          // Circle element container
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1;
          ctx.globalAlpha = 0.35;
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 1.3, 0, Math.PI * 2);
          ctx.stroke();

          // Text representation
          ctx.fillStyle = "#ffffff";
          ctx.globalAlpha = 0.85;
          ctx.font = "bold 9px monospace";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(p.symbol, 0, 0);

        } else if (p.type === "code" && p.symbol) {
          // Draw floating code syntax code strings
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.7;
          ctx.font = "500 11px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText(p.symbol, 0, 0);

        } else if (p.type === "flask") {
          // Draw miniature chemical flask vector style
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.2;
          ctx.globalAlpha = 0.6;
          ctx.beginPath();
          
          // Outer Beaker shape
          ctx.moveTo(-4, -p.size / 2);
          ctx.lineTo(4, -p.size / 2);
          ctx.moveTo(0, -p.size / 2);
          ctx.lineTo(0, -p.size / 4);
          // Bell curves to base
          ctx.lineTo(-p.size / 2, p.size / 2);
          ctx.lineTo(p.size / 2, p.size / 2);
          ctx.lineTo(0, -p.size / 4);
          ctx.stroke();

          // Fill liquid line inside Beaker
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.3;
          ctx.beginPath();
          ctx.moveTo(-p.size / 3, p.size / 4);
          ctx.lineTo(p.size / 3, p.size / 4);
          ctx.lineTo(p.size / 2.2, p.size / 2.2);
          ctx.lineTo(-p.size / 2.2, p.size / 2.2);
          ctx.closePath();
          ctx.fill();

          // Bubbles escaping flask
          ctx.globalAlpha = 0.7;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(2, -p.size / 1.5, 1, 0, Math.PI * 2);
          ctx.arc(-2, -p.size * 0.8, 1.5, 0, Math.PI * 2);
          ctx.fill();

        } else {
          // Draw standard twinkling Eid gold sparkle / star
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.8;
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            ctx.lineTo(0, -p.size / 2.5);
            ctx.rotate(Math.PI / 4);
            ctx.lineTo(0, -p.size / 10);
            ctx.rotate(Math.PI / 4);
          }
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      id="science-particles"
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none block z-0"
    />
  );
}
