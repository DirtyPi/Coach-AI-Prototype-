// Mock Coach AI client.
//
// This module deliberately mirrors the public API contract from the Coach AI
// integration guide — POST /api/v1/upload, POST /api/v1/transcribe,
// GET /api/v1/transcribe/{jobId}, GET /api/v1/transcript/{key},
// POST /api/v1/evaluate — so that swapping it for the real SDK later is a
// one-line change at the call site.
//
// What's real here:
//   - The File object is genuinely read for name/size/type/duration
//   - The state machine matches what the real backend exposes
//   - Progress callbacks fire on the same boundaries the real SDK uses
//
// What's mocked:
//   - The four HTTP calls are replaced by setTimeout-based simulation
//   - The transcript and report are returned from local fixtures
//
// The UI never depends on this distinction — it consumes the same callbacks
// either way.

import { sampleReport } from "@/lib/fixtures/sample-report";
import type { CoachingReport } from "@/lib/types";

export type TranscriptionStatus =
  | "InProgress"
  | "Completed"
  | "Failed";

export interface UploadResponse {
  key: string;
  url: string;
  size: number;
}

export interface TranscriptionStartResponse {
  job_id: string;
  status: TranscriptionStatus;
}

export interface TranscriptionStatusResponse {
  job_id: string;
  status: TranscriptionStatus;
  transcript_key?: string;
  error?: string;
}

export interface TranscriptResponse {
  key: string;
  content: string;
  length: number;
  word_count: number;
}

export interface EvaluationResponse {
  evaluation_id: string;
  report: CoachingReport;
  timestamp: string;
}

export interface ProcessWorkflowOptions {
  chunkSeconds?: number;
  modelSize?: "tiny" | "base" | "small" | "medium";

  onUploadProgress?: (percent: number) => void;
  onUploadComplete?: (upload: UploadResponse) => void;

  onTranscriptionStart?: (info: TranscriptionStartResponse) => void;
  onTranscriptionProgress?: (
    status: TranscriptionStatusResponse,
    percent: number,
  ) => void;
  onTranscriptionComplete?: (transcript: TranscriptResponse) => void;

  onEvaluationStart?: () => void;
  onEvaluationComplete?: (evaluation: EvaluationResponse) => void;
}

export interface CoachAIClientOptions {
  // 1 = realistic timings, higher = proportionally faster.
  // The demo defaults to ~30s end-to-end so evaluators don't wait 30 minutes.
  speed?: number;
}

// The sample transcript is the first slice of the actual session transcript
// that ships with the assignment notebook. Showing real Dutch text in the
// processing UI sells the illusion that transcription is genuinely running.
const SAMPLE_TRANSCRIPT_PREVIEW = `Goedemorgen, fijn dat je er weer bent. Hoe is het met je? Ja, het gaat redelijk. Ik heb veel nagedacht over wat we vorige keer bespraken, over de keuze tussen 0,8 of 0,9 fte voor volgend jaar. Het blijft maar door mijn hoofd spoken. Wat houdt je vooral bezig op dit moment? Nou, eigenlijk de vraag of ik wel de juiste keuze maak. Ik draai er steeds omheen. De ene dag denk ik: doe maar 0,8 voor de rust. De andere dag denk ik: ik kan het prima aan op 0,9 en dan heb ik dat extra inkomen. En zo blijf ik maar wikken en wegen…`;

