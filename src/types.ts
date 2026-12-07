export type AppView = "prototype" | "figma" | "case-study";

export type ExperimentId = "A" | "B" | "C";

export type ExamType = "UPSC" | "NEET" | "IIT JEE" | "Other";

export type ScreenRange = "3–6h" | "6–9h" | "9–12h" | "12h+";

export type PermissionKey = "usage" | "overlay" | "background";

export type ToggleKey =
  | "ytShorts"
  | "ytStudy"
  | "ytBlockAll"
  | "igReels"
  | "msgMute";

export type ScheduleSlot = "Morning" | "Afternoon" | "Evening" | "Night";

export interface ExamMeta {
  aspirants: string;
  seats: string;
  odds: string;
}

export interface RangeMeta {
  mid: number;
  months: string;
  gain: string;
}

export interface StepRationale {
  title: string;
  summary: string;
  bullets: string[];
}

export interface ExperimentRationale {
  before: string;
  after: string;
  hypothesis: string;
  kpis: string[];
  steps: StepRationale[];
}

export interface PrototypeState {
  exp: ExperimentId;
  step: number;
  taps: number;
  exam: ExamType;
  range: ScreenRange;
  distractions: string[];
  perms: Record<PermissionKey, boolean>;
  overlaySimEnabled: boolean;
  toggles: Record<ToggleKey, boolean>;
  sliderHours: number;
  lockedApps: Record<string, boolean>;
  scheduleSlot: ScheduleSlot;
  startHour: number;
  endHour: number;
  timerRunning: boolean;
  timerSeconds: number;
  timerDone: boolean;
  timerInterval: number | null;
}
