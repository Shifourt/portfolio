"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/data";
import CubeParticles from "@/components/CubeParticles";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section id="top" className="noise relative overflow-hidden bg-grid pb-20 pt-36 sm:pt-44">
      {/* Particles as the hero's background layer — full width, behind
          the centred content. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <CubeParticles />
      </div>
      {/* Glow, bottom centre, behind the buttons */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-volt/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Single-column hero, centred: headline, buttons and stats
            all sit in the middle now the cube is gone. No absolute
            positioning, no floating chips — so nothing can drift over
            the headline. The ambient snake roams the whole page behind
            the content. */}
        <div className="text-center">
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
              className="mt-10 flex flex-col gap-8"
            >
              <div className="mx-auto max-w-xl">
                <p className="font-display text-2xl font-semibold text-paper sm:text-3xl">
                  {site.role}
                  <span className="text-volt"> — </span>
                  {site.location}
                </p>
                <p className="mt-4 text-lg leading-relaxed text-muted">
                  {site.tagline}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap justify-center gap-3">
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
                <a
                  href="/shifat-hossain-cv.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-coal px-6 py-3 font-semibold text-paper transition-colors duration-200 hover:border-volt hover:text-volt"
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" x2="12" y1="15" y2="3" />
                  </svg>
                  Download CV
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 gap-4 border-t border-line pt-8 text-center"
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
