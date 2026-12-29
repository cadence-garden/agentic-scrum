---
instance:
  id: backlog-issue-flow
  type: process
  parent: process-definition.md
---

> **Operators:** start with [Product Flow](../policy.md). This doc covers all branches, loops, and gates.

# Backlog issue flow (canonical)

> **Parent:** [process-definition.md](process-definition.md)  
> **Product phases:** [phases/phase-definition.md](phases/phase-definition.md)  
> **Statuses:** [status-workflow.md](status-workflow.md)  
> **Gates:** [gates-index.md](gates/gates-index.md)

End-to-end path for a product idea from **ideation** through **validation** (`Delivery / Done` or `Delivery / Ready`). Organized as **seven operational stages** nested inside [four product phases](phases/phase-definition.md).

**Principle:** Agents produce artifacts asynchronously; **humans approve** at explicit gates before status advances.

## Product phases ↔ stages

| Product phase | Stages | Doc |
|---------------|--------|-----|
| [Ideation](phases/ideation.md) | 1.1–1.2 (meeting script) | Stakeholder sync, Discovery meeting |
| [Discovery](phases/discovery.md) | 1.3–3 | Meeting intake → refinement → `Delivery / Ready` |
| [Delivery](phases/delivery.md) | 4–6 | Delivery admission → dev planning → PR merge |
| [Validation](phases/validation.md) | 7 | QA → `Delivery / Done` / `Delivery / Ready` |

## Flow at a glance

```mermaid
flowchart TD
  subgraph stage1 [Stage1_DiscoveryIntake]
    DM[DiscoveryMeeting]
    MS[MeetingScript]
    MN[MeetingNotesTask]
    NS[NotesToSpike]
    SP[SpikesCreated]
    DM --> MS --> MN --> NS --> SP
  end

  subgraph stage2 [Stage2_SpikeLifecycle]
    HR1{HumanSpikeReview}
    SA[SpikeApprove]
    ES[EpicsAndStories]
    SP --> HR1
    HR1 -->|approved| SA --> ES
  end

  subgraph stage3 [Stage3_Refinement]
    RF[RefinementMeeting]
    HR2{POReadsComments}
    RFD[ready_for_dev]
    ES -->|ready_for_refinement| RF --> HR2
    HR2 -->|ok| RFD
    HR2 -->|gaps| LOOP[RefinementLoop_TBD]
  end

  subgraph stage4 [Stage4_Admission]
    ADM[DeliveryAdmission]
    IS[admitted]
    RFD --> ADM --> IS
  end

  subgraph stage5 [Stage5_DevPlanning]
    DP[DevPlanningMeeting]
    SUB[SubtasksOnStory]
    IS --> DP --> SUB
  end

  subgraph stage6 [Stage6_Implementation]
    BI[BrewIt]
    DEV[Implement]
    PR[MakePR]
    MERGE[MergeDeploy]
    SUB --> BI --> DEV --> PR --> MERGE
  end

  subgraph stage7 [Stage7_QA]
    QA[QA_TestPlan]
    HR3{QAVerdict}
    COMP[complete]
    RET[returned]
    BUG[BugToDev]
    MERGE --> QA --> HR3
    HR3 -->|pass| COMP
    HR3 -->|fail| BUG --> RET
    RET --> DEV
  end
```

## Stages and sub-stages

| Stage | Name | Product phase | Primary actor | GitHub focus | Target status |
|-------|------|---------------|---------------|---------------|---------------|
| **1** | Discovery & intake | Discovery | Meeting Coordinator + Meeting Action Processor | Meeting Inputs → Spikes | `Meeting Notes / Ready`, then `Spike Refinement / Ready` |
| **1** | Meeting script (1.1–1.2) | Ideation | Human facilitator | — | — |
| **2** | Spike lifecycle | Discovery | Human + Backlog Curator (`promote-spikes`) | Spikes → Epics/Stories | Stories: `Refinement / Ready` |
| **3** | Refinement | Discovery | PO + Scrum Team | Stories under Epics | `Delivery / Ready` |
| **4** | Delivery admission | Delivery | Product Owner | Stories | admitted (marker defined by the composing package) |
| **5** | Dev planning | Delivery | Senior Developer + QA | Story subtasks | tasks `Delivery / Ready` |
| **6** | Implementation | Delivery | Senior Developer | Story + PR | `Delivery / In Progress` → `Delivery / Evaluation` → merged |
| **7** | QA & closure | Validation | QA | Story + Defects | `Delivery / Done` or `Delivery / Ready` |

