---
instance:
  id: flow-schema
  type: process
  parent: process-definition.md
---

> **Operators:** start with [Product Flow](cadence-resource:@cadence-garden/scrum-core:docs/scrum/policy.md). This doc is the full branching model for automation and edge cases.

# Backlog flow schema

> **Parent:** [process-definition.md](cadence-resource:@cadence-garden/scrum-core:docs/scrum/process/process-definition.md)
> **Machine-readable:** [schemas/backlog-flow.schema.yaml](schemas/backlog-flow.schema.yaml)
> **Statuses:** [status-workflow.md](cadence-resource:@cadence-garden/scrum-core:docs/scrum/process/status-workflow.md)
> **Phases:** [phases/phase-definition.md](cadence-resource:@cadence-garden/scrum-core:docs/scrum/process/phases/phase-definition.md)

Complete branching model for the PLO backlog issue flow: **four product phases**, **fifteen decision points**, **six loops**, and **five exception paths**.

## Schema files

| File | Purpose |
|------|---------|
| [backlog-flow.schema.yaml](schemas/backlog-flow.schema.yaml) | Nodes, edges, decisions, loops — for skills, validation, automation |
| This doc | Visual diagrams and branch catalog |

## Full flow (all branches)

```mermaid
flowchart TB
  START([START]) --> D_ENTRY{D_IDEATION_ENTRY}

  D_ENTRY -->|discovery meeting| MS[Meeting script]
  D_ENTRY -->|stakeholder sync| SS[Stakeholder sync]
  D_ENTRY -->|direct create| CLASSIFY{D_PO_CLASSIFY}
  SS --> MS

  MS --> D_RES{D_RESEARCH_COMMISSION}
  D_RES -->|yes| RESEARCH[Research execute]
  D_RES -->|no / skip| MN[Meeting Notes]
  RESEARCH --> CLASSIFY

  MN --> D_SKIM{D_MEETING_NOTES_SKIM}
  D_SKIM -->|revise| MN
  D_SKIM -->|confirm| NTS[Notes to Spike]
  NTS --> SPIKE_CREATE[Spike created]
  NTS -.->|skip spike exception| STORY_CR[Story created]

  CLASSIFY -->|spike| SPIKE_CREATE
  CLASSIFY -->|epic| EPIC[Epic created]
  CLASSIFY -->|story| STORY_CR
  CLASSIFY -->|reject| ICE[Icebox]
  CLASSIFY -->|defer| HOLD[on hold]
  EPIC --> STORY_CR

  SPIKE_CREATE --> SPIKE_NR[Spike needs refinement]
  SPIKE_NR --> D_SPIKE{D_SPIKE_REVIEW}
  D_SPIKE -->|approve investigate| SPIKE_INV[Spike in dev]
  D_SPIKE -->|approve promote| SA[Spike Approve]
  D_SPIKE -->|request changes| SPIKE_NR
  D_SPIKE -->|reject| SPIKE_X[Spike cancelled]

  SPIKE_INV --> D_OUT{D_SPIKE_OUTCOME}
  D_OUT -->|reasonable| SA
  D_OUT -->|needs review| D_SPIKE
  D_OUT -->|reject| SPIKE_X

  SA --> REF_MTG[Refinement meeting]
  STORY_CR --> REF_MTG

  REF_MTG --> D_REF{D_REFINEMENT_RESOLVE}
  D_REF -->|accept| REFD[refined]
  REFD -->|G4 approval| RFD[ready for dev]
  D_REF -->|revise| RFR[ready for refinement]
  D_REF -->|defer| RFR
  RFR --> REF_MTG
  RFR -.->|revise names a new Spike| SPIKE_CREATE
  RFR -.->|revise names a split| SPLIT[Story split]
  RFR -.->|withdrawn, closed as not planned| STORY_X[Story cancelled]

  RFD --> SPRINT[Sprint planning]
  SPRINT --> D_COMMIT{D_SPRINT_COMMIT}
  D_COMMIT -->|commit| IN_SP[in sprint]
  D_COMMIT -->|defer| RFD

  IN_SP --> DEV_PLAN[Dev planning]
  DEV_PLAN --> D_PLAN{D_DEV_PLAN_AGREE}
  D_PLAN -->|no| DEV_PLAN
  D_PLAN -->|yes| IN_DEV[in dev]
  IN_DEV --> IMPL[Ship: internal plan and implementation]
  IMPL --> VERIFY[Precommit verification]
  VERIFY -->|product defect| IMPL
  VERIFY -->|passed or documented external gaps| PR[Publisher: prepared draft PR and full Test Plan comment]
  PR --> D_MERGE{D_PR_MERGE}
  D_MERGE -->|changes / reject| IN_DEV
  D_MERGE -->|merge| RFQA[ready for qa]

  RFQA --> QA[in qa]
  QA --> D_QA{D_QA_VERDICT}
  D_QA -->|pass / conditional| DONE[complete]
  D_QA -->|fail| BUG[Bug created]
  BUG --> RET[returned]
  RET --> BREW

  DONE --> REVIEW[Sprint review]
  REVIEW --> D_DEMO{D_SPRINT_REVIEW}
  D_DEMO -->|accept| KNOW[Knowledge preserve]
  D_DEMO -->|change request| CLASSIFY

  START -.->|hotfix exception| IN_DEV
```

