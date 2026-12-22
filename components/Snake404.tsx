"use client";

import * as React from "react";

/**
 * Snake404 — three snakes slither in from different angles and their
 * bodies become the digits 4, 0 and 4.
 *
 * Each snake follows one continuous SVG path: an entry run from
 * off-canvas (top-left / bottom / top-right) that flows straight into
 * tracing its digit. The travelled part of the digit stays drawn, a
 * dotted body trails behind the head, and the head (with eyes) comes
 * to rest at the end of the digit. Reduced-motion users get the
 * finished 404 immediately.
 */

type SnakeSpec = {
  /** Full path: entry run + digit trace, continuous. */
  d: string;
  /** Length of the entry run inside `d` (digit starts after this). */
  entryLength: number;
  color: string;
  delay: number; // ms
  /** Curved tail swoosh under the digit, drawn at the same time. */
  tail: string;
};

// Canvas 960 x 360. Digit 4 trace (continuous):
//   start mid-left -> diagonal up -> across -> down -> bar right ->
//   back -> down to baseline.
// Digit 0: full ellipse starting at the bottom.
const SNAKES: SnakeSpec[] = [
  {
    // First 4 — enters from the top-left corner.
    d: "M -90 -70 L 55 215 L 165 40 L 215 40 L 215 215 L 290 215 L 215 215 L 215 320",
    entryLength: 320,
    color: "#a3e635", // volt
    delay: 0,
    tail: "M 215 335 C 110 445, 330 490, 452 340",
  },
  {
    // 0 — enters from below.
    d: "M 480 470 L 480 320 A 92 140 0 1 1 480 40 A 92 140 0 1 1 480 320",
    entryLength: 150,
    color: "#eab308", // gold, like the ambient snake's food
    delay: 0,
    tail: "M 480 335 C 420 420, 545 420, 560 345",
  },
  {
    // Second 4 — enters from the top-right corner.
    d: "M 1050 -70 L 685 215 L 795 40 L 845 40 L 845 215 L 920 215 L 845 215 L 845 320",
    entryLength: 463,
    color: "#f2f1ea", // paper
    delay: 0,
    tail: "M 845 335 C 765 435, 905 455, 918 345",
  },
];

