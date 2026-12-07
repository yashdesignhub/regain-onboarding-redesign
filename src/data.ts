import type {
  ExamMeta,
  ExamType,
  ExperimentId,
  ExperimentRationale,
  RangeMeta,
  ScreenRange,
} from "./types";

export const EXAM_DATA: Record<ExamType, ExamMeta> = {
  UPSC: { aspirants: "5,76,793", seats: "~1,000", odds: "< 1%" },
  NEET: { aspirants: "23,33,000", seats: "~1,15,000", odds: "~4.9%" },
  "IIT JEE": { aspirants: "14,15,000", seats: "~17,740", odds: "~1.2%" },
  Other: { aspirants: "10,00,000+", seats: "Top 1%", odds: "Competitive" },
};

export const RANGE_HOURS: Record<ScreenRange, RangeMeta> = {
  "3–6h": { mid: 4.5, months: "2.3", gain: "+2.0" },
  "6–9h": { mid: 7.5, months: "3.8", gain: "+3.5" },
  "9–12h": { mid: 10.5, months: "5.3", gain: "+4.5" },
  "12h+": { mid: 12.5, months: "6.3", gain: "+5.5" },
};

export const RATIONALE: Record<ExperimentId, ExperimentRationale> = {
  A: {
    before: "~28 taps / ~5m",
    after: "4 steps / ~50s",
    hypothesis:
      "Collapsing the 17 passive particle screens into 1 personalized Reality Card and delaying attribution + paywall until after the first 2-min focus win will cut onboarding abandonment by 35–45%.",
    kpis: [
      "Onboarding Completion Rate",
      "Time-to-First-Block",
      "Day-0 Sprint Completion",
    ],
    steps: [
      {
        title: "A1 · Instant Goal + Clear Multi-Select",
        summary:
          "Combines exam, screen-time range, and distraction picks on one fast screen with real square checkboxes.",
        bullets: [
          "Removed 'How did you hear about Regain?' from Step 1 — zero value to a new user at second 1.",
          "Fixed the video bug where Q5 asked 'biggest distraction' (singular) with radio circles while behaving as multi-select.",
          "Merged 2 redundant Rega welcome taps into 1 crisp header.",
        ],
      },
      {
        title: "A2 · Dynamic Reality Card (17 → 1)",
        summary:
          "Replaces 17 Continue-gated particle screens (~2 mins of passive waiting) with 1 scannable, dynamically calculated card.",
        bullets: [
          "Fixes the math exaggeration bug where selecting '9–12 hours' hardcoded '12 hours' across 3 screens.",
          "Keeps Regain's signature emotional punch (5,76,793 aspirants vs ~1,000 seats) without Continue-button lockouts.",
          "Pairs the loss reality directly with Regain's positive recovery gain (+4.5 hrs/day).",
        ],
      },
      {
        title: "A3 · Honest 3-Step Permission Checklist",
        summary:
          "Replaces the misleading 'Complete the last step' CTA with a transparent 3-step tracker.",
        bullets: [
          "Shows real progress (Done / Allow / Next) instead of surprising users with 3 sequential Android settings detours.",
          "Adds an explicit 'Scroll to Regain & toggle ON' hint before opening Android Settings.",
          "Keeps trust badges static and legible rather than rotating randomly.",
        ],
      },
      {
        title: "A4 · Pre-Configured Blocker → First Win",
        summary:
          "Eliminates the 11-second dead loading spinner and auto-applies Q1 choices before the 2-min sprint.",
        bullets: [
          "Pre-enables YouTube Shorts & Reels blocking from earlier answers (fixes current app defaulting Block Shorts to OFF).",
          "Lets user complete a real 2-min focus win BEFORE pitching Regain Pro.",
        ],
      },
    ],
  },
  B: {
    before: "Blind Settings Exit",
    after: "Guided Trust Flow",
    hypothesis:
      "Eliminating the mid-permission Google Sign-In interruption, previewing Android's 'Display over other apps' list, and killing the 11s spinner will boost all-3-permission grant rates by +25%.",
    kpis: [
      "Permission Grant Rate",
      "Settings Return Rate",
      "Google Auth Conversion",
    ],
    steps: [
      {
        title: "B1 · Privacy-First Permission Intro",
        summary:
          "Explains why all 3 Android permissions work together and guarantees data stays 100% on-device.",
        bullets: [
          "Removes the surprise 'Sign in to save your progress' sheet that currently interrupts Usage Access.",
          "Consolidates DPIIT, Google Accelerator, and 50L+ student proof into a calm, static strip.",
        ],
      },
      {
        title: "B2 · Interactive Android Settings Spotlight",
        summary:
          "Rehearses the exact Android 'Display over other apps' list before leaving Regain.",
        bullets: [
          "In the recording (04:30), Android opens a 30+ app alphabetical list with zero guidance.",
          "Try toggling 'Regain' in this simulated list — users know exactly what to tap before switching apps.",
        ],
      },
      {
        title: "B3 · Smart Pre-Populated Blocker",
        summary:
          "Replaces the 11-second blank spinner (04:41–04:52) with instant smart toggles.",
        bullets: [
          "Auto-enables 'Block Shorts' and 'Study Mode' based on the user's earlier distraction picks.",
          "Syncs remaining installed apps silently in the background without blocking the CTA.",
        ],
      },
      {
        title: "B4 · Post-Win Account Save",
        summary:
          "Asks for Google Sign-In AFTER the user completes their 2-min focus sprint.",
        bullets: [
          "Now 'Save your progress' is truthful — the user actually has a completed sprint, schedule & blocked list to save.",
          "Includes an explicit guest fallback so privacy-cautious users never hit a brick wall.",
        ],
      },
    ],
  },
  C: {
    before: "Hardcoded 12h + ₹1 Gift",
    after: "Interactive + Honest",
    hypothesis:
      "Giving users interactive agency (live screen-time slider, tactile app locks, inline time picker) and replacing the '₹1 Gift' bait-and-switch with an earned trial will lift Day-1 retention & trial trust.",
    kpis: [
      "Trial Start Rate",
      "Trial-to-Paid Retention",
      "Schedule Completion",
    ],
    steps: [
      {
        title: "C1 · Interactive Screen-Time Slider",
        summary:
          "Turns passive red particle slides into a real-time calculator that fixes the hardcoded '12 hours' bug.",
        bullets: [
          "Drag the slider to test how lost months/year and reclaimed hours scale smoothly from 1h to 14h.",
          "Preserves Regain's high-stakes exam framing while feeling personal and accurate.",
        ],
      },
      {
        title: "C2 · 1-Tap Tactile Distraction Lock",
        summary:
          "Lets users visibly lock apps during onboarding rather than watching passive padlock animations.",
        bullets: [
          "Every tap immediately updates the blocker configuration carried into the home screen.",
          "Distinguishes granular blocking (Shorts-only vs full app) right upfront.",
        ],
      },
      {
        title: "C3 · Schedule + Inline Custom Time Picker",
        summary:
          "Fixes the missing custom time picker (03:40) and deletes the redundant confirmation screen (03:44).",
        bullets: [
          "Users can pick a preset slot AND fine-tune start/end times right inside the same card.",
          "Saves a full extra tap and prevents 'I'll edit later' procrastination.",
        ],
      },
      {
        title: "C4 · Honest Earned Trial (No ₹1 Bait-and-Switch)",
        summary:
          "Replaces 'A gift just for you! → Pay ₹1' with transparent UPI verification after a 2-min win.",
        bullets: [
          "Removes contradictory 'FREE trial with ₹1' copy — clearly states ₹1 UPI verification (refunded) & ₹299/mo after 7 days.",
          "Preserves Regain's clever 'Ask Parent to Pay' flow tailored for Indian student buyers.",
        ],
      },
    ],
  },
};
