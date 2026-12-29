---
instance:
  id: delivery-phase
  type: process
  parent: phase-definition.md
---

# Phase 3 — Delivery

> **Parent:** [phase-definition.md](phase-definition.md)  
> **Prior phase:** [Discovery](discovery.md)  
> **Next phase:** [Validation](validation.md)

## Purpose

**Question:** *How do we build and ship the increment?*

Delivery admits refined stories, plans implementation and testing, writes code, and merges to the mainline with a documented **Test Plan** for QA.

## Entry criteria

- User Story at `Delivery / Ready`
- DoR satisfied ([Story Ready DOD](../../platform/definition-of-done.md#story-ready))

## Exit criteria (phase gate)

| Criterion | Evidence |
|-----------|----------|
| PR merged | GitHub merge to target branch |
| Test Plan on story / PR | QA can execute without guessing |
| Status | `Delivery / Evaluation` |
| Deploy | Completed if story requires it |

**Handoff:** Story enters [Validation phase](validation.md) for QA execution.

**Rework loop:** Story `Delivery / Ready` from Validation re-enters Delivery at implementation (sub-process 3.4).

## Sub-processes

### 3.1 — Delivery admission

| | |
|---|---|
| **Trigger** | Stories at `Delivery / Ready` |
| **Who** | PO, team |
| **Mechanism** | Defined by the composing process package (for example a timeboxed planning event or a continuous issue queue) |
| **Backlog stage** | [Stage 4](../backlog-issue-flow.md#stage-4--delivery-admission) |
| **Output** | Admitted stories |
| **Human gate** | G5 — team commits scope |

### 3.2 — Dev planning

| | |
|---|---|
| **Trigger** | Story admitted to delivery |
| **Who** | Senior Developer, QA |
| **Meeting** | [Dev planning meeting](../meetings/dev-planning-meeting.md) |
| **Backlog stage** | [Stage 5](../backlog-issue-flow.md#stage-5--dev-planning) |
| **Output** | Dev/QA subtasks; test plan outline |
| **Status** | → `Delivery / In Progress` when plan agreed |
| **Skills** | `break-down-stories`; internal Ship planning after admission |
| **Human gate** | G6 — Dev + QA agree breakdown |

### 3.3 — Implementation cycle

| | |
|---|---|
| **Trigger** | Story `Delivery / In Progress` |
| **Who** | Senior Developer |
| **Backlog stage** | [Stage 6](../backlog-issue-flow.md#stage-6--implementation) |
| **Activities** | Internal plan → code → verify → draft PR → human review → merge → deploy |
| **Output** | Merged code; PR Test Plan |
| **Status** | `Delivery / In Progress` → `Delivery / Evaluation` |
| **Skills** | **delivery-dev-story-ship** |
| **Human gates** | Optional plan review when requested; G8 PR merge |

**Deeper doc (planned):** `delivery/implementation-cycle.md`

### 3.4 — Rework (from Validation)

| | |
|---|---|
| **Trigger** | Story `Delivery / Ready`; linked Bug |
| **Who** | Senior Developer |
| **Output** | Fix PR; bug closed on retest |
| **Skills** | delivery-dev-story-ship (after its normal entry guards admit the issue) |
| **Human gate** | G8 at merge |

## Work items & statuses

| Type | Status path in Delivery |
|------|-------------------------|
| User Story | `Delivery / Ready` → (admitted) → `Delivery / In Progress` → `Delivery / Evaluation` |
| Subtasks (dev/QA) | `Delivery / Ready` → `Delivery / Done` as the parent progresses |
| Bug (from Validation) | `Delivery / Ready` → `Delivery / In Progress` when the fix starts |

## Agents & skills

| Sub-process | Primary agent | Skills |
|-------------|---------------|--------|
| 3.1 | Product Owner | Admission skill of the composing package |
| 3.2 | Senior Developer, QA | `break-down-stories` |
| 3.3 | Senior Developer | delivery-dev-story-ship |
| 3.4 | Senior Developer | delivery-dev-story-ship |

## Human gates (Delivery phase)

| Gate | Sub-process | Blocks |
|------|-------------|--------|
| G5 | 3.1 | Delivery admission |
| G6 | 3.2 | `Delivery / In Progress` |
| G7 (optional) | 3.3 | Plan review only when requested |
| G8 | 3.3, 3.4 | Merge / QA handoff |

## Meetings & ceremonies

| Event | Doc | Role in Delivery |
|-------|-----|------------------|
| Dev planning | [dev-planning-meeting.md](../meetings/dev-planning-meeting.md) | 3.2 |

## Flows

| Flow | Sub-process |
|------|-------------|
| [break-down-stories](../../../../skills/flows/break-down-stories/SKILL.md) | 3.1–3.2 |
| [implement-stories](../../../../skills/flows/implement-stories/SKILL.md) | 3.3 exit |

## Legacy roster mapping

Maps to roster **Delivery** (Planning + Implementation sub-stages). QA handoff starts Validation.

## Related

- [Discovery](discovery.md) · [Validation](validation.md)  
- [backlog-issue-flow](../backlog-issue-flow.md) — Stages 4–6
