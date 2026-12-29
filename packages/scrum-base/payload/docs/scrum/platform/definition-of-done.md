# Definition of Done (DOD)

> Exit criteria for each stage of the Product Lifecycle Organization.
> A work item **does not advance** to the next workflow stage until its DOD is met or a documented exception is approved.

Use these checklists for human review and AI agent self-verification. Items map to artifact fields defined in agent files under `.cadence/roles/`.

---

## Research {#research}

**Applies to:** Research tasks from PO Researcher  
**Workflow gate:** Meeting → Research complete → Handoff to PO

### Required

- [ ] Scope and out-of-scope are stated
- [ ] Research questions from the brief are addressed or explicitly marked unanswered
- [ ] Findings separate **facts**, **inferences**, and **assumptions**
- [ ] Sources are cited (links, documents, interviews)
- [ ] Confidence level is stated (High / Medium / Low)
- [ ] Opportunities and risks are listed with impact indication
- [ ] Recommendations include "so what" for Product Owner
- [ ] **Handoff to PO** section lists decisions needed next
- [ ] Primary artifact is a **Research Report** (Opportunity / Competitor / Technical notes attached or linked as applicable)

### Optional (include when relevant)

- [ ] Counter-evidence or alternative interpretations noted
- [ ] Follow-up research or spike candidates identified

**Responsible agent:** PO Researcher  
**Approver:** Product Owner (accepts or requests delta research)

---

## Product Assessment {#product-assessment}

**Applies to:** Product Owner output when evaluating research or ideas  
**Workflow gate:** Research → Backlog classification

### Required

- [ ] Sources reviewed are listed
- [ ] Recommendation is one of: Spike / Epic / Story / Reject / Defer
- [ ] Classification rationale explains why other types were not chosen
- [ ] Business value and strategic fit are addressed
- [ ] Risks and assumptions are documented
- [ ] Suggested next step names the agent or workflow (e.g., Spike Coordinator, defer to Icebox)
- [ ] Confidence level is stated

**Responsible agent:** Product Owner  
**Approver:** Product Owner (human product owner may override)

---

## Spike Proposal {#spike-proposal}

**Applies to:** New spike before execution starts  
**Workflow gate:** PO approval → Spike In Progress

### Required

- [ ] PO classified item as Spike (or override documented)
- [ ] Spike Proposal uses the standard template of the Spike Coordinator
- [ ] **Initiated By** and **The Idea** are complete
- [ ] **Taken As** defines Reasonable / Needs Review / Reject for this spike
- [ ] **Open Questions** are specific and testable
- [ ] **Time box** is set in Investigation Objectives
- [ ] **Investigation Objectives** include success signals and deliverables
- [ ] Expected value and ROI are stated (qualitative acceptable)

**Responsible agent:** Spike Coordinator  
**Approver:** Product Owner

---

## Spike {#spike}

**Applies to:** Completed spike investigation  
**Workflow gate:** Spike → Epic (or Reject / follow-up spike)

### Required

- [ ] Time box was respected or overrun is explained
- [ ] All Investigation Objectives deliverables are attached or linked
- [ ] Each open question has an **answer** or **still-unknown** with reason
- [ ] **Spike Outcome** is set: Reasonable / Needs Review / Reject
- [ ] Outcome is supported by evidence (not opinion alone)
- [ ] **Suggested Next Step** is updated (e.g., create Epic, second spike, reject)
- [ ] PO reassessment is triggered (Product Assessment or comment)

### Spike promotion closure

After **promote-spikes** promotes or resyncs epics/stories, set spike status to **Complete** when learning is fully transferred and nothing remains on the spike task. Epic build-out, fixture runs, and merge-to-`main` validation are **story/epic** work — not spike deliverables.

### Outcome meanings

| Outcome | Meaning | Typical next step |
|---------|---------|-----------------|
| **Reasonable** | Evidence supports proceeding | Epic draft or Story if scope is small |
| **Needs Review** | Ambiguous or partial learning | PO decision with stated options |
| **Reject** | Idea invalidated or not worth pursuing | Icebox with audit trail |

**Responsible agent:** Spike executor (human or agent) + Spike Coordinator for final classification  
**Approver:** Product Owner

---

