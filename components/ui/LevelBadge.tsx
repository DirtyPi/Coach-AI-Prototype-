import type { Level } from "@/lib/types";

const STYLES: Record<Level, string> = {
  "No Violation Detected":
    "bg-ink-100 text-ink-700 border-ink-200",
  Foundation:
    "bg-warn-50 text-warn-600 border-warn-500/30",
  Practitioner:
    "bg-accent-50 text-accent-700 border-accent-500/30",
  "Senior Practitioner":
    "bg-success-50 text-success-600 border-success-500/30",
};

export function LevelBadge({
  level,
  size = "md",
}: {
  level: Level;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass =
    size === "lg"
      ? "px-3 py-1.5 text-sm"
      : size === "sm"
      ? "px-2 py-0.5 text-[11px]"
      : "px-2.5 py-1 text-xs";
  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium tracking-wide ${STYLES[level]} ${sizeClass}`}
    >
      {level}
    </span>
  );
}
