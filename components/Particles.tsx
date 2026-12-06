"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  volt: boolean;
  twinkle: number;
};

/**
 * Lightweight canvas particle field — no new dependencies.
 * Volt + paper dots drift slowly, link up when close, and gently
 * push away from the mouse. Pauses when the hero is off-screen,
 * when the tab is hidden, and honours prefers-reduced-motion
 * (draws one static frame instead of animating).
 */
export default function Particles({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };
    let running = !reduced;
    let visible = true;

    const seed = () => {
      // Kept light on purpose — the cube is the hero now, not the particles.
      const count = Math.min(48, Math.max(24, Math.floor((width * height) / 32000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.6 + 0.7,
        volt: Math.random() < 0.28,
        twinkle: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const linkDist = 100;

      // Links between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.1;
            ctx.strokeStyle =
              a.volt || b.volt
                ? `rgba(163, 230, 53, ${alpha})`
                : `rgba(242, 241, 234, ${alpha * 0.8})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Dots, with a slow volt twinkle
      for (const p of particles) {
        const tw = 0.55 + 0.45 * Math.sin(t / 900 + p.twinkle);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.volt
          ? `rgba(163, 230, 53, ${0.75 * tw})`
          : `rgba(242, 241, 234, ${0.45 * tw})`;
        ctx.fill();
        if (p.volt) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(163, 230, 53, ${0.07 * tw})`;
          ctx.fill();
        }
      }
    };

    const step = (t: number) => {
      if (!running || !visible || document.hidden) {
        raf = requestAnimationFrame(step);
        return;
      }
      for (const p of particles) {
        // Gentle push away from the cursor
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 0.01) {
          const force = (110 - dist) / 110 * 0.35;
          p.vx += (dx / dist) * force * 0.12;
          p.vy += (dy / dist) * force * 0.12;
        }
        p.x += p.vx;
        p.y += p.vy;
        // Ease back to drift speed
        p.vx *= 0.995;
        p.vy *= 0.995;
        if (Math.abs(p.vx) < 0.05) p.vx += (Math.random() - 0.5) * 0.01;
        if (Math.abs(p.vy) < 0.05) p.vy += (Math.random() - 0.5) * 0.01;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }
      draw(t);
      raf = requestAnimationFrame(step);
    };

    const onMouseMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMouseMove, { passive: true });
    window.addEventListener("pointerleave", onMouseLeave);
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMouseMove);
      window.removeEventListener("pointerleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