Detailed sub-stages below. **Future skill** column names the Cadence skill to build (existing skills noted).

---

### Stage 1 — Discovery & intake

| Sub | Activity | Who | Output | Status / list | Human gate? | Skill |
|-----|----------|-----|--------|---------------|-------------|-------|
| 1.1 | [Discovery meeting](meetings/discovery-meeting.md) | PO, stakeholders | **Meeting script** (raw transcript / notes) | — | No | — |
| 1.2 | Capture script | Human facilitator | Script file or doc attached to meeting record | — | No | — |
| 1.3 | Create **Meeting Notes** task | Meeting Coordinator | GitHub issue in Meeting Inputs; tag `meeting notes` | `Meeting Notes / Ready` | Optional PO skim | `summarize-transcripts` → Publisher (`crud-issue`) |
| 1.4 | Assess & propose spikes | Meeting Action Processor | Assessment doc, spike proposals | — | No | **process-meeting-notes** |
| 1.5 | Create spikes | Spike Coordinator via Publisher (`crud-issue`) | Spike tasks in Spikes list | `Spike Refinement / Ready` | No | `discovery-spike-backlog-spike-create` |

**Parallel path:** PO Researcher may run on script before 1.4 if PO commissions research (`discovery-po-meeting-*-research`).

**Human gate 1 (recommended):** PO confirms Meeting Notes task accurately reflects the script before running process-meeting-notes (optional at MVP; mandatory when automation volume is high).

---

### Stage 2 — Spike lifecycle

| Sub | Activity | Who | Output | Status | Human gate? | Skill |
|-----|----------|-----|--------|--------|-------------|-------|
| 2.1 | Spike exists | Spike Coordinator | Spike with investigation objectives | `Spike Refinement / Ready` | — | Publisher (`crud-issue`) |
| 2.2 | **Spike review** | Human PO / team | Approve, reject, or request changes | unchanged until decision | **Yes — required** | — (human updates status / comments) |
| 2.3 | Spike investigation | Assigned investigator | Spike outcome documented on task | `Spike Refinement / In Progress` | No | Spike execution (TBD skill) |
| 2.4 | Promote to backlog structure | Backlog Curator | Linked Epic + Story subtasks | Epic and Stories `Refinement / Ready`; Spike `Spike Promotion / Done` | **Yes — PO confirms promotion** | **promote-spikes** |

**Human gate 2 (required):** Human reviews the Spike at `Spike Refinement / Ready` and explicitly approves before promote-spikes runs (or before moving to investigation).

**Reject path:** Spike → `cancelled` or Icebox; no epic promotion.

---

### Stage 3 — Refinement

| Sub | Activity | Who | Output | Status | Human gate? | Skill |
|-----|----------|-----|--------|--------|-------------|-------|
| 3.1 | Stories ready for discussion | Refinement Coordinator | Stories with AC draft | `Refinement / Ready` | — | promote-spikes / Publisher (`crud-issue`) |
| 3.2 | [Refine Backlog](../../../skills/flows/refine-backlog/SKILL.md) | PO, team, Dev, QA | Comments on each story (feedback, concerns, AC tweaks) | unchanged during meeting | No | — |
| 3.3 | PO reads comments | Product Owner | Resolution summary comment | — | No | **discovery-po-meeting-refinement-resolve** |
| 3.4a | Accept refinement | Product Owner | AC finalized, DoR met | `Delivery / Ready` | **Yes — PO confirms** | `discovery-po-meeting-refinement-resolve` |
| 3.4b | Reject / loop | Product Owner | Follow-up spikes or refinement tasks | `Refinement / Ready` again or a new Spike | **Yes** | TBD — refinement loop doc |

**Human gate 3 (required):** Scrum Team input is captured in **comments** during 3.2; PO (human or Product Owner with explicit confirm) decides 3.4a vs 3.4b.

**Refinement:** the [Refine Backlog](../../../skills/flows/refine-backlog/SKILL.md) Flow owns the refinement loop.

