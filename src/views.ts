import expAImg from "../assets/experiment-a-figma.png";
import expBImg from "../assets/experiment-b-figma.png";
import expCImg from "../assets/experiment-c-figma.png";

const FIGMA_DESIGN_URL =
  "https://www.figma.com/design/8WkiqyWWlZGh8Z3Nta1cgi/Untitled?node-id=0-1";
const FIGMA_PROTO_URL =
  "https://www.figma.com/proto/8WkiqyWWlZGh8Z3Nta1cgi/Untitled?node-id=4-9";

export function renderFigmaView(embedMode: "design" | "proto"): string {
  const targetUrl = embedMode === "design" ? FIGMA_DESIGN_URL : FIGMA_PROTO_URL;
  const embedSrc = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(
    targetUrl
  )}`;

  return `
    <div class="doc-shell">
      <div class="doc-hero">
        <div>
          <span class="panel-badge">FIGMA DESIGN SYSTEM &amp; WIRED PROTOTYPES</span>
          <h2 class="doc-title">Regain Onboarding Redesign — Figma File</h2>
          <p class="panel-copy">
            Componentized dark-emerald design system (<code>Regain Tokens</code> + reusable components) with 3 top-level Figma Sections and 3 wired 5-screen Prototype Flows (<code>PUSH LEFT</code>, <code>DISSOLVE</code>, <code>BACK</code>).
          </p>
        </div>
        <div class="doc-actions">
          <a class="btn-link btn-link-lime" href="${FIGMA_DESIGN_URL}" target="_blank" rel="noreferrer">Open Figma Design ↗</a>
          <a class="btn-link" href="${FIGMA_PROTO_URL}" target="_blank" rel="noreferrer">Play Figma Prototype ↗</a>
        </div>
      </div>

      <div class="embed-card">
        <div class="embed-toolbar">
          <div class="embed-switch">
            <button class="chip-btn ${embedMode === "design" ? "active" : ""}" data-figma-mode="design">Design Canvas</button>
            <button class="chip-btn ${embedMode === "proto" ? "active" : ""}" data-figma-mode="proto">Interactive Prototype</button>
          </div>
          <span class="embed-note">If Figma prompts for sign-in, ensure Share is set to "Anyone with the link can view" or inspect all 3 boards below.</span>
        </div>
        <iframe
          class="figma-iframe"
          src="${embedSrc}"
          allowfullscreen
          loading="lazy"
          title="Regain Onboarding Redesign Figma Embed"
        ></iframe>
      </div>

      <div class="boards-grid">
        <article class="board-card">
          <div class="board-head">
            <span class="panel-badge" style="margin:0">EXPERIMENT A · SECTION 10:79</span>
            <h3>Value-First Fast-Track</h3>
          </div>
          <img src="${expAImg}" alt="Experiment A Figma Board" class="board-img" />
          <p class="panel-copy">Collapses 17 passive slides into 1 dynamic Reality Card, fixes checkbox vs radio affordances, and runs the 2-min focus win before the paywall (<code>A1 → A5</code>).</p>
        </article>

        <article class="board-card">
          <div class="board-head">
            <span class="panel-badge" style="margin:0">EXPERIMENT B · SECTION 10:80</span>
            <h3>Trust-Engineered Permission Flow</h3>
          </div>
          <img src="${expBImg}" alt="Experiment B Figma Board" class="board-img" />
          <p class="panel-copy">Removes mid-permission Google Sign-In, previews Android's Display Over Other Apps list spotlighting Regain, and replaces the 11s spinner with pre-filled toggles (<code>B1 → B5</code>).</p>
        </article>

        <article class="board-card">
          <div class="board-head">
            <span class="panel-badge" style="margin:0">EXPERIMENT C · SECTION 10:81</span>
            <h3>Interactive Loss-to-Gain Hook</h3>
          </div>
          <img src="${expCImg}" alt="Experiment C Figma Board" class="board-img" />
          <p class="panel-copy">Replaces hardcoded "12h" copy with a live screen-time slider, tactile distraction locks, inline schedule time steppers, and a transparent post-sprint trial preserving "Ask Parent to Pay" (<code>C1 → C5</code>).</p>
        </article>
      </div>
    </div>
  `;
}

export function renderCaseStudyView(): string {
  const auditRows: Array<[string, string, string, string]> = [
    ["1", "Step 1 Attribution (00:22)", "First question is 'How did you hear about Regain?'", "Extracts growth data before giving any value to a new user."],
    ["2", "Broken Affordance Q5 (00:54)", "Asks singular 'biggest distraction' with radio UI, yet acts as multi-select.", "Causes hesitation & tapping confusion."],
    ["3", "17+ Passive Particle Slides", "~2 minutes of Continue-gated slides locked during animations.", "Severe tap fatigue for easily distracted users."],
    ["4", "Hardcoded '12 hours' Bug (01:48)", "Selecting 9–12 hours still outputs '12 hours' across 3 screens.", "Exaggerated math undermines user trust."],
    ["5", "₹1 Gift Bait-and-Switch (03:30)", "'A gift just for you!' reveals ₹1 → 'FREE trial with ₹1' before any app value.", "Feels like a dark pattern before experiencing blocking."],
    ["6", "Misleading 'Last Step' CTA (03:52)", "'Complete the last step' leads into 6+ sequential auth & permission hurdles.", "Breaks user expectations mid-setup."],
    ["7", "Mid-Permission Sign-In (03:55)", "'Sign in to save progress' interrupts Usage Access before progress exists.", "Immediately dismissed; disrupts system permission flow."],
    ["8", "Blind Android Settings Exit (04:30)", "Display over other apps opens a 30+ app list with zero guidance.", "Highest Android drop-off cliff."],
    ["9", "11-Second Dead Spinner (04:41)", "Blank loading spinner on 'Select Apps to Block' after tapping Start Focus.", "Feels frozen at peak user motivation."],
    ["10", "Disconnected Defaults (04:53)", "Block Shorts defaults OFF even after user picked Shorts & Reels in Q5.", "Wastes onboarding personalization & hides Regain's killer feature."],
  ];

  return `
    <div class="doc-shell">
      <div class="doc-hero">
        <div>
          <span class="panel-badge">FOUNDER-READY CASE STUDY · AHMED'S CRITERIA</span>
          <h2 class="doc-title">Redesigning Regain's New-User Onboarding</h2>
          <p class="panel-copy">
            Audited Regain's live Play Store Android onboarding (~5 mins, ~28+ taps as a UPSC aspirant) and built <strong>3 testable weekly experiments</strong> instead of 1 static polish—tied directly to completion, permission grant rate, and Day-0 activation.
          </p>
        </div>
        <div class="doc-actions">
          <button class="btn-link btn-link-lime" id="jumpToProtoBtn">Try Live Prototype →</button>
          <a class="btn-link" href="https://github.com/yashdesignhub/regain-onboarding-redesign/blob/main/CASE_STUDY.md" target="_blank" rel="noreferrer">View Markdown on GitHub ↗</a>
        </div>
      </div>

      <div class="summary-kpis">
        <div class="metric-tile">
          <span class="metric-label">Current App</span>
          <strong class="metric-val bad">~28+ taps / ~5 mins</strong>
        </div>
        <div class="metric-tile">
          <span class="metric-label">Redesigned Spine</span>
          <strong class="metric-val good">4 steps / ~50 secs</strong>
        </div>
        <div class="metric-tile">
          <span class="metric-label">Real Friction Caught</span>
          <strong class="metric-val">10 specific bugs/drop-offs</strong>
        </div>
        <div class="metric-tile">
          <span class="metric-label">Experiments Shipped</span>
          <strong class="metric-val good">3 distinct A/B variants</strong>
        </div>
      </div>

      <div class="panel-card">
        <h3 class="section-label">1. Real-App Audit — 10 Observed Drop-Off Risks</h3>
        <div class="audit-table-wrap">
          <table class="audit-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Moment</th>
                <th>Observed Friction</th>
                <th>Conversion Impact</th>
              </tr>
            </thead>
            <tbody>
              ${auditRows
                .map(
                  ([n, m, f, i]) => `
                <tr>
                  <td><strong>${n}</strong></td>
                  <td>${m}</td>
                  <td>${f}</td>
                  <td>${i}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="experiments-grid">
        <div class="panel-card highlight-card">
          <span class="panel-badge">EXPERIMENT A</span>
          <h3 class="panel-heading">Value-First Fast-Track</h3>
          <p class="panel-copy" style="margin-bottom:10px;">Collapse 17 passive slides into 1 scannable Reality Card and place the 2-min focus win before attribution &amp; paywall.</p>
          <ul class="rationale-list">
            <li>Moves "How did you hear about us?" to Day-1 Home.</li>
            <li>Fixes singular/radio vs multi-select checkbox affordance.</li>
            <li><strong>Metrics:</strong> Onboarding Completion, Time-to-First-Block, Day-0 Sprint Start.</li>
          </ul>
        </div>

        <div class="panel-card">
          <span class="panel-badge">EXPERIMENT B</span>
          <h3 class="panel-heading">Trust-Engineered Permissions</h3>
          <p class="panel-copy" style="margin-bottom:10px;">Eliminate Android permission anxiety, blind Settings exits, and the 11-second blank loading spinner.</p>
          <ul class="rationale-list">
            <li>Rehearses Android's "Display over other apps" list before redirecting.</li>
            <li>Pre-populates Block Shorts &amp; Study Mode from Q5 answers.</li>
            <li><strong>Metrics:</strong> All-3-Permissions Grant Rate, Settings Return Rate, Google Auth.</li>
          </ul>
        </div>

        <div class="panel-card">
          <span class="panel-badge">EXPERIMENT C</span>
          <h3 class="panel-heading">Interactive Loss-to-Gain Hook</h3>
          <p class="panel-copy" style="margin-bottom:10px;">Preserve competitive exam urgency while replacing hardcoded math &amp; the ₹1 Gift box with tactile control.</p>
          <ul class="rationale-list">
            <li>Live 1h–14h slider + 1-tap distraction locks + inline schedule time steppers.</li>
            <li>Transparent post-sprint trial keeping "Ask Parent to Pay".</li>
            <li><strong>Metrics:</strong> Trial Start Rate, Trial-to-Paid Retention, Schedule Completion.</li>
          </ul>
        </div>
      </div>

      <div class="panel-card highlight-card">
        <h3 class="section-label">Recommended Ship Plan (Winning Composite)</h3>
        <p class="panel-copy">
          Combine <strong>Experiment A's 4-step spine</strong> (value before paywall) + <strong>Experiment B's Android Settings spotlight &amp; zero-spinner pre-fill</strong> + <strong>Experiment C's live screen-time slider, inline schedule picker &amp; honest post-sprint trial (with Ask Parent to Pay)</strong>.
        </p>
      </div>
    </div>
  `;
}
