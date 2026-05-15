import type { Competency, Level } from "@/lib/types";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { ConfidencePill } from "@/components/ui/ConfidencePill";

const LEVEL_POSITION: Record<Level, number> = {
  "No Violation Detected": 0,
  Foundation: 1,
  Practitioner: 2,
  "Senior Practitioner": 3,
};

const LEVEL_LABEL: Record<Level, string> = {
  "No Violation Detected": "No issue",
  Foundation: "Foundation",
  Practitioner: "Practitioner",
  "Senior Practitioner": "Senior",
};

function CompetencyLadder({ level }: { level: Level }) {
  // Visual ladder showing where this competency sits on the EMCC scale.
  return (
    <div className="mt-3 flex items-center gap-1">
      {(["Foundation", "Practitioner", "Senior Practitioner"] as Level[]).map(
        (rung) => {
          const filled = LEVEL_POSITION[level] >= LEVEL_POSITION[rung];
          return (
            <div
              key={rung}
              className="flex flex-1 flex-col items-center gap-1"
              title={rung}
            >
              <div
                className={`h-1.5 w-full rounded-full ${
                  filled ? "bg-accent-500" : "bg-ink-200"
                }`}
              />
              <span className="text-[10px] uppercase tracking-wide text-ink-400">
                {LEVEL_LABEL[rung]}
              </span>
            </div>
          );
        },
      )}
    </div>
  );
}

export function CompetencyOverview({
  competencies,
}: {
  competencies: Competency[];
}) {
  return (
    <section id="competencies" className="scroll-mt-24">
      <header className="mb-5">
        <h2 className="font-serif text-2xl text-ink-900">
          EMCC competency overview
        </h2>
        <p className="mt-1 text-sm text-ink-600">
          At-a-glance view of how the coach performed against each of the
          eight EMCC competencies in this session.
        </p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        {competencies.map((c) => (
          <a
            key={c.id}
            href={`#comp-${c.id}`}
            className="group rounded-2xl border border-ink-200 bg-white p-4 shadow-soft transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-ink-400">
                  Competency {c.number}
                </p>
                <p className="mt-0.5 font-medium text-ink-900 group-hover:text-accent-700">
                  {c.name}
                </p>
              </div>
              <LevelBadge level={c.level} size="sm" />
            </div>
            {c.level !== "No Violation Detected" && (
              <CompetencyLadder level={c.level} />
            )}
            <div className="mt-3">
              <ConfidencePill confidence={c.confidence} />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
