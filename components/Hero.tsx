"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { site } from "@/lib/data";
import Particles from "@/components/Particles";

// Lazy-load the 3D cube so Three.js doesn't weigh down the first load.
const RubikCube = dynamic(() => import("@/components/RubikCube"), {
  ssr: false,
});

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Left side only now — the cube lives on the right.
const chips = [
  { label: "Next.js", className: "left-[2%] top-[30%] hidden xl:flex", delay: 0.6 },
  { label: "Tailwind", className: "left-[8%] top-[62%] hidden xl:flex", delay: 1.8 },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="noise relative overflow-hidden bg-grid pb-20 pt-32 sm:pt-40"
    >
      {/* Interactive particle field — volt dots that link up and drift away from the cursor */}
      <Particles />
      {/* Volt glow, top right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-volt/20 blur-[120px]"
      />
      {/* Second glow, bottom left, so the hero isn't empty at the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-[-8%] h-80 w-80 rounded-full bg-volt/10 blur-[110px]"
      />
      {/* The cube, in the site theme — top right on desktop, beside the name. Hidden on small screens so it never covers the headline */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease }}
        className="pointer-events-auto absolute right-[3%] top-[11%] hidden w-[300px] lg:block xl:w-[340px]"
      >
        <RubikCube />
        <p className="pointer-events-none -mt-2 text-center text-xs tracking-[0.2em] text-muted/70 uppercase">
          Drag the cube
        </p>
      </motion.div>
      {/* Floating tech chips */}
      {chips.map((chip) => (
        <motion.span
          key={chip.label}
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, -10, 0] }}
          transition={{
            opacity: { duration: 0.8, delay: 0.6 + chip.delay * 0.2 },
            y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: chip.delay },
          }}
          className={`pointer-events-none absolute z-10 items-center gap-2 rounded-full border border-line bg-coal/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-paper/80 backdrop-blur-sm ${chip.className}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-volt" />
          {chip.label}
        </motion.span>
      ))}
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-coal px-4 py-1.5 text-sm text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-volt opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-volt" />
          </span>
          {site.availability}
        </motion.p>

        <h1 className="font-display font-bold leading-[0.9] tracking-tight lg:max-w-[64%]">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="block text-[17vw] sm:text-8xl lg:text-[7.5rem]"
          >
            SHIFAT
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="text-stroke block text-[17vw] sm:text-8xl lg:text-[7.5rem]"
          >
            HOSSAIN
            <span className="text-volt" style={{ WebkitTextStroke: "0px" }}>
              .
            </span>
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <p className="font-display text-2xl font-semibold text-paper sm:text-3xl">
              {site.role}
              <span className="text-volt"> — </span>
              {site.location}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {site.tagline}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-volt px-6 py-3 font-semibold text-ink transition-transform duration-200 hover:scale-105"
            >
              View projects
            </a>
            <a
              href={`mailto:${site.email}`}
              className="rounded-full border border-line bg-coal px-6 py-3 font-semibold text-paper transition-colors duration-200 hover:border-volt hover:text-volt"
            >
              Email me
            </a>
          </div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 gap-4 border-t border-line pt-8"
        >
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-muted">
              English
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              IELTS <span className="text-volt">7.0</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-muted">
              Languages
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              4 <span className="text-volt">spoken</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-muted">
              Work style
            </dt>
            <dd className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              Remote<span className="text-volt">-ready</span>
            </dd>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
