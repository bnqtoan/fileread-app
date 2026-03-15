# Command Reference

## `/auto init`
Initialize or update product-core and state database. **ALWAYS prompts for review.**

**Steps:**
1. Run `.claude/scripts/auto-db.sh init` (create/migrate DB)
2. Show current product-core summary:
   ```
   ## Product Core Status

   ### Personas (specs/product-core/personas.md)
   - Creator: Course author, wants to build & sell courses
   - Learner: Student, wants to learn and track progress
   - Admin: Platform owner, wants minimal involvement

   → Review and update? (y/n)
   ```
3. For each file, ask: "Is this still accurate? Update? (y/n/skip)"
4. Show goals.md sprint status:
   ```
   ### Current Sprint Goals
   | # | Goal | Module | Status |
   | G1 | Learners can purchase | commerce | 🟡 |

   → Update sprint goals? (y/n)
   ```
5. If `--skip-review` flag, skip prompts

**Flags:**
- `--db` — Database only, no review
- `--skip-review` — Init without prompts
- `--personas` — Review personas only
- `--goals` — Review goals only
- `--all` — Force review all files

**Interactive Flow:**
```
/auto init

1. Database: ✓ Initialized (4 tables)

2. Product Core Review:
   - personas.md: Creator, Learner, Admin defined
     → Still accurate? [y/n/edit]:

   - principles.md: 7 principles defined
     → Still accurate? [y/n/edit]:

   - goals.md: Sprint 2026-W11, 3 goals
     → Update sprint? [y/n/edit]:

3. Ready. Run `/auto status` to see dashboard.
```

**Next:** `/auto status`

---

## `/auto spec <module> ["description"]`
Create full design package via product-designer agent.

**Steps:**
1. Delegate to product-designer agent
2. If vague (<3 sentences) → ask clarifying questions
3. Execute 7-phase workflow:
   - ANALYZE → STORY MAP → SCREEN DESIGN → ADD TEST IDS → E2E TESTS → VALIDATION → APPROVAL
4. Outputs:
   - `specs/modules/{module}.spec.md`
   - `docs/product/story-maps/{module}.md`
   - `docs/product/04-screens/{screen}.md`
   - `tests/e2e/{module}.spec.ts`

**Quality Gates:**
- Stories: INVEST + ≥2 AC
- Screens: ASCII wireframe (not placeholder)
- States: loading, empty, error, success
- TestIDs: all interactions
- Coverage: AC → test

**Next:** `/auto test {module}`

---

## `/auto design <screen>`
Design single screen with UX audit.

**Steps:**
1. Delegate to product-designer (screen only)
2. Generate: wireframe, states, interactions, breakpoints, a11y
3. Run UX self-audit
4. Output: `docs/product/04-screens/{screen}.md`

**Next:** Add to module spec, then `/auto test`

---

## `/auto test <module>`
Generate tests from spec (RED phase).

**Steps:**
1. Read `specs/modules/{module}.spec.md`
2. Delegate to test-writer agent
3. Create `tests/{module}.test.ts` and/or `tests/e2e/{module}*.spec.ts`
4. Run tests — verify FAIL (RED)

**Next:** `/auto implement {module}`

---

## `/auto implement <slice|module>`
Implement until tests pass (GREEN phase).

**Steps:**
1. **DB Registration (REQUIRED FIRST):**
   - Run: `.claude/scripts/auto-db.sh get-active-slice`
   - If no active slice OR different slice:
     - Find spec: `specs/slices/{name}.md` or `specs/modules/{name}.spec.md`
     - Register: `.claude/scripts/auto-db.sh start-slice {name}`
2. **Show Plan Summary:**
   ```
   ## Implementation Plan: {slice}

   Screens: {list from spec}
   APIs: {existing vs needed}
   Tests: {count from spec}

   → Proceed? [y/edit/cancel]
   ```
3. **Wait for user confirmation** before any agent spawn
4. Verify tests exist and FAIL (RED)
5. Delegate to backend/frontend developers
6. Run tests iteratively until GREEN
7. Generate traceability report

**WRONG:** Read spec → start implementing (no confirmation)
**RIGHT:** Register in DB → show plan → confirm → implement

**Next:** `/auto review {module}`

---

## `/auto review <module>`
Full review cycle.

**Steps:**
1. Delegate to code-reviewer
2. Check spec alignment
3. Run test-quality-guard
4. Check type errors
5. Output: Review report with score

