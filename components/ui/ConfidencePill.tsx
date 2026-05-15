import type { Confidence } from "@/lib/types";

const SCORE: Record<Confidence, number> = {
  Low: 1,
  "Moderate-Low": 2,
  Moderate: 3,
  "Moderate-High": 4,
  High: 5,
};

export function ConfidencePill({ confidence }: { confidence: Confidence }) {
  const score = SCORE[confidence];
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-500">
      <span className="flex items-center gap-0.5" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 rounded-full ${
              i <= score ? "bg-ink-400" : "bg-ink-200"
            }`}
          />
        ))}
      </span>
      <span>confidence: {confidence}</span>
    </span>
  );
}
