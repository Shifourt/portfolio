import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-grid py-24 sm:py-32"
    >
      {/* Soft glow that slowly drifts, like the hero's. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-10 h-72 w-72 animate-drift rounded-full bg-volt/10 blur-[100px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="01" label="About" title="A developer who sweats the details." />
        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-2">
            <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-coal transition-colors duration-300 hover:border-volt/40">
              {about.facts.map((fact) => (
                <div key={fact.label} className="px-6 py-4">
                  <dt className="text-xs uppercase tracking-[0.2em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-medium text-paper">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
