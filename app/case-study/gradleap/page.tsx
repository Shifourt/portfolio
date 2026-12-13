import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import StudentJourneyDiagram from "@/components/StudentJourneyDiagram";

export const metadata: Metadata = {
  title: "GradLeap LMS — Case Study · Shifat Hossain",
  description:
    "How I built GradLeap's learning platform end to end: React 19 frontend, Django REST backend, course marketplace, live batches, books and payments.",
};

const metrics = [
  { value: "336", label: "commits", note: "Dec 2025 – May 2026" },
  { value: "184", label: "React components", note: "TypeScript throughout" },
  { value: "51", label: "API endpoints", note: "documented REST API" },
  { value: "32", label: "data models", note: "Django ORM" },
  { value: "~38k", label: "lines of code", note: "frontend + backend" },
  { value: "1", label: "developer", note: "built solo, end to end" },
];

const features = [
  {
    title: "Unified marketplace",
    body: "Digital courses, live batches and physical books sold from one storefront, with cart, checkout and order management behind a single account.",
  },
  {
    title: "My Learning dashboard",
    body: "A high-motion student hub with progress tracking and clear active states, so learners always know where they left off.",
  },
  {
    title: "Performance-first UI",
    body: "TanStack Query caching and skeleton loaders keep pages feeling instant with zero layout shift while data loads.",
  },
  {
    title: "Service-layer backend",
    body: "Business logic lives in isolated Django services — payments, orders, enrolments — instead of fat views, so each flow can be tested and changed safely.",
  },
  {
    title: "Hardened checkout",
    body: "Atomic transactions and unified permission classes protect orders and payments from partial writes and unauthorised access.",
  },
  {
    title: "Resilience by default",
    body: "Global error boundaries and fail-safe initialisation mean one broken widget never white-screens the whole app.",
  },
];

const architecture = [
  {
    step: "React 19 frontend",
    body: "Vite + TypeScript SPA. TanStack Query owns server state, Zustand owns client state, Framer Motion handles transitions.",
  },
  {
    step: "Django REST API",
    body: "Django 5 + DRF with service-oriented apps: accounts, courses, books, orders, support. 51 documented endpoints.",
  },
  {
    step: "PostgreSQL + Redis",
    body: "PostgreSQL in production (SQLite in dev), Redis for cache and the Django Q2 background task broker.",
  },
  {
    step: "Tracking & admin",
    body: "Meta Pixel + Conversions API for ad attribution, Jazzmin admin for the operations team.",
  },
];

const problems = [
  {
    title: "One checkout, three product types",
    body: "Courses, live batches and physical books each enrol, ship and refund differently, but buyers expected one cart. I modelled orders around line items with per-type fulfilment services, wrapped in atomic transactions so a failed payment never leaves a half-created enrolment.",
  },
  {
    title: "Pages that jumped while loading",
    body: "Course grids and dashboards shifted as images and data arrived. Skeleton loaders matched to the final layout plus TanStack Query's cache removed the jitter — repeat visits render instantly from cache while fresh data loads behind them.",
  },
  {
    title: "A crash anywhere took down everything",
    body: "Early builds white-screened when any component threw. Global error boundaries with friendly retry states isolate failures to the broken section, and fail-safe initialisation keeps the app booting even when optional services are down.",
  },
];

const stack = [
  "React 19",
  "TypeScript",
  "Vite",
  "Tailwind CSS",
  "TanStack Query",
  "Zustand",
  "Framer Motion",
  "Django 5",
  "Django REST Framework",
  "PostgreSQL",
  "Redis",
  "Django Q2",
];

export default function GradLeapCaseStudy() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <Reveal>
        <Link
          href="/#projects"
          className="font-mono text-sm text-muted transition-colors hover:text-volt"
        >
          ← Back to Projects
        </Link>
        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-volt">
          Case study · GradLeap · Dec 2025 – May 2026
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl">
          GradLeap LMS
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
          A full-stack learning platform and e-commerce store for an EdTech
          startup — course marketplace, live batches, a bookstore and a
          student dashboard. I was the only developer: I built the React
          frontend and the Django backend end to end.
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          <a
            href="https://github.com/Shifourt/Gradleap-Website"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-volt px-5 py-2 text-sm font-bold text-ink transition-colors hover:bg-paper"
          >
            View the Code
          </a>
          <Link
            href="/#contact"
            className="rounded-full border border-line px-5 py-2 text-sm font-semibold text-paper transition-colors hover:border-volt/60 hover:text-volt"
          >
            Get in Touch
          </Link>
        </div>
      </Reveal>

      <Reveal>
        <dl className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-3xl border border-line bg-coal px-4 py-5"
            >
              <dd className="font-display text-3xl font-bold text-volt">
                {m.value}
              </dd>
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-wider text-paper">
                {m.label}
              </dt>
              <p className="mt-1 text-xs text-muted">{m.note}</p>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal>
        <section className="mt-20">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            The problem
          </h2>
          <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-muted">
            <p>
              GradLeap sold learning in three forms — recorded courses, live
              batches and physical books — but had no platform of its own.
              Students, payments and progress were scattered across tools
              that did not talk to each other.
            </p>
            <p>
              The brief was one product: a storefront that sells all three, a
              dashboard where students actually learn, and an admin the small
              team could run without a developer. Built by one person, on a
              startup timeline.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-20">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            What I built
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <article
                key={f.title}
                className="rounded-3xl border border-line bg-coal p-6 transition-colors hover:border-volt/50"
              >
                <p className="font-mono text-sm font-semibold text-volt">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {f.body}
                </p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-20">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            Student journey
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">
            The path every student takes through the platform — from first
            visit to finished course, without leaving the product.
          </p>
          <div className="mt-8">
            <StudentJourneyDiagram />
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-20">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            Architecture
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {architecture.map((a, i) => (
              <article
                key={a.step}
                className="relative rounded-3xl border border-line bg-coal p-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Layer {i + 1}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-volt">
                  {a.step}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {a.body}
                </p>
                {i < architecture.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-volt lg:block"
                  >
                    →
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-20">
          <h2 className="font-display text-3xl font-bold tracking-tight">
            Hardest problems
          </h2>
          <div className="mt-8 space-y-4">
            {problems.map((p) => (
              <article
                key={p.title}
                className="rounded-3xl border border-line bg-coal p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted">
                  {p.body}
                </p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-20 rounded-3xl border border-line bg-coal p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Full stack
          </h2>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {stack.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line bg-ink px-3 py-1.5 font-mono text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
            GradLeap has since shut down, so there is no live site — the code
            is public on GitHub, with setup instructions in the README.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href="https://github.com/Shifourt/Gradleap-Website"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-volt px-5 py-2 text-sm font-bold text-ink transition-colors hover:bg-paper"
            >
              View the Code
            </a>
            <Link
              href="/#contact"
              className="rounded-full border border-line px-5 py-2 text-sm font-semibold text-paper transition-colors hover:border-volt/60 hover:text-volt"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