## Epic {#epic}

**Applies to:** Epics in backlog  
**Workflow gate:** Epic → Story refinement

### Required

- [ ] Outcome statement describes user/business value when epic is done
- [ ] Scope boundaries and non-goals are stated
- [ ] Link to source spike or research (traceability)
- [ ] Success metrics or acceptance themes defined at epic level
- [ ] Dependencies and sequencing notes captured
- [ ] No critical unknowns remain unaddressed (spike first if they do)
- [ ] PO priority and business value recorded
- [ ] Architecture review completed or explicitly waived with reason

**Responsible agent:** Backlog Curator (+ Architect when technical scope is non-trivial)  
**Approver:** Product Owner

---

## Story Ready {#story-ready}

**Applies to:** Stories before delivery admission  
**Workflow gate:** Epics → Stories → admitted delivery work

### Required (INVEST-aligned)

- [ ] **Independent** — can be delivered without unresolved blockers
- [ ] **Negotiable** — scope is clear but not over-specified
- [ ] **Valuable** — user or business value is explicit
- [ ] **Estimable** — team can size it (story points or equivalent)
- [ ] **Small** — fits one bounded delivery increment (split if not)
- [ ] **Testable** — acceptance criteria are defined and verifiable

### Acceptance criteria

- [ ] At least one **Given / When / Then** or checklist-style criterion per major behavior
- [ ] Edge cases and error paths referenced or linked to Edge Case Reviewer notes
- [ ] Epic Link (parent epic) set when applicable
- [ ] Dev-authored evidence/comment identifies shared-core deliverables and paths when required by Stage 1; the Story body links it and retains the agreed delivery obligation
- [ ] At least one AC requires merge to repo `main` (Stage 1)
- [ ] Definition of Ready confirmed by Product Owner

**Responsible agent:** Product Owner  
**Approver:** Product Owner (+ team acknowledgment for delivery commitment)

---

## Stage 1 Story — Platform Deliverable {#stage-1-story}