**Next:** Merge PR, `/auto backlog done {id}`

---

## `/auto status`
Show project dashboard from state database.

**Queries:**
```sql
SELECT name, status, branch FROM features ORDER BY priority DESC;
SELECT f.name, s.agent FROM sessions s JOIN features f ON s.feature_id = f.id WHERE s.status = 'active';
```

**Shows:**
- Features by status
- Active sessions
- Spec coverage (module vs specs)
- Opportunities (unreviewed)
- Suggested next steps

---

## `/auto adopt <module>`
Transition legacy module to spec-driven (brownfield).

**Steps:**
1. Create spec from existing code
2. Generate tests for existing behavior
3. Verify tests PASS (documenting current behavior)
4. Module now under spec governance

**Next:** Use `/auto spec {module} "new feature"` for additions

---

## `/auto daily`
Generate daily summary.

**Steps:**
1. Check git log for today
2. Check TaskList completed/pending
3. Check test results
4. List blockers/escalations

---

## `/auto run`
Autonomous supervisor session with QMD-enhanced decision making.

**Phase 0: Load Context (QMD)**
```bash
# Fast keyword search - load decision rules
qmd search "decision rules" --collection vibery-product-core

# Load sprint goals
Read specs/product-core/goals.md

# Cache for session - no re-queries needed
```

**Phase 1: Startup Dashboard**
```
## 🎯 Autonomous Session

### P0 - Critical
| # | Type | Item | DoD |
|---|------|------|-----|
| 1 | 🐛 | Fix checkout crash | test passes |

### P1 - Sprint Goals (from goals.md)
| # | Type | Module | Status |
|---|------|--------|--------|
| 2 | 📦 | courses | 🟡 |
| 3 | 📦 | commerce | 🟡 |

→ Select (number) or "auto" for P0-first:
```

**Phase 2: DoD Confirmation**
```
## Module: courses

### Definition of Done
| Check | Command | Status |
|-------|---------|--------|
| Spec | test -f specs/modules/courses.spec.md | ❓ |
| API | curl -sf localhost:3000/api/courses | ❓ |
| Tests | bun test tests/courses.test.ts | ❓ |
| Types | bun run typecheck | ❓ |

→ Confirm DoD? [y/edit]
```

