"use client";

/**
 * Student-journey flow diagram for the GradLeap case study.
 * Drawn as SVG in the site theme (ink / coal / volt / mono labels) so it
 * stays crisp at every size. Two layouts: a wide branching diagram on
 * desktop, a vertical flow on phones where wide diagrams turn unreadable.
 */

const INK = "#0a0a0b";
const COAL = "#121214";
const LINE = "#2a2a2e";
const PAPER = "#f2f1ea";
const MUTED = "#9a9a94";
const VOLT = "#a3e635";

function Node({
  x,
  y,
  w,
  h,
  title,
  sub,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={16}
        fill={accent ? VOLT : COAL}
        stroke={accent ? VOLT : LINE}
        strokeWidth={1.5}
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 4 : y + h / 2 + 5}
        textAnchor="middle"
        fontFamily="var(--font-display), sans-serif"
        fontWeight={700}
        fontSize={17}
        fill={accent ? INK : PAPER}
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 18}
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize={12}
          fill={accent ? INK : MUTED}
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ d, dashed = false }: { d: string; dashed?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={VOLT}
      strokeWidth={2}
      strokeDasharray={dashed ? "6 6" : undefined}
      markerEnd="url(#journey-arrow)"
    />
  );
}

function Label({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <g>
      <rect x={x - 26} y={y - 13} width={52} height={26} rx={13} fill={INK} stroke={LINE} />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize={12}
        fontWeight={700}
        fill={VOLT}
      >
        {text}
      </text>
    </g>
  );
}

function DesktopDiagram() {
  // Canvas 1200 x 780. Centre column x=600.
  const modules = [
    { title: "Courses", sub: "browse · enrol" },
    { title: "Library", sub: "PDFs · videos" },
    { title: "Bundles", sub: "offers · discounts" },
    { title: "Resources", sub: "free materials" },
    { title: "Search", sub: "global search" },
    { title: "Profile", sub: "progress · settings" },
  ];
  const modW = 176;
  const gap = (1200 - modules.length * modW) / (modules.length - 1);

  return (
    <svg
      viewBox="0 0 1200 780"
      role="img"
      aria-label="Student journey flow diagram: land on the marketplace, auth check, home dashboard, six modules, cart and checkout, enrolled, My Learning dashboard, track progress."
      className="h-auto w-full"
    >
      <defs>
        <marker
          id="journey-arrow"
          viewBox="0 0 10 10"
          refX={8}
          refY={5}
          markerWidth={7}
          markerHeight={7}
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={VOLT} />
        </marker>
      </defs>

      {/* Start */}
      <Node x={460} y={10} w={280} h={64} title="Land on marketplace" sub="courses · live batches · books" />
      <Arrow d="M600 74 L600 104" />

      {/* Auth diamond */}
      <polygon
        points="600,104 780,160 600,216 420,160"
        fill={COAL}
        stroke={VOLT}
        strokeWidth={1.5}
      />
      <text
        x={600}
        y={154}
        textAnchor="middle"
        fontFamily="var(--font-display), sans-serif"
        fontWeight={700}
        fontSize={17}
        fill={PAPER}
      >
        Logged in?
      </text>
      <text
        x={600}
        y={176}
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize={12}
        fill={MUTED}
      >
        auth check
      </text>

      {/* NO branch → login → dashboard */}
      <Arrow d="M780 160 L950 160 L950 196" />
      <Label x={865} y={160} text="NO" />
      <Node x={810} y={196} w={280} h={64} title="Login / Sign up" sub="email + password" />
      <Arrow d="M810 228 L760 228 L760 262" />

      {/* YES branch → dashboard */}
      <Arrow d="M420 160 L250 160 L250 262 L440 262" />
      <Label x={335} y={160} text="YES" />

      {/* Dashboard */}
      <Node x={440} y={230} w={320} h={64} title="Home dashboard" sub="featured · recommended · search" accent />

      {/* Fan-out to modules */}
      <path d="M600 294 L600 322" stroke={VOLT} strokeWidth={2} fill="none" />
      <path
        d={`M${modW / 2} 322 L${1200 - modW / 2} 322`}
        stroke={VOLT}
        strokeWidth={2}
        fill="none"
      />
      {modules.map((m, i) => {
        const x = i * (modW + gap);
        const cx = x + modW / 2;
        return (
          <g key={m.title}>
            <Arrow d={`M${cx} 322 L${cx} 352`} />
            <Node x={x} y={352} w={modW} h={76} title={m.title} sub={m.sub} />
          </g>
        );
      })}

      {/* Modules → cart */}
      <path
        d={`M${modW / 2} 428 L${modW / 2} 458 L${1200 - modW / 2} 458 L${1200 - modW / 2} 428`}
        stroke={VOLT}
        strokeWidth={2}
        strokeDasharray="6 6"
        fill="none"
      />
      <Arrow d="M600 458 L600 488" dashed />
      <Node x={440} y={488} w={320} h={64} title="Cart & checkout" sub="one cart · atomic payment" />
      <path d="M600 552 L600 560" stroke={VOLT} strokeWidth={2} fill="none" />

      {/* Enrolled → learning → progress */}
      <Node x={150} y={582} w={280} h={64} title="Enrolled instantly" sub="same transaction" />
      <Node x={460} y={582} w={280} h={64} title="My Learning" sub="resume anywhere" />
      <Node x={770} y={582} w={280} h={64} title="Track progress" sub="finish · come back" />
      <path d="M290 560 L910 560" stroke={VOLT} strokeWidth={2} fill="none" />
      <Arrow d="M290 560 L290 576" />
      <Arrow d="M600 560 L600 576" />
      <Arrow d="M910 560 L910 576" />

      {/* Loop back */}
      <Arrow d="M1050 614 L1168 614 L1168 42 L748 42" dashed />
      <text
        x={1186}
        y={330}
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize={12}
        fill={MUTED}
        transform="rotate(90 1186 330)"
      >
        recommendations bring students back
      </text>
    </svg>
  );
}