**Applies to:** Stories in Stage 1 (GitHub orchestration layer) before delivery admission  
**Workflow gate:** Additional check on top of [Story Ready](#story-ready)

### Required

- [ ] Linked Dev-authored evidence/comment lists shared-core paths to create or update; PO does not author the internal path inventory or duplicate it in the Story body
- [ ] Deliverable type is one of: skill (`SKILL.md`), rule (`.md`), workflow doc, agent role/config, or process doc
- [ ] At least one acceptance criterion requires changes merged to `{tracker.repository}` `{default_branch}`
- [ ] Fixture verification (GitHub issue run) is an AC, not the sole story purpose
- [ ] Story name describes **capability** (`Researcher skill — …`), not **operation** (`Run PO Researcher on …`)

### Anti-patterns (reject or reframe)

- Story whose only done-state is a GitHub comment or artifact with no repo change
- Spike investigation steps promoted to stories without platform deliverables
- Ad-hoc prompt instructions in comments instead of a skill

**Reference model:** [Promote Spikes](../../../skills/flows/promote-spikes/SKILL.md)\
**Responsible agent:** Product Owner  
**Approver:** Product Owner

---

## Task {#task}

**Applies to:** Implementation tasks under a story  
**Workflow gate:** Task complete within its admitted delivery scope

For the `Dev:` child produced by Technical Breakdown, the
[Dev Task contract](../../../skills/senior-developer/delivery-dev-subtasks-update/ticket.md)
applies: Dev Task completion follows the verified draft-PR handoff in Ship,
without a merge or separate technical-review prerequisite. The generic task
checklist below applies to other task types. Parent closure remains separate.

### Required

- [ ] Task maps to a parent story
- [ ] Description states what will change
- [ ] Owner assigned (person or agent role)
- [ ] Dependencies identified
- [ ] Done means: code/config change merged or artifact delivered per task type
- [ ] No known blockers (or Blocked status with reason)

**Responsible agent:** Implementation Planner / Development agents  
**Approver:** Technical Reviewer (when code is involved) or story owner

---

## Story Implementation Complete {#story-implementation-complete}

**Applies to:** Stories before QA handoff  
**Workflow gate:** Implementation → QA (`implementation-to-qa`)

This is a later QA-handoff gate, not the completion gate for
Development to draft PR. Ship reports its
own verification and handoff outcome without claiming this whole-story gate,
merging changes or setting the parent Done.

### Required

- [ ] All tasks for the story are complete or explicitly descoped with PO approval
- [ ] Acceptance criteria implemented or deviations documented and approved
- [ ] **Stage 1:** all Platform deliverables merged to the shared core on `main`
- [ ] Code review / technical review complete (when applicable)
- [ ] Unit/integration tests added or updated for changed behavior
- [ ] No known P0/P1 defects open against this story
- [ ] Feature flags or config documented if used
- [ ] **Definition of Done Met** flag/checkbox set on story artifact
- [ ] Demo or verification notes available for QA

### Standard engineering criteria (adjust per project)

- [ ] Builds successfully; lint/static checks pass
- [ ] Migrations or breaking changes documented
- [ ] Security-sensitive changes flagged for review

**Responsible agent:** Development agents  
**Approver:** Technical Reviewer + PO (for scope deviations)

---

## QA Sign-Off {#qa-sign-off}

**Applies to:** Stories at `Delivery / Evaluation`  
**Workflow gate:** QA → Release (`qa-to-release`)

### Required

- [ ] Test cases exist covering acceptance criteria
- [ ] Happy path verified
- [ ] Agreed edge cases tested (Edge Case Reviewer input applied)
- [ ] Regression scope executed or Regression Reviewer waiver documented
- [ ] Defects logged with severity; no open Critical/High without PO waiver
- [ ] **QA Status** set to Passed or Signed Off
- [ ] QA summary artifact links evidence (test run, screenshots, notes)

### Fail path

If QA fails: story returns to In Development; defects linked; re-entry requires Story Implementation DOD again for affected areas.

**Responsible agent:** QA  
**Approver:** QA (+ PO for waivers)

---

## Release {#release}

**Applies to:** Release packages  
**Workflow gate:** Ship to production / customer

### Required

- [ ] All in-scope stories have QA sign-off
- [ ] Release notes drafted (user-facing and internal)
- [ ] Version / Release Version identified
- [ ] Rollback plan documented for non-trivial changes
- [ ] Documentation Assistant updated user/docs artifacts (or ticket filed)
- [ ] Known issues listed with severity
- [ ] **Release Readiness** set to Ready
- [ ] Stakeholder communication plan executed or scheduled
- [ ] Post-release monitoring hooks defined (metrics, alerts, smoke tests)

### Post-release

- [ ] Release marked Shipped with date
- [ ] Process or ops follow-ups captured in Operations list if needed

**Responsible agent:** Release Manager  
**Approver:** Release Manager (+ PO for scope; CTO for high-risk releases when applicable)

---

## Global DOD Principles

1. **Evidence over assertion** — Done means verifiable, not assumed.
2. **Traceability** — Link upstream (research, spike, epic) and downstream (tasks, tests, release).
3. **Explicit waivers** — Skipping a criterion requires approver name, reason, and follow-up ticket.
4. **Right-sized rigor** — Small stories may use lighter checklists; platform or compliance work uses full gates.
5. **Agent alignment** — Criteria map to fields in agent artifact templates; do not invent parallel definitions in trackers.

## Quick Reference Matrix

| Work item | DOD section | Primary approver |
|-----------|---------------|------------------|
| Research Report | [Research](#research) | Product Owner |
| Product Assessment | [Product Assessment](#product-assessment) | Product Owner |
| Spike (draft) | [Spike Proposal](#spike-proposal) | Product Owner |
| Spike (done) | [Spike](#spike) | Product Owner |
| Epic | [Epic](#epic) | Backlog Curator |
| Story (ready) | [Story Ready](#story-ready) + [Stage 1 Story](#stage-1-story) | Backlog Curator |
| Task | [Task](#task) | Dev / Reviewer |
| Story (built) | [Story Implementation](#story-implementation-complete) | Technical Reviewer |
| Story (tested) | [QA Sign-Off](#qa-sign-off) | QA |
| Release | [Release](#release) | Release Manager |

## Related Documentation

- [Process overview](../policy.md)
- [Product Owner](../../../agents/product-owner/interface.md)
- Spike Coordinator