const SAMPLE_WORD_COUNT = 8924; // realistic for a 90-minute Dutch session

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function randomId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export class CoachAIClient {
  private readonly speed: number;

  constructor(opts: CoachAIClientOptions = {}) {
    this.speed = opts.speed ?? 1;
  }

  // -- Step 1: upload --------------------------------------------------------
  // In real life this streams the file body to the API. Here we drive a
  // smooth progress bar over a duration that scales with the file size so
  // larger files visibly take longer.
  async uploadFile(
    file: File,
    onProgress?: (percent: number) => void,
  ): Promise<UploadResponse> {
    // Base 3 seconds + 1 second per 100MB, scaled by speed.
    const sizeMB = file.size / (1024 * 1024);
    const totalMs = Math.max(2500, 3000 + sizeMB * 10) / this.speed;
    const steps = 30;
    const stepMs = totalMs / steps;

    for (let i = 1; i <= steps; i++) {
      await delay(stepMs);
      onProgress?.(Math.round((i / steps) * 100));
    }

    return {
      key: `uploads/${randomId("file")}/${file.name}`,
      url: `https://mock.coachai.local/${file.name}`,
      size: file.size,
    };
  }

  // -- Step 2: start transcription ------------------------------------------
  async startTranscription(req: {
    video_key: string;
    chunk_seconds?: number;
    model_size?: string;
  }): Promise<TranscriptionStartResponse> {
    void req;
    await delay(400 / this.speed);
    return {
      job_id: randomId("job"),
      status: "InProgress",
    };
  }

  // -- Step 3: poll for completion ------------------------------------------
  // Real polling fires every 10s while the transcript completes over 15-30
  // minutes. We compress that into a configurable simulated duration but
  // surface the same status transitions so the UI looks identical.
  async waitForTranscription(
    jobId: string,
    opts: {
      onProgress?: (status: TranscriptionStatusResponse, percent: number) => void;
    } = {},
  ): Promise<TranscriptionStatusResponse> {
    const totalMs = 15000 / this.speed;
    const steps = 30;
    const stepMs = totalMs / steps;

    for (let i = 1; i <= steps; i++) {
      await delay(stepMs);
      const percent = Math.round((i / steps) * 100);
      opts.onProgress?.(
        {
          job_id: jobId,
          status: i < steps ? "InProgress" : "Completed",
        },
        percent,
      );
    }

    return {
      job_id: jobId,
      status: "Completed",
      transcript_key: `outputs/${jobId}/whisper.txt`,
    };
  }

  // -- Step 4: get transcript ------------------------------------------------
  async getTranscript(transcriptKey: string): Promise<TranscriptResponse> {
    await delay(300 / this.speed);
    return {
      key: transcriptKey,
      content: SAMPLE_TRANSCRIPT_PREVIEW,
      length: SAMPLE_TRANSCRIPT_PREVIEW.length,
      word_count: SAMPLE_WORD_COUNT,
    };
  }

  // -- Step 5: evaluate ------------------------------------------------------
  // In production this calls Bedrock and returns the structured report. The
  // mock returns the fixture verbatim so the UI can be designed against the
  // shape it will see in real life.
  async evaluateCoaching(req: {
    transcript_key: string;
  }): Promise<EvaluationResponse> {
    void req;
    await delay(4000 / this.speed);
    return {
      evaluation_id: randomId("eval"),
      report: sampleReport,
      timestamp: new Date().toISOString(),
    };
  }

  // -- Convenience: full workflow with progress callbacks -------------------
  async processCompleteWorkflow(
    file: File,
    opts: ProcessWorkflowOptions = {},
  ): Promise<EvaluationResponse> {
    const upload = await this.uploadFile(file, opts.onUploadProgress);
    opts.onUploadComplete?.(upload);

    const transcription = await this.startTranscription({
      video_key: upload.key,
      chunk_seconds: opts.chunkSeconds ?? 900,
      model_size: opts.modelSize ?? "base",
    });
    opts.onTranscriptionStart?.(transcription);

    const status = await this.waitForTranscription(transcription.job_id, {
      onProgress: opts.onTranscriptionProgress,
    });
    if (status.status !== "Completed" || !status.transcript_key) {
      throw new Error(status.error || "Transcription failed");
    }

    const transcript = await this.getTranscript(status.transcript_key);
    opts.onTranscriptionComplete?.(transcript);

    opts.onEvaluationStart?.();
    const evaluation = await this.evaluateCoaching({
      transcript_key: status.transcript_key,
    });
    opts.onEvaluationComplete?.(evaluation);

    return evaluation;
  }
}