---

### Stage 4 — Delivery admission

| Sub | Activity | Who | Output | Status | Human gate? | Skill |
|-----|----------|-----|--------|--------|-------------|-------|
| 4.1 | Select candidates in backlog order | Product Owner | Ordered admission candidates | — | No | — |
| 4.2 | Admit stories to delivery | Product Owner | Admitted stories | admitted marker | **Yes — team commits** | Defined by the composing package |

**Entry filter:** Only stories in `Delivery / Ready`.

**Human gate 4 (required):** Team agreement on the admitted scope. The composing
process package defines the admission mechanism (for example a timeboxed planning event or a
continuous issue queue) and the status or field that records admission.

---

### Stage 5 — Dev planning

| Sub | Activity | Who | Output | Status | Human gate? | Skill |
|-----|----------|-----|--------|--------|-------------|-------|
| 5.1 | [Dev planning meeting](meetings/dev-planning-meeting.md) | Assigned Dev, QA, optional PO | Implementation + test subtasks on story | — | No | — |
| 5.2 | Create subtasks | Senior Developer + QA | Subtasks: dev tasks, QA tasks, test plan outline | subtasks `Delivery / Ready` | **Yes — Dev+QA agree on plan** | `break-down-stories`, `delivery-qa-subtasks-add` (planned) |

**Human gate 5 (required):** Dev and QA agree task breakdown and test approach before `Delivery / In Progress`.

---

### Stage 6 — Implementation

| Sub | Activity | Who | Output | Status | Human gate? | Skill |
|-----|----------|-----|--------|--------|-------------|-------|
| 6.1 | Plan internally | Senior Developer | Implementation plan from required Dev/QA inputs | — | Only when requested | **delivery-dev-story-ship** |
| 6.2 | Implement and verify | Senior Developer | Complete changes, real precommit verification and evidence | `Delivery / In Progress` | No | Ship internal capabilities |
| 6.3 | Publish prepared draft | Senior Developer → Publisher | Local commit; publication requests for the push and the draft PR (PR template as format rules, each screenshot at its `{{media:<id>}}` marker); **full Test Plan in a separate PR comment** | `Delivery / Evaluation` | No | **delivery-dev-story-ship** → shared Publisher |
| 6.4 | Review & merge | Human / Technical Reviewer | Merged to main; deploy if needed | — | **Yes — PR approval** | Babysit / human |
| 6.5 | Hand over for evaluation | Senior Developer | Test Plan + build ref on story | `Delivery / Evaluation` | No | Evaluation checkpoint after the verified PR |

**Plan review is optional:** Ship proceeds with its internal plan unless the user requests approval. Verification before the first commit/push/PR remains mandatory. Roles commit locally only; every push, PR, comment, label and status change an assistant makes in any stage is a publication request to Publisher.

**Human gate 7 (required):** PR review and merge approval.

---

### Stage 7 — QA & closure

| Sub | Activity | Who | Output | Status | Human gate? | Skill |
|-----|----------|-----|--------|--------|-------------|-------|
| 7.1 | Execute test plan | QA | QA notes on story | `Delivery / Evaluation` | No | `validation-qa-story-verify` (planned) |
| 7.2a | Pass | QA | Sign-off comment | `Delivery / Done` | **Yes — QA human sign-off** | `validation-qa-story-verify` (planned) |
| 7.2b | Fail | QA | Bug task linked to story | Story and Bug `Delivery / Ready` | **Yes** | Publisher (`crud-issue`) (Bug) |
| 7.3 | Rework loop | Senior Developer | Fix on `Delivery / Ready` story | `Delivery / In Progress` → repeat Stage 6–7 | Yes at merge | delivery-dev-story-ship after its entry guards admit the issue |

**Human gate 8 (required):** QA confirms pass before `Delivery / Done`.

**Bug loop:** QA files the Bug (Defects list) through Backlog Curator and Publisher, with the Bug template as format rules and evidence screenshots at their `{{media:<id>}}` markers; the assignment and the story's `Delivery / Ready` are publication requests too. Dev re-enters Stage 6.

---

## Human review gates summary

