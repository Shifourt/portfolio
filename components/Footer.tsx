import { site } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <p className="text-sm text-muted">
          © {year} {site.name} · {site.location}
        </p>
        <p className="text-sm text-muted">
          Built with <span className="text-paper">Next.js</span> &amp;{" "}
          <span className="text-paper">Tailwind CSS</span> · No backend, just
          fast static pages.
        </p>
        <a
          href="#top"
          className="text-sm font-semibold text-volt transition-colors hover:text-paper"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