function MobileDiagram() {
  // Canvas 400 x 1180, single column with the auth branch folded in.
  const steps: { title: string; sub: string; accent?: boolean }[] = [
    { title: "Land on marketplace", sub: "courses · live batches · books" },
    { title: "Logged in?", sub: "no → login / sign up first" },
    { title: "Home dashboard", sub: "featured · recommended · search", accent: true },
    { title: "Browse modules", sub: "courses · library · bundles · more" },
    { title: "Cart & checkout", sub: "one cart · atomic payment" },
    { title: "Enrolled instantly", sub: "same transaction" },
    { title: "My Learning", sub: "resume anywhere" },
    { title: "Track progress", sub: "finish · come back for more" },
  ];
  const h = 72;
  const gapY = 44;

  return (
    <svg
      viewBox={`0 0 400 ${steps.length * (h + gapY)}`}
      role="img"
      aria-label="Student journey flow diagram: land on the marketplace, auth check, home dashboard, browse modules, cart and checkout, enrolled, My Learning, track progress."
      className="h-auto w-full"
    >
      <defs>
        <marker
          id="journey-arrow-mobile"
          viewBox="0 0 10 10"
          refX={8}
          refY={5}
          markerWidth={7}
          markerHeight={7}
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={VOLT} />
        </marker>
      </defs>
      {steps.map((s, i) => {
        const y = i * (h + gapY) + 6;
        return (
          <g key={s.title}>
            {i > 0 && (
              <path
                d={`M200 ${y - gapY + 8} L200 ${y - 8}`}
                stroke={VOLT}
                strokeWidth={2}
                fill="none"
                markerEnd="url(#journey-arrow-mobile)"
              />
            )}
            <circle cx={200} cy={y - gapY / 2 + 4} r={0} fill="none" />
            <Node x={30} y={y} w={340} h={h} title={s.title} sub={s.sub} accent={s.accent} />
            <text
              x={52}
              y={y + 26}
              fontFamily="ui-monospace, monospace"
              fontSize={13}
              fontWeight={700}
              fill={s.accent ? INK : VOLT}
            >
              {String(i + 1).padStart(2, "0")}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function StudentJourneyDiagram() {
  return (
    <div className="rounded-3xl border border-line bg-coal/60 p-4 sm:p-8">
      <div className="hidden md:block">
        <DesktopDiagram />
      </div>
      <div className="md:hidden">
        <MobileDiagram />
      </div>
    </div>
  );
}
