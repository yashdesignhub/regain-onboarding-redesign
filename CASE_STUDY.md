# Case Study: Redesigning Regain App's New-User Onboarding

**Role Application:** UX Designer @ Regain App  
**Goal:** Reduce onboarding drop-offs, increase Android permission grant rates, and get new users to their first focus win faster—framed as **3 testable weekly experiments** rather than 1 static redesign.

---

## 1. Real-App Onboarding Audit (Observed Friction)

I installed Regain from the Google Play Store and recorded the end-to-end new-user flow as a **UPSC aspirant** (`~5 minutes`, `~28+ taps`). Here are the exact friction points uncovered:

| # | Screen / Moment | Observed Issue | Product & Conversion Impact |
| :--- | :--- | :--- | :--- |
| **1** | **Step 1 Attribution** | The very first interactive question is *"How did you hear about Regain?"* | Extracts value for the growth team before demonstrating any value to the user. |
| **2** | **Broken Affordance (Q5)** | *"Which is your **biggest** distraction?"* uses singular phrasing + circular radio UI, yet behaves as **multi-select**. | Causes hesitation/confusion—users don't know if tapping a second option replaces or adds. |
| **3** | **17+ Passive Particle Slides** | ~2 minutes of consecutive `Continue`-gated screens (11 red fear screens + 1 check + 6 green mission screens) where `Continue` is locked during each animation. | Extreme tap fatigue for users who already struggle with impulse/attention control. |
| **4** | **Hardcoded `"12 hours"` Bug** | Selecting **`9–12 hours`** outputs *"12 hours"* across 3 consecutive reality screens (*"12 hours daily become 6 months a year"*). | Overstates the user's input and breaks credibility if their usage is ~9 hrs. |
| **5** | **`₹1 Gift` Bait-and-Switch** | Goal setup triggers *"A gift just for you!" → "Open Gift" → ₹1 → "Start your FREE trial with ₹1 (₹299/mo)"* **before** blocking a single app. | Contradictory copy (*"FREE"* vs *"₹1"*) framed as a gift creates distrust before the user has experienced the product. |
| **6** | **Misleading `"Last Step"` CTA** | *"We need a few permissions..."* says **`Complete the last step`**, followed by Google Sign-In + 3 Android settings detours + timer + app picker. | Violates user expectations when "1 last step" turns into 6+ sequential hurdles. |
| **7** | **Mid-Permission Sign-In** | *"Sign in to save your progress"* pops up immediately over Usage Access before any progress exists to save. | Interrupts a sensitive system permission flow; easily dismissed without signing in. |
| **8** | **Blind Android Settings Exit** | *Display over other apps* launches Android's raw 30+ app alphabetical list with **zero guidance** on what to look for. | Highest technical abandonment cliff—users get lost in Android Settings and never return. |
| **9** | **11-Second Dead Spinner** | Tapping `Start Focus` hits an ~11-second blank loading spinner on *"Select Apps to Block"*. | Feels frozen right at the moment of peak user motivation. |
| **10** | **Disconnected Defaults** | User picked *Shorts & Reels* and *YouTube*, yet `Block Shorts` loads **OFF** while `YouTube (Blocked completely)` loads **ON**. | Wastes the personalization effort from the survey; fails to highlight Regain's killer feature (Shorts-only blocking). |

---

## 2. Three Testable Experiments

### Experiment A — Value-First Fast-Track
- **Core Idea:** Collapse 17 passive slides into **1 dynamic Reality Card** and move attribution + paywall *after* the first 2-min focus sprint.
- **Screens:**
  1. **`A1 · Instant Goal + Multi-Select`**: Combines target exam chip, daily range, and clear square-checkbox distraction picks on one screen.
  2. **`A2 · Dynamic Reality Card`**: Computes exact exam odds (`5,76,793` vs `~1,000` seats) and lost months from the selected range (fixing the `"12 hours"` bug) paired directly with Regain's recovery gain.
  3. **`A3 · Honest 3-Step Permissions`**: Transparent checklist (`Done ✓` / `Allow` / `Next`) with an explicit *"Scroll to Regain & toggle ON"* tip and static trust strip.
  4. **`A4 → A5 · Pre-Configured Blocker → First Win`**: Auto-enables Shorts/Reels blocking from `A1`, runs the 2-min focus sprint immediately, and unlocks the 7-day Pro trial **after** completion.
- **Hypothesis:** Cutting onboarding from ~5m (~28 taps) to ~50s (4 steps) will lift **Onboarding Completion** and **Day-0 First Focus Sprint Rate**.

### Experiment B — Trust-Engineered Permission Flow
- **Core Idea:** Fix Android's toughest funnel cliff (Usage + Overlay + Background permissions) and eliminate the 11-second spinner.
- **Screens:**
  1. **`B1 · Privacy-First Permission Intro`**: Explains why the 3 permissions work together on-device with zero mid-flow Google auth popup.
  2. **`B2 · Guided Android Settings Spotlight`**: Rehearses the exact Android *Display over other apps* alphabetical list (`Namma Yatri`, `Rapido`, `Regain [Toggle ON]`, `Swiggy`) before redirecting to Settings.
  3. **`B3 · Smart Pre-Populated Blocker`**: Eliminates the 11s blank spinner by rendering pre-selected `YouTube (Block Shorts + Study Mode)` and `Instagram Reels` cards immediately while remaining apps sync in the background.
  4. **`B4 → B5 · Post-Win Account Save`**: Triggers *"Continue with Google to save your progress & streak"* **only after** the user has completed their 2-min sprint (with an explicit guest fallback).
- **Hypothesis:** Rehearsing the Android Settings flow and delaying sign-in will lift **All-3-Permissions Grant Rate** and **Google Auth Conversion**.

### Experiment C — Interactive Loss-to-Gain Hook
- **Core Idea:** Keep Regain's signature emotional motivation for competitive exam students, but replace passive waiting and the `₹1 Gift` framing with tactile agency and transparency.
- **Screens:**
  1. **`C1 · Live Screen-Time Slider`**: Draggable `1h–14h` slider dynamically updating *"Months lost/year"* and *"+Hrs/day reclaimed"*.
  2. **`C2 · 1-Tap Tactile Distraction Lock`**: Tap apps directly to lock them during onboarding—turning abstract particle padlocks into real saved blocker settings.
  3. **`C3 · Schedule + Inline Custom Time Picker`**: Fixes the missing custom time picker (`"edit time later"`) with inline start/end steppers right below the presets.
  4. **`C4 → C5 · Honest Earned Trial Unlock`**: Replaces the `"Gift → ₹1"` surprise with transparent copy (*"₹1 UPI verification (refunded) · ₹299/mo after 7 days · Cancel anytime"*) while keeping **Ask Parent to Pay** for Indian student conversion.
- **Hypothesis:** Tactile personalization and honest pricing copy will raise **Trial Start Rate** and **Trial-to-Paid Retention**.

---

## 3. Recommended Ship Plan (Winning Composite)

If shipping one unified experiment next sprint:
1. Adopt **Experiment A's 4-step spine** (4 steps, value before paywall).
2. Plug in **Experiment B's Android Settings spotlight + zero-spinner pre-populated blocker**.
3. Plug in **Experiment C's live screen-time slider + inline schedule picker + honest post-sprint trial (with Ask Parent to Pay)**.

*(Move *"How did you hear about Regain?"* to a single dismissible card on Day-1 Home after the first focus session.)*
