---
instance:
  id: discovery-phase
  type: process
  parent: phase-definition.md
---

# Phase 2 — Discovery

> **Parent:** [phase-definition.md](phase-definition.md)  
> **Prior phase:** [Ideation](ideation.md)  
> **Next phase:** [Delivery](delivery.md)

## Purpose

**Question:** *What should we build, and is it ready for the team?*

Discovery turns ideation outputs into a **prioritized, refined backlog**: Meeting Notes → Spikes → Epics/Stories with testable acceptance criteria at **`Delivery / Ready`**.

## Entry criteria

- Meeting script from Ideation, **or**
- Existing spike/epic needing further shaping, **or**
- Research report ready for PO assessment

## Exit criteria (phase gate)

| Criterion | Evidence |
|-----------|----------|
| User Stories exist under Epics | GitHub Epic subtasks |
| DoR met | Testable AC; platform deliverables if applicable |
| Status | `Delivery / Ready` |
| Human gate | PO confirms after refinement resolution |

**Handoff:** Stories enter [Delivery phase](delivery.md) at delivery admission.

## Sub-processes

### 2.1 — Meeting intake

| | |
|---|---|
| **Trigger** | Meeting script from Ideation |
| **Who** | Product Owner |
| **Backlog stage** | [1.3–1.5](../backlog-issue-flow.md#stage-1--discovery--intake) |
| **Output** | Meeting Notes task; assessment doc; spike proposals |
| **Status** | Meeting Notes `Meeting Notes / Ready` → Spikes `Spike Refinement / Ready` |
| **Skills** | Publisher (`crud-issue`), **process-meeting-notes** |
| **Human gate** | G1 — optional PO skim of Meeting Notes |

**Deeper doc (planned):** `discovery/meeting-intake.md`

### 2.2 — Research to product decision

| | |
|---|---|
| **Trigger** | PO Researcher delivers report |
| **Who** | Product Owner |
| **Flow** | [refine-spikes](../../../../skills/flows/refine-spikes/SKILL.md) |
| **Output** | Product Assessment; classify Spike / Epic / Story / Reject / Defer |
| **Human gate** | PO classification decision |

### 2.3 — Spike lifecycle

| | |
|---|---|
| **Trigger** | PO classifies item as Spike |
| **Who** | Spike Coordinator, Human PO |
| **Backlog stage** | [Stage 2](../backlog-issue-flow.md#stage-2--spike-lifecycle) |
| **Output** | Investigated spike; promotion-ready outcome |
| **Status** | `Spike Refinement / Ready` → `Spike Refinement / In Progress` (investigation) → `Spike Promotion / Done` (promotion) |
| **Skills** | Publisher (`crud-issue`), `discovery-spike-backlog-spike-investigate` (planned), **promote-spikes** |
| **Human gates** | G2 spike review; G3 promotion confirm |

**Checkpoint:** Spike review meeting (ad hoc) — PO approves/rejects before investigation or promote-spikes.

**Deeper doc (planned):** `discovery/spike-lifecycle.md`

### 2.4 — Shaping (Spike → Epic → Story)

| | |
|---|---|
| **Trigger** | Approved spike with Reasonable outcome |
| **Who** | Backlog Curator |
| **Flow** | [promote-spikes](../../../../skills/flows/promote-spikes/SKILL.md), [refine-backlog](../../../../skills/flows/refine-backlog/SKILL.md) |
| **Output** | Epic and Stories (`Refinement / Ready`) |
| **Skills** | **promote-spikes**, Publisher (`crud-issue`) |
| **Human gate** | G3 — PO confirms epic/story structure |

### 2.5 — Backlog refinement

| | |
|---|---|
| **Trigger** | Stories at `Refinement / Ready` |
| **Who** | PO, Scrum Team, Dev, QA |
| **Ceremony** | [Refine Backlog](../../../../skills/flows/refine-backlog/SKILL.md) |
| **Backlog stage** | [Stage 3](../backlog-issue-flow.md#stage-3--refinement) |
| **Output** | Team comments; updated AC; PO resolution |
| **Status** | → `Delivery / Ready` or back through [Refine Backlog](../../../../skills/flows/refine-backlog/SKILL.md) |
| **Skills** | `discovery-po-meeting-refinement-resolve` |
| **Human gate** | G4 — PO accepts after reading comments |

**Deeper doc (planned):** `discovery/backlog-refinement-process.md`

## Work items & statuses

| Type | List | Status at entry | Status at exit |
|------|------|-----------------|----------------|
| Meeting Notes | Meeting Inputs | `Meeting Notes / Ready` | closed after spikes |
| Spike | Spikes | `Spike Refinement / Ready` | `Spike Promotion / Done` (promoted) |
| Epic | Epics | — | `Refinement / Ready` |
| User Story | Epics (subtask) | `Refinement / Ready` | `Delivery / Ready` |

See [status-workflow.md](../status-workflow.md).

## Agents & skills

| Sub-process | Primary agent | Skills |
|-------------|---------------|--------|
| 2.1 | Meeting Action Processor, Spike Coordinator | process-meeting-notes, Publisher (`crud-issue`) |
| 2.2 | Product Owner | — |
| 2.3 | Spike Coordinator | Publisher (`crud-issue`), promote-spikes, `discovery-spike-backlog-spike-investigate` (planned) |
| 2.4 | Backlog Curator | promote-spikes |
| 2.5 | Refinement Coordinator | `refine-backlog`, `discovery-po-meeting-refinement-resolve` |

## Human gates (Discovery phase)

| Gate | Sub-process | Blocks |
|------|-------------|--------|
| G1 | 2.1 | process-meeting-notes |
| G2 | 2.3 | Spike investigation |
| G3 | 2.3–2.4 | promote-spikes |
| G4 | 2.5 | `Delivery / Ready` |

## Meetings & ceremonies

| Event | Doc | Role in Discovery |
|-------|-----|-------------------|
| Spike review | Ad hoc checkpoint | 2.3 |
| Backlog refinement | [Refine Backlog](../../../../skills/flows/refine-backlog/SKILL.md) | 2.5 |
| Stakeholder sync | [stakeholder-sync.md](../meetings/stakeholder-sync.md) | Reprioritization during shaping |

## Legacy roster mapping

Combines roster **Discovery** (research, spikes) + **Product Definition** (epics, stories, refinement).

## Related

- [Ideation](ideation.md) · [Delivery](delivery.md)  
- [backlog-issue-flow](../backlog-issue-flow.md) — Stages 1.3–3