## Decision catalog

| ID | Phase | Question | Branches |
|----|-------|----------|----------|
| `D_IDEATION_ENTRY` | Ideation | How does work enter? | discovery meeting · stakeholder sync · **direct create** |
| `D_RESEARCH_COMMISSION` | Ideation | Need research first? | yes → research · no → meeting intake · *(skip research exception)* |
| `D_MEETING_NOTES_SKIM` | Discovery | PO confirms notes? | confirm · **revise** (loop) |
| `D_PO_CLASSIFY` | Discovery | PO classifies item | spike · epic · story · **reject** · **defer** |
| `D_SPIKE_REVIEW` | Discovery | Approve spike? | investigate · promote · **request changes** · **reject** |
| `D_SPIKE_OUTCOME` | Discovery | Investigation result? | reasonable · **needs review** (loop) · **reject** |
| `D_SPIKE_PROMOTE` | Discovery | Confirm promotion? | yes · **hold/revise** |
| `D_REFINEMENT_RESOLVE` | Discovery | What does Product Owner decide after the comments? | accept · **revise** · **defer**; what follows stands in the [refinement policy](cadence-resource:@cadence-garden/scrum-core:docs/scrum/tasks/refinement.md#what-follows-product-owners-decision) |
| `D_SPRINT_COMMIT` | Delivery | Commit to sprint? | commit · **defer sprint** |
| `D_DEV_PLAN_AGREE` | Delivery | Dev+QA agree plan? | yes · **revise plan** (loop) |
| Optional plan review | Delivery | Requested by the user? | approve · revise; no mandatory separate entry |
| `D_PR_MERGE` | Delivery | PR merged? | merge · **changes requested** · **reject PR** |
| `D_QA_VERDICT` | Validation | Test plan result? | pass · **conditional pass** · **fail** |
| `D_SPRINT_REVIEW` | Validation | Stakeholder accepts? | accept · **change request** → Discovery |

## Loops

| Loop | Entry | Exit | Max typical cycles |
|------|-------|------|-------------------|
| **refinement_cycle** | `ready for refinement` | refined | 2–3 |
| **spike_revision** | spike `needs refinement` | investigate / promote / cancelled | 1–2 |
| **dev_plan_revision** | dev planning | `in dev` | 1 |
| **optional_plan_revision** | User-requested internal plan review | `in dev` | As requested |
| **pr_revision** | `open pr` | `ready for qa` | 1–3 |
| **qa_rework** | `returned` | `complete` | 1–n |
| **validation_to_discovery** | sprint review change request | new backlog item | ad hoc |

## Exception paths

Shortcuts outside the happy path. Require PO (or Release Manager) documentation.

| ID | Bypasses | Entry | Exit |
|----|----------|-------|------|
| `skip_research` | Research task | Meeting script | Meeting Notes (direct) |
| `skip_spike` | Spike lifecycle | Notes to Spike assessment | Story `ready for refinement` |
| `skip_meeting_intake` | Ideation + meeting intake | A Story created by Publisher (`crud-issue-story`, or the CRUD Skill for the type) | Classify node |
| `hotfix` | Spike, refinement, sprint planning | Production incident | `in dev` |
| `bug_from_anywhere` | — | Defect found anytime | Bug `to do` |

## Work item subgraphs

Each work item type follows a subset of the full graph.

### Meeting Notes

```mermaid
stateDiagram-v2
  [*] --> needs_refinement: Create
  needs_refinement --> needs_refinement: Notes to Spike
  needs_refinement --> complete: Triage done
  needs_refinement --> [*]: Cancelled
```

### Spike

```mermaid
stateDiagram-v2
  [*] --> needs_refinement: Create
  needs_refinement --> needs_refinement: Awaiting review
  needs_refinement --> in_dev: Approve investigate
  needs_refinement --> complete: Spike Approve
  needs_refinement --> cancelled: Reject
  in_dev --> needs_refinement: Investigation done
  in_dev --> complete: Spike Approve
  complete --> [*]
  cancelled --> [*]
```

### User Story

```mermaid
stateDiagram-v2
  [*] --> ready_for_refinement: Create / Spike Approve
  ready_for_refinement --> ready_for_refinement: Refinement meeting
  ready_for_refinement --> ready_for_refinement: Revise or defer
  ready_for_refinement --> refined: Accept
  ready_for_refinement --> cancelled: Withdrawn, closed as not planned
  refined --> ready_for_dev: G4 approval
  ready_for_dev --> in_sprint: Sprint commit
  ready_for_dev --> ready_for_dev: Defer sprint
  in_sprint --> in_dev: Dev planning
  in_dev --> open_pr: Ship verified draft handoff
  open_pr --> in_dev: PR changes
  open_pr --> ready_for_qa: Merge
  ready_for_qa --> in_qa: QA pickup
  in_qa --> complete: Pass
  in_qa --> returned: Fail
  returned --> in_dev: Rework
  complete --> [*]
  cancelled --> [*]
```

### Bug

```mermaid
stateDiagram-v2
  [*] --> to_do: QA fail / defect
  to_do --> in_dev: Dev assigned
  in_dev --> complete: Fix verified
  complete --> [*]
```

## Phase boundaries on the graph

| Phase | Entry nodes | Exit nodes |
|-------|-------------|------------|
| **Ideation** | `START`, `D_IDEATION_ENTRY` | `N_MEETING_SCRIPT`, `N_RESEARCH_EXECUTE` |
| **Discovery** | `N_MEETING_NOTES_CREATE`, `N_CLASSIFY_ITEM`, `N_SPIKE_*`, `N_REFINEMENT_*` | `N_STORY_READY_FOR_DEV` |
| **Delivery** | `N_SPRINT_PLANNING` | `N_STORY_READY_FOR_QA` |
| **Validation** | `N_QA_EXECUTE` | `N_STORY_COMPLETE`, `N_KNOWLEDGE_PRESERVE` |

**Cross-phase re-entry:**
- `returned` → Delivery (qa_rework loop)
- `change_request` at sprint review → Discovery (classify)
- a new Spike that a revise names at refinement → Discovery (spike create)

## Human gates on branches

| Gate | Decision | Required branches |
|------|----------|-------------------|
| G1 | `D_MEETING_NOTES_SKIM` | confirm (optional MVP) |
| G2 | `D_SPIKE_REVIEW` | all except auto-reject |
| G3 | `D_SPIKE_PROMOTE` | yes |
| G4 | The step from refined to `ready for dev` | approval |
| G5 | `D_SPRINT_COMMIT` | commit |
| G6 | `D_DEV_PLAN_AGREE` | yes |
| G7 (optional) | User-requested internal plan review | approve |
| G8 | `D_PR_MERGE` | merge |
| G9 | `D_QA_VERDICT` | pass, fail, conditional |

## Using the schema

**Skills / automation:** Load `backlog-flow.schema.yaml` to validate allowed transitions before sending an `item.set_status` write request to Publisher.

**Example check:**
```yaml
# Story at ready_for_refinement — allowed next statuses from schema:
- refined # D_REFINEMENT_RESOLVE → accept
- ready_for_refinement # D_REFINEMENT_RESOLVE → revise or defer
- cancelled # withdrawn: closed as not planned, with a link to the evidence
```

**Planned:** `validate-flow-transition.ps1` script reading the YAML schema.

## Related

- [backlog-issue-flow.md](cadence-resource:@cadence-garden/scrum-core:docs/scrum/process/backlog-issue-flow.md) — narrative walkthrough
- [Refine Backlog](cadence-resource:@cadence-garden/scrum-core:skills/flows/refine-backlog/SKILL.md) — `D_REFINEMENT_RESOLVE` branch detail
- [gates-index.md](cadence-resource:@cadence-garden/scrum-core:docs/scrum/process/gates/gates-index.md)
