
Update the existing AI Governance V1 prototype to use DRAWERS (right-side panels) for Tide Review actions.

Do NOT regenerate existing screens.
Do NOT reference any external files (.md).
Only add:
- Drawer components
- Drawer instances on Tide Review screen
- Prototype links (click paths)
- Minimal UI changes (buttons) to open drawers

--------------------------------------------
A) DRAWER COMPONENTS (Create in 02_Components)
Create 4 right-side drawer components using existing Adaptive Workspace styles:
1) Drawer: Confirm / Correct
2) Drawer: Resolve Buoy
3) Drawer: Add / Review Evidence
4) Drawer: Breaker Decision (Quick View)

Drawer Design Requirements:
- Slides in from the right (overlay on current page)
- Width: ~420–520px (desktop)
- Header: Title + close (X)
- Sticky footer: Primary/Secondary actions
- Tabs inside drawer where relevant
- Use Wave labels (professional + paired where needed)

--------------------------------------------
B) ADD DRAWERS TO TIDE REVIEW SCREEN
Target screen:
GOV-V1-17A – Tide Review (Weekly)

Add these clickable actions in the Readiness table rows:
- Button: Resolve
- Link: View details (initiative name)

When user clicks Resolve (row action), open the drawer:
Drawer instance name:
DRAWER-01 Resolve Initiative – {Initiative Name}

Inside DRAWER-01 include 3 tabs:
1) Confirm / Correct
2) Buoys (Risks & Alerts)
3) Evidence Buoys

Default tab should depend on the blocking reason:
- If blocker is “Confirm pending” → open Confirm/Correct tab
- If blocker is “Buoy unresolved” → open Buoys tab
- If blocker is “Evidence missing” → open Evidence tab
- If blocker is “Transcript unavailable” → open Confirm/Correct tab with “Manual required” banner

--------------------------------------------
C) CONFIRM / CORRECT TAB (Inside DRAWER-01)
Show:
- AI Suggested change (example):
  Confidence 72 → 60
  Status On Track → At Risk
- “Why?” section with 3 drivers + source badges (Jira / Teams / Aha / Manual / Evidence)
- Buttons:
  Primary: Confirm
  Secondary: Correct (opens inline edit fields)
  Tertiary: Reject (adds a note prompt)

Footer actions:
- Confirm → show toast “Update confirmed”
- Correct → show “Save correction” → toast “Correction saved”
- Close drawer returns to Tide Review with readiness updated

--------------------------------------------
D) BUOYS TAB (Inside DRAWER-01)
Show 1–3 buoy cards:
- Severity pill
- Source badge
- Reason (1–2 lines)
- Recommended action
Actions:
- Mark Resolved (opens Drawer-02 Resolve Buoy)
- Request Clarification (opens Drawer-01 Confirm/Correct tab with a question)
- Escalate (opens Drawer-04 Breaker Decision Quick View)

--------------------------------------------
E) EVIDENCE TAB (Inside DRAWER-01)
Show:
- Evidence list (links)
- Evidence gap callout if missing
Actions:
- Add Evidence → opens Drawer-03 Add/Review Evidence
- Mark Evidence Complete → updates readiness in Tide Review

--------------------------------------------
F) DRAWER-02 Resolve Buoy (Quick Resolve)
Title:
Resolve Buoy – {Buoy Name}

Contents:
- Buoy details + source badge + age
- “Resolution notes” textarea (optional)
- Checkbox: “Mitigation in place”
Footer:
Primary: Resolve
Secondary: Cancel

Resolve → toast “Buoy resolved” → closes drawer → returns to Tide Review and updates readiness state.

--------------------------------------------
G) DRAWER-03 Add/Review Evidence
Title:
Evidence Buoys – Add Evidence

Contents:
- Add link field + type dropdown (Approval/Spec/Test/Signoff/Other)
- Optional: “Attach to milestone/decision” dropdown
Footer:
Primary: Save Evidence
Secondary: Cancel

Save → toast “Evidence added” → return to Tide Review → readiness updates.

--------------------------------------------
H) DRAWER-04 Breaker Decision (Quick View)
Title:
Breaker (Decision Needed) – {Initiative Name}

Contents:
- Decision question
- Options (2–3) with impact chips (time/cost/risk)
- Source links
Footer:
Primary: Open Full Breaker
Secondary: Close

Primary action routes to existing screen:
GOV-V1-17 Breaker Detail
(or your breaker detail screen if named differently)

--------------------------------------------
I) PROTOTYPE WIRING (CLICK PATHS)
Add these prototype connections:

From GOV-V1-17A Tide Review:
1) Click Resolve → opens DRAWER-01
2) Click initiative name → goes to GOV-V1-06 Workspace Overview (full page deep dive)
3) Click “Open Buoys” tile → goes to GOV-V1-15 Buoys (Portfolio)
4) Click “Open Breakers queue” tile → goes to GOV-V1-16 Breakers
5) Click “Generate Tide Pack” → shows loading overlay → goes to GOV-V1-19 Tide Pack Viewer

Inside DRAWER-01:
- Confirm / Save correction / Resolve buoy / Save evidence → closes drawer + returns to GOV-V1-17A
- Update readiness row state visually (Not Ready → Partial/Ready)

--------------------------------------------
J) REQUIRED STATES (Make the demo realistic)
On Tide Review screen ensure at least:
- 1 Not Ready initiative due to “Transcript unavailable” (shows “Manual required” banner in drawer)
- 1 Partial initiative due to “Evidence gap”
- 1 Not Ready due to “Confirm pending”
- 1 Ready initiative

--------------------------------------------
K) COPY RULES
Use paired labels:
- Buoys (Risks & Alerts)
- Breakers (Decisions Needed)
- Tide Pack (Review Report)
Keep tone executive-friendly.
