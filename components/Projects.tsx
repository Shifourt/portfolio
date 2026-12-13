"use client";

import Link from "next/link";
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

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-line bg-ink px-2.5 py-1 font-mono text-[11px] text-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

/**
 * Flagship project card: screenshot, description, metric chips, tags and
 * one primary next step. Everything is visible in one scroll — no
 * click-to-reveal, so it reads the same on phone, tablet and desktop.
 */
function FeaturedCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-coal transition-colors duration-300 hover:border-volt/50">
      {/* Shine that sweeps across the card on hover. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-volt/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <div className="relative aspect-[2/1] overflow-hidden bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-volt px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
          Featured
        </span>
        <span className="absolute right-4 top-4 rounded-full border border-line bg-ink/80 px-2.5 py-1 font-mono text-[11px] text-muted backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-volt">
          {project.category}
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        {project.metrics && (
          <dl className="mt-5 grid grid-cols-2 gap-2">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-line bg-ink px-4 py-3"
              >
                <dd className="font-display text-xl font-bold text-volt">
                  {m.value}
                </dd>
                <dt className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                  {m.label}
                </dt>
              </div>
            ))}
          </dl>
        )}

        <div className="mb-5 mt-5">
          <Tags tags={project.tags} />
        </div>

        <div className="mt-auto border-t border-line pt-5">
          <span className="flex flex-wrap items-center gap-2">
            {project.caseStudy ? (
              <Link
                href={project.caseStudy}
                className="inline-flex items-center gap-1.5 rounded-full bg-volt px-5 py-2 text-sm font-bold text-ink transition-colors hover:bg-paper"
              >
                View Case Study
                <ArrowIcon className="h-3.5 w-3.5" />
              </Link>
            ) : (
              project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-volt px-5 py-2 text-sm font-bold text-ink transition-colors hover:bg-paper"
                  aria-label={`Visit ${project.title} live site`}
                >
                  Visit Live Site
                  <ArrowIcon className="h-3.5 w-3.5" />
                </a>
              )
            )}
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-paper transition-colors hover:border-volt/60 hover:text-volt"
                aria-label={`View ${project.title} on GitHub`}
              >
                Code
              </a>
            ) : (
              project.privateRepo && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-sm text-muted">
                  <LockIcon />
                  Private repo
                </span>
              )
            )}
          </span>
        </div>
      </div>
    </article>
  );
}

/** Smaller shipped project: screenshot-led card with live + code links. */
function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-coal/60 transition-colors duration-300 hover:border-volt/50">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-volt/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <div className="relative aspect-[2/1] overflow-hidden bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {project.link && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-volt/50 bg-ink/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-volt backdrop-blur">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" />
            Live
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {project.category}
        </p>
        <h3 className="mt-1 font-display text-lg font-bold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mb-4 mt-4">
          <Tags tags={project.tags} />
        </div>
        <div className="mt-auto flex items-center gap-2 border-t border-line pt-4">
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
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-4 py-1.5 text-sm font-semibold text-paper transition-colors hover:border-volt/60 hover:text-volt"
              aria-label={`View ${project.title} on GitHub`}
            >
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="03" label="Projects" title="Work I'm proud of." />

        <Reveal>
          <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-2">
            {featured.map((p, i) => (
              <FeaturedCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-14 flex items-end justify-between gap-4">
            <h3 className="font-display text-2xl font-bold tracking-tight">
              More projects
            </h3>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {more.length} shipped sites
            </p>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
