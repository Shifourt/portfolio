"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
      className="h-3.5 w-3.5 shrink-0"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function ProjectListItem({
  project,
  index,
  selected,
  onSelect,
}: {
  project: Project;
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative w-full overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt sm:p-5 ${
        selected
          ? "border-volt/70 bg-coal shadow-[0_0_36px_-12px_rgba(163,230,53,0.45)]"
          : "border-line bg-coal/50 hover:border-volt/40 hover:bg-coal"
      }`}
    >
      {/* Shine that sweeps across the card on hover. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-volt/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="flex items-start justify-between gap-3">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span
            className={`font-mono text-sm font-semibold ${
              selected ? "text-volt" : "text-muted"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`font-display text-base font-bold tracking-tight transition-colors sm:text-lg ${
              selected ? "text-paper" : "text-paper/80 group-hover:text-paper"
            }`}
          >
            {project.title}
          </span>
          {project.featured && (
            <span className="rounded-full bg-volt px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">
              Featured
            </span>
          )}
        </span>
        <ArrowIcon
          className={`mt-1 h-4 w-4 shrink-0 transition-all duration-200 ${
            selected
              ? "text-volt"
              : "text-muted group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt"
          }`}
        />
      </span>
      <span className="mt-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted">
        {project.category}
      </span>
      <span className="mt-2 line-clamp-2 block text-sm leading-relaxed text-muted">
        {project.description}
      </span>
    </button>
  );
}

function PreviewPanel({ project }: { project: Project }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-coal shadow-[0_0_70px_-18px_rgba(163,230,53,0.35)]">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-volt" />
          <span className="h-2.5 w-2.5 rounded-full bg-paper/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted/60" />
        </span>
        <span className="min-w-0 flex-1 truncate text-center font-mono text-xs text-muted">
          {project.domain}
        </span>
        {project.video ? (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className={`shrink-0 rounded-full border px-3 py-1 font-mono text-xs font-semibold transition-colors ${
              playing
                ? "border-volt bg-volt text-ink"
                : "border-volt/60 text-volt hover:bg-volt/10"
            }`}
          >
            {playing ? "■ Stop" : "▶ Demo"}
          </button>
        ) : project.link ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-volt/50 bg-volt/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-volt">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" />
            Live
          </span>
        ) : project.github ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-volt/50 bg-volt/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-volt">
            Open source
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
            <LockIcon />
            Private
          </span>
        )}
      </div>

      {/* Screenshot / demo video */}
      <div className="relative aspect-[16/10] overflow-hidden bg-ink sm:aspect-[2/1]">
        <AnimatePresence mode="wait">
          {playing && project.video ? (
            <motion.video
              key={`${project.title}-video`}
              src={project.video}
              autoPlay
              muted
              loop
              playsInline
              onEnded={() => setPlaying(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          ) : (
            <motion.img
              key={project.title}
              src={project.image}
              alt={`${project.title} preview`}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Footer: tech chips + actions */}
      <div className="flex flex-col gap-3 border-t border-line px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
        <ul className="flex flex-1 flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line bg-ink px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-4 py-1.5 text-sm font-semibold text-paper transition-colors hover:border-volt/60 hover:text-volt"
              aria-label={`View ${project.title} on GitHub`}
            >
              Code
            </a>
          ) : (
            project.privateRepo && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm text-muted">
                <LockIcon />
                Private repo
              </span>
            )
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-volt px-4 py-1.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
              aria-label={`Visit ${project.title} live site`}
            >
              Visit Live
              <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];

  return (
    <section id="projects" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="03" label="Projects" title="Work I'm proud of." />
        <Reveal>
          <div className="mt-10 grid items-start gap-6 sm:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Preview first on mobile/tablet, list below; side by side + sticky on desktop.
                Not sticky below lg: a pinned preview covers most of a phone screen,
                especially in landscape. Width capped on tablet so it does not balloon. */}
            <div className="order-1 mx-auto w-full max-w-2xl lg:sticky lg:top-24 lg:order-2 lg:max-w-none">
              <PreviewPanel key={project.title} project={project} />
            </div>
            <div className="order-2 grid gap-3 sm:grid-cols-2 lg:order-1 lg:flex lg:flex-col">
              {projects.map((p, i) => (
                <ProjectListItem
                  key={p.title}
                  project={p}
                  index={i}
                  selected={i === selected}
                  onSelect={() => setSelected(i)}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
