import { marqueeItems } from "@/lib/data";

/** Infinite scrolling strip of core technologies. */
export default function Marquee() {
  // Four copies: translating -50% moves exactly two copies, so the loop is seamless.
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div
      className="overflow-hidden border-y border-line bg-coal py-4"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-display text-lg font-semibold uppercase tracking-wider text-paper/80"
          >
            {item}
            <span className="inline-block h-2 w-2 rotate-45 bg-volt" />
          </span>
        ))}
      </div>
    </div>
  );
}
