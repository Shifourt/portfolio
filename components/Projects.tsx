"use client";

import Link from "next/link";
import * as React from "react";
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


/**
 * TimelineRow — a draggable project timeline inspired by beUI's
 * Timeline (drag to move through cards, one focused in the centre,
 * cables fanning from the top/bottom centre to the cards, ruler
 * ticks between them), rebuilt for this portfolio. Add a project to
 * lib/data.ts and it joins the track automatically: drag, snap and
 * cables all follow. Big featured row on top, smaller row below.
 */
function TimelineRow({
  children,
  cardWidthClass,
  label,
}: {
  children: React.ReactNode[];
  cardWidthClass: string;
  label: string;
}) {
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [translate, setTranslate] = React.useState<number | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [centers, setCenters] = React.useState<number[]>([]);
  const [viewportW, setViewportW] = React.useState(0);
  const [rowH, setRowH] = React.useState(0);
  const drag = React.useRef<{
    startX: number;
    base: number;
    moved: boolean;
    lastX: number;
    velocity: number;
    lastT: number;
  } | null>(null);

  const measure = React.useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const cards = Array.from(
      track.querySelectorAll<HTMLElement>("[data-timeline-card]"),
    );
    setCenters(cards.map((c) => c.offsetLeft + c.offsetWidth / 2));
    setViewportW(viewport.clientWidth);
    setRowH(track.offsetHeight);
  }, []);

  React.useEffect(() => {
    measure();
    const viewport = viewportRef.current;
    if (!viewport) return;
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    window.addEventListener("load", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("load", measure);
    };
  }, [measure, children.length]);

  // Start with the first card focused in the centre, like beUI.
  React.useEffect(() => {
    if (translate === null && centers.length && viewportW) {
      setTranslate(viewportW / 2 - centers[0]);
    }
  }, [centers, viewportW, translate]);

  const clamp = React.useCallback(
    (value: number) => {
      if (!centers.length || !viewportW) return value;
      const max = viewportW / 2 - centers[0];
      const min = viewportW / 2 - centers[centers.length - 1];
      return Math.min(max, Math.max(min, value));
    },
    [centers, viewportW],
  );

  const snap = React.useCallback(
    (value: number) => {
      if (!centers.length || !viewportW) return value;
      let best = value;
      let bestDist = Infinity;
      centers.forEach((c) => {
        const candidate = viewportW / 2 - c;
        const dist = Math.abs(candidate - value);
        if (dist < bestDist) {
          bestDist = dist;
          best = candidate;
        }
      });
      return best;
    },
    [centers, viewportW],
  );

  const current = translate ?? 0;
  const focusIndex = centers.length
    ? centers.reduce(
        (best, c, i) =>
          Math.abs(c + current - viewportW / 2) <
          Math.abs(centers[best] + current - viewportW / 2)
            ? i
            : best,
        0,
      )
    : 0;

  const goTo = (index: number) => {
    if (!centers[index] || !viewportW) return;
    setTranslate(viewportW / 2 - centers[index]);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    drag.current = {
      startX: e.clientX,
      base: current,
      moved: false,
      lastX: e.clientX,
      velocity: 0,
      lastT: performance.now(),
    };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 4) d.moved = true;
    const now = performance.now();
    if (now > d.lastT) {
      d.velocity = (e.clientX - d.lastX) / (now - d.lastT);
      d.lastX = e.clientX;
      d.lastT = now;
    }
    // Soft resistance past the ends.
    const raw = d.base + dx;
    const clamped = clamp(raw);
    setTranslate(clamped + (raw - clamped) * 0.25);
  };

  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
    if (!d) return;
    setTranslate((prev) => snap(clamp((prev ?? 0) + d.velocity * 160)));
  };

  const onClickCapture = (e: React.MouseEvent) => {
    // A real drag should not also trigger links inside the card.
    if (drag.current?.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div>
      <div
        ref={viewportRef}
        role="group"
        aria-label={label}
        aria-description="Use the left and right arrow keys to move between projects"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(Math.min(children.length - 1, focusIndex + 1));
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(Math.max(0, focusIndex - 1));
          }
        }}
        className="relative overflow-hidden py-14"
        style={{
          cursor: dragging ? "grabbing" : "grab",
          touchAction: "pan-y",
          maskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        {/* Cables fanning from top/bottom centre to the cards */}
        {viewportW > 0 && rowH > 0 && (
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            viewBox={`0 0 ${viewportW} ${rowH + 112}`}
            preserveAspectRatio="none"
          >
            {centers.map((c, i) => {
              const x = c + current;
              const dist = Math.abs(x - viewportW / 2) / viewportW;
              const opacity = Math.max(0, 0.55 - dist * 0.7);
              if (opacity <= 0.02) return null;
              const topY = 56;
              const bottomY = 56 + rowH;
              return (
                <g key={i} opacity={opacity}>
                  <line
                    x1={viewportW / 2}
                    y1={8}
                    x2={x}
                    y2={topY}
                    stroke={i === focusIndex ? "#a3e635" : "rgba(242,241,234,0.5)"}
                    strokeWidth={i === focusIndex ? 1.6 : 1.1}
                  />
                  <line
                    x1={x}
                    y1={bottomY}
                    x2={viewportW / 2}
                    y2={bottomY + 48}
                    stroke={i === focusIndex ? "#a3e635" : "rgba(242,241,234,0.5)"}
                    strokeWidth={i === focusIndex ? 1.6 : 1.1}
                  />
                  <circle cx={x} cy={topY} r={3.5} fill={i === focusIndex ? "#a3e635" : "#9a9a94"} />
                  <circle cx={x} cy={bottomY} r={3.5} fill={i === focusIndex ? "#a3e635" : "#9a9a94"} />
                </g>
              );
            })}
            {/* Ghost numerals drifting behind the cards, like beUI years */}
            {centers.map((c, i) => (
              <text
                key={`ghost-${i}`}
                x={c + current}
                y={150}
                textAnchor="middle"
                fontSize={170}
                fontWeight={700}
                fill="rgba(242,241,234,0.05)"
                style={{ fontFamily: "var(--font-display), sans-serif" }}
              >
                {String(i + 1).padStart(2, "0")}
              </text>
            ))}
            {/* Ruler tick groups in each gap, at the cards' midline */}
            {centers.slice(0, -1).map((c, i) => {
              const midX = (c + centers[i + 1]) / 2 + current;
              const midY = 56 + rowH / 2;
              const dist = Math.abs(midX - viewportW / 2) / viewportW;
              const opacity = Math.max(0, 0.5 - dist * 0.8);
              if (opacity <= 0.02) return null;
              return (
                <g key={`ruler-${i}`} opacity={opacity}>
                  {[14, 26, 38, 22, 44, 30, 18, 34, 24, 12].map((h, j) => (
                    <line
                      key={j}
                      x1={midX - 36 + j * 8}
                      y1={midY - h / 2}
                      x2={midX - 36 + j * 8}
                      y2={midY + h / 2}
                      stroke="rgba(242,241,234,0.55)"
                      strokeWidth={1.4}
                    />
                  ))}
                </g>
              );
            })}
            <circle cx={viewportW / 2} cy={8} r={4.5} fill="#a3e635" />
            <circle cx={viewportW / 2} cy={rowH + 104} r={4.5} fill="#a3e635" />
            {/* Ruler ticks along the bottom */}
            {Array.from({ length: Math.floor(viewportW / 28) }).map((_, i) => (
              <line
                key={`tick-${i}`}
                x1={i * 28 + 14}
                y1={rowH + 92}
                x2={i * 28 + 14}
                y2={rowH + (i % 4 === 0 ? 104 : 99)}
                stroke="rgba(242,241,234,0.18)"
                strokeWidth={1}
              />
            ))}
          </svg>
        )}

        <div
          ref={trackRef}
          className="relative z-10 flex items-stretch gap-6 px-2"
          style={{
            transform: `translateX(${current}px)`,
            transition: dragging
              ? "none"
              : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
            userSelect: "none",
          }}
        >
          {children.map((child, i) => {
            const spacing =
              centers.length > 1 ? Math.abs(centers[1] - centers[0]) : 400;
            const dist = centers[i]
              ? Math.abs(centers[i] + current - viewportW / 2) / spacing
              : 0;
            const scale = Math.max(0.55, 1 - dist * 0.22);
            return (
              <div
                key={i}
                data-timeline-card
                className={`shrink-0 ${cardWidthClass}`}
                style={{
                  transform: `scale(${scale})`,
                  opacity: Math.max(0.15, 1 - dist * 0.38),
                  transition: dragging
                    ? "none"
                    : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease",
                }}
                onClick={() => {
                  if (i !== focusIndex) goTo(i);
                }}
              >
                {child}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="03" label="Projects" title="Work I'm proud of." />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted">
          Drag to explore — cables follow the focused project
        </p>
      </div>

      <Reveal>
        <div className="mt-4">
          <TimelineRow label="Featured projects" cardWidthClass="w-[min(560px,86vw)]">
            {featured.map((p, i) => (
              <FeaturedCard key={p.title} project={p} index={i} />
            ))}
          </TimelineRow>
        </div>
      </Reveal>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mt-14 flex items-end justify-between gap-4">
          <h3 className="font-display text-2xl font-bold tracking-tight">
            More projects
          </h3>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            {more.length} shipped sites
          </p>
        </div>
      </div>

      <Reveal>
        <div className="mt-2">
          <TimelineRow label="More projects" cardWidthClass="w-[min(380px,82vw)]">
            {more.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </TimelineRow>
        </div>
      </Reveal>
    </section>
  );
}
