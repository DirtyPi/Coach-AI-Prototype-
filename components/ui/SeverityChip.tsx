import type { Severity } from "@/lib/types";

const STYLES: Record<Severity, string> = {
  Low: "bg-ink-100 text-ink-600",
  "Low-Medium": "bg-warn-50 text-warn-600",
  Medium: "bg-warn-50 text-warn-600",
  "Medium-High": "bg-danger-50 text-danger-600",
  High: "bg-danger-50 text-danger-600",
};

export function SeverityChip({ severity }: { severity: Severity }) {
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ${STYLES[severity]}`}
    >
      Severity: {severity}
    </span>
  );
}