**Phase 3: Validation Loop**
1. Run EACH DoD command
2. Show: ✅ PASS or ❌ FAIL + snippet
3. ALL pass → go to Phase 4
4. ANY fail → spawn agent to fix (don't ask for obvious fixes)

**Phase 4: Principle Validation (NEW)**
Before MODULE_DONE:
1. Check UI completeness: All CRUD → UI actions?
2. Check mobile-first: Touch targets OK?
3. If gaps → fix autonomously (spec approved = action approved)
4. Log decisions to `specs/decisions/`

**Phase 5: Traceability Report (MANDATORY)**
Before SLICE_DONE:
1. Generate `specs/reports/{slice}-traceability.md`
2. Build matrix: User Story → Screen → E2E Test (with file:line)
3. Rate each E2E test: ✅ meaningful / ⚠️ shallow / ❌ useless
4. Create manual testing checklist
5. **Quality Gate:** ≥80% meaningful tests, 100% user stories covered

**Phase 6: Completion**
```
SLICE_DONE → show traceability summary, ask for next slice
SPRINT_COMPLETE → all slices done with reports
<promise>SPRINT_COMPLETE</promise>
```

**Autonomous Decisions:**
- Missing UI action for spec'd CRUD → implement (don't ask)
- Failing test with obvious fix → fix (don't ask)
- Ambiguous spec conflict → ask human
- Breaking API change → ask human

**With Ralph-Loop:**
```
/ralph-loop "/auto run" --max-iterations 20 --completion-promise "SPRINT_COMPLETE"
```

---

## `/auto resume`
Resume from previous session.

**Steps:**
1. Query `sessions` table for last active
2. Load `context_snapshot` JSON
3. Continue from checkpoint

---

## `/auto backlog`
Manage feature backlog.

```
/auto backlog                  # List all
/auto backlog add "name" [pri] # Add feature
/auto backlog claim <id>       # Claim for work
/auto backlog done <id>        # Mark complete
```

---

## `/auto opportunity`
Record business opportunity.

**Steps:**
1. Add to `opportunities` table
2. Append to `specs/product-core/opportunities.md`
3. Human reviews in weekly `/auto status`

---

## `/auto cleanup`
Clean up stale state.

**Steps:**
1. Mark abandoned sessions as `failed`
2. Reset stuck features
3. Dedupe opportunities

---

## `/auto slice <name> ["description"]`
Design a value slice — end-to-end user journey across modules.

**Steps:**
1. If slice exists → read `specs/slices/{name}.md`
2. If new → prompt for:
   - User journey (one sentence)
   - Primary persona
   - Modules involved
3. Generate mermaid flow diagram (sequence + dependency)
4. List screens needed with routes
5. List API endpoints (existing vs missing)
6. Write Gherkin acceptance criteria
7. Save to `specs/slices/{name}.md`

**Output:**
```
specs/slices/{name}.md with:
- Flow diagram (mermaid)
- Module dependencies (mermaid)
- Screens table
- API table
- Gherkin AC
- Implementation checklist
```

**Example:**
```
/auto slice buy-course "Learner discovers, purchases, and accesses course"
```

---

## `/auto slices`
List all value slices with status.

**Output:**
```
| Slice | Status | Screens | Progress |
|-------|--------|---------|----------|
| buy-course | in-progress | 6 | 20% |
| membership | backlog | 4 | 0% |
```

---

## `/auto slices suggest`
AI suggests value slices based on business model, personas, and product-core.

**Steps:**
1. Read `specs/product-core/personas.md` → user types, goals, pains
2. Read `specs/product-core/goals.md` → business priorities
3. Read `specs/product-core/constraints.md` → tech/market limits
4. Analyze existing modules in `src/modules/`
5. Generate slice suggestions with:
   - Name + one-line journey
   - Primary persona
   - Revenue impact (creator money?)
   - Modules involved
   - Priority recommendation

**Output:**
```
## Suggested Value Slices

Based on personas + business model:

| # | Slice | Journey | Persona | Revenue | Priority |
|---|-------|---------|---------|---------|----------|
| 1 | buy-course | Learner purchases course | Learner | Direct | P0 |
| 2 | membership | Learner subscribes to tier | Learner | Recurring | P0 |
| 3 | course-create | Creator builds course | Creator | Enables P0 | P1 |
| 4 | referral | User invites friend | Both | Growth | P2 |

→ Pick a slice to design: [number]
```

---

## `/auto slice from-story "<observation>"`
Convert user observation, story, or tracking insight into a value slice.

**Input formats:**
- User story: "As a learner, I want to preview lessons before buying"
- Observation: "Users drop off at checkout when no payment options shown"
- Tracking: "80% of users view course but don't enroll"
- Feature request: "Need affiliate/referral system"

**Steps:**
1. Parse observation → identify user, action, pain/goal
2. Match to persona from `specs/product-core/personas.md`
3. Identify modules involved
4. Generate slice draft with:
   - Journey from observation
   - Acceptance criteria addressing the pain
   - Screens needed
5. Ask: "Save as slice? [y/edit/discard]"

**Example:**
```
/auto slice from-story "Users abandon checkout when they see only bank transfer"

→ Analyzing observation...

## Slice Draft: Multi-Payment Checkout

**Observation:** Users abandon checkout when only bank transfer shown
**Root cause:** Limited payment options
**Journey:** Learner selects preferred payment method at checkout

**Persona:** Learner (wants frictionless purchase)
**Modules:** commerce, payments

**Acceptance Criteria:**
- Given I'm at checkout
- When I view payment options
- Then I see: Bank Transfer, MoMo, Card (future)
- And I can select my preferred method

**Screens:**
| Screen | Change |
|--------|--------|
| Checkout | Add payment method selector |

→ Save as slice "multi-payment"? [y/edit/discard]
```

---

## `/auto trace <slice>`
Generate traceability report for a completed slice.

**Steps:**
1. Read `specs/slices/{slice}.md` → extract user stories
2. Read `tests/e2e/{slice}*.spec.ts` → extract test names + line numbers
3. For each test:
   - Generate summary (what user action/outcome this validates)
   - Rate quality: ✅ meaningful / ⚠️ shallow / ❌ useless
4. Build matrix: US → Screen → E2E test
5. Generate manual testing checklist
6. Output: `specs/reports/{slice}-traceability.md`

**Quality Criteria:**
- ✅ **Meaningful:** asserts business outcome (DB state, access control, data correctness)
- ⚠️ **Shallow:** only checks visibility/navigation, no state verification
- ❌ **Useless:** always passes, mocked, or expect(x || true) patterns

**Output:**
```
## Traceability: {slice}

| User Story | Screen | E2E Test | Quality |
|------------|--------|----------|---------|
| US-1 | Course List | `buy-course.spec.ts:125` | ✅ |

Summary: 22/26 meaningful (85%)
Manual tests: 5 scenarios ready

→ Report saved to specs/reports/{slice}-traceability.md
```

**Next:** Manual testing, then merge

---

## `/auto prd <path> [--init]`
Import PRD file and bootstrap/extend autonomous workflow.

**Purpose:**
Convert external PRD (markdown) into actionable specs, slices, and product-core.

**Step 1: Detect State**
```
specs/product-core/ exists? → BROWNFIELD
No product-core?            → GREENFIELD
```

**Step 2: Onboarding Interview (REQUIRED)**

Always ask these questions regardless of green/brownfield:

```
## PRD Import: {filename}

### 1. Tech Stack (required for code generation)
- Runtime: [bun/node/deno]
- Backend: [hono/express/fastify/none]
- Frontend: [react/vue/svelte/none]
- Database: [postgres/sqlite/mysql/none]
- ORM: [drizzle/prisma/none]

### 2. Personas (from PRD or define)
Detected: {list from PRD}
→ Confirm or edit? [y/edit]

### 3. Constraints (required for decisions)
- Payment region: [vietnam/global/none]
- Auth method: [email/oauth/both]
- Hosting: [cloudflare/vercel/self-hosted]

### 4. Principles (decision rules)
Use defaults or customize?
- [ ] Mobile-first
- [ ] WYSIWYG (preview = production)
- [ ] JIT complexity (simple first)
→ [defaults/customize]

### 5. First Slice
PRD features → {n} slices detected:
| # | Slice | Journey | Priority |
|---|-------|---------|----------|
| 1 | {name} | {desc} | P0 |

→ Start with which slice? [number]
```

**Step 3: Generate Artifacts**

GREENFIELD:
```
specs/
├── product-core/
│   ├── goals.md        ← from PRD vision
│   ├── personas.md     ← from interview
│   ├── principles.md   ← from interview
│   ├── constraints.md  ← from interview
│   └── glossary.md     ← from PRD terms
├── slices/
│   └── {slice}.md      ← from PRD features
└── product-state.db    ← initialized
```

BROWNFIELD:
```
- Diff PRD vs existing product-core
- Generate NEW slices only
- Flag conflicts for review
```

**Step 4: Handoff**
```
✅ Product-core: 5 files
✅ Slices: 3 generated
✅ Database: initialized

→ Run `/auto run` to start implementation?
```

**Flags:**
- `--init` — Force greenfield mode (reset existing)
- `--dry-run` — Show what would be generated, don't write
- `--skip-interview` — Use defaults (for CI/automation)

**Examples:**
```bash
# New project from PRD
/auto prd docs/prd/my-saas.md

# Add features to existing project
/auto prd docs/prd/referral-feature.md

# Preview without writing
/auto prd docs/prd/idea.md --dry-run
```

**Next:** `/auto style` (if frontend) or `/auto run`

---

## `/auto style [--refs <urls|paths>]`
Brainstorm or revamp UI style with design system generation.

**Purpose:**
Generate design system from references, preferences, or existing UI audit.

**Step 1: Detect Mode**
```
Has ui/ or src/components/? → REVAMP (audit current, suggest new)
No UI code?                 → NEW (brainstorm from scratch)
```

**Step 2: Auto-Load Context**
```
Reading specs/product-core/personas.md...
Reading specs/product-core/constraints.md...

## Detected Context
- Industry: EdTech
- Market: Vietnam
- Personas: Learner (student), Creator (instructor), Admin
- Primary user: Learner (60% traffic estimate)
- Age range: 18-35 (inferred from EdTech)
- Device: Mobile-first (Vietnam market)

→ Confirm or override? [y/edit]
```

**Step 3: Gather Input**
```
## Style Brainstorm

### References (optional)
- URLs: [paste competitor/inspiration links]
- Screenshots: [drag files or paths]
→ Analyzing with vision API...

### Target (from product-core + override)
- Primary audience: Learner (young adult, mobile)
- Secondary: Creator (professional, desktop)
- Mood preference: [friendly/professional/minimal]

### Mood
- [ ] Minimal/Clean — whitespace, subtle shadows
- [ ] Bold/Modern — strong colors, geometric
- [ ] Playful/Friendly — rounded, colorful
- [ ] Professional/Corporate — structured, neutral
- [ ] Editorial/Elegant — typography-focused, refined
- [ ] Custom — describe or provide refs

### Existing Brand
- Logo: [path or skip]
- Colors: [hex values or skip]
- Fonts: [names or skip]
```

**Step 4: Generate Options (3 directions)**

Uses `ui-ux-pro-max` catalog + `ai-multimodal` for ref analysis.
Tailored to detected audience (age, device, cultural context).

```
## Style Option A: "Clean Minimal"

Palette:
- Primary: #0F172A (slate-900)
- Accent: #3B82F6 (blue-500)
- Background: #FAFAFA
- Text: #1E293B

Typography:
- Headings: Inter (600)
- Body: Inter (400)
- Mono: JetBrains Mono

Components:
- Borders: 1px solid, radius-md (6px)
- Shadows: shadow-sm (subtle)
- Buttons: solid primary, ghost secondary

Moodboard: [description + reference collage]

---
## Style Option B: "Bold Modern"
...

## Style Option C: "Editorial Refined"
...

→ Select option: [A/B/C/remix]
```

**Step 4: Output**
```
specs/product-core/design-system.md  ← Full system doc
ui/tailwind.config.ts                ← Theme tokens (optional)
ui/src/styles/theme.css              ← CSS variables (optional)
```

**Step 5: Integration**
- Product-designer reads `design-system.md` for screen specs
- Frontend-developer applies tokens to components
- Code-reviewer checks style consistency

**Flags:**
- `--refs <urls|paths>` — Reference images/URLs to analyze
- `--audit` — Audit current UI first, then suggest improvements
- `--output tailwind` — Generate Tailwind config
- `--output css` — Generate CSS variables

**Examples:**
```bash
# Revamp with references
/auto style --refs "https://linear.app" "https://vercel.com"

# New project brainstorm
/auto style --refs ./refs/competitor.png

# Audit current + suggest
/auto style --audit
```

**Next:** `/auto run` or `/auto prd`

---

## `/auto audit [slice|all]`
Business analysis audit — detect conflicts, missing edge cases, and orphan states across slices.

**Purpose:**
Cross-slice validation for:
- Entity conflicts (same field, different rules)
- Missing edge cases (error paths not covered)
- Orphan states (defined but never reached)
- Rule contradictions

**Steps:**
1. Read all `specs/slices/*.md` (exclude TEMPLATE)
2. Extract entities, rules, and state transitions
3. Build entity-rule matrix
4. Detect anomalies:
   - **Conflicts:** "User.status: active|pending (buy-course) vs active|banned (membership)"
   - **Missing:** "No AC for payment failure → rollback"
   - **Orphan:** "State 'draft' defined but no transition reaches it"
5. Output: `specs/reports/ba-audit-{date}.md`

**Flags:**
- `--fix` — Auto-generate missing edge case ACs
- `--verbose` — Include all rules, not just conflicts

**Output Example:**
```markdown
## BA Audit: 2026-03-15

### Slices Analyzed: 3
- buy-course (owned: commerce, courses)
- membership (owned: tiers, commerce)
- staff-content-management (owned: courses)

### Entity-Rule Matrix

| Entity | Field | buy-course | membership | Conflict? |
|--------|-------|------------|------------|-----------|
| User | status | active, pending | active, banned | ⚠️ Diff |
| Order | state | pending, paid, failed | pending, active, cancelled | ⚠️ Diff |

### Conflicts (3)
1. **User.status** — "pending" in buy-course, not in membership
   → Recommendation: Define canonical states in `specs/cross-module-contracts.md`

### Missing Edge Cases (2)
1. **buy-course:** No AC for "payment gateway timeout"
2. **membership:** No AC for "tier downgrade mid-billing"

### Orphan States (1)
1. **Order.state=draft** — defined in commerce spec, no slice uses it

### Summary
- ✅ 12 rules consistent
- ⚠️ 3 conflicts need resolution
- ⚠️ 2 edge cases missing
- ⚠️ 1 orphan state

→ Report: specs/reports/ba-audit-260315.md
```

**Next:** Resolve conflicts in `specs/cross-module-contracts.md`
