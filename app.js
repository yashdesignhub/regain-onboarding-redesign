const EXAM_DATA = {
  UPSC: { aspirants: "5,76,793", seats: "~1,000", odds: "< 1%" },
  NEET: { aspirants: "23,33,000", seats: "~1,15,000", odds: "~4.9%" },
  "IIT JEE": { aspirants: "14,15,000", seats: "~17,740", odds: "~1.2%" },
  Other: { aspirants: "10,00,000+", seats: "Top 1%", odds: "Competitive" },
};

const RANGE_HOURS = {
  "3–6h": { mid: 4.5, months: "2.3", gain: "+2.0" },
  "6–9h": { mid: 7.5, months: "3.8", gain: "+3.5" },
  "9–12h": { mid: 10.5, months: "5.3", gain: "+4.5" },
  "12h+": { mid: 12.5, months: "6.3", gain: "+5.5" },
};

const state = {
  exp: "A",
  step: 0,
  taps: 0,
  exam: "UPSC",
  range: "9–12h",
  distractions: ["Shorts & Reels", "YouTube videos", "Texting & Chats"],
  perms: { usage: true, overlay: false, background: false },
  overlaySimEnabled: false,
  toggles: {
    ytShorts: true,
    ytStudy: true,
    ytBlockAll: false,
    igReels: true,
    msgMute: true,
  },
  sliderHours: 9.5,
  lockedApps: {
    "YouTube Shorts & Reels": true,
    Instagram: true,
    "WhatsApp / Telegram": true,
    "Mobile Games": false,
  },
  scheduleSlot: "Afternoon",
  startHour: 14,
  endHour: 16.5,
  timerRunning: false,
  timerSeconds: 120,
  timerDone: false,
  timerInterval: null,
};

