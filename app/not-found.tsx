import Link from "next/link";
import Snake404 from "@/components/Snake404";

export const metadata = {
  title: "404 — Page not found | Shifat Hossain",
  description: "This page does not exist. Head back home or explore my projects.",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      {/* Blueprint grid backdrop */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      {/* Soft volt glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/10 blur-3xl"
      />

      <div className="relative flex flex-col items-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-volt">
          Error · Page not found
        </p>

        {/* Three snakes slither in and become 404 */}
        <Snake404 />

        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">
          This page wandered off. The link may be old, or the address has a
          typo. Everything real is one click away.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-volt px-6 py-3 text-sm font-semibold text-ink transition hover:bg-voltdark hover:text-paper"
          >
            Back home
          </Link>
          <Link
            href="/#projects"
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-paper transition hover:border-volt hover:text-volt"
          >
            See projects
          </Link>
          <Link
            href="/case-study/gradleap"
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-paper transition hover:border-volt hover:text-volt"
          >
            GradLeap case study
          </Link>
        </div>

        <p className="mt-12 font-mono text-xs text-muted/70">
          shifathossain.vercel.app
        </p>
      </div>
    </main>
  );
}
