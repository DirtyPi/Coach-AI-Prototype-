"use client";

import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

const MAX_BYTES = 5 * 1024 * 1024 * 1024; // 5 GB
const ACCEPTED_TYPES = ["video/", "audio/"];

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

interface UploadViewProps {
  onStart: (file: File) => void;
  onUseSample: () => void;
}

export function UploadView({ onStart, onUseSample }: UploadViewProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const validate = useCallback((candidate: File): string | null => {
    if (candidate.size > MAX_BYTES) {
      return `File is ${formatBytes(candidate.size)}. The current limit is 5 GB — try a smaller file or split the recording.`;
    }
    const isAccepted = ACCEPTED_TYPES.some((prefix) =>
      candidate.type.startsWith(prefix),
    );
    // Some browsers don't report MIME for less common containers (.mkv).
    // Accept by extension as a fallback so coaches aren't blocked.
    const acceptedExt = /\.(mov|mp4|mkv|webm|m4a|wav|mp3|aac|ogg)$/i.test(
      candidate.name,
    );
    if (!isAccepted && !acceptedExt) {
      return "Please upload a video or audio recording (MOV, MP4, MKV, WAV, MP3, M4A).";
    }
    return null;
  }, []);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const next = files?.[0];
      if (!next) return;
      const err = validate(next);
      if (err) {
        setError(err);
        setFile(null);
        return;
      }
      setError(null);
      setFile(next);
    },
    [validate],
  );

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-6 py-12 sm:py-16">
      <header className="mb-12">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-medium text-ink-500 shadow-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-success-500" />
          EMCC-aligned coaching evaluation
        </div>
        <h1 className="font-serif text-4xl tracking-tight text-ink-900 sm:text-5xl">
          Get a senior-level review of your coaching session.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-600">
          Upload a recording and we&rsquo;ll return a structured evaluation
          across the eight EMCC competencies — strengths, development levers,
          and specific questions to try next session.
        </p>
      </header>

      <section className="rounded-2xl border border-ink-200 bg-white p-6 shadow-soft sm:p-8">
        <div
          role="button"
          tabIndex={0}
          aria-label="Choose a coaching session recording to upload"
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
            isDragging
              ? "border-accent-500 bg-accent-50"
              : "border-ink-200 bg-ink-50 hover:border-ink-300 hover:bg-ink-100"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="video/*,audio/*,.mov,.mp4,.mkv,.wav,.mp3,.m4a"
            className="sr-only"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <svg
            className="mb-3 h-10 w-10 text-ink-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 16.5V4.75M12 4.75 7.75 9M12 4.75 16.25 9"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 14.5v2.75A2.75 2.75 0 0 0 7.25 20h9.5a2.75 2.75 0 0 0 2.75-2.75V14.5"
            />
          </svg>
          <p className="text-base font-medium text-ink-800">
            Drop a recording here, or click to browse
          </p>
          <p className="mt-1 text-sm text-ink-500">
            MOV, MP4, MKV, WAV or MP3 · up to 5 GB
          </p>
        </div>

        {file && (
          <div className="mt-5 flex items-center justify-between rounded-lg border border-ink-200 bg-ink-50 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-white text-ink-500">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5 20.25 7v10l-4.5-3.5M3.75 6.75h12c.41 0 .75.34.75.75v9c0 .41-.34.75-.75.75h-12a.75.75 0 0 1-.75-.75v-9c0-.41.34-.75.75-.75Z"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink-800">
                  {file.name}
                </p>
                <p className="text-xs text-ink-500">
                  {formatBytes(file.size)} · {file.type || "recording"}
                </p>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
                if (inputRef.current) inputRef.current.value = "";
              }}
              className="text-xs text-ink-500 underline-offset-2 hover:text-ink-800 hover:underline"
            >
              Remove
            </button>
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-md bg-danger-50 px-3 py-2 text-sm text-danger-600"
          >
            {error}
          </p>
        )}

        <div className="mt-6 rounded-lg border border-accent-200 bg-accent-50 p-4 text-sm text-accent-800">
          <p className="font-medium">Heads-up: analysis takes 15–30 minutes.</p>
          <p className="mt-1 text-accent-700">
            You can leave this page open or close it and come back — your
            session is saved automatically. We&rsquo;ll show you transcription
            progress as it runs.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={onUseSample}
            className="text-sm text-ink-500 underline-offset-2 hover:text-ink-800 hover:underline"
          >
            Or skip the upload and view a sample report →
          </button>
          <Button
            size="lg"
            disabled={!file}
            onClick={() => file && onStart(file)}
          >
            Start analysis
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4"
              aria-hidden
            >
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 0 1 .75-.75h10.638l-3.69-3.69a.75.75 0 1 1 1.06-1.06l5 5a.75.75 0 0 1 0 1.06l-5 5a.75.75 0 0 1-1.06-1.06l3.69-3.69H3.75A.75.75 0 0 1 3 10Z"
                clipRule="evenodd"
              />
            </svg>
          </Button>
        </div>
      </section>

      <section className="mt-10 grid gap-6 text-sm text-ink-600 sm:grid-cols-3">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-400">
            Step 1 · Upload
          </p>
          <p>
            Drop in audio or video. Everything stays in this browser session
            until processing completes.
          </p>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-400">
            Step 2 · Transcribe
          </p>
          <p>
            Whisper produces a session transcript. You&rsquo;ll see live
            progress and the first lines of the transcript as they arrive.
          </p>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-400">
            Step 3 · Evaluate
          </p>
          <p>
            A supervisor-level review scores each EMCC competency with
            evidence, suggested questions, and a development plan.
          </p>
        </div>
      </section>
    </div>
  );
}
