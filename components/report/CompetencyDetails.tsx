"use client";

import { useState } from "react";
import type { Competency } from "@/lib/types";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { ConfidencePill } from "@/components/ui/ConfidencePill";

function CompetencyCard({ competency }: { competency: Competency }) {
  const [open, setOpen] = useState(false);
  const hasSuggestions = competency.developmentSuggestions.length > 0;

  return (
    <article
      id={`comp-${competency.id}`}
      className="scroll-mt-24 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft"
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs text-ink-400">
            Competency {competency.number}
          </p>
          <h3 className="mt-1 font-serif text-xl text-ink-900">
            {competency.name}
          </h3>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <LevelBadge level={competency.level} />
          <ConfidencePill confidence={competency.confidence} />
        </div>
      </header>

      <p className="mt-4 text-sm leading-relaxed text-ink-700">
        {competency.summary}
      </p>

      {hasSuggestions && (
        <div className="mt-4">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-700 hover:text-accent-800 no-print"
          >
            <svg
              className={`h-3.5 w-3.5 transition-transform ${
                open ? "rotate-90" : ""
              }`}
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden
            >
              <path
                fillRule="evenodd"
                d="M7.3 5.3a1 1 0 0 1 1.4 0l4 4a1 1 0 0 1 0 1.4l-4 4a1 1 0 0 1-1.4-1.4L10.6 10 7.3 6.7a1 1 0 0 1 0-1.4Z"
                clipRule="evenodd"
              />
            </svg>
            {open ? "Hide" : "Show"} development suggestions
            <span className="text-ink-400">
              ({competency.developmentSuggestions.length})
            </span>
          </button>

          {/* Suggestions are always in the DOM so the print version can render
              them even when the on-screen expander is closed. `print-show`
              forces visibility in print regardless of the `hidden` utility. */}
          <ul
            className={`mt-4 space-y-4 border-t border-ink-100 pt-4 print-show ${
              open ? "" : "hidden"
            }`}
          >
            {competency.developmentSuggestions.map((s, i) => (
              <li key={i} className="rounded-lg bg-ink-50 p-4">
                <p className="font-medium text-ink-900">{s.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
                  {s.description}
                </p>
                <p className="mt-2 text-xs text-ink-500">
                  <span className="font-medium text-ink-600">
                    Expected impact:
                  </span>{" "}
                  {s.expectedImpact}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export function CompetencyDetails({
  competencies,
}: {
  competencies: Competency[];
}) {
  return (
    <section id="competency-details" className="scroll-mt-24 space-y-4">
      <header>
        <h2 className="font-serif text-2xl text-ink-900">
          Detailed competency evaluations
        </h2>
        <p className="mt-1 text-sm text-ink-600">
          Each competency includes a narrative assessment and specific
          development suggestions with expected impact.
        </p>
      </header>
      {competencies.map((c) => (
        <CompetencyCard key={c.id} competency={c} />
      ))}
    </section>
  );
}
