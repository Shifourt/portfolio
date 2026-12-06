"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { site } from "@/lib/data";
import CubeParticles from "@/components/CubeParticles";

// Lazy-load the 3D cube so Three.js doesn't weigh down the first load.
const RubikCube = dynamic(() => import("@/components/RubikCube"), {
  ssr: false,
});

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section id="top" className="noise relative overflow-hidden bg-grid pb-20 pt-32 sm:pt-40">
      {/* Volt glow, top right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-volt/20 blur-[120px]"
      />
      {/* Second glow, bottom left */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-[-8%] h-80 w-80 rounded-full bg-volt/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean two-column hero: text on the left, cube on the right.
            No absolute positioning, no floating chips, no particles —
            so nothing can drift over the headline. */}
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px]">
          <div>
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

            <h1 className="font-display font-bold leading-[0.9] tracking-tight">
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
          </div>

          {/* Cube column — in the normal flow, so it can never overlap the text.
              Hidden on small screens. Particles live only here, on the
              right side of the hero, around the cube. */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="relative hidden lg:block"
          >
            <CubeParticles />
            <div className="relative">
              <RubikCube />
            </div>
          </motion.div>
        </div>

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
