import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/lib/data";

function BriefcaseIcon() {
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
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="04" label="Experience" title="Where I've worked." />
        <div className="mt-12 space-y-6">
          {experience.map((job) => (
            <Reveal key={job.company}>
              <article className="relative overflow-hidden rounded-3xl border border-line bg-coal p-8 transition-colors duration-300 hover:border-volt/60 sm:p-10">
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-full w-1 bg-volt"
                />
                {/* Pulsing node on the timeline bar. */}
                <span
                  aria-hidden
                  className="absolute -left-[3px] top-8 h-2.5 w-2.5 animate-pulse rounded-full bg-volt ring-4 ring-coal"
                />
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-ink text-volt"
                  >
                    <BriefcaseIcon />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                        {job.role}{" "}
                        <span className="text-volt">·</span>{" "}
                        <span className="text-paper/90">{job.company}</span>
                      </h3>
                      <p className="shrink-0 text-sm font-semibold text-muted">
                        {job.period}
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-muted">
                      {job.type} · {job.location}
                    </p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-paper/90">
                      <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-volt" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