const RATIONALE = {
  A: {
    before: "~28 taps / ~5m",
    after: "4 steps / ~50s",
    hypothesis:
      "Collapsing the 17 passive particle screens into 1 personalized Reality Card and delaying attribution + paywall until after the first 2-min focus win will cut onboarding abandonment by 35–45%.",
    kpis: ["Onboarding Completion Rate", "Time-to-First-Block", "Day-0 Sprint Completion"],
    steps: [
      {
        title: "A1 · Instant Goal + Clear Multi-Select",
        summary: "Combines exam, screen-time range, and distraction picks on one fast screen with real square checkboxes.",
        bullets: [
          "Removed 'How did you hear about Regain?' from Step 1 — zero value to a new user at second 1.",
          "Fixed the video bug where Q5 asked 'biggest distraction' (singular) with radio circles while behaving as multi-select.",
          "Merged 2 redundant Rega welcome taps into 1 crisp header.",
        ],
      },
      {
        title: "A2 · Dynamic Reality Card (17 → 1)",
        summary: "Replaces 17 Continue-gated particle screens (~2 mins of passive waiting) with 1 scannable, dynamically calculated card.",
        bullets: [
          "Fixes the math exaggeration bug where selecting '9–12 hours' hardcoded '12 hours' across 3 screens.",
          "Keeps Regain's signature emotional punch (5,76,793 aspirants vs ~1,000 seats) without Continue-button lockouts.",
          "Pairs the loss reality directly with Regain's positive recovery gain (+4.5 hrs/day).",
        ],
      },
      {
        title: "A3 · Honest 3-Step Permission Checklist",
        summary: "Replaces the misleading 'Complete the last step' CTA with a transparent 3-step tracker.",
        bullets: [
          "Shows real progress (Done / Allow / Next) instead of surprising users with 3 sequential Android settings detours.",
          "Adds an explicit 'Scroll to Regain & toggle ON' hint before opening Android Settings.",
          "Keeps trust badges static and legible rather than rotating randomly.",
        ],
      },
      {
        title: "A4 · Pre-Configured Blocker → First Win",
        summary: "Eliminates the 11-second dead loading spinner and auto-applies Q1 choices before the 2-min sprint.",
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
    kpis: ["Permission Grant Rate", "Settings Return Rate", "Google Auth Conversion"],
    steps: [
      {
        title: "B1 · Privacy-First Permission Intro",
        summary: "Explains why all 3 Android permissions work together and guarantees data stays 100% on-device.",
        bullets: [
          "Removes the surprise 'Sign in to save your progress' sheet that currently interrupts Usage Access.",
          "Consolidates DPIIT, Google Accelerator, and 50L+ student proof into a calm, static strip.",
        ],
      },
      {
        title: "B2 · Interactive Android Settings Spotlight",
        summary: "Rehearses the exact Android 'Display over other apps' list before leaving Regain.",
        bullets: [
          "In the recording (04:30), Android opens a 30+ app alphabetical list with zero guidance.",
          "Try toggling 'Regain' in this simulated list — users know exactly what to tap before switching apps.",
        ],
      },
      {
        title: "B3 · Smart Pre-Populated Blocker",
        summary: "Replaces the 11-second blank spinner (04:41–04:52) with instant smart toggles.",
        bullets: [
          "Auto-enables 'Block Shorts' and 'Study Mode' based on the user's earlier distraction picks.",
          "Syncs remaining installed apps silently in the background without blocking the CTA.",
        ],
      },
      {
        title: "B4 · Post-Win Account Save",
        summary: "Asks for Google Sign-In AFTER the user completes their 2-min focus sprint.",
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
    kpis: ["Trial Start Rate", "Trial-to-Paid Retention", "Schedule Completion"],
    steps: [
      {
        title: "C1 · Interactive Screen-Time Slider",
        summary: "Turns passive red particle slides into a real-time calculator that fixes the hardcoded '12 hours' bug.",
        bullets: [
          "Drag the slider to test how lost months/year and reclaimed hours scale smoothly from 1h to 14h.",
          "Preserves Regain's high-stakes exam framing while feeling personal and accurate.",
        ],
      },
      {
        title: "C2 · 1-Tap Tactile Distraction Lock",
        summary: "Lets users visibly lock apps during onboarding rather than watching passive padlock animations.",
        bullets: [
          "Every tap immediately updates the blocker configuration carried into the home screen.",
          "Distinguishes granular blocking (Shorts-only vs full app) right upfront.",
        ],
      },
      {
        title: "C3 · Schedule + Inline Custom Time Picker",
        summary: "Fixes the missing custom time picker (03:40) and deletes the redundant confirmation screen (03:44).",
        bullets: [
          "Users can pick a preset slot AND fine-tune start/end times right inside the same card.",
          "Saves a full extra tap and prevents 'I'll edit later' procrastination.",
        ],
      },
      {
        title: "C4 · Honest Earned Trial (No ₹1 Bait-and-Switch)",
        summary: "Replaces 'A gift just for you! → Pay ₹1' with transparent UPI verification after a 2-min win.",
        bullets: [
          "Removes contradictory 'FREE trial with ₹1' copy — clearly states ₹1 UPI verification (refunded) & ₹299/mo after 7 days.",
          "Preserves Regain's clever 'Ask Parent to Pay' flow tailored for Indian student buyers.",
        ],
      },
    ],
  },
};

function formatHour(h) {
  const whole = Math.floor(h);
  const mins = h % 1 === 0.5 ? "30" : "00";
  const period = whole >= 12 ? "PM" : "AM";
  const h12 = whole > 12 ? whole - 12 : whole === 0 ? 12 : whole;
  return `${h12}:${mins} ${period}`;
}

function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function bumpTap() {
  state.taps += 1;
  document.getElementById("tapCounter").textContent = String(state.taps);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  state.timerRunning = false;
}

function goStep(nextStep) {
  stopTimer();
  state.step = Math.max(0, Math.min(3, nextStep));
  closeModal();
  render();
}

function openModal(html) {
  const modal = document.getElementById("phoneModal");
  modal.innerHTML = `<div class="modal-sheet">${html}</div>`;
  modal.classList.remove("hidden");
}

function closeModal() {
  const modal = document.getElementById("phoneModal");
  modal.classList.add("hidden");
  modal.innerHTML = "";
}

function progressHeader(pct, label) {
  return `
    <div class="progress-header">
      <div class="progress-meta">
        <button class="back-btn" id="backBtn" ${state.step === 0 ? "disabled" : ""}>← Back</button>
        <span class="step-label">${label}</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
    </div>
  `;
}

function regaAvatar() {
  return `
    <div class="rega-avatar" aria-hidden="true">
      <div class="rega-cap"></div>
      <div class="rega-eyes"><span class="rega-eye"></span><span class="rega-eye"></span></div>
      <div class="rega-smile"></div>
    </div>
  `;
}

function renderScreen() {
  const screen = document.getElementById("phoneScreen");
  const { exp, step } = state;

  // EXPERIMENT A
  if (exp === "A") {
    if (step === 0) {
      const chips = ["UPSC", "NEET", "IIT JEE", "Other"]
        .map((e) => `<button class="chip-btn ${state.exam === e ? "active" : ""}" data-exam="${e}">${e}${state.exam === e ? " ✓" : ""}</button>`)
        .join("");
      const ranges = ["3–6h", "6–9h", "9–12h", "12h+"]
        .map((r) => `<button class="range-btn ${state.range === r ? "active" : ""}" data-range="${r}">${r}${state.range === r ? " ✓" : ""}</button>`)
        .join("");
      const opts = ["Shorts & Reels", "YouTube videos", "Texting & Chats", "Mobile games"]
        .map((d) => {
          const on = state.distractions.includes(d);
          return `<button class="option-row ${on ? "checked" : ""}" data-dist="${d}"><span>${d}</span><span class="checkbox-square">${on ? "✓" : ""}</span></button>`;
        })
        .join("");

      screen.innerHTML = `
        ${progressHeader(33, "Step 1 of 3 · ~20s")}
        <div class="hero-row">
          ${regaAvatar()}
          <h2 class="screen-title-sm">What's your target exam &amp; top distractions?</h2>
        </div>
        <span class="field-label">Target exam (single-select)</span>
        <div class="chip-row">${chips}</div>
        <span class="field-label">Daily screen time range</span>
        <div class="chip-row">${ranges}</div>
        <span class="field-label">Select distractions to block (multi-select)</span>
        <div class="option-list">${opts}</div>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn btn-white" id="nextBtn">See My Focus Plan</button>
        </div>
      `;
    } else if (step === 1) {
      const ex = EXAM_DATA[state.exam];
      const rg = RANGE_HOURS[state.range];
      screen.innerHTML = `
        ${progressHeader(66, "Step 2 of 3 · Personalized")}
        <span class="inline-pill">17 PASSIVE SLIDES → 1 CARD</span>
        <h2 class="screen-title">Your ${state.range} daily screen time costs ~${rg.months} months a year</h2>
        <p class="screen-sub">Calculated from your ${state.range} selection (not hardcoded 12h).</p>
        <div class="card card-red">
          <div class="card-title-red">${ex.odds} selection odds in ${state.exam}</div>
          <p class="card-copy">${ex.aspirants} aspirants compete for ${ex.seats} seats. Every scroll drains recall and energy.</p>
        </div>
        <div class="card card-lime">
          <div class="card-title-lime">Reclaim ${rg.gain} hrs/day with Regain</div>
          <p class="card-copy">We'll auto-block ${state.distractions.slice(0, 2).join(" & ") || "distractions"} during study hours. Trusted by 50L+ students.</p>
        </div>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn btn-lime" id="nextBtn">Set Up My Blocker</button>
        </div>
      `;
    } else if (step === 2) {
      const p = state.perms;
      const allGranted = p.usage && p.overlay && p.background;
      screen.innerHTML = `
        ${progressHeader(88, "Step 3 of 3 · Permissions")}
        <h2 class="screen-title">3 quick permissions to block distractions</h2>
        <p class="screen-sub">Honest 3-step checklist — everything stays 100% on your phone.</p>
        <div class="perm-card ${p.usage ? "done" : "active"}">
          <div><div class="perm-title">1. Usage Access</div><div class="perm-desc">Detects when distracting apps open</div></div>
          <button class="perm-btn ${p.usage ? "done" : "allow"}" data-perm="usage">${p.usage ? "Done ✓" : "Allow"}</button>
        </div>
        <div class="perm-card ${p.overlay ? "done" : p.usage ? "active" : ""}">
          <div><div class="perm-title">2. Display Over Apps</div><div class="perm-desc">Shows shield over Shorts &amp; Reels</div></div>
          <button class="perm-btn ${p.overlay ? "done" : "allow"}" data-perm="overlay">${p.overlay ? "Done ✓" : "Allow"}</button>
        </div>
        <div class="perm-card ${p.background ? "done" : p.overlay ? "active" : ""}">
          <div><div class="perm-title">3. Background Timer</div><div class="perm-desc">Keeps study sprint alive</div></div>
          <button class="perm-btn ${p.background ? "done" : p.overlay ? "allow" : "pending"}" data-perm="background">${p.background ? "Done ✓" : p.overlay ? "Allow" : "Next"}</button>
        </div>
        <div class="card card-dark">
          <p class="card-copy" style="color:var(--lime-soft);font-size:12px;">Tip: In Android Settings, scroll to <strong>Regain</strong> &amp; toggle ON. Tap any Allow button above to test!</p>
        </div>
        <p class="screen-sub" style="font-size:11px;color:var(--text-muted)">DPIIT Recognized · Google Accelerated · Zero Data Sold</p>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn ${allGranted ? "btn-lime" : "btn-white"}" id="nextBtn">${allGranted ? "Continue to Focus Shield ✓" : "Grant Remaining & Continue"}</button>
        </div>
      `;
    } else {
      screen.innerHTML = `
        ${progressHeader(100, "Ready · Pre-configured")}
        <span class="inline-pill">AUTO-CONFIGURED FROM YOUR ANSWERS</span>
        <h2 class="screen-title">Your 2-min focus shield is ready</h2>
        <div class="card card-dark">
          ${(state.distractions.length ? state.distractions : ["Shorts & Reels", "YouTube videos"]).map((d) => `<div style="display:flex;justify-content:space-between;font-size:13px;"><strong>${d}</strong><span style="color:var(--lime);font-weight:700;">Blocked ✓</span></div>`).join("")}
        </div>
        <div class="timer-box">
          <span class="field-label" style="color:var(--lime-soft)">${state.timerDone ? "First Win Complete!" : "2-Min Focus Sprint"}</span>
          <div class="timer-digits" id="timerDigits">${formatTimer(state.timerSeconds)}</div>
          <p class="screen-sub" style="font-size:12px;">${state.timerDone ? "You unlocked 7-day Regain Pro trial (paywall after value!)." : "Finish this quick sprint to unlock your 7-day Pro trial."}</p>
        </div>
        <div class="spacer"></div>
        <div class="cta-stack">
          ${
            state.timerDone
              ? `<button class="btn btn-lime" id="openProBtn">Claim Earned 7-Day Pro Trial</button>`
              : `<button class="btn btn-lime" id="startTimerBtn">${state.timerRunning ? "Sprint Running... (Tap to Fast-Finish)" : "Start 2-Min Focus Sprint"}</button>`
          }
          <button class="btn btn-ghost" id="restartInsideBtn">Restart Experiment A</button>
        </div>
      `;
    }
  }

  // EXPERIMENT B
  if (exp === "B") {
    if (step === 0) {
      screen.innerHTML = `
        ${progressHeader(40, "Trust & Setup")}
        <div class="hero-row">
          ${regaAvatar()}
          <h2 class="screen-title-sm">Why Regain needs 3 Android permissions</h2>
        </div>
        <div class="card card-lime">
          <div class="card-title-lime" style="font-size:15px;">Your Privacy Guarantee</div>
          <p class="card-copy">✓ Usage data stays 100% local on your phone</p>
          <p class="card-copy">✓ Never reads chats, passwords, or history</p>
          <p class="card-copy">✓ No Google Sign-In required until you choose to back up</p>
        </div>
        <div class="chip-row">
          <span class="chip-btn">DPIIT Verified</span>
          <span class="chip-btn">Google Accelerated</span>
          <span class="chip-btn">50L+ Students</span>
        </div>
        <p class="screen-sub">Next: Usage Access → Guided Display Over Apps → Background</p>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn btn-white" id="nextBtn">Start 3-Step Setup</button>
        </div>
      `;
    } else if (step === 1) {
      screen.innerHTML = `
        ${progressHeader(70, "Permission 2 of 3")}
        <span class="inline-pill">PREVENTS ANDROID SETTINGS DROP-OFF</span>
        <h2 class="screen-title">Find 'Regain' &amp; toggle it ON</h2>
        <p class="screen-sub">Try toggling Regain in this preview before Android opens the full app list:</p>
        <div class="android-sim">
          <div class="sim-header">Android Settings · Display over other apps</div>
          <div class="sim-row"><div><div class="sim-name" style="color:var(--text-secondary)">Namma Yatri</div><div class="sim-sub">Not allowed</div></div></div>
          <div class="sim-row"><div><div class="sim-name" style="color:var(--text-secondary)">Rapido</div><div class="sim-sub">Not allowed</div></div></div>
          <div class="sim-row target">
            <div><div class="sim-name">Regain</div><div class="sim-sub">${state.overlaySimEnabled ? "Allowed ✓ Ready to block!" : "Tap switch → Allow display over apps"}</div></div>
            <button class="toggle-switch ${state.overlaySimEnabled ? "on" : ""}" id="simOverlayToggle" aria-label="Toggle Regain overlay permission">
              <span class="toggle-knob"></span>
            </button>
          </div>
          <div class="sim-row"><div><div class="sim-name" style="color:var(--text-secondary)">Swiggy</div><div class="sim-sub">Not allowed</div></div></div>
        </div>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn btn-lime" id="nextBtn">${state.overlaySimEnabled ? "Got It — Continue ✓" : "Open Android Settings Now"}</button>
        </div>
      `;
    } else if (step === 2) {
      const t = state.toggles;
      screen.innerHTML = `
        ${progressHeader(90, "Instant Setup · No Waiting")}
        <span class="inline-pill">ELIMINATES 11-SEC DEAD SPINNER</span>
        <h2 class="screen-title">Your distraction shield is pre-selected</h2>
        <p class="screen-sub">Matched to your choices while remaining apps sync in background.</p>
        <div class="card card-dark">
          <strong style="font-size:14px;">YouTube (Smart Mode)</strong>
          ${[
            ["ytShorts", "Block Shorts (auto-enabled)"],
            ["ytStudy", "Study Mode (hide home feed)"],
            ["ytBlockAll", "Block completely"],
          ]
            .map(([k, lbl]) => `<div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:13px;color:${t[k] ? "#fff" : "var(--text-secondary)"}">${lbl}</span><button class="toggle-switch ${t[k] ? "on" : ""}" data-toggle="${k}"><span class="toggle-knob"></span></button></div>`)
            .join("")}
        </div>
        <div class="card card-dark">
          <strong style="font-size:14px;">Instagram &amp; Messaging</strong>
          ${[
            ["igReels", "Block Reels (auto-enabled)"],
            ["msgMute", "Mute chat popups during focus"],
          ]
            .map(([k, lbl]) => `<div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:13px;color:${t[k] ? "#fff" : "var(--text-secondary)"}">${lbl}</span><button class="toggle-switch ${t[k] ? "on" : ""}" data-toggle="${k}"><span class="toggle-knob"></span></button></div>`)
            .join("")}
        </div>
        <p class="screen-sub" style="font-size:11px;color:var(--lime-soft)">⟳ Syncing 24 remaining installed apps in background...</p>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn btn-white" id="nextBtn">Complete 2-Min Sprint &amp; Continue</button>
        </div>
      `;
    } else {
      screen.innerHTML = `
        ${progressHeader(100, "Focus Sprint Complete!")}
        <div class="card card-lime" style="align-items:center;text-align:center;padding:20px;">
          ${regaAvatar()}
          <h2 class="screen-title-sm" style="margin-top:6px;">2:00 Focus Sprint Done!</h2>
          <p class="card-copy" style="color:var(--lime-soft)">3 distractions blocked · ${state.exam} goal active</p>
        </div>
        <h2 class="screen-title-sm">Now save your progress &amp; streak</h2>
        <p class="screen-sub">Earlier, Google Sign-In popped up before you had anything to save. Now your schedule, blocked apps &amp; streak are ready to back up.</p>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn btn-white" id="googleSaveBtn">Continue with Google</button>
          <button class="btn btn-ghost" id="guestSaveBtn">Continue as guest for now</button>
        </div>
      `;
    }
  }

  // EXPERIMENT C
  if (exp === "C") {
    if (step === 0) {
      const lostMo = (state.sliderHours * 0.505).toFixed(1);
      const gainHrs = Math.max(1.0, state.sliderHours * 0.37).toFixed(1);
      screen.innerHTML = `
        ${progressHeader(25, "Interactive Reality Check")}
        <span class="inline-pill">FIXES HARDCODED '12 HOURS' BUG</span>
        <h2 class="screen-title">Slide your daily screen time to see your ${state.exam} impact</h2>
        <div class="card card-dark slider-wrap">
          <div class="slider-top">
            <span class="field-label">Current daily screen time</span>
            <span class="slider-val" id="sliderReadout">${state.sliderHours.toFixed(1)} hrs / day</span>
          </div>
          <input class="regain-slider" id="screenSlider" type="range" min="1" max="14" step="0.5" value="${state.sliderHours}" />
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted)">
            <span>1h</span><span>4h</span><span>8h</span><span>12h+</span>
          </div>
        </div>
        <div class="split-grid">
          <div class="card card-red">
            <div class="card-title-red" id="lostMonths">${lostMo} mo / yr</div>
            <p class="card-copy" style="font-size:12px;">Lost to scrolling</p>
          </div>
          <div class="card card-lime">
            <div class="card-title-lime" id="gainHours">+${gainHrs} hrs / day</div>
            <p class="card-copy" style="font-size:12px;">Reclaimed with Regain</p>
          </div>
        </div>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn btn-white" id="nextBtn">Reclaim My ${lostMo} Months</button>
        </div>
      `;
    } else if (step === 1) {
      const entries = Object.entries(state.lockedApps);
      const lockedCount = entries.filter(([, v]) => v).length;
      screen.innerHTML = `
        ${progressHeader(50, "Step 2 · Tactile Lock")}
        <h2 class="screen-title">Tap to lock your biggest time leaks</h2>
        <p class="screen-sub">Replaces passive particle icons with real pre-configuration.</p>
        <div class="option-list">
          ${entries
            .map(
              ([app, on]) => `
            <button class="option-row ${on ? "checked" : ""}" data-lock="${app}">
              <div>
                <div style="font-size:14px;font-weight:700;color:${on ? "#fff" : "var(--text-secondary)"}">${app}</div>
                <div style="font-size:11px;color:${on ? "var(--lime-soft)" : "var(--text-muted)"}">${on ? "Shield active during study" : "Unblocked"}</div>
              </div>
              <span class="perm-btn ${on ? "done" : "pending"}">${on ? "LOCKED ✓" : "TAP TO LOCK"}</span>
            </button>`
            )
            .join("")}
        </div>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn btn-lime" id="nextBtn">Lock ${lockedCount} Distractions &amp; Continue</button>
        </div>
      `;
    } else if (step === 2) {
      const slots = [
        ["Morning", 6, 8],
        ["Afternoon", 14, 16.5],
        ["Evening", 18, 20],
        ["Night", 20, 22],
      ];
      screen.innerHTML = `
        ${progressHeader(75, "Step 3 · Daily Routine")}
        <h2 class="screen-title">Pick your daily deep-work slot</h2>
        <p class="screen-sub">Edit hours right here instead of 'edit time later'.</p>
        <div class="option-list">
          ${slots
            .map(
              ([name, s, e]) => `
            <button class="option-row ${state.scheduleSlot === name ? "checked" : ""}" data-slot="${name}" data-s="${s}" data-e="${e}">
              <span>${name}</span>
              <span style="font-size:12px;color:${state.scheduleSlot === name ? "var(--lime-soft)" : "var(--text-muted)"}">${formatHour(s)} – ${formatHour(e)}</span>
            </button>`
            )
            .join("")}
        </div>
        <div class="stepper-row">
          <span style="font-size:12px;font-weight:600;">Customise Window</span>
          <div class="stepper-ctrl">
            <button class="mini-btn" id="startMinus">−</button>
            <span style="font-size:12px;font-weight:700;">${formatHour(state.startHour)}</span>
            <button class="mini-btn" id="startPlus">+</button>
            <span style="color:var(--text-muted)">→</span>
            <button class="mini-btn" id="endMinus">−</button>
            <span style="font-size:12px;font-weight:700;color:var(--lime-soft)">${formatHour(state.endHour)}</span>
            <button class="mini-btn" id="endPlus">+</button>
          </div>
        </div>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn btn-white" id="nextBtn">Save ${formatHour(state.startHour)} – ${formatHour(state.endHour)} &amp; Sprint</button>
        </div>
      `;
    } else {
      screen.innerHTML = `
        ${progressHeader(100, "Sprint Won · Trial Unlocked")}
        <span class="inline-pill">NO ₹1 GIFT BAIT-AND-SWITCH</span>
        <h2 class="screen-title">You completed your first 2-min sprint!</h2>
        <div class="card card-lime">
          <div class="card-title-lime" style="font-size:16px;">7-Day Regain Pro Trial Unlocked</div>
          <p class="card-copy" style="color:#fff">₹1 UPI verification (refunded) · ₹299/mo after 7 days · Cancel in 1 tap anytime</p>
          <p class="card-copy" style="font-size:12px;">✓ Unlimited Strict Mode · ✓ AI Study Coach · ✓ Custom Schedules</p>
        </div>
        <div class="card card-dark">
          <p class="card-copy" style="font-size:12px;color:var(--text-secondary)">★★★★★ "Before Regain my screen time was 11h. Now it's 2.5h." — Gargi P.</p>
        </div>
        <div class="spacer"></div>
        <div class="cta-stack">
          <button class="btn btn-white" id="gpayBtn">Verify ₹1 via GPay (7 Days Free)</button>
          <button class="btn btn-ghost" id="parentBtn">Ask Parent to Pay · Continue Free</button>
        </div>
      `;
    }
  }

  bindScreenEvents();
}

function bindScreenEvents() {
  const backBtn = document.getElementById("backBtn");
  if (backBtn) {
    backBtn.onclick = () => {
      bumpTap();
      goStep(state.step - 1);
    };
  }

  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) {
    nextBtn.onclick = () => {
      bumpTap();
      if (state.exp === "A" && state.step === 2) {
        state.perms = { usage: true, overlay: true, background: true };
      }
      goStep(state.step + 1);
    };
  }

  document.querySelectorAll("[data-exam]").forEach((el) => {
    el.onclick = () => {
      bumpTap();
      state.exam = el.dataset.exam;
      render();
    };
  });

  document.querySelectorAll("[data-range]").forEach((el) => {
    el.onclick = () => {
      bumpTap();
      state.range = el.dataset.range;
      render();
    };
  });

  document.querySelectorAll("[data-dist]").forEach((el) => {
    el.onclick = () => {
      bumpTap();
      const d = el.dataset.dist;
      if (state.distractions.includes(d)) {
        state.distractions = state.distractions.filter((x) => x !== d);
      } else {
        state.distractions.push(d);
      }
      render();
    };
  });

  document.querySelectorAll("[data-perm]").forEach((el) => {
    el.onclick = () => {
      bumpTap();
      state.perms[el.dataset.perm] = true;
      render();
    };
  });

  const startTimerBtn = document.getElementById("startTimerBtn");
  if (startTimerBtn) {
    startTimerBtn.onclick = () => {
      bumpTap();
      if (!state.timerRunning) {
        state.timerRunning = true;
        render();
        state.timerInterval = setInterval(() => {
          state.timerSeconds -= 1;
          const el = document.getElementById("timerDigits");
          if (el) el.textContent = formatTimer(Math.max(0, state.timerSeconds));
          if (state.timerSeconds <= 0) {
            stopTimer();
            state.timerDone = true;
            render();
          }
        }, 1000);
      } else {
        stopTimer();
        state.timerSeconds = 0;
        state.timerDone = true;
        render();
      }
    };
  }

  const openProBtn = document.getElementById("openProBtn");
  if (openProBtn) {
    openProBtn.onclick = () => {
      bumpTap();
      openModal(`
        <h3 class="screen-title-sm">7-Day Regain Pro Trial</h3>
        <p class="screen-sub">Earned after your 2-min focus win! ₹1 UPI verification (refunded), ₹299/mo after 7 days.</p>
        <button class="btn btn-lime" id="closeModalBtn">Activate via GPay (Demo)</button>
        <button class="btn btn-ghost" id="closeModalBtn2">Continue Free Plan</button>
      `);
      document.getElementById("closeModalBtn").onclick = closeModal;
      document.getElementById("closeModalBtn2").onclick = closeModal;
    };
  }

  const restartInside = document.getElementById("restartInsideBtn");
  if (restartInside) {
    restartInside.onclick = () => resetCurrentFlow();
  }

  const simToggle = document.getElementById("simOverlayToggle");
  if (simToggle) {
    simToggle.onclick = () => {
      bumpTap();
      state.overlaySimEnabled = !state.overlaySimEnabled;
      render();
    };
  }

  document.querySelectorAll("[data-toggle]").forEach((el) => {
    el.onclick = () => {
      bumpTap();
      const k = el.dataset.toggle;
      state.toggles[k] = !state.toggles[k];
      render();
    };
  });

  const googleSaveBtn = document.getElementById("googleSaveBtn");
  const guestSaveBtn = document.getElementById("guestSaveBtn");
  if (googleSaveBtn) {
    googleSaveBtn.onclick = () => {
      bumpTap();
      openModal(`
        <h3 class="screen-title-sm">Streak &amp; Shield Saved!</h3>
        <p class="screen-sub">Google account linked cleanly AFTER the user saw value — zero mid-permission drop-off.</p>
        <button class="btn btn-lime" id="closeG">Done</button>
      `);
      document.getElementById("closeG").onclick = closeModal;
    };
  }
  if (guestSaveBtn) {
    guestSaveBtn.onclick = () => {
      bumpTap();
      openModal(`
        <h3 class="screen-title-sm">Guest Mode Active</h3>
        <p class="screen-sub">Your local shield stays active on-device. You can connect Google anytime from Settings.</p>
        <button class="btn btn-white" id="closeGuest">Continue</button>
      `);
      document.getElementById("closeGuest").onclick = closeModal;
    };
  }

  const slider = document.getElementById("screenSlider");
  if (slider) {
    slider.oninput = (e) => {
      state.sliderHours = parseFloat(e.target.value);
      const lostMo = (state.sliderHours * 0.505).toFixed(1);
      const gainHrs = Math.max(1.0, state.sliderHours * 0.37).toFixed(1);
      document.getElementById("sliderReadout").textContent = `${state.sliderHours.toFixed(1)} hrs / day`;
      document.getElementById("lostMonths").textContent = `${lostMo} mo / yr`;
      document.getElementById("gainHours").textContent = `+${gainHrs} hrs / day`;
      document.getElementById("nextBtn").textContent = `Reclaim My ${lostMo} Months`;
    };
  }

  document.querySelectorAll("[data-lock]").forEach((el) => {
    el.onclick = () => {
      bumpTap();
      const app = el.dataset.lock;
      state.lockedApps[app] = !state.lockedApps[app];
      render();
    };
  });

  document.querySelectorAll("[data-slot]").forEach((el) => {
    el.onclick = () => {
      bumpTap();
      state.scheduleSlot = el.dataset.slot;
      state.startHour = parseFloat(el.dataset.s);
      state.endHour = parseFloat(el.dataset.e);
      render();
    };
  });

  const sMinus = document.getElementById("startMinus");
  const sPlus = document.getElementById("startPlus");
  const eMinus = document.getElementById("endMinus");
  const ePlus = document.getElementById("endPlus");
  if (sMinus) sMinus.onclick = () => { bumpTap(); state.startHour = Math.max(5, state.startHour - 0.5); render(); };
  if (sPlus) sPlus.onclick = () => { bumpTap(); state.startHour = Math.min(state.endHour - 0.5, state.startHour + 0.5); render(); };
  if (eMinus) eMinus.onclick = () => { bumpTap(); state.endHour = Math.max(state.startHour + 0.5, state.endHour - 0.5); render(); };
  if (ePlus) ePlus.onclick = () => { bumpTap(); state.endHour = Math.min(23.5, state.endHour + 0.5); render(); };

  const gpayBtn = document.getElementById("gpayBtn");
  const parentBtn = document.getElementById("parentBtn");
  if (gpayBtn) {
    gpayBtn.onclick = () => {
      bumpTap();
      openModal(`
        <h3 class="screen-title-sm">Transparent UPI Verification</h3>
        <p class="screen-sub">No misleading 'Gift' box — ₹1 mandate verified upfront, 7 days free, cancel in 1 tap.</p>
        <button class="btn btn-lime" id="closeC1">Close Preview</button>
      `);
      document.getElementById("closeC1").onclick = closeModal;
    };
  }
  if (parentBtn) {
    parentBtn.onclick = () => {
      bumpTap();
      openModal(`
        <h3 class="screen-title-sm">Share Payment Link with Parent</h3>
        <p class="screen-sub">Sends a WhatsApp-ready UPI request explaining how Regain boosts ${state.exam} focus hours.</p>
        <button class="btn btn-white" id="closeC2">Got It</button>
      `);
      document.getElementById("closeC2").onclick = closeModal;
    };
  }
}

function renderRationale() {
  const data = RATIONALE[state.exp];
  const stepInfo = data.steps[state.step];

  document.getElementById("rationaleBadge").textContent = `EXPERIMENT ${state.exp} · STEP ${state.step + 1} OF 4`;
  document.getElementById("rationaleTitle").textContent = stepInfo.title;
  document.getElementById("rationaleSummary").textContent = stepInfo.summary;
  document.getElementById("metricBefore").textContent = data.before;
  document.getElementById("metricAfter").textContent = data.after;
  document.getElementById("tapCounter").textContent = String(state.taps);

  document.getElementById("rationaleBullets").innerHTML = stepInfo.bullets
    .map((b) => `<li>${b}</li>`)
    .join("");

  document.getElementById("hypothesisText").textContent = data.hypothesis;
  document.getElementById("kpiChips").innerHTML = data.kpis
    .map((k) => `<span class="kpi-chip">${k}</span>`)
    .join("");

  document.getElementById("stepDots").innerHTML = [0, 1, 2, 3]
    .map((i) => `<button class="dot ${state.step === i ? "active" : ""}" data-jump="${i}" aria-label="Step ${i + 1}"></button>`)
    .join("");

  document.getElementById("stepJumpRow").innerHTML = data.steps
    .map((s, i) => `<button class="jump-btn ${state.step === i ? "active" : ""}" data-jump="${i}">${i + 1}. ${s.title.split("·")[1].trim()}</button>`)
    .join("");

  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.onclick = () => {
      bumpTap();
      goStep(parseInt(btn.dataset.jump, 10));
    };
  });
}

function resetCurrentFlow() {
  stopTimer();
  state.step = 0;
  state.taps = 0;
  state.perms = { usage: true, overlay: false, background: false };
  state.overlaySimEnabled = false;
  state.timerSeconds = 120;
  state.timerDone = false;
  closeModal();
  render();
}

function render() {
  document.querySelectorAll(".exp-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.exp === state.exp);
  });
  renderScreen();
  renderRationale();
}

document.querySelectorAll(".exp-tab").forEach((tab) => {
  tab.onclick = () => {
    stopTimer();
    state.exp = tab.dataset.exp;
    state.step = 0;
    state.taps = 0;
    closeModal();
    render();
  };
});

document.getElementById("resetBtn").onclick = resetCurrentFlow;

render();
