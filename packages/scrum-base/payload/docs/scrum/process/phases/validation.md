---
instance:
  id: validation-phase
  type: process
  parent: phase-definition.md
---

# Phase 4 — Validation

> **Parent:** [phase-definition.md](phase-definition.md)  
> **Prior phase:** [Delivery](delivery.md)

## Purpose

**Question:** *Does it work, and did we learn enough?*

Validation proves the increment against the **Test Plan**, closes or returns stories, captures stakeholder feedback, and preserves knowledge for the next cycle.

## Entry criteria

- Story at `Delivery / Evaluation`
- Test Plan available (from PR and/or Dev planning)
- Build / deploy reference documented if needed

## Exit criteria (phase gate)

| Criterion | Evidence |
|-----------|----------|
| QA sign-off | Story `Delivery / Done` |
| **Or** documented return | Story `Delivery / Ready` + Bug for Dev |
| Stakeholder demo (when scheduled) | Review notes |
| Knowledge captured (Phase 2) | Release notes, docs updates |

**Outcomes:**
- **Pass** → story done; may trigger post-release learning  
- **Fail** → [Delivery rework](delivery.md#34--rework-from-validation)  
- **New learning** → may restart [Ideation](ideation.md) or [Discovery](discovery.md)

## Sub-processes

### 4.1 — QA verification

| | |
|---|---|
| **Trigger** | Story `Delivery / Evaluation` |
| **Who** | QA, QA human |
| **Backlog stage** | [Stage 7](../backlog-issue-flow.md#stage-7--qa--closure) |
| **Activities** | Execute Test Plan; log results on story |
| **Output** | QA notes; pass or fail verdict |
| **Status** | `Delivery / Evaluation` → `Delivery / Done` (decided by the composing process) **or** back to `Delivery / Ready` |
| **Skills** | `validation-qa-story-verify` (planned); Publisher (`crud-issue`) (Bug on fail) |
| **Human gate** | G9 — QA sign-off |

**Deeper doc (planned):** `validation/qa-verification.md`

### 4.2 — Defect loop

| | |
|---|---|
| **Trigger** | Test Plan failure |
| **Who** | QA |
| **Output** | Bug in Defects list; story `Delivery / Ready`; Dev assigned |
| **Skills** | Publisher (`crud-issue`) (Bug) |
| **Human gate** | G9 at fail decision |

Re-enters [Delivery — rework](delivery.md#34--rework-from-validation).

### 4.3 — Stakeholder validation

| | |
|---|---|
| **Trigger** | Increment demo-ready (timing defined by the composing package) |
| **Who** | PO, stakeholders, Dev |
| **Output** | Demo feedback; acceptance or change requests |
| **Human gate** | PO accepts increment for release narrative |

Change requests may spawn new Discovery work (stories, spikes).

### 4.4 — Process validation

Process-improvement events (for example a periodic process review) are defined by the
composing process package. Their outputs enter the ops backlog.

### 4.5 — Post-release learning (Phase 2)

| | |
|---|---|
| **Trigger** | Story/epic `Delivery / Done`; release shipped |
| **Who** | Product Owner (documentation support as configured) |
| **Flow** | Release belongs to the composing process |
| **Output** | Release notes; documentation; knowledge graph updates |
| **Human gate** | Human release owner sign-off |

**Deeper doc (planned):** `validation/post-release-learning.md`

## Work items & statuses

| Type | Status path in Validation |
|------|---------------------------|
| User Story | `Delivery / Evaluation` → `Delivery / Done` (composing process) \| back to `Delivery / Ready` |
| Bug | `Delivery / Ready` (created on fail) → fixed in Delivery → `Delivery / Evaluation` → `Delivery / Done` (composing process) |

## Agents & skills

| Sub-process | Primary agent | Skills |
|-------------|---------------|--------|
| 4.1 | QA | `validation-qa-story-verify` (planned) |
| 4.2 | QA | Publisher (`crud-issue`) (Bug) |
| 4.3 | Product Owner | — |
| 4.4 | Composing package | — |
| 4.5 | Product Owner (documentation support) | — (Phase 2) |

## Human gates (Validation phase)

| Gate | Sub-process | Blocks |
|------|-------------|--------|
| G9 | 4.1, 4.2 | `Delivery / Done` |
| G-V1 | 4.3 | Release narrative / stakeholder accept |
| G-V2 | 4.5 | Ship (Phase 2) |

## Flows

| Flow | Sub-process |
|------|-------------|
| [implement-stories](../../../../skills/flows/implement-stories/SKILL.md) | 4.1 entry |
| Verify and release: the composing process | 4.5 |

## Legacy roster mapping

Maps to roster **Delivery** (Quality sub-stage) + **Post Release** (knowledge preservation).

## Related

- [Delivery](delivery.md)  
- [backlog-issue-flow](../backlog-issue-flow.md) — Stage 7  
- [gates-index](../gates/gates-index.md)
