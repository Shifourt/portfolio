import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CubeParticles from "@/components/CubeParticles";
import { site } from "@/lib/data";

function GitHubIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function MailIcon() {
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
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-line bg-grid py-24 sm:py-32"
    >
      {/* The hero's particle field, sparse behind the contact cards. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <CubeParticles />
      </div>
      {/* Soft glow that slowly drifts. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 animate-drift rounded-full bg-volt/10 blur-[100px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading index="06" label="Contact" title="Let's build something fast." />
        <Reveal className="mt-12">
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            I&rsquo;m open to remote frontend roles and freelance projects. The
            fastest way to reach me is email — or find me on GitHub and
            LinkedIn.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <div className="grid gap-4 sm:grid-cols-3">
            <a
              href={`mailto:${site.email}`}
              className="group flex items-center gap-4 rounded-2xl bg-volt p-6 text-ink transition-transform duration-200 hover:scale-[1.02]"
            >
              <MailIcon />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider opacity-70">
                  Email
                </span>
                <span className="block break-all font-semibold">{site.email}</span>
              </span>
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-line bg-coal p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-volt/60"
            >
              <GitHubIcon />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  GitHub
                </span>
                <span className="block font-semibold">github.com/Shifourt</span>
              </span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-line bg-coal p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-volt/60"
            >
              <LinkedInIcon />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  LinkedIn
                </span>
                <span className="block font-semibold">linkedin.com/in/shifathossainhere</span>
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
