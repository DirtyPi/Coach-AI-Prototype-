import type {
  DevelopmentLever,
  ImpactAssessment,
  Intervention,
  MissedOpportunity,
  PatternQuestionSet,
  Risk,
  TurningPoint,
} from "@/lib/types";
import { SeverityChip } from "@/components/ui/SeverityChip";

const ASSESSMENT_STYLES: Record<ImpactAssessment, string> = {
  "Highly effective": "bg-success-50 text-success-600",
  Effective: "bg-success-50 text-success-600",
  "Partially effective": "bg-warn-50 text-warn-600",
  Ineffective: "bg-danger-50 text-danger-600",
};

export function ImpactAnalysisSection({
  interventions,
}: {
  interventions: Intervention[];
}) {
  return (
    <section id="impact" className="scroll-mt-24">
      <header className="mb-5">
        <h2 className="font-serif text-2xl text-ink-900">
          Impact analysis
        </h2>
        <p className="mt-1 text-sm text-ink-600">
          What the coach did, how the client responded, and what shifted as a
          result.
        </p>
      </header>
      <div className="space-y-3">
        {interventions.map((it, i) => (
          <article
            key={i}
            className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-medium text-ink-900">{it.name}</h3>
              <span
                className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ${
                  ASSESSMENT_STYLES[it.assessment]
                }`}
              >
                {it.assessment}
              </span>
            </div>
            <dl className="mt-4 grid gap-3 text-sm text-ink-700 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  Client response
                </dt>
                <dd className="mt-1">{it.clientResponse}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  Observed shift
                </dt>
                <dd className="mt-1">{it.observedShift}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  Why this assessment
                </dt>
                <dd className="mt-1">{it.rationale}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

export function TurningPointsSection({
  turningPoints,
}: {
  turningPoints: TurningPoint[];
}) {
  return (
    <section id="turning-points" className="scroll-mt-24">
      <header className="mb-5">
        <h2 className="font-serif text-2xl text-ink-900">
          Key turning points
        </h2>
        <p className="mt-1 text-sm text-ink-600">
          Moments in the session where something shifted for the client.
        </p>
      </header>
      <ol className="space-y-4">
        {turningPoints.map((tp, i) => (
          <li
            key={i}
            className="relative rounded-2xl border border-ink-200 bg-white p-5 pl-14 shadow-soft"
          >
            <span className="absolute left-5 top-5 flex h-6 w-6 items-center justify-center rounded-full bg-ink-900 text-xs font-medium text-white">
              {i + 1}
            </span>
            <h3 className="font-medium text-ink-900">{tp.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
              {tp.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function MissedOpportunitiesSection({
  missed,
}: {
  missed: MissedOpportunity[];
}) {
  return (
    <section id="missed" className="scroll-mt-24">
      <header className="mb-5">
        <h2 className="font-serif text-2xl text-ink-900">
          Missed deepening opportunities
        </h2>
        <p className="mt-1 text-sm text-ink-600">
          Moments where a different question or technique could have unlocked
          more depth.
        </p>
      </header>
      <div className="grid gap-3 lg:grid-cols-3">
        {missed.map((m, i) => (
          <article
            key={i}
            className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft"
          >
            <h3 className="font-medium text-ink-900">{m.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              {m.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function DevelopmentLeversSection({
  levers,
  ifOnlyOneChange,
}: {
  levers: DevelopmentLever[];
  ifOnlyOneChange: string;
}) {
  return (
    <section id="levers" className="scroll-mt-24">
      <header className="mb-5">
        <h2 className="font-serif text-2xl text-ink-900">
          Top 3 development levers
        </h2>
        <p className="mt-1 text-sm text-ink-600">
          Highest impact first. Each lever spans multiple competencies and
          lifts overall practice when applied consistently.
        </p>
      </header>
      <div className="space-y-4">
        {levers.map((lever) => (
          <article
            key={lever.rank}
            className="rounded-2xl border border-ink-200 bg-white p-6 shadow-soft"
          >
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-3xl font-medium text-ink-200">
                #{lever.rank}
              </span>
              <h3 className="font-medium text-ink-900">{lever.title}</h3>
            </div>
            <dl className="mt-4 grid gap-4 text-sm text-ink-700 lg:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  Pattern
                </dt>
                <dd className="mt-1">{lever.pattern}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  Why it matters
                </dt>
                <dd className="mt-1">{lever.whyItMatters}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  What to do differently next session
                </dt>
                <dd className="mt-1">{lever.whatToDo}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  Expected client impact
                </dt>
                <dd className="mt-1">{lever.expectedClientImpact}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border-2 border-dashed border-ink-300 bg-ink-50/50 p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-500">
          If you change only one thing
        </p>
        <p className="mt-2 font-serif text-lg leading-snug text-ink-900">
          {ifOnlyOneChange}
        </p>
      </div>
    </section>
  );
}

export function RisksSection({ risks }: { risks: Risk[] }) {
  return (
    <section id="risks" className="scroll-mt-24">
      <header className="mb-5">
        <h2 className="font-serif text-2xl text-ink-900">
          Risk / watch-out analysis
        </h2>
        <p className="mt-1 text-sm text-ink-600">
          Patterns to monitor before they become entrenched habits.
        </p>
      </header>
      <div className="space-y-3">
        {risks.map((risk, i) => (
          <article
            key={i}
            className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-medium text-ink-900">{risk.title}</h3>
              <SeverityChip severity={risk.severity} />
            </div>
            <dl className="mt-4 space-y-3 text-sm text-ink-700">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  Evidence
                </dt>
                <dd className="mt-1">{risk.evidence}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  Why it matters
                </dt>
                <dd className="mt-1">{risk.whyItMatters}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
                  Monitor next time
                </dt>
                <dd className="mt-1">{risk.monitorNextTime}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

export function GoldStandardSection({
  sets,
}: {
  sets: PatternQuestionSet[];
}) {
  return (
    <section id="questions" className="scroll-mt-24">
      <header className="mb-5">
        <h2 className="font-serif text-2xl text-ink-900">
          Questions to try next time
        </h2>
        <p className="mt-1 text-sm text-ink-600">
          Gold-standard questions tailored to the specific patterns observed
          in this session.
        </p>
      </header>
      <div className="grid gap-3 lg:grid-cols-3">
        {sets.map((set, i) => (
          <article
            key={i}
            className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
              Pattern
            </p>
            <h3 className="mt-1 font-medium text-ink-900">{set.pattern}</h3>
            <ul className="mt-4 space-y-3">
              {set.questions.map((q, j) => (
                <li
                  key={j}
                  className="rounded-lg border border-ink-100 bg-ink-50 p-3 font-serif text-sm leading-relaxed text-ink-800"
                >
                  &ldquo;{q}&rdquo;
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
