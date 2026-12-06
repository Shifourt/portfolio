"use client";

import { useEffect, useRef } from "react";

/**
 * A sparse particle field for the hero's background — used only on
 * the RIGHT side of the hero, behind the cube. Never across the
 * whole page, never behind the headline.
 * Volt + paper dots, a few faint links, gentle drift and mouse
 * repulsion. Pauses off-screen / when the tab is hidden, and draws
 * one static frame under prefers-reduced-motion.
 */

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  twinkleSpeed: number;
  twinklePhase: number;
};

export default function CubeParticles({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let mouse = { x: -9999, y: -9999 };

    const seed = () => {
      // Sparse on purpose — sized to the right-side band, not the whole page.
      const count = Math.min(60, Math.max(28, Math.floor((width * height) / 22000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.7,
        color: Math.random() < 0.35 ? "163, 230, 53" : "242, 241, 234",
        twinkleSpeed: Math.random() * 0.6 + 0.3,
        twinklePhase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, width * dpr);
      canvas.height = Math.max(1, height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };
    resize();

    const draw = (now: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);
      const linkDist = 90;

      if (!reduced) {
        for (const p of particles) {
          p.x += p.vx * dt * 60;
          p.y += p.vy * dt * 60;

          const dxm = p.x - mouse.x;
          const dym = p.y - mouse.y;
          const d2m = dxm * dxm + dym * dym;
          if (d2m < 90 * 90 && d2m > 0.01) {
            const d = Math.sqrt(d2m);
            const f = ((90 - d) / 90) * 0.5;
            p.x += (dxm / d) * f;
            p.y += (dym / d) * f;
          }

          if (p.x < -8) p.x = width + 8;
          else if (p.x > width + 8) p.x = -8;
          if (p.y < -8) p.y = height + 8;
          else if (p.y > height + 8) p.y = -8;
        }
      }

      // Faint links between close dots.
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.1;
            ctx.strokeStyle = `rgba(163, 230, 53, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        const twinkle = reduced
          ? 0.7
          : 0.45 + 0.35 * Math.sin(now / 1000 * p.twinkleSpeed + p.twinklePhase);
        ctx.fillStyle = `rgba(${p.color}, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(now, dt);
    };

    if (reduced) {
      draw(0, 0);
    } else {
      raf = requestAnimationFrame(animate);
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      mouse = { x: -9999, y: -9999 };
    };
    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onMove);
    parent?.addEventListener("pointerleave", onLeave);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onMove);
      parent?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{ background: "transparent" }}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
