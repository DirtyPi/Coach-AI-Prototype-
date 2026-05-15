"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { UploadView } from "@/components/UploadView";
import { ProcessingView } from "@/components/ProcessingView";
import { ReportView } from "@/components/ReportView";
import { CoachAIClient } from "@/lib/coach-ai-client";
import { sampleReport } from "@/lib/fixtures/sample-report";
import type { CoachingReport, SessionState } from "@/lib/types";

function randomId() {
  return `ses_${Math.random().toString(36).slice(2, 10)}`;
}

export default function Home() {
  const [session, setSession] = useState<SessionState | null>(null);
  const [report, setReport] = useState<CoachingReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  // The client is mocked, but the mock honours the same interface as the real
  // SDK from the integration guide. Swap CoachAIClient for the real client
  // and the rest of this page is unchanged.
  const clientRef = useRef(new CoachAIClient({ speed: 1 }));
  const client = clientRef.current;

  // Timer ref for smoothing evaluation progress while the (mock) call waits.
  const evaluationTimerRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );

  const reset = useCallback(() => {
    setSession(null);
    setReport(null);
    setError(null);
  }, []);

  const update = useCallback((patch: Partial<SessionState>) => {
    setSession((prev) => (prev ? { ...prev, ...patch } : prev));
  }, []);

  const start = useCallback(
    async (file: File) => {
      const id = randomId();
      const initial: SessionState = {
        id,
        fileName: file.name,
        fileSizeBytes: file.size,
        startedAt: new Date().toISOString(),
        stage: "uploading",
        stageProgress: 0,
      };
      setSession(initial);
      setReport(null);
      setError(null);

      try {
        const evaluation = await client.processCompleteWorkflow(file, {
          onUploadProgress: (percent) => {
            update({ stage: "uploading", stageProgress: percent });
          },
          onUploadComplete: (upload) => {
            update({
              uploadKey: upload.key,
              stage: "transcribing",
              stageProgress: 0,
            });
          },
          onTranscriptionStart: (info) => {
            update({ transcribeJobId: info.job_id });
          },
          onTranscriptionProgress: (_status, percent) => {
            update({ stage: "transcribing", stageProgress: percent });
          },
          onTranscriptionComplete: (transcript) => {
            update({
              transcriptKey: transcript.key,
              transcriptPreview: transcript.content,
              wordCount: transcript.word_count,
              stage: "evaluating",
              stageProgress: 0,
            });
          },
          onEvaluationStart: () => {
            // Smoothly walk evaluation progress from 0 → 100 while we wait.
            // The mock SDK doesn't expose per-step callbacks here, so this is
            // a small visual aid for the user.
            let p = 0;
            const id = setInterval(() => {
              p = Math.min(95, p + 7);
              update({ stage: "evaluating", stageProgress: p });
            }, 250);
            // Clear when the evaluation completes (next callback).
            evaluationTimerRef.current = id;
          },
          onEvaluationComplete: () => {
            if (evaluationTimerRef.current) {
              clearInterval(evaluationTimerRef.current);
              evaluationTimerRef.current = null;
            }
            update({ stage: "done", stageProgress: 100 });
          },
        });

        setReport(evaluation.report);
      } catch (err) {
        if (evaluationTimerRef.current) {
          clearInterval(evaluationTimerRef.current);
          evaluationTimerRef.current = null;
        }
        const message =
          err instanceof Error ? err.message : "Unexpected error.";
        setError(message);
        update({ stage: "error", error: message });
      }
    },
    [client, update],
  );

  const stage = session?.stage ?? "idle";

  const content = useMemo(() => {
    if (report) {
      return <ReportView report={report} onNewSession={reset} />;
    }
    if (session && stage !== "idle" && stage !== "done") {
      return <ProcessingView session={session} onCancel={reset} />;
    }
    return (
      <UploadView
        onStart={start}
        onUseSample={() => setReport(sampleReport)}
      />
    );
  }, [report, session, stage, start, reset]);

  return (
    <>
      {content}
      {error && (
        <div
          role="alert"
          className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-danger-500 px-4 py-2 text-sm font-medium text-white shadow-lg"
        >
          {error}
          <button
            onClick={() => {
              setError(null);
              reset();
            }}
            className="ml-3 underline-offset-2 hover:underline"
          >
            Reset
          </button>
        </div>
      )}
    </>
  );
}
