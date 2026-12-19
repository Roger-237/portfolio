import { BookOpenCheck, Cable, Network, PenTool, Puzzle, SquareTerminal, type LucideIcon } from "lucide-react";
import { claudeSkills } from "@/content/profile";

/** Orange « Claude » (terre cuite). */
const CLAUDE = "#d97757";

const icons: Record<(typeof claudeSkills.items)[number]["icon"], LucideIcon> = {
  code: SquareTerminal,
  design: PenTool,
  mcp: Network,
  connectors: Cable,
  plugins: Puzzle,
  skills: BookOpenCheck,
};

/** Étincelle rayonnante dans l'esprit de la marque Claude (dessin original). */
export function ClaudeSpark({ className = "" }: { className?: string }) {
  const rays = [
    { a: 0, l: 46 }, { a: 28, l: 38 }, { a: 61, l: 44 }, { a: 90, l: 36 },
    { a: 118, l: 45 }, { a: 152, l: 39 }, { a: 180, l: 46 }, { a: 209, l: 37 },
    { a: 241, l: 44 }, { a: 270, l: 40 }, { a: 299, l: 45 }, { a: 331, l: 38 },
  ];
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden className={className}>
      {rays.map(({ a, l }) => (
        <path
          key={a}
          d={`M0 -5 L${l} -2.6 Q${l + 3} 0 ${l} 2.6 L0 5 Z`}
          fill={CLAUDE}
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="9" fill={CLAUDE} />
    </svg>
  );
}

export function ClaudeSkills() {
  return (
    <section className="overflow-hidden rounded-2xl bg-[#f5efe6] p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-4">
        <span className="grid size-14 place-items-center rounded-2xl bg-white shadow-sm">
          <ClaudeSpark className="size-9" />
        </span>
        <div>
          <h3 className="font-display text-2xl text-ink">{claudeSkills.title}</h3>
          <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-[#5b5347]">{claudeSkills.intro}</p>
        </div>
      </div>

      <ul className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {claudeSkills.items.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li
              key={item.name}
              className="reveal group relative overflow-hidden rounded-xl bg-white p-5 ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <ClaudeSpark className="absolute -top-6 -right-6 size-20 opacity-[0.07] transition duration-700 group-hover:rotate-45" />
              <span className="relative grid size-11 place-items-center rounded-xl text-white" style={{ background: CLAUDE }}>
                <Icon className="size-[22px]" strokeWidth={1.8} />
                <ClaudeSpark className="absolute -right-1.5 -bottom-1.5 size-5 rounded-full bg-white p-0.5" />
              </span>
              <p className="mt-4 font-semibold">{item.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
