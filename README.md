# Coach AI — Prototype

A working prototype of the Coach AI product: a tool that takes a coaching
session recording and returns a structured, EMCC-aligned evaluation report.

This prototype focuses on **usability and flow** — the experience a coach
would have in the real product — rather than on running the actual AI
pipeline. The four-step flow (upload → transcribe → evaluate → report) is
implemented end-to-end against a mock client that mirrors the real API
contract from the integration guide.

---

## Run it locally

```bash
cd coach-ai-prototype
npm install
npm run dev
```

Open <http://localhost:3000>.

The full simulated flow runs in about 30 seconds. You can also click
**"view a sample report"** on the landing page to jump straight to the
report screen without going through the simulated processing.

## Deploy to Vercel

The fastest path to a public URL:

1. Push this folder to a new GitHub repo.
2. Go to <https://vercel.com/new>, import the repo, accept the defaults
   (framework is auto-detected as Next.js).
3. Click **Deploy**. You'll have a public `.vercel.app` URL in ~2 minutes.

No environment variables or secrets are required — the prototype is
fully client-side and uses no real backend.

---

## What's built

### The flow

A small state machine drives three views:

1. **Upload** — drag-and-drop zone with validation (size, type), a real
   `FileList` is read so filename and size are surfaced. A reassurance
   card sets expectations ("this takes 15–30 minutes; you can leave this
   page") before processing begins.
2. **Processing** — a three-stage stepper (Upload → Transcribe → Evaluate)
   with a per-stage progress bar, elapsed time, a live transcript preview
   that appears once transcription "completes," and a session-detail card
   that includes the job ID a real backend would return.
3. **Report** — a structured, scannable evaluation. Sticky sidebar nav on
   desktop, horizontal tab strip on mobile, with sections for the
   executive summary, competency overview, impact analysis, turning
   points, missed opportunities, detailed per-competency narratives with
   expandable development suggestions, top three development levers,
   risk analysis, and gold-standard questions tailored to the patterns
   detected. The "one high-leverage change" is featured as a hero
   callout. A print button produces a clean printable PDF via the
   browser's native print-to-PDF.

### The mock client (`lib/coach-ai-client.ts`)

Mirrors the public API contract from the integration guide:

- `uploadFile(file, onProgress)` &rarr; `{ key, url, size }`
- `startTranscription({ video_key, ... })` &rarr; `{ job_id, status }`
- `waitForTranscription(jobId, { onProgress })` &rarr; `{ status, transcript_key }`
- `getTranscript(transcriptKey)` &rarr; `{ content, word_count }`
- `evaluateCoaching({ transcript_key })` &rarr; `{ evaluation_id, report, timestamp }`
- `processCompleteWorkflow(file, callbacks)` orchestrates all five with
  callbacks at every meaningful boundary.

Swap this module for a real implementation that calls the production API
and the rest of the app is unchanged — including `app/page.tsx`, which
already wires every callback the real SDK exposes.

### The report data model (`lib/types.ts`, `lib/fixtures/sample-report.ts`)

The brief notes that the AI output can be assumed to be structured. We
took that seriously: instead of treating the report as freeform text, the
prototype defines a typed schema (`CoachingReport`) that mirrors the
nine-section structure of the sample "Enhanced Supervision-Level Report."
The fixture (`sample-report.ts`) is the source of truth for the report
UI and is the JSON shape we would expect from a real
`POST /api/v1/evaluate` call.

---

## What's mocked, and why

| Layer | Status | Why |
|-------|--------|-----|
| File selection / validation | Real | Uses the browser File API; filename, size, and MIME come from the real picked file. |
| Upload network call | Mocked | A real upload requires a storage backend (S3 / Vercel Blob / etc.). Out of scope for a UX prototype. |
| Transcription | Mocked | Whisper on a real recording takes 15–30 minutes; the brief explicitly allows simulation. |
| Report content | Hand-authored fixture | The brief allows assuming structured output. The fixture mirrors the sample report shipped with the assignment so the UI is designed against realistic content. |
| Polling loop | Mocked | Real polling fires every 10s. The mock fires the same callbacks on the same boundaries the real SDK does, so swapping back is mechanical. |

---

## Project layout

```
coach-ai-prototype/
├── app/
│   ├── layout.tsx          # Root layout + global styles
│   ├── page.tsx            # State machine: upload → processing → report
│   └── globals.css         # Tailwind base + print styles
├── components/
│   ├── UploadView.tsx
│   ├── ProcessingView.tsx
│   ├── ReportView.tsx      # Top bar + sidebar nav + section composition
│   ├── report/
│   │   ├── ReportHero.tsx
│   │   ├── CompetencyOverview.tsx
│   │   ├── CompetencyDetails.tsx
│   │   └── ReportSections.tsx  # Impact, turning points, levers, risks, etc.
│   └── ui/
│       ├── Button.tsx
│       ├── LevelBadge.tsx
│       ├── ConfidencePill.tsx
│       └── SeverityChip.tsx
├── lib/
│   ├── types.ts            # Domain types — single source of truth
│   ├── coach-ai-client.ts  # Mock SDK matching the integration guide
│   └── fixtures/
│       └── sample-report.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## What I would build next

The brief explicitly asks for thoughts on what to add and what to avoid.
The short answer lives in `NEXT-STEPS.md` at the repository root, but in
order of priority:

1. **Real upload to object storage** (Vercel Blob or S3) with resumable
   chunked uploads. Today the file genuinely doesn't leave the browser —
   for a real product it has to.
2. **Server-side session persistence**. Today an in-flight session lives
   in memory and is lost on refresh. The next step is a `sessions`
   database table keyed by job ID with periodic state writes, so a coach
   can close the tab and come back to a "still working / completed" view.
3. **Authentication and a session library**. Coaches need a history of
   their evaluations and a per-coach progression view across sessions
   ("you've moved from Foundation to Practitioner on Contracting").
4. **The actual AI pipeline**. The integration guide describes the
   shape; the notebook contains the prompts. Connect them.

What I would *not* build in the first version is in the write-up
accompanying this submission.