| Gate | Stage | Required? | Who approves | Blocks |
|------|-------|-----------|--------------|--------|
| G1 | 1.3 | Optional (MVP) | PO | process-meeting-notes |
| G2 | 2.2 | **Yes** | Human PO / team | Spike investigation & promote-spikes |
| G3 | 2.4 | **Yes** | PO | Epic/story creation |
| G4 | 3.4 | **Yes** | PO (+ team input in comments) | `Delivery / Ready` |
| G5 | 4.2 | **Yes** | Team | admitted marker |
| G6 | 5.2 | **Yes** | Dev + QA | `Delivery / In Progress` |
| G7 | 6.1 | **Yes** | PO / Dev | Implementation start |
| G8 | 6.4 | **Yes** | Reviewer | Merge / deploy |
| G9 | 7.2 | **Yes** | QA | `Delivery / Done` |

---

## Meetings catalog

| Meeting | When | Human attendees | Agent support | Primary outputs | Feeds stage |
|---------|------|-----------------|---------------|-----------------|-------------|
| [Discovery](meetings/discovery-meeting.md) | Ad hoc | PO, stakeholders, facilitator | PO Researcher, Meeting Coordinator | **Meeting script**, Meeting Notes task | 1 |
| [Stakeholder sync](meetings/stakeholder-sync.md) | Configured cadence | PO, executives | Product Owner | Prioritization notes | 1, 3 |
| Spike review (checkpoint) | Per spike | PO, optional Dev | Spike Coordinator | Approve/reject spike | 2 |
| [Refine Backlog](../../../skills/flows/refine-backlog/SKILL.md) | Ongoing | PO, team, Dev, QA | Refinement Coordinator | Comments on stories; AC updates | 3 |
| [Dev planning](meetings/dev-planning-meeting.md) | Per admitted story | Dev, QA, optional PO | Senior Developer, QA | Subtasks, test plan outline | 5 |

Timeboxed events (planning, daily sync, review, process review) belong to the composing
process package.

---

## Work item types through the flow

| Type | Enters flow at | Exits at | Primary list |
|------|----------------|----------|--------------|
| Meeting Notes (Document/Task) | Stage 1.3 | Closed after spikes produced | Meeting Inputs |
| Spike | Stage 1.5 | Stage 2.4 (promoted) | Spikes |
| Epic | Stage 2.4 | Stays until all stories done | Epics |
| User Story | Stage 2.4 | Stage 7 (`Delivery / Done` / `Delivery / Ready`) | Epics (subtask) |
| Bug | Stage 7.2b | Closed after fix + retest | Defects |
| Subtask (dev/QA) | Stage 5.2 | Done when parent story progresses | Under Story |

---

## Cadence Skill map

Generated from the package manifest and [board-states.json](../../../schemas/board-states.json); stage numbers above name the same steps.

<!-- generated:skill-map (node scripts/scrum/process-map.cjs render --write) -->
| Board Flow | Types | Flow capability | Owner | Status |
|------------|-------|-----------------|-------|--------|
| Meeting Transcript | transcript | `summarize-transcripts` | Meeting Coordinator | active |
| Meeting Notes | meeting-notes | `process-meeting-notes` | Meeting Action Processor | active |
| Spike Refinement | spike | `refine-spikes` | Spike Coordinator | active |
| Questions | spike, epic, story, task, bug, chore, doc | `answer-questions` | Refinement Coordinator | active |
| Spike Promotion | spike | `promote-spikes` | Backlog Curator | planned |
| Refinement | epic, story, task, bug, chore, doc | `refine-backlog` | Refinement Coordinator | active |
| Technical Breakdown | story | `break-down-stories` | Senior Developer | active |
| Delivery | story, task, bug, chore | `implement-stories` | Senior Developer | active |

Items enter a Flow at its Ready status through: `crud-issue` (planned), `discovery-spike-backlog-spike-create` (active), `po-backlog-delegate-publisher-issue-create` (active), `discovery-backlog-spike-promote` (planned), `process-approved-meeting-notes-actions` (active), `validation-qa-backlog-bug-create` (active).
<!-- /generated:skill-map -->

---

## Roles and their Skills

