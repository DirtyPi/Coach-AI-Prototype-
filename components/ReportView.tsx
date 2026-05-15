"use client";

import { useEffect, useState } from "react";
import type { CoachingReport } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { ReportHero } from "@/components/report/ReportHero";
import { CompetencyOverview } from "@/components/report/CompetencyOverview";
import { CompetencyDetails } from "@/components/report/CompetencyDetails";
import {
  DevelopmentLeversSection,
  GoldStandardSection,
  ImpactAnalysisSection,
  MissedOpportunitiesSection,
  RisksSection,
  TurningPointsSection,
} from "@/components/report/ReportSections";

const NAV_ITEMS = [
  { id: "summary", label: "Summary" },
  { id: "competencies", label: "Competencies" },
  { id: "impact", label: "Impact analysis" },
  { id: "turning-points", label: "Turning points" },
  { id: "missed", label: "Missed opportunities" },
  { id: "competency-details", label: "Detailed evaluations" },
  { id: "levers", label: "Development levers" },
  { id: "risks", label: "Risks" },
  { id: "questions", label: "Questions to try" },
];

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the topmost section currently intersecting.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

interface ReportViewProps {
  report: CoachingReport;
  onNewSession: () => void;
}

export function ReportView({ report, onNewSession }: ReportViewProps) {
  const activeId = useScrollSpy(NAV_ITEMS.map((i) => i.id));

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <div className="sticky top-0 z-20 border-b border-ink-200 bg-white/80 backdrop-blur no-print">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-ink-900 text-xs font-medium text-white">
              C
            </div>
            <span className="text-sm font-medium text-ink-800">Coach AI</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => window.print()}
              title="Opens your browser's print dialog. Choose 'Save as PDF' as the destination to download a clean, selectable-text PDF."
            >
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M5 4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3h1.25A2.75 2.75 0 0 1 19 9.75v4.5A2.75 2.75 0 0 1 16.25 17H15v.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V17H3.75A2.75 2.75 0 0 1 1 14.25v-4.5A2.75 2.75 0 0 1 3.75 7H5V4Zm2 3h6V5H7v2Zm0 7v3h6v-3H7Z"
                  clipRule="evenodd"
                />
              </svg>
              Save as PDF
            </Button>
            <Button variant="primary" size="sm" onClick={onNewSession}>
              New session
            </Button>
          </div>
        </div>
      </div>

      <div className="report-shell mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[220px_1fr] lg:gap-12">
        {/* Sticky sidebar nav — hidden on mobile, replaced by top tab bar */}
        <aside className="hidden lg:block no-print">
          <nav
            aria-label="Report sections"
            className="sticky top-20 space-y-1 text-sm"
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-400">
              On this page
            </p>
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`block rounded-md px-3 py-1.5 transition-colors ${
                    isActive
                      ? "bg-ink-100 font-medium text-ink-900"
                      : "text-ink-500 hover:text-ink-800"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </aside>

        {/* Mobile tab bar */}
        <nav
          aria-label="Report sections"
          className="-mx-6 overflow-x-auto border-b border-ink-200 px-6 pb-3 text-sm lg:hidden no-print"
        >
          <ul className="flex gap-3 whitespace-nowrap">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`inline-block rounded-full px-3 py-1 ${
                      isActive
                        ? "bg-ink-900 text-white"
                        : "bg-ink-100 text-ink-600"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <main className="space-y-14 lg:pt-2">
          <ReportHero report={report} />
          <CompetencyOverview competencies={report.competencies} />
          <ImpactAnalysisSection interventions={report.impactAnalysis} />
          <TurningPointsSection turningPoints={report.turningPoints} />
          <MissedOpportunitiesSection missed={report.missedOpportunities} />
          <CompetencyDetails competencies={report.competencies} />
          <DevelopmentLeversSection
            levers={report.developmentLevers}
            ifOnlyOneChange={report.ifOnlyOneChange}
          />
          <RisksSection risks={report.risks} />
          <GoldStandardSection sets={report.goldStandardQuestions} />

          {report.evidenceNote && (
            <footer className="rounded-2xl border border-ink-200 bg-ink-50 p-5 text-xs leading-relaxed text-ink-500">
              <p>
                <span className="font-medium text-ink-700">
                  Note on evidence:
                </span>{" "}
                {report.evidenceNote}
              </p>
            </footer>
          )}

          <div className="border-t border-ink-200 pt-6 text-xs text-ink-400 no-print">
            Generated by {report.meta.assessor} ·{" "}
            <time dateTime={report.meta.generatedAt}>
              {new Date(report.meta.generatedAt).toLocaleDateString()}
            </time>
          </div>
        </main>
      </div>
    </div>
  );
}
