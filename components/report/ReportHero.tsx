import type { CoachingReport } from "@/lib/types";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { ConfidencePill } from "@/components/ui/ConfidencePill";

export function ReportHero({ report }: { report: CoachingReport }) {
  const { meta, executiveSummary } = report;
  return (
    <section id="summary" className="scroll-mt-24">
      <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-ink-500">
        <span>Coaching evaluation</span>
        <span>·</span>
        <span>{meta.assessor}</span>
        <span>·</span>
        <time dateTime={meta.generatedAt}>
          {new Date(meta.generatedAt).toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      </div>
      <h1 className="font-serif text-3xl tracking-tight text-ink-900 sm:text-4xl">
        {meta.sessionTitle ?? "Coaching session evaluation"}
      </h1>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <LevelBadge level={executiveSummary.overallLevel} size="lg" />
        <ConfidencePill confidence={executiveSummary.overallConfidence} />
        <span className="text-xs text-ink-500">
          ~{meta.sessionLengthMinutes} min session
          {meta.language ? ` · ${meta.language}` : ""}
        </span>
      </div>

      <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-600">
        {executiveSummary.confidenceRationale}
      </p>

      {/* Featured callout — the one change with the highest leverage */}
      <div className="mt-8 rounded-2xl border border-accent-200 bg-gradient-to-br from-accent-50 to-white p-6 shadow-soft">
        <p className="text-xs font-medium uppercase tracking-wide text-accent-700">
          If you change one thing next session
        </p>
        <p className="mt-2 font-serif text-xl leading-snug text-ink-900">
          {executiveSummary.highLeverageChange}
        </p>
      </div>

      {/* Key outcome + insights + priorities */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
            Key session outcome
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-700">
            {executiveSummary.keySessionOutcome}
          </p>
        </div>
        <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
            Major insights
          </p>
          <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink-700">
            {executiveSummary.majorInsights.map((insight, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ink-300" />
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-400">
            Top priorities
          </p>
          <ol className="mt-2 space-y-2 text-sm leading-relaxed text-ink-700">
            {executiveSummary.topPriorities.map((p, i) => (
              <li key={i} className="flex gap-2">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-ink-100 text-[11px] font-medium text-ink-600">
                  {i + 1}
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-warn-500/30 bg-warn-50 px-4 py-3 text-sm text-warn-600">
        <span className="font-medium">Key risk if patterns continue:</span>{" "}
        <span className="text-ink-700">{executiveSummary.keyRisk}</span>
      </div>
    </section>
  );
}
