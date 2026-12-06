"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { certification, education, languages } from "@/lib/data";

function GradCapIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </svg>
  );
}

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="05" label="Education" title="Learning, on paper." />
        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* Education list */}
          <div className="space-y-6 lg:col-span-3">
            {education.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <article className="rounded-2xl border border-line bg-coal p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-volt/60">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-ink text-volt"
                      >
                        <GradCapIcon />
                      </span>
                      <h3 className="font-display text-xl font-bold tracking-tight">
                        {item.title}
                      </h3>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-volt">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-1 text-muted">{item.school}</p>
                  <p className="mt-1 text-sm font-medium text-paper/90">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* IELTS + languages */}
          <div className="space-y-6 lg:col-span-2">
            <Reveal delay={0.1}>
              <article className="rounded-2xl border border-volt/40 bg-coal p-7">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Certification
                </p>
                <h3 className="mt-2 font-display text-xl font-bold">
                  {certification.title}
                </h3>
                <p className="mt-1 font-display text-3xl font-bold text-volt">
                  {certification.result}
                </p>
                <dl className="mt-5 grid grid-cols-2 gap-3">
                  {certification.bands.map((band, i) => (
                    <div
                      key={band.label}
                      className="rounded-xl border border-line bg-ink px-4 py-3"
                    >
                      <dt className="text-xs uppercase tracking-wider text-muted">
                        {band.label}
                      </dt>
                      <dd className="mt-0.5 font-display text-xl font-bold">
                        {band.value}
                      </dd>
                      {/* Bar fills to the band score (out of 9) when scrolled into view. */}
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
                        <motion.div
                          className="h-full rounded-full bg-volt"
                          initial={{ width: 0 }}
                          whileInView={{
                            width: `${(parseFloat(band.value) / 9) * 100}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.9,
                            delay: i * 0.08,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm text-muted">{certification.date}</p>
              </article>
            </Reveal>
            <Reveal delay={0.18}>
              <article className="rounded-2xl border border-line bg-coal p-7 transition-colors duration-300 hover:border-volt/60">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Languages
                </p>
                <ul className="mt-4 space-y-3">
                  {languages.map((language) => (
                    <li
                      key={language.name}
                      className="flex items-center justify-between border-b border-line pb-3 text-sm last:border-0 last:pb-0"
                    >
                      <span className="font-medium">{language.name}</span>
                      <span className="text-muted">{language.level}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
