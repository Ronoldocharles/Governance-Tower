We already have an AI Governance V1 prototype built using Adaptive Workspace foundation and Wave labels.
Now add a missing key screen for “Tide (Review Cycle)” and wire it into the existing prototype.

DO NOT regenerate existing screens. Only ADD the following:
1) A new desktop frame for Tide Review (Weekly Review Cycle control center)
2) Navigation updates (left nav active item + route)
3) Prototype connections between Dashboard → Tide Review → Tide Pack

--------------------------------------------
A) CREATE NEW SCREEN (DESKTOP 1440)
Create a new frame named:
GOV-V1-17A Tide Review (Weekly Review Cycle)

Place it on the same page as other desktop screens (03_Screens_Desktop) and align to existing grid/shell.

Use existing global shell:
- Left Nav
- Top Command Bar (with Tide selector)
- Right Inspector panel “Foam (Copilot)”

Screen Title:
“Tide Review (Weekly)” 
Subtitle:
“Governance readiness checkpoint before leadership review”

--------------------------------------------
B) SCREEN CONTENT (WHAT MUST BE ON THIS TIDE REVIEW SCREEN)

SECTION 1 — Tide Summary (top KPIs)
Create KPI cards similar to dashboard:
- Current Tide: Week 21 (or “This Week”)
- Total Initiatives
- At Risk
- Active Buoys
- Breakers Pending
- Confirm/Correct Pending
- Evidence Gaps

Add a small line:
“Data freshness last updated: 2 hrs ago”

SECTION 2 — Review Readiness Board (center)
Create a readiness board/table with 3 readiness states:
- Ready ✅
- Partial ⚠️
- Not Ready ❌

Each row = an initiative.
Columns:
- Initiative name (clickable)
- Capability chip (EMS/ECO/Omni/DAAI)
- Box chip (Box 1–4)
- Readiness status (Ready/Partial/Not Ready)
- Blocking reason (e.g., “2 confirmations pending”, “Missing evidence”, “Transcript unavailable”)
- Primary CTA (Resolve / View)

Include at least 8 sample initiatives with mixed readiness.

SECTION 3 — “Actions Required Before Tide” (right of board or below)
Create a compact summary module listing:
- Confirm/Correct tasks pending (count + “Open tasks” button)
- Buoys unresolved (count + “Open Buoys” button)
- Missing evidence (count + “Open Evidence gaps”)
- Breakers pending approval (count + “Open Breakers queue”)

SECTION 4 — Breakers Queue (pre-review)
Create a list of top 3 Breakers:
- Decision question
- Status (Recommended / PMO Approved / Ready for Leadership)
- Impact (time/cost/risk)
- CTA: “Open Breaker”

SECTION 5 — Generate Tide Pack (bottom sticky action bar)
Add primary CTA buttons:
- Primary: “Generate Tide Pack”
- Secondary: “Open Tide Pack”
- Tertiary: “Export Tide Pack (PDF)”

When “Generate Tide Pack” is clicked, show a loading state (“Compiling Tide Pack…”) then route to Tide Pack viewer screen already in prototype.

--------------------------------------------
C) RIGHT INSPECTOR (FOAM COPILOT) ON TIDE SCREEN
In the Foam panel show:
- “Foam Summary for this Tide” (3 bullets)
- “Top risk themes” (2–3)
- “Readiness blockers” (top 2)
- “Suggested actions” (buttons)
Add an explainability link:
“Why is an initiative Not Ready?” → opens tooltip or small panel.

--------------------------------------------
D) LEFT NAV UPDATE (NO REBUILD, ONLY ADD IF MISSING)
Ensure left nav has an item:
“Tide Reviews (Tide Pack)”
If already present, ensure it highlights/activates correctly when on GOV-V1-17A.

--------------------------------------------
E) PROTOTYPE WIRING (CLICKABLE CONNECTIONS)
Add prototype links:
1) Dashboard (PMO) GOV-V1-02
   - Add a CTA/button “Open Tide Review” if not present.
   - Clicking goes to GOV-V1-17A.

2) From GOV-V1-17A:
   - Clicking an initiative row goes to GOV-V1-06 Workspace Overview.
   - Clicking “Open tasks” goes to Confirm/Correct screen (Owner or PMO version depending on role).
   - Clicking “Open Buoys” goes to GOV-V1-15 Buoys (Portfolio).
   - Clicking “Open Breakers queue” goes to GOV-V1-16 Breakers list.
   - Clicking “Generate Tide Pack” goes to GOV-V1-19 Tide Pack viewer (after brief loading overlay).
   - Clicking “Open Tide Pack” goes directly to GOV-V1-19.
   - Clicking “Export Tide Pack (PDF)” opens an export modal (mock) then success toast.

3) Leadership dashboard GOV-V1-03:
   - Add a CTA “Tide Review” that routes to GOV-V1-17A (Leadership variant view: simpler, mostly read-only).

--------------------------------------------
F) STATES TO INCLUDE ON TIDE REVIEW SCREEN
Add at least one visible example each:
- Not Ready because “Transcript unavailable” (shows fallback badge “Manual required”)
- Partial because “Evidence gap”
- Ready initiative with all green checks
- A toast on successful Tide Pack generation

--------------------------------------------
G) COPY RULES
Keep Wave terms visible but paired where helpful:
- “Buoys (Risks & Alerts)”
- “Breakers (Decisions Needed)”
- “Tide Pack (Review Report)”
Use executive-friendly language; avoid technical jargon.

--------------------------------------------
H) NAMING & CONSISTENCY
- Use same typography and spacing as existing prototype
- Name layers cleanly
- Use component instances where possible
- Do NOT duplicate existing screens; only add GOV-V1-17A and minimal deltas to existing nav/CTAs.
