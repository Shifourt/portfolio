import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
};

/** Numbered section heading: "01 — About" + big display title. */
export default function SectionHeading({ index, label, title }: SectionHeadingProps) {
  return (
    <Reveal>
      <p className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-volt">
        <span>{index}</span>
        <span aria-hidden className="h-px w-10 bg-volt" />
        <span>{label}</span>
      </p>
      <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}
