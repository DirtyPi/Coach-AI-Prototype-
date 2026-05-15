"use client";

import { useEffect, useState } from "react";
import type { SessionState, Stage } from "@/lib/types";

const STAGES: Array<{ id: Stage; label: string; description: string }> = [
  {
    id: "uploading",
    label: "Upload",
    description: "Sending your recording for analysis.",
  },
  {
    id: "transcribing",
    label: "Transcribe",
    description: "Whisper is producing a session transcript.",
  },
  {
    id: "evaluating",
    label: "Evaluate",
    description: "EMCC supervisor-level review in progress.",
  },
];

function StageIcon({ status }: { status: "pending" | "active" | "done" }) {
  if (status === "done") {
    return (
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-success-500 text-white">
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
          <path
            fillRule="evenodd"
            d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.6 7.6a1 1 0 0 1-1.4 0L3.3 10a1 1 0 1 1 1.4-1.4l3.7 3.7 6.9-6.9a1 1 0 0 1 1.4 0Z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    );
  }
  if (status === "active") {
    return (
      <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-accent-500 bg-accent-50 text-accent-600">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent-500" />
      </div>
    );
  }
  return (
    <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink-200 bg-white text-ink-400" />
  );
}

function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function useElapsed(startedAt: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const seconds = Math.max(0, Math.floor((now - new Date(startedAt).getTime()) / 1000));
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

interface ProcessingViewProps {
  session: SessionState;
  onCancel: () => void;
}

export function ProcessingView({ session, onCancel }: ProcessingViewProps) {
  const elapsed = useElapsed(session.startedAt);
  const currentIndex = STAGES.findIndex((s) => s.id === session.stage);
  const safeIndex = currentIndex === -1 ? STAGES.length : currentIndex;
  const currentStage = STAGES[safeIndex] ?? STAGES[STAGES.length - 1];

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-6 py-12 sm:py-16">
      <header className="mb-10">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-400">
          Analysis in progress
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-ink-900 sm:text-4xl">
          {currentStage.label === "Upload"
            ? "Uploading your session…"
            : currentStage.label === "Transcribe"
            ? "Producing the transcript…"
            : "Drafting the evaluation report…"}
        </h1>
        <p className="mt-2 max-w-lg text-base leading-relaxed text-ink-600">
          {currentStage.description} Typical end-to-end time is 15&ndash;30
          minutes depending on session length.
        </p>
      </header>

      {/* Stepper */}
      <ol className="mb-8 grid gap-2 sm:grid-cols-3">
        {STAGES.map((stage, i) => {
          const status: "pending" | "active" | "done" =
            i < safeIndex ? "done" : i === safeIndex ? "active" : "pending";
          return (
            <li
              key={stage.id}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                status === "active"
                  ? "border-accent-200 bg-accent-50/40"
                  : "border-ink-200 bg-white"
              }`}
            >
              <StageIcon status={status} />
              <div className="min-w-0">
                <p
                  className={`text-xs font-medium uppercase tracking-wide ${
                    status === "active"
                      ? "text-accent-700"
                      : status === "done"
                      ? "text-success-600"
                      : "text-ink-400"
                  }`}
                >
                  Step {i + 1}
                </p>
                <p className="truncate text-sm font-medium text-ink-800">
                  {stage.label}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Progress bar */}
      <section className="rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-medium text-ink-800">
            {currentStage.label}
          </p>
          <p className="text-xs tabular-nums text-ink-500">
            {session.stageProgress}% &middot; elapsed {elapsed}
          </p>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-ink-100">
          <div
            className="h-full bg-accent-500 transition-[width] duration-500 ease-out"
            style={{ width: `${session.stageProgress}%` }}
          />
        </div>
        <p className="mt-3 text-xs text-ink-500">
          {session.stage === "uploading" &&
            "Streaming your file. Don’t close this tab until the upload bar finishes."}
          {session.stage === "transcribing" &&
            "Whisper is running on 15-minute chunks. You can safely leave this page — we’ll save your progress."}
          {session.stage === "evaluating" &&
            "Scoring each EMCC competency, surfacing turning points and drafting development levers."}
        </p>
      </section>

      {/* Live transcript preview */}
      {(session.stage === "transcribing" ||
        session.stage === "evaluating") && (
        <section className="mt-6 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-ink-800">
              Transcript preview
            </p>
            {session.wordCount && (
              <p className="text-xs tabular-nums text-ink-500">
                {session.wordCount.toLocaleString()} words
              </p>
            )}
          </div>
          <p className="font-serif text-sm leading-relaxed text-ink-700">
            {session.transcriptPreview ? (
              session.transcriptPreview
            ) : (
              <span className="inline-flex items-center gap-2 text-ink-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-400" />
                Listening to the first chunk…
              </span>
            )}
          </p>
        </section>
      )}

      {/* Session details */}
      <section className="mt-6 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-ink-400">
          Session
        </p>
        <div className="grid gap-3 text-sm text-ink-700 sm:grid-cols-2">
          <div>
            <p className="text-xs text-ink-500">File</p>
            <p className="truncate font-medium">{session.fileName}</p>
          </div>
          <div>
            <p className="text-xs text-ink-500">Size</p>
            <p className="font-medium">{formatBytes(session.fileSizeBytes)}</p>
          </div>
          <div>
            <p className="text-xs text-ink-500">Started</p>
            <p className="font-medium">
              {new Date(session.startedAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          <div>
            <p className="text-xs text-ink-500">Session ID</p>
            <p className="font-mono text-xs">{session.id}</p>
          </div>
        </div>
      </section>

      <div className="mt-6 flex items-center justify-between text-xs text-ink-500">
        <p>
          You can close this tab — open the link again and the analysis will
          pick up where it left off.
        </p>
        <button
          onClick={onCancel}
          className="underline-offset-2 hover:text-ink-800 hover:underline"
        >
          Cancel and start over
        </button>
      </div>
    </div>
  );
}
