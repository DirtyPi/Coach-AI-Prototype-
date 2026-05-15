// Domain types for the EMCC coaching evaluation report.
// The shape is intentionally rich — it mirrors the structure of a senior
// supervisor's written report and gives the UI room to render each section
// as its own component rather than as one wall of text.

export type Level =
  | "No Violation Detected"
  | "Foundation"
  | "Practitioner"
  | "Senior Practitioner";

export type Confidence =
  | "Low"
  | "Moderate-Low"
  | "Moderate"
  | "Moderate-High"
  | "High";

export type Severity = "Low" | "Low-Medium" | "Medium" | "Medium-High" | "High";

export type ImpactAssessment =
  | "Ineffective"
  | "Partially effective"
  | "Effective"
  | "Highly effective";

export interface DevelopmentSuggestion {
  title: string;
  description: string;
  expectedImpact: string;
}

export interface Competency {
  id: string;
  number: number;
  name: string;
  level: Level;
  confidence: Confidence;
  summary: string;
  developmentSuggestions: DevelopmentSuggestion[];
}

export interface Intervention {
  name: string;
  clientResponse: string;
  observedShift: string;
  assessment: ImpactAssessment;
  rationale: string;
}

export interface TurningPoint {
  title: string;
  description: string;
}

export interface MissedOpportunity {
  title: string;
  description: string;
}

export interface DevelopmentLever {
  rank: 1 | 2 | 3;
  title: string;
  pattern: string;
  whyItMatters: string;
  whatToDo: string;
  expectedClientImpact: string;
}

export interface Risk {
  title: string;
  severity: Severity;
  evidence: string;
  whyItMatters: string;
  monitorNextTime: string;
}

export interface PatternQuestionSet {
  pattern: string;
  questions: string[];
}

export interface ReportMeta {
  assessor: string;
  generatedAt: string; // ISO 8601
  client: string;
  sessionLengthMinutes: number;
  sessionTitle?: string;
  language?: string;
}

export interface ExecutiveSummary {
  overallLevel: Level;
  overallConfidence: Confidence;
  confidenceRationale: string;
  keySessionOutcome: string;
  majorInsights: string[];
  topPriorities: string[];
  keyRisk: string;
  highLeverageChange: string;
}

export interface CoachingReport {
  id: string;
  meta: ReportMeta;
  executiveSummary: ExecutiveSummary;
  competencies: Competency[];
  impactAnalysis: Intervention[];
  turningPoints: TurningPoint[];
  missedOpportunities: MissedOpportunity[];
  developmentLevers: DevelopmentLever[];
  ifOnlyOneChange: string;
  risks: Risk[];
  goldStandardQuestions: PatternQuestionSet[];
  evidenceNote?: string;
}

// Pipeline / processing state — used by the mock SDK and the UI state machine.

export type Stage =
  | "idle"
  | "uploading"
  | "transcribing"
  | "evaluating"
  | "done"
  | "error";

export interface SessionState {
  id: string;
  fileName: string;
  fileSizeBytes: number;
  startedAt: string;
  stage: Stage;
  stageProgress: number; // 0-100 for the current stage
  // Backend-style identifiers we'd receive from the real API
  uploadKey?: string;
  transcribeJobId?: string;
  transcriptKey?: string;
  transcriptPreview?: string;
  wordCount?: number;
  report?: CoachingReport;
  error?: string;
}
