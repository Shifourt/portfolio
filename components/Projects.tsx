"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects, type Project } from "@/lib/data";

function LockIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

/** Little browser-window dots, like the top of an app window. */
function BrowserChrome() {
  return (
    <div aria-hidden className="mb-6 flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-volt" />
      <span className="h-2.5 w-2.5 rounded-full bg-paper/50" />
      <span className="h-2.5 w-2.5 rounded-full bg-muted/60" />
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-line bg-ink px-3 py-1 text-xs text-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="group relative overflow-hidden rounded-3xl border border-volt/40 bg-coal p-8 transition-colors duration-300 hover:border-volt sm:p-10">
        {/* Glow that slowly drifts, like the hero's. */}
        <motion.div
          aria-hidden
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-volt/15 blur-[80px]"
        />
        <div className="relative">
          <BrowserChrome />
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-volt px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
              Featured project
            </span>
            <span className="text-sm text-muted">Full-stack · End to end</span>
          </div>
          <h3 className="mt-6 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            {project.description}
          </p>
          <Tags tags={project.tags} />
          <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-line bg-ink px-4 py-2 text-sm text-paper/90">
            <LockIcon />
            Private repo — available on request
          </p>
        </div>
      </article>
    </Reveal>
  );
}

function SampleCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal delay={delay}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-coal p-7 transition-all duration-300 hover:-translate-y-1 hover:border-volt/60">
        {/* Shine that sweeps across the card on hover. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-volt/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
        <div className="relative flex h-full flex-col">
          <BrowserChrome />
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-2xl font-bold tracking-tight">
              {project.title}
            </h3>
            <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-volt/50 bg-volt/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-volt">
              <span
                aria-hidden
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt"
              />
              Live
            </span>
          </div>
          <p className="mt-3 flex-1 leading-relaxed text-muted">
            {project.description}
          </p>
          <Tags tags={project.tags} />
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <a
              href={project.link ?? "#"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-paper transition-colors hover:text-volt"
              aria-label={`View live demo of ${project.title}`}
            >
              Live demo
              <ArrowIcon />
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-muted transition-colors hover:text-volt"
                aria-label={`View ${project.title} on GitHub`}
              >
                GitHub
                <ArrowIcon />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const samples = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="03" label="Projects" title="Work I'm proud of." />
        <div className="mt-12 space-y-6">
          {featured && <FeaturedCard project={featured} />}
          <div className="grid gap-6 md:grid-cols-3">
            {samples.map((project, i) => (
              <SampleCard key={project.title} project={project} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