const DURATION = 2300; // ms per snake
const BODY_DOTS = 16;
const BODY_SPACING = 17; // px of path between body segments

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export default function Snake404() {
  const pathRefs = React.useRef<(SVGPathElement | null)[]>([]);
  const digitRefs = React.useRef<(SVGPathElement | null)[]>([]);
  const innerRefs = React.useRef<(SVGPathElement | null)[]>([]);
  const tailRefs = React.useRef<(SVGPathElement | null)[]>([]);
  const headRefs = React.useRef<(SVGGElement | null)[]>([]);
  const dotRefs = React.useRef<(SVGCircleElement | null)[][]>(
    SNAKES.map(() => []),
  );

  React.useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const lengths = pathRefs.current.map((p) => p?.getTotalLength() ?? 0);

    const render = (elapsed: number) => {
      SNAKES.forEach((snake, i) => {
        const path = pathRefs.current[i];
        const digit = digitRefs.current[i];
        const head = headRefs.current[i];
        if (!path || !digit || !head) return;
        const total = lengths[i];

        const t = reduced
          ? 1
          : Math.min(1, Math.max(0, (elapsed - snake.delay) / DURATION));
        const travelled = easeInOut(t) * total;

        // Digit portion drawn so far (entry run excluded).
        const digitTotal = total - snake.entryLength;
        const digitDrawn = Math.max(
          0,
          Math.min(digitTotal, travelled - snake.entryLength),
        );
        digit.style.strokeDasharray = `${digitDrawn} ${digitTotal + 1}`;
        const inner = innerRefs.current[i];
        if (inner) inner.style.strokeDasharray = `${digitDrawn} ${digitTotal + 1}`;
        const tail = tailRefs.current[i];
        if (tail) {
          const tailTotal = tail.getTotalLength();
          tail.style.strokeDasharray = `${t * tailTotal} ${tailTotal + 1}`;
        }

        // Head position + facing.
        const headDist = Math.min(travelled, total);
        const pos = path.getPointAtLength(headDist);
        const ahead = path.getPointAtLength(Math.min(total, headDist + 2));
        const angle =
          (Math.atan2(ahead.y - pos.y, ahead.x - pos.x) * 180) / Math.PI;
        head.setAttribute(
          "transform",
          `translate(${pos.x} ${pos.y}) rotate(${angle})`,
        );
        head.style.opacity = t > 0 ? "1" : "0";

        // Body segments trailing behind the head.
        dotRefs.current[i].forEach((dot, j) => {
          if (!dot) return;
          const d = headDist - (j + 1) * BODY_SPACING;
          if (d < 0 || t >= 1) {
            dot.style.opacity = "0";
            return;
          }
          const p = path.getPointAtLength(d);
          dot.setAttribute("cx", String(p.x));
          dot.setAttribute("cy", String(p.y));
          dot.style.opacity = String(0.95 - j * 0.05);
        });
      });
    };

    if (reduced) {
      render(Infinity);
      return;
    }

    let raf = 0;
    const introSeen = sessionStorage.getItem("sh-intro") === "1";
    const baseDelay = introSeen ? 150 : 2950;
    const start = performance.now() + baseDelay;
    const loop = (now: number) => {
      const elapsed = now - start;
      render(elapsed);
      if (elapsed < DURATION + SNAKES[SNAKES.length - 1].delay + 60) {
        raf = requestAnimationFrame(loop);
      } else {
        render(Infinity);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <svg
      viewBox="0 0 960 520"
      className="w-full max-w-4xl"
      role="img"
      aria-label="404 — three snakes forming the numbers"
    >
      {SNAKES.map((snake, i) => (
        <g key={i}>
          {/* Faint full digit underneath, so the shape is hinted */}
          <path
            d={snake.d}
            fill="none"
            stroke="#232326"
            strokeWidth={30}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={`0 10000`}
            ref={(el) => {
              // Ghost = digit only: offset past the entry run.
              if (el) {
                const total = el.getTotalLength();
                el.style.strokeDasharray = `0 ${snake.entryLength} ${total - snake.entryLength} 1`;
              }
            }}
          />
          {/* Invisible full path used for measuring / head travel */}
          <path
            d={snake.d}
            fill="none"
            stroke="none"
            ref={(el) => {
              pathRefs.current[i] = el;
            }}
          />
          {/* The digit as the snake draws it */}
          <path
            d={snake.d}
            fill="none"
            stroke={snake.color}
            strokeWidth={30}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="0 10000"
            strokeDashoffset={-snake.entryLength}
            ref={(el) => {
              digitRefs.current[i] = el;
            }}
          />
          {/* Hollow centre — double-outline look from Rafi's sketch */}
          <path
            d={snake.d}
            fill="none"
            stroke="#0a0a0b"
            strokeWidth={20}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="0 10000"
            strokeDashoffset={-snake.entryLength}
            ref={(el) => {
              innerRefs.current[i] = el;
            }}
          />
          {/* Tail swoosh under the digit */}
          <path
            d={snake.tail}
            fill="none"
            stroke={snake.color}
            strokeWidth={7}
            strokeLinecap="round"
            strokeDasharray="0 10000"
            opacity={0.9}
            ref={(el) => {
              tailRefs.current[i] = el;
            }}
          />
          {/* Body segments */}
          {Array.from({ length: BODY_DOTS }).map((_, j) => (
            <circle
              key={j}
              r={13 - j * 0.55}
              fill={snake.color}
              opacity={0}
              ref={(el) => {
                dotRefs.current[i][j] = el;
              }}
            />
          ))}
          {/* Head with eyes, facing travel direction */}
          <g
            opacity={0}
            ref={(el) => {
              headRefs.current[i] = el;
            }}
          >
            <circle r={21} fill={snake.color} />
            <circle cx={8} cy={-8} r={4.2} fill="#0a0a0b" />
            <circle cx={8} cy={8} r={4.2} fill="#0a0a0b" />
            {/* Tongue */}
            <path
              d="M 21 0 L 33 0 M 33 0 L 39 -5 M 33 0 L 39 5"
              stroke="#e11d48"
              strokeWidth={2.4}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
