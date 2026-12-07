# Regain App — Onboarding Redesign (3 Testable Experiments)

> **Built for Regain App's UX Designer Challenge** — *"3 quick versions beat 1 perfect one. Curious about conversion, retention, and drop-offs."*

[![Live Prototype](./assets/experiment-a-figma.png)](./index.html)

## Quick Links

| Deliverable | Where to Open | What's Inside |
| :--- | :--- | :--- |
| **Live Clickable Prototype (All 3 Versions)** | [Open `index.html`](./index.html) *(or run locally / deploy to Vercel or GitHub Pages)* | Interactive mobile simulator for **Exp A**, **Exp B**, and **Exp C** with live screen-time math, simulated Android Settings spotlight, tactile distraction locks, 2-min focus sprint timer, and a live **"What Changed & Why"** reviewer drawer. |
| **Figma Design & Interactive Prototype** | [Open Figma File](https://www.figma.com/design/8WkiqyWWlZGh8Z3Nta1cgi/Untitled?node-id=0-1) | Componentized dark-emerald Design System (`Regain Tokens` + reusable components) + **3 wired Prototype Flows** (5 screens each, `PUSH LEFT` / `DISSOLVE` / `BACK` navigation). |
| **Founder-Ready Case Study** | [Read `CASE_STUDY.md`](./CASE_STUDY.md) | Full audit of Regain's live Android onboarding recording, 10 observed drop-off risks, experiment hypotheses, metrics to track, and recommended ship sequence. |
| **Figma Spec & Prototype Map** | [Read `FIGMA.md`](./FIGMA.md) | Node map of the Design System, all 3 Figma Sections, and wired prototype transitions. |

---

## Why 3 Versions Instead of 1?

After downloading Regain from the Play Store and recording a full new-user onboarding session as a **UPSC aspirant**, I identified **10 high-leverage friction points** across ~28+ taps (~5 minutes) before reaching the product's core focus experience.

Rather than proposing one monolithic redesign, I broke the highest-impact slice (**Value Prop → Personalization → Permissions → First Focus Win**) into **3 distinct A/B experiments**:

### Experiment A — Value-First Fast-Track *(Recommended Core Spine)*
![Experiment A Figma Board](./assets/experiment-a-figma.png)
- **Hypothesis:** Collapsing 17 passive `Continue`-gated particle slides into 1 scannable Reality Card and moving attribution + paywall *after* the first 2-min focus win will cut onboarding abandonment by 35–45%.
- **Key Fixes:** Removes *"How did you hear about Regain?"* from Step 1; fixes singular vs. multi-select checkbox affordance; replaces hardcoded `"12 hours"` copy with the user's actual `9–12h` range; turns `"Complete the last step"` into an honest 3-step permission checklist.
- **Primary Metrics:** Onboarding Completion Rate, Time-to-First-Block, Day-0 Sprint Completion.

### Experiment B — Trust-Engineered Permission Flow
![Experiment B Figma Board](./assets/experiment-b-figma.png)
- **Hypothesis:** Removing the mid-permission Google Sign-In popup, previewing Android's *"Display over other apps"* list before redirecting, and eliminating the 11-second dead loading spinner will lift all-3-permissions grant rate by +25%.
- **Key Fixes:** Interactive Android Settings spotlight (*"Scroll to Regain → Toggle ON"*); smart pre-populated `Block Shorts` & `Study Mode` toggles from earlier answers; moves *"Save your progress"* **after** the user completes their 2-min sprint.
- **Primary Metrics:** All-3-Permissions Grant Rate, Settings Return Rate, Google Auth Conversion.

### Experiment C — Interactive Loss-to-Gain Hook
![Experiment C Figma Board](./assets/experiment-c-figma.png)
- **Hypothesis:** Replacing passive fear slides and the `"₹1 Gift"` bait-and-switch with interactive agency (live screen-time slider, tactile app locks, inline custom time picker) and an honest post-sprint trial will increase trial trust and Day-1 retention.
- **Key Fixes:** Live `1h–14h` slider fixing the hardcoded `"12 hours"` bug; 1-tap tactile app lock tiles; inline schedule start/end steppers (eliminating the redundant confirmation screen); transparent `"₹1 UPI verification (refunded) · ₹299/mo after 7 days"` preserving **Ask Parent to Pay**.
- **Primary Metrics:** Trial Start Rate, Trial-to-Paid Retention, Schedule Completion.

---

## Running & Deploying the Prototype Locally

Zero build tools or dependencies required (`HTML5 + CSS3 + Vanilla JS`):

```bash
# Run locally on port 4173
python3 -m http.server 4173
# Open http://localhost:4173
```

To publish a live URL in seconds:
- **GitHub Pages:** Enable Pages in repository **Settings → Pages → Deploy from branch (`main` / root)**.
- **Vercel / Netlify:** Connect this repo or run `vercel --prod` — serves `index.html` directly at `/`.