Generated from the package manifest. Human gates per stage are listed in [Human review gates summary](#human-review-gates-summary).

<!-- generated:roster (node scripts/scrum/process-map.cjs render --write) -->
| Role | Moves items in | Active Skills | Planned Skills |
|------|----------------|---------------|----------------|
| Architect | — | — | `discovery-arch-epic-review`, `discovery-arch-spike-propose`, `discovery-arch-story-comment` |
| Backend Developer | — | — | — |
| Backlog Curator | Spike Promotion | `po-backlog-delegate-publisher-issue-create` | `discovery-backlog-spike-promote`, `po-backlog-delegate-publisher-issue-update`, `promote-spikes` |
| Backlog Researcher | — | `discovery-po-meeting-backlog-research` | `discovery-po-meeting-prepare-backlog-research`, `discovery-po-spike-backlog-research` |
| Frontend Developer | — | — | — |
| Fullstack Developer | — | — | — |
| Implementation Planner | — | — | `delivery-planner-story-breakdown`, `delivery-planner-story-estimate` |
| Meeting Action Processor | Meeting Notes | `process-meeting-notes`, `process-approved-meeting-notes-actions` | — |
| Meeting Communications Researcher | — | `discovery-po-meeting-communications-research` | `discovery-po-spike-communications-research` |
| Meeting Coordinator | Meeting Transcript | `summarize-transcripts`, `discovery-meeting-notes-process`, `discovery-po-meeting-assessment-create` | `discovery-meeting-script-process` |
| Meeting Documentation Researcher | — | `discovery-po-meeting-documentation-research` | `discovery-po-spike-documentation-research` |
| Meeting History Researcher | — | `discovery-po-meeting-history-research` | `discovery-po-meeting-prepare-history-research`, `discovery-po-spike-history-research` |
| PO Researcher | — | — | — |
| Process Gardener | — | — | `docs-agent-maintain` |
| Product Owner | — | `discovery-po-meeting-refinement-resolve` | — |
| QA | — | `discovery-qa-refinement-comment`, `validation-backlog-bug-file`, `validation-qa-backlog-bug-create`, `validation-qa-backlog-bug-prepare` | `delivery-qa-subtasks-add`, `qa-backlog-issue-update`, `qa-backlog-status-update`, `validation-qa-story-verify`, `validation-story-qa-verify` |
| Question Router | — | `discovery-open-questions-route` | — |
| Refinement Coordinator | Questions, Refinement | `answer-questions`, `refine-backlog`, `discovery-backlog-questions-resolve`, `discovery-meeting-refinement-hold`, `discovery-po-meeting-refinement-facilitate` | — |
| Senior Developer | Technical Breakdown, Delivery | `break-down-stories`, `implement-stories`, `delivery-dev-breakdown-plan`, `delivery-dev-pr-review-respond`, `delivery-dev-pr-verify`, `delivery-dev-story-implement`, `delivery-dev-story-ship`, `delivery-dev-subtasks-update`, `delivery-technical-breakdown`, `discovery-dev-refinement-comment` | `delivery-dev-bug-investigate`, `delivery-dev-design-tokens`, `delivery-dev-release-issues-notes`, `delivery-dev-release-line-port`, `discovery-dev-spike-poc`, `discovery-dev-technical-description-draft` |
| Spike Coordinator | Spike Refinement | `refine-spikes`, `discovery-backlog-spike-refinement`, `discovery-spike-backlog-body-shape`, `discovery-spike-backlog-spike-create`, `discovery-spike-meeting-handoff-post` | `discovery-spike-backlog-spike-investigate` |
| Technical Reviewer | — | `peer-review`, `delivery-reviewer-pr-approve`, `delivery-reviewer-pr-changes-request`, `delivery-reviewer-pr-review` | — |

Shared actors from dependencies: Documentation Maintainer (`role-docs-maintain`); Evidence Judge (`delivery-evidence-judge-assess`); Publisher (`crud-issue`).
<!-- /generated:roster -->

Per-agent operating records come from the selected project's confirmed documentation
bindings. Resolve the actual record; missing or unreadable records remain setup gaps.

---

## Related

- [phases/phase-definition.md](phases/phase-definition.md) — four product phases (primary model)
- [status-workflow.md](status-workflow.md) — status transition matrix
- [process-policy.md](cadence-resource:@cadence-garden/assistant-base:docs/tasks/process-policy.md) — declared process policy
